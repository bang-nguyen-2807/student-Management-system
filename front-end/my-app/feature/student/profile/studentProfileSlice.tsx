import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface StudentProfileData {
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
    Username: string;
}

export interface UpdateProfilePayload {
    studentId: number;
    Phone: string;
    Email: string;
    Address: string;
}

export interface ChangePasswordPayload {
    studentId: number;
    oldPassword: string;
    newPassword: string;
}

interface StudentProfileState {
    profile: StudentProfileData | null;
    loading: boolean;
    actionLoading: boolean;
    error: string | null;
}

const initialState: StudentProfileState = {
    profile: null,
    loading: false,
    actionLoading: false,
    error: null
};

// 1. Thunk lấy thông tin profile
export const fetchStudentProfile = createAsyncThunk(
    "student/profile/fetchStudentProfile",
    async (studentId: number, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/profile/${studentId}`);
            const result = await res.json();
            if (res.ok && result.success) {
                return result.data as StudentProfileData;
            }
            return thunkAPI.rejectWithValue(result.message || "Không thể lấy thông tin hồ sơ sinh viên");
        } catch (err: any) {
            console.log(err);
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

// 2. Thunk cập nhật thông tin cá nhân
export const updateStudentProfile = createAsyncThunk(
    "student/profile/updateStudentProfile",
    async ({ studentId, Phone, Email, Address }: UpdateProfilePayload, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/profile/${studentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ Phone, Email, Address })
            });
            const result = await res.json();
            if (res.ok && result.success) {
                thunkAPI.dispatch(fetchStudentProfile(studentId));
                return result.message;
            }
            return thunkAPI.rejectWithValue(result.message || "Cập nhật hồ sơ thất bại");
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

// 3. Thunk đổi mật khẩu
export const changeStudentPassword = createAsyncThunk(
    "student/profile/changeStudentPassword",
    async ({ studentId, oldPassword, newPassword }: ChangePasswordPayload, thunkAPI) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/profile/change-password/${studentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ oldPassword, newPassword })
            });
            const result = await res.json();
            if (res.ok && result.success) {
                return result.message;
            }
            return thunkAPI.rejectWithValue(result.message || "Đổi mật khẩu thất bại");
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.message || "Lỗi kết nối máy chủ");
        }
    }
);

const studentProfileSlice = createSlice({
    name: "student/profile",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch profile
            .addCase(fetchStudentProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.profile = action.payload;
            })
            .addCase(fetchStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Xảy ra lỗi khi tải hồ sơ sinh viên";
            })
            // Update profile
            .addCase(updateStudentProfile.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(updateStudentProfile.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(updateStudentProfile.rejected, (state) => {
                state.actionLoading = false;
            })
            // Change password
            .addCase(changeStudentPassword.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(changeStudentPassword.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(changeStudentPassword.rejected, (state) => {
                state.actionLoading = false;
            });
    }
});

export default studentProfileSlice.reducer;
