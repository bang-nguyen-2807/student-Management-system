import { Router } from "express";
import { StudentProfileController } from "../../../Controller/student/profile/studentProfile.controller";

const studentProfileRoutes = Router();
const controller = new StudentProfileController();

studentProfileRoutes.get("/:studentId", controller.getStudentProfileController);
studentProfileRoutes.put("/:studentId", controller.updateStudentProfileController);
studentProfileRoutes.put("/change-password/:studentId", controller.changeStudentPasswordController);

export default studentProfileRoutes;
