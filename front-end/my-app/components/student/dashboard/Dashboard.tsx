"use client"
import { Provider } from "react-redux";
import { store } from "@/store/store";
import StudentDashboardCPN from "./StudentDashboardCPN";

export default function Dashboard() {
    return (
        <Provider store={store}>
            <StudentDashboardCPN />
        </Provider>
    );
}

