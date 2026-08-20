"use client"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import {
    fetchStudentProfile,
    updateStudentProfile,
    changeStudentPassword
} from "@/feature/student/profile/studentProfileSlice";
import ErrorSpiner from "@/components/spinner/errorSpinner";
import LoadingSpiner from "@/components/spinner/loadingSpiner";

export default function StudentProfileCPN() {
    const dispatch = useDispatch<AppDispatch>();
    const { profile, loading, actionLoading, error } = useSelector((state: RootState) => state.studentProfile);

    // State Modal Cập Nhật Thông Tin
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    // State Modal Đổi Mật Khẩu
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Toast thông báo
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3500);
    };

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
            dispatch(fetchStudentProfile(Number(studentId)));
        }
    }, [dispatch, studentId]);

    // Format ngày sinh
    const formatDate = (dateString?: string) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        return date.toLocaleDateString("vi-VN");
    };

    const handleOpenEditModal = () => {
        if (profile) {
            setPhone(profile.Phone || "");
            setEmail(profile.Email || "");
            setAddress(profile.Address || "");
            setIsEditModalOpen(true);
        }
    };

    const handleSaveProfile = async () => {
        if (!studentId || !profile) return;
        if (!phone.trim()) {
            showToast("⚠️ Vui lòng nhập Số điện thoại");
            return;
        }
        if (!email.trim()) {
            showToast("⚠️ Vui lòng nhập Email");
            return;
        }
        if (!address.trim()) {
            showToast("⚠️ Vui lòng nhập Địa chỉ");
            return;
        }

        const resAction = await dispatch(
            updateStudentProfile({
                studentId: Number(studentId),
                Phone: phone,
                Email: email,
                Address: address
            })
        );

        if (updateStudentProfile.fulfilled.match(resAction)) {
            showToast("✅ " + (resAction.payload || "Cập nhật hồ sơ thành công!"));
            setIsEditModalOpen(false);
        } else {
            showToast("❌ " + (resAction.payload as string || "Cập nhật thất bại"));
        }
    };

    const handleChangePassword = async () => {
        if (!studentId) return;
        if (!oldPassword.trim()) {
            showToast("⚠️ Mật khẩu hiện tại không được để trống");
            return;
        }
        if (!newPassword.trim() || newPassword.length < 6) {
            showToast("⚠️ Mật khẩu mới phải từ 6 ký tự trở lên");
            return;
        }
        if (newPassword !== confirmPassword) {
            showToast("⚠️ Mật khẩu mới và xác nhận mật khẩu không trùng khớp");
            return;
        }

        const resAction = await dispatch(
            changeStudentPassword({
                studentId: Number(studentId),
                oldPassword,
                newPassword
            })
        );

        if (changeStudentPassword.fulfilled.match(resAction)) {
            showToast("✅ " + (resAction.payload || "Đổi mật khẩu thành công!"));
            setIsPasswordModalOpen(false);
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } else {
            showToast("❌ " + (resAction.payload as string || "Đổi mật khẩu thất bại"));
        }
    };

    if (loading) {
        return <LoadingSpiner children="Đang tải Hồ sơ cá nhân Sinh viên..." />;
    }

    if (error) {
        return <ErrorSpiner err={error} />;
    }

    return (
        <div className="p-6 space-y-6 text-slate-100 min-h-screen bg-slate-950 font-sans relative">
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3 rounded-2xl shadow-2xl animate-fade-in flex items-center space-x-3">
                    <span className="text-sm font-medium">{toastMessage}</span>
                </div>
            )}

            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-indigo-500/25">
                        {profile?.FullName?.charAt(0) || "S"}
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-white">{profile?.FullName}</h1>
                        <p className="text-sm text-slate-400">
                            Mã Sinh Viên: <span className="text-indigo-400 font-semibold">{profile?.StudentCode}</span> | Lớp: <span className="text-slate-200 font-medium">{profile?.ClassName}</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <button
                        onClick={handleOpenEditModal}
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium text-sm transition shadow-lg shadow-indigo-600/20 flex items-center space-x-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        <span>Sửa Thông Tin</span>
                    </button>
                    <button
                        onClick={() => setIsPasswordModalOpen(true)}
                        className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium text-sm transition border border-slate-700 flex items-center space-x-2"
                    >
                        <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                        <span>Đổi Mật Khẩu</span>
                    </button>
                </div>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Thông Tin Cá Nhân */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Hồ Sơ Cá Nhân Sinh Viên</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Mã Sinh Viên</span>
                            <span className="font-bold text-indigo-400 text-base">{profile?.StudentCode}</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Họ Và Tên</span>
                            <span className="font-bold text-white text-base">{profile?.FullName}</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Ngày Sinh</span>
                            <span className="font-semibold text-slate-200">{formatDate(profile?.Birthday)}</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Giới Tính</span>
                            <span className="font-semibold text-slate-200">{profile?.Gender}</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Lớp Học</span>
                            <span className="font-semibold text-white">{profile?.ClassName}</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                            <span className="text-xs text-slate-400 block mb-1">Tài Khoản Đăng Nhập</span>
                            <span className="font-semibold text-purple-400">{profile?.Username || profile?.StudentCode}</span>
                        </div>
                    </div>
                </div>

                {/* Thông Tin Liên Hệ & Địa Chỉ */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>Thông Tin Liên Hệ & Cư Trú</span>
                    </h2>

                    <div className="space-y-4 text-sm">
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-start space-x-3">
                            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl mt-0.5">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 block">Số Điện Thoại</span>
                                <span className="font-bold text-white text-base">{profile?.Phone || "Chưa cập nhật"}</span>
                            </div>
                        </div>

                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-start space-x-3">
                            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl mt-0.5">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                            </div>
                            <div className="overflow-hidden">
                                <span className="text-xs text-slate-400 block">Địa Chỉ Email</span>
                                <span className="font-bold text-white text-base truncate block">{profile?.Email || "Chưa cập nhật"}</span>
                            </div>
                        </div>

                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-start space-x-3">
                            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl mt-0.5">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 block">Địa Chỉ Thường Trú</span>
                                <span className="font-bold text-white text-base">{profile?.Address || "Chưa cập nhật"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Cập Nhật Thông Tin */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-5 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                            <h3 className="text-lg font-bold text-white">Cập Nhật Hồ Sơ Cá Nhân</h3>
                            <button
                                onClick={() => setIsEditModalOpen(false)}
                                className="text-slate-400 hover:text-white transition"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Số Điện Thoại</label>
                                <input
                                    type="text"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Nhập số điện thoại"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Nhập email"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Địa Chỉ</label>
                                <textarea
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    rows={3}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Nhập địa chỉ cư trú"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-3 border-t border-slate-800 pt-4">
                            <button
                                onClick={() => setIsEditModalOpen(false)}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition"
                            >
                                Hủy Bỏ
                            </button>
                            <button
                                onClick={handleSaveProfile}
                                disabled={actionLoading}
                                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition shadow-lg shadow-indigo-600/25"
                            >
                                {actionLoading ? "Đang lưu..." : "Lưu Thay Đổi"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Đổi Mật Khẩu */}
            {isPasswordModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-5 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                            <h3 className="text-lg font-bold text-white">Đổi Mật Khẩu Tài Khoản</h3>
                            <button
                                onClick={() => setIsPasswordModalOpen(false)}
                                className="text-slate-400 hover:text-white transition"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Mật Khẩu Hiện Tại</label>
                                <input
                                    type="password"
                                    value={oldPassword}
                                    onChange={(e) => setOldPassword(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Nhập mật khẩu hiện tại"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Mật Khẩu Mới</label>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Tối thiểu 6 ký tự"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Xác Nhận Mật Khẩu Mới</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                                    placeholder="Nhập lại mật khẩu mới"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-3 border-t border-slate-800 pt-4">
                            <button
                                onClick={() => setIsPasswordModalOpen(false)}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition"
                            >
                                Hủy Bỏ
                            </button>
                            <button
                                onClick={handleChangePassword}
                                disabled={actionLoading}
                                className="px-5 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition shadow-lg shadow-purple-600/25"
                            >
                                {actionLoading ? "Đang xử lý..." : "Cập Nhật Mật Khẩu"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
