import { TeacherManagerStudentServices } from "../../../Services/teacher/managerStudent/teacherManagerStudent.services";
import { Request , Response } from "express";
import { StatusCodes } from 'http-status-codes';
export class TeacherManagerStudentController{
    private teacherManagerStudentServices : TeacherManagerStudentServices;
    constructor(){
        this.teacherManagerStudentServices = new TeacherManagerStudentServices();
    }
    totalStudentController = async(req : Request<{teacherId : number}> , res : Response)=>{ // total number of students supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.totalStudentServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND: StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    totalClassesController = async(req : Request<{teacherId : number}> , res : Response)=>{// total number of classes supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId) {
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher ko hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.totalClassesServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            const status = err.message.includes('không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({message : err.message})
        }
    }
    totalMaleStudentController = async(req : Request<{teacherId : number}> , res : Response)=>{ // total number of male student supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.totalMaleStudentServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    totalFemaleStudentController = async(req : Request<{teacherId : number}> , res : Response)=>{ // total number of female student supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.totalFemaleStudentServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    avarageScoreController = async(req : Request<{teacherId : number}> , res : Response)=>{ // average score of students supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.avarageScoreServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    studentSuccessController = async(req : Request<{teacherId : number}> , res : Response)=>{ // total number of students passed supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.studentSuccessServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    studentFalseController = async(req : Request<{teacherId : number}> , res : Response)=>{ // total number of students failed supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.studentFalseServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    listClassByTeacherController = async(req : Request<{teacherId : number}> , res : Response)=>{ // list of classes supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.listClassByTeacherServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    listStudentByTeacherController = async(req : Request<{teacherId : number}> , res : Response)=>{ // list of students supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.listStudentByTeacherServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    listStudentTopController = async(req : Request<{teacherId : number}> , res : Response)=>{ // top 5 students with highest score supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.listStudentTopServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }
    listStudentFalseController = async(req : Request<{teacherId : number}> , res : Response)=>{ // list of students with score < 5 supervised by the teacher
        try{
            const teacherId = req.params.teacherId;
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            const result = await this.teacherManagerStudentServices.listStudentFalseServices(teacherId)
            return res.status(StatusCodes.OK).json(result)
        }catch(error : any){
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ message: error.message });   
        }
    }

    // Controller gộp toàn bộ dữ liệu thống kê quản lý học sinh theo giáo viên vào 1 API duy nhất
    getDashboardSummaryController = async(req : Request<{teacherId : number}> , res : Response)=>{
        try{
            // Lấy teacherId truyền từ URL (ví dụ: /summary/1)
            const teacherId = req.params.teacherId;
            
            // Kiểm tra nếu không có teacherId thì trả về lỗi 400 Bad Request
            if(!teacherId){
                return res.status(StatusCodes.BAD_REQUEST).json({success : false , message : "Id teacher không hợp lệ"})
            }
            
            // Gọi tầng Service để lấy dữ liệu gộp bằng Promise.all()
            const result = await this.teacherManagerStudentServices.getDashboardSummaryServices(teacherId);
            
            // Trả về dữ liệu JSON dạng 1 Object tổng hợp với mã HTTP Status 200 (Success)
            return res.status(StatusCodes.OK).json({
                success: true,
                data: result
            })
        }catch(error : any){
            // Nếu có lỗi phát sinh trong hệ thống/database, bắt lỗi và trả về cho client
            const status = error.message.includes('Không tìm thấy') ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ success: false, message: error.message });   
        }
    }
}