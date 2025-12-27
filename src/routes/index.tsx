import { memo } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "../page/Auth/Login";
import MenuLayout from "../layouts/MenuLayout";
import Dashboard from "../page/Dashboard";

const Routers = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/">
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<MenuLayout />}>
            <Route index element={<Navigate to="/home/dashboard" replace />} />
            <Route path="/home/dashboard" element={<Dashboard />} />
            <Route path="/home/internal/list" element={<Login />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default memo(Routers)