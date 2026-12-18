
import { useRef, useState } from "react";
import { AiOutlineCaretDown } from "react-icons/ai";
import { VscDashboard, VscSignOut } from "react-icons/vsc";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import useOnClickOutside from "../../../hooks/useOnClickOutside";
import { logout } from "../../../services/operations/authAPI";

export default function ProfileDropdown() {
  const { user } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useOnClickOutside(ref, () => setOpen(false));

  if (!user) return null;

  return (
    <div className="relative hidden sm:block" ref={ref}>
      {/* Profile Button */}
      <button
        type="button"
        className="
          flex items-center gap-x-2 rounded-full
          border border-[#51463E] bg-[#352D27] p-1.5
          transition-colors hover:border-[#F47721]
        "
        onClick={() => setOpen(true)}
        aria-label="Open profile menu"
        aria-expanded={open}
      >
        <img
          src={user?.image}
          alt={`profile-${user?.firstName}`}
          className="aspect-square w-[30px] rounded-full object-cover"
        />

        <AiOutlineCaretDown
          className="mr-1 text-sm text-[#F47721]"
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="
            absolute right-0 top-[118%] z-[1000]
            min-w-[180px] overflow-hidden rounded-2xl
            border border-[#51463E] bg-[#29231F]
            shadow-[0_12px_30px_rgba(0,0,0,0.3)]
          "
        >
          {/* Dashboard */}
          <Link
            to="/dashboard/my-profile"
            onClick={() => setOpen(false)}
            className="
              flex w-full items-center gap-x-3 px-4 py-3
              text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27]
              hover:text-[#FF9A52]
            "
          >
            <VscDashboard className="text-lg text-[#F47721]" />
            Dashboard
          </Link>

          {/* Logout */}
          <div
            onClick={() => {
              dispatch(logout(navigate));
              setOpen(false);
            }}
            className="
              flex w-full cursor-pointer items-center gap-x-3
              border-t border-[#51463E] px-4 py-3
              text-sm font-medium text-[#F7EFE8]
              transition-colors hover:bg-[#352D27]
              hover:text-[#FF9A52]
            "
          >
            <VscSignOut className="text-lg text-[#F47721]" />
            Logout
          </div>
        </div>
      )}
    </div>
  );
}
