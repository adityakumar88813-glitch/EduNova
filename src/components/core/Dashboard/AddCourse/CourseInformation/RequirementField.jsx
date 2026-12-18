
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { FiPlus, FiCheckCircle, FiTrash2 } from "react-icons/fi"

export default function RequirementsField({
  name,
  label,
  register,
  setValue,
  errors,
  getValues,
}) {
  const { editCourse, course } = useSelector((state) => state.course)
  const [requirement, setRequirement] = useState("")
  const [requirementsList, setRequirementsList] = useState([])

  useEffect(() => {
    if (editCourse) {
      setRequirementsList(course?.instructions || [])
    }
    register(name, { required: true, validate: (value) => value.length > 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setValue(name, requirementsList)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requirementsList])

  const handleAddRequirement = () => {
    if (requirement) {
      setRequirementsList([...requirementsList, requirement])
      setRequirement("")
    }
  }

  const handleRemoveRequirement = (index) => {
    const updatedRequirements = [...requirementsList]
    updatedRequirements.splice(index, 1)
    setRequirementsList(updatedRequirements)
  }

  return (
    <div className="w-full space-y-3">
      {/* Label */}
      <label
        className="text-sm font-medium text-[#E8DCD2]"
        htmlFor={name}
      >
        {label}
        <sup className="ml-1 text-[#F47721]">*</sup>
      </label>

      {/* Input + Add Button */}
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="text"
            id={name}
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAddRequirement()
              }
            }}
            placeholder="Enter a course requirement..."
            className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm text-[#FFF7F0] outline-none transition-all duration-200 placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
          />
        </div>

        <button
          type="button"
          onClick={handleAddRequirement}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47721] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#E56513] active:scale-[0.98] sm:w-auto"
        >
          <FiPlus className="text-lg" />
          Add Requirement
        </button>
      </div>

      {/* Helper Text */}
      <p className="px-1 text-xs text-[#B9A99C]">
        Add requirements one by one. Press{" "}
        <span className="font-medium text-[#FF9A52]">
          Enter
        </span>{" "}
        or click the button to add.
      </p>

      {/* Requirements List */}
      {requirementsList.length > 0 && (
        <div className="mt-5 rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">
          {/* List Header */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#F47721]" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8DCD2]">
                Course Requirements
              </p>
            </div>

            <span className="rounded-full border border-[#F47721]/20 bg-[#F47721]/10 px-3 py-1 text-[10px] font-medium text-[#FF9A52]">
              {requirementsList.length}{" "}
              {requirementsList.length === 1
                ? "Requirement"
                : "Requirements"}
            </span>
          </div>

          {/* List */}
          <ul className="space-y-2">
            {requirementsList.map((requirement, index) => (
              <li
                key={index}
                className="group flex items-start justify-between gap-3 rounded-xl border border-[#51463E] bg-[#352D27] px-3 py-3 transition-all duration-200 hover:border-[#F47721]/40 sm:px-4"
              >
                {/* Number + Requirement */}
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F47721]/10 text-xs font-semibold text-[#FF9A52]">
                    {index + 1}
                  </span>

                  <span className="break-words pt-1 text-sm leading-5 text-[#E8DCD2]">
                    {requirement}
                  </span>
                </div>

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => handleRemoveRequirement(index)}
                  className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-[#B9A99C] transition-all duration-200 hover:bg-red-400/10 hover:text-red-400 focus:outline-none"
                  aria-label={`Remove requirement ${index + 1}`}
                >
                  <FiTrash2 className="text-sm" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Error */}
      {errors[name] && (
        <div className="flex items-center gap-2 px-1 text-xs text-red-400">
          <span className="h-1 w-1 rounded-full bg-red-400" />
          <span>{label} is required</span>
        </div>
      )}
    </div>
  )
}
