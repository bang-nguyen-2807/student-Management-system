import { StudentClassRepo } from "../../../Repositories/student/class/studentClass.repository";

export class StudentClassServices {
    private studentClassRepo: StudentClassRepo;

    constructor() {
        this.studentClassRepo = new StudentClassRepo();
    }

    // Service lấy thông tin lớp học, GVCN & danh sách bạn cùng lớp
    async getStudentClassInfoServices(studentId: number) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }

        const classInfo = await this.studentClassRepo.getClassInfoByStudent(studentId);
        if (!classInfo) {
            throw new Error("Sinh viên chưa được xếp vào lớp học nào");
        }

        const classmates = await this.studentClassRepo.getClassmatesList(classInfo.ClassId);

        return {
            classInfo: {
                ...classInfo,
                TotalClassmates: classmates.length
            },
            classmates
        };
    }
}
