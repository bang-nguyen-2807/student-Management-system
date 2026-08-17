import { Router } from 'express';
import teacherDashboardRoutes from "./teacher/dashboard/teacherDashboard.routes";
import teacherManagerStudentRoutes from "./teacher/managerStudent/teacherManagerStudent.routes";
const rootRouter = Router();
rootRouter.use("/teacher/dashboard" , teacherDashboardRoutes)
rootRouter.use("/teacher/managerStudent" , teacherManagerStudentRoutes)
export default rootRouter;
