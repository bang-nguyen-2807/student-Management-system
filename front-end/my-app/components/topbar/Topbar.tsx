'use client';

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Topbar() {
    const pathname = usePathname();
    const [currentRole, setCurrentRole] = useState<"STUDENT" | "TEACHER" | "ADMIN">("STUDENT");
    const [displayUsername, setDisplayUsername] = useState<string>("User");

    useEffect(() => {
        const parseCookies = () => {
            const cookies = document.cookie.split("; ").reduce((acc, current) => {
                const [key, value] = current.split("=");
                if (key) acc[key.trim()] = value;
                return acc;
            }, {} as Record<string, string>);

            if (cookies.role && (cookies.role === "ADMIN" || cookies.role === "TEACHER" || cookies.role === "STUDENT")) {
                setCurrentRole(cookies.role as "STUDENT" | "TEACHER" | "ADMIN");
            }

            if (cookies.username) {
                try {
                    setDisplayUsername(decodeURIComponent(cookies.username));
                } catch {
                    setDisplayUsername(cookies.username);
                }
            }
        };

        parseCookies();
    }, [pathname]);

    // Role-specific display configurations
    const roleConfigs = {
        ADMIN: {
            dashboardTitle: "Bảng Điều Khiển Quản Trị",
            roleLabel: "Quản Trị Viên",
            avatarLetter: "A",
            gradient: "from-indigo-500 via-indigo-600 to-blue-600",
            searchPlaceholder: "Tìm kiếm sinh viên, giảng viên, lớp học...",
            emailSuffix: "@edusystem.admin"
        },
        TEACHER: {
            dashboardTitle: "Bảng Điều Khiển Giảng Viên",
            roleLabel: "Giảng Viên",
            avatarLetter: "G",
            gradient: "from-emerald-500 via-teal-600 to-cyan-600",
            searchPlaceholder: "Tìm kiếm lớp học, học sinh, điểm số...",
            emailSuffix: "@edusystem.teacher"
        },
        STUDENT: {
            dashboardTitle: "Cổng Học Sinh / Sinh Viên",
            roleLabel: "Sinh Viên",
            avatarLetter: "S",
            gradient: "from-sky-500 via-blue-600 to-indigo-600",
            searchPlaceholder: "Tìm kiếm môn học, điểm số, giảng viên...",
            emailSuffix: "@edusystem.edu.vn"
        }
    };

    const config = roleConfigs[currentRole] || roleConfigs.STUDENT;

    return (
        <header className="w-full h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-6 flex items-center justify-between shadow-sm relative z-10 sticky top-0">
            {/* Left section: Title & Breadcrumb Indicator */}
            <div className="flex items-center space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                <h1 className="text-base font-semibold text-slate-100 tracking-wide">
                    {config.dashboardTitle}
                </h1>
            </div>

            {/* Center: Search Bar */}
            <div className="hidden md:flex items-center w-80 relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder={config.searchPlaceholder}
                    className="w-full pl-9 pr-10 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all duration-200"
                />
                <span className="absolute right-2.5 text-[10px] font-mono text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                    ⌘K
                </span>
            </div>

            {/* Right section: Notifications & User Profile */}
            <div className="flex items-center space-x-4">
                {/* Notification Button */}
                <button 
                    type="button"
                    aria-label="Thông báo"
                    className="relative p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-all duration-200 cursor-pointer"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-slate-900" />
                </button>

                <div className="h-5 w-[1px] bg-slate-800" />

                {/* User Info Avatar */}
                <div className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${config.gradient} flex items-center justify-center text-white font-bold text-sm shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200`}>
                            {config.avatarLetter}
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-slate-900" />
                    </div>
                    <div className="hidden sm:flex flex-col text-left">
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">
                            {config.roleLabel} ({displayUsername})
                        </span>
                        <span className="text-[10px] text-slate-400">{displayUsername.toLowerCase()}{config.emailSuffix}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}