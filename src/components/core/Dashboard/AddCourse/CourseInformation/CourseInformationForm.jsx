
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { HiOutlineCurrencyRupee } from "react-icons/hi"
import { MdNavigateNext, MdClose } from "react-icons/md"
import { FiPlus, FiFolderPlus } from "react-icons/fi"
import { useDispatch, useSelector } from "react-redux"

import {
  addCourseDetails,
  editCourseDetails,
  fetchCourseCategories,
  createCourseCategory,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse, setStep } from "../../../../../slices/courseSlice"
import { COURSE_STATUS } from "../../../../../utils/constants"
import IconBtn from "../../../../common/IconBtn"
import Upload from "../Upload"
import ChipInput from "./ChipInput"
import RequirementsField from "./RequirementField"

export default function CourseInformationForm() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm()

  const dispatch = useDispatch()

  const { token } = useSelector((state) => state.auth)
  const { course, editCourse } = useSelector((state) => state.course)

  const [loading, setLoading] = useState(false)
  const [courseCategories, setCourseCategories] = useState([])

  // Category modal states
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [categoryName, setCategoryName] = useState("")
  const [categoryDescription, setCategoryDescription] = useState("")
  const [creatingCategory, setCreatingCategory] = useState(false)

  // Fetch categories
  const getCategories = async () => {
    const categories = await fetchCourseCategories()

    if (Array.isArray(categories)) {
      setCourseCategories(categories)
    } else {
      setCourseCategories([])
    }
  }

  useEffect(() => {
    const initializeForm = async () => {
      setLoading(true)

      if (editCourse && course) {
        setValue("courseTitle", course?.courseName || "")
        setValue("courseShortDesc", course?.courseDescription || "")
        setValue("coursePrice", course?.price ?? "")
        setValue("courseTags", course?.tag || [])
        setValue("courseBenefits", course?.whatYouWillLearn || "")
        setValue("courseCategory", course?.category?._id || "")
        setValue("courseRequirements", course?.instructions || [])
        setValue("courseImage", course?.thumbnail || "")
      }

      await getCategories()
      setLoading(false)
    }

    initializeForm()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editCourse, course])

  // Create category
  const handleCreateCategory = async () => {
    const trimmedName = categoryName.trim()

    if (!trimmedName) {
      toast.error("Please enter a category name")
      return
    }

    if (
      courseCategories.some(
        (category) =>
          (category?.Name || category?.name)?.toLowerCase() ===
          trimmedName.toLowerCase()
      )
    ) {
      toast.error("This category already exists")
      return
    }

    setCreatingCategory(true)

    const newCategory = await createCourseCategory(
      {
        name: trimmedName,
        description: categoryDescription.trim(),
      },
      token
    )

    if (newCategory) {
      setCourseCategories((prev) => [...prev, newCategory])

      setValue("courseCategory", newCategory._id, {
        shouldValidate: true,
        shouldDirty: true,
      })

      setCategoryName("")
      setCategoryDescription("")
      setShowCategoryModal(false)
    }

    setCreatingCategory(false)
  }

  // Check if form updated
  const isFormUpdated = () => {
    const currentValues = getValues()

    const currentTags = currentValues.courseTags || []
    const oldTags = course?.tag || []

    const currentRequirements = currentValues.courseRequirements || []
    const oldRequirements = course?.instructions || []

    if (
      currentValues.courseTitle !== course?.courseName ||
      currentValues.courseShortDesc !== course?.courseDescription ||
      currentValues.coursePrice !== course?.price ||
      currentTags.toString() !== oldTags.toString() ||
      currentValues.courseBenefits !== course?.whatYouWillLearn ||
      currentValues.courseCategory !== course?.category?._id ||
      currentRequirements.toString() !== oldRequirements.toString() ||
      currentValues.courseImage !== course?.thumbnail
    ) {
      return true
    }

    return false
  }

  // Submit course form
  const onSubmit = async (data) => {
    console.log("FORM DATA =>", data)

    // EDIT COURSE
    if (editCourse) {
      if (isFormUpdated()) {
        const currentValues = getValues()
        const formData = new FormData()

        formData.append("courseId", course?._id)

        if (currentValues.courseTitle !== course?.courseName) {
          formData.append("courseName", data.courseTitle)
        }

        if (currentValues.courseShortDesc !== course?.courseDescription) {
          formData.append("courseDescription", data.courseShortDesc)
        }

        if (currentValues.coursePrice !== course?.price) {
          formData.append("price", data.coursePrice)
        }

        if (
          (currentValues.courseTags || []).toString() !==
          (course?.tag || []).toString()
        ) {
          formData.append("tag", JSON.stringify(data.courseTags || []))
        }

        if (currentValues.courseBenefits !== course?.whatYouWillLearn) {
          formData.append("whatYouWillLearn", data.courseBenefits)
        }

        if (currentValues.courseCategory !== course?.category?._id) {
          formData.append("category", data.courseCategory)
        }

        if (
          (currentValues.courseRequirements || []).toString() !==
          (course?.instructions || []).toString()
        ) {
          formData.append(
            "instructions",
            JSON.stringify(data.courseRequirements || [])
          )
        }

        if (currentValues.courseImage !== course?.thumbnail) {
          formData.append("thumbnailImage", data.courseImage)
        }

        setLoading(true)

        const result = await editCourseDetails(formData, token)

        setLoading(false)

        if (result) {
          dispatch(setStep(2))
          dispatch(setCourse(result))
        }
      } else {
        toast.error("No changes made to the form")
      }

      return
    }

    // ADD NEW COURSE
    const formData = new FormData()

    formData.append("courseName", data.courseTitle)
    formData.append("courseDescription", data.courseShortDesc)
    formData.append("price", data.coursePrice)
    formData.append("tag", JSON.stringify(data.courseTags || []))
    formData.append("whatYouWillLearn", data.courseBenefits)
    formData.append("category", data.courseCategory)
    formData.append("status", COURSE_STATUS.DRAFT)
    formData.append(
      "instructions",
      JSON.stringify(data.courseRequirements || [])
    )
    formData.append("thumbnailImage", data.courseImage)

    setLoading(true)

    const result = await addCourseDetails(formData, token)

    if (result) {
      dispatch(setStep(2))
      dispatch(setCourse(result))
    }

    setLoading(false)
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto w-full max-w-4xl space-y-8 rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-xl shadow-black/20 sm:p-7 lg:p-8"
      >
        {/* HEADER */}
        <div className="border-b border-[#51463E] pb-6">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-[#F47721]" />

            <h2 className="text-xl font-semibold text-[#FFF7F0] sm:text-2xl">
              Course Information
            </h2>
          </div>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#B9A99C]">
            Provide the basic information about your course.
            This information will be visible to students.
          </p>
        </div>

        {/* COURSE TITLE */}
        <div className="space-y-2">
          <label
            htmlFor="courseTitle"
            className="text-sm font-medium text-[#E8DCD2]"
          >
            Course Title
            <sup className="ml-1 text-[#F47721]">*</sup>
          </label>

          <input
            id="courseTitle"
            placeholder="e.g. Complete MERN Stack Development Course"
            {...register("courseTitle", { required: true })}
            className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm text-[#FFF7F0] placeholder:text-[#8F8176] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
          />

          {errors.courseTitle && (
            <p className="px-1 text-xs text-red-400">
              Course title is required
            </p>
          )}
        </div>

        {/* SHORT DESCRIPTION */}
        <div className="space-y-2">
          <label
            htmlFor="courseShortDesc"
            className="text-sm font-medium text-[#E8DCD2]"
          >
            Course Short Description
            <sup className="ml-1 text-[#F47721]">*</sup>
          </label>

          <textarea
            id="courseShortDesc"
            placeholder="Write a short and attractive description of your course..."
            {...register("courseShortDesc", { required: true })}
            className="min-h-[120px] w-full resize-none rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm leading-6 text-[#FFF7F0] placeholder:text-[#8F8176] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
          />

          {errors.courseShortDesc && (
            <p className="px-1 text-xs text-red-400">
              Course description is required
            </p>
          )}
        </div>

        {/* PRICE + CATEGORY */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* PRICE */}
          <div className="space-y-2">
            <label
              htmlFor="coursePrice"
              className="text-sm font-medium text-[#E8DCD2]"
            >
              Course Price
              <sup className="ml-1 text-[#F47721]">*</sup>
            </label>

            <div className="relative">
              <HiOutlineCurrencyRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#B9A99C]" />

              <input
                id="coursePrice"
                type="number"
                min="0"
                placeholder="Enter course price"
                {...register("coursePrice", {
                  required: true,
                  valueAsNumber: true,
                })}
                className="w-full rounded-xl border border-[#51463E] bg-[#29231F] py-3.5 pl-11 pr-4 text-sm text-[#FFF7F0] placeholder:text-[#8F8176] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
              />
            </div>

            {errors.coursePrice && (
              <p className="px-1 text-xs text-red-400">
                Course price is required
              </p>
            )}
          </div>

          {/* CATEGORY */}
          <div className="space-y-2">
            <label
              htmlFor="courseCategory"
              className="text-sm font-medium text-[#E8DCD2]"
            >
              Course Category
              <sup className="ml-1 text-[#F47721]">*</sup>
            </label>

            <select
              id="courseCategory"
              defaultValue=""
              {...register("courseCategory", { required: true })}
              className="w-full cursor-pointer rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm text-[#FFF7F0] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
            >
              <option value="" disabled>
                {loading ? "Loading categories..." : "Choose a category"}
              </option>

              {!loading &&
                courseCategories.map((category) => (
                  <option
                    key={category?._id}
                    value={category?._id}
                    className="bg-[#29231F] text-[#FFF7F0]"
                  >
                    {category?.name || category?.Name}
                  </option>
                ))}
            </select>

            {/* ADD CATEGORY BUTTON */}
            <button
              type="button"
              onClick={() => setShowCategoryModal(true)}
              className="mt-2 flex items-center gap-2 text-sm font-medium text-[#FF9A52] transition hover:text-[#F47721]"
            >
              <FiPlus className="text-base" />
              Add New Category
            </button>

            {errors.courseCategory && (
              <p className="px-1 text-xs text-red-400">
                Course category is required
              </p>
            )}
          </div>
        </div>

        {/* TAGS */}
        <div>
          <ChipInput
            label="Tags"
            name="courseTags"
            placeholder="Enter tags and press Enter"
            register={register}
            errors={errors}
            setValue={setValue}
            getValues={getValues}
          />
        </div>

        {/* THUMBNAIL */}
        <div>
          <Upload
            name="courseImage"
            label="Course Thumbnail"
            register={register}
            setValue={setValue}
            errors={errors}
            editData={editCourse ? course?.thumbnail : null}
          />
        </div>

        {/* BENEFITS */}
        <div className="space-y-2">
          <label
            htmlFor="courseBenefits"
            className="text-sm font-medium text-[#E8DCD2]"
          >
            Benefits of the Course
            <sup className="ml-1 text-[#F47721]">*</sup>
          </label>

          <textarea
            id="courseBenefits"
            placeholder="What will students learn or achieve from this course?"
            {...register("courseBenefits", { required: true })}
            className="min-h-[120px] w-full resize-none rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm leading-6 text-[#FFF7F0] placeholder:text-[#8F8176] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
          />

          {errors.courseBenefits && (
            <p className="px-1 text-xs text-red-400">
              Benefits of the course is required
            </p>
          )}
        </div>

        {/* REQUIREMENTS */}
        <div>
          <RequirementsField
            name="courseRequirements"
            label="Requirements / Instructions"
            register={register}
            setValue={setValue}
            errors={errors}
            getValues={getValues}
          />
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#51463E] pt-6 sm:flex-row sm:justify-end">
          {editCourse && (
            <button
              type="button"
              onClick={() => dispatch(setStep(2))}
              disabled={loading}
              className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-6 py-3 text-sm font-semibold text-[#E8DCD2] transition hover:border-[#F47721] hover:bg-[#3D332C] hover:text-[#FF9A52] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Continue Without Saving
            </button>
          )}

          <div className="w-full sm:w-auto">
            <IconBtn
              disabled={loading}
              text={
                loading
                  ? "Saving..."
                  : !editCourse
                    ? "Next"
                    : "Save Changes"
              }
            >
              <MdNavigateNext className="text-xl" />
            </IconBtn>
          </div>
        </div>
      </form>

      {/* CREATE CATEGORY MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-2xl sm:p-6">

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F47721]/10 text-[#FF9A52]">
                  <FiFolderPlus className="text-xl" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#FFF7F0]">
                    Create New Category
                  </h3>
                  <p className="text-xs text-[#B9A99C]">
                    Add a category to your course catalog
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!creatingCategory) {
                    setShowCategoryModal(false)
                  }
                }}
                disabled={creatingCategory}
                aria-label="Close modal"
                className="rounded-lg p-2 text-[#B9A99C] transition hover:bg-[#29231F] hover:text-white"
              >
                <MdClose className="text-xl" />
              </button>
            </div>

            {/* CATEGORY NAME */}
            <div className="mb-4 space-y-2">
              <label
                htmlFor="newCategoryName"
                className="text-sm font-medium text-[#E8DCD2]"
              >
                Category Name
                <span className="ml-1 text-[#F47721]">*</span>
              </label>

              <input
                id="newCategoryName"
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleCreateCategory()
                  }
                }}
                placeholder="e.g. Machine Learning"
                maxLength={50}
                autoFocus
                className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm text-[#FFF7F0] outline-none transition placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
              />
            </div>

            {/* CATEGORY DESCRIPTION */}
            <div className="mb-6 space-y-2">
              <label
                htmlFor="newCategoryDescription"
                className="text-sm font-medium text-[#E8DCD2]"
              >
                Description
                <span className="ml-2 text-xs font-normal text-[#8F8176]">
                  (Optional)
                </span>
              </label>

              <textarea
                id="newCategoryDescription"
                value={categoryDescription}
                onChange={(e) => setCategoryDescription(e.target.value)}
                placeholder="Briefly describe this category..."
                rows={3}
                maxLength={300}
                className="w-full resize-none rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm text-[#FFF7F0] outline-none transition placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/10"
              />
            </div>

            {/* MODAL BUTTONS */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowCategoryModal(false)}
                disabled={creatingCategory}
                className="rounded-xl border border-[#51463E] px-5 py-3 text-sm font-medium text-[#E8DCD2] transition hover:bg-[#29231F] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCreateCategory}
                disabled={creatingCategory || !categoryName.trim()}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#F47721] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiPlus className="text-base" />
                {creatingCategory ? "Creating..." : "Create Category"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
