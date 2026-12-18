
import { useMemo, useState } from "react"
import { Chart, registerables } from "chart.js"
import { Pie } from "react-chartjs-2"
import {
  FiBarChart2,
  FiUsers,
  FiTrendingUp,
  FiDollarSign,
} from "react-icons/fi"

Chart.register(...registerables)

export default function InstructorChart({ courses = [] }) {
  const [currChart, setCurrChart] = useState("students")

  // Generate stable colors
  const chartColors = useMemo(() => {
    const colors = [
      "#F47721",
      "#FF9A52",
      "#C45D1B",
      "#E8A16B",
      "#D98B55",
      "#F5C49D",
      "#A85A2A",
      "#F2B27F",
      "#D97736",
      "#B96B3B",
    ]

    return courses.map(
      (_, index) => colors[index % colors.length]
    )
  }, [courses])

  // Total students
  const totalStudents = useMemo(() => {
    return courses.reduce(
      (total, course) =>
        total + Number(course?.totalStudentsEnrolled || 0),
      0
    )
  }, [courses])

  // Total income
  const totalIncome = useMemo(() => {
    return courses.reduce(
      (total, course) =>
        total + Number(course?.totalAmountGenerated || 0),
      0
    )
  }, [courses])

  // Students Chart
  const chartDataStudents = {
    labels: courses.map(
      (course) => course?.courseName || "Untitled Course"
    ),

    datasets: [
      {
        data: courses.map(
          (course) =>
            Number(course?.totalStudentsEnrolled || 0)
        ),

        backgroundColor: chartColors,
        borderColor: "#352D27",
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  }

  // Income Chart
  const chartIncomeData = {
    labels: courses.map(
      (course) => course?.courseName || "Untitled Course"
    ),

    datasets: [
      {
        data: courses.map(
          (course) =>
            Number(course?.totalAmountGenerated || 0)
        ),

        backgroundColor: chartColors,
        borderColor: "#352D27",
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  }

  // Chart Options
  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          color: "#E8DCD2",
          padding: 18,
          usePointStyle: true,
          pointStyle: "circle",

          font: {
            size: 11,
            weight: "500",
          },
        },
      },

      tooltip: {
        backgroundColor: "#29231F",
        borderColor: "#51463E",
        borderWidth: 1,
        padding: 12,
        titleColor: "#FFF7F0",
        bodyColor: "#E8DCD2",
        displayColors: true,

        callbacks: {
          label: function (context) {
            const label = context.label || ""
            const value = context.raw || 0

            if (currChart === "income") {
              return `${label}: ₹${Number(value).toLocaleString(
                "en-IN"
              )}`
            }

            return `${label}: ${Number(value).toLocaleString(
              "en-IN"
            )} students`
          },
        },
      },
    },
  }

  // Empty State
  if (!courses || courses.length === 0) {
    return (
      <div className="flex min-h-[420px] flex-1 flex-col items-center justify-center rounded-2xl border border-[#51463E] bg-[#352D27] p-5 text-center sm:p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#29231F] text-[#FF9A52]">
          <FiBarChart2 className="text-3xl" />
        </div>

        <h2 className="mt-5 text-lg font-semibold text-[#FFF7F0]">
          No Course Data
        </h2>

        <p className="mt-2 max-w-[300px] text-sm leading-6 text-[#B9A99C]">
          Create and publish a course to see your student and
          income analytics here.
        </p>
      </div>
    )
  }

  // UI
  return (
    <div className="flex min-h-[520px] flex-1 flex-col overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_15px_50px_rgba(41,35,31,0.18)]">

      {/* Top Accent */}
      <div className="h-1 w-full bg-[#F47721]" />

      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-[#51463E] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">

        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#29231F] text-[#FF9A52]">
            <FiBarChart2 className="text-xl" />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF9A52]">
              Analytics
            </p>

            <h2 className="mt-1 text-lg font-bold text-[#FFF7F0] sm:text-xl">
              Course Performance
            </h2>
          </div>
        </div>

        {/* Toggle */}
        <div className="flex w-full rounded-2xl border border-[#51463E] bg-[#29231F] p-1 sm:w-auto">
          <button
            type="button"
            onClick={() => setCurrChart("students")}
            className={`
              flex flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 sm:flex-none sm:px-4
              ${
                currChart === "students"
                  ? "bg-[#F47721] text-white shadow-sm"
                  : "text-[#B9A99C] hover:text-[#FFF7F0]"
              }
            `}
          >
            <FiUsers />
            Students
          </button>

          <button
            type="button"
            onClick={() => setCurrChart("income")}
            className={`
              flex flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 sm:flex-none sm:px-4
              ${
                currChart === "income"
                  ? "bg-[#F47721] text-white shadow-sm"
                  : "text-[#B9A99C] hover:text-[#FFF7F0]"
              }
            `}
          >
            <FiDollarSign />
            Income
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 p-4 pb-2 sm:gap-4 sm:p-6 sm:pb-2">

        {/* Students */}
        <div className="min-w-0 rounded-2xl border border-[#51463E] bg-[#29231F] p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2 text-[#B9A99C]">
            <FiUsers />
            <span className="text-xs font-medium sm:text-sm">
              Total Students
            </span>
          </div>

          <p className="mt-2 break-words text-xl font-bold text-[#FFF7F0] sm:text-2xl">
            {totalStudents.toLocaleString("en-IN")}
          </p>
        </div>

        {/* Income */}
        <div className="min-w-0 rounded-2xl border border-[#51463E] bg-[#29231F] p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2 text-[#B9A99C]">
            <FiTrendingUp />
            <span className="text-xs font-medium sm:text-sm">
              Total Income
            </span>
          </div>

          <p className="mt-2 break-words text-xl font-bold text-[#FF9A52] sm:text-2xl">
            ₹{totalIncome.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="relative min-h-[340px] flex-1 px-3 pb-6 pt-4 sm:px-6 sm:pt-5">
        <Pie
          data={
            currChart === "students"
              ? chartDataStudents
              : chartIncomeData
          }
          options={options}
        />
      </div>
    </div>
  )
}
