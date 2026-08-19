import { Router } from 'express';
import teacherDashboardRoutes from "./teacher/dashboard/teacherDashboard.routes";
import teacherManagerStudentRoutes from "./teacher/managerStudent/teacherManagerStudent.routes";
import teacherScoreRoutes from "./teacher/score/teacherScore.routes";
import adminAddClassRoutes from "./admin/feature/admin.addClass.routes";
const rootRouter = Router();
rootRouter.use("/teacher/dashboard" , teacherDashboardRoutes)
rootRouter.use("/teacher/managerStudent" , teacherManagerStudentRoutes)
rootRouter.use("/teacher/score" , teacherScoreRoutes)
rootRouter.use("/admin/Class" , adminAddClassRoutes)
export default rootRouter;

