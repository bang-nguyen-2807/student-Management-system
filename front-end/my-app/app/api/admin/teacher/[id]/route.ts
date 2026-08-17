import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import * as sql from "mssql";

// DELETE - Xóa giảng viên, giải phóng lớp học và tài khoản liên kết
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const teacherId = Number(id);

        if (isNaN(teacherId)) {
            return NextResponse.json({ message: "ID giảng viên không hợp lệ" }, { status: 400 });
        }

        const pool = await connnectDB();

        //  Giải phóng TeacherId khỏi các Lớp học đang phụ trách
        await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .query(`UPDATE Classes SET TeacherId = NULL WHERE TeacherId = @TeacherId`);

        //  Xóa tài khoản đăng nhập liên kết trong bảng Users
        await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .query(`DELETE FROM Users WHERE TeacherId = @TeacherId`);

        //  Xóa hồ sơ giảng viên trong bảng Teacher
        await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .query(`DELETE FROM Teacher WHERE TeacherId = @TeacherId`);

        return NextResponse.json({ message: "Xóa giảng viên và các dữ liệu liên kết thành công!" });
    } catch (err: any) {
        console.error("Lỗi khi xóa giảng viên:", err);
        return NextResponse.json(
            { message: "Không thể xóa giảng viên: " + (err?.message || "Lỗi không xác định") },
            { status: 500 }
        );
    }
}

