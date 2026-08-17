import { TeacherDashboardServices } from "../../../Services/teacher/dashboard/teacherDashboard.services";
import { Request , Response } from "express";

export class TeacherDashboardController{
    private teacherDashboardServices : TeacherDashboardServices;
    constructor(){
        this.teacherDashboardServices = new TeacherDashboardServices();
    }
    listTeacherController = async(req : Request , res:Response)=>{
        try{
            const result = await this.teacherDashboardServices.listTeacherServices();
            return res.status(200).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? 404 : 500;
            return res.status(status).json({ message: error.message });   
        }
    }
    infoTeacherController = async (req : Request<{username : string}> , res : Response) =>{
        try{
            const username = req.params.username;
            if(!username){
                return res.status(400).json({success : false , message : "username không hợp lệ"})
            }
            const result = await this.teacherDashboardServices.infoTeacherServices(username);
            return res.status(200).json(result);
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? 404 : 500;
            return res.status(status).json({ message: error.message });   
        }
    }
    totalStudentByTeacherController = async (req : Request<{id : string}> , res : Response)=>{
        try{
            const id = parseInt(req.params.id)
            if(isNaN(id)){
                return res.status(400).json({success : false , message : "id không hợp lệ"})
            }
            const result = await this.teacherDashboardServices.totalStudentByTeacherServices(id);
            return res.status(200).json(result)
            
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? 404 : 500;
            return res.status(status).json({ message: error.message });   
        }
    }
    
}