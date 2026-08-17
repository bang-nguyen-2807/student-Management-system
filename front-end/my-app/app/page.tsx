import Link from "next/link";
import { cookies } from "next/headers";

export const metadata = {
    title: "Edu System - Hệ Thống Quản Lý Giáo Dục",
    description: "Giải pháp quản lý sinh viên, giảng viên và lớp học toàn diện.",
};

export default async function HomePage() {
    // Đọc thông tin người dùng từ Cookies ở Server-Side (SSR)
    const cookieStore = await cookies();
    const role = cookieStore.get("role")?.value;
    const username = cookieStore.get("username")?.value;

    const isLoggedIn = !!role;

    // Xác định route chuyển hướng tới Dashboard tương ứng nếu đã đăng nhập
    let dashboardLink = "/authentication/login";
    let roleLabel = "Thành viên";
    if (role === "ADMIN") {
        dashboardLink = "/admin/dashboard";
        roleLabel = "Quản Trị Viên";
    } else if (role === "TEACHER") {
        dashboardLink = "/teacher/dashboard";
        roleLabel = "Giảng Viên";
    } else if (role === "STUDENT") {
        dashboardLink = "/";
        roleLabel = "Sinh Viên";
    }

    return (
        <div className="w-full max-w-6xl mx-auto space-y-12 py-4">
            {/* HERO SECTION */}
            <section className="relative rounded-3xl bg-slate-900/80 border border-slate-800 p-8 sm:p-12 overflow-hidden shadow-2xl">
                {/* Background Ambient Glows */}
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-3xl space-y-6">
                    {/* Badge */}
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                        <span>Hệ Thống Quản Lý Giáo Dục Thông Minh</span>
                        <span className="bg-indigo-500/20 text-[10px] px-1.5 py-0.5 rounded font-mono">v2.0</span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                        Quản Lý Sinh Viên & Giảng Viên <br />
                        <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            Hiệu Quả - Trực Quan - Bảo Mật
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                        Chào mừng bạn đến với <strong className="text-slate-200">Edu System</strong>. Nền tảng tích hợp toàn bộ công cụ quản lý lớp học, phân quyền tài khoản đa vai trò, theo dõi bảng điểm và thống kê báo cáo số liệu sinh động cho Nhà trường.
                    </p>

                    {/* Notification Status Banner if user logged in */}
                    {isLoggedIn && (
                        <div className="p-4 bg-slate-950/80 border border-indigo-500/30 rounded-2xl flex items-center justify-between space-x-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                                    {username ? username.charAt(0).toUpperCase() : "U"}
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Bạn đang đăng nhập với tư cách</p>
                                    <p className="text-sm font-semibold text-slate-100">{username} ({roleLabel})</p>
                                </div>
                            </div>
                            <Link
                                href={dashboardLink}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 whitespace-nowrap"
                            >
                                Truy cập Bảng điều khiển &rarr;
                            </Link>
                        </div>
                    )}

                    {/* CTA Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                            href="/authentication/login"
                            className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                            <span>Đăng Nhập Ngay</span>
                        </Link>

                        <Link
                            href="/authentication/create-account"
                            className="px-6 py-3.5 bg-slate-950/80 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600 font-semibold text-sm rounded-xl active:scale-[0.98] transition-all flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                            <span>Tạo Tài Khoản Mới</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* FEATURES GRID */}
            <section className="space-y-6">
                <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Tính Năng Nổi Bật Của Hệ Thống</h2>
                    <p className="text-xs text-slate-400">Được tối ưu hóa cho quản trị viên, giảng viên và sinh viên</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1 */}
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-slate-100 mb-2">Quản Lý Sinh Viên</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Lưu trữ thông tin cá nhân, điểm số, mã sinh viên và lớp học theo đúng tiêu chuẩn giáo dục.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-slate-100 mb-2">Quản Lý Giảng Viên</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Quản lý hồ sơ giảng viên, phân công lớp giảng dạy và cập nhật kết quả học tập nhanh chóng.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-slate-100 mb-2">Phân Quyền 3 Cấp</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Phân định vai trò Admin, Giáo viên và Sinh viên thông qua Middleware kiểm soát truy cập nghiêm ngặt.
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/40 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-slate-100 mb-2">Báo Cáo & Thống Kê</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Bảng điều khiển phân tích số liệu tổng quan về sĩ số, tỷ lệ giới tính và điểm trung bình tích cực.
                        </p>
                    </div>
                </div>
            </section>

            {/* QUICK CALL TO ACTION BANNER */}
            <section className="rounded-2xl bg-gradient-to-r from-indigo-900/40 via-slate-900 to-blue-900/40 border border-indigo-500/20 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-white">Sẵn Sàng Bắt Đầu Trải Nghiệm?</h3>
                    <p className="text-xs text-slate-400">Đăng nhập tài khoản hệ thống của bạn hoặc tạo tài khoản mới ngay bây giờ.</p>
                </div>
                <div className="flex items-center space-x-3 shrink-0">
                    <Link
                        href="/authentication/login"
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/20 transition-all"
                    >
                        Đăng Nhập
                    </Link>
                    <Link
                        href="/authentication/create-account"
                        className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-all"
                    >
                        Tạo Tài Khoản
                    </Link>
                </div>
            </section>
        </div>
    );
}
