import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface infoTeacher {
    TeacherId: number;
    TeacherCode: string;
    FullName: string;
    Gender: number;
    Birthday: Date;
    Phone: string;
    Email: string;
    Address: string;
    Username?: string;
    ClassNames?: string;
    ClassIdsStr?: string;
}

export interface infoAddTeacher {
    TeacherCode: string;
    FullName: string;
    Gender: number;
    Birthday: Date | string;
    Phone?: string;
    Email?: string;
    Address?: string;
    Username?: string;
    Password?: string;
    ClassIds?: number[];
}

export interface infoUpdateTeacher extends infoAddTeacher {
    TeacherId: number;
}

interface teacherState {
    data: infoTeacher[];
    loading: boolean;
    err: string | null;
}

const initialState: teacherState = {
    data: [],
    loading: false,
    err: null
};

// GET Danh sách giảng viên
export const fetchTeacher = createAsyncThunk(
    "teacher/fetchTeacher",
    async ({ searchTeacher }: { searchTeacher: string }, thunkAPI) => {
        try {
            const params = new URLSearchParams();
            if (searchTeacher) {
                params.append("search", searchTeacher);
            }
            const res = await fetch(`/api/admin/teacher?${params.toString()}`);
            const data: infoTeacher[] = await res.json();
            if (res.ok) {
                return data;
            } else {
                return thunkAPI.rejectWithValue("Không thể lấy danh sách giảng viên");
            }
        } catch (err: any) {
            return thunkAPI.rejectWithValue("Không thể lấy danh sách giảng viên: " + (err?.message || ""));
        }
    }
);

// POST Thêm mới giảng viên (kèm tài khoản và gán lớp)
export const fetchAddTeacher = createAsyncThunk(
    "teacher/addTeacher",
    async (teacher: infoAddTeacher, thunkAPI) => {
        try {
            const res = await fetch("/api/admin/teacher", {
                method: "POST",
                body: JSON.stringify(teacher),
                headers: { "Content-Type": "application/json" }
            });
            const data = await res.json();
            if (res.ok) {
                return data;
            } else {
                return thunkAPI.rejectWithValue(data?.message || "Không thể thêm giảng viên");
            }
        } catch (err: any) {
            return thunkAPI.rejectWithValue("Không thể thêm giảng viên: " + (err?.message || ""));
        }
    }
);

// PUT Cập nhật giảng viên
export const fetchUpdateTeacher = createAsyncThunk(
    "teacher/updateTeacher",
    async (teacher: infoUpdateTeacher, thunkAPI) => {
        try {
            const res = await fetch(`/api/admin/teacher/${teacher.TeacherId}`, {
                method: "PUT",
                body: JSON.stringify(teacher),
                headers: { "Content-Type": "application/json" }
            });
            const data = await res.json();
            if (res.ok) {
                return data;
            } else {
                return thunkAPI.rejectWithValue(data?.message || "Không thể cập nhật giảng viên");
            }
        } catch (err: any) {
            return thunkAPI.rejectWithValue("Không thể cập nhật giảng viên: " + (err?.message || ""));
        }
    }
);

// DELETE Xóa giảng viên
export const fetchDeleteTeacher = createAsyncThunk(
    "teacher/deleteTeacher",
    async (teacherId: number, thunkAPI) => {
        try {
            const res = await fetch(`/api/admin/teacher/${teacherId}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" }
            });
            const data = await res.json();
            if (res.ok) {
                return data;
            } else {
                return thunkAPI.rejectWithValue(data?.message || "Không thể xóa giảng viên");
            }
        } catch (err: any) {
            return thunkAPI.rejectWithValue("Không thể xóa giảng viên: " + (err?.message || ""));
        }
    }
);

const teacherSlice = createSlice({
    name: 'teacher',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // GET
            .addCase(fetchTeacher.pending, (state) => {
                state.loading = true;
                state.err = null;
            })
            .addCase(fetchTeacher.fulfilled, (state, action) => {
                state.loading = false;
                state.err = null;
                state.data = action.payload;
            })
            .addCase(fetchTeacher.rejected, (state, action) => {
                state.loading = false;
                state.err = (action.payload as string) || action.error.message || "Lỗi lấy danh sách giảng viên";
            })

            // POST
            .addCase(fetchAddTeacher.pending, (state) => {
                state.loading = true;
                state.err = null;
            })
            .addCase(fetchAddTeacher.fulfilled, (state) => {
                state.loading = false;
                state.err = null;
            })
            .addCase(fetchAddTeacher.rejected, (state, action) => {
                state.loading = false;
                state.err = (action.payload as string) || action.error.message || "Lỗi thêm giảng viên";
            })

            // PUT
            .addCase(fetchUpdateTeacher.pending, (state) => {
                state.loading = true;
                state.err = null;
            })
            .addCase(fetchUpdateTeacher.fulfilled, (state) => {
                state.loading = false;
                state.err = null;
            })
            .addCase(fetchUpdateTeacher.rejected, (state, action) => {
                state.loading = false;
                state.err = (action.payload as string) || action.error.message || "Lỗi cập nhật giảng viên";
            })

            // DELETE
            .addCase(fetchDeleteTeacher.pending, (state) => {
                state.loading = true;
                state.err = null;
            })
            .addCase(fetchDeleteTeacher.fulfilled, (state) => {
                state.loading = false;
                state.err = null;
            })
            .addCase(fetchDeleteTeacher.rejected, (state, action) => {
                state.loading = false;
                state.err = (action.payload as string) || action.error.message || "Lỗi xóa giảng viên";
            });
    }
});

export default teacherSlice.reducer;