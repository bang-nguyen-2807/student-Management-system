import { Router } from 'express';
import teacherDashboardRoutes from "./teacher/dashboard/teacherDashboard.routes";
import teacherManagerStudentRoutes from "./teacher/managerStudent/teacherManagerStudent.routes";
import adminAddClassRoutes from "./admin/feature/admin.addClass.routes";
const rootRouter = Router();
rootRouter.use("/teacher/dashboard" , teacherDashboardRoutes)
rootRouter.use("/teacher/managerStudent" , teacherManagerStudentRoutes)
rootRouter.use("/admin/Class" , adminAddClassRoutes)
export default rootRouter;
