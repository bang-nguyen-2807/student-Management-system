import { connnectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import sql from "mssql";
// DELETE
export async function DELETE(req : Request , {params} : {params : Promise<{id:string}>}){
    try{
        const {id} = await params;
        const pool = await connnectDB();
        await pool.request()
            .input("StudentId" , sql.Int , Number(id))
            .query(
                `
                DELETE FROM Users WHERE StudentId = @StudentId;
                DELETE FROM Students
                WHERE StudentId = @StudentId
                `
            )
            return NextResponse.json({message : "Deleted successfully"})
    }
    catch(err : any){
        console.log(err);
        return NextResponse.json({message : "Error deleting"} , {status : 500})
    }
}
// PUT
export async function PUT(req : Request , {params} : {params : Promise<{id : string}>}){
    try{
        const {id} = await params;
        const body = await req.json();
        const {StudentCode , FullName , Gender , Birthday , Phone , Email , Score , ClassId} = body;
        const pool = await connnectDB();
        await pool.request()
            .input("StudentId" , sql.Int , Number(id)) // dùng để truyền id để update trong query
            .input("StudentCode" , sql.VarChar , StudentCode)
            .input("FullName" , sql.NVarChar , FullName)
            .input("Gender" , sql.Bit , Number(Gender))
            .input("Birthday" , sql.Date , new Date(Birthday))
            .input("Phone" , sql.VarChar , Phone)
            .input("Email" , sql.VarChar , Email)
            .input("Score" , sql.Decimal(4,2) , Number(Score))
            .input("ClassId" , sql.Int , Number(ClassId))
            .query(
                `
                UPDATE Students 
                SET 
                StudentCode = @StudentCode,
                FullName = @FullName,
                Gender = @Gender,
                Birthday = @Birthday,
                Phone = @Phone,
                Email = @Email,
                Score = @Score,
                ClassId = @ClassId
                WHERE StudentId = @StudentId
                `
            )
        return NextResponse.json({message : "student updated successfully"} , {status : 201})

    }catch(err : any){
        console.log("Error updating : " , err);
        return NextResponse.json({message : "error updating" + (err?.message || "Lỗi không xác định")} , {status : 500})
    }
}