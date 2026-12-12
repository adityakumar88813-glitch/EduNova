import React from "react";
import {
  FiBookOpen,
  FiCheckCircle,
  FiCompass,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";
import HighlightText from "../../../components/core/HomePage/HighlightText";
import CTAButton from "../../../components/core/HomePage/Button";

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
    color: "text-cyan-300",
  },
  {
    order: 2,
    icon: FiBookOpen,
    heading: "Learn at Your Pace",
    description:
      "Study course material on your schedule and revisit what you have learned whenever you need to.",
    color: "text-violet-300",
  },
  {
    order: 3,
    icon: FiCheckCircle,
    heading: "Track Your Progress",
    description:
      "Keep working toward your learning goals and build confidence as you complete your courses.",
    color: "text-emerald-300",
  },
  {
    order: 4,
    icon: FiCompass,
    heading: "Discover New Topics",
    description:
      "Explore different subjects, find new interests, and choose the learning path that suits you.",
    color: "text-amber-300",
  },
  {
    order: 5,
    icon: FiTrendingUp,
    heading: "Keep Moving Forward",
    description:
      "Turn consistent practice into progress and continue building your knowledge over time.",
    color: "text-pink-300",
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
              className="relative flex min-h-[300px] flex-col justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-richblack-800 via-richblack-900 to-richblack-800 p-7 sm:p-8 xl:col-span-2 xl:row-span-2 xl:p-10"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="relative">
                <span className="inline-block rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Why EduNova?
                </span>

                <h3 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  {card.heading}{" "}
                  <HighlightText text={card.highlightText} />
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-richblack-300 sm:text-base">
                  {card.description}
                </p>

                <div className="mt-7 w-fit">
                  <CTAButton active={true} linkto={card.BtnLink}>
                    {card.BtnText}
                  </CTAButton>
                </div>
              </div>
            </div>
          );
        }

        const Icon = card.icon;

        return (
          <article
            key={card.order}
            className={`group relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl sm:p-7 ${
              index % 2 === 0 ? "bg-richblack-800" : "bg-richblack-900"
            }`}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/[0.025] blur-2xl transition duration-300 group-hover:bg-white/[0.06]" />

            <div className="relative flex items-center justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-richblack-700 ${card.color}`}
              >
                <Icon size={23} />
              </div>
              <span className="text-xs font-semibold tracking-widest text-richblack-500">
                0{card.order}
              </span>
            </div>

            <h3 className="relative mt-7 text-lg font-semibold text-richblack-5 sm:text-xl">
              {card.heading}
            </h3>

            <p className="relative mt-3 text-sm leading-7 text-richblack-300">
              {card.description}
            </p>

            <div
              className={`relative mt-auto flex items-center gap-2 pt-5 text-xs font-semibold ${card.color}`}
            >
              <span className="h-px w-5 bg-current transition-all group-hover:w-9" />
              Learn and grow
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default LearningGrid;
