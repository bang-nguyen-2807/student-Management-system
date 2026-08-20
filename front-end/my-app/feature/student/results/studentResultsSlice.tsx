import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface StudentResultDetail {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Score: number;
    ClassId: number;
    ClassName: string;
    ClassDescription: string;
    Classification: string;
    ClassificationColor: string;
    Feedback: string;
}

export interface ClassStats {
    ClassAverageScore: string;
    TotalClassStudents: number;
}

export interface StudentResultsData {
    studentResult: StudentResultDetail;
    classStats: ClassStats;
}

interface StudentResultsState {
    data: StudentResultsData | null;
    loading: boolean;
    error: string | null;
}

const initialState: StudentResultsState = {
    data: null,
    loading: false,
    error: null
};

export const fetchStudentResults = createAsyncThunk(
    "student/results/fetchStudentResults",
    async (studentId: number, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/results/${studentId}`);
            const result = await res.json();
            if (res.ok && result.success) {
                return result.data as StudentResultsData;
            }
            return thunkAPI.rejectWithValue(result.message || "Không thể lấy thông tin kết quả học tập");
        } catch (err: any) {
            console.log(err);
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

const studentResultsSlice = createSlice({
    name: "student/results",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudentResults.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentResults.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.data = action.payload;
            })
            .addCase(fetchStudentResults.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Xảy ra lỗi khi tải kết quả học tập";
            });
    }
});

export default studentResultsSlice.reducer;
