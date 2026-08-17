import { connnectDB } from "../../../config/database";
import { totalTeacher } from "../../../types/teacher/dashboard/teacherDashboard.types";
import sql from "mssql";
export class TeacherDashboardRepo{
    // get 
    async listTeacher(){ // lấy danh sách teacher
        const pool = await connnectDB();
        let teacherListQuery = `
            SELECT  t.TeacherId,
                    t.TeacherCode,
                    t.FullName,
                    t.Gender,
                    t.Birthday,
                    t.Phone,
                    t.Email,
                    t.Address
            FROM Teacher t
        `;
        const result = await pool.request().query(teacherListQuery);
        return result.recordset;
    }
    async infoTeacher(username : string){// lấy thông tin teacher
        const pool = await connnectDB();
        let teacherInfoQuery = `
                SELECT
                    u.UserId,
                    u.Username,
                    u.TeacherId,
                    t.TeacherCode,
                    t.FullName,
                    t.Gender,
                    t.Birthday,
                    t.Phone,
                    t.Email,
                    t.Address
                FROM Users u
                INNER JOIN Teacher t
                    ON u.TeacherId = t.TeacherId
                WHERE u.Username = @Username
                AND u.Role = 'Teacher';
        `
        const result = await pool.request().input("Username", sql.NVarChar, username).query(teacherInfoQuery);
        return result.recordset;
    }
    async totalStudentByTeacher(teacherId : number): Promise<totalTeacher[]>{
        try{
            const pool = await connnectDB();
            
            const result = await pool.request().input("TeacherId", sql.Int, teacherId).query(
                `
                    SELECT
                        COUNT(s.StudentId) AS TotalStudents
                    FROM Classes c
                    INNER JOIN Students s
                        ON c.ClassId = s.ClassId
                    WHERE c.TeacherId = @TeacherId;
                `
            )
            return result.recordset;
        }catch(err){
            console.log(err , "lỗi lấy dữ liệu")
            throw err
        }
    }
}