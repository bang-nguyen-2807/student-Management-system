"use client"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchStudentResults } from "@/feature/student/results/studentResultsSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function StudentResultsCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((state: RootState) => state.studentResults);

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
            dispatch(fetchStudentResults(Number(studentId)));
        }
    }, [dispatch, studentId]);

    if (loading) {
        return <LoadingSpiner children="Đang tải Bảng điểm & Kết quả học tập..." />;
    }

    if (error) {
        return <ErrorSpiner err={error} />;
    }

    const result = data?.studentResult;
    const stats = data?.classStats;
    const score = result?.Score || 0;

    return (
        <div className="p-6 space-y-6 text-slate-100 min-h-screen bg-slate-950 font-sans">
            {/* Header Kết Quả Học Tập */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-xs text-indigo-400 font-semibold mb-2">
                        <span>📝 BẢNG ĐIỂM CÁ NHÂN</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                        Kết Quả Học Tập: <span className="text-indigo-400">{result?.FullName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Mã SV: <span className="text-slate-200 font-medium">{result?.StudentCode}</span> | Lớp: <span className="text-slate-200 font-medium">{result?.ClassName}</span>
                    </p>
                </div>
            </div>

            {/* Score Overview Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Điểm Số Cá Nhân */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Điểm Số Tổng Kết</span>
                        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-baseline space-x-2">
                            <span className="text-4xl font-extrabold text-white">{score.toFixed(2)}</span>
                            <span className="text-sm text-slate-400">/ 10.0</span>
                        </div>
                        <div className="mt-3 w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min((score / 10) * 100, 100)}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Xếp Loại Học Lực */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Xếp Loại Học Lực</span>
                        <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                    </div>
                    <div>
                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-base font-extrabold border ${result?.ClassificationColor}`}>
                            {result?.Classification}
                        </span>
                        <p className="text-xs text-slate-400 mt-2">Dựa trên thang điểm quy đổi chuẩn học tập</p>
                    </div>
                </div>

                {/* So Sánh Trung Bình Lớp */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Điểm Trung Bình Lớp</span>
                        <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-baseline space-x-2">
                            <span className="text-3xl font-extrabold text-blue-400">{stats?.ClassAverageScore || "0.00"}</span>
                            <span className="text-xs text-slate-400">(Sĩ số: {stats?.TotalClassStudents} SV)</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">
                            Điểm của bạn {score >= Number(stats?.ClassAverageScore || 0) ? "chênh lệch cao hơn" : "thấp hơn"} trung bình chung toàn lớp.
                        </p>
                    </div>
                </div>
            </div>

            {/* Chi Tiết Bảng Điểm & Đánh Giá Tự Động */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bảng Điểm Chi Tiết */}
                <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Bảng Chi Tiết Kết Quả Môn Học / Chuyên Đề</span>
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300 border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase bg-slate-950/50">
                                    <th className="py-3.5 px-4 rounded-l-xl">Lớp Học / Chuyên Đề</th>
                                    <th className="py-3.5 px-4 text-center">Thang Điểm</th>
                                    <th className="py-3.5 px-4 text-center">Điểm Đạt Được</th>
                                    <th className="py-3.5 px-4 text-center rounded-r-xl">Đánh Giá Phân Loại</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="hover:bg-slate-800/40 transition border-b border-slate-800/60">
                                    <td className="py-4 px-4 font-bold text-white">
                                        {result?.ClassName}
                                        <span className="block text-xs text-slate-400 font-normal mt-0.5">{result?.ClassDescription || "Khóa học chính khóa"}</span>
                                    </td>
                                    <td className="py-4 px-4 text-center text-slate-400">10.0</td>
                                    <td className="py-4 px-4 text-center font-extrabold text-indigo-400 text-base">{score.toFixed(2)}</td>
                                    <td className="py-4 px-4 text-center">
                                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${result?.ClassificationColor}`}>
                                            {result?.Classification}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Nhận Xét & Đánh Giá */}
                <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            <span>Đánh Giá Tự Động</span>
                        </h2>

                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                            <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block">Lời Khuyên Học Tập</span>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                {result?.Feedback}
                            </p>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800">
                        <p className="text-xs text-slate-500 text-center">
                            Dữ liệu bảng điểm được cập nhật chính thức từ hệ thống giảng dạy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
