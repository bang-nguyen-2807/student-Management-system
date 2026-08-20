"use client"
import { Provider } from "react-redux";
import { store } from "@/store/store";
import StudentProfileCPN from "./StudentProfileCPN";

export default function Profile() {
    return (
        <Provider store={store}>
            <StudentProfileCPN />
        </Provider>
    );
}

