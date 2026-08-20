"use client"
import { Provider } from "react-redux";
import { store } from "@/store/store";
import StudentClassCPN from "./StudentClassCPN";

export default function Class() {
    return (
        <Provider store={store}>
            <StudentClassCPN />
        </Provider>
    );
}

