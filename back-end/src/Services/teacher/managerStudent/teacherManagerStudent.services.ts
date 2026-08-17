import { TeacherManagerStudentRepo } from './../../../Repositories/teacher/managerStudent/teacherManagerStudent.repositories';
export class TeacherManagerStudentServices{
    private teacherManagerStudentRepo : TeacherManagerStudentRepo;
    constructor(){
        this.teacherManagerStudentRepo = new TeacherManagerStudentRepo()
    }
    async totalStudentServices(teacherId : number){ // total number of students supervised by the teacher
        const totalStudent = await this.teacherManagerStudentRepo.totalStudent(teacherId)
        if(totalStudent){
            return totalStudent
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async totalClassesServices(teacherId : number){ // total number of classes supervised by the teacher
        const totalClasses = await this.teacherManagerStudentRepo.totalClasses(teacherId);
        if(totalClasses){
            return totalClasses;
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async totalMaleStudentServices(teacherId : number){// total number of male student supervised by the teacher
        const totalMaleStudent = await this.teacherManagerStudentRepo.totalMaleStudent(teacherId)
        if(totalMaleStudent){
            return totalMaleStudent
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async totalFemaleStudentServices(teacherId : number){ // total number of female student supervised by the teacher
        const totalFemaleStudent = await this.teacherManagerStudentRepo.totalFemaleStudent(teacherId)
        if(totalFemaleStudent){
            return totalFemaleStudent
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async avarageScoreServices(teacherId : number){ // average score of students supervised by the teacher
        const avarageScore = await this.teacherManagerStudentRepo.avarageScore(teacherId)
        if(avarageScore){
            return avarageScore
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async studentSuccessServices(teacherId : number){ // total number of students passed supervised by the teacher
        const studentSuccess = await this.teacherManagerStudentRepo.studentSuccess(teacherId)
        if(studentSuccess){
            return studentSuccess
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async studentFalseServices(teacherId : number){ // total number of students failed supervised by the teacher
        const studentFalse = await this.teacherManagerStudentRepo.studentFalse(teacherId)
        if(studentFalse){
            return studentFalse
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async listClassByTeacherServices(teacherId : number){ // list of classes supervised by the teacher
        const listClassByTeacher = await this.teacherManagerStudentRepo.listClassByTeacher(teacherId)
        if(listClassByTeacher){
            return listClassByTeacher
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async listStudentByTeacherServices(teacherId : number){ // list of students supervised by the teacher
        const listStudentByTeacher = await this.teacherManagerStudentRepo.listStudentByTeacher(teacherId)
        if(listStudentByTeacher){
            return listStudentByTeacher
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async listStudentTopServices(teacherId : number){ // top 5 students with highest score supervised by the teacher
        const listStudentTop = await this.teacherManagerStudentRepo.listStudentTop(teacherId)
        if(listStudentTop){
            return listStudentTop
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }
    async listStudentFalseServices(teacherId : number){ // list of students with score < 5 supervised by the teacher
        const listStudentFalse = await this.teacherManagerStudentRepo.listStudentFalse(teacherId)
        if(listStudentFalse){
            return listStudentFalse
        }
        return {status : 400 , message : "lỗi lấy thông tin"}
    }

    // Hàm gộp toàn bộ thông tin thống kê quản lý học sinh bằng Promise.all()
    async getDashboardSummaryServices(teacherId : number){
        try {
            // Chạy tất cả 11 truy vấn database song song (cùng một lúc) bằng Promise.all
            const [
                totalStudent,
                totalClasses,
                totalMaleStudent,
                totalFemaleStudent,
                avarageScore,
                studentSuccess,
                studentFalse,
                listClassByTeacher,
                listStudentByTeacher,
                listStudentTop,
                listStudentFalse
            ] = await Promise.all([
                this.teacherManagerStudentRepo.totalStudent(teacherId),       // 1. Lấy tổng số học sinh
                this.teacherManagerStudentRepo.totalClasses(teacherId),       // 2. Lấy tổng số lớp học
                this.teacherManagerStudentRepo.totalMaleStudent(teacherId),   // 3. Lấy số học sinh nam
                this.teacherManagerStudentRepo.totalFemaleStudent(teacherId), // 4. Lấy số học sinh nữ
                this.teacherManagerStudentRepo.avarageScore(teacherId),       // 5. Lấy điểm trung bình
                this.teacherManagerStudentRepo.studentSuccess(teacherId),     // 6. Lấy số học sinh đỗ (Score >= 5)
                this.teacherManagerStudentRepo.studentFalse(teacherId),       // 7. Lấy số học sinh trượt (Score < 5)
                this.teacherManagerStudentRepo.listClassByTeacher(teacherId), // 8. Lấy danh sách các lớp học
                this.teacherManagerStudentRepo.listStudentByTeacher(teacherId), // 9. Lấy danh sách toàn bộ học sinh
                this.teacherManagerStudentRepo.listStudentTop(teacherId),     // 10. Lấy danh sách top 5 học sinh xuất sắc
                this.teacherManagerStudentRepo.listStudentFalse(teacherId)    // 11. Lấy danh sách học sinh có điểm < 5
            ]);

            // Trả về 1 Object tổng hợp duy nhất chứa toàn bộ thông tin
            return {
                totalStudent: totalStudent[0]?.TotalStudents || 0,        // Lấy số lượng học sinh từ mảng trả về
                totalClasses: totalClasses[0]?.TotalClasses || 0,        // Lấy số lượng lớp học từ mảng trả về
                totalMaleStudent: totalMaleStudent[0]?.MaleStudents || 0,  // Lấy số lượng học sinh nam
                totalFemaleStudent: totalFemaleStudent[0]?.FemaleStudents || 0, // Lấy số lượng học sinh nữ
                avarageScore: avarageScore[0]?.AverageScore || 0,        // Lấy điểm trung bình
                studentSuccess: studentSuccess[0]?.PassedStudents || 0,    // Lấy số học sinh đỗ
                studentFalse: studentFalse[0]?.FailedStudents || 0,        // Lấy số học sinh trượt
                listClassByTeacher,  // Danh sách mảng các lớp
                listStudentByTeacher, // Danh sách mảng học sinh
                listStudentTop,      // Danh sách mảng top học sinh
                listStudentFalse     // Danh sách mảng học sinh trượt
            };
        } catch (error : any) {
            // Ném lỗi ra ngoài nếu bất kỳ truy vấn nào bị thất bại
            throw new Error("Lỗi khi lấy dữ liệu tổng hợp: " + error.message);
        }
    }
}