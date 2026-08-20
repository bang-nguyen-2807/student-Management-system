import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface StudentDashboardInfo {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Gender: string;
    Birthday: string;
    Phone: string;
    Email: string;
    Address: string;
    Score: number;
    AcademicStatus: string;
    ClassId: number;
    ClassName: string;
    ClassDescription: string;
    TeacherId: number;
    TeacherCode: string;
    TeacherName: string;
    TeacherPhone: string;
    TeacherEmail: string;
}

export interface StudentDashboardData {
    studentInfo: StudentDashboardInfo;
    classmatesCount: number;
}

interface StudentDashboardState {
    data: StudentDashboardData | null;
    loading: boolean;
    error: string | null;
}

const initialState: StudentDashboardState = {
    data: null,
    loading: false,
    error: null
};

export const fetchStudentDashboard = createAsyncThunk(
    "student/dashboard/fetchStudentDashboard",
    async (studentId: number, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/dashboard/${studentId}`);
            const result = await res.json();
            if (res.ok && result.success) {
                return result.data as StudentDashboardData;
            }
            return thunkAPI.rejectWithValue(result.message || "Không thể tải dữ liệu Tổng quan sinh viên");
        } catch (err: any) {
            console.log(err);
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

const studentDashboardSlice = createSlice({
    name: "student/dashboard",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudentDashboard.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentDashboard.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.data = action.payload;
            })
            .addCase(fetchStudentDashboard.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Xảy ra lỗi khi tải dữ liệu tổng quan sinh viên";
            });
    }
});

export default studentDashboardSlice.reducer;
