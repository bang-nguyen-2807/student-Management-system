"use client"
import Student from "@/components/admin/student/Student"
import { Provider } from "react-redux"
import { store } from "@/store/store";
export default function StudentPage() {
    return (
        <>
            <Provider store={store}>
                <Student />
            </Provider>
        </>
    )
}