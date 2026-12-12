import React from "react";
import { Link } from "react-router-dom";

const Button = ({ children, active, linkto }) => {
  return (
    <Link to={linkto} className="group inline-block">
      <div
        className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-center text-[13px] font-bold transition-all duration-300
        ${
          active
            ? "border-[#292524] bg-[#f97316] text-white shadow-[0_4px_0_#292524] hover:-translate-y-1 hover:bg-[#ea580c] hover:shadow-[0_6px_0_#292524]"
            : "border-gray-300 bg-white text-[#292524] shadow-sm hover:-translate-y-1 hover:border-[#f97316] hover:bg-[#fff4eb] hover:text-[#e87532]"
        }`}
      >
        {children}
      </div>
    </Link>
  );
};

export default Button;