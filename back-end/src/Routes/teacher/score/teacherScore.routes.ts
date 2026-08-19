import { Router } from "express";
import { TeacherScoreController } from "../../../Controller/teacher/score/teacherScore.controller";

const router = Router();
const teacherScoreController = new TeacherScoreController();

router.get("/listStudentScore/:teacherId", teacherScoreController.listStudentScoreByTeacherController);
router.put("/updateScore/:studentId", teacherScoreController.updateStudentScoreController);
router.put("/changeClass/:studentId", teacherScoreController.changeStudentClassController);
router.delete("/removeStudent/:studentId", teacherScoreController.removeStudentFromClassController);

export default router;
