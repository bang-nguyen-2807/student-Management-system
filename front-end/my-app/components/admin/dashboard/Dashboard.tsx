"use client"
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDashboard } from "@/feature/admin/dashboard/dashboardSlice";
import type { RootState, AppDispatch } from "@/store/store";
export default function Dashboard() {
    const dispatch = useDispatch<AppDispatch>(); // phải khai báo kiểu AppDispatch 
    const { data, loading, err } = useSelector((state: RootState) => state.dashboard);
    useEffect(() => {
        dispatch(fetchDashboard());
    }, [dispatch])
    // xử lí loading
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex items-center space-x-3 text-indigo-400">
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-lg font-semibold text-slate-300">Đang tải dữ liệu dashboard...</span>
                </div>
            </div>
        );
    }

    // xử lí lỗi
    if (err) {
        return (
            <div className="p-6 text-center bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 max-w-lg mx-auto my-8">
                <h2 className="text-xl font-bold">Lỗi khi tải dữ liệu</h2>
                <p className="text-sm mt-2 text-rose-300/80">{err}</p>
            </div>
        );
    }
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
            {/* 1. Hero Introduction Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Hệ Thống Quản Lý Giáo Dục Thông Minh</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Chào mừng đến với <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Edu System PRO</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            Nền tảng quản lý đào tạo hiện đại dành cho Học sinh, Sinh viên và Giảng viên. Giải pháp tối ưu hóa quy trình quản lý hồ sơ, lớp học, điểm số và theo dõi tiến trình học tập một cách trực quan, minh bạch và chính xác.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Trạng thái</div>
                            <div className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-1.5 mt-1">
                                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                Hoạt động 24/7
                            </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Phiên bản</div>
                            <div className="text-sm font-bold text-indigo-400 mt-1">v2.5 Enterprise</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Statistical Highlights (Mapped from countDasboard) */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        Thống Kê Tổng Quan
                    </h2>
                    <span className="text-xs text-slate-400">Cập nhật dữ liệu thời gian thực</span>
                </div>

                <div className="space-y-6">
                    {data.map((item, index) => (
                        <div key={index} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                            {/* 1. Tổng Sinh Viên */}
                            <div className="group relative bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                        Tổng Sinh Viên
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shadow-inner">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-white tracking-tight">
                                        {item.TotalStudents?.toLocaleString() ?? 0}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 font-medium">Học viên toàn trường</p>
                                </div>
                            </div>

                            {/* 2. Sinh Viên Nam */}
                            <div className="group relative bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-blue-500/10 flex flex-col justify-between overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                        Sinh Viên Nam
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shadow-inner">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-white tracking-tight">
                                        {item.MaleStudents?.toLocaleString() ?? 0}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 font-medium">Nam sinh viên</p>
                                </div>
                            </div>

                            {/* 3. Sinh Viên Nữ */}
                            <div className="group relative bg-slate-900/80 border border-slate-800 hover:border-pink-500/50 rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-pink-500/10 flex flex-col justify-between overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-pink-500/10 rounded-full blur-xl group-hover:bg-pink-500/20 transition-all" />
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                        Sinh Viên Nữ
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center shadow-inner">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-white tracking-tight">
                                        {item.FemaleStudents?.toLocaleString() ?? 0}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 font-medium">Nữ sinh viên</p>
                                </div>
                            </div>

                            {/* 4. Tổng Lớp */}
                            <div className="group relative bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-amber-500/10 flex flex-col justify-between overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition-all" />
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                        Tổng Số Lớp
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-inner">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-white tracking-tight">
                                        {item.TotalClasses?.toLocaleString() ?? 0}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 font-medium">Lớp đang hoạt động</p>
                                </div>
                            </div>

                            {/* 5. Điểm Trung Bình */}
                            <div className="group relative bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-emerald-500/10 flex flex-col justify-between overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                        Điểm Trung Bình
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-inner">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-white tracking-tight">
                                        {item.AverageScore ?? 0}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 font-medium">Trung bình toàn hệ thống</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Detailed Information & Features Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Box 1: Giới thiệu Nhà Trường & Sứ mệnh */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">Về Nhà Trường</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Hệ thống đào tạo của chúng tôi tiên phong áp dụng tiêu chuẩn chất lượng cao, kết hợp giữa tri thức hàn lâm và kỹ năng thực tiễn. Chúng tôi cam kết mang lại môi trường học tập hiện đại, kích thích sự sáng tạo và phát triển toàn diện cho mỗi sinh viên.
                    </p>
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                        <span>Đổi mới & Định hướng</span>
                        <span className="text-indigo-400 font-medium">Chuẩn quốc tế</span>
                    </div>
                </div>

                {/* Box 2: Mục tiêu quản lý & Đổi mới số */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">Chuyển Đổi Số Giáo Dục</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Hệ thống Student Management System được xây dựng nhằm số hóa toàn bộ hồ sơ dữ liệu. Giúp việc theo dõi sĩ số, đánh giá rèn luyện và quản lý kết quả học tập diễn ra nhanh chóng, giảm thiểu tối đa thủ tục hành chính thủ công.
                    </p>
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                        <span>Tự động & Bảo mật</span>
                        <span className="text-blue-400 font-medium">Bảo mật cao</span>
                    </div>
                </div>

                {/* Box 3: Các tính năng cốt lõi */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">Tính Năng Cốt Lõi</h3>
                    <ul className="space-y-2.5 text-sm text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Quản lý hồ sơ & thông tin Sinh viên
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Theo dõi danh sách lớp & phân công Giảng viên
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Tra cứu bảng điểm & tính điểm trung bình
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Thống kê trực quan & phân quyền tài khoản
                        </li>
                    </ul>
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                        <span>Hỗ trợ đa nền tảng</span>
                        <span className="text-emerald-400 font-medium">Đáp ứng 100%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}