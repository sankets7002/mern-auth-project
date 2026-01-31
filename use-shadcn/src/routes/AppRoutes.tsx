import { BrowserRouter, Routes, Route } from "react-router-dom"
import LoginPage from "../pages/LoginPage"
import RegisterPage from "../pages/RegisterPage"
import DashboardPage from "@/pages/DashboardPage"
import ProtectedLayout from "@/layouts/ProtectedLayout"
import ProtectedRoute from "@/layouts/ProtectedLayout"

const AppRoutes = () => {
  return (
    <BrowserRouter>
<Routes>
  {/* Public routes */}
  <Route path="/" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />

  {/* Protected routes */}
<Route element={<ProtectedLayout />}>
  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    }
  />
</Route>
</Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
