"use client"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchStudentClassInfo } from "@/feature/student/class/studentClassSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function StudentClassCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((state: RootState) => state.studentClass);

    const [searchTerm, setSearchTerm] = useState("");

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
            dispatch(fetchStudentClassInfo(Number(studentId)));
        }
    }, [dispatch, studentId]);

    if (loading) {
        return <LoadingSpiner children="Đang tải Danh sách Lớp học & Bạn học..." />;
    }

    if (error) {
        return <ErrorSpiner err={error} />;
    }

    const classInfo = data?.classInfo;
    const classmates = data?.classmates || [];

    // Lọc danh sách bạn học theo tìm kiếm
    const filteredClassmates = classmates.filter((item) =>
        item.FullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.StudentCode.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6 text-slate-100 min-h-screen bg-slate-950 font-sans">
            {/* Header Lớp Học */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-xs text-blue-400 font-semibold mb-2">
                        <span>🏫 THÔNG TIN LỚP HỌC</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                        Lớp: <span className="text-blue-400">{classInfo?.ClassName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Mô tả: <span className="text-slate-200">{classInfo?.Description || "Không có mô tả"}</span> | Sĩ số: <span className="text-blue-400 font-semibold">{classInfo?.TotalClassmates || classmates.length}</span> sinh viên
                    </p>
                </div>
            </div>

            {/* Grid 2 Cột: Thông Tin GVCN & Chi Tiết Lớp */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Thông Tin Giáo Viên Chủ Nhiệm */}
                <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Giáo Viên Phụ Trách Lớp</span>
                    </h2>

                    {classInfo?.TeacherName ? (
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                    {classInfo.TeacherName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{classInfo.TeacherName}</h3>
                                    <p className="text-xs text-purple-400 font-semibold">Mã GV: {classInfo.TeacherCode}</p>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm">
                                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
                                    <span className="text-xs text-slate-400">Giới tính:</span>
                                    <span className="font-semibold text-slate-200">{classInfo.TeacherGender}</span>
                                </div>
                                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
                                    <span className="text-xs text-slate-400">Số điện thoại:</span>
                                    <span className="font-semibold text-blue-400">{classInfo.TeacherPhone || "Chưa có"}</span>
                                </div>
                                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
                                    <span className="text-xs text-slate-400">Email:</span>
                                    <span className="font-semibold text-indigo-400 truncate max-w-[180px]">{classInfo.TeacherEmail || "Chưa có"}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 py-4">Lớp chưa có giáo viên phụ trách.</p>
                    )}
                </div>

                {/* Danh Sách Bạn Cùng Lớp */}
                <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>Danh Sách Bạn Học Cùng Lớp</span>
                            <span className="text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full ml-2">
                                {filteredClassmates.length}
                            </span>
                        </h2>

                        {/* Search Bar */}
                        <div className="relative w-full sm:w-64">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Tìm theo tên hoặc mã SV..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                            />
                            <svg className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Table Classmates */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300 border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase bg-slate-950/50">
                                    <th className="py-3 px-4 rounded-l-xl">Mã SV</th>
                                    <th className="py-3 px-4">Họ Và Tên</th>
                                    <th className="py-3 px-4">Giới Tính</th>
                                    <th className="py-3 px-4">Số Điện Thoại</th>
                                    <th className="py-3 px-4 rounded-r-xl">Email</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                {filteredClassmates.length > 0 ? (
                                    filteredClassmates.map((item) => (
                                        <tr key={item.StudentId} className="hover:bg-slate-800/50 transition">
                                            <td className="py-3 px-4 font-semibold text-indigo-400">{item.StudentCode}</td>
                                            <td className="py-3 px-4 font-bold text-white">{item.FullName}</td>
                                            <td className="py-3 px-4">
                                                <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${item.Gender === 'Nam' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'}`}>
                                                    {item.Gender}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-slate-300">{item.Phone || "Chưa có"}</td>
                                            <td className="py-3 px-4 text-slate-300">{item.Email || "Chưa có"}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="text-center py-6 text-slate-400 text-sm">
                                            Không tìm thấy bạn học nào khớp với từ khóa.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
