import { Router } from "express";
import { StudentResultsController } from "../../../Controller/student/results/studentResults.controller";

const studentResultsRoutes = Router();
const controller = new StudentResultsController();

studentResultsRoutes.get("/:studentId", controller.getStudentResultsController);

export default studentResultsRoutes;
