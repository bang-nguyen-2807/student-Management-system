"use client"
import { Provider } from "react-redux";
import ScoreCPN from "./ScoreCPN";
import { store } from "@/store/store";

export default function Score() {
    return (
        <Provider store={store}>
            <ScoreCPN />
        </Provider>
    );
}
