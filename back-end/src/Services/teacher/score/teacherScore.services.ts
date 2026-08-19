import { TeacherScoreRepo } from "../../../Repositories/teacher/score/teacherScore.repositories";

export class TeacherScoreServices {
    private teacherScoreRepo: TeacherScoreRepo;
    constructor() {
        this.teacherScoreRepo = new TeacherScoreRepo();
    }

    // Lấy danh sách điểm số và danh sách lớp do giáo viên phụ trách
    async listStudentScoreByTeacherServices(teacherId: number) {
        try {
            const [listStudentScore, listClasses] = await Promise.all([
                this.teacherScoreRepo.listStudentScoreByTeacher(teacherId),
                this.teacherScoreRepo.listClassesByTeacher(teacherId)
            ]);

            return {
                listStudentScore,
                listClasses
            };
        } catch (error: any) {
            throw new Error("Lỗi khi lấy thông tin điểm số sinh viên: " + error.message);
        }
    }

    // Service cập nhật điểm sinh viên
    async updateStudentScoreServices(studentId: number, score: number) {
        if (score < 0 || score > 10) {
            throw new Error("Điểm số phải nằm trong khoảng từ 0 đến 10");
        }
        const success = await this.teacherScoreRepo.updateStudentScore(studentId, score);
        if (!success) {
            throw new Error("Cập nhật điểm không thành công, không tìm thấy sinh viên");
        }
        return { success: true, message: "Cập nhật điểm sinh viên thành công" };
    }

    // Service đổi lớp cho sinh viên
    async changeStudentClassServices(studentId: number, classId: number) {
        if (!classId) {
            throw new Error("Mã lớp học không hợp lệ");
        }
        const success = await this.teacherScoreRepo.changeStudentClass(studentId, classId);
        if (!success) {
            throw new Error("Chuyển lớp không thành công, không tìm thấy sinh viên");
        }
        return { success: true, message: "Đổi lớp học cho sinh viên thành công" };
    }

    // Service xóa sinh viên khỏi lớp mình dạy
    async removeStudentFromClassServices(studentId: number) {
        const success = await this.teacherScoreRepo.removeStudentFromClass(studentId);
        if (!success) {
            throw new Error("Xóa sinh viên không thành công, không tìm thấy sinh viên");
        }
        return { success: true, message: "Xóa sinh viên khỏi lớp thành công" };
    }
}
