import { Router } from "express";
import { TeacherDashboardController } from "../../../Controller/teacher/dashboard/teacherDashboard.controller";
const router = Router()
const teacherDashboardController = new TeacherDashboardController()
router.get("/totalStudentByTeacher/:id" , (req, res) => teacherDashboardController.totalStudentByTeacherController(req, res))
router.get("/infoTeacher/:username" , (req, res) => teacherDashboardController.infoTeacherController(req, res))
router.get("/listTeacher" , teacherDashboardController.listTeacherController)
export default router