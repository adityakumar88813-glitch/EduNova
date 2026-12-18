
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { login } from "../../../services/operations/authAPI";

function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const { email, password } = formData;

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    dispatch(login(email, password, navigate));
  };

  return (
    <form
      onSubmit={handleOnSubmit}
      className="mt-6 flex w-full flex-col gap-y-5"
    >
      {/* Email */}
      <label className="w-full">
        <p className="mb-2 text-sm font-medium text-[#E8DCD2]">
          Email Address <sup className="text-[#F47721]">*</sup>
        </p>

        <input
          required
          type="text"
          name="email"
          value={email}
          onChange={handleOnChange}
          placeholder="Enter email address"
          style={{
            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.08)",
          }}
          className="
            w-full rounded-xl border border-[#51463E]
            bg-[#29231F] p-3 text-[#FFF7F0]
            placeholder:text-[#8F8176]
            outline-none transition-all duration-200
            focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20
          "
        />
      </label>

      {/* Password */}
      <label className="relative block">
        <p className="mb-2 text-sm font-medium text-[#E8DCD2]">
          Password <sup className="text-[#F47721]">*</sup>
        </p>

        <input
          required
          type={showPassword ? "text" : "password"}
          name="password"
          value={password}
          onChange={handleOnChange}
          placeholder="Enter Password"
          style={{
            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.08)",
          }}
          className="
            w-full rounded-xl border border-[#51463E]
            bg-[#29231F] p-3 pr-12 text-[#FFF7F0]
            placeholder:text-[#8F8176]
            outline-none transition-all duration-200
            focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20
          "
        />

        <span
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-[42px] z-[10] cursor-pointer text-[#B9A99C] transition-colors hover:text-[#F47721]"
        >
          {showPassword ? (
            <AiOutlineEyeInvisible fontSize={22} />
          ) : (
            <AiOutlineEye fontSize={22} />
          )}
        </span>

        <Link to="/forgot-password">
          <p className="ml-auto mt-2 max-w-max text-xs font-medium text-[#FF9A52] transition-colors hover:text-[#F47721]">
            Forgot Password?
          </p>
        </Link>
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="
          mt-4 rounded-xl bg-[#F47721] px-3 py-3
          font-semibold text-white
          shadow-md shadow-[#F47721]/10
          transition-all duration-200
          hover:bg-[#E56513] hover:shadow-lg
          active:scale-[0.98]
        "
      >
        Sign In
      </button>
    </form>
  );
}

export default LoginForm;
