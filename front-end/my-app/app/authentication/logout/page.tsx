'use client';

import Logout from "@/components/authentication/logout/Logout";
import { Provider } from "react-redux";
import { store } from "@/store/store";

export default function LogoutPage() {
    return (
        <Provider store={store}>
            <Logout />
        </Provider>
    );
}
