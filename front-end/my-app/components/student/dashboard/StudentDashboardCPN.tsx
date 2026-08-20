"use client"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchStudentDashboard } from "@/feature/student/dashboard/studentDashboardSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";
import Link from "next/link";

export default function StudentDashboardCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((state: RootState) => state.studentDashboard);

    const getStudentIdFromCookies = () => {
        if (typeof document === "undefined") return null;
        const cookies = document.cookie.split("; ").reduce((acc, current) => {
            const [name, value] = current.split("=");
            if (name) {
                acc[name.trim()] = value;
            }
            return acc;
        }, {} as Record<string, string>);
        return cookies.studentId;
    };

    const studentId = getStudentIdFromCookies();

    useEffect(() => {
        if (studentId) {
            dispatch(fetchStudentDashboard(Number(studentId)));
        }
    }, [dispatch, studentId]);

    if (loading) {
        return <LoadingSpiner children="Đang tải Tổng quan Sinh viên..." />;
    }

    if (error) {
        return <ErrorSpiner err={error} />;
    }

    const student = data?.studentInfo;
    const classmatesCount = data?.classmatesCount || 0;
    const score = student?.Score || 0;
    const isPassed = score >= 5.0;

    return (
        <div className="p-6 space-y-6 text-slate-100 min-h-screen bg-slate-950 font-sans">
            {/* Header Chào Mừng */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-xs text-indigo-400 font-semibold mb-2">
                        <span>👋 CỔNG THÔNG TIN SINH VIÊN</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                        Xin chào, <span className="text-indigo-400">{student?.FullName || "Sinh viên"}</span>!
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Mã SV: <span className="text-slate-200 font-medium">{student?.StudentCode || "N/A"}</span> | Lớp: <span className="text-slate-200 font-medium">{student?.ClassName || "N/A"}</span>
                    </p>
                </div>
                <div className="flex items-center space-x-3">
                    <Link
                        href="/student/results"
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium text-sm transition shadow-lg shadow-indigo-600/25 flex items-center space-x-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span>Xem Bảng Điểm</span>
                    </Link>
                </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Stat 1: Điểm Số */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Điểm Số Hiện Tại</span>
                        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 30a12 12 0 100-24 12 12 0 000 24z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
                            </svg>
                        </div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                        <span className="text-3xl font-bold text-white">{score.toFixed(2)}</span>
                        <span className="text-xs text-slate-400">/ 10.0</span>
                    </div>
                    <div className="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${isPassed ? 'bg-indigo-500' : 'bg-red-500'}`}
                            style={{ width: `${Math.min((score / 10) * 100, 100)}%` }}
                        />
                    </div>
                </div>

                {/* Stat 2: Trạng Thái Học Tập */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Trạng Thái Học Tập</span>
                        <div className={`p-2 rounded-xl ${isPassed ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isPassed ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" : "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"} />
                            </svg>
                        </div>
                    </div>
                    <div className="mt-3">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${isPassed ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                            {student?.AcademicStatus || (isPassed ? "Đạt" : "Chưa đạt / Cần cố gắng")}
                        </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-3">
                        {isPassed ? "Kết quả học tập đạt ngưỡng tích cực" : "Cần tập trung ôn tập để nâng điểm"}
                    </p>
                </div>

                {/* Stat 3: Thông Tin Lớp Học */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Lớp Học</span>
                        <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                    </div>
                    <div className="mt-3">
                        <h3 className="text-lg font-bold text-white truncate">{student?.ClassName || "Chưa xếp lớp"}</h3>
                        <p className="text-xs text-slate-400 mt-1">Sĩ số: <span className="text-indigo-400 font-semibold">{classmatesCount}</span> sinh viên</p>
                    </div>
                </div>

                {/* Stat 4: Giáo Viên Chủ Nhiệm */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">GV Phụ Trách</span>
                        <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                    </div>
                    <div className="mt-3">
                        <h3 className="text-base font-bold text-white truncate">{student?.TeacherName || "Chưa phân công"}</h3>
                        <p className="text-xs text-slate-400 mt-1">Mã GV: {student?.TeacherCode || "N/A"}</p>
                    </div>
                </div>
            </div>

            {/* Detailed Content Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Thông tin cá nhân vắn tắt */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-6 0h6" />
                        </svg>
                        <span>Thông Tin Cá Nhân</span>
                    </h2>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                            <span className="text-slate-400">Họ và tên:</span>
                            <span className="font-semibold text-white">{student?.FullName}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                            <span className="text-slate-400">Giới tính:</span>
                            <span className="text-slate-200">{student?.Gender}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                            <span className="text-slate-400">Số điện thoại:</span>
                            <span className="text-slate-200">{student?.Phone || "Chưa cập nhật"}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                            <span className="text-slate-400">Email:</span>
                            <span className="text-slate-200 truncate max-w-[180px]">{student?.Email || "Chưa cập nhật"}</span>
                        </div>
                        <div className="flex justify-between py-1.5">
                            <span className="text-slate-400">Địa chỉ:</span>
                            <span className="text-slate-200">{student?.Address || "Chưa cập nhật"}</span>
                        </div>
                    </div>
                    <div className="pt-2">
                        <Link
                            href="/student/profile"
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-center font-medium text-xs transition block"
                        >
                            Chỉnh Sửa Hồ Sơ
                        </Link>
                    </div>
                </div>

                {/* Liên hệ Giáo viên phụ trách */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>Giáo Viên Chủ Nhiệm</span>
                    </h2>
                    {student?.TeacherName ? (
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                                    {student.TeacherName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-base">{student.TeacherName}</h3>
                                    <p className="text-xs text-purple-400">Mã GV: {student.TeacherCode}</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center space-x-3 text-slate-300">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h32a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>{student.TeacherEmail || "Chưa có email"}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-slate-300">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h32a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>{student.TeacherPhone || "Chưa có SĐT"}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 py-4">Chưa có thông tin giáo viên phụ trách lớp học này.</p>
                    )}
                </div>

                {/* Quick Navigation Cards */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Truy Cập Nhanh</span>
                    </h2>
                    <div className="space-y-3">
                        <Link
                            href="/student/class"
                            className="flex items-center justify-between p-3.5 bg-slate-950 hover:bg-slate-800/80 rounded-xl border border-slate-800 transition group"
                        >
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-white">Lớp & Bạn Học</h4>
                                    <p className="text-xs text-slate-400">Xem danh sách bạn cùng lớp</p>
                                </div>
                            </div>
                            <svg className="w-4 h-4 text-slate-500 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>

                        <Link
                            href="/student/results"
                            className="flex items-center justify-between p-3.5 bg-slate-950 hover:bg-slate-800/80 rounded-xl border border-slate-800 transition group"
                        >
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-white">Bảng Điểm Học Tập</h4>
                                    <p className="text-xs text-slate-400">Xem điểm & Xếp loại học lực</p>
                                </div>
                            </div>
                            <svg className="w-4 h-4 text-slate-500 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
