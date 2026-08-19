import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface StudentScoreItem {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Gender: string;
    Birthday: string;
    Phone: string;
    Email: string;
    Score: number;
    ClassId: number;
    ClassName: string;
}

export interface TeacherClassItem {
    ClassId: number;
    ClassName: string;
}

export interface TeacherScoreData {
    listStudentScore: StudentScoreItem[];
    listClasses: TeacherClassItem[];
}

interface TeacherScoreState {
    data: TeacherScoreData | null;
    loading: boolean;
    actionLoading: boolean;
    error: string | null;
}

const initialState: TeacherScoreState = {
    data: null,
    loading: false,
    actionLoading: false,
    error: null
};

// 1. Thunk lấy danh sách điểm số sinh viên & danh sách lớp
export const fetchStudentScoreByTeacher = createAsyncThunk(
    "teacher/score/fetchStudentScoreByTeacher",
    async (teacherId: number, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/teacher/score/listStudentScore/${teacherId}`);
            const result = await res.json();
            if (res.ok && result.success) {
                return result.data as TeacherScoreData;
            }
            return thunkAPI.rejectWithValue(result.message || "Không thể lấy thông tin điểm số sinh viên");
        } catch (err: any) {
            console.log(err);
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

// 2. Thunk cập nhật điểm của sinh viên
export const updateStudentScore = createAsyncThunk(
    "teacher/score/updateStudentScore",
    async ({ studentId, score, teacherId }: { studentId: number; score: number; teacherId: number }, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/teacher/score/updateScore/${studentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ score })
            });
            const result = await res.json();
            if (res.ok && result.success) {
                // Tự động re-fetch danh sách điểm số mới nhất
                thunkAPI.dispatch(fetchStudentScoreByTeacher(teacherId));
                return result.message;
            }
            return thunkAPI.rejectWithValue(result.message || "Cập nhật điểm thất bại");
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

// 3. Thunk đổi lớp cho sinh viên
export const changeStudentClass = createAsyncThunk(
    "teacher/score/changeStudentClass",
    async ({ studentId, classId, teacherId }: { studentId: number; classId: number; teacherId: number }, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/teacher/score/changeClass/${studentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ classId })
            });
            const result = await res.json();
            if (res.ok && result.success) {
                thunkAPI.dispatch(fetchStudentScoreByTeacher(teacherId));
                return result.message;
            }
            return thunkAPI.rejectWithValue(result.message || "Chuyển lớp thất bại");
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

// 4. Thunk xóa sinh viên khỏi lớp
export const removeStudentFromClass = createAsyncThunk(
    "teacher/score/removeStudentFromClass",
    async ({ studentId, teacherId }: { studentId: number; teacherId: number }, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/teacher/score/removeStudent/${studentId}`, {
                method: "DELETE"
            });
            const result = await res.json();
            if (res.ok && result.success) {
                thunkAPI.dispatch(fetchStudentScoreByTeacher(teacherId));
                return result.message;
            }
            return thunkAPI.rejectWithValue(result.message || "Xóa sinh viên thất bại");
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

const teacherScoreSlice = createSlice({
    name: "teacher/score",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch List
            .addCase(fetchStudentScoreByTeacher.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentScoreByTeacher.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.data = action.payload;
            })
            .addCase(fetchStudentScoreByTeacher.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || "Xảy ra lỗi khi tải dữ liệu điểm số";
            })
            // Update score
            .addCase(updateStudentScore.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(updateStudentScore.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(updateStudentScore.rejected, (state) => {
                state.actionLoading = false;
            })
            // Change class
            .addCase(changeStudentClass.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(changeStudentClass.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(changeStudentClass.rejected, (state) => {
                state.actionLoading = false;
            })
            // Remove student
            .addCase(removeStudentFromClass.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(removeStudentFromClass.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(removeStudentFromClass.rejected, (state) => {
                state.actionLoading = false;
            });
    }
});

export default teacherScoreSlice.reducer;
