"use client"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchSummaryClassOfTeacher, listClassByTeacher, listStudentByTeacher, listStudentTop } from "@/feature/teacher/classOfTeacher/classOfTeacherSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function ClassCPN(){
    const dispatch = useDispatch<AppDispatch>();
    const {data , loading , error} = useSelector((state : RootState)=>state.classOfTeacher);

    useEffect(()=>{
        // hàm lấy teacherId từ trình duyệt
        const getTeacherIdFromCookies = ()=>{
            const cookies = document.cookie.split("; ").reduce((acc , current)=>{
                const [name , value] = current.split("="); //Tách chuỗi tại dấu = bằng cú pháp Destructuring
                if(name){
                    acc[name.trim()] = value; // Xóa khoảng trắng thừa ở tên cookie và gán vào object 
                    // vd : acc[teacherId] = 5
                }
                return acc;
            } , {} as Record<string , string> )
            return cookies.teacherId;
        }
        const cookiesTeacherId = getTeacherIdFromCookies();// gán giá trị return cookies.teacherId vào biến
        if(cookiesTeacherId){
            dispatch(fetchSummaryClassOfTeacher(Number(cookiesTeacherId)));
        }
    },[dispatch]);

    if(loading){
        return <LoadingSpiner children="Dashboard Lớp Của Tôi" />
    }

    if(error){
        return <ErrorSpiner err={error} />
    }

    return(
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto text-slate-100">
            {/* 1. HERO BANNER */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Quản Lý Lớp Học & Sinh Viên</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Tổng Quan Lớp Học <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Do Bạn Quản Lý</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            Theo dõi số lượng sinh viên, danh sách lớp học phụ trách, tổng quan học lực và kết quả học tập của các lớp một cách chi tiết và trực quan.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Lớp Phụ Trách</div>
                            <div className="text-xl font-extrabold text-indigo-400 mt-1">{data?.totalClasses || 0} Lớp</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Sinh Viên</div>
                            <div className="text-xl font-extrabold text-emerald-400 mt-1">{data?.totalStudent || 0} SV</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. STATISTICAL CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Total Students */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Tổng Số Sinh Viên</p>
                        <p className="text-2xl font-bold text-white mt-1">{data?.totalStudent || 0}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>

                {/* Total Classes */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Tổng Số Lớp Phụ Trách</p>
                        <p className="text-2xl font-bold text-blue-400 mt-1">{data?.totalClasses || 0}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V5m0 16V5m-4 0h8" />
                        </svg>
                    </div>
                </div>

                {/* Male / Female Ratio */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Tỷ Lệ Nam / Nữ</p>
                        <div className="flex items-center gap-3 mt-1">
                            <span className="text-lg font-bold text-blue-400">{data?.totalMaleStudent || 0} Nam</span>
                            <span className="text-slate-600">/</span>
                            <span className="text-lg font-bold text-pink-400">{data?.totalFemaleStudent || 0} Nữ</span>
                        </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                </div>

                {/* Average Score */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Điểm Trung Bình Lớp</p>
                        <p className="text-2xl font-bold text-purple-400 mt-1">{data?.avarageScore || 0} / 10</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                </div>

                {/* Passed Students */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Sinh Viên Đạt (Score ≥ 5)</p>
                        <p className="text-2xl font-bold text-emerald-400 mt-1">{data?.studentSuccess || 0} SV</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>

                {/* Failed Students */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Cần Cải Thiện (Score &lt; 5)</p>
                        <p className="text-2xl font-bold text-amber-400 mt-1">{data?.studentFalse || 0} SV</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* 3. DANH SÁCH LỚP HỌC */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                            Danh Sách Lớp Phụ Trách
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Thông tin các lớp học mà bạn được phân công quản lý</p>
                    </div>
                    <span className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-medium self-start sm:self-auto">
                        Tổng số: <strong className="text-indigo-400">{data?.listClassByTeacher?.length || 0}</strong> lớp
                    </span>
                </div>

                {data?.listClassByTeacher && data.listClassByTeacher.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-950/50">
                                    <th className="py-4 px-4 rounded-l-xl">STT</th>
                                    <th className="py-4 px-4">Tên Lớp</th>
                                    <th className="py-4 px-4">Mô Tả</th>
                                    <th className="py-4 px-4">Ngày Tạo</th>
                                    <th className="py-4 px-4 rounded-r-xl">Sĩ Số</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-sm">
                                {data.listClassByTeacher.map((item: listClassByTeacher, index: number) => {
                                    const formattedDate = item.CreatedAt
                                        ? new Date(item.CreatedAt).toLocaleDateString("vi-VN")
                                        : "N/A";

                                    return (
                                        <tr key={item.ClassId || index} className="hover:bg-slate-800/40 transition-colors duration-150 group">
                                            <td className="py-4 px-4 font-mono text-xs text-slate-500">{index + 1}</td>
                                            <td className="py-4 px-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                                                        {item.ClassName ? item.ClassName.charAt(0).toUpperCase() : "L"}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">{item.ClassName}</p>
                                                        <p className="text-xs text-slate-500 font-mono">ID: #{item.ClassId}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 text-slate-300 text-xs">{item.Description || "Chưa có mô tả"}</td>
                                            <td className="py-4 px-4 text-slate-300 text-xs">{formattedDate}</td>
                                            <td className="py-4 px-4">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                                    {item.StudentCount} Sinh viên
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-12 text-center text-slate-400 space-y-3">
                        <p className="text-base font-medium">Chưa có lớp học nào được phân công.</p>
                    </div>
                )}
            </div>

            {/* 4. TOP SINH VIÊN XUẤT SẮC */}
            {data?.listStudentTop && data.listStudentTop.length > 0 && (
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                        <div>
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                                Top Sinh Viên Xuất Sắc
                            </h2>
                            <p className="text-xs text-slate-400 mt-1">Danh sách sinh viên đạt thành tích kết quả học tập cao nhất</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {data.listStudentTop.map((student: listStudentTop, index: number) => (
                            <div key={student.StudentId || index} className="bg-slate-950/60 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-4 transition-all duration-200 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold flex items-center justify-center text-sm">
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-100 text-sm">{student.FullName}</p>
                                        <p className="text-xs text-slate-400 font-mono">{student.StudentCode} • {student.ClassName}</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 font-extrabold text-sm">
                                    {student.Score} đ
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 5. DANH SÁCH CHI TIẾT TẤT CẢ SINH VIÊN */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            Danh Sách Sinh Viên Chi Tiết
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Danh sách sinh viên thuộc tất cả các lớp do bạn quản lý</p>
                    </div>
                    <span className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-medium self-start sm:self-auto">
                        Tổng số: <strong className="text-indigo-400">{data?.listStudentByTeacher?.length || 0}</strong> sinh viên
                    </span>
                </div>

                {data?.listStudentByTeacher && data.listStudentByTeacher.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-950/50">
                                    <th className="py-4 px-4 rounded-l-xl">STT</th>
                                    <th className="py-4 px-4">Sinh Viên</th>
                                    <th className="py-4 px-4">Mã SV</th>
                                    <th className="py-4 px-4">Giới Tính</th>
                                    <th className="py-4 px-4">Lớp Học</th>
                                    <th className="py-4 px-4">Điểm Số</th>
                                    <th className="py-4 px-4">Điện Thoại</th>
                                    <th className="py-4 px-4 rounded-r-xl">Email</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-sm">
                                {data.listStudentByTeacher.map((student: listStudentByTeacher, index: number) => (
                                    <tr key={student.StudentId || index} className="hover:bg-slate-800/40 transition-colors duration-150 group">
                                        <td className="py-4 px-4 font-mono text-xs text-slate-500">{index + 1}</td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-600 flex items-center justify-center text-white font-bold text-xs shadow-md group-hover:scale-105 transition-transform">
                                                    {student.FullName ? student.FullName.charAt(0).toUpperCase() : "S"}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">{student.FullName}</p>
                                                    <p className="text-xs text-slate-500 font-mono">{student.StudentCode}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 font-mono text-xs font-semibold text-indigo-400">{student.StudentCode}</td>
                                        <td className="py-4 px-4">
                                            {student.Gender === "Nam" ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">Nam</span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-pink-500/10 text-pink-400 border border-pink-500/20">Nữ</span>
                                            )}
                                        </td>
                                        <td className="py-4 px-4 text-xs font-medium text-slate-300">{student.ClassName}</td>
                                        <td className="py-4 px-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-extrabold ${student.Score >= 5 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                                                {student.Score} điểm
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 font-mono text-xs text-slate-300">{student.Phone || "Chưa có"}</td>
                                        <td className="py-4 px-4 text-xs text-slate-300">{student.Email || "Chưa có"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-12 text-center text-slate-400 space-y-3">
                        <p className="text-base font-medium">Chưa có sinh viên nào trong các lớp phụ trách.</p>
                    </div>
                )}
            </div>
        </div>
    );
}