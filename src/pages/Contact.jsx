
import React from "react"
import Footer from "../components/common/Footer"
import ContactDetails from "../components/ContactPage/ContactDetails"
import ContactForm from "../components/ContactPage/ContactForm"
import ReviewSlider from "../components/common/ReviewSlider"
import { MdOutlineRateReview } from "react-icons/md"

const Contact = () => {
  return (
    <div className="min-w-0 bg-[#FFF7F0]">
      {/* CONTACT SECTION */}
      <section className="mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-8 py-12 sm:py-16 lg:flex-row lg:gap-10 lg:py-20">
        {/* Contact Details */}
        <div className="w-full min-w-0 lg:w-[40%]">
          <ContactDetails />
        </div>

        {/* Contact Form */}
        <div className="w-full min-w-0 lg:w-[60%]">
          <ContactForm />
        </div>
      </section>

      {/* REVIEWS FROM OTHER LEARNERS */}
      <section className="mx-auto my-8 flex w-11/12 max-w-maxContent flex-col items-center gap-8 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] py-10 sm:my-12 sm:py-12">
        <div className="flex flex-col items-center gap-3 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47721]/15">
            <MdOutlineRateReview className="text-3xl text-[#FF9A52]" />
          </div>

          <h1 className="text-2xl font-semibold text-[#FFF7F0] sm:text-3xl lg:text-4xl">
            Reviews from other learners
          </h1>

          <p className="max-w-2xl text-sm text-[#B9A99C] sm:text-base">
            See what other students think about their learning experience.
          </p>
        </div>

        <div className="w-full min-w-0">
          <ReviewSlider />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact
