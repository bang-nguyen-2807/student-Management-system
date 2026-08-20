import { connnectDB } from "../../../config/database";
import sql from "mssql";

export class StudentDashboardRepo {
    // Lấy thông tin tổng quan của sinh viên theo studentId
    async getStudentDashboardInfo(studentId: number) {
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
                c.Description AS ClassDescription,
                t.TeacherId,
                t.TeacherCode,
                t.FullName AS TeacherName,
                t.Phone AS TeacherPhone,
                t.Email AS TeacherEmail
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

    // Lấy sĩ số bạn cùng lớp
    async getClassmatesCount(classId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT COUNT(*) AS TotalClassmates
            FROM Students
            WHERE ClassId = @ClassId;
        `;
        const result = await pool.request()
            .input("ClassId", sql.Int, classId)
            .query(query);

        return result.recordset[0]?.TotalClassmates || 0;
    }
}
