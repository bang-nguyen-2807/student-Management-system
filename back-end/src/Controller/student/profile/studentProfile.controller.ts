import { StudentProfileServices } from "../../../Services/student/profile/studentProfile.services";
import { Request, Response } from "express";
import { StatusCodes } from 'http-status-codes';

export class StudentProfileController {
    private studentProfileServices: StudentProfileServices;

    constructor() {
        this.studentProfileServices = new StudentProfileServices();
    }

    // Controller lấy thông tin hồ sơ sinh viên
    getStudentProfileController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            if (isNaN(studentId)) {
                return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const data = await this.studentProfileServices.getStudentProfileServices(studentId);
            return res.status(StatusCodes.OK).json({
                success: true,
                data
            });
        } catch (error: any) {
            const status = error.message.includes("Không tìm thấy") ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ success: false, message: error.message });
        }
    };

    // Controller cập nhật thông tin cá nhân
    updateStudentProfileController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { Phone, Email, Address } = req.body;

            if (isNaN(studentId)) {
                return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const result = await this.studentProfileServices.updateStudentProfileServices(studentId, Phone, Email, Address);
            return res.status(StatusCodes.OK).json(result);
        } catch (error: any) {
            return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: error.message });
        }
    };

    // Controller đổi mật khẩu sinh viên
    changeStudentPasswordController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { oldPassword, newPassword } = req.body;

            if (isNaN(studentId)) {
                return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const result = await this.studentProfileServices.changeStudentPasswordServices(studentId, oldPassword, newPassword);
            return res.status(StatusCodes.OK).json(result);
        } catch (error: any) {
            return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: error.message });
        }
    };
}
