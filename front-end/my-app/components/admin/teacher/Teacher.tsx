"use client"
import { Provider } from "react-redux";
import { store } from "@/store/store";
import TeacherCpn from "./TeacherCpn";

export default function Teacher() {
    return (
        <Provider store={store}>
            <TeacherCpn />
        </Provider>
    )
}