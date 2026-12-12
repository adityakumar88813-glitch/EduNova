
import React from "react";
import CTAButton from "./Button";
import { FaArrowRight, FaCode } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const CodeBlocks = ({
  position,
  heading,
  subheading,
  ctabtn1,
  ctabtn2,
  codeblock,
}) => {
  const code = String(codeblock || "// Start building with EduNova");

  const lineCount = Math.max(14, code.split("\n").length);

  return (
    <section
      className={`relative flex w-full flex-col items-center justify-between gap-14 py-16 lg:flex-row lg:gap-16 ${
        position || ""
      }`}
    >
      {/* LEFT CONTENT */}

      <motion.div
        initial={{ opacity: 0, x: -25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex w-full flex-col gap-6 lg:w-[48%]"
      >
        {/* Label */}

        <div className="flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
          <FaCode />
          <span>Learn by Building</span>
        </div>

        {/* Heading */}

        <div className="text-3xl font-bold leading-tight tracking-tight text-[#202020] sm:text-4xl lg:text-5xl [&_span]:bg-gradient-to-r [&_span]:from-[#f97316] [&_span]:to-[#c65d22] [&_span]:bg-clip-text [&_span]:text-transparent">
          {heading}
        </div>

        {/* Description */}

        <p className="max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
          {subheading}
        </p>

        {/* CTA Buttons */}

        <div className="mt-2 flex flex-wrap items-center gap-4">
          <CTAButton
            active={ctabtn1.active}
            linkto={ctabtn1.linkto}
          >
            <span className="flex items-center gap-2">
              {ctabtn1.btnText}
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </CTAButton>

          <CTAButton
            active={ctabtn2.active}
            linkto={ctabtn2.linkto}
          >
            {ctabtn2.btnText}
          </CTAButton>
        </div>

        {/* Features */}

        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Hands-on learning
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gray-800" />
            Real-world skills
          </div>

        </div>
      </motion.div>

      {/* RIGHT CONTENT: CODE EDITOR */}

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        whileHover={{ y: -4 }}
        className="relative flex w-full items-center justify-center lg:w-[48%]"
      >

        {/* Decorative border */}

        <div className="absolute -right-2 -top-2 h-full w-full max-w-[540px] rounded-2xl border border-orange-300/50" />

        {/* Main editor */}

        <div className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#30363D] bg-[#0D1117] shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-orange-400/50">

          {/* Editor header */}

          <div className="flex items-center justify-between border-b border-[#30363D] bg-[#161B22] px-4 py-4 sm:px-5">

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <FaCode className="text-orange-400" />
              <span>edunova.js</span>
            </div>

            <span className="text-xs text-gray-400">
              JavaScript
            </span>

          </div>

          {/* Editor content */}

          <div className="flex min-h-[320px] overflow-hidden py-6 sm:min-h-[360px]">

            {/* Line numbers */}

            <div className="select-none border-r border-[#30363D] px-3 text-right font-mono text-xs leading-7 text-[#8B949E] sm:px-5 sm:text-sm">
              {Array.from({ length: lineCount }, (_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>

            {/* Code area */}

            <div className="min-w-0 flex-1 overflow-hidden px-3 font-mono text-xs leading-7 sm:px-5 sm:text-sm">

              {/* First line */}

              <div className="mb-4 whitespace-nowrap border-b border-[#30363D] pb-4">

                <span className="text-[#FF7B72]">const </span>

                <span className="text-[#79C0FF]">future </span>

                <span className="text-[#E6EDF3]">= </span>

                <span className="text-[#A5D6FF]">
                  "Your next big idea"
                </span>

                <span className="text-[#E6EDF3]">;</span>

              </div>

              {/* Animated code */}

              <div className="whitespace-pre-wrap break-words text-left">

                <TypeAnimation
                  sequence={[code, 2500]}
                  speed={65}
                  repeat={Infinity}
                  cursor
                  omitDeletionAnimation
                  style={{
                    display: "block",
                    color: "#E6EDF3",
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    lineHeight: "1.9",
                    fontWeight: 500,
                    textShadow: "0 0 1px rgba(255,255,255,0.15)",
                  }}
                />

              </div>

            </div>

          </div>

          {/* Editor footer */}

          <div className="flex items-center justify-between border-t border-[#30363D] bg-[#161B22] px-4 py-3 sm:px-5">

            <div className="flex items-center gap-2 text-xs text-gray-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Ready to code
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span>UTF-8</span>
              <span>EduNova IDE</span>
            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default CodeBlocks;
