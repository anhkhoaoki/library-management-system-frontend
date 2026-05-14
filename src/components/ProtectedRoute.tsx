import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
  allowedRoles: string[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  // --- TẠM THỜI TẮT KIỂM TRA ĐỂ TEST GIAO DIỆN ---
  /*
  const accessToken = localStorage.getItem("accessToken");
  const role = localStorage.getItem("role");

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (!role || !allowedRoles.includes(role)) {
    // Nếu đã đăng nhập nhưng không đúng role, chuyển về trang phù hợp
    if (role === "admin") return <Navigate to="/admin/overview" replace />;
    if (role === "reader") return <Navigate to="/reader/home" replace />;
    return <Navigate to="/librarian/home" replace />;
  }
  */

  // Luôn luôn cho phép đi qua
  return <Outlet />;
}