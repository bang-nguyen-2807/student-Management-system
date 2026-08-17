'use client'
import Login from "@/components/authentication/login/Login";
import { Provider } from "react-redux";
import { store } from "@/store/store";
export default function LoginPage() {
    return (
        <>
            <Provider store={store}>
                <Login />
            </Provider>
        </>
    );
}