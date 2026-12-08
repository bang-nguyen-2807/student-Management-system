import { connnectDB } from "../../../config/database";
import sql from "mssql";
import { redis } from "../../../config/redis";

export class StudentProfileRepo {
    // Lấy thông tin chi tiết hồ sơ cá nhân sinh viên
    async getStudentProfile(studentId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT 
                s.StudentId,
                s.StudentCode,
                s.FullName,
                CASE 
                    WHEN s.Gender = 1 THEN N'Nam'
                    ELSE N'Nữ'
                END AS Gender,
                s.Birthday,
                s.Phone,
                s.Email,
                s.Address,
                s.Score,
                c.ClassId,
                c.ClassName,
                u.Username
            FROM Students s
            INNER JOIN Classes c ON s.ClassId = c.ClassId
            LEFT JOIN Users u ON u.StudentId = s.StudentId
            WHERE s.StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(query);

        return result.recordset[0] || null;
    }

    // Cập nhật SĐT, Email, Địa chỉ sinh viên
    async updateStudentProfile(studentId: number, phone: string, email: string, address: string) {
        const pool = await connnectDB();
        // Lấy TeacherId của lớp sinh viên hiện tại trước khi cập nhật
        const teacherResult = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(`
                SELECT c.TeacherId
                FROM Students s
                INNER JOIN Classes c ON s.ClassId = c.ClassId
                WHERE s.StudentId = @StudentId;
            `);

        const teacherId: number | undefined = teacherResult.recordset[0]?.TeacherId;
        const query = `
            UPDATE Students
            SET Phone = @Phone,
                Email = @Email,
                Address = @Address,
                UpdatedAt = GETDATE()
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .input("Phone", sql.VarChar(15), phone)
            .input("Email", sql.VarChar(100), email)
            .input("Address", sql.NVarChar(255), address)
            .query(query);
        if(result.rowsAffected[0] > 0 && teacherId) {
            await redis.del(`Teacher:Students:${teacherId}`);
        }       
        return result.rowsAffected[0] > 0;
    }

    // Lấy thông tin user đăng nhập của sinh viên
    async getUserByStudentId(studentId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT UserId, Username, Password
            FROM Users
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(query);

        return result.recordset[0] || null;
    }

    // Đổi mật khẩu tài khoản sinh viên trong bảng Users
    async changeStudentPassword(studentId: number, newPassword: string) {
        const pool = await connnectDB();
        const query = `
            UPDATE Users
            SET Password = @Password
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .input("Password", sql.NVarChar(255), newPassword)
            .query(query);

        return result.rowsAffected[0] > 0;
    }
}
