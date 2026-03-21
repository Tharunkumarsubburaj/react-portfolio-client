// layouts/AdminLayout.jsx
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

export default function AdminLayout() {
  return (
    <div className=" bg-darkGray ">
      {/* Sidebar */}
      <SideBar />

      {/* Page Content */}
      <div className=" pt-[5%] ">
        <Outlet />
      </div>
    </div>
  );
}
