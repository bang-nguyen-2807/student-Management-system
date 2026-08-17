"use client"
import { useEffect, useState } from "react";
import { FormEvent , ChangeEvent } from "react";
import { useSelector , useDispatch } from "react-redux";
import { setUsername, setPassword, setRole, loginSuccess, logout } from "./loginSlice";
import type { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import Link from "next/link";
type Role = "STUDENT" | "TEACHER" | "ADMIN";
export default function Login() {
    const router = useRouter();
    const {username , password , role} = useSelector((state: RootState)=> state.login)
    const dispatch = useDispatch();// cs thể sử dụng useAppDispatch đã tạo tại store
    const handleLogin = async(e : FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const form = e.currentTarget;
        // const username = (form.elements.namedItem("username") as HTMLInputElement).value;
        // const password = (form.elements.namedItem("password") as HTMLInputElement).value;
        // const role = (form.elements.namedItem("role") as HTMLSelectElement).value as Role;
        const res = await fetch("/api/login" , {
            method : 'POST',
            headers : {"content-type" : "application/json"},
            body : JSON.stringify({
                username,
                password,
                role
            })
        })
        if(!res.ok){
            alert("Sai tên tài khoản hoặc mật khẩu");
            return;
        }
        const data : {role : Role} = await res.json();
        dispatch(loginSuccess());
        
        if(data.role === "STUDENT"){
            router.push("/");
        }
        if(data.role === "TEACHER"){
            router.push("/teacher/dashboard");
        }
        if(data.role === "ADMIN"){
           window.location.href = "/admin/dashboard";
        }
    }
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 relative overflow-hidden font-sans p-4">
            {/* Background Decorative Ambient Glows */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-80 bg-indigo-500/10 blur-3xl pointer-events-none" />

            {/* Login Box */}
            <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-slate-950 relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-blue-600 shadow-lg shadow-indigo-500/25 mb-4 text-white">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                    </div>
                    <div className="flex items-center justify-center space-x-2 mb-1">
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Edu System
                        </h1>
                        <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-md">
                            PRO
                        </span>
                    </div>
                    <p className="text-xs text-slate-400">
                        Cổng đăng nhập Hệ Thống Quản Lý
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Username Input */}
                    <div>
                        <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Tên đăng nhập
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Nhập tên tài khoản..."
                                onChange={(e : ChangeEvent<HTMLInputElement>)=> dispatch(setUsername(e.target.value))}
                                value={username}
                                required
                                className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all duration-200"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Mật khẩu
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="••••••••"
                                onChange={(e : ChangeEvent<HTMLInputElement>)=> dispatch(setPassword(e.target.value))}
                                value={password}
                                required
                                className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all duration-200"
                            />
                        </div>
                    </div>

                    {/* Role Input */}
                    <div>
                        <label htmlFor="role" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Vai trò
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <select
                                id="role"
                                name="role"
                                className="w-full pl-11 pr-10 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all duration-200 appearance-none cursor-pointer font-medium"
                                onChange={(e : ChangeEvent<HTMLSelectElement>)=> dispatch(setRole(e.target.value as Role))}
                                value={role}
                            >
                                <option value="STUDENT" className="bg-slate-900 text-slate-100">Học sinh / Sinh viên (Student)</option>
                                <option value="TEACHER" className="bg-slate-900 text-slate-100">Giáo viên / Giảng viên (Teacher)</option>
                                <option value="ADMIN" className="bg-slate-900 text-slate-100">Quản trị viên (Admin)</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3.5 px-4 mt-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 active:scale-[0.99] transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer text-sm"
                    >
                        <span>Đăng nhập</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </form>

                {/* Footer Note */}
                <p className="text-center text-xs text-slate-400 mt-6">
                    Chưa có tài khoản?{" "}
                    <Link
                        href="/authentication/create-account"
                        className="font-semibold text-indigo-400 hover:text-indigo-300 hover:underline transition-colors"
                    >
                        Đăng ký / Tạo tài khoản ngay
                    </Link>
                </p>
            </div>
        </div>
    );
}

