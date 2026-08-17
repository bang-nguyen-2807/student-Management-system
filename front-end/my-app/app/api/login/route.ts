import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import sql from "mssql";

type Role = "STUDENT" | "TEACHER" | "ADMIN";

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        if (!username || !password) {
            return NextResponse.json(
                { message: "Vui lòng nhập tên tài khoản và mật khẩu" },
                { status: 400 }
            );
        }

        // Hardcoded admin fallback (nếu dùng tài khoản admin mẫu)
        if (username === "admin" && (password === "123" || password === "123456")) {
            const res = NextResponse.json<{ role: Role }>({ role: "ADMIN" });
            res.cookies.set("role", "ADMIN", { path: "/" });
            res.cookies.set("username", "admin", { path: "/" });
            return res;
        }

        const pool = await connnectDB();

        // Truy vấn thông tin tài khoản từ bảng Users kèm LEFT JOIN với bảng Teacher (số ít) và Students
        const userResult = await pool.request()
            .input("Username", sql.NVarChar, username.trim())
            .input("Password", sql.NVarChar, password)
            .query(`
                SELECT 
                    u.UserId,
                    u.Username,
                    u.FullName,
                    u.Role,
                    u.StudentId,
                    u.TeacherId,
                    s.StudentCode,
                    t.TeacherCode
                FROM Users u
                LEFT JOIN Students s ON u.StudentId = s.StudentId
                LEFT JOIN Teacher t ON u.TeacherId = t.TeacherId
                WHERE u.Username = @Username
                  AND u.Password = @Password
            `);

        if (userResult.recordset.length === 0) {
            return NextResponse.json(
                { message: "Sai tên tài khoản hoặc mật khẩu" },
                { status: 401 }
            );
        }

        const user = userResult.recordset[0];
        const dbRole = String(user.Role).toUpperCase(); // ADMIN | TEACHER | STUDENT

        let clientRole: Role = "STUDENT";
        if (dbRole === "ADMIN") clientRole = "ADMIN";
        else if (dbRole === "TEACHER") clientRole = "TEACHER";
        else if (dbRole === "STUDENT") clientRole = "STUDENT";

        const res = NextResponse.json<{ role: Role }>({ role: clientRole });

        // Thiết lập Cookies chung
        res.cookies.set("role", clientRole, { path: "/" });
        res.cookies.set("username", user.Username, { path: "/" });

        // Thiết lập Cookies mở rộng nếu có
        if (clientRole === "STUDENT") {
            if (user.StudentId) {
                res.cookies.set("studentId", user.StudentId.toString(), { path: "/" });
            }
            if (user.StudentCode) {
                res.cookies.set("studentCode", user.StudentCode, { path: "/" });
            }
        } else if (clientRole === "TEACHER") {
            if (user.TeacherId) {
                res.cookies.set("teacherId", user.TeacherId.toString(), { path: "/" });
            }
            if (user.TeacherCode) {
                res.cookies.set("teacherCode", user.TeacherCode, { path: "/" });
            }
        }

        return res;
    } catch (error: any) {
        console.error("Lỗi khi đăng nhập:", error);
        return NextResponse.json(
            { message: "Lỗi hệ thống khi đăng nhập: " + (error?.message || "Lỗi không xác định") },
            { status: 500 }
        );
    }
}