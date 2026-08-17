"use client"
import Dashboard from "@/components/admin/dashboard/Dashboard";
import { Provider } from "react-redux";
import { store } from "@/store/store";
export default function DashboardPage(){
    return(
        <>
        <Provider store={store}>
            <Dashboard/>
        </Provider>
        </>
    )
}