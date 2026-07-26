import { NextResponse } from "next/server";
import { AuthError } from "@/lib/errors/auth-error";
import {
  SESSION_COOKIE_NAME,
  SESSION_HOURS,
  createAdminSessionCookie,
} from "@/server/auth/session";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { idToken?: string };
    if (!body.idToken) {
      return NextResponse.json({ error: "Missing idToken" }, { status: 400 });
    }

    const { sessionCookie, user } = await createAdminSessionCookie(body.idToken);

    const response = NextResponse.json({
      ok: true,
      user: {
        uid: user.uid,
        email: user.email,
        name: user.name,
        role: user.role,
        photoUrl: user.photoUrl,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_HOURS * 60 * 60,
    });

    return response;
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.status },
      );
    }
    console.error("session create failed", error);
    return NextResponse.json({ error: "Unable to create session" }, { status: 401 });
  }
}
