"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { logout } from "@/components/authentication/login/loginSlice";

export default function Logout() {
    const dispatch = useDispatch();
    const [statusText, setStatusText] = useState("Đang đăng xuất khỏi hệ thống...");

    useEffect(() => {
        const performLogout = async () => {
            try {
                // 1. Gọi API Backend để làm sạch cookies
                await fetch("/api/logout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                });
            } catch (err) {
                console.error("Lỗi khi xóa session ở backend:", err);
            } finally {
                // 2. Clear client Redux state
                dispatch(logout());

                // 3. Force expire client-side cookies
                const cookies = ["role", "username", "studentId", "teacherId", "studentCode", "teacherCode"];
                cookies.forEach((c) => {
                    document.cookie = `${c}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0`;
                });

                setStatusText("Đã đăng xuất thành công! Đang chuyển hướng...");

                // 4. Chuyển hướng về trang Đăng nhập
                setTimeout(() => {
                    window.location.href = "/authentication/login";
                }, 800);
            }
        };

        performLogout();
    }, [dispatch]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 relative overflow-hidden font-sans p-4">
            {/* Background Glows */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-slate-950 text-center relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 mb-5 text-indigo-400">
                    <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                </div>

                <h2 className="text-xl font-bold text-white mb-2">Đăng Xuất Tài Khoản</h2>
                <p className="text-sm text-slate-400 mb-6">{statusText}</p>

                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-500 to-rose-500 h-full w-full animate-pulse" />
                </div>
            </div>
        </div>
    );
}
