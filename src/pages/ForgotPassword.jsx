
import { useState } from "react"
import { BiArrowBack } from "react-icons/bi"
import { FiLock } from "react-icons/fi"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import { getPasswordResetToken } from "../services/operations/authAPI"

function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [emailSent, setEmailSent] = useState(false)
  const dispatch = useDispatch()
  const { loading } = useSelector((state) => state.auth)

  const handleOnSubmit = (e) => {
    e.preventDefault()
    dispatch(getPasswordResetToken(email, setEmailSent))
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-[#FFF7F0] px-4 py-8 sm:px-6">
      {loading ? (
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
          <p className="text-sm font-medium text-[#756B63]">
            Loading...
          </p>
        </div>
      ) : (
        <div className="w-full max-w-[480px]">
          <div className="overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_20px_60px_rgba(41,35,31,0.18)]">
            <div className="h-1.5 w-full bg-[#F47721]" />

            <div className="p-6 sm:p-8 lg:p-10">
              {/* Header */}
              <div className="mb-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F]">
                  <FiLock className="text-2xl text-[#F47721]" />
                </div>

                <h1 className="text-2xl font-semibold leading-tight text-[#FFF7F0] sm:text-3xl">
                  {!emailSent ? "Reset your password" : "Check your email"}
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#B9A99C] sm:text-base">
                  {!emailSent
                    ? "Have no fear. We'll email you instructions to reset your password. If you don't have access to your email, we can try account recovery."
                    : `We have sent the reset email to ${email}`}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleOnSubmit}>
                {!emailSent && (
                  <label className="block w-full">
                    <p className="mb-2 text-sm font-medium text-[#E8DCD2]">
                      Email Address{" "}
                      <sup className="text-[#F47721]">*</sup>
                    </p>

                    <input
                      required
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm text-[#FFF7F0] outline-none transition-colors duration-200 placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 sm:text-base"
                    />
                  </label>
                )}

                <button
                  type="submit"
                  className="mt-6 w-full rounded-2xl bg-[#F47721] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:bg-[#C45D1B] sm:text-base"
                >
                  {!emailSent ? "Submit" : "Resend Email"}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 border-t border-[#51463E] pt-5">
                <Link
                  to="/login"
                  className="group inline-flex items-center gap-x-2 text-sm font-medium text-[#B9A99C] transition-colors duration-200 hover:text-[#FF9A52] sm:text-base"
                >
                  <BiArrowBack className="transition-transform duration-200 group-hover:-translate-x-1" />
                  Back To Login
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-[#756B63] sm:text-sm">
            We'll help you get back into your account securely.
          </p>
        </div>
      )}
    </div>
  )
}

export default ForgotPassword
