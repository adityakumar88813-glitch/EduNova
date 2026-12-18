
import React from "react";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiCheckCircle,
  FiCompass,
  FiTarget,
  FiTrendingUp,
  FiArrowUpRight,
} from "react-icons/fi";

const LearningGridArray = [
  {
    order: -1,
    heading: "World-Class Learning for",
    highlightText: "Anyone, Anywhere",
    description:
      "Discover new ideas, develop practical skills, and learn at your own pace with EduNova.",
    BtnText: "Explore Courses",
    BtnLink: "/catalog",
  },
  {
    order: 1,
    icon: FiTarget,
    heading: "Industry-Relevant Skills",
    description:
      "Explore useful concepts and develop skills that can support your academic and professional goals.",
  },
  {
    order: 2,
    icon: FiBookOpen,
    heading: "Learn at Your Pace",
    description:
      "Study course material on your schedule and revisit what you have learned whenever you need to.",
  },
  {
    order: 3,
    icon: FiCheckCircle,
    heading: "Track Your Progress",
    description:
      "Keep working toward your learning goals and build confidence as you complete your courses.",
  },
  {
    order: 4,
    icon: FiCompass,
    heading: "Discover New Topics",
    description:
      "Explore different subjects, find new interests, and choose the learning path that suits you.",
  },
  {
    order: 5,
    icon: FiTrendingUp,
    heading: "Keep Moving Forward",
    description:
      "Turn consistent practice into progress and continue building your knowledge over time.",
  },
];

const LearningGrid = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {LearningGridArray.map((card, index) => {
        if (card.order < 0) {
          return (
            <div
              key={card.order}
              className="flex min-h-[300px] flex-col justify-center rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] p-7 sm:p-8 xl:col-span-2 xl:row-span-2 xl:p-10"
            >
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#E87524]">
                  Why EduNova?
                </p>

                <h3 className="mt-6 text-3xl font-extrabold leading-tight text-[#29231F] sm:text-4xl lg:text-5xl">
                  {card.heading}{" "}
                  <span className="text-[#E87524]">
                    {card.highlightText}
                  </span>
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#756B63] sm:text-base">
                  {card.description}
                </p>

                <div className="mt-7">
                  <Link
                    to={card.BtnLink}
                    className="group inline-flex items-center gap-3 rounded-xl bg-[#F47721] px-6 py-3.5 font-bold text-white shadow-md shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#E56513]"
                  >
                    {card.BtnText}
                    <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>
            </div>
          );
        }

        const Icon = card.icon;

        return (
          <article
            key={card.order}
            className="group flex min-h-[260px] flex-col rounded-2xl border border-[#EEDFD2] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100 sm:p-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#E87524] transition duration-300 group-hover:bg-[#F47721] group-hover:text-white">
              <Icon size={23} />
            </div>

            <h3 className="mt-7 text-lg font-bold text-[#29231F] sm:text-xl">
              {card.heading}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#756B63]">
              {card.description}
            </p>

            <div className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-[#C45D1B]">
              <span className="h-px w-5 bg-[#E87524] transition-all group-hover:w-9" />
              Learn and grow
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default LearningGrid;
