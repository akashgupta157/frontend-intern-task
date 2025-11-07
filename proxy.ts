import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose";

export const proxy = async (req: NextRequest) => {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ message: "Token not found" }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

    const { payload } = await jose.jwtVerify(token, secret);
    const requestHeaders = new Headers(req.headers);

    requestHeaders.set("id", payload.id as string);

    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Invalid or expired token" },
      { status: 401 }
    );
  }
};

export const config = {
  matcher: ["/api/profile", "/api/tasks/:path*"],
};
