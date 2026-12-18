
import React, { useEffect, useState } from "react"
import Footer from "../components/common/Footer"
import { useParams } from "react-router-dom"
import { apiConnector } from "../services/apiconnector"
import { categories } from "../services/apis"
import { getCatalogPageData } from "../services/operations/pageAndComponentData"

import Course_Card from "../components/core/Catalog/Course_Card"
import CourseSlider from "../components/core/Catalog/CourseSlider"

import ReviewSlider from "../components/common/ReviewSlider"
import { MdOutlineRateReview } from "react-icons/md"
import { FaBookOpen, FaGraduationCap, FaCode } from "react-icons/fa"

const Catalog = () => {
  const { catalogName } = useParams()

  const [catalogPageData, setCatalogPageData] = useState(null)
  const [categoryId, setCategoryId] = useState("")
  const [active, setActive] = useState(1)
  const [loading, setLoading] = useState(true)

  // GET ALL CATEGORIES
  useEffect(() => {
    const getCategories = async () => {
      try {
        setLoading(true)

        const res = await apiConnector(
          "GET",
          categories.CATEGORIES_API
        )

        const allCategories = res?.data?.data || []

        const selectedCategory = allCategories.find((ct) => {
          const categoryName = ct?.Name || ct?.name

          if (!categoryName) return false

          return (
            categoryName
              .trim()
              .split(" ")
              .join("-")
              .toLowerCase() === catalogName?.toLowerCase()
          )
        })

        if (!selectedCategory) {
          setCategoryId("")
          setCatalogPageData(null)
          setLoading(false)
          return
        }

        setCategoryId(selectedCategory._id)
      } catch (error) {
        console.log("GET CATEGORIES ERROR:", error)

        setCategoryId("")
        setCatalogPageData(null)
        setLoading(false)
      }
    }

    if (catalogName) {
      getCategories()
    }
  }, [catalogName])

  // GET CATEGORY PAGE DETAILS
  useEffect(() => {
    const getCategoryDetails = async () => {
      try {
        setLoading(true)

        const res = await getCatalogPageData(categoryId)

        console.log("CATALOG PAGE DATA:", res)

        setCatalogPageData(res)
      } catch (error) {
        console.log("GET CATEGORY DETAILS ERROR:", error)

        setCatalogPageData(null)
      } finally {
        setLoading(false)
      }
    }

    if (categoryId) {
      getCategoryDetails()
    }
  }, [categoryId])

  // SAFE DATA
  const selectedCategory =
    catalogPageData?.data?.selectedCategory

  const differentCategory =
    catalogPageData?.data?.differentCategory

  const selectedCategoryName =
    selectedCategory?.Name ||
    selectedCategory?.name ||
    ""

  const selectedCategoryDescription =
    selectedCategory?.description ||
    `Learn ${selectedCategoryName} from beginner to advanced level with practical, industry-focused courses.`

  const differentCategoryName =
    differentCategory?.Name ||
    differentCategory?.name ||
    ""

  const selectedCourses =
    selectedCategory?.courses ||
    selectedCategory?.course ||
    []

  const differentCourses =
    differentCategory?.courses ||
    differentCategory?.course ||
    []

  const mostSellingCourses =
    catalogPageData?.data?.mostSellingCourses || []

  // NEW COURSES
  const newCourses = [...selectedCourses].sort((a, b) => {
    const dateA = new Date(a?.createdAt || 0).getTime()
    const dateB = new Date(b?.createdAt || 0).getTime()

    return dateB - dateA
  })

  // DISPLAYED COURSES
  const displayedCourses =
    active === 1 ? selectedCourses : newCourses

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF7F0]">
        <div className="flex flex-col items-center gap-5">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />

          <p className="text-lg font-medium text-[#756B63]">
            Loading courses...
          </p>
        </div>
      </div>
    )
  }

  // CATEGORY NOT FOUND
  if (!categoryId || !catalogPageData) {
    return (
      <>
        <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF7F0] px-5 py-12">
          <div className="w-full max-w-lg rounded-2xl border border-[#EEDFD2] bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
              <FaBookOpen size={28} />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-[#29231F] sm:text-3xl">
              Category Not Found
            </h1>

            <p className="mt-3 break-words text-sm text-[#756B63] sm:text-base">
              No category found for "{catalogName}"
            </p>
          </div>
        </div>

        <Footer />
      </>
    )
  }

  return (
    <div className="min-w-0 bg-[#FFF7F0] text-[#29231F]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#51463E] bg-[#29231F]">
        <div className="relative mx-auto max-w-maxContent px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          

          <div className="max-w-4xl">
            {/* Intro */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-2xl border border-[#F47721]/30 bg-[#F47721]/10 px-4 py-2 text-sm font-medium text-[#FF9A52]">
              <FaGraduationCap />
              Explore our courses
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#FFF7F0] sm:text-5xl lg:text-6xl">
              Master{" "}
              <span className="text-[#FF9A52]">
                {selectedCategoryName}
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-3xl text-sm leading-7 text-[#C9BDB2] sm:text-lg sm:leading-8">
              {selectedCategoryDescription}
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {/* Courses */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#51463E] bg-[#352D27] px-4 py-4 sm:px-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F47721]/15 text-[#FF9A52]">
                  <FaBookOpen size={19} />
                </div>

                <div>
                  <p className="text-lg font-bold text-[#FFF7F0]">
                    {selectedCourses.length}+
                  </p>

                  <p className="text-xs text-[#B9A99C]">
                    Courses
                  </p>
                </div>
              </div>

              {/* Practical Learning */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#51463E] bg-[#352D27] px-4 py-4 sm:px-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F47721]/15 text-[#FF9A52]">
                  <FaCode size={19} />
                </div>

                <div>
                  <p className="text-lg font-bold text-[#FFF7F0]">
                    Practical
                  </p>

                  <p className="text-xs text-[#B9A99C]">
                    Learning
                  </p>
                </div>
              </div>

              {/* Beginner Friendly */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#51463E] bg-[#352D27] px-4 py-4 sm:px-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F47721]/15 text-[#FF9A52]">
                  <FaGraduationCap size={19} />
                </div>

                <div>
                  <p className="text-lg font-bold text-[#FFF7F0]">
                    Beginner
                  </p>

                  <p className="text-xs text-[#B9A99C]">
                    Friendly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="bg-[#FFF7F0]">
        {/* COURSES TO GET STARTED */}
        <section className="mx-auto max-w-maxContent px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Heading */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C45D1B]">
              Start learning today
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-[#29231F] sm:text-4xl">
              Courses to get you started
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#756B63] sm:text-base">
              Choose from our most popular and recently added courses.
            </p>
          </div>

          {/* TABS */}
          <div className="mb-8 flex w-fit max-w-full rounded-2xl border border-[#EEDFD2] bg-white p-1">
            <button
              type="button"
              onClick={() => setActive(1)}
              className={`rounded-2xl px-4 py-3 text-xs font-semibold transition-colors duration-200 sm:px-6 sm:text-sm ${
                active === 1
                  ? "bg-[#F47721] text-white shadow-sm"
                  : "bg-transparent text-[#756B63] hover:bg-[#F9EBDD] hover:text-[#29231F]"
              }`}
            >
              Most Popular
            </button>

            <button
              type="button"
              onClick={() => setActive(2)}
              className={`rounded-2xl px-4 py-3 text-xs font-semibold transition-colors duration-200 sm:px-6 sm:text-sm ${
                active === 2
                  ? "bg-[#F47721] text-white shadow-sm"
                  : "bg-transparent text-[#756B63] hover:bg-[#F9EBDD] hover:text-[#29231F]"
              }`}
            >
              New
            </button>
          </div>

          {/* Course Slider */}
          <div className="min-w-0">
            {displayedCourses.length > 0 ? (
              <CourseSlider
                Courses={displayedCourses}
              />
            ) : (
              <div className="rounded-2xl border border-[#EEDFD2] bg-white py-16 text-center">
                <FaBookOpen className="mx-auto text-4xl text-[#C9BDB2]" />

                <p className="mt-4 text-xl font-semibold text-[#29231F]">
                  No courses found
                </p>

                <p className="mt-2 px-4 text-sm text-[#756B63]">
                  There are no courses available in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* TOP COURSES */}
        <section className="border-y border-[#EEDFD2] bg-[#F9EBDD]">
          <div className="mx-auto max-w-maxContent px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C45D1B]">
                Recommended
              </p>

              <h2 className="text-2xl font-bold text-[#29231F] sm:text-4xl">
                Top Courses

                {differentCategoryName && (
                  <>
                    {" "}
                    in{" "}
                    <span className="text-[#C45D1B]">
                      {differentCategoryName}
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-3 text-sm text-[#756B63] sm:text-base">
                Explore courses learners are enjoying right now.
              </p>
            </div>

            <div className="min-w-0">
              {differentCourses.length > 0 ? (
                <CourseSlider
                  Courses={differentCourses}
                />
              ) : (
                <div className="rounded-2xl border border-[#EEDFD2] bg-white py-16 text-center">
                  <p className="text-xl font-semibold text-[#29231F]">
                    No courses found
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FREQUENTLY BOUGHT */}
        <section className="mx-auto max-w-maxContent px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C45D1B]">
              Learners' choice
            </p>

            <h2 className="text-2xl font-bold text-[#29231F] sm:text-4xl">
              Frequently Bought
            </h2>

            <p className="mt-3 text-sm text-[#756B63] sm:text-base">
              Popular courses that students often learn together.
            </p>
          </div>

          <div>
            {mostSellingCourses.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {mostSellingCourses
                  .slice(0, 6)
                  .map((course, index) => (
                    <Course_Card
                      course={course}
                      key={course?._id || index}
                    />
                  ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#EEDFD2] bg-white py-16 text-center">
                <p className="text-xl font-semibold text-[#29231F]">
                  No courses found
                </p>
              </div>
            )}
          </div>
        </section>

        {/* REVIEWS */}
        <section className="mx-auto max-w-maxContent px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] py-10 sm:py-12">
            <div className="px-4 text-center sm:px-5">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47721]/15">
                <MdOutlineRateReview className="text-3xl text-[#FF9A52]" />
              </div>

              <h2 className="text-2xl font-bold text-[#FFF7F0] sm:text-4xl">
                Reviews from other learners
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9A99C] sm:text-base">
                See what other students think about their learning
                experience.
              </p>
            </div>

            <div className="mt-8">
              <ReviewSlider />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Catalog
