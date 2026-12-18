
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiUsers,
  FiDollarSign,
  FiArrowUpRight,
  FiPlus,
  FiBarChart2,
  FiSun,
} from "react-icons/fi";

import { fetchInstructorCourses } from "../../../../services/operations/courseDetailsAPI";
import { getInstructorData } from "../../../../services/operations/profileAPI";
import InstructorChart from "./InstructorChart";

export default function Instructor() {
  const { token } = useSelector((state) => state?.auth);
  const { user } = useSelector((state) => state?.profile);

  const [loading, setLoading] = useState(false);
  const [instructorData, setInstructorData] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const instructorApiData = await getInstructorData(token);
        const result = await fetchInstructorCourses(token);

        console.log("INSTRUCTOR DATA:", instructorApiData);
        console.log("INSTRUCTOR COURSES:", result);

        if (Array.isArray(instructorApiData)) {
          setInstructorData(instructorApiData);
        }

        if (Array.isArray(result)) {
          setCourses(result);
        }
      } catch (error) {
        console.log("INSTRUCTOR DASHBOARD ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  // TOTAL INCOME
  const totalAmount = instructorData.reduce(
    (acc, curr) => acc + Number(curr?.totalAmountGenerated || 0),
    0
  );

  // TOTAL STUDENTS
  const totalStudents = instructorData.reduce(
    (acc, curr) => acc + Number(curr?.totalStudentsEnrolled || 0),
    0
  );

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center bg-[#FFF7F0]">
        <div className="flex flex-col items-center gap-4">
          <div className="spinner"></div>

          <p className="text-sm text-[#756B63]">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#FFF7F0] px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
      <div className="mx-auto w-full max-w-[1400px]">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C45D1B] sm:text-sm">
              Instructor Dashboard
            </p>

            <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#29231F] sm:text-3xl lg:text-4xl">
              Hi {user?.firstName || "Instructor"}
              <FiSun className="text-[#F47721]" size={26} />
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#756B63] sm:text-base">
              Let's start something new and inspire your students.
            </p>
          </div>

          <Link
            to="/dashboard/add-course"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] sm:w-fit"
          >
            <FiPlus size={18} />
            Create Course
          </Link>
        </div>

        {/* NO COURSES */}
        {courses.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-[#51463E] bg-[#352D27] px-5 py-12 text-center shadow-lg sm:px-8">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#29231F]">
              <FiBookOpen className="text-3xl text-[#FF9A52]" />
            </div>

            <h2 className="text-2xl font-bold text-[#FFF7F0]">
              No courses yet
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#B9A99C]">
              You haven't created any courses yet. Start creating your first
              course and share your knowledge with students.
            </p>

            <Link
              to="/dashboard/add-course"
              className="mt-7 flex items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513]"
            >
              <FiPlus size={18} />
              Create Your First Course
            </Link>
          </div>
        ) : (
          <>
            {/* STAT CARDS */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {/* COURSES */}
              <div className="group rounded-2xl border border-[#51463E] bg-[#352D27] p-5 transition-colors duration-200 hover:border-[#F47721]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-[#B9A99C]">
                      Total Courses
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#FFF7F0]">
                      {courses.length}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                    <FiBookOpen className="text-xl text-[#FF9A52]" />
                  </div>
                </div>

                <p className="mt-5 text-xs text-[#B9A99C]">
                  Your published content
                </p>
              </div>

              {/* STUDENTS */}
              <div className="group rounded-2xl border border-[#51463E] bg-[#352D27] p-5 transition-colors duration-200 hover:border-[#F47721]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-[#B9A99C]">
                      Total Students
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#FFF7F0]">
                      {totalStudents}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                    <FiUsers className="text-xl text-[#FF9A52]" />
                  </div>
                </div>

                <p className="mt-5 text-xs text-[#B9A99C]">
                  Across your courses
                </p>
              </div>

              {/* INCOME */}
              <div className="group rounded-2xl border border-[#51463E] bg-[#352D27] p-5 transition-colors duration-200 hover:border-[#F47721] sm:col-span-2 xl:col-span-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-[#B9A99C]">
                      Total Income
                    </p>

                    <p className="mt-3 break-words text-2xl font-bold text-[#FFF7F0] sm:text-3xl">
                      Rs. {totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                    <FiDollarSign className="text-xl text-[#FF9A52]" />
                  </div>
                </div>

                <p className="mt-5 text-xs text-[#B9A99C]">
                  Total earnings
                </p>
              </div>
            </div>

            {/* ANALYTICS + STATISTICS */}
            <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">

              {/* CHART */}
              <div className="min-w-0 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27]">
                <div className="flex items-center gap-3 border-b border-[#51463E] px-4 py-4 sm:px-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                    <FiBarChart2 className="text-xl text-[#FF9A52]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#B9A99C]">
                      Analytics
                    </p>

                    <h2 className="mt-1 text-base font-bold text-[#FFF7F0] sm:text-lg">
                      Course Performance
                    </h2>
                  </div>
                </div>

                <div className="min-h-[350px] p-3 sm:p-6">
                  {totalAmount > 0 || totalStudents > 0 ? (
                    <InstructorChart courses={instructorData} />
                  ) : (
                    <div className="flex h-[300px] flex-col items-center justify-center text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#29231F]">
                        <FiBarChart2 className="text-2xl text-[#FF9A52]" />
                      </div>

                      <p className="text-lg font-bold text-[#FFF7F0]">
                        Not enough data
                      </p>

                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#B9A99C]">
                        More student enrollments and course activity are
                        required to visualize your performance.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* STATISTICS */}
              <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-5 sm:p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                    <FiBarChart2 className="text-xl text-[#FF9A52]" />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#B9A99C]">
                      Overview
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-[#FFF7F0]">
                      Statistics
                    </h2>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="border-b border-[#51463E] pb-5">
                    <p className="text-sm text-[#B9A99C]">
                      Total Courses
                    </p>

                    <p className="mt-2 text-2xl font-bold text-[#FFF7F0]">
                      {courses.length}
                    </p>
                  </div>

                  <div className="border-b border-[#51463E] pb-5">
                    <p className="text-sm text-[#B9A99C]">
                      Total Students
                    </p>

                    <p className="mt-2 text-2xl font-bold text-[#FFF7F0]">
                      {totalStudents}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#B9A99C]">
                      Total Income
                    </p>

                    <p className="mt-2 break-words text-2xl font-bold text-[#FF9A52]">
                      Rs. {totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* YOUR COURSES */}
            <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-4 sm:p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#B9A99C]">
                    Learning Content
                  </p>

                  <h2 className="mt-1 text-xl font-bold text-[#FFF7F0] sm:text-2xl">
                    Your Courses
                  </h2>
                </div>

                <Link
                  to="/dashboard/my-courses"
                  className="group flex items-center gap-1 text-sm font-semibold text-[#FF9A52] transition-colors hover:text-[#FFF7F0]"
                >
                  View All
                  <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* COURSES GRID */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {courses.slice(0, 3).map((course) => {
                  const studentCount =
                    course?.studentsEnroled?.length ??
                    course?.studentsEnrolled?.length ??
                    0;

                  return (
                    <Link
                      to={`/courses/${course?._id}`}
                      key={course?._id}
                      className="group overflow-hidden rounded-2xl border border-[#51463E] bg-[#29231F] transition-colors duration-200 hover:border-[#F47721]"
                    >
                      {/* IMAGE */}
                      <div className="aspect-video w-full overflow-hidden bg-[#29231F]">
                        <img
                          src={course?.thumbnail}
                          alt={course?.courseName || "Course thumbnail"}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="p-4">
                        <h3 className="line-clamp-2 min-h-[48px] text-base font-semibold leading-6 text-[#FFF7F0] transition-colors group-hover:text-[#FF9A52]">
                          {course?.courseName || "Untitled Course"}
                        </h3>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#51463E] pt-4">
                          <div className="flex items-center gap-2 text-xs text-[#B9A99C]">
                            <FiUsers />
                            <span>{studentCount} students</span>
                          </div>

                          <p className="text-sm font-bold text-[#FF9A52]">
                            Rs. {course?.price || 0}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
