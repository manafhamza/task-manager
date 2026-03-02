import { Routes, BrowserRouter,  Route, Navigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import ResetPassword from "./components/ResetPassword";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard/Dashboard";
import AuthLayout from "./components/AuthLayout";
import Settings from "./components/Settings/Settings"
import Users from "./components/Users/Users";
import Reports from "./components/Reports/Reports";


function App() {
  const isLoggedIn = !!localStorage.getItem("token");


  return (
  <BrowserRouter>
    <Routes>

      {/* default redirect */}
      <Route
        path="/"
        element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />}
      />

      {/* AUTH SHELL */}
      <Route element={ isLoggedIn ? <Navigate to="/dashboard" />: <AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* protected area */}
      <Route
        path="/dashboard"
        element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
      />

      <Route 
        path="/settings" 
        element={isLoggedIn ? <Settings /> : <Navigate to="/login" replace /> } 
      />

      <Route 
        path="/reports" 
        element={isLoggedIn ? <Reports /> : <Navigate to="/login" replace /> } 
      />

      <Route 
        path="/users" 
        element={isLoggedIn ? <Users /> : <Navigate to="/login" replace /> } 
      />
      <Route path="*" element={<p className="p-8">404 Not Found</p>} />
    </Routes>
  </BrowserRouter>
);
}

export default App