// PUT - Cập nhật thông tin giảng viên, tài khoản và phân công lớp dạy
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const teacherId = Number(id);

        if (isNaN(teacherId)) {
            return NextResponse.json({ message: "ID giảng viên không hợp lệ" }, { status: 400 });
        }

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
            ClassIds, // Mảng ID lớp học phụ trách (ví dụ: [1, 3])
        } = body;

        // Kiểm tra dữ liệu bắt buộc
        if (!TeacherCode || !FullName || Birthday === undefined || Birthday === null) {
            return NextResponse.json(
                { message: "Vui lòng nhập đầy đủ Mã giảng viên, Họ tên và Ngày sinh" },
                { status: 400 }
            );
        }

        //Validate định dạng ngày sinh
        const parsedDate = new Date(Birthday);
        if (isNaN(parsedDate.getTime())) {
            return NextResponse.json(
                { message: "Ngày sinh không hợp lệ" },
                { status: 400 }
            );
        }

        const genderBit = (Gender === true || Gender === 1 || Gender === "1" || Gender === "true") ? 1 : 0;
        const pool = await connnectDB();

        // Kiểm tra trùng lặp TeacherCode hoặc Email trong bảng Teacher (trừ giảng viên đang chỉnh sửa)
        const checkExistTeacher = await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .input("TeacherCode", sql.VarChar, TeacherCode)
            .input("Email", sql.VarChar, Email || "")
            .query(`
                SELECT TeacherCode, Email FROM Teacher 
                WHERE TeacherId <> @TeacherId
                  AND (TeacherCode = @TeacherCode OR (Email IS NOT NULL AND Email <> '' AND Email = @Email))
            `);

        if (checkExistTeacher.recordset.length > 0) {
            const existing = checkExistTeacher.recordset[0];
            if (existing.TeacherCode === TeacherCode) {
                return NextResponse.json({ message: "Mã giảng viên đã bị trùng với giảng viên khác" }, { status: 400 });
            }
            if (Email && existing.Email === Email) {
                return NextResponse.json({ message: "Email đã được sử dụng bởi giảng viên khác" }, { status: 400 });
            }
        }

        // Kiểm tra trùng lặp Username trong bảng Users (trừ tài khoản của giảng viên này)
        if (Username) {
            const checkExistUser = await pool.request()
                .input("TeacherId", sql.Int, teacherId)
                .input("Username", sql.NVarChar, String(Username).trim())
                .query(`
                    SELECT Username FROM Users 
                    WHERE Username = @Username 
                      AND (TeacherId IS NULL OR TeacherId <> @TeacherId)
                `);

            if (checkExistUser.recordset.length > 0) {
                return NextResponse.json(
                    { message: "Tên tài khoản (Username) này đã được sử dụng bởi tài khoản khác" },
                    { status: 400 }
                );
            }
        }

        // Cập nhật hồ sơ giảng viên trong bảng Teacher
        await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .input("TeacherCode", sql.VarChar, TeacherCode)
            .input("FullName", sql.NVarChar, FullName)
            .input("Gender", sql.Bit, genderBit)
            .input("Birthday", sql.Date, parsedDate)
            .input("Phone", sql.VarChar, Phone || null)
            .input("Email", sql.VarChar, Email || null)
            .input("Address", sql.NVarChar, Address || null)
            .query(`
                UPDATE Teacher 
                SET 
                    TeacherCode = @TeacherCode,
                    FullName = @FullName,
                    Gender = @Gender,
                    Birthday = @Birthday,
                    Phone = @Phone,
                    Email = @Email,
                    Address = @Address
                WHERE TeacherId = @TeacherId
            `);

        //  Quản lý Tài khoản Đăng nhập trong bảng Users
        if (Username) {
            // Kiểm tra xem giảng viên này đã có tài khoản trong Users chưa
            const userCheck = await pool.request()
                .input("TeacherId", sql.Int, teacherId)
                .query(`SELECT UserId FROM Users WHERE TeacherId = @TeacherId`);

            if (userCheck.recordset.length > 0) {
                // Đã có tài khoản -> Cập nhật Username, FullName (và Mật khẩu nếu nhập Mật khẩu mới)
                const userUpdateRequest = pool.request()
                    .input("TeacherId", sql.Int, teacherId)
                    .input("Username", sql.NVarChar, String(Username).trim())
                    .input("FullName", sql.NVarChar, FullName);

                let updateSql = `UPDATE Users SET Username = @Username, FullName = @FullName`;
                if (Password && String(Password).trim() !== "") {
                    userUpdateRequest.input("Password", sql.NVarChar, String(Password));
                    updateSql += `, Password = @Password`;
                }
                updateSql += ` WHERE TeacherId = @TeacherId`;

                await userUpdateRequest.query(updateSql);
            } else if (Password) {
                // Chưa có tài khoản -> Tạo mới tài khoản
                await pool.request()
                    .input("Username", sql.NVarChar, String(Username).trim())
                    .input("Password", sql.NVarChar, String(Password))
                    .input("FullName", sql.NVarChar, FullName)
                    .input("TeacherId", sql.Int, teacherId)
                    .query(`
                        INSERT INTO Users 
                        (Username, Password, FullName, Role, TeacherId)
                        VALUES (@Username, @Password, @FullName, 'Teacher', @TeacherId)
                    `);
            }
        }

        // Cập nhật Phân công Lớp dạy trong bảng Classes
        // Xóa phân công cũ của giảng viên này
        await pool.request()
            .input("TeacherId", sql.Int, teacherId)
            .query(`UPDATE Classes SET TeacherId = NULL WHERE TeacherId = @TeacherId`);

        //  Cập nhật danh sách các lớp mới nếu có
        if (Array.isArray(ClassIds) && ClassIds.length > 0) {
            const validClassIds = ClassIds.map((id) => Number(id)).filter((id) => !isNaN(id) && id > 0);

            if (validClassIds.length > 0) {
                const updateClassRequest = pool.request();
                updateClassRequest.input("TeacherId", sql.Int, teacherId);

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
            message: "Cập nhật hồ sơ giảng viên, tài khoản và lớp giảng dạy thành công!",
        }, { status: 200 });

    } catch (err: any) {
        console.error("Lỗi khi cập nhật giảng viên:", err);

        if (err?.number === 2627 || err?.number === 2601) {
            return NextResponse.json(
                { message: "Mã giảng viên, Email hoặc Username bị trùng lặp trong CSDL" },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Lỗi khi cập nhật CSDL: " + (err?.message || "Lỗi không xác định") },
            { status: 500 }
        );
    }
}
