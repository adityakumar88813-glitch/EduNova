
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const Quote = () => {
  return (
    <div className="relative mx-auto max-w-4xl px-2 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E87524]">
        The EduNova Philosophy
      </p>

      <h2 className="mt-7 text-3xl font-extrabold leading-snug tracking-tight text-[#29231F] sm:text-4xl lg:text-5xl lg:leading-tight">
        Learning is more than collecting knowledge.
        <br className="hidden sm:block" /> It is about{" "}
        <span className="text-[#E87524]">
          creating possibilities.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#756B63] sm:text-base sm:leading-8">
        We bring technology, knowledge, and a passion for learning together to
        help learners explore new ideas, strengthen their skills, and move
        forward with confidence.
      </p>

      <div className="mt-8 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#C45D1B]">
        <span className="h-px w-8 bg-[#E87524]/50" />
        Learn with purpose
        <FiArrowUpRight size={16} />
        <span className="h-px w-8 bg-[#E87524]/50" />
      </div>
    </div>
  );
};

export default Quote;
