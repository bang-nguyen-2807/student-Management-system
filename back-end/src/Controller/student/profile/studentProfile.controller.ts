import { StudentProfileServices } from "../../../Services/student/profile/studentProfile.services";
import { Request, Response } from "express";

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
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const data = await this.studentProfileServices.getStudentProfileServices(studentId);
            return res.status(200).json({
                success: true,
                data
            });
        } catch (error: any) {
            const status = error.message.includes("Không tìm thấy") ? 404 : 500;
            return res.status(status).json({ success: false, message: error.message });
        }
    };

    // Controller cập nhật thông tin cá nhân
    updateStudentProfileController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { Phone, Email, Address } = req.body;

            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const result = await this.studentProfileServices.updateStudentProfileServices(studentId, Phone, Email, Address);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ success: false, message: error.message });
        }
    };

    // Controller đổi mật khẩu sinh viên
    changeStudentPasswordController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { oldPassword, newPassword } = req.body;

            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const result = await this.studentProfileServices.changeStudentPasswordServices(studentId, oldPassword, newPassword);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ success: false, message: error.message });
        }
    };
}
