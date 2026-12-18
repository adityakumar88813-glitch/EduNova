
import React from "react";
import Instructor from "../assets/instrcutor.jpg";
import HighlightText from "./core/HomePage/HighlightText";
import CTAButton from "../components/core/HomePage/Button";
import { FaArrowRight } from "react-icons/fa";

const InstructorSection = () => {
  return (
    <div className="mx-auto mt-2 w-11/12 max-w-maxContent">
      <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:gap-16">

        {/* Left Image */}
        <div className="relative w-full lg:-mt-4 lg:w-1/2">
          <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-[#F47721]/50" />

          <img
            src={Instructor}
            alt="Become an Instructor"
            className="
              relative z-10 w-full rounded-2xl
              border border-[#51463E]
              object-cover
              shadow-[0_15px_35px_rgba(41,35,31,0.2)]
            "
          />
        </div>

        {/* Right Content */}
        <div className="flex w-full flex-col gap-6 lg:w-1/2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#C45D1B]">
              Share Your Knowledge
            </p>

            <h2 className="text-4xl font-semibold leading-tight text-[#29231F] sm:text-5xl">
              Become an
              <br />
              <HighlightText text={"Instructor"} />
            </h2>
          </div>

          <p className="text-base leading-8 text-[#756B63] sm:text-lg">
            Instructors from around the world teach millions of students on
            StudyCode. We provide the tools and skills to teach what you love.
          </p>

          <div className="w-fit">
            <CTAButton active={true} linkto={"/signup"}>
              <div className="flex items-center gap-2">
                Start Learning Today
                <FaArrowRight />
              </div>
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorSection;
