import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "@/components/authentication/login/loginSlice";
import dashboardSlice from "@/feature/admin/dashboard/dashboardSlice";
import studentSlice from "@/feature/admin/student/studentSlice";
import teacherSlice from "@/feature/admin/teacher/teacherSlice";
import dashboardTeacherSlice from "@/feature/teacher/dashboard/dashboardTeacherSlice";
import classOfTeacherSlice from "@/feature/teacher/classOfTeacher/classOfTeacherSlice";
import teacherScoreSlice from "@/feature/teacher/score/teacherScoreSlice";

import studentDashboardSlice from "@/feature/student/dashboard/studentDashboardSlice";
import studentProfileSlice from "@/feature/student/profile/studentProfileSlice";
import studentClassSlice from "@/feature/student/class/studentClassSlice";
import studentResultsSlice from "@/feature/student/results/studentResultsSlice";

export const store = configureStore({
    reducer: {
        login: loginSlice,
        // admin
        dashboard: dashboardSlice,
        student: studentSlice,
        teacher: teacherSlice,
        // teacher
        dashboardTeacher : dashboardTeacherSlice,
        classOfTeacher : classOfTeacherSlice,
        teacherScore : teacherScoreSlice,
        // student
        studentDashboard: studentDashboardSlice,
        studentProfile: studentProfileSlice,
        studentClass: studentClassSlice,
        studentResults: studentResultsSlice
    }
})
export type RootState = ReturnType<typeof store.getState>; // xác định kiểu dữ liệu của store
export type AppDispatch = typeof store.dispatch; // xác định kiểu dữ liệu của dispatch

