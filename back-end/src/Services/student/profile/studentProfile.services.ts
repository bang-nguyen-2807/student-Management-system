import { StudentProfileRepo } from "../../../Repositories/student/profile/studentProfile.repository";

export class StudentProfileServices {
    private studentProfileRepo: StudentProfileRepo;

    constructor() {
        this.studentProfileRepo = new StudentProfileRepo();
    }

    // Service lấy thông tin hồ sơ sinh viên
    async getStudentProfileServices(studentId: number) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }

        const profile = await this.studentProfileRepo.getStudentProfile(studentId);
        if (!profile) {
            throw new Error("Không tìm thấy thông tin hồ sơ sinh viên");
        }

        return profile;
    }

    // Service cập nhật thông tin cá nhân (SĐT, Email, Địa chỉ)
    async updateStudentProfileServices(studentId: number, phone: string, email: string, address: string) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }

        if (!phone || phone.trim() === "") {
            throw new Error("Số điện thoại không được để trống");
        }
        if (!email || email.trim() === "") {
            throw new Error("Email không được để trống");
        }
        if (!address || address.trim() === "") {
            throw new Error("Địa chỉ không được để trống");
        }

        const success = await this.studentProfileRepo.updateStudentProfile(
            studentId,
            phone.trim(),
            email.trim(),
            address.trim()
        );

        if (!success) {
            throw new Error("Cập nhật thông tin thất bại, không tìm thấy sinh viên");
        }

        return { success: true, message: "Cập nhật thông tin cá nhân thành công" };
    }

    // Service đổi mật khẩu tài khoản
    async changeStudentPasswordServices(studentId: number, oldPassword: string, newPassword: string) {
        if (!studentId || isNaN(studentId)) {
            throw new Error("Mã sinh viên không hợp lệ");
        }
        if (!oldPassword || oldPassword.trim() === "") {
            throw new Error("Vui lòng nhập mật khẩu hiện tại");
        }
        if (!newPassword || newPassword.trim() === "") {
            throw new Error("Vui lòng nhập mật khẩu mới");
        }
        if (newPassword.trim().length < 6) {
            throw new Error("Mật khẩu mới phải có ít nhất 6 ký tự");
        }

        const user = await this.studentProfileRepo.getUserByStudentId(studentId);
        if (!user) {
            throw new Error("Không tìm thấy tài khoản tương ứng với sinh viên");
        }

        if (user.Password !== oldPassword) {
            throw new Error("Mật khẩu hiện tại không chính xác");
        }

        const success = await this.studentProfileRepo.changeStudentPassword(studentId, newPassword);
        if (!success) {
            throw new Error("Đổi mật khẩu thất bại");
        }

        return { success: true, message: "Đổi mật khẩu thành công" };
    }
}
