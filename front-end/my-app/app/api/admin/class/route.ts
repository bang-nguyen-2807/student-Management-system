import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
export async function GET() {
    try{
        const pool = await connnectDB();
        const res = await pool.request().query(`SELECT ClassId , ClassName  FROM Classes ORDER BY ClassId`) 
        return NextResponse.json(res.recordset) 
    }catch(error:any){
        console.log("Không thể lấy danh sách lớp: " + error.message);
        return NextResponse.json({error : "Không thể lấy danh sách lớp"} , {status : 500})
    }
}