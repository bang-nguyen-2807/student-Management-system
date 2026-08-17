import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface LoginState {
    username: string;
    password: string;
    role: "STUDENT" | "TEACHER" | "ADMIN";
    isLogin: boolean;
}
const initialState: LoginState = {
    username: "",
    password: "",
    role: "STUDENT",
    isLogin: false,
};
const loginSlice = createSlice({
    name : "login",
    initialState ,
    reducers: {
        setUsername(state : LoginState , action : PayloadAction<string> ) {// PayloadAction<string> định nghĩa kiểu dữ liệu mà action mang theo ở đây là string
            state.username = action.payload
        },
        setPassword(state : LoginState , action : PayloadAction<string>){
            state.password = action.payload
        },
        setRole(state : LoginState , action : PayloadAction<"STUDENT" | "TEACHER" | "ADMIN">){
            state.role = action.payload
        },
        loginSuccess(state : LoginState){
            state.isLogin = true
        },
        logout(state) {
            state.username = "";
            state.password = "";
            state.role = "STUDENT";
            state.isLogin = false;
        },
    }
})
export const {setUsername , setPassword , setRole , loginSuccess , logout} = loginSlice.actions
export default loginSlice.reducer