import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SideBar() {
  // const tittle = ["Dashboard", "Projects", "Skills", "Contact"];
  const navigate =useNavigate();
  const links = [
    {
      title: "Dashboard",
      href: "/admin/dashboard",
    },
    {
      title: "Projects",
      href: "/admin/projects",
    },
    {
      title: "Skills",
      href: "/admin/skills",
    },
    {
      title: "Contact",
      href: "/admin/contact",
    },
  ]

  return (
    <nav className=" fixed bg-lightGray/1 rounded-2xl mt-[1.5%] mx-[6%] w-full max-w-7xl flex justify-between backdrop-blur-xs items-center space-x-6 px-[1.5%] py-[0.5%] ">
      <h1>logo</h1>
      <ul className=" flex space-x-6 bg-lightGray/10 p-[1%] rounded-2xl border border-lightGray/50 shadow-md ">
        {links.map((item) => (
          <li
            key={item.title}
            className=" hover:text-brownOrange cursor-pointer transition-all duration-500 ease-in-out "
            onClick={() => navigate(item.href)}
          >
            {item.title}
          </li>
        ))}
      </ul>
      <div className=" flex space-x-2 ">
        <div className="p-[1%] rounded-full bg-lightGray/10 border border-lightGray/50 cursor-pointer hover:border-brownOrange/80 transition-all duration-500 ease-in-out ">
          <User className=" size-8 p-[15%] " />
        </div>
        <div className="p-[1%] rounded-full bg-lightGray/10 border border-lightGray/50 cursor-pointer hover:border-brownOrange/80 transition-all duration-500 ease-in-out ">
          <LogOut className=" size-8 p-[15%] " />
        </div>
      </div>
    </nav>
  );
}
