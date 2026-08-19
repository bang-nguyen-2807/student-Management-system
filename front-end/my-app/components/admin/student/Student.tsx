"use client"

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchStudent, fetchAddStudent , fetchDeleteStudent , fetchUpdateStudent , fetchClass , fetchAddClass , InfoAddClass , InfoUpdateStudent, InfoAddStudent } from "@/feature/admin/student/studentSlice";
import { useEffect, useState } from "react";
import Modal from "@/components/modal/modal";

export default function Student() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, classList , loading, err } = useSelector((state: RootState) => state.student);
    const [searchStudent , setSearchStudent] = useState(""); // search student
    const [classId, setClassId] = useState(""); // filter class
    const [gender , setGender] = useState(""); // filter genger // "" : search for both(both = full) male and female
    // State management Modal & Form add students
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        StudentCode: "",
        FullName: "",
        Gender: 1,
        Birthday: "",
        Phone: "",
        Email: "",
        Score: 0,
        ClassId: ""
    });

    // State quản lý Modal & Form thêm lớp học
    const [isClassModalOpen, setIsClassModalOpen] = useState(false);
    const [submittingClass, setSubmittingClass] = useState(false);
    const [classFormData, setClassFormData] = useState<InfoAddClass>({
        ClassName: "",
        Description: ""
    });

    // State quản lý Modal Xóa Sinh Viên dùng chung
    const [deleteModal, setDeleteModal] = useState<{
        isOpen: boolean;
        studentId: number | null;
        studentName: string;
    }>({
        isOpen: false,
        studentId: null,
        studentName: ""
    });
    const [deleting, setDeleting] = useState(false);

    // State quản lý Modal Cập nhật Sinh Viên
    const [updateModal, setUpdateModal] = useState<{
        isOpen: boolean;
        studentData: {
            StudentId: number;
            StudentCode: string;
            FullName: string;
            Gender: number;
            Birthday: string;
            Phone: string;
            Email: string;
            Score: number;
            ClassId: string;
        } | null;
    }>({
        isOpen: false,
        studentData: null
    });
    const [updating, setUpdating] = useState(false);

    //get data student
    useEffect(() => {
        dispatch(fetchStudent({searchStudent , classId , gender})); // vì sao phải là classId : selectedClass
    }, [dispatch , searchStudent , classId , gender]);

    // reset form
    const resetForm = () => {
        setFormData({
            StudentCode: "",
            FullName: "",
            Gender: 1,
            Birthday: "",
            Phone: "",
            Email: "",
            Score: 0,
            ClassId: ""
        });
    };

    // reset form lớp học
    const resetClassForm = () => {
        setClassFormData({
            ClassName: "",
            Description: ""
        });
    };

    // add student 
    const handleAddStudent = async (studentData: InfoAddStudent) => {
        try {
            const actionResult = await dispatch(fetchAddStudent(studentData));
            if (fetchAddStudent.fulfilled.match(actionResult)) {
                dispatch(fetchStudent({searchStudent , classId , gender}));
                return true;
            }
            return false;
        } catch (err) {
            console.log(err);
            return false;
        }
    };
    
    //delete student
    const handleDeleteStudent = async (studentId: number) => {
        try {
            const actionResult = await dispatch(fetchDeleteStudent(studentId));
            if (fetchDeleteStudent.fulfilled.match(actionResult)) {
                dispatch(fetchStudent({searchStudent , classId , gender}));
                return true;
            }
            return false;
        } catch (err) {
            console.log(err);
            return false;
        }
    };

    // update student
    const handleUpdateStudent = async (studentData : InfoUpdateStudent)=>{
        try{
            const actionResult = await dispatch(fetchUpdateStudent(studentData));
            if(fetchUpdateStudent.fulfilled.match(actionResult)){
                dispatch(fetchStudent({searchStudent , classId , gender}));
                return true;
            }
            return false;
        }catch(err){
            console.log(err);
            return false;
        }
    }

    /* write the logic code for classList  */
    // call api for class in route /api/admin/class
    useEffect(() => {
        dispatch(fetchClass());
    }, [dispatch]);
    const handleAddClass = async(Class : InfoAddClass)=>{
        try{
            const actionResult = await dispatch(fetchAddClass(Class));
            if(fetchAddClass.fulfilled.match(actionResult)){
                dispatch(fetchClass());
                return true;
            }
            return false;
        }catch(err){
            console.log(err);
            return false;
        }
    }

    // Xử lý gửi form thêm lớp học trong Modal
    const handleSubmitAddClass = async () => {
        if (!classFormData.ClassName.trim()) {
            alert("Vui lòng nhập Tên lớp học!");
            return;
        }

        setSubmittingClass(true);
        const isSuccess = await handleAddClass(classFormData);
        setSubmittingClass(false);

        if (isSuccess) {
            setIsClassModalOpen(false);
            resetClassForm();
        }
    };
    // Xử lý khi xác nhận xóa ở Modal Danger
    const handleConfirmDelete = async () => {
        if (!deleteModal.studentId) return;
        setDeleting(true);
        await handleDeleteStudent(deleteModal.studentId);
        setDeleting(false);
        setDeleteModal({ isOpen: false, studentId: null, studentName: "" });
    };

    // Xử lý gửi form cập nhật trong Modal
    const handleSubmitUpdate = async () => {
        if (!updateModal.studentData || !updateModal.studentData.FullName || !updateModal.studentData.StudentCode) {
            alert("Vui lòng điền đầy đủ Mã sinh viên và Họ tên!");
            return;
        }

        setUpdating(true);
        const payload: InfoUpdateStudent = {
            StudentId: updateModal.studentData.StudentId,
            StudentCode: updateModal.studentData.StudentCode,
            FullName: updateModal.studentData.FullName,
            Gender: Number(updateModal.studentData.Gender),
            Birthday: updateModal.studentData.Birthday ? new Date(updateModal.studentData.Birthday) : new Date(),
            Phone: updateModal.studentData.Phone,
            Email: updateModal.studentData.Email,
            Score: Number(updateModal.studentData.Score),
            ClassId: Number(updateModal.studentData.ClassId) || 1
        };

        const isSuccess = await handleUpdateStudent(payload);
        setUpdating(false);

        if (isSuccess) {
            setUpdateModal({ isOpen: false, studentData: null });
        }
    };

    // Xử lý gửi form trong Modal
    const handleSubmitAdd = async () => {
        if (!formData.FullName || !formData.StudentCode) {
            alert("Vui lòng điền đầy đủ Mã sinh viên và Họ tên!");
            return;
        }

        setSubmitting(true);
        // Chuyển ClassId sang kiểu Number (mặc định = 1 nếu rỗng) và chuẩn hóa kiểu dữ liệu cho payload
        const payload: InfoAddStudent = {
            ...formData,
            Gender: Number(formData.Gender),
            Score: Number(formData.Score),
            ClassId: Number(formData.ClassId) || 1,
            Birthday: formData.Birthday ? new Date(formData.Birthday) : new Date()
        };

        // // Sử dụng hàm handleAddStudent của bạn ở đây
        const isSuccess = await handleAddStudent(payload);
        setSubmitting(false);

        // Chỉ đóng Modal và reset form khi thêm sinh viên thành công
        if (isSuccess) {
            setIsModalOpen(false);
            resetForm();
        }
    };

    // xử lí loading
    if (loading && !data?.length) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex items-center space-x-3 text-indigo-400">
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-lg font-semibold text-slate-300">Đang tải dữ liệu sinh viên...</span>
                </div>
            </div>
        );
    }

    // // FIX 12: Chỉ hiển thị màn hình lỗi toàn trang khi KHÔNG có dữ liệu danh sách (tránh làm kẹt cứng giao diện khi thêm mới thất bại)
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
            {/* 1. Hero Introduction Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Hệ Thống Quản Lý Học Sinh & Sinh Viên</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            Danh Sách <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Sinh Viên</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            Quản lý hồ sơ thông tin sinh viên, lớp học, điểm số và thông tin liên hệ trực quan, minh bạch và chính xác.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {/* Nút Thêm Sinh Viên Mới */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Thêm sinh viên</span>
                        </button>

                        {/* Nút Thêm Lớp Học Mới */}
                        <button
                            onClick={() => setIsClassModalOpen(true)}
                            className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span>Thêm lớp học</span>
                        </button>

                        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
                            <div className="text-xs text-slate-400 font-medium">Tổng Sinh Viên</div>
                            <div className="text-lg font-bold text-indigo-400 flex items-center justify-center gap-1.5 mt-1">
                                {data?.length ?? 0} Sinh viên
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Student List Section (Mapped from data) */}
            <div className="space-y-6">
                {/* Header Tiêu đề & Tổng số sinh viên */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-extrabold text-white flex items-center gap-2.5">
                            <span className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </span>
                            Danh Sách Chi Tiết Sinh Viên
                        </h2>
                        <p className="text-xs text-slate-400 mt-1 ml-11">Tra cứu, tìm kiếm và lọc danh sách sinh viên theo lớp học</p>
                    </div>

                    {/* Số lượng sinh viên badge */}
                    <div className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                        <span>Hiển thị {data?.length ?? 0} sinh viên</span>
                    </div>
                </div>

                {/* Thanh Công Cụ Lọc & Tìm kiếm dạng Card */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-4 md:p-5 rounded-3xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-4">
                    {/* Hàng chứa các bộ lọc Select */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                        {/* 1. Bộ Lọc Theo Lớp */}
                        <div className="w-full sm:w-60">
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider pl-1">
                                Lọc Theo Lớp Học:
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-indigo-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                    </svg>
                                </div>
                                <select
                                    value={classId}
                                    onChange={(e) => setClassId(e.target.value)}
                                    className="w-full pl-10 pr-9 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-indigo-500/80 rounded-2xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none cursor-pointer font-medium shadow-inner"
                                >
                                    <option value="" className="bg-slate-900 text-slate-200">-- Tất cả các lớp --</option>
                                    {Array.isArray(classList) && classList.map((cls) => (
                                        <option key={cls.ClassId} value={cls.ClassId} className="bg-slate-900 text-slate-200">
                                            {cls.ClassName}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* 2. Bộ Lọc Theo Giới Tính */}
                        <div className="w-full sm:w-48">
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider pl-1">
                                Giới Tính:
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-indigo-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="w-full pl-10 pr-9 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-indigo-500/80 rounded-2xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none cursor-pointer font-medium shadow-inner"
                                >
                                    <option value="" className="bg-slate-900 text-slate-200">Tất cả giới tính</option>
                                    <option value="1" className="bg-slate-900 text-slate-200">Nam</option>
                                    <option value="0" className="bg-slate-900 text-slate-200">Nữ</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. Thanh Tìm Kiếm */}
                    <div className="w-full lg:flex-1 lg:max-w-md">
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider pl-1">
                            Từ Khóa Tìm Kiếm:
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-indigo-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={searchStudent}
                                onChange={(e) => setSearchStudent(e.target.value)}
                                placeholder="Nhập tên, mã SV hoặc SĐT..."
                                className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-indigo-500/80 rounded-2xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-inner font-medium"
                            />
                            {searchStudent && (
                                <button
                                    onClick={() => setSearchStudent("")}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                                    title="Xóa tìm kiếm"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.map((item, index) => {
                        const isMale = Number(item.Gender) === 1; // phải ép về kiểu number
                        /* 
                        Giải thích: 
                        Cột Gender trong SQL có kiểu BIT (1/0), thư viện 'mssql' tự động chuyển thành Boolean (true/false) trong JS.
                        Khi dùng so sánh tuyệt đối (===), phép so sánh `true === 1` sẽ ra `false` do khác kiểu dữ liệu (Boolean vs Number).
                        Do đó cần ép kiểu Number(item.Gender) để so sánh 1 === 1 (ra true) hoặc 0 === 1 (ra false).
                        */
                        const formattedBirthday = item.Birthday
                            ? new Date(item.Birthday).toLocaleDateString('vi-VN')
                            : 'N/A';

                        return (
                            <div
                                key={item.StudentId || index}
                                className="group relative bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 shadow-lg shadow-slate-950/50 hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden"
                            >
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />

                                <div>
                                    {/* Card Header: Code & Gender Badge */}
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                            {item.StudentCode || `SV-${item.StudentId}`}
                                        </span>
                                        <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
                                            isMale
                                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                : 'bg-pink-500/10 text-pink-400 border-pink-500/20'
                                        }`}>
                                            {isMale ? '♂ Nam' : '♀ Nữ'}
                                        </span>
                                    </div>

                                    {/* Avatar & Name */}
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-bold flex items-center justify-center text-lg shadow-md shadow-indigo-500/20 shrink-0">
                                            {item.FullName ? item.FullName.charAt(0).toUpperCase() : 'S'}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                                                {item.FullName}
                                            </h3>
                                            <p className="text-xs text-indigo-400/90 font-medium">
                                                Lớp: {item.ClassName || 'Chưa xếp lớp'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Details List */}
                                    <div className="space-y-2.5 text-xs text-slate-300 pt-3 border-t border-slate-800/80">
                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400 flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                Ngày sinh:
                                            </span>
                                            <span className="font-medium text-slate-200">{formattedBirthday}</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400 flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h32a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm6 0a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2V5z" />
                                                </svg>
                                                Điện thoại:
                                            </span>
                                            <span className="font-medium text-slate-200">{item.Phone || 'Chưa cập nhật'}</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400 flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                                Email:
                                            </span>
                                            <span className="font-medium text-slate-200 truncate max-w-[170px]" title={item.Email}>
                                                {item.Email || 'Chưa cập nhật'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Card Footer: Score Badge & Action Buttons (Sửa / Xóa) */}
                                <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center justify-between">
                                    <div>
                                        <span className="text-[10px] text-slate-400 font-medium block">Điểm trung bình</span>
                                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold shadow-inner inline-block mt-0.5">
                                            {item.Score ?? 'N/A'}
                                        </span>
                                    </div>

                                    {/* Nhóm Nút Hành Động: Sửa & Xóa */}
                                    <div className="flex items-center gap-2">
                                        {/* Nút Sửa Tinh Gọn với Hiệu Ứng Hover */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const birthdayStr = item.Birthday
                                                    ? new Date(item.Birthday).toISOString().split('T')[0]
                                                    : '';
                                                setUpdateModal({
                                                    isOpen: true,
                                                    studentData: {
                                                        StudentId: item.StudentId,
                                                        StudentCode: item.StudentCode || '',
                                                        FullName: item.FullName || '',
                                                        Gender: item.Gender ?? 1,
                                                        Birthday: birthdayStr,
                                                        Phone: item.Phone || '',
                                                        Email: item.Email || '',
                                                        Score: item.Score ?? 0,
                                                        ClassId: item.ClassName || '1',
                                                    }
                                                });
                                            }}
                                            className="group inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-600 border border-amber-500/20 hover:border-amber-500 text-amber-400 hover:text-white transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 active:scale-95 text-xs font-bold cursor-pointer"
                                            title="Sửa thông tin sinh viên"
                                        >
                                            <svg className="w-3.5 h-3.5 text-amber-400 group-hover:text-white group-hover:scale-110 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            <span>Sửa</span>
                                        </button>

                                        {/* Nút Xóa Tinh Gọn với Hiệu Ứng Hover Glow & Scale */}
                                        <button
                                            type="button"
                                            onClick={() => setDeleteModal({ isOpen: true, studentId: item.StudentId, studentName: item.FullName })}
                                            className="group inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-600 border border-rose-500/20 hover:border-rose-500 text-rose-400 hover:text-white transition-all duration-200 hover:shadow-lg hover:shadow-rose-600/30 active:scale-95 text-xs font-bold cursor-pointer"
                                            title="Xóa sinh viên"
                                        >
                                            <svg className="w-3.5 h-3.5 text-rose-400 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            <span>Xóa</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* 3. Modal Thêm Sinh Viên Dùng Chung (modal.tsx) */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    resetForm();
                }}
                title="Thêm Sinh Viên Mới"
                description="Điền các thông tin cần thiết để tạo hồ sơ sinh viên vào hệ thống."
                size="lg"
                variant="default"
                confirmText="Thêm mới"
                cancelText="Hủy bỏ"
                onConfirm={handleSubmitAdd}
                isLoadingConfirm={submitting}
            >
                {/* Hiển thị thông báo lỗi trực tiếp bên trong Modal nếu API trả về lỗi */}
                {err && (
                    <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                        <span>⚠️</span>
                        <span>{err}</span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            Mã Sinh Viên <span className="text-rose-400">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Ví dụ: SV001"
                            value={formData.StudentCode}
                            onChange={(e) => setFormData({ ...formData, StudentCode: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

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

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Giới Tính</label>
                        <select
                            value={formData.Gender}
                            onChange={(e) => setFormData({ ...formData, Gender: Number(e.target.value) })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        >
                            <option value={1}>Nam</option>
                            <option value={0}>Nữ</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Ngày Sinh</label>
                        <input
                            type="date"
                            value={formData.Birthday}
                            onChange={(e) => setFormData({ ...formData, Birthday: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Số Điện Thoại</label>
                        <input
                            type="text"
                            placeholder="0901234567"
                            value={formData.Phone}
                            onChange={(e) => setFormData({ ...formData, Phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
                        <input
                            type="email"
                            placeholder="example@student.edu.vn"
                            value={formData.Email}
                            onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mã Lớp Học (ClassId)</label>
                        <input
                            type="text"
                            placeholder="Ví dụ: LOP01"
                            value={formData.ClassId}
                            onChange={(e) => setFormData({ ...formData, ClassId: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Điểm Trung Bình</label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="10"
                            placeholder="8.5"
                            value={formData.Score}
                            onChange={(e) => setFormData({ ...formData, Score: Number(e.target.value) })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                </div>
            </Modal>

            {/* Modal Thêm Lớp Học Dùng Chung (modal.tsx) */}
            <Modal
                isOpen={isClassModalOpen}
                onClose={() => {
                    setIsClassModalOpen(false);
                    resetClassForm();
                }}
                title="Thêm Lớp Học Mới"
                description="Điền thông tin tên lớp và mô tả để tạo lớp học mới trong hệ thống."
                size="md"
                variant="default"
                confirmText="Thêm mới"
                cancelText="Hủy bỏ"
                onConfirm={handleSubmitAddClass}
                isLoadingConfirm={submittingClass}
            >
                {/* Hiển thị thông báo lỗi trực tiếp bên trong Modal nếu API trả về lỗi */}
                {err && (
                    <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                        <span>⚠️</span>
                        <span>{err}</span>
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            Tên Lớp Học <span className="text-rose-400">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Ví dụ: CNTT K18, KTPM 01..."
                            value={classFormData.ClassName}
                            onChange={(e) => setClassFormData({ ...classFormData, ClassName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            Mô Tả Lớp Học
                        </label>
                        <textarea
                            rows={3}
                            placeholder="Nhập mô tả chi tiết về lớp học..."
                            value={classFormData.Description}
                            onChange={(e) => setClassFormData({ ...classFormData, Description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                        />
                    </div>
                </div>
            </Modal>

            {/* 4. Modal Cập Nhật Sinh Viên Dùng Chung (modal.tsx) */}
            <Modal
                isOpen={updateModal.isOpen}
                onClose={() => setUpdateModal({ isOpen: false, studentData: null })}
                title="Cập Nhật Thông Tin Sinh Viên"
                description="Thay đổi thông tin chi tiết hồ sơ sinh viên trong hệ thống."
                size="lg"
                variant="warning"
                confirmText="Lưu thay đổi"
                cancelText="Hủy bỏ"
                onConfirm={handleSubmitUpdate}
                isLoadingConfirm={updating}
            >
                {err && (
                    <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                        <span>⚠️</span>
                        <span>{err}</span>
                    </div>
                )}

                {updateModal.studentData && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                Mã Sinh Viên <span className="text-rose-400">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Ví dụ: SV001"
                                value={updateModal.studentData.StudentCode}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, StudentCode: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                                Họ và Tên <span className="text-rose-400">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Nhập họ và tên..."
                                value={updateModal.studentData.FullName}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, FullName: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Giới Tính</label>
                            <select
                                value={updateModal.studentData.Gender}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, Gender: Number(e.target.value) }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            >
                                <option value={1}>Nam</option>
                                <option value={0}>Nữ</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Ngày Sinh</label>
                            <input
                                type="date"
                                value={updateModal.studentData.Birthday}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, Birthday: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Số Điện Thoại</label>
                            <input
                                type="text"
                                placeholder="0901234567"
                                value={updateModal.studentData.Phone}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, Phone: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
                            <input
                                type="email"
                                placeholder="example@student.edu.vn"
                                value={updateModal.studentData.Email}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, Email: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mã Lớp Học (ClassId)</label>
                            <input
                                type="text"
                                placeholder="Ví dụ: LOP01"
                                value={updateModal.studentData.ClassId}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, ClassId: e.target.value }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Điểm Trung Bình</label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="10"
                                placeholder="8.5"
                                value={updateModal.studentData.Score}
                                onChange={(e) =>
                                    setUpdateModal({
                                        ...updateModal,
                                        studentData: { ...updateModal.studentData!, Score: Number(e.target.value) }
                                    })
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>
                    </div>
                )}
            </Modal>

            {/* 5. Modal Xác Nhận Xóa Dùng Chung (modal.tsx) */}
            <Modal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, studentId: null, studentName: "" })}
                title="Xác nhận xóa sinh viên"
                description={`Bạn có chắc chắn muốn xóa hồ sơ sinh viên "${deleteModal.studentName}"? Hành động này sẽ xóa vĩnh viễn dữ liệu sinh viên và tài khoản liên quan.`}
                variant="danger"
                size="sm"
                confirmText="Xóa vĩnh viễn"
                cancelText="Hủy bỏ"
                onConfirm={handleConfirmDelete}
                isLoadingConfirm={deleting}
            />
        </div>
    );
}
