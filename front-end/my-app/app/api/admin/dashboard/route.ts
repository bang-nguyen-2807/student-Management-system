import { NextResponse } from "next/server";
import { connnectDB } from "@/lib/db";
export async function GET() {
    try {
        //connecting db
        const pool = await connnectDB();
        // create request query for sqlServer
        // create list with total number of student , male student , female student , total class , average score 
        const result = await pool.request().query(`
            SELECT
        (SELECT COUNT(*) FROM Students) AS TotalStudents,
        (SELECT COUNT(*) FROM Students WHERE Gender = 1) AS MaleStudents,
        (SELECT COUNT(*) FROM Students WHERE Gender = 0) AS FemaleStudents,
        (SELECT COUNT(*) FROM Classes) AS TotalClasses,
        (SELECT AVG(Score) FROM Students) AS AverageScore;
        `)
        return NextResponse.json(result.recordset)
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Error fetching dashboard data" }, { status: 500 });
    }
}