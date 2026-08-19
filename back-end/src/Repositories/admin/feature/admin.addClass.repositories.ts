import { connnectDB } from "../../../config/database";
import {Request} from "express"
import sql from "mssql";

export class AdminAddClassRepo{
    async addClass(req : Request){ //POST add classes in admin
        try{
            const body = req.body; // body : {ClassName , Description }
            const {ClassName , Description} = body;
            if(!ClassName || !Description){
                return {status : 400 , message : "Missing mandatory data"};
            }
            const pool = await connnectDB();
            let query = ` 
                INSERT INTO Classes (ClassName , Description)
                VALUES (@ClassName , @Description)
            `
            const res = await pool.request();
            res.input("ClassName" , sql.NVarChar(100) , ClassName);
            res.input("Description" , sql.NVarChar(255) , Description);
            return await res.query(query);
        }catch(error){
            console.log("Lỗi sql trong Repo" , error);
            throw error;
        }
        
    }
}