import { Router } from "express";
import { StudentClassController } from "../../../Controller/student/class/studentClass.controller";

const studentClassRoutes = Router();
const controller = new StudentClassController();

studentClassRoutes.get("/info/:studentId", controller.getStudentClassInfoController);

export default studentClassRoutes;
