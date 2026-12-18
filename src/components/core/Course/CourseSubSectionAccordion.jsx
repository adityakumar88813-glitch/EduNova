
import React from "react"
import { HiOutlineVideoCamera } from "react-icons/hi"

function CourseSubSectionAccordion({ subSec }) {
  return (
    <div className="rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-[#352D27] sm:px-4">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#F47721]/10 text-[#FF9A52]">
          <HiOutlineVideoCamera size={18} />
        </span>

        <p className="break-words text-sm font-medium leading-6 text-[#E8DCD2]">
          {subSec?.title}
        </p>
      </div>
    </div>
  )
}

export default CourseSubSectionAccordion
