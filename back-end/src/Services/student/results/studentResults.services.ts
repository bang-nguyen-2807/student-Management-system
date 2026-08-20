import { StudentResultsRepo } from "../../../Repositories/student/results/studentResults.repository";

export class StudentResultsServices {
    private studentResultsRepo: StudentResultsRepo;

    constructor() {
        this.studentResultsRepo = new StudentResultsRepo();
    }

    // Service lấy bảng điểm & xếp loại học lực
    async getStudentResultsServices(studentId: number) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }

        const result = await this.studentResultsRepo.getStudentResults(studentId);
        if (!result) {
            throw new Error("Không tìm thấy kết quả học tập của sinh viên");
        }

        const score = result.Score !== null && result.Score !== undefined ? Number(result.Score) : 0;

        let classification = "Yếu / Cần cố gắng";
        let classificationColor = "text-red-500 bg-red-500/10 border-red-500/20";
        let feedback = "Hãy nỗ lực hơn trong học tập để cải thiện kết quả điểm số!";

        if (score >= 8.0) {
            classification = "Giỏi";
            classificationColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
            feedback = "Xuất sắc! Hãy duy trì phong độ học tập tốt này nhé!";
        } else if (score >= 6.5) {
            classification = "Khá";
            classificationColor = "text-blue-400 bg-blue-500/10 border-blue-500/20";
            feedback = "Kết quả học tập khá tốt. Cố gắng thêm chút nữa để đạt điểm Giỏi!";
        } else if (score >= 5.0) {
            classification = "Trung bình";
            classificationColor = "text-amber-400 bg-amber-500/10 border-amber-500/20";
            feedback = "Đã đạt yêu cầu tối thiểu. Nên ôn tập kỹ hơn để nâng cao kết quả!";
        }

        const classStats = await this.studentResultsRepo.getClassAverageScore(result.ClassId);

        return {
            studentResult: {
                ...result,
                Score: score,
                Classification: classification,
                ClassificationColor: classificationColor,
                Feedback: feedback
            },
            classStats: {
                ClassAverageScore: Number(classStats.ClassAverageScore || 0).toFixed(2),
                TotalClassStudents: classStats.TotalClassStudents || 0
            }
        };
    }
}
