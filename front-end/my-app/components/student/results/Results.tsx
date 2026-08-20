"use client"
import { Provider } from "react-redux";
import { store } from "@/store/store";
import StudentResultsCPN from "./StudentResultsCPN";

export default function Results() {
    return (
        <Provider store={store}>
            <StudentResultsCPN />
        </Provider>
    );
}

