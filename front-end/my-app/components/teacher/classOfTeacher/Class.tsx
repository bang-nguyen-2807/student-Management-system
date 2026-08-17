"use client"
import { Provider } from "react-redux";
import ClassCPN from "./ClassCPN";
import { store } from "@/store/store";

export default function Class(){
    return(
        <Provider store={store}>
            <ClassCPN/>
        </Provider>
    )
}