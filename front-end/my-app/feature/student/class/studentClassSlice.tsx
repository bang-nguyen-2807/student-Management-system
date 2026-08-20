import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface ClassInfo {
    ClassId: number;
    ClassName: string;
    Description: string;
    ClassCreatedAt: string;
    TotalClassmates: number;
    TeacherId: number;
    TeacherCode: string;
    TeacherName: string;
    TeacherGender: string;
    TeacherPhone: string;
    TeacherEmail: string;
    TeacherAddress: string;
}

export interface ClassmateItem {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Gender: string;
    Birthday: string;
    Phone: string;
    Email: string;
    Address: string;
    Score: number;
}

export interface StudentClassData {
    classInfo: ClassInfo;
    classmates: ClassmateItem[];
}

interface StudentClassState {
    data: StudentClassData | null;
    loading: boolean;
    error: string | null;
}

const initialState: StudentClassState = {
    data: null,
    loading: false,
    error: null
};

export const fetchStudentClassInfo = createAsyncThunk(
    "student/class/fetchStudentClassInfo",
    async (studentId: number, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/class/info/${studentId}`);
            const result = await res.json();
            if (res.ok && result.success) {
                return result.data as StudentClassData;
            }
            return thunkAPI.rejectWithValue(result.message || "Không thể lấy thông tin lớp học & danh sách bạn học");
        } catch (err: any) {
            console.log(err);
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

const studentClassSlice = createSlice({
    name: "student/class",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudentClassInfo.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentClassInfo.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.data = action.payload;
            })
            .addCase(fetchStudentClassInfo.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Xảy ra lỗi khi tải dữ liệu lớp học";
            });
    }
});

export default studentClassSlice.reducer;
