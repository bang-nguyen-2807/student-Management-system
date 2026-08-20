import { Router } from 'express';
import teacherDashboardRoutes from "./teacher/dashboard/teacherDashboard.routes";
import teacherManagerStudentRoutes from "./teacher/managerStudent/teacherManagerStudent.routes";
import teacherScoreRoutes from "./teacher/score/teacherScore.routes";
import adminAddClassRoutes from "./admin/feature/admin.addClass.routes";

import studentDashboardRoutes from "./student/dashboard/studentDashboard.routes";
import studentProfileRoutes from "./student/profile/studentProfile.routes";
import studentClassRoutes from "./student/class/studentClass.routes";
import studentResultsRoutes from "./student/results/studentResults.routes";

const rootRouter = Router();
rootRouter.use("/teacher/dashboard" , teacherDashboardRoutes)
rootRouter.use("/teacher/managerStudent" , teacherManagerStudentRoutes)
rootRouter.use("/teacher/score" , teacherScoreRoutes)
rootRouter.use("/admin/Class" , adminAddClassRoutes)

// student routes
rootRouter.use("/student/dashboard", studentDashboardRoutes);
rootRouter.use("/student/profile", studentProfileRoutes);
rootRouter.use("/student/class", studentClassRoutes);
rootRouter.use("/student/results", studentResultsRoutes);

export default rootRouter;


