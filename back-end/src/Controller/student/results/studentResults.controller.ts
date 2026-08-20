import { StudentResultsServices } from "../../../Services/student/results/studentResults.services";
import { Request, Response } from "express";

export class StudentResultsController {
    private studentResultsServices: StudentResultsServices;

    constructor() {
        this.studentResultsServices = new StudentResultsServices();
    }

    // Controller lấy kết quả học tập & xếp loại
    getStudentResultsController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const data = await this.studentResultsServices.getStudentResultsServices(studentId);
            return res.status(200).json({
                success: true,
                data
            });
        } catch (error: any) {
            const status = error.message.includes("Không tìm thấy") ? 404 : 500;
            return res.status(status).json({ success: false, message: error.message });
        }
    };
}
