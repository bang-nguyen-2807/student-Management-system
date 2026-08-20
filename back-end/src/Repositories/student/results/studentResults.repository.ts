import { connnectDB } from "../../../config/database";
import sql from "mssql";

export class StudentResultsRepo {
    // Lấy bảng điểm & thông tin xếp loại học lực của sinh viên
    async getStudentResults(studentId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT 
                s.StudentId,
                s.StudentCode,
                s.FullName,
                s.Score,
                c.ClassId,
                c.ClassName,
                c.Description AS ClassDescription
            FROM Students s
            INNER JOIN Classes c ON s.ClassId = c.ClassId
            WHERE s.StudentId = @StudentId;
        `;
        const result = await pool.request()
            .input("StudentId", sql.Int, studentId)
            .query(query);

        return result.recordset[0] || null;
    }

    // Lấy thống kê trung bình điểm của toàn lớp để so sánh
    async getClassAverageScore(classId: number) {
        const pool = await connnectDB();
        const query = `
            SELECT 
                AVG(Score) AS ClassAverageScore,
                COUNT(*) AS TotalClassStudents
            FROM Students
            WHERE ClassId = @ClassId;
        `;
        const result = await pool.request()
            .input("ClassId", sql.Int, classId)
            .query(query);

        return result.recordset[0] || { ClassAverageScore: 0, TotalClassStudents: 0 };
    }
}
