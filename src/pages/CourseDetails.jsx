
import React, { useEffect, useState } from "react"
import { BiInfoCircle } from "react-icons/bi"
import { HiOutlineGlobeAlt } from "react-icons/hi"
import ReactMarkdown from "react-markdown"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import ReviewSlider from "../components/common/ReviewSlider"
import { MdOutlineRateReview } from "react-icons/md"
import ConfirmationModal from "../components/common/ConfirmationModal"
import Footer from "../components/common/Footer"
import RatingStars from "../components/common/RatingStars"
import CourseAccordionBar from "../components/core/Course/CourseAccordionBar"
import CourseDetailsCard from "../components/core/Course/CourseDetailsCard"
import { formatDate } from "../services/formatDate"
import { fetchCourseDetails } from "../services/operations/courseDetailsAPI"
import { buyCourse } from "../services/operations/studentFeaturesAPI"
import GetAvgRating from "../utils/avgRating"
import Error from "./Error"

function CourseDetails() {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const { loading } = useSelector((state) => state.profile)
  const { paymentLoading } = useSelector((state) => state.course)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { courseId } = useParams()

  const [response, setResponse] = useState(null)
  const [confirmationModal, setConfirmationModal] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetchCourseDetails(courseId)
        console.log("course details res: ", res)
        setResponse(res)
      } catch (error) {
        console.log("Could not fetch Course Details")
      }
    })()
  }, [courseId])

  const [avgReviewCount, setAvgReviewCount] = useState(0)

  useEffect(() => {
    const reviews =
      response?.data?.courseDetails?.ratingAndReviews || []

    const count = GetAvgRating(reviews)
    setAvgReviewCount(count)
  }, [response])

  const [isActive, setIsActive] = useState([])

  const handleActive = (id) => {
    setIsActive(
      !isActive.includes(id)
        ? isActive.concat([id])
        : isActive.filter((e) => e !== id)
    )
  }

  const [totalNoOfLectures, setTotalNoOfLectures] = useState(0)

  useEffect(() => {
    let lectures = 0

    const content =
      response?.data?.courseDetails?.courseContent || []

    content.forEach((sec) => {
      lectures += sec?.subSection?.length || 0
    })

    setTotalNoOfLectures(lectures)
  }, [response])

  if (loading || !response) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center bg-[#FFF7F0]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
      </div>
    )
  }

  if (!response.success) {
    return <Error />
  }

  const {
    _id: course_id,
    courseName,
    courseDescription,
    thumbnail,
    price,
    whatYouWillLearn,
    courseContent,
    ratingAndReviews,
    instructor,
    studentsEnrolled,
    createdAt,
  } = response.data?.courseDetails

  const handleBuyCourse = () => {
    if (token) {
      buyCourse(token, [courseId], user, navigate, dispatch)
      return
    }

    setConfirmationModal({
      text1: "You are not logged in!",
      text2: "Please login to Purchase Course.",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => navigate("/login"),
      btn2Handler: () => setConfirmationModal(null),
    })
  }

  if (paymentLoading) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center bg-[#FFF7F0]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
      </div>
    )
  }

  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full bg-[#29231F]">
        <div className="mx-auto box-content max-w-maxContent px-4 lg:w-[1260px] 2xl:relative">
          <div className="mx-auto grid min-h-[450px] max-w-maxContentTab justify-items-center py-8 lg:mx-0 lg:justify-items-start lg:py-10 xl:max-w-[810px]">
            {/* Mobile Thumbnail */}
            <div className="relative block w-full overflow-hidden rounded-2xl border border-[#51463E] lg:hidden">
              <img
                src={thumbnail}
                alt="course thumbnail"
                className="aspect-video w-full object-cover"
              />
            </div>

            {/* Course Information */}
            <div className="z-10 my-5 flex w-full flex-col justify-center gap-4 py-5 text-[#FFF7F0]">
              <div>
                <p className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">
                  {courseName}
                </p>
              </div>

              <p className="text-sm leading-7 text-[#C9BDB2] sm:text-base">
                {courseDescription}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <span className="font-semibold text-[#FF9A52]">
                  {avgReviewCount}
                </span>

                <RatingStars
                  Review_Count={avgReviewCount}
                  Star_Size={24}
                />

                <span className="text-[#B9A99C]">
                  ({ratingAndReviews?.length || 0} reviews)
                </span>

                <span className="text-[#B9A99C]">
                  {studentsEnrolled?.length || 0} students enrolled
                </span>
              </div>

              <div>
                <p className="text-sm text-[#E8DCD2]">
                  Created By{" "}
                  <span className="font-semibold text-[#FF9A52]">
                    {instructor?.firstName || ""}{" "}
                    {instructor?.lastName || ""}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#B9A99C]">
                <p className="flex items-center gap-2">
                  <BiInfoCircle className="text-[#FF9A52]" />
                  Created at {formatDate(createdAt)}
                </p>

                <p className="flex items-center gap-2">
                  <HiOutlineGlobeAlt className="text-[#FF9A52]" />
                  English
                </p>
              </div>
            </div>

            {/* Mobile Buy Section */}
            <div className="flex w-full flex-col gap-4 rounded-2xl border border-[#51463E] bg-[#352D27] p-4 lg:hidden">
              <p className="pb-2 text-3xl font-bold text-[#FF9A52]">
                Rs. {price}
              </p>

              <button
                className="w-full rounded-2xl bg-[#F47721] px-5 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#E56513]"
                onClick={handleBuyCourse}
              >
                Buy Now
              </button>

              <button className="w-full rounded-2xl border border-[#F47721] bg-transparent px-5 py-3 font-semibold text-[#FF9A52] transition-colors duration-200 hover:bg-[#F47721]/10">
                Add to Cart
              </button>
            </div>
          </div>

          {/* Course Details Card */}
          <div className="relative z-20 mx-auto mt-6 w-full max-w-[410px] lg:absolute lg:right-[1rem] lg:top-[60px] lg:mt-0 lg:block lg:min-h-[600px] lg:w-1/3">
            <CourseDetailsCard
              course={response?.data?.courseDetails}
              setConfirmationModal={setConfirmationModal}
              handleBuyCourse={handleBuyCourse}
            />
          </div>
        </div>
      </div>

      {/* COURSE DETAILS */}
      <div className="mx-auto box-content bg-[#FFF7F0] px-4 py-8 text-start text-[#29231F] lg:w-[1260px]">
        <div className="mx-auto max-w-maxContentTab lg:mx-0 xl:max-w-[810px]">
          {/* What You Will Learn */}
          <div className="my-8 rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm sm:p-8">
            <p className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
              What you'll learn
            </p>

            <div className="prose prose-sm mt-5 max-w-none text-[#756B63] sm:prose-base">
              <ReactMarkdown>
                {whatYouWillLearn || ""}
              </ReactMarkdown>
            </div>
          </div>

          {/* Course Content */}
          <div className="max-w-[830px]">
            <div className="flex flex-col gap-3">
              <p className="text-2xl font-semibold text-[#29231F] sm:text-[28px]">
                Course Content
              </p>

              <div className="flex flex-col justify-between gap-3 text-sm text-[#756B63] sm:flex-row sm:flex-wrap">
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  <span>
                    {courseContent?.length || 0} section(s)
                  </span>

                  <span>
                    {totalNoOfLectures} lecture(s)
                  </span>

                  <span>
                    {response?.data?.totalDuration || 0} total length
                  </span>
                </div>

                <button
                  className="w-fit font-semibold text-[#C45D1B] transition-colors hover:text-[#F47721]"
                  onClick={() => setIsActive([])}
                >
                  Collapse all sections
                </button>
              </div>
            </div>

            {/* Course Accordion */}
            <div className="py-4">
              {courseContent?.map((course, index) => (
                <CourseAccordionBar
                  course={course}
                  key={index}
                  isActive={isActive}
                  handleActive={handleActive}
                />
              ))}
            </div>

            {/* Author Details */}
            <div className="mb-12 rounded-2xl border border-[#EEDFD2] bg-white p-5 sm:p-6">
              <p className="text-2xl font-semibold text-[#29231F] sm:text-[28px]">
                Author
              </p>

              <div className="flex items-center gap-4 py-4">
                <img
                  src={
                    instructor?.image
                      ? instructor.image
                      : `https://api.dicebear.com/5.x/initials/svg?seed=${
                          instructor?.firstName || ""
                        } ${
                          instructor?.lastName || ""
                        }`
                  }
                  alt="Author"
                  className="h-14 w-14 shrink-0 rounded-full border border-[#EEDFD2] object-cover"
                />

                <p className="text-lg font-semibold text-[#29231F]">
                  {instructor?.firstName || ""}{" "}
                  {instructor?.lastName || ""}
                </p>
              </div>

              <p className="text-sm leading-7 text-[#756B63]">
                {instructor?.additionalDetails?.about || ""}
              </p>
            </div>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="relative mx-auto my-12 flex w-full max-w-maxContent flex-col items-center gap-8 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] py-10 sm:my-16 sm:py-12">
          <div className="flex flex-col items-center gap-3 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47721]/15">
              <MdOutlineRateReview className="text-3xl text-[#FF9A52]" />
            </div>

            <h1 className="text-2xl font-semibold text-[#FFF7F0] sm:text-3xl lg:text-4xl">
              Reviews from other learners
            </h1>
          </div>

          <div className="w-full min-w-0">
            <ReviewSlider />
          </div>
        </div>
      </div>

      <Footer />

      {confirmationModal && (
        <ConfirmationModal
          modalData={confirmationModal}
        />
      )}
    </>
  )
}

export default CourseDetails
