import { connnectDB } from "@/lib/db";
import sql from "mssql";
import { NextResponse } from "next/server";
// GET NOT SEARCH
// export async function GET() {
//     try{
//         // kết nối db
//         const pool = await connnectDB();
//         const res = await pool.request().query(
//             `
//             SELECT  s.StudentId,
//                     s.StudentCode,
//                     s.FullName,
//                     s.Gender,
//                     s.Birthday,
//                     s.Phone,
//                     s.Email,
//                     s.Score,
//                     c.ClassName
//             FROM Students s
//             INNER JOIN Classes c
//                 ON s.ClassId = c.ClassId
//             ORDER BY s.StudentId
//             `
//         )
//         // response 
//         return NextResponse.json(res.recordset)
//     }
//     catch(err){
//         console.log(err)
//         return NextResponse.json({message:"Error fetching students"},{status:500})
//     }
// }

// GET WITH SEARCH
export async function GET(req : Request){
    try{
        // 1. Lấy từ khóa "search" từ URL (Ví dụ: /api/admin/student?search=Nam)
        const {searchParams} = new URL(req.url); // có nghĩa là lấy phần query parameters (tham số trên URL) từ req.url.
        const classId = searchParams.get("ClassId") || "";
        const search = searchParams.get("search") || "";
        const gender = searchParams.get("gender") || "";
        // sau này sẽ mở rông thêm score : score from -> to (vd : 8 -> 10 gôm những sinh viên nào)
        // 2 . kết nối DB
        const pool = await connnectDB();
        // query not search (full student)
        const request = pool.request();
        let queryStudent = `
            SELECT  s.StudentId,
                    s.StudentCode,
                    s.FullName,
                    s.Gender,
                    s.Birthday,
                    s.Phone,
                    s.Email,
                    s.Score,
                    c.ClassName
            FROM Students s
            INNER JOIN Classes c ON s.ClassId = c.ClassId
        `;
        let arrQueryStudent : string[] = [];
        // truyền từ khóa tìm kiếm vào input -> thêm điều kiện WHERE (tìm theo Tên không phân biệt dấu, Mã SV, SĐT)
        if(search){
            arrQueryStudent.push(`
        (
            RIGHT(
                s.FullName,
                CHARINDEX(' ', REVERSE(RTRIM(s.FullName)) + ' ') - 1
            ) COLLATE Latin1_General_CI_AI LIKE @search
            OR s.StudentCode LIKE @search
            OR s.Phone LIKE @search
        )
    `);
            request.input("search" , sql.NVarChar(255) , `%${search}%`);
        }
        if(classId && classId !== "0"){ // Chỉ lọc theo ClassId khi classId hợp lệ (khác rỗng và khác "0"
            arrQueryStudent.push(` s.ClassId = @classId`);
            request.input("classId" , sql.Int , Number(classId));
        }
        if(gender !== ""){
            arrQueryStudent.push(` s.Gender = @gender`);
            request.input("gender" , sql.Bit , Number(gender));
        }
        // nối mệnh đề where trước 
        if(arrQueryStudent.length > 0){
            queryStudent += ` WHERE ` + arrQueryStudent.join(" AND "); // .join("and") trong JavaScript có nghĩa là nối tất cả phần tử của mảng arr lại thành một chuỗi, với "and" làm dấu phân cách.
        }
        // sắp xếp kết quả theo studentID
        queryStudent += ` ORDER BY s.StudentId`;
        // thực thi câu lệnh sql và trả về kết quả json
        const res = await request.query(queryStudent); 
        return NextResponse.json(res.recordset)
    }catch(err){
        console.log(err)
      return NextResponse.json({message:"Error fetching students"},{status:500})
    }
}

export async function POST(req : Request){
    try{
        const body = await req.json();
        const {StudentCode , FullName , Gender , Birthday , Phone , Email , Score , ClassId} = body;
        
        // // FIX 1: Validate dữ liệu truyền vào, đảm bảo không bỏ trống các trường bắt buộc
        if(
            !StudentCode ||
            !FullName ||
            Gender === undefined ||
            !Birthday ||
            !Phone ||
            !Email ||
            Score === undefined ||
            !ClassId
        ){
            return NextResponse.json({message:"Vui lòng điền đầy đủ tất cả các trường dữ liệu bắt buộc!"}, {status:400})
        }

        const pool = await connnectDB();
        await pool 
            .request()
            // // FIX 2: Ép kiểu dữ liệu chuẩn xác cho mssql parameters để tránh lỗi type mismatch trong SQL Server
            .input("StudentCode" , sql.VarChar , StudentCode)
            .input("FullName" , sql.NVarChar , FullName)
            .input("Gender" , sql.Bit , Number(Gender)) // // Chuyển sang 0 hoặc 1 kiểu Bit
            .input("Birthday" , sql.Date , new Date(Birthday)) // // Chuyển thành đối tượng Date hợp lệ
            .input("Phone" , sql.VarChar , Phone)
            .input("Email" , sql.VarChar , Email)
            .input("Score" , sql.Decimal(4,2) , Number(Score)) // // Ép kiểu Decimal cho điểm số
            .input("ClassId" , sql.Int , Number(ClassId)) // // Ép kiểu Int số nguyên cho FK ClassId
            .query(`
                INSERT INTO Students 
                (StudentCode,FullName,Gender,Birthday,Phone,Email,Score,ClassId)   
                VALUES (@StudentCode , @FullName , @Gender , @Birthday , @Phone , @Email , @Score , @ClassId)
            `)
        return NextResponse.json({message:"Student created successfully"} , {status : 201})
    }
    catch(err: any){
        console.log(err)
        // // FIX 3: Trả về thông báo lỗi chi tiết từ SQL (như trùng mã sinh viên, trùng email...) thay vì câu báo lỗi chung chung
        return NextResponse.json({message:"Lỗi khi lưu vào CSDL: " + (err?.message || "Lỗi không xác định")}, {status:500})
    }
}