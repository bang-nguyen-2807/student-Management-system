import { connnectDB } from "../../../config/database";
import sql from "mssql";

export class TeacherScoreRepo {
    // Lấy danh sách sinh viên kèm điểm số thuộc các lớp do giáo viên phụ trách
    async listStudentScoreByTeacher(teacherId: number) {
        const pool = await connnectDB();
        let query = `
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
                s.Score,
                c.ClassId,
                c.ClassName
            FROM Students s
            INNER JOIN Classes c
                ON s.ClassId = c.ClassId
            WHERE c.TeacherId = @TeacherId
            ORDER BY s.StudentId;
        `;
        const result = await pool.request().input("TeacherId", sql.Int, teacherId).query(query);
        return result.recordset;
    }

    // Lấy danh sách lớp do giáo viên phụ trách (dùng cho dropdown đổi lớp)
    async listClassesByTeacher(teacherId: number) {
        const pool = await connnectDB();
        let query = `
            SELECT
                c.ClassId,
                c.ClassName
            FROM Classes c
            WHERE c.TeacherId = @TeacherId
            ORDER BY c.ClassId;
        `;
        const result = await pool.request().input("TeacherId", sql.Int, teacherId).query(query);
        return result.recordset;
    }

    // Cập nhật điểm của sinh viên
    async updateStudentScore(studentId: number, score: number) {
        const pool = await connnectDB();
        let query = `
            UPDATE Students
            SET Score = @Score,
                UpdatedAt = GETDATE()
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .input("Score", sql.Decimal(4, 2), score)
            .query(query);
        return result.rowsAffected[0] > 0;
    }

    // Đổi lớp cho sinh viên
    async changeStudentClass(studentId: number, classId: number) {
        const pool = await connnectDB();
        let query = `
            UPDATE Students
            SET ClassId = @ClassId,
                UpdatedAt = GETDATE()
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .input("ClassId", sql.Int, classId)
            .query(query);
        return result.rowsAffected[0] > 0;
    }

    // Xóa sinh viên khỏi lớp mình dạy (xóa sinh viên khỏi hệ thống/lớp)
    async removeStudentFromClass(studentId: number) {
        const pool = await connnectDB();
        let query = `
            DELETE FROM Students
            WHERE StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(query);
        return result.rowsAffected[0] > 0;
    }
}
