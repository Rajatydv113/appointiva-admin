import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from "../contexts/AdminContext";
import { useNavigate, NavLink } from "react-router-dom";
import { DoctorContext } from "../contexts/DoctorContext";

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);

  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
    aToken && setAToken("");
    aToken && localStorage.removeItem("aToken");
    dToken && setDToken("");
    dToken && localStorage.removeItem("dToken");
  };

  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-3 text-xs">
        <img
          className="w-36 sm:w-40 cursor-pointer"
          src={assets.admin_logo}
          alt=""
        />
        <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">
          {aToken ? "Admin" : "Doctor"}
        </p>

        <NavLink to="https://appointiva-frontend.vercel.app/">
          <li className="py-1 border border-primary rounded-full px-5 list-none">
            User Panel
          </li>
          <hr className="border-none outline-nne h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
      </div>

      <button
        onClick={logout}
        className="bg-primary text-white text-sm px-10 py-2 rounded-full cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
