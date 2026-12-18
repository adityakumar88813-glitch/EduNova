
import React, { useEffect, useState } from "react";
import RatingStars from "../../common/RatingStars";
import GetAvgRating from "../../../utils/avgRating";
import { Link } from "react-router-dom";

const Course_Card = ({ course }) => {
  const [avgReviewCount, setAvgReviewCount] = useState(0);

  useEffect(() => {
    const reviews = Array.isArray(course?.ratingAndReviews)
      ? course.ratingAndReviews
      : [];

    if (reviews.length > 0) {
      setAvgReviewCount(GetAvgRating(reviews));
    } else {
      setAvgReviewCount(0);
    }
  }, [course?.ratingAndReviews]);

  if (!course) return null;

  const reviewCount = Array.isArray(course?.ratingAndReviews)
    ? course.ratingAndReviews.length
    : 0;

  const instructorName = `${course?.instructor?.firstName || ""} ${
    course?.instructor?.lastName || ""
  }`.trim();

  return (
    <Link
      to={`/courses/${course._id}`}
      className="group block w-full"
    >
      <div
        className="
          flex min-h-[420px] w-full flex-col overflow-hidden
          rounded-2xl border border-[#51463E] bg-[#352D27]
          shadow-[0_8px_25px_rgba(41,35,31,0.15)]
          transition-all duration-300
          hover:-translate-y-1 hover:border-[#F47721]
          hover:shadow-[0_15px_35px_rgba(41,35,31,0.25)]
        "
      >
        {/* Image */}
        <div className="relative h-[200px] w-full shrink-0 overflow-hidden bg-[#29231F] sm:h-[220px]">
          <img
            src={course?.thumbnail}
            alt={course?.courseName || "Course thumbnail"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#29231F]/70 via-transparent to-transparent" />

          {/* View Course */}
          <div
            className="
              absolute bottom-4 left-4 translate-y-2
              rounded-lg border border-white/20
              bg-[#29231F]/80 px-3 py-2
              text-xs font-semibold text-[#FFF7F0]
              opacity-0 backdrop-blur-md
              transition-all duration-300
              group-hover:translate-y-0 group-hover:opacity-100
            "
          >
            View Course →
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Course Name */}
          <h3 className="
            line-clamp-2 min-h-[52px]
            text-lg font-bold leading-6 text-[#FFF7F0]
            transition-colors duration-200
            group-hover:text-[#FF9A52]
          ">
            {course?.courseName || "Course Name"}
          </h3>

          {/* Instructor */}
          <p className="mt-3 truncate text-sm text-[#C9BDB2]">
            {instructorName || "Instructor"}
          </p>

          {/* Divider */}
          <div className="my-4 h-px bg-[#51463E]" />

          {/* Rating */}
          <div className="flex min-h-[25px] flex-wrap items-center gap-2">
            <span className="font-bold text-[#FF9A52]">
              {avgReviewCount.toFixed(1)}
            </span>

            <RatingStars
              Review_Count={avgReviewCount}
              Star_Size={17}
            />

            <span className="text-xs text-[#B9A99C]">
              ({reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="mt-auto flex items-end justify-between gap-2 pt-5">
            <div>
              <p className="text-xs text-[#B9A99C]">
                Course price
              </p>

              <p className="mt-1 text-2xl font-bold text-[#FFF7F0]">
                ₹{course?.price || 0}
              </p>
            </div>

            <div
              className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-full bg-[#F47721]
                text-lg font-bold text-white
                transition-all duration-300
                group-hover:translate-x-1 group-hover:bg-[#E56513]
              "
            >
              →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Course_Card;
