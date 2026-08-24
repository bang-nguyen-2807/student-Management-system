import { StudentClassServices } from "../../../Services/student/class/studentClass.services";
import { Request, Response } from "express";
import { StatusCodes } from 'http-status-codes';

export class StudentClassController {
    private studentClassServices: StudentClassServices;

    constructor() {
        this.studentClassServices = new StudentClassServices();
    }

    // Controller lấy thông tin lớp học và danh sách bạn cùng lớp
    getStudentClassInfoController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            if (isNaN(studentId)) {
                return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const data = await this.studentClassServices.getStudentClassInfoServices(studentId);
            return res.status(StatusCodes.OK).json({
                success: true,
                data
            });
        } catch (error: any) {
            const status = error.message.includes("chưa được xếp vào lớp") ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR;
            return res.status(status).json({ success: false, message: error.message });
        }
    };
}
