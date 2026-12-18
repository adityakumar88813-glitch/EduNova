
import { useEffect, useState } from "react";
import ProgressBar from "@ramonak/react-progress-bar";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getUserEnrolledCourses } from "../../../services/operations/profileAPI";

export default function EnrolledCourses() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [enrolledCourses, setEnrolledCourses] = useState(null);

  const getEnrolledCourses = async () => {
    try {
      const res = await getUserEnrolledCourses(token);

      setEnrolledCourses(res);
    } catch (error) {
      console.log("Could not fetch enrolled courses.");
    }
  };

  useEffect(() => {
    getEnrolledCourses();
  }, []);

  console.log(enrolledCourses);

  return (
    <div className="w-full min-w-0">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
          Enrolled Courses
        </h1>
        <p className="mt-2 text-sm text-[#756B63]">
          Continue learning and track your course progress.
        </p>
      </div>

      {/* Loading State */}
      {!enrolledCourses ? (
        <div className="grid min-h-[calc(100vh-12rem)] place-items-center">
          <div className="spinner"></div>
        </div>
      ) : !enrolledCourses.length ? (
        /* Empty State */
        <div className="grid min-h-[250px] place-items-center rounded-2xl border border-[#EEDFD2] bg-white p-6 text-center shadow-sm">
          <div>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F9EBDD]">
              <BiDotsVerticalRounded
                size={26}
                className="text-[#C45D1B]"
              />
            </div>

            <h2 className="text-lg font-semibold text-[#29231F]">
              No Courses Yet
            </h2>

            <p className="mt-2 text-sm text-[#756B63]">
              You have not enrolled in any course yet.
            </p>
          </div>
        </div>
      ) : (
        /* Enrolled Courses */
        <div className="my-6 w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-sm">
          {/* Table Header */}
          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(100px,0.8fr)_minmax(140px,1fr)] gap-4 border-b border-[#51463E] bg-[#29231F] px-5 py-4 text-sm font-semibold text-[#E8DCD2] md:grid md:px-6">
            <p>Course Name</p>
            <p>Duration</p>
            <p>Progress</p>
          </div>

          {/* Course List */}
          <div className="divide-y divide-[#51463E]">
            {enrolledCourses.map((course, i, arr) => (
              <div
                className={`grid grid-cols-1 gap-4 p-4 transition-colors duration-200 hover:bg-[#40362F] sm:p-5 md:grid-cols-[minmax(0,2fr)_minmax(100px,0.8fr)_minmax(140px,1fr)] md:items-center md:gap-4 md:px-6 ${
                  i === arr.length - 1 ? "" : ""
                }`}
                key={i}
              >
                {/* Course Details */}
                <div
                  className="flex min-w-0 cursor-pointer items-center gap-3 sm:gap-4"
                  onClick={() => {
                    navigate(
                      `/view-course/${course?._id}/section/${course?.courseContent?.[0]?._id}/sub-section/${course?.courseContent?.[0]?.subSection?.[0]?._id}`
                    );
                  }}
                >
                  <img
                    src={course.thumbnail}
                    alt="course_img"
                    className="h-16 w-24 shrink-0 rounded-2xl border border-[#51463E] object-cover sm:h-[72px] sm:w-28"
                  />

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <p className="line-clamp-2 font-semibold text-[#FFF7F0]">
                      {course.courseName}
                    </p>

                    <p className="line-clamp-2 text-xs leading-5 text-[#B9A99C]">
                      {course.courseDescription.length > 50
                        ? `${course.courseDescription.slice(0, 50)}...`
                        : course.courseDescription}
                    </p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center justify-between text-sm md:block">
                  <p className="text-xs font-medium text-[#B9A99C] md:hidden">
                    Duration
                  </p>
                  <p className="text-sm text-[#E8DCD2]">
                    {course?.totalDuration}
                  </p>
                </div>

                {/* Progress */}
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-[#B9A99C] md:hidden">
                      Progress
                    </p>
                    <p className="text-sm font-semibold text-[#FF9A52]">
                      {course.progressPercentage || 0}%
                    </p>
                  </div>

                  <ProgressBar
                    completed={course.progressPercentage || 0}
                    height="8px"
                    isLabelVisible={false}
                    bgColor="#F47721"
                    baseBgColor="#51463E"
                    borderRadius="8px"
                    isRTL={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
