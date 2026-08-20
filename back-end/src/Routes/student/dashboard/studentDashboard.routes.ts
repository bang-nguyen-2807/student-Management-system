import { Router } from "express";
import { StudentDashboardController } from "../../../Controller/student/dashboard/studentDashboard.controller";

const studentDashboardRoutes = Router();
const controller = new StudentDashboardController();

studentDashboardRoutes.get("/:studentId", controller.getStudentDashboardController);

export default studentDashboardRoutes;
