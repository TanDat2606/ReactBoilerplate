import { Navigate, useLocation } from "react-router-dom";
import type { PropsWithChildren } from "react";
import { auth } from "@/utils/auth";

export default function ProtectedRoute({ children }: PropsWithChildren) {
    const location = useLocation();
    if (!auth.isLoggedIn()) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }
    return <>{children}</>;
}
