import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export interface listTeacher {
    TeacherCode : string;
    FullName : string;
    Gender : number;
    Birthday : string;
    Phone : string;
    Email : string;
    Address : string;
}
export interface InfoTeacher {
    UserId: number;
    Username: string;
    TeacherId: number;
    TeacherCode: string;
    FullName: string;
    Gender: number;
    Birthday: string;
    Phone: string;
    Email: string;
    Address: string;
}
interface dashboardState{
    data : listTeacher[];
    loading : boolean;
    err : string | null;
    currentTeacher: InfoTeacher | null; // // Lưu thông tin 1 giảng viên duy nhất
}

const initialState : dashboardState = {
    data : [],
    currentTeacher: null, 
    loading : false,
    err : null,
}

export const fetchDashboard = createAsyncThunk( // lấy dữ liệu toàn bộ teacher
    "teacher/fetchDashboard", 
    async ()=>{
        try{
            const res = await fetch("http://localhost:5000/api/teacher/dashboard/listTeacher")
            const data : listTeacher[] = await res.json();
            return data;
        }catch(err){
            console.log(err)
            return [];
        }
    }
)
export const fetchInfoTeacherDashboard = createAsyncThunk(
    "teacher/fetchInfoTeacherDashboard",
    async(username : string , thunkAPI)=>{
        try{
            const res = await fetch(`http://localhost:5000/api/teacher/dashboard/infoTeacher/${username}`)
            const data : InfoTeacher[] = await res.json();
            if(res.ok){
                return data[0] || null
            }
            return thunkAPI.rejectWithValue("Không thể lấy thông tin giảng viên");
        }catch(err : any){
            console.log(err)
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
)
const dashboardTeacherSlice = createSlice({
    name: "dashboardTeacher",
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder
        .addCase(fetchDashboard.pending , (state)=>{
            state.loading = true;
            state.err = null
        })
        .addCase(fetchDashboard.fulfilled , (state,action)=>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(fetchDashboard.rejected , (state,action)=>{
            state.loading = false;
            state.err = action.error.message || "Xảy ra lỗi khi tải dữ liệu";
        })
        // get info teacher
        .addCase(fetchInfoTeacherDashboard.pending , (state)=>{
            state.loading = true;
            state.err = null
        })
        .addCase(fetchInfoTeacherDashboard.fulfilled , (state,action)=>{
            state.loading = false;
            state.err = null;
            state.currentTeacher = action.payload;
        })
        .addCase(fetchInfoTeacherDashboard.rejected , (state,action)=>{
            state.loading = false;
            state.err = action.error.message || "Xảy ra lỗi khi tải dữ liệu";
        })
    }
});

export default dashboardTeacherSlice.reducer;