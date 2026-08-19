"use client"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import {
    fetchStudentScoreByTeacher,
    updateStudentScore,
    changeStudentClass,
    removeStudentFromClass,
    StudentScoreItem
} from "@/feature/teacher/score/teacherScoreSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function ScoreCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error, actionLoading } = useSelector((state: RootState) => state.teacherScore);

    // State phục vụ tìm kiếm & lọc lớp
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedClassId, setSelectedClassId] = useState<number | "all">("all");

    // State phục vụ Modal Sửa Điểm
    const [editStudent, setEditStudent] = useState<StudentScoreItem | null>(null);
    const [newScore, setNewScore] = useState<number | string>("");

    // State phục vụ Modal Đổi Lớp
    const [changeClassStudent, setChangeClassStudent] = useState<StudentScoreItem | null>(null);
    const [newClassId, setNewClassId] = useState<number | string>("");

    // State phục vụ Modal Xóa Sinh Viên
    const [deleteStudent, setDeleteStudent] = useState<StudentScoreItem | null>(null);

    // Toast thông báo
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    // Hàm lấy teacherId từ trình duyệt
    const getTeacherIdFromCookies = () => {
        if (typeof document === "undefined") return null;
        const cookies = document.cookie.split("; ").reduce((acc, current) => {
            const [name, value] = current.split("=");
            if (name) {
                acc[name.trim()] = value;
            }
            return acc;
        }, {} as Record<string, string>);
        return cookies.teacherId;
    };

    const teacherId = getTeacherIdFromCookies();

    useEffect(() => {
        if (teacherId) {
            dispatch(fetchStudentScoreByTeacher(Number(teacherId)));
        }
    }, [dispatch, teacherId]);

    if (loading) {
        return <LoadingSpiner children="Quản Lý Điểm Số Sinh Viên" />;
    }

    if (error) {
        return <ErrorSpiner err={error} />;
    }

    const studentList = data?.listStudentScore || [];
    const classList = data?.listClasses || [];

    // Lọc danh sách sinh viên theo từ khóa & lớp được chọn
    const filteredStudents = studentList.filter((item) => {
        const matchesSearch =
            item.FullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.StudentCode.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesClass = selectedClassId === "all" || item.ClassId === Number(selectedClassId);
        return matchesSearch && matchesClass;
    });

    // Thống kê nhanh
    const totalStudents = studentList.length;
    const avgScore = totalStudents > 0
        ? (studentList.reduce((acc, curr) => acc + (curr.Score || 0), 0) / totalStudents).toFixed(2)
        : "0.00";
    const passedCount = studentList.filter((s) => (s.Score || 0) >= 5).length;
    const failedCount = studentList.filter((s) => (s.Score || 0) < 5).length;

    // Handler Sửa Điểm
    const handleSaveScore = async () => {
        if (!editStudent || !teacherId) return;
        const scoreNum = Number(newScore);
        if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 10) {
            showToast("⚠️ Điểm số phải từ 0 đến 10");
            return;
        }

        const resAction = await dispatch(
            updateStudentScore({
                studentId: editStudent.StudentId,
                score: scoreNum,
                teacherId: Number(teacherId)
            })
        );

        if (updateStudentScore.fulfilled.match(resAction)) {
            showToast("✅ Cập nhật điểm thành công!");
            setEditStudent(null);
        } else {
            showToast("❌ " + (resAction.payload as string || "Cập nhật điểm thất bại"));
        }
    };

    // Handler Đổi Lớp
    const handleSaveChangeClass = async () => {
        if (!changeClassStudent || !teacherId || !newClassId) return;

        const resAction = await dispatch(
            changeStudentClass({
                studentId: changeClassStudent.StudentId,
                classId: Number(newClassId),
                teacherId: Number(teacherId)
            })
        );

        if (changeStudentClass.fulfilled.match(resAction)) {
            showToast("✅ Chuyển lớp học sinh thành công!");
            setChangeClassStudent(null);
        } else {
            showToast("❌ " + (resAction.payload as string || "Chuyển lớp thất bại"));
        }
    };

    // Handler Xóa Sinh Viên
    const handleConfirmDelete = async () => {
        if (!deleteStudent || !teacherId) return;

        const resAction = await dispatch(
            removeStudentFromClass({
                studentId: deleteStudent.StudentId,
                teacherId: Number(teacherId)
            })
        );

        if (removeStudentFromClass.fulfilled.match(resAction)) {
            showToast("✅ Xóa sinh viên khỏi lớp thành công!");
            setDeleteStudent(null);
        } else {
            showToast("❌ " + (resAction.payload as string || "Xóa sinh viên thất bại"));
        }
    };

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto text-slate-100 relative">
            {/* TOAST NOTIFICATION */}
            {toastMessage && (
                <div className="fixed top-6 right-6 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
                    <span className="text-sm font-medium">{toastMessage}</span>
                </div>
            )}

            {/* 1. HERO BANNER */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Bảng Quản Lý Điểm Số & Học Sinh</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Quản Lý Điểm Số <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Lớp Giảng Dạy</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            Cập nhật điểm thi, điều chuyển sinh viên sang lớp mới hoặc quản lý danh sách lớp nhanh chóng, trực quan và chính xác.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Sinh Viên</div>
                            <div className="text-xl font-extrabold text-indigo-400 mt-1">{totalStudents} SV</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">ĐTB Toàn Bộ</div>
                            <div className="text-xl font-extrabold text-emerald-400 mt-1">{avgScore} / 10</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. STATISTICAL CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Total Students */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Tổng Sinh Viên</p>
                        <p className="text-2xl font-bold text-white mt-1">{totalStudents}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>

                {/* Average Score */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Điểm Trung Bình</p>
                        <p className="text-2xl font-bold text-purple-400 mt-1">{avgScore}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                </div>

                {/* Passed */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Đạt Chiêu (Score ≥ 5)</p>
                        <p className="text-2xl font-bold text-emerald-400 mt-1">{passedCount} SV</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>

                {/* Failed */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Cần Cải Thiện (&lt; 5)</p>
                        <p className="text-2xl font-bold text-rose-400 mt-1">{failedCount} SV</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* 3. FILTER & SEARCH TOOLBAR */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                {/* Input Search */}
                <div className="relative w-full sm:w-80">
                    <input
                        type="text"
                        placeholder="Tìm theo tên hoặc mã sinh viên..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-500"
                    />
                    <svg className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                {/* Dropdown Filter Lớp */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Lọc Theo Lớp:</span>
                    <select
                        value={selectedClassId}
                        onChange={(e) => setSelectedClassId(e.target.value === "all" ? "all" : Number(e.target.value))}
                        className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
                    >
                        <option value="all">Tất Cả Lớp Học ({classList.length})</option>
                        {classList.map((cls) => (
                            <option key={cls.ClassId} value={cls.ClassId}>
                                {cls.ClassName}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* 4. STUDENT TABLE */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-950/80 text-xs uppercase text-slate-400 border-b border-slate-800">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Mã SV</th>
                                <th className="px-6 py-4 font-semibold">Họ Và Tên</th>
                                <th className="px-6 py-4 font-semibold">Lớp Học</th>
                                <th className="px-6 py-4 font-semibold">Giới Tính</th>
                                <th className="px-6 py-4 font-semibold">Điểm Số</th>
                                <th className="px-6 py-4 font-semibold">Đánh Giá</th>
                                <th className="px-6 py-4 font-semibold text-center">Thao Tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                                        Không tìm thấy sinh viên nào phù hợp.
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((item) => {
                                    const score = item.Score ?? 0;
                                    let rankColor = "bg-rose-500/10 text-rose-400 border-rose-500/20";
                                    let rankLabel = "Cần cố gắng";
                                    if (score >= 8.5) {
                                        rankColor = "bg-purple-500/10 text-purple-400 border-purple-500/20";
                                        rankLabel = "Xuất Sắc";
                                    } else if (score >= 7.0) {
                                        rankColor = "bg-blue-500/10 text-blue-400 border-blue-500/20";
                                        rankLabel = "Khá / Giỏi";
                                    } else if (score >= 5.0) {
                                        rankColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                                        rankLabel = "Đạt (TB)";
                                    }

                                    return (
                                        <tr key={item.StudentId} className="hover:bg-slate-800/40 transition-colors">
                                            <td className="px-6 py-4 font-mono font-medium text-slate-400">{item.StudentCode}</td>
                                            <td className="px-6 py-4 font-semibold text-white">{item.FullName}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300">
                                                    {item.ClassName}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-400">{item.Gender}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-base font-extrabold ${score >= 5 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                    {score.toFixed(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${rankColor}`}>
                                                    {rankLabel}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {/* Sửa điểm */}
                                                    <button
                                                        onClick={() => {
                                                            setEditStudent(item);
                                                            setNewScore(item.Score ?? 0);
                                                        }}
                                                        className="px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-400 text-xs font-medium transition-all flex items-center gap-1"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                        Sửa Điểm
                                                    </button>

                                                    {/* Đổi Lớp */}
                                                    <button
                                                        onClick={() => {
                                                            setChangeClassStudent(item);
                                                            setNewClassId(item.ClassId);
                                                        }}
                                                        className="px-3 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-400 text-xs font-medium transition-all flex items-center gap-1"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                                        </svg>
                                                        Đổi Lớp
                                                    </button>

                                                    {/* Xóa Khỏi Lớp */}
                                                    <button
                                                        onClick={() => setDeleteStudent(item)}
                                                        className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 text-xs font-medium transition-all flex items-center gap-1"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 5. MODAL SỬA ĐIỂM */}
            {editStudent && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <span className="text-indigo-400">📝</span> Sửa Điểm Sinh Viên
                            </h3>
                            <button
                                onClick={() => setEditStudent(null)}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Họ và Tên</label>
                                <p className="text-base font-semibold text-white mt-1">{editStudent.FullName} ({editStudent.StudentCode})</p>
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Lớp Hiện Tại</label>
                                <p className="text-sm font-medium text-slate-300 mt-1">{editStudent.ClassName}</p>
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Nhập Điểm Mới (0 - 10)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    step="0.1"
                                    value={newScore}
                                    onChange={(e) => setNewScore(e.target.value)}
                                    className="w-full mt-1.5 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-base font-bold text-emerald-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                onClick={() => setEditStudent(null)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
                            >
                                Hủy Bỏ
                            </button>
                            <button
                                onClick={handleSaveScore}
                                disabled={actionLoading}
                                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-lg disabled:opacity-50"
                            >
                                {actionLoading ? "Đang lưu..." : "Lưu Thay Đổi"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 6. MODAL ĐỔI LỚP */}
            {changeClassStudent && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <span className="text-blue-400">🔄</span> Đổi Lớp Cho Sinh Viên
                            </h3>
                            <button
                                onClick={() => setChangeClassStudent(null)}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Họ và Tên Sinh Viên</label>
                                <p className="text-base font-semibold text-white mt-1">{changeClassStudent.FullName}</p>
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Lớp Hiện Tại</label>
                                <p className="text-sm font-medium text-slate-400 mt-1">{changeClassStudent.ClassName}</p>
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 font-medium">Chọn Lớp Mới Mời Chuyển</label>
                                <select
                                    value={newClassId}
                                    onChange={(e) => setNewClassId(Number(e.target.value))}
                                    className="w-full mt-1.5 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                                >
                                    {classList.map((cls) => (
                                        <option key={cls.ClassId} value={cls.ClassId}>
                                            {cls.ClassName} {cls.ClassId === changeClassStudent.ClassId ? "(Lớp Hiện Tại)" : ""}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                onClick={() => setChangeClassStudent(null)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
                            >
                                Hủy Bỏ
                            </button>
                            <button
                                onClick={handleSaveChangeClass}
                                disabled={actionLoading}
                                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg disabled:opacity-50"
                            >
                                {actionLoading ? "Đang chuyển..." : "Xác Nhận Đổi Lớp"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 7. MODAL XÁC NHẬN XÓA */}
            {deleteStudent && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                            <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2">
                                <span>⚠️</span> Xác Nhận Xóa Sinh Viên
                            </h3>
                            <button
                                onClick={() => setDeleteStudent(null)}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-3">
                            <p className="text-sm text-slate-300 leading-relaxed">
                                Bạn có chắc chắn muốn xóa sinh viên <strong className="text-white">{deleteStudent.FullName}</strong> ({deleteStudent.StudentCode}) thuộc lớp <strong className="text-white">{deleteStudent.ClassName}</strong> khỏi lớp mình dạy không?
                            </p>
                            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
                                Lưu ý: Thao tác này sẽ xóa sinh viên khỏi cơ sở dữ liệu của lớp học!
                            </p>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                onClick={() => setDeleteStudent(null)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
                            >
                                Hủy Bỏ
                            </button>
                            <button
                                onClick={handleConfirmDelete}
                                disabled={actionLoading}
                                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-all shadow-lg disabled:opacity-50"
                            >
                                {actionLoading ? "Đang xóa..." : "Đồng Ý Xóa"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
