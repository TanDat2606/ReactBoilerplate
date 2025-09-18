import { http, HttpResponse } from "msw";

type User = { id: string; email: string; name: string };
type LoginBody = { email: string; password: string };

const demoUser: User = { id: "u1", email: "dat@gmail", name: "Dat" };
const DEMO_EMAIL = "dat@gmail.com";
const DEMO_PASSWORD = "123456";
const DEMO_TOKEN = "demo-token-abc"; // token giả

export const authHandlers = [
    // LOGIN
    http.post("/api/login", async ({ request }) => {
        const body = (await request.json()) as LoginBody;
        // rule đơn giản
        if (body.email === DEMO_EMAIL && body.password === DEMO_PASSWORD) {
            return HttpResponse.json({ token: DEMO_TOKEN, user: demoUser });
        }
        return HttpResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }),

    // LOGOUT
    http.post("/api/logout", () => {
        return HttpResponse.json({ ok: true });
    }),

    // ME (lấy thông tin user từ token)
    http.get("/api/me", ({ request }) => {
        const auth = request.headers.get("authorization"); // "Bearer <token>"
        if (auth === `Bearer ${DEMO_TOKEN}`) {
            return HttpResponse.json({ user: demoUser });
        }
        return HttpResponse.json({ message: "Unauthorized" }, { status: 401 });
    }),

    http.post("/api/logout", () => HttpResponse.json({ ok: true })),
];
