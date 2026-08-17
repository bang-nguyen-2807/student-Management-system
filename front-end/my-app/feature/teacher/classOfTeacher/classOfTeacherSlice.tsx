import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export interface listClassByTeacher {
    ClassId : number;
    ClassName : string;
    Description : string;
    CreatedAt : string;
    StudentCount : number;
}
export interface listStudentByTeacher {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Gender: string;
    Birthday: string;
    Phone: string;
    Email: string;
    Address: string;
    Score: number;
    ClassId: number;
    ClassName: string;
}
export interface listStudentTop {
    StudentId: number;
    StudentCode: string;
    FullName: string;
    Score: number;
    ClassName: string;
}
export interface classOfTeacher {
    totalStudent: number;
    totalClasses: number;
    totalMaleStudent: number;
    totalFemaleStudent: number;
    avarageScore: number;
    studentSuccess: number;
    studentFalse: number;
    listClassByTeacher: listClassByTeacher[];
    listStudentByTeacher: listStudentByTeacher[];
    listStudentTop: listStudentTop[];
    listStudentFalse: listStudentTop[];
}
interface classOfTeacherState {
    data : classOfTeacher | null;
    loading : boolean;
    error : string | null;
}
const initialState : classOfTeacherState = {
    data : null,
    loading : false,
    error : null
}

export const fetchSummaryClassOfTeacher = createAsyncThunk(
    "teacher/classOfTeacher/fetchSummaryClassOfTeacher",
    async(teacherId : number , thunkAPI)=>{
        try{
            const res = await fetch(`http://localhost:5000/api/teacher/managerStudent/summary/${teacherId}`)
            const result = await res.json();
            if(res.ok && result.success){
                return result.data as classOfTeacher; // lấy dữ liệu data bên trong result 
            }
            return thunkAPI.rejectWithValue("Không thể lấy thông tin lớp học của giảng viên");
        }catch(err : any){
            console.log(err)
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
)
const classOfTeacherSlice = createSlice({
    name : "teacher/classOfTeacher",
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder 
        .addCase(fetchSummaryClassOfTeacher.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchSummaryClassOfTeacher.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.data = action.payload;
        })
        .addCase(fetchSummaryClassOfTeacher.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "Xảy ra lỗi khi tải dữ liệu lớp học của giảng viên";
        })
    }
    
})
export default classOfTeacherSlice.reducer;