
import { useSelector } from "react-redux";

import frameImg from "../../../assets/frame.png";
import LoginForm from "./LoginForm.jsx";
import SignupForm from "./SignupForm.jsx";

function Template({
  title,
  description1,
  description2,
  image,
  formType,
}) {
  const { loading } = useSelector((state) => state.auth);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#FFF7F0] px-4 py-8 sm:px-6 lg:px-8">
      {loading ? (
        <div className="grid min-h-[calc(100vh-5rem)] place-items-center">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
          <div className="flex w-full flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-16">

            {/* LEFT: FORM */}
            <div className="w-full max-w-[450px]">
              <div className="mb-6">
                <h1 className="text-3xl font-bold leading-tight text-[#29231F] sm:text-4xl">
                  {title}
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#756B63] sm:text-base">
                  <span className="text-[#51463E]">
                    {description1}
                  </span>{" "}
                  <span className="font-edu-sa font-bold italic text-[#C45D1B]">
                    {description2}
                  </span>
                </p>
              </div>

              {/* Form Card */}
              <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-[0_15px_40px_rgba(41,35,31,0.15)] sm:p-6">
                {formType === "signup" ? (
                  <SignupForm />
                ) : (
                  <LoginForm />
                )}
              </div>
            </div>

            {/* RIGHT: IMAGE */}
            <div className="relative hidden w-full max-w-[500px] lg:block">
              <div className="relative mx-auto aspect-square w-full max-w-[470px]">

                {/* Background Frame */}
                <img
                  src={frameImg}
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                  loading="lazy"
                />

                {/* Main Image */}
                <img
                  src={image}
                  alt="Students learning"
                  className="
                    absolute inset-[5%] h-[90%] w-[90%]
                    rounded-2xl border border-[#51463E]
                    object-cover
                    shadow-[0_15px_35px_rgba(41,35,31,0.25)]
                  "
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Template;
