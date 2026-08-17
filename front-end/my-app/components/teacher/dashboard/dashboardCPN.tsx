"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboard, fetchInfoTeacherDashboard, listTeacher } from "@/feature/teacher/dashboard/dashboardTeacherSlice";
import { AppDispatch, RootState } from "@/store/store";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function DashboardCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { data , currentTeacher, loading, err } = useSelector((state: RootState) => state.dashboardTeacher);

    useEffect(() => {// lấy toàn bộ danh sách giảng viên
        dispatch(fetchDashboard());
    }, [dispatch]);

    useEffect(() => {// lấy thông tin 1 giảng viên duy nhất
        // viết hàm đọc username từ cookies trình duyệt
        const getUsernamFromCookies = () => {
            const cookies = document.cookie.split("; ").reduce((acc , current)=>{
                const [name , value] = current.split("=");
                if(name) acc[name.trim()]= value;
                return acc;
            } , {} as Record<string , string>);
            return cookies.username; // lấy giá trị cookies có tên là username
        }
        const currentUsername = getUsernamFromCookies();
        if(currentUsername){ // 3. Nếu tìm thấy username trong cookie thì mới gửi dispatch lấy dữ liệu
            dispatch(fetchInfoTeacherDashboard(currentUsername));
        }
            
    }, [dispatch]);

    if (loading) {
        return <LoadingSpiner children="Dashboard Giảng Viên" />;
    }

    if (err) {
        return <ErrorSpiner err={err} />;
    }

    // Tính toán số liệu thống kê nhanh từ dữ liệu trả về
    const totalTeachers = data?.length || 0;
    const maleTeachers = data?.filter((t) => t.Gender === 1).length || 0;
    const femaleTeachers = data?.filter((t) => t.Gender === 0).length || 0;

    // Chuẩn hóa currentTeacher để map() an toàn không bị crash ứng dụng
    const teacherListForMap = Array.isArray(currentTeacher) ? currentTeacher : currentTeacher ? [currentTeacher] : [];

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto text-slate-100">
            {/* 1. HERO BANNER */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Bảng Điều Khiển Giảng Viên</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Quản Lý Danh Sách <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Giảng Viên Hệ Thống</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            Xem thông tin chi tiết, mã giảng viên, liên hệ và phân công giảng dạy toàn trường một cách nhanh chóng, minh bạch và chính xác.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Giảng Viên</div>
                            <div className="text-xl font-extrabold text-indigo-400 mt-1">{totalTeachers}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. STATISTICAL CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Total */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Tổng Số Giảng Viên</p>
                        <p className="text-2xl font-bold text-white mt-1">{totalTeachers}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                </div>

                {/* Male */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Giảng Viên Nam</p>
                        <p className="text-2xl font-bold text-blue-400 mt-1">{maleTeachers}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                </div>

                {/* Female */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Giảng Viên Nữ</p>
                        <p className="text-2xl font-bold text-pink-400 mt-1">{femaleTeachers}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* 3. FEATURED LOGGED IN TEACHER PROFILE (using currentTeacher.map) */}
            {teacherListForMap.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Hồ Sơ Cá Nhân Đang Đăng Nhập
                        </h2>
                        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            Đang Hoạt Động
                        </span>
                    </div>

                    {teacherListForMap.map((teacher, index) => {
                        const formattedBirthday = teacher.Birthday
                            ? new Date(teacher.Birthday).toLocaleDateString("vi-VN")
                            : "N/A";

                        return (
                            <div
                                key={teacher.TeacherCode || index}
                                className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border-2 border-indigo-500/50 rounded-3xl p-6 md:p-8 shadow-2xl shadow-indigo-950/60 transition-all duration-300 hover:border-indigo-400"
                            >
                                {/* Ambient Glow Backgrounds */}
                                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                                    {/* Left Profile Info */}
                                    <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left w-full lg:w-auto">
                                        {/* Avatar Icon */}
                                        <div className="relative shrink-0">
                                            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 p-1 shadow-xl shadow-indigo-500/30">
                                                <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-3xl font-black text-white">
                                                    {teacher.FullName ? teacher.FullName.charAt(0).toUpperCase() : "G"}
                                                </div>
                                            </div>
                                            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-slate-900 flex items-center justify-center">
                                                <span className="w-2 h-2 rounded-full bg-white" />
                                            </span>
                                        </div>

                                        {/* Name & Badges */}
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                                <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold">
                                                    {teacher.TeacherCode}
                                                </span>
                                                {Number(teacher.Gender) === 1 ? (
                                                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-semibold">
                                                        Nam
                                                    </span>
                                                ) : (
                                                    <span className="px-2.5 py-0.5 rounded-md bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-semibold">
                                                        Nữ
                                                    </span>
                                                )}
                                                {teacher.Username && (
                                                    <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                                                        @{teacher.Username}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                                                {teacher.FullName}
                                            </h3>
                                            <p className="text-xs text-indigo-300 font-medium">
                                                Giảng Viên Chính - Hệ Thống Quản Lý Giáo Dục Edu System
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right Details Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto shrink-0 bg-slate-950/70 border border-slate-800 rounded-2xl p-5 backdrop-blur-md">
                                        {/* Item 1: Email */}
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-slate-400 font-medium">Email</p>
                                                <p className="text-xs font-semibold text-slate-200 truncate">{teacher.Email || "Chưa cập nhật"}</p>
                                            </div>
                                        </div>

                                        {/* Item 2: Phone */}
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-slate-400 font-medium">Số điện thoại</p>
                                                <p className="text-xs font-mono font-semibold text-slate-200">{teacher.Phone || "Chưa cập nhật"}</p>
                                            </div>
                                        </div>

                                        {/* Item 3: Birthday */}
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-slate-400 font-medium">Ngày sinh</p>
                                                <p className="text-xs font-semibold text-slate-200">{formattedBirthday}</p>
                                            </div>
                                        </div>

                                        {/* Item 4: Address */}
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-slate-400 font-medium">Địa chỉ</p>
                                                <p className="text-xs font-semibold text-slate-200 truncate">{teacher.Address || "Chưa cập nhật"}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* 4. TEACHER LIST TABLE SECTION (using data.map) */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                            Danh Sách Giảng Viên
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Hiển thị thông tin hồ sơ của tất cả giảng viên trong hệ thống</p>
                    </div>

                    <span className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-medium self-start sm:self-auto">
                        Tổng số: <strong className="text-indigo-400">{data?.length || 0}</strong> giảng viên
                    </span>
                </div>

                {data && data.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-950/50">
                                    <th className="py-4 px-4 rounded-l-xl">#</th>
                                    <th className="py-4 px-4">Giảng Viên</th>
                                    <th className="py-4 px-4">Mã GV</th>
                                    <th className="py-4 px-4">Giới Tính</th>
                                    <th className="py-4 px-4">Ngày Sinh</th>
                                    <th className="py-4 px-4">Điện Thoại</th>
                                    <th className="py-4 px-4">Email</th>
                                    <th className="py-4 px-4 rounded-r-xl">Địa Chỉ</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-sm">
                                {data.map((teacher: listTeacher, index: number) => {
                                    const formattedBirthday = teacher.Birthday
                                        ? new Date(teacher.Birthday).toLocaleDateString("vi-VN")
                                        : "N/A";

                                    return (
                                        <tr
                                            key={teacher.TeacherCode || index}
                                            className="hover:bg-slate-800/40 transition-colors duration-150 group"
                                        >
                                            <td className="py-4 px-4 font-mono text-xs text-slate-500">
                                                {index + 1}
                                            </td>
                                            <td className="py-4 px-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                                                        {teacher.FullName ? teacher.FullName.charAt(0).toUpperCase() : "G"}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">
                                                            {teacher.FullName}
                                                        </p>
                                                        <p className="text-xs text-slate-400">{teacher.TeacherCode}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 font-mono text-xs font-semibold text-indigo-400">
                                                {teacher.TeacherCode}
                                            </td>
                                            <td className="py-4 px-4">
                                                {Number(teacher.Gender) === 1 ? (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                                        Nam
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-pink-500/10 text-pink-400 border border-pink-500/20">
                                                        Nữ
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-4 px-4 text-slate-300 text-xs">
                                                {formattedBirthday}
                                            </td>
                                            <td className="py-4 px-4 font-mono text-xs text-slate-300">
                                                {teacher.Phone || "Chưa cập nhật"}
                                            </td>
                                            <td className="py-4 px-4 text-slate-300 text-xs">
                                                {teacher.Email || "Chưa cập nhật"}
                                            </td>
                                            <td className="py-4 px-4 text-slate-400 text-xs max-w-xs truncate">
                                                {teacher.Address || "Chưa cập nhật"}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-12 text-center text-slate-400 space-y-3">
                        <svg className="w-12 h-12 mx-auto text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="text-base font-medium">Chưa có dữ liệu giảng viên nào trong hệ thống.</p>
                    </div>
                )}
            </div>
        </div>
    );
}