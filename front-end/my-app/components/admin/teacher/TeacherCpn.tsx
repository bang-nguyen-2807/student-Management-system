import {
    fetchTeacher,
    fetchAddTeacher,
    fetchUpdateTeacher,
    fetchDeleteTeacher,
    infoTeacher,
    infoAddTeacher,
    infoUpdateTeacher,
} from "@/feature/admin/teacher/teacherSlice";
import { fetchClass } from "@/feature/admin/student/studentSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "@/components/modal/modal";

export default function TeacherCpn() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, err } = useSelector((state: RootState) => state.teacher);
    const { classList } = useSelector((state: RootState) => state.student);

    // State tìm kiếm giảng viên
    const [searchTeacher, setSearchTeacher] = useState("");

    // State mở/đóng Modal & chế độ ("ADD" | "EDIT")
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<"ADD" | "EDIT">("ADD");
    const [submitting, setSubmitting] = useState(false);

    // State lưu dữ liệu form thêm / chỉnh sửa giảng viên
    const [formData, setFormData] = useState({
        TeacherId: 0,
        TeacherCode: "",
        FullName: "",
        Gender: 1,
        Birthday: "",
        Phone: "",
        Email: "",
        Address: "",
        Username: "",
        Password: "",
        ClassIds: [] as number[],
    });

    // Reset Form
    const resetForm = () => {
        setFormData({
            TeacherId: 0,
            TeacherCode: "",
            FullName: "",
            Gender: 1,
            Birthday: "",
            Phone: "",
            Email: "",
            Address: "",
            Username: "",
            Password: "",
            ClassIds: [],
        });
        setModalMode("ADD");
    };

    // GET dữ liệu danh sách giảng viên & danh sách lớp học
    useEffect(() => {
        dispatch(fetchTeacher({ searchTeacher }));
        dispatch(fetchClass());
    }, [dispatch, searchTeacher]);

    // Xử lý chọn/bỏ chọn Lớp học
    const handleToggleClass = (classId: number) => {
        setFormData((prev) => {
            const exists = prev.ClassIds.includes(classId);
            return {
                ...prev,
                ClassIds: exists
                    ? prev.ClassIds.filter((id) => id !== classId)
                    : [...prev.ClassIds, classId],
            };
        });
    };

    // Mở Modal ở chế độ THÊM MỚI
    const handleOpenAddModal = () => {
        resetForm();
        setIsModalOpen(true);
    };

    // Mở Modal ở chế độ CHỈNH SỬA
    const handleOpenEditModal = (teacher: infoTeacher) => {
        const formattedBirthday = teacher.Birthday
            ? new Date(teacher.Birthday).toISOString().split("T")[0]
            : "";

        // Parse danh sách ClassIdsStr thành mảng number []
        const parsedClassIds = teacher.ClassIdsStr
            ? teacher.ClassIdsStr.split(",").map((id) => Number(id.trim())).filter((id) => !isNaN(id) && id > 0)
            : [];

        setFormData({
            TeacherId: teacher.TeacherId,
            TeacherCode: teacher.TeacherCode || "",
            FullName: teacher.FullName || "",
            Gender: Number(teacher.Gender),
            Birthday: formattedBirthday,
            Phone: teacher.Phone || "",
            Email: teacher.Email || "",
            Address: teacher.Address || "",
            Username: teacher.Username || "",
            Password: "", // Không hiển thị lại mật khẩu cũ
            ClassIds: parsedClassIds,
        });

        setModalMode("EDIT");
        setIsModalOpen(true);
    };

    // POST Thêm giảng viên
    const handleAddTeacher = async (teacher: infoAddTeacher) => {
        try {
            const resultAction = await dispatch(fetchAddTeacher(teacher));
            if (fetchAddTeacher.fulfilled.match(resultAction)) {
                alert("Thêm giảng viên, tạo tài khoản và phân công lớp dạy thành công!");
                dispatch(fetchTeacher({ searchTeacher }));
                return true;
            } else {
                alert("Lỗi khi thêm giảng viên: " + resultAction.payload);
                return false;
            }
        } catch (error) {
            alert("Lỗi khi thêm giảng viên: " + error);
            return false;
        }
    };

    // PUT Cập nhật giảng viên
    const handleUpdateTeacher = async (teacher: infoUpdateTeacher) => {
        try {
            const resultAction = await dispatch(fetchUpdateTeacher(teacher));
            if (fetchUpdateTeacher.fulfilled.match(resultAction)) {
                alert("Cập nhật hồ sơ giảng viên, tài khoản và lớp dạy thành công!");
                dispatch(fetchTeacher({ searchTeacher }));
                return true;
            } else {
                alert("Lỗi khi cập nhật giảng viên: " + resultAction.payload);
                return false;
            }
        } catch (error) {
            alert("Lỗi khi cập nhật giảng viên: " + error);
            return false;
        }
    };

    // DELETE Xóa giảng viên
    const handleDeleteTeacher = async (teacher: infoTeacher) => {
        const confirmDelete = window.confirm(
            `Bạn có chắc chắn muốn xóa giảng viên "${teacher.FullName}" (${teacher.TeacherCode}) không?\n\nTài khoản đăng nhập và phân công lớp học liên kết cũng sẽ tự động được giải phóng.`
        );

        if (!confirmDelete) return;

        try {
            const resultAction = await dispatch(fetchDeleteTeacher(teacher.TeacherId));
            if (fetchDeleteTeacher.fulfilled.match(resultAction)) {
                alert("Xóa giảng viên thành công!");
                dispatch(fetchTeacher({ searchTeacher }));
            } else {
                alert("Lỗi khi xóa giảng viên: " + resultAction.payload);
            }
        } catch (error) {
            alert("Lỗi khi xóa giảng viên: " + error);
        }
    };

    // Xử lý xác nhận trên Modal (Thêm hoặc Sửa)
    const handleSubmitConfirm = async () => {
        if (!formData.TeacherCode.trim() || !formData.FullName.trim()) {
            alert("Vui lòng nhập đầy đủ Mã giảng viên và Họ tên!");
            return;
        }

        setSubmitting(true);

        if (modalMode === "ADD") {
            const payload: infoAddTeacher = {
                TeacherCode: formData.TeacherCode,
                FullName: formData.FullName,
                Gender: Number(formData.Gender),
                Birthday: formData.Birthday ? new Date(formData.Birthday) : new Date(),
                Phone: formData.Phone || undefined,
                Email: formData.Email || undefined,
                Address: formData.Address || undefined,
                Username: formData.Username.trim() || undefined,
                Password: formData.Password || undefined,
                ClassIds: formData.ClassIds.length > 0 ? formData.ClassIds : undefined,
            };

            const isSuccess = await handleAddTeacher(payload);
            setSubmitting(false);
            if (isSuccess) {
                setIsModalOpen(false);
                resetForm();
            }
        } else {
            const payload: infoUpdateTeacher = {
                TeacherId: formData.TeacherId,
                TeacherCode: formData.TeacherCode,
                FullName: formData.FullName,
                Gender: Number(formData.Gender),
                Birthday: formData.Birthday ? new Date(formData.Birthday) : new Date(),
                Phone: formData.Phone || undefined,
                Email: formData.Email || undefined,
                Address: formData.Address || undefined,
                Username: formData.Username.trim() || undefined,
                Password: formData.Password.trim() || undefined,
                ClassIds: formData.ClassIds,
            };

            const isSuccess = await handleUpdateTeacher(payload);
            setSubmitting(false);
            if (isSuccess) {
                setIsModalOpen(false);
                resetForm();
            }
        }
    };

    // Xử lý màn hình Loading toàn trang
    if (loading && !data?.length) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex items-center space-x-3 text-indigo-400">
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-lg font-semibold text-slate-300">Đang tải dữ liệu giảng viên...</span>
                </div>
            </div>
        );
    }

    // Xử lý màn hình Lỗi
    if (err && !data?.length) {
        return (
            <div className="p-6 text-center bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 max-w-lg mx-auto my-8">
                <h2 className="text-xl font-bold">Lỗi khi tải dữ liệu</h2>
                <p className="text-sm mt-2 text-rose-300/80">{err}</p>
            </div>
        );
    }

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
            {/* 1. Header Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Hệ Thống Quản Lý Đào Tạo</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Danh Sách <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Giảng Viên</span>
                        </h1>
                        <p className="text-slate-300 text-sm max-w-2xl">
                            Quản lý hồ sơ giảng viên, cấp/chỉnh sửa tài khoản đăng nhập và phân công lớp giảng dạy.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {/* Nút Thêm Giảng Viên (Mở Modal) */}
                        <button
                            onClick={handleOpenAddModal}
                            className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Thêm giảng viên</span>
                        </button>

                        <div className="p-3.5 px-5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Giảng Viên</div>
                            <div className="text-lg font-bold text-indigo-400 flex items-center justify-center gap-1.5 mt-0.5">
                                {data?.length ?? 0} Giảng viên
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Thanh Tìm Kiếm Giảng Viên */}
            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 md:p-5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 w-full md:w-auto">
                    <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">Tra Cứu Giảng Viên</h2>
                        <p className="text-xs text-slate-400">Hiển thị {data?.length ?? 0} giảng viên phù hợp</p>
                    </div>
                </div>

                {/* Input Search */}
                <div className="w-full md:w-80 lg:w-96">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-indigo-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        <input
                            type="text"
                            value={searchTeacher}
                            onChange={(e) => setSearchTeacher(e.target.value)}
                            placeholder="Nhập tên, mã GV, SĐT hoặc Username..."
                            className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-indigo-500 rounded-2xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                        />

                        {searchTeacher && (
                            <button
                                onClick={() => setSearchTeacher("")}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                                title="Xóa từ khóa tìm kiếm"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* 3. Bảng Hiển Thị Danh Sách Giảng Viên */}
            <div className="overflow-x-auto rounded-3xl border border-slate-800 shadow-xl bg-slate-900/60 backdrop-blur-md">
                <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-800/80 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
                        <tr>
                            <th className="px-4 py-4">STT</th>
                            <th className="px-4 py-4">Mã GV</th>
                            <th className="px-4 py-4">Họ và tên</th>
                            <th className="px-4 py-4">Tài khoản</th>
                            <th className="px-4 py-4">Giới tính</th>
                            <th className="px-4 py-4">Ngày sinh</th>
                            <th className="px-4 py-4">Số điện thoại</th>
                            <th className="px-4 py-4">Email</th>
                            <th className="px-4 py-4">Lớp Phụ Trách</th>
                            <th className="px-4 py-4 text-center">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                        {data && data.length > 0 ? (
                            data.map((item, index) => (
                                <tr key={item.TeacherId || index} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="px-4 py-4 font-medium text-slate-400">{index + 1}</td>
                                    <td className="px-4 py-4 font-semibold text-indigo-400">{item.TeacherCode}</td>
                                    <td className="px-4 py-4 font-medium text-slate-100">{item.FullName}</td>
                                    <td className="px-4 py-4">
                                        {item.Username ? (
                                            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold">
                                                @{item.Username}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-slate-500 italic">Chưa cấp</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${Number(item.Gender) === 1 ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-pink-500/10 text-pink-400 border-pink-500/20"}`}>
                                            {Number(item.Gender) === 1 ? "Nam" : "Nữ"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-xs">{item.Birthday ? new Date(item.Birthday).toLocaleDateString("vi-VN") : "-"}</td>
                                    <td className="px-4 py-4 text-xs font-mono">{item.Phone || "-"}</td>
                                    <td className="px-4 py-4 text-xs max-w-[150px] truncate">{item.Email || "-"}</td>
                                    <td className="px-4 py-4">
                                        {item.ClassNames ? (
                                            <div className="flex flex-wrap gap-1">
                                                {item.ClassNames.split(",").map((cName, idx) => (
                                                    <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[11px] font-medium">
                                                        {cName.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-500 italic">Chưa phân công</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        <div className="flex items-center justify-center space-x-2">
                                            {/* Nút Sửa */}
                                            <button
                                                onClick={() => handleOpenEditModal(item)}
                                                className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20 transition-all cursor-pointer"
                                                title="Chỉnh sửa giảng viên & phân công lớp"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>

                                            {/* Nút Xóa */}
                                            <button
                                                onClick={() => handleDeleteTeacher(item)}
                                                className="p-1.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-all cursor-pointer"
                                                title="Xóa giảng viên"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={10} className="px-5 py-10 text-center text-slate-500 font-medium">
                                    Không tìm thấy dữ liệu giảng viên nào.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* 4. Modal Thêm / Chỉnh Sửa Giảng Viên Dùng Chung (modal.tsx) */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    resetForm();
                }}
                title={modalMode === "ADD" ? "Thêm Giảng Viên Mới & Cấp Tài Khoản" : "Chỉnh Sửa Giảng Viên & Phân Công Lớp"}
                description={
                    modalMode === "ADD"
                        ? "Điền thông tin hồ sơ, khởi tạo tài khoản đăng nhập và chọn danh sách lớp giảng dạy."
                        : "Cập nhật lại hồ sơ cá nhân, đổi tên đăng nhập/mật khẩu hoặc thay đổi các lớp học phụ trách."
                }
                size="lg"
                variant="default"
                confirmText={modalMode === "ADD" ? "Tạo mới" : "Lưu thay đổi"}
                cancelText="Hủy bỏ"
                onConfirm={handleSubmitConfirm}
                isLoadingConfirm={submitting}
            >
                <div className="space-y-6">
                    {/* KHỐI 1: THÔNG TIN HỒ SƠ */}
                    <div>
                        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3 pb-1 border-b border-slate-800">
                            1. Hồ Sơ Giảng Viên
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Mã GV */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                    Mã Giảng Viên <span className="text-rose-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ví dụ: GV005"
                                    value={formData.TeacherCode}
                                    onChange={(e) => setFormData({ ...formData, TeacherCode: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* Họ tên */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                    Họ và Tên <span className="text-rose-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Nhập họ và tên..."
                                    value={formData.FullName}
                                    onChange={(e) => setFormData({ ...formData, FullName: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* Giới tính */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Giới Tính</label>
                                <select
                                    value={formData.Gender}
                                    onChange={(e) => setFormData({ ...formData, Gender: Number(e.target.value) })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                                >
                                    <option value={1} className="bg-slate-900 text-slate-200">Nam</option>
                                    <option value={0} className="bg-slate-900 text-slate-200">Nữ</option>
                                </select>
                            </div>

                            {/* Ngày sinh */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Ngày Sinh</label>
                                <input
                                    type="date"
                                    value={formData.Birthday}
                                    onChange={(e) => setFormData({ ...formData, Birthday: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* SĐT */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Số Điện Thoại</label>
                                <input
                                    type="text"
                                    placeholder="0901111222"
                                    value={formData.Phone}
                                    onChange={(e) => setFormData({ ...formData, Phone: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
                                <input
                                    type="email"
                                    placeholder="giangvien@gmail.com"
                                    value={formData.Email}
                                    onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* Địa chỉ */}
                            <div className="md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Địa Chỉ</label>
                                <input
                                    type="text"
                                    placeholder="Nhập địa chỉ (Ví dụ: Hà Nội, Đà Nẵng)..."
                                    value={formData.Address}
                                    onChange={(e) => setFormData({ ...formData, Address: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* KHỐI 2: TÀI KHOẢN ĐĂNG NHẬP */}
                    <div>
                        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3 pb-1 border-b border-slate-800">
                            2. Quản Lý Tài Khoản Đăng Nhập {modalMode === "EDIT" && "(Bỏ trống mật khẩu nếu không muốn đổi)"}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Username */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                    Tên tài khoản (Username)
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ví dụ: teacher_nam"
                                    value={formData.Username}
                                    onChange={(e) => setFormData({ ...formData, Username: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                    {modalMode === "ADD" ? "Mật khẩu (Password)" : "Mật khẩu mới (Bỏ trống nếu giữ nguyên)"}
                                </label>
                                <input
                                    type="password"
                                    placeholder={modalMode === "ADD" ? "••••••••" : "Nhập mật khẩu mới..."}
                                    value={formData.Password}
                                    onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* KHỐI 3: PHÂN CÔNG LỚP DẠY */}
                    <div>
                        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3 pb-1 border-b border-slate-800">
                            3. Phân Công Lớp Giảng Dạy
                        </h3>
                        {classList && classList.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto p-2 bg-slate-950/60 border border-slate-800 rounded-xl">
                                {classList.map((cls) => {
                                    const isSelected = formData.ClassIds.includes(cls.ClassId);
                                    return (
                                        <label
                                            key={cls.ClassId}
                                            onClick={() => handleToggleClass(cls.ClassId)}
                                            className={`flex items-center space-x-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                                                isSelected
                                                    ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-300 font-semibold"
                                                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={() => {}}
                                                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-700 bg-slate-800 cursor-pointer"
                                            />
                                            <span className="truncate">{cls.ClassName}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-xs text-slate-500 italic">Chưa có danh sách lớp học để phân công.</p>
                        )}
                    </div>
                </div>
            </Modal>
        </div>
    );
}