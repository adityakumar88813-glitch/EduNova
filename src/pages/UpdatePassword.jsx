
import { useState } from "react"
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { BiArrowBack } from "react-icons/bi"
import { useDispatch, useSelector } from "react-redux"
import { Link, useLocation, useNavigate } from "react-router-dom"

import { resetPassword } from "../services/operations/authAPI"

function UpdatePassword() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  const { loading } = useSelector((state) => state.auth)

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { password, confirmPassword } = formData

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }))
  }

  const handleOnSubmit = (e) => {
    e.preventDefault()
    const token = location.pathname.split("/").at(-1)
    dispatch(resetPassword(password, confirmPassword, token, navigate))
  }

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center bg-[#FFF7F0] px-4 py-8">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
          <p className="text-sm font-medium text-[#756B63]">
            Updating password...
          </p>
        </div>
      ) : (
        <div className="w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_20px_60px_rgba(41,35,31,0.18)]">
          <div className="h-1.5 w-full bg-[#F47721]" />

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-7">
              <h1 className="text-2xl font-semibold leading-tight text-[#FFF7F0] sm:text-3xl">
                Choose new password
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#B9A99C] sm:text-base">
                Almost done. Enter your new password and you're all set.
              </p>
            </div>

            <form onSubmit={handleOnSubmit}>
              {/* New Password */}
              <label className="relative block">
                <p className="mb-2 text-sm font-medium text-[#E8DCD2]">
                  New Password <sup className="text-[#F47721]">*</sup>
                </p>

                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={handleOnChange}
                  placeholder="Enter Password"
                  className="w-full rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-3 pr-12 text-sm text-[#FFF7F0] outline-none transition-colors placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 sm:text-base"
                />

                <span
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-[39px] z-10 cursor-pointer text-[#B9A99C] transition-colors hover:text-[#FF9A52]"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible fontSize={22} />
                  ) : (
                    <AiOutlineEye fontSize={22} />
                  )}
                </span>
              </label>

              {/* Confirm Password */}
              <label className="relative mt-5 block">
                <p className="mb-2 text-sm font-medium text-[#E8DCD2]">
                  Confirm New Password{" "}
                  <sup className="text-[#F47721]">*</sup>
                </p>

                <input
                  required
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={handleOnChange}
                  placeholder="Confirm Password"
                  className="w-full rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-3 pr-12 text-sm text-[#FFF7F0] outline-none transition-colors placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 sm:text-base"
                />

                <span
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-4 top-[39px] z-10 cursor-pointer text-[#B9A99C] transition-colors hover:text-[#FF9A52]"
                >
                  {showConfirmPassword ? (
                    <AiOutlineEyeInvisible fontSize={22} />
                  ) : (
                    <AiOutlineEye fontSize={22} />
                  )}
                </span>
              </label>

              <button
                type="submit"
                className="mt-7 w-full rounded-2xl bg-[#F47721] px-4 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:bg-[#C45D1B]"
              >
                Reset Password
              </button>
            </form>

            <div className="mt-6 border-t border-[#51463E] pt-5">
              <Link
                to="/login"
                className="inline-flex items-center gap-x-2 text-sm font-medium text-[#B9A99C] transition-colors hover:text-[#FF9A52] sm:text-base"
              >
                <BiArrowBack />
                Back To Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UpdatePassword
