
import React from "react";
import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";

import ContactUsForm from "./ContactUsForm";

const ContactForm = () => {
  return (
    <div
      className="
        w-full overflow-hidden rounded-2xl
        border border-[#51463E]
        bg-[#352D27]
        shadow-[0_12px_40px_rgba(41,35,31,0.22)]
      "
    >
      {/* Header */}
      <div className="border-b border-[#51463E] px-5 py-7 sm:px-8 sm:py-9 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex gap-4">
            {/* Icon */}
            <div
              className="
                hidden h-12 w-12 shrink-0 items-center
                justify-center rounded-xl
                border border-[#F47721]/30
                bg-[#F47721]/15 text-[#F47721]
                sm:flex
              "
            >
              <FiMessageCircle size={23} />
            </div>

            {/* Heading */}
            <div>
              <h1
                className="
                  text-2xl font-semibold leading-tight
                  text-[#FFF7F0] sm:text-3xl lg:text-4xl
                "
              >
                Got an Idea?
                <br className="hidden sm:block" />{" "}
                We&apos;ve got the skills.
                <br className="hidden sm:block" />{" "}
                Let&apos;s team up.
              </h1>

              <p className="mt-3 max-w-[650px] text-sm leading-6 text-[#C9BDB2] sm:text-base">
                Tell us more about yourself and what you&apos;ve got in mind.
                We&apos;d love to hear about your idea and see how we can help.
              </p>
            </div>
          </div>

          {/* Decorative Arrow */}
          <div
            className="
              hidden rounded-full border border-[#51463E]
              bg-[#29231F] p-3 text-[#F47721]
              transition-all duration-300
              hover:border-[#F47721] hover:bg-[#F47721]
              hover:text-white lg:flex
            "
          >
            <FiArrowUpRight size={22} />
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-[#302923] px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10">
        <ContactUsForm />
      </div>
    </div>
  );
};

export default ContactForm;
