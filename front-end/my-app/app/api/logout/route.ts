import { NextResponse } from "next/server";

export async function POST() {
    const res = NextResponse.json(
        { message: "Đăng xuất thành công", success: true },
        { status: 200 }
    );

    // Xóa tất cả các Auth cookies bằng cách set maxAge = 0
    const cookiesToClear = [
        "role",
        "username",
        "studentId",
        "teacherId",
        "studentCode",
        "teacherCode",
    ];

    cookiesToClear.forEach((cookieName) => {
        res.cookies.set(cookieName, "", {
            path: "/",
            expires: new Date(0),
            maxAge: 0,
        });
    });

    return res;
}

export async function GET() {
    return POST();
}
