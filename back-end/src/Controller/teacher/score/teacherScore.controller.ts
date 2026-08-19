import { TeacherScoreServices } from "../../../Services/teacher/score/teacherScore.services";
import { Request, Response } from "express";

export class TeacherScoreController {
    private teacherScoreServices: TeacherScoreServices;
    constructor() {
        this.teacherScoreServices = new TeacherScoreServices();
    }

    // Controller lấy danh sách điểm số và danh sách lớp theo teacherId
    listStudentScoreByTeacherController = async (req: Request<{ teacherId: string }>, res: Response) => {
        try {
            const teacherId = parseInt(req.params.teacherId);
            if (isNaN(teacherId)) {
                return res.status(400).json({ success: false, message: "Id teacher không hợp lệ" });
            }
            const result = await this.teacherScoreServices.listStudentScoreByTeacherServices(teacherId);
            return res.status(200).json({
                success: true,
                data: result
            });
        } catch (error: any) {
            const status = error.message.includes('Không tìm thấy') ? 404 : 500;
            return res.status(status).json({ success: false, message: error.message });
        }
    }

    // Controller cập nhật điểm cho sinh viên
    updateStudentScoreController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { score } = req.body;
            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }
            if (score === undefined || score === null || isNaN(Number(score))) {
                return res.status(400).json({ success: false, message: "Điểm số không hợp lệ" });
            }

            const result = await this.teacherScoreServices.updateStudentScoreServices(studentId, Number(score));
            return res.status(200).json(result);
        } catch (error: any) {
            const status = error.message.includes('không tìm thấy') ? 404 : 400;
            return res.status(status).json({ success: false, message: error.message });
        }
    }

    // Controller đổi lớp cho sinh viên
    changeStudentClassController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            const { classId } = req.body;
            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }
            if (!classId || isNaN(Number(classId))) {
                return res.status(400).json({ success: false, message: "Mã lớp mới không hợp lệ" });
            }

            const result = await this.teacherScoreServices.changeStudentClassServices(studentId, Number(classId));
            return res.status(200).json(result);
        } catch (error: any) {
            const status = error.message.includes('không tìm thấy') ? 404 : 400;
            return res.status(status).json({ success: false, message: error.message });
        }
    }

    // Controller xóa sinh viên khỏi lớp
    removeStudentFromClassController = async (req: Request<{ studentId: string }>, res: Response) => {
        try {
            const studentId = parseInt(req.params.studentId);
            if (isNaN(studentId)) {
                return res.status(400).json({ success: false, message: "Id sinh viên không hợp lệ" });
            }

            const result = await this.teacherScoreServices.removeStudentFromClassServices(studentId);
            return res.status(200).json(result);
        } catch (error: any) {
            const status = error.message.includes('không tìm thấy') ? 404 : 400;
            return res.status(status).json({ success: false, message: error.message });
        }
    }
}
