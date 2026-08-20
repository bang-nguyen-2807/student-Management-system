import { StudentDashboardRepo } from "../../../Repositories/student/dashboard/studentDashboard.repository";

export class StudentDashboardServices {
    private studentDashboardRepo: StudentDashboardRepo;

    constructor() {
        this.studentDashboardRepo = new StudentDashboardRepo();
    }

    // Service lấy thông tin tổng quan Dashboard sinh viên
    async getStudentDashboardServices(studentId: number) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }

        const studentInfo = await this.studentDashboardRepo.getStudentDashboardInfo(studentId);
        if (!studentInfo) {
            throw new Error("Không tìm thấy thông tin sinh viên");
        }

        const classmatesCount = await this.studentDashboardRepo.getClassmatesCount(studentInfo.ClassId);

        const score = studentInfo.Score !== null && studentInfo.Score !== undefined ? Number(studentInfo.Score) : 0;
        const academicStatus = score >= 5.0 ? "Đạt" : "Chưa đạt / Cần cố gắng";

        return {
            studentInfo: {
                ...studentInfo,
                Score: score,
                AcademicStatus: academicStatus
            },
            classmatesCount
        };
    }
}
