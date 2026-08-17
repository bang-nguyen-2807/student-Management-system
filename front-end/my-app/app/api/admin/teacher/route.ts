import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import * as sql from "mssql";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const search = searchParams.get("search") || "";
        const pool = await connnectDB();
        let queryTeacher = `
             SELECT  t.TeacherId,
                    t.TeacherCode,
                    t.FullName,
                    t.Gender,
                    t.Birthday,
                    t.Phone,
                    t.Email,
                    t.Address,
                    u.Username,
                    (
                        SELECT STRING_AGG(c.ClassName, ', ') 
                        FROM Classes c 
                        WHERE c.TeacherId = t.TeacherId
                    ) AS ClassNames,
                    (
                        SELECT STRING_AGG(CAST(c.ClassId AS VARCHAR), ',') 
                        FROM Classes c 
                        WHERE c.TeacherId = t.TeacherId
                    ) AS ClassIdsStr
            FROM Teacher t
            LEFT JOIN Users u ON t.TeacherId = u.TeacherId
        `;
        const request = pool.request();
        let arrQueryTeacher: string[] = [];
        if (search) {
            arrQueryTeacher.push(` (t.FullName COLLATE Latin1_General_CI_AI LIKE @search OR t.TeacherCode LIKE @search OR t.Phone LIKE @search OR u.Username LIKE @search)`);
            request.input("search", sql.NVarChar(255), `%${search}%`);
        }
        if (arrQueryTeacher.length > 0) {
            queryTeacher += ` WHERE ` + arrQueryTeacher.join(" AND ");
        }
        queryTeacher += ` ORDER BY t.TeacherId DESC`;
        const res = await request.query(queryTeacher);

        return NextResponse.json(res.recordset);
    } catch (err) {
        console.log("Error getting teachers:", err);
        return NextResponse.json({
            message: "Failed to get teachers"
        }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            Username,
            Password,
            TeacherCode,
            FullName,
            Gender,
            Birthday,
            Phone,
            Email,
            Address,
            ClassIds,
        } = body;

        // 1. Kiểm tra dữ liệu bắt buộc của hồ sơ Giảng viên
        if (!TeacherCode || !FullName || Birthday === undefined || Birthday === null) {
            return NextResponse.json(
                { message: "Vui lòng nhập đầy đủ Mã giảng viên, Họ tên và Ngày sinh" },
                { status: 400 }
            );
        }

        // 2. Validate định dạng ngày sinh
        const parsedDate = new Date(Birthday);
        if (isNaN(parsedDate.getTime())) {
            return NextResponse.json(
                { message: "Ngày sinh không hợp lệ" },
                { status: 400 }
            );
        }

        // 3. Chuẩn hóa giá trị Gender (BIT: 1 = Nam, 0 = Nữ)
        const genderBit = (Gender === true || Gender === 1 || Gender === "1" || Gender === "true") ? 1 : 0;

        const pool = await connnectDB();

        // 4. Kiểm tra trùng lặp TeacherCode hoặc Email trong bảng Teacher
        const checkExistTeacher = await pool.request()
            .input("TeacherCode", sql.VarChar, TeacherCode)
            .input("Email", sql.VarChar, Email || "")
            .query(`
                SELECT TeacherCode, Email FROM Teacher 
                WHERE TeacherCode = @TeacherCode 
                   OR (Email IS NOT NULL AND Email <> '' AND Email = @Email)
            `);

        if (checkExistTeacher.recordset.length > 0) {
            const existing = checkExistTeacher.recordset[0];
            if (existing.TeacherCode === TeacherCode) {
                return NextResponse.json({ message: "Mã giảng viên đã tồn tại trên hệ thống" }, { status: 400 });
            }
            if (Email && existing.Email === Email) {
                return NextResponse.json({ message: "Email đã được sử dụng bởi giảng viên khác" }, { status: 400 });
            }
        }

        // 5. Nếu Admin nhập Username, kiểm tra trùng lặp Username trong bảng Users
        if (Username) {
            const checkExistUser = await pool.request()
                .input("Username", sql.NVarChar, String(Username).trim())
                .query(`SELECT Username FROM Users WHERE Username = @Username`);

            if (checkExistUser.recordset.length > 0) {
                return NextResponse.json(
                    { message: "Tên tài khoản (Username) này đã tồn tại trên hệ thống" },
                    { status: 400 }
                );
            }
        }

        // 6. Thực hiện tạo Hồ sơ Giảng viên và lấy TeacherId vừa tự động sinh ra
        const insertTeacherResult = await pool.request()
            .input("TeacherCode", sql.VarChar, TeacherCode)
            .input("FullName", sql.NVarChar, FullName)
            .input("Gender", sql.Bit, genderBit)
            .input("Birthday", sql.Date, parsedDate)
            .input("Phone", sql.VarChar, Phone || null)
            .input("Email", sql.VarChar, Email || null)
            .input("Address", sql.NVarChar, Address || null)
            .query(`
                INSERT INTO Teacher 
                (TeacherCode, FullName, Gender, Birthday, Phone, Email, Address)   
                VALUES (@TeacherCode, @FullName, @Gender, @Birthday, @Phone, @Email, @Address);
                SELECT SCOPE_IDENTITY() AS TeacherId;
            `);

        const newTeacherId = insertTeacherResult.recordset[0]?.TeacherId;

        if (!newTeacherId) {
            return NextResponse.json({ message: "Không thể khởi tạo ID giảng viên mới" }, { status: 500 });
        }

        // 7. Tạo Tài khoản đăng nhập trong bảng Users nếu Admin nhập Username & Password
        if (Username && Password) {
            await pool.request()
                .input("Username", sql.NVarChar, String(Username).trim())
                .input("Password", sql.NVarChar, String(Password))
                .input("FullName", sql.NVarChar, FullName)
                .input("TeacherId", sql.Int, newTeacherId)
                .query(`
                    INSERT INTO Users 
                    (Username, Password, FullName, Role, TeacherId)
                    VALUES (@Username, @Password, @FullName, 'Teacher', @TeacherId)
                `);
        }

        // 8. Phân công danh sách Lớp học cho Giảng viên này nếu có gửi mảng ClassIds
        if (Array.isArray(ClassIds) && ClassIds.length > 0) {
            const validClassIds = ClassIds.map((id) => Number(id)).filter((id) => !isNaN(id) && id > 0);

            if (validClassIds.length > 0) {
                const updateClassRequest = pool.request();
                updateClassRequest.input("TeacherId", sql.Int, newTeacherId);

                const inClauseParams = validClassIds.map((id, index) => {
                    const paramName = `ClassId_${index}`;
                    updateClassRequest.input(paramName, sql.Int, id);
                    return `@${paramName}`;
                }).join(", ");

                await updateClassRequest.query(`
                    UPDATE Classes
                    SET TeacherId = @TeacherId
                    WHERE ClassId IN (${inClauseParams})
                `);
            }
        }

        return NextResponse.json({
            message: "Tạo hồ sơ giảng viên, tài khoản và phân công lớp dạy thành công!",
            TeacherId: newTeacherId,
        }, { status: 201 });

    } catch (err: any) {
        console.error("Lỗi khi Admin tạo giảng viên:", err);

        if (err?.number === 2627 || err?.number === 2601) {
            return NextResponse.json(
                { message: "Mã giảng viên, Email hoặc Username bị trùng lặp trong CSDL" },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Lỗi khi lưu vào CSDL: " + (err?.message || "Lỗi không xác định") },
            { status: 500 }
        );
    }
}