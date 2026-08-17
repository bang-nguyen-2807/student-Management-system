import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface infoCountDashboard{
    TotalStudents : number,
    MaleStudents : number,
    FemaleStudents : number,
    TotalClasses : number,
    AverageScore : number
}
interface dashboardState{
    data : infoCountDashboard[];
    loading : boolean;
    err : string | null;
}
const initialState :dashboardState = {
    data : [],
    loading : false,
    err : null
}
export const fetchDashboard = createAsyncThunk(
    "dashboard/fetchDashboard",// tên của action
    async()=>{
        try{
            const res = await fetch("/api/admin/dashboard");
            const data : infoCountDashboard[] = await res.json();
            return data;
        }
        catch(err){
            console.log(err);
            return [];
        }
    }
)
const dashboardSlice = createSlice({
    name : "dashboard",
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        .addCase(fetchDashboard.pending , (state)=>{state.loading = true})
        .addCase(fetchDashboard.fulfilled , (state,action)=>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(fetchDashboard.rejected , (state ,action)=>{
            state.loading =false;
            state.err = action.error.message || "Xảy ra lỗi khi tải dữ liệu"  ;
        })
    }
})


export default dashboardSlice.reducer;