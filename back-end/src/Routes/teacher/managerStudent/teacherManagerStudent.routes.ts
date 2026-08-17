import { Router } from "express";
import { TeacherManagerStudentController } from "../../../Controller/teacher/managerStudent/teacherManagerStudent.controller";
const router = Router()
const teacherManagerStudentController = new TeacherManagerStudentController();
router.get("/totalStudent/:teacherId" , teacherManagerStudentController.totalStudentController) // total number of students supervised by the teacher
router.get("/totalClasses/:teacherId" , teacherManagerStudentController.totalClassesController) // total number of classes supervised by the teacher
router.get("/totalMaleStudent/:teacherId" , teacherManagerStudentController.totalMaleStudentController) // total number of male students supervised by the teacher
router.get("/totalFemaleStudent/:teacherId" , teacherManagerStudentController.totalFemaleStudentController) // total number of female students supervised by the teacher
router.get("/avarageScore/:teacherId" , teacherManagerStudentController.avarageScoreController) // average score of students supervised by the teacher
router.get("/studentSuccess/:teacherId" , teacherManagerStudentController.studentSuccessController) // total number of students passed supervised by the teacher
router.get("/studentFalse/:teacherId" , teacherManagerStudentController.studentFalseController) // total number of students failed supervised by the teacher
router.get("/listClassByTeacher/:teacherId" , teacherManagerStudentController.listClassByTeacherController) // list of classes supervised by the teacher
router.get("/listStudentByTeacher/:teacherId" , teacherManagerStudentController.listStudentByTeacherController) // list of students supervised by the teacher
router.get("/listStudentTop/:teacherId" , teacherManagerStudentController.listStudentTopController) // list of students supervised by the teacher
router.get("/listStudentFalse/:teacherId" , teacherManagerStudentController.listStudentFalseController) // list of students failed supervised by the teacher
router.get("/summary/:teacherId" , teacherManagerStudentController.getDashboardSummaryController) // Route gộp toàn bộ dữ liệu thống kê tổng quan vào 1 API duy nhất
export default router