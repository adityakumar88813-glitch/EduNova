
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import useOnClickOutside from "../../../hooks/useOnClickOutside";
import Img from "../../common/Img";

import { logout } from "../../../services/operations/authAPI";

import { VscDashboard, VscSignOut } from "react-icons/vsc";
import { AiOutlineCaretDown, AiOutlineHome } from "react-icons/ai";
import { MdOutlineContactPhone } from "react-icons/md";
import { TbMessage2Plus } from "react-icons/tb";
import { PiNotebook } from "react-icons/pi";

export default function MobileProfileDropDown() {
  const { user } = useSelector((state) => state.profile);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  // Close dropdown when clicking outside
  useOnClickOutside(ref, () => setOpen(false));

  if (!user) return null;

  const closeDropdown = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    setOpen(false);
    dispatch(logout(navigate));
  };

  return (
    <div className="relative sm:hidden" ref={ref}>
      {/* Profile Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex items-center gap-x-2 rounded-full
          border border-[#51463E] bg-[#352D27]
          p-1.5 transition-colors hover:border-[#F47721]
        "
        aria-label="Open profile menu"
        aria-expanded={open}
      >
        <Img
          src={user?.image}
          alt={`profile-${user?.firstName || "user"}`}
          className="aspect-square w-[30px] rounded-full object-cover"
        />

        <AiOutlineCaretDown
          className={`mr-1 text-sm text-[#F47721] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute right-0 top-[118%] z-[1000]
            min-w-[190px] overflow-hidden rounded-2xl
            border border-[#51463E] bg-[#29231F]
            shadow-[0_12px_30px_rgba(0,0,0,0.3)]
          "
          role="menu"
        >
          {/* Dashboard */}
          <Link
            to="/dashboard/my-profile"
            onClick={closeDropdown}
            className="
              flex w-full items-center gap-x-3 px-4 py-3
              text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <VscDashboard className="text-lg text-[#F47721]" />
            <span>Dashboard</span>
          </Link>

          {/* Home */}
          <Link
            to="/"
            onClick={closeDropdown}
            className="
              flex w-full items-center gap-x-3 border-t border-[#51463E]
              px-4 py-3 text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <AiOutlineHome className="text-lg text-[#F47721]" />
            <span>Home</span>
          </Link>

          {/* Catalog */}
          <Link
            to="/catalog"
            onClick={closeDropdown}
            className="
              flex w-full items-center gap-x-3 border-t border-[#51463E]
              px-4 py-3 text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <PiNotebook className="text-lg text-[#F47721]" />
            <span>Catalog</span>
          </Link>

          {/* About */}
          <Link
            to="/about"
            onClick={closeDropdown}
            className="
              flex w-full items-center gap-x-3 border-t border-[#51463E]
              px-4 py-3 text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <TbMessage2Plus className="text-lg text-[#F47721]" />
            <span>About Us</span>
          </Link>

          {/* Contact */}
          <Link
            to="/contact"
            onClick={closeDropdown}
            className="
              flex w-full items-center gap-x-3 border-t border-[#51463E]
              px-4 py-3 text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <MdOutlineContactPhone className="text-lg text-[#F47721]" />
            <span>Contact Us</span>
          </Link>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="
              flex w-full items-center gap-x-3 border-t border-[#51463E]
              px-4 py-3 text-left text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27] hover:text-[#FF9A52]
            "
          >
            <VscSignOut className="text-lg text-[#F47721]" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}
