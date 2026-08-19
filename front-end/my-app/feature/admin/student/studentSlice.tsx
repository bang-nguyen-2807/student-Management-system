import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
interface infoStudent {
    StudentId : number;
    StudentCode : string;
    FullName : string;
    Gender : number;
    Birthday : Date;
    Phone : string;
    Email : string;
    Score : number;
    ClassName : string;
}   
export interface InfoAddStudent{
    StudentCode : string;
    FullName : string;
    Gender : number;
    Birthday : Date;
    Phone : string;
    Email : string;
    Score : number;
    ClassId : number;
}
export interface InfoUpdateStudent {
    StudentId : number;
    StudentCode : string;
    FullName : string;
    Gender : number;
    Birthday : Date;
    Phone : string;
    Email : string;
    Score : number;
    ClassId : number;
}
export interface InfoAddClass{
    ClassName : string;
    Description : string
}
interface studentState{
    data : infoStudent[];
    classList: { ClassId: number; ClassName: string }[]; // dành riêng cho lưu danh sách lớp
    loading : boolean;
    err : string | null;
}
const initialState :studentState = {
    data : [],
    classList : [],
    loading : false,
    err : null
}
//GET not search
// export const fetchStudent = createAsyncThunk(
//     "student/fetchStudent" , 
//     async()=>{
//         try{
//             const res = await fetch("/api/admin/student");
//             const data : infoStudent[] = await res.json();
//             return data;
//         }
//         catch(err){
//             console.log(err);
//             return [];
//         }
//     }
// )

//GET WITH SEARCH
export const fetchStudent = createAsyncThunk(
    "student/fetchStudent",
    async({searchStudent = "" , classId = "" , gender = ""} : {searchStudent : string , classId ?: string , gender ?: string} , thunkAPI)=>{
        try{
            // tạo URLSearchParams để tự động ghép query string chuẩn xác
            const params = new URLSearchParams();
            if(searchStudent){// search by name
                params.append("search" , searchStudent);
            }
            if(classId && classId !== "0"){ // search by class
                params.append("ClassId" , classId);
            }
            if(gender !== ""){// search by gender
                params.append("gender" , gender)
            }
            const res = await fetch(`/api/admin/student?${params.toString()}`); // .toString là để chuyển object params thành 1 chuỗi kí tự
            const data : infoStudent[] = await res.json();
            if(res.ok){
                return data;
            }else{
                return thunkAPI.rejectWithValue("Không thể lấy danh sách sinh viên")
            }
        }
        catch(err:any){
            console.log(err);
            return thunkAPI.rejectWithValue("Không thể lấy danh sách sinh viên: " + err.message)
        }
    }
)

//POST
export const fetchAddStudent = createAsyncThunk(
    "student/addStudent",
    async(student : InfoAddStudent , thunkAPI)=>{
        try{
            const res = await fetch("/api/admin/student" , {
                method : "POST",
                body : JSON.stringify(student),
                headers : {"Content-Type" : "application/json"}
            })
            const data = await res.json();
            if(res.ok){
                return data;
            }else{
                // // FIX 4: Trả về thông báo lỗi chi tiết từ backend thay vì chuỗi cố định "cannot add student"
                return thunkAPI.rejectWithValue(data?.message || "Không thể thêm sinh viên")
            }
        }
        catch(err:any){
            return thunkAPI.rejectWithValue("Không thể thêm sinh viên: " + err.message)
        }
    }
)
//DELETE
export const fetchDeleteStudent = createAsyncThunk(
    "student/DeleteStudent",
    async(studentId : number, thunkAPI)=>{
        try{
            const res = await fetch(`/api/admin/student/${studentId}`, {
                method : "DELETE",
                headers : {"Content-Type" : "application/json"}
            })
            const data = await res.json();
            if(res.ok){
                return data;
            }else{
                return thunkAPI.rejectWithValue(data?.message || "Không thể xóa sinh viên")
            }
        }
        catch(err:any){
            return thunkAPI.rejectWithValue("Không thể xóa sinh viên: " + err.message)
        }
    }
)
//PUT 
export const fetchUpdateStudent = createAsyncThunk(
    "student/updateStudent",
    async(student : InfoUpdateStudent , thunkAPI)=>{
        try{
            const res = await fetch(`/api/admin/student/${student.StudentId}`,{
                method : "PUT",
                body : JSON.stringify(student),
                headers : {"Content-Type" : "application/json"}
            })
            const data = await res.json();
            if(res.ok){
                return data;
            }else{
                return thunkAPI.rejectWithValue(data?.message || "Cannot Update Student")
            }
        }catch(err : any){
            return thunkAPI.rejectWithValue("Cannot Update Student : " + err.message)
        }
    }

)

// Get class in api/admin/class
export const fetchClass = createAsyncThunk(
    "class/fetchClass",
    async()=>{
        try{
            const res = await fetch(`/api/admin/class`);
            const data = await res.json();
            if(res.ok){
                return data
            }
        }catch(err){
            console.log("error fetch class" , err)
        }
    }
)
// POST class in localhost5000/api/admin/Class/addClass
export const fetchAddClass = createAsyncThunk(
    "class/fetchAddClass" , async(Class : InfoAddClass , thunkAPI)=>{
        try{
            const res = await fetch("http://localhost:5000/api/admin/Class/addClass" , {
                method : "POST",
                body : JSON.stringify(Class),
                headers : {"Content-Type" : "application/json"}
            })
            const data = await res.json();
            if(res.ok){
                return data;
            }else{
                return thunkAPI.rejectWithValue(data?.message || "Lỗi khi thêm lớp học")
            }

        }catch(err : any){
            return thunkAPI.rejectWithValue("Không thể thêm sinh viên: " + err.message)
        }

    }
)
const studentSlice = createSlice({
    name : "student",
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        // get student
        .addCase(fetchStudent.pending , (state)=>{
            state.loading = true;
            state.err = null; // // FIX 5: Reset lỗi cũ khi bắt đầu tải danh sách mới
        })
        .addCase(fetchStudent.fulfilled , (state , action)=>{
            state.loading = false;
            state.err = null;
            state.data = action.payload // Mảng list cũ lập tức bị thay thế hoàn toàn bởi mảng mới thu được từ API . ghi đè lên mảng cũ
        })
        .addCase(fetchStudent.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.error.message || "Error fetching students"
        })
        // add student
        .addCase(fetchAddStudent.pending , (state)=>{
            state.loading = true;
            state.err = null; // // FIX 6: Reset lỗi cũ khi bắt đầu gửi yêu cầu thêm sinh viên
        })
        .addCase(fetchAddStudent.fulfilled , (state)=>{
            state.loading = false;
            state.err = null; // // FIX 7: Reset lỗi khi thêm mới thành công
        })
        .addCase(fetchAddStudent.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string; // // FIX 8: Gán thông báo lỗi chi tiết vào state.err
        })
        // delete student
        .addCase(fetchDeleteStudent.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(fetchDeleteStudent.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
            
        })
        .addCase(fetchDeleteStudent.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
        // update student
        .addCase(fetchUpdateStudent.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(fetchUpdateStudent.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
        })
        .addCase(fetchUpdateStudent.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
        // get class
        .addCase(fetchClass.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(fetchClass.fulfilled , (state , action)=>{
            state.loading = false;
            state.err = null
            state.classList = action.payload
        })
        .addCase(fetchClass.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
        //post class
        .addCase(fetchAddClass.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(fetchAddClass.fulfilled , (state , action)=>{
            state.loading = false;
            state.err = null;
            state.classList = action.payload
        })
        .addCase(fetchAddClass.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
    }
})
export default studentSlice.reducer;