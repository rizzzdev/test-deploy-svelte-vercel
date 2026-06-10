import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

function decodeJwtPayload(token: string): Record<string, unknown> {
  const payload = token.split(".")[1];
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
}

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get("token");

  if (!token) {
    redirect(302, "/login");
  }

  try {
    const payload = decodeJwtPayload(token);

    const exp = payload.exp as number;
    if (exp && Date.now() / 1000 > exp) {
      cookies.delete('token', { path: '/' });
      redirect(302, '/login');
    }

    const sessionId = payload.sessionId as string;

    const res = await fetch(
      `https://bank-sampah-api.vercel.app/api/v1/sessions/${sessionId}?admin=true`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!res.ok) {
      cookies.delete("token", { path: "/" });
      redirect(302, "/login");
    }

    const data = await res.json();
    const fullname: string = data.data?.admin?.fullname ?? "Admin";

    return { fullname, sessionId };
  } catch {
    cookies.delete("token", { path: "/" });
    redirect(302, "/login");
  }
};
