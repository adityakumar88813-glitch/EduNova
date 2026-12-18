
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
} from "react-icons/ai";
import {
  FiLock,
  FiShield,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { changePassword } from "../../../../services/operations/SettingsAPI";

export default function UpdatePassword() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const newPassword = watch("newPassword");

  const submitPasswordForm = async (data) => {
    try {
      console.log("PASSWORD DATA:", data);

      await changePassword(token, data);
    } catch (error) {
      console.log("PASSWORD UPDATE ERROR:", error);
    }
  };

  const inputClasses = (hasError) =>
    `w-full rounded-2xl border bg-[#29231F] py-3 pl-11 pr-12 text-sm text-[#FFF7F0] outline-none transition-colors duration-200 placeholder:text-[#8F8176] ${
      hasError
        ? "border-red-500 focus:border-red-500"
        : "border-[#51463E] focus:border-[#F47721]"
    }`;

  const labelClasses = "text-sm font-medium text-[#E8DCD2]";

  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#B9A99C]";

  const eyeButtonClasses =
    "absolute right-3 top-1/2 -translate-y-1/2 text-[#B9A99C] transition-colors duration-200 hover:text-[#FF9A52]";

  const errorClasses = "text-xs text-red-400";

  return (
    <div className="mx-auto w-full max-w-[900px] pb-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] text-[#C45D1B]">
            <FiLock size={21} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
              Update Password
            </h1>

            <p className="mt-1 text-sm text-[#756B63]">
              Change your password to keep your account secure
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(submitPasswordForm)}>
        {/* Password Card */}
        <div className="w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-lg">
          <div className="h-1.5 w-full bg-[#F47721]" />

          {/* Card Header */}
          <div className="border-b border-[#51463E] px-5 py-5 sm:px-6 md:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                <FiShield className="text-[#FF9A52]" size={21} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#FFF7F0]">
                  Password
                </h2>

                <p className="mt-1 text-xs text-[#B9A99C]">
                  Enter your current password and choose a new one
                </p>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 md:p-8">
            {/* Current + New Password */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Current Password */}
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor="oldPassword" className={labelClasses}>
                  Current Password
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiLock className={iconClasses} size={18} />

                  <input
                    id="oldPassword"
                    type={showOldPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    className={inputClasses(!!errors.oldPassword)}
                    {...register("oldPassword", {
                      required: "Current password is required",
                    })}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowOldPassword((prev) => !prev)
                    }
                    className={eyeButtonClasses}
                  >
                    {showOldPassword ? (
                      <AiOutlineEyeInvisible size={22} />
                    ) : (
                      <AiOutlineEye size={22} />
                    )}
                  </button>
                </div>

                {errors.oldPassword && (
                  <p className={errorClasses}>
                    {errors.oldPassword.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor="newPassword" className={labelClasses}>
                  New Password
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiLock className={iconClasses} size={18} />

                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    className={inputClasses(!!errors.newPassword)}
                    {...register("newPassword", {
                      required: "New password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                    })}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword((prev) => !prev)
                    }
                    className={eyeButtonClasses}
                  >
                    {showNewPassword ? (
                      <AiOutlineEyeInvisible size={22} />
                    ) : (
                      <AiOutlineEye size={22} />
                    )}
                  </button>
                </div>

                {errors.newPassword && (
                  <p className={errorClasses}>
                    {errors.newPassword.message}
                  </p>
                )}
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mt-6 flex flex-col gap-2">
              <label
                htmlFor="confirmNewPassword"
                className={labelClasses}
              >
                Confirm New Password
                <span className="ml-1 text-[#FF9A52]">*</span>
              </label>

              <div className="relative">
                <FiLock className={iconClasses} size={18} />

                <input
                  id="confirmNewPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  className={inputClasses(!!errors.confirmNewPassword)}
                  {...register("confirmNewPassword", {
                    required: "Please confirm your new password",
                    validate: (value) =>
                      value === newPassword ||
                      "New password and confirm password do not match",
                  })}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  className={eyeButtonClasses}
                >
                  {showConfirmPassword ? (
                    <AiOutlineEyeInvisible size={22} />
                  ) : (
                    <AiOutlineEye size={22} />
                  )}
                </button>
              </div>

              {errors.confirmNewPassword && (
                <p className={errorClasses}>
                  {errors.confirmNewPassword.message}
                </p>
              )}
            </div>

            {/* Password Requirements */}
            <div className="mt-7 rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">
              <p className="mb-4 text-sm font-semibold text-[#FFF7F0]">
                Password requirements
              </p>

              <div className="grid gap-3 text-xs text-[#B9A99C] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <FiCheck className="shrink-0 text-[#FF9A52]" size={16} />
                  At least 8 characters
                </div>

                <div className="flex items-center gap-2">
                  <FiCheck className="shrink-0 text-[#FF9A52]" size={16} />
                  Use a strong password
                </div>

                <div className="flex items-center gap-2">
                  <FiCheck className="shrink-0 text-[#FF9A52]" size={16} />
                  Avoid common passwords
                </div>

                <div className="flex items-center gap-2">
                  <FiCheck className="shrink-0 text-[#FF9A52]" size={16} />
                  Don't share your password
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/my-profile")}
            className="flex items-center justify-center gap-2 rounded-2xl border border-[#E8D8CB] bg-white px-6 py-3 text-sm font-semibold text-[#756B63] transition-colors duration-200 hover:bg-[#F9EBDD]"
          >
            <FiX size={18} />
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:scale-[0.98]"
          >
            <FiLock size={18} />
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
