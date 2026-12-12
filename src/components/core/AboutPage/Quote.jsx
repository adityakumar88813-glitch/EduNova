import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import HighlightText from "../HomePage/HighlightText";

const Quote = () => {
  return (
    <div className="relative mx-auto max-w-4xl px-2 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[90px]" />

      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-richblack-200">
        The EduNova philosophy
      </span>

      <div className="mt-8 text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
        Learning is more than collecting knowledge.
        <br className="hidden sm:block" /> It is about{" "}
        <HighlightText text="creating possibilities." />
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-richblack-300 sm:text-base sm:leading-8">
        We bring technology, knowledge, and a passion for learning together to
        help learners explore new ideas, strengthen their skills, and move
        forward with confidence.
      </p>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-cyan-300">
        <span className="h-px w-8 bg-cyan-300/50" />
        Learn with purpose
        <FiArrowUpRight size={16} />
        <span className="h-px w-8 bg-cyan-300/50" />
      </div>
    </div>
  );
};

export default Quote;
