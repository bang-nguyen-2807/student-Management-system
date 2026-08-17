import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import sql from "mssql";

type RoleInput = "ADMIN" | "TEACHER" | "STUDENT" | "Admin" | "Teacher" | "Student";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { username, password, fullName, role } = body;

        // 1. Kiểm tra dữ liệu đầu vào (Validation)
        if (!username || !password || !fullName || !role) {
            return NextResponse.json(
                { message: "Vui lòng nhập đầy đủ thông tin (Tên đăng nhập, Mật khẩu, Họ tên, Vai trò)" },
                { status: 400 }
            );
        }

        if (username.trim().length < 3) {
            return NextResponse.json(
                { message: "Tên đăng nhập phải có ít nhất 3 ký tự" },
                { status: 400 }
            );
        }

        if (password.length < 3) {
            return NextResponse.json(
                { message: "Mật khẩu phải có ít nhất 3 ký tự" },
                { status: 400 }
            );
        }

        // Chuẩn hóa Role cho Database ('Admin', 'Teacher', 'Student')
        let dbRole = "Student";
        const normalizedRole = String(role).toUpperCase();
        if (normalizedRole === "ADMIN") dbRole = "Admin";
        else if (normalizedRole === "TEACHER") dbRole = "Teacher";
        else if (normalizedRole === "STUDENT") dbRole = "Student";

        // 2. Kết nối Database
        const pool = await connnectDB();

        // 3. Kiểm tra Username đã tồn tại chưa
        const checkUser = await pool.request()
            .input("Username", sql.NVarChar, username.trim())
            .query("SELECT UserId FROM Users WHERE Username = @Username");

        if (checkUser.recordset.length > 0) {
            return NextResponse.json(
                { message: "Tên đăng nhập đã tồn tại. Vui lòng chọn tên khác." },
                { status: 400 }
            );
        }

        // 4. Thêm tài khoản mới vào bảng Users
        await pool.request()
            .input("Username", sql.NVarChar, username.trim())
            .input("Password", sql.NVarChar, password)
            .input("FullName", sql.NVarChar, fullName.trim())
            .input("Role", sql.NVarChar, dbRole)
            .query(`
                INSERT INTO Users (Username, Password, FullName, Role, CreatedAt)
                VALUES (@Username, @Password, @FullName, @Role, GETDATE())
            `);

        return NextResponse.json(
            { message: "Tạo tài khoản thành công!", success: true },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Lỗi khi tạo tài khoản:", error);
        return NextResponse.json(
            { message: "Lỗi hệ thống khi tạo tài khoản: " + (error?.message || "Lỗi không xác định") },
            { status: 500 }
        );
    }
}
