import { connnectDB } from "../../../config/database";
import sql from "mssql"
import { redis } from "../../../config/redis";
export class TeacherManagerStudentRepo{
    // GET total number of students supervised by the teacher
    async totalStudent(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
            COUNT(s.StudentId) AS TotalStudents
        FROM Classes c
        INNER JOIN Students s
            ON c.ClassId = s.ClassId
        WHERE c.TeacherId = @TeacherId;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    //GET total number of classes supervised by the teacher
    async totalClasses(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
                COUNT(*) AS TotalClasses
            FROM Classes
            WHERE TeacherId = @TeacherId;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET total number of male student supervised by the teacher
    async totalMaleStudent(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
                COUNT(s.StudentId) AS MaleStudents
            FROM Classes c
            INNER JOIN Students s
             ON c.ClassId = s.ClassId
            WHERE c.TeacherId = @TeacherId
            AND s.Gender = 1;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET total number of female student supervised by the teacher
    async totalFemaleStudent(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
             COUNT(s.StudentId) AS FemaleStudents
            FROM Classes c
            INNER JOIN Students s
             ON c.ClassId = s.ClassId
            WHERE c.TeacherId = @TeacherId
            AND s.Gender = 0;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET avarage score
    async avarageScore(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
                ISNULL(AVG(s.Score), 0) AS AverageScore
            FROM Classes c
            INNER JOIN Students s
                ON c.ClassId = s.ClassId
            WHERE c.TeacherId = @TeacherId;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    //GET student success
    async studentSuccess(teacherId : number){
        const pool = await connnectDB();
        let query = `
             SELECT
                COUNT(s.StudentId) AS PassedStudents
            FROM Classes c
            INNER JOIN Students s
                ON c.ClassId = s.ClassId
            WHERE c.TeacherId = @TeacherId
            AND s.Score >= 5;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET student false
    async studentFalse(teacherId : number){
        const pool = await connnectDB();
        let query = `
        SELECT
            COUNT(s.StudentId) AS FailedStudents
        FROM Classes c
        INNER JOIN Students s
            ON c.ClassId = s.ClassId
        WHERE c.TeacherId = @TeacherId
        AND s.Score < 5;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET List class by teacher
    async listClassByTeacher(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
                c.ClassId,
                c.ClassName,
                c.Description,
                c.CreatedAt,
                COUNT(s.StudentId) AS StudentCount
            FROM Classes c
            LEFT JOIN Students s
                ON c.ClassId = s.ClassId
            WHERE c.TeacherId = @TeacherId
            GROUP BY
                c.ClassId,
                c.ClassName,
                c.Description,
                c.CreatedAt
            ORDER BY c.ClassId;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET List student by teacher
    async listStudentByTeacher(teacherId : number){
        const cacheKey = `Teacher:Students:${teacherId}`;
        const catched = await redis.get(cacheKey);
        if(catched !== null){
            return JSON.parse(catched);
        }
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
                s.Address,
                s.Score,
                c.ClassId,
                c.ClassName
            FROM Students s
            INNER JOIN Classes c
                ON s.ClassId = c.ClassId
            WHERE c.TeacherId = @TeacherId
            ORDER BY s.StudentId;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        await redis.set(cacheKey, JSON.stringify(result.recordset), {
            EX: 60, // Cache for 5 minutes
        });
        return result.recordset
    }
    // GET 5 top student success
    async listStudentTop(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT TOP 5
                s.StudentId,
                s.StudentCode,
                s.FullName,
                s.Score,
                c.ClassName
            FROM Students s
            INNER JOIN Classes c
                ON s.ClassId = c.ClassId
            WHERE c.TeacherId = @TeacherId
            ORDER BY s.Score DESC;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
    // GET student score < 5
    async listStudentFalse(teacherId : number){
        const pool = await connnectDB();
        let query = `
            SELECT
                s.StudentId,
                s.StudentCode,
                s.FullName,
                s.Score,
                c.ClassName
            FROM Students s
            INNER JOIN Classes c
                ON s.ClassId = c.ClassId
            WHERE c.TeacherId = @TeacherId
            AND s.Score < 5
            ORDER BY s.Score ASC;
        `
        const result = await pool.request().input("TeacherId" , sql.Int , teacherId).query(query);
        return result.recordset
    }
}
