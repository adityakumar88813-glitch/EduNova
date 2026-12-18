
import React from "react";

const Stats = [
  { count: "50K", label: "Active Students" },
  { count: "10+", label: "Mentors" },
  { count: "100+", label: "Courses" },
  { count: "70+", label: "Awards" },
];

const StatsComponent = () => {
  return (
    <section className="w-full">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Stats.map((data, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center rounded-2xl border border-[#EEDFD2] bg-[#FFF7F0] px-4 py-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-100 sm:py-9"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-[#E87524] sm:text-4xl lg:text-5xl">
              {data.count}
            </h2>

            <p className="mt-3 text-sm font-semibold text-[#756B63] sm:text-base">
              {data.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsComponent;
