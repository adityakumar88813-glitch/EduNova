
import React from "react";
import ContactUsForm from "../../ContactPage/ContactUsForm";
import { FiMessageCircle } from "react-icons/fi";

const ContactFormSection = () => {
  return (
    <section className="mx-auto w-full max-w-[900px] px-1 sm:px-4">
      {/* HEADER */}
      <div className="mx-auto max-w-[700px] text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#E87524]">
          <FiMessageCircle size={23} />
        </div>

        <h1 className="text-3xl font-extrabold leading-tight text-[#29231F] sm:text-4xl lg:text-5xl">
          Get in <span className="text-[#E87524]">Touch</span>
        </h1>

        <p className="mx-auto mt-4 max-w-[600px] text-sm leading-7 text-[#756B63] sm:text-base">
          We'd love to hear from you. Whether you have a question, feedback,
          or simply want to say hello, feel free to reach out to us.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="mt-8 rounded-2xl border border-[#EEDFD2] bg-[#FFF7F0] p-4 shadow-sm sm:mt-10 sm:p-6 md:p-8 lg:p-10">
        <div className="mb-6 border-b border-[#EEDFD2] pb-5">
          <h2 className="text-lg font-bold text-[#29231F] sm:text-xl">
            Send us a message
          </h2>

          <p className="mt-1 text-xs text-[#756B63] sm:text-sm">
            Fill out the form below and we'll get back to you as soon as
            possible.
          </p>
        </div>

        {/* Existing Form - Logic Unchanged */}
        <div className="w-full">
          <ContactUsForm />
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
