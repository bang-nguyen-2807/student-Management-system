'use client';

import CreateAccount from "@/components/authentication/create-account/CreateAccount";
import { Provider } from "react-redux";
import { store } from "@/store/store";

export default function CreateAccountPage() {
    return (
        <Provider store={store}>
            <CreateAccount />
        </Provider>
    );
}
