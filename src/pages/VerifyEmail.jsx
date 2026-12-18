
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { RxCountdownTimer } from "react-icons/rx";
import { FiMail } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

import { sendotp, signUp } from "../services/operations/authAPI";

function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const { signupData, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Only allow access of this route when user has filled the signup form
    if (!signupData) {
      navigate("/signup");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVerifyAndSignup = (e) => {
    e.preventDefault();
    const {
      accountType,
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    } = signupData;

    dispatch(
      signUp(
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
        navigate
      )
    );
  };

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center bg-[#FFF7F0] px-4 py-8">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
          <p className="text-sm font-medium text-[#756B63]">
            Verifying your email...
          </p>
        </div>
      ) : (
        <div className="w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_20px_60px_rgba(41,35,31,0.18)]">
          <div className="h-1.5 w-full bg-[#F47721]" />

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Header */}
            <div className="mb-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F]">
                <FiMail className="text-2xl text-[#F47721]" />
              </div>

              <h1 className="text-2xl font-semibold leading-tight text-[#FFF7F0] sm:text-3xl">
                Verify Email
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#B9A99C] sm:text-base">
                A verification code has been sent to you. Enter the code below.
              </p>
            </div>

            {/* OTP Form */}
            <form onSubmit={handleVerifyAndSignup}>
              <div className="w-full">
                <OtpInput
                  value={otp}
                  onChange={setOtp}
                  numInputs={6}
                  renderInput={(props) => (
                    <input
                      {...props}
                      placeholder="-"
                      style={{
                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.08)",
                      }}
                      className="!h-12 !w-10 rounded-2xl border border-[#51463E] bg-[#29231F] text-center text-base font-semibold text-[#FFF7F0] outline-none transition-colors placeholder:text-[#756B63] focus:!border-[#F47721] focus:!outline-none focus:ring-2 focus:ring-[#F47721]/20 sm:!h-14 sm:!w-14 sm:text-lg"
                    />
                  )}
                  containerStyle={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "0 6px",
                    width: "100%",
                  }}
                />
              </div>

              <button
                type="submit"
                className="mt-7 w-full rounded-2xl bg-[#F47721] px-4 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:bg-[#C45D1B]"
              >
                Verify Email
              </button>
            </form>

            {/* Navigation */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#51463E] pt-5 sm:flex-row sm:items-center">
              <Link
                to="/signup"
                className="inline-flex items-center gap-x-2 text-sm font-medium text-[#B9A99C] transition-colors hover:text-[#FF9A52] sm:text-base"
              >
                <BiArrowBack />
                Back To Signup
              </Link>

              <button
                className="inline-flex items-center gap-x-2 text-sm font-medium text-[#FF9A52] transition-colors hover:text-[#F47721] sm:text-base"
                onClick={() => dispatch(sendotp(signupData.email))}
              >
                <RxCountdownTimer />
                Resend it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerifyEmail;
