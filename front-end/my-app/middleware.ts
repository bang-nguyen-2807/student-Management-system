import { NextRequest, NextResponse } from "next/server";

export function middleware(req : NextRequest){
    const role = req.cookies.get("role")?.value;
    const url = req.nextUrl.clone();
    // not logged in
    if(!role){
        url.pathname = "/authentication/login";
        return NextResponse.redirect(url); // chuyển hướng về trang url (ở đây là login) -> redirect (chuyển hướng)
    }
    // // login with account Student
    if (url.pathname.startsWith("/student") && role !== "STUDENT") {
        url.pathname = "/403";
        return NextResponse.redirect(url);
    }
    
    if (url.pathname.startsWith("/teacher") && role !== "TEACHER") {
        url.pathname = "/403";
        return NextResponse.redirect(url);
    }

    if (url.pathname.startsWith("/admin") && role !== "ADMIN") {
        url.pathname = "/403";
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
    
}
export const config = {
    matcher: ["/admin/:path*", "/student/:path*", "/teacher/:path*"],
}