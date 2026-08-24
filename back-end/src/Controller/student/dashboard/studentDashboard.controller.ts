import { StudentDashboardServices } from "../../../Services/student/dashboard/studentDashboard.services";
import { Request, Response } from "express";
import { StatusCodes } from 'http-status-codes';

export class StudentDashboardController {
    private studentDashboardServices: StudentDashboardServices;

    constructor() {
        this.studentDashboardServices = new StudentDashboardServices();
    }

    // Controller lấy dữ liệu Dashboard sinh viên
    getStudentDashboardController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            if (isNaN(studentId)) {
                return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const data = await this.studentDashboardServices.getStudentDashboardServices(studentId);
            return res.status(StatusCodes.OK).json({
                success: true,
                data
            });
        } catch (error: any) {
            const status = error.message.includes("Không tìm thấy") ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ success: false, message: error.message });
        }
    };
}
