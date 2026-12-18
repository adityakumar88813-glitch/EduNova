
import { FaCheck } from "react-icons/fa"
import { useSelector } from "react-redux"

import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm"
import CourseInformationForm from "./CourseInformation/CourseInformationForm"
import PublishCourse from "./PublishCourse"

export default function RenderSteps() {
  const { step } = useSelector((state) => state.course)

  const steps = [
    {
      id: 1,
      title: "Course Information",
    },
    {
      id: 2,
      title: "Course Builder",
    },
    {
      id: 3,
      title: "Publish",
    },
  ]

  return (
    <div className="w-full">

      {/* STEP PROGRESS */}
      <div className="relative mx-auto w-full max-w-[750px] px-1 sm:px-3">

        {/* Progress Line */}
        <div className="absolute left-[16.66%] right-[16.66%] top-5 h-[2px] bg-[#51463E]">
          <div
            className="h-full bg-[#F47721] transition-all duration-500"
            style={{
              width:
                step === 1
                  ? "0%"
                  : step === 2
                  ? "50%"
                  : "100%",
            }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex w-full justify-between">
          {steps.map((item) => {
            const isCompleted = step > item.id
            const isActive = step === item.id
            const isPending = step < item.id

            return (
              <div
                key={item.id}
                className="flex min-w-0 flex-col items-center"
              >

                {/* Step Circle */}
                <div
                  className={`
                    relative z-10
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-full border-2
                    text-sm font-bold
                    transition-all duration-300
                    ${
                      isCompleted
                        ? "border-[#F47721] bg-[#F47721] text-white shadow-[0_0_18px_rgba(244,119,33,0.2)]"
                        : isActive
                        ? "border-[#F47721] bg-[#29231F] text-[#FF9A52] shadow-[0_0_18px_rgba(244,119,33,0.15)]"
                        : "border-[#51463E] bg-[#352D27] text-[#8F8176]"
                    }
                  `}
                >
                  {isCompleted ? (
                    <FaCheck className="text-sm" />
                  ) : (
                    item.id
                  )}

                  {/* Active Glow */}
                  {isActive && (
                    <span className="absolute inset-[-5px] -z-10 rounded-full border border-[#F47721]/25" />
                  )}
                </div>

                {/* Step Title */}
                <div className="mt-3 max-w-[100px] text-center sm:max-w-none">
                  <p
                    className={`
                      text-[10px] font-semibold
                      transition-colors duration-300
                      sm:text-sm
                      ${
                        isActive || isCompleted
                          ? "text-[#FFF7F0]"
                          : "text-[#8F8176]"
                      }
                    `}
                  >
                    {item.title}
                  </p>

                  {/* Status */}
                  <p
                    className={`
                      mt-1 hidden text-[10px] uppercase tracking-wider sm:block
                      ${
                        isCompleted || isActive
                          ? "text-[#FF9A52]"
                          : "text-[#756B63]"
                      }
                    `}
                  >
                    {isCompleted
                      ? "Completed"
                      : isActive
                      ? "Current"
                      : "Upcoming"}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* FORM CONTAINER */}
      <div className="mt-10 w-full rounded-2xl border border-[#51463E] bg-[#29231F] p-1 shadow-[0_10px_40px_rgba(0,0,0,0.2)] sm:mt-12 sm:p-2">

        <div className="rounded-xl bg-[#352D27] p-3 sm:p-5 lg:p-7">

          {/* Current Step Header */}
          <div className="mb-6 flex items-center gap-3 border-b border-[#51463E] pb-5 sm:mb-7">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F47721] text-sm font-bold text-white">
              {step}
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[#B9A99C] sm:text-xs">
                Step {step} of {steps.length}
              </p>

              <h2 className="mt-0.5 text-base font-semibold text-[#FFF7F0] sm:text-lg">
                {steps[step - 1]?.title}
              </h2>
            </div>
          </div>

          {/* RENDER CURRENT STEP */}
          {step === 1 && <CourseInformationForm />}

          {step === 2 && <CourseBuilderForm />}

          {step === 3 && <PublishCourse />}

        </div>
      </div>
    </div>
  )
}
