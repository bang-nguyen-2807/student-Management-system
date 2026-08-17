import { TeacherDashboardRepo } from './../../../Repositories/teacher/dashboard/teacherDashboard.repositories';
export class TeacherDashboardServices{
    private teacherDashboardRepo : TeacherDashboardRepo;
    constructor(){
        this.teacherDashboardRepo = new TeacherDashboardRepo();
    }
    async listTeacherServices(){
        const listTeacher = await this.teacherDashboardRepo.listTeacher();
        if(listTeacher){
            return listTeacher
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async infoTeacherServices(username : string){ // lấy thông tin teacher
        const infoTeacher = await this.teacherDashboardRepo.infoTeacher(username);
        if(!infoTeacher){
            return{status : 400 , message : "lỗi lấy thông tin teacher"};
        }
        return infoTeacher;

    }
    async totalStudentByTeacherServices(teacherId : number){// tổng số sinh viên mà teacher đó dạy
        const count = await this.teacherDashboardRepo.totalStudentByTeacher(teacherId);
        if(!count){
            return{status : 400 , message : "lỗi lấy dữ liệu"}
        }
        return count;
        

    }
}