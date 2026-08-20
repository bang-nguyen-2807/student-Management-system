import { connnectDB } from "../../../config/database";
import sql from "mssql";

export class StudentClassRepo {
    // Lấy thông tin chi tiết Lớp học & Giáo viên chủ nhiệm theo studentId
    async getClassInfoByStudent(studentId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT 
                c.ClassId,
                c.ClassName,
                c.Description,
                c.CreatedAt AS ClassCreatedAt,
                t.TeacherId,
                t.TeacherCode,
                t.FullName AS TeacherName,
                CASE 
                    WHEN t.Gender = 1 THEN N'Nam'
                    ELSE N'Nữ'
                END AS TeacherGender,
                t.Phone AS TeacherPhone,
                t.Email AS TeacherEmail,
                t.Address AS TeacherAddress
            FROM Students s
            INNER JOIN Classes c ON s.ClassId = c.ClassId
            LEFT JOIN Teacher t ON c.TeacherId = t.TeacherId
            WHERE s.StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(query);

        return result.recordset[0] || null;
    }

    // Lấy danh sách tất cả bạn học cùng lớp
    async getClassmatesList(classId: number) {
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
                s.Score
            FROM Students s
            WHERE s.ClassId = @ClassId
            ORDER BY s.StudentId ASC;
        `;
        const result = await pool.request()
            .input("ClassId", sql.Int, classId)
            .query(query);

        return result.recordset;
    }
}
