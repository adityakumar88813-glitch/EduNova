
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCode,
  FaPlay,
  FaRocket,
  FaGraduationCap,
  FaCheckCircle,
  FaTerminal,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

import HighlightText from "../components/core/HomePage/HighlightText";
import CTAButton from "../components/core/HomePage/Button";
import CodeBlocks from "../components/core/HomePage/CodeBlocks";
import LearingLanguageSection from "../components/core/HomePage/LearingLanguageSection";
import TimelineSection from "../components/core/HomePage/TimelineSection";
import InstructorSection from "../components/InstructorSection";
import Banner from "../assets/Banner.mp4";
import Footer from "../components/common/Footer";
import ExploreMore from "../components/core/HomePage/ExploreMore";
import ReviewSlider from "../components/common/ReviewSlider";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const Home = () => {
  return (
    <main className="w-full overflow-hidden bg-white text-[#292524]">

      {/* ================= HERO SECTION ================= */}

      <section className="relative isolate overflow-hidden bg-[#fff4eb]">

        {/* Background design */}

        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#f6c9ae]/40 blur-[100px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#f4d8c8]/50 blur-[100px]" />

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#c8a998_0.7px,transparent_0.7px)] [background-size:25px_25px] opacity-20" />

        <div className="mx-auto w-11/12 max-w-[1200px]">

          <div className="grid min-h-[650px] items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">

            {/* LEFT CONTENT */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
              className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left"
            >

              <motion.div variants={fadeUp}>
                <Link
                  to="/signup"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#ead6c9] bg-white/90 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition duration-300 hover:border-[#f97316] hover:shadow-md"
                >
                  <HiSparkles className="text-lg text-[#f97316]" />
                  <span>Learn without limits</span>
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-8 max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#202020] sm:text-5xl md:text-6xl lg:text-[60px]"
              >
                Your next chapter
                <br />
                starts with{" "}
                <span className="relative inline-block text-[#e87532]">
                  learning.
                  <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-[#f97316]/30" />
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8"
              >
                Build real-world skills, write your first line of code, and
                prepare for the future with courses designed to help you grow.
              </motion.p>

              {/* BUTTONS */}

              <motion.div
                variants={fadeUp}
                className="mt-8 flex w-full flex-col items-center gap-5 sm:w-auto sm:flex-row"
              >

                <Link
                  to="/signup"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#292524] bg-[#f97316] px-7 py-4 font-semibold text-white shadow-[0_4px_0_#292524] transition duration-300 hover:-translate-y-1 hover:bg-[#ea580c] hover:shadow-[0_6px_0_#292524] sm:w-auto"
                >
                  Start learning
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/login"
                  className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-[#292524] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#f97316] hover:bg-[#fffaf6] sm:w-auto"
                >
                  <FaPlay className="text-xs text-[#f97316]" />
                  Explore EduNova
                </Link>

              </motion.div>

              {/* FEATURES */}

              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-600 lg:justify-start"
              >

                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#e87532]" />
                  Learn at your pace
                </span>

                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#e87532]" />
                  Practice by doing
                </span>

              </motion.div>

            </motion.div>

            {/* RIGHT CODING VISUAL */}

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="relative mx-auto w-full max-w-[540px]"
            >

              <div className="absolute inset-8 rounded-full bg-[#d99b78]/30 blur-[90px]" />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 overflow-hidden rounded-2xl border border-[#33343a] bg-[#17191f] shadow-2xl shadow-black/20"
              >

                {/* EDITOR HEADER */}

                <div className="flex items-center justify-between border-b border-white/10 bg-[#22242b] px-4 py-4 sm:px-6">

                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ff605c]" />
                    <span className="h-3 w-3 rounded-full bg-[#ffbd44]" />
                    <span className="h-3 w-3 rounded-full bg-[#00ca4e]" />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <FaCode className="text-orange-400" />
                    learning.jsx
                  </div>

                  <FaTerminal className="text-gray-400" />

                </div>

                {/* CODE */}

                <div className="p-5 sm:p-8">

                  <div className="mb-5 flex items-center gap-2 text-sm text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    Your learning journey
                  </div>

                  <pre className="overflow-x-auto text-left text-xs leading-7 sm:text-sm sm:leading-8">
                    <code>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-cyan-300">developer</span> = {"{"}
                      {"\n"}
                      {"  "}
                      <span className="text-blue-300">name</span>:{" "}
                      <span className="text-amber-300">"Future You"</span>,
                      {"\n"}
                      {"  "}
                      <span className="text-blue-300">skills</span>: [
                      {"\n"}
                      {"    "}
                      <span className="text-amber-300">"Problem Solving"</span>,
                      {"\n"}
                      {"    "}
                      <span className="text-amber-300">"Web Development"</span>,
                      {"\n"}
                      {"    "}
                      <span className="text-amber-300">"DSA"</span>
                      {"\n"}
                      {"  "}],
                      {"\n"}
                      {"  "}
                      <span className="text-blue-300">mindset</span>:{" "}
                      <span className="text-amber-300">"Keep Growing"</span>
                      {"\n"}
                      {"};"}
                      {"\n\n"}
                      <span className="text-gray-500">
                        // Small steps. Real progress.
                      </span>
                      {"\n"}
                      <span className="text-cyan-300">developer</span>.
                      <span className="text-green-400">startLearning</span>();
                    </code>
                  </pre>

                  {/* BOTTOM CARD */}

                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.06] p-4">

                    <div className="flex items-center justify-between gap-3">

                      <div>
                        <p className="text-sm font-semibold text-white">
                          Ready to build something?
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Your journey starts here.
                        </p>
                      </div>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-orange-400">
                        <FaRocket />
                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>

              {/* FLOATING SKILL CARD */}

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-3 top-16 z-20 hidden rounded-xl border border-gray-200 bg-white p-4 shadow-xl sm:block md:-left-8"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff1e7] text-[#e87532]">
                    <FaGraduationCap className="text-xl" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Learn something new
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      One lesson at a time
                    </p>
                  </div>

                </div>

              </motion.div>

              {/* FLOATING PROGRESS CARD */}

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 right-0 z-20 rounded-xl border border-gray-200 bg-white p-4 shadow-xl sm:-right-4"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <FaCheckCircle className="text-xl" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Keep progressing
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Practice. Build. Repeat.
                    </p>
                  </div>

                </div>

              </motion.div>

            </motion.div>

          </div>

          {/* VIDEO SECTION */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="pb-20 sm:pb-24"
          >

            <div className="mb-7 text-center">

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#e87532]">
                Welcome to EduNova
              </p>

              <h2 className="mt-3 text-2xl font-bold text-[#202020] sm:text-3xl">
                Turn curiosity into capability
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                Learn new skills, explore new possibilities, and build
                something meaningful.
              </p>

            </div>

            <div className="mx-auto max-w-[1050px] overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">

              <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-100">

                <video
                  className="h-full w-full object-cover"
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  <source src={Banner} type="video/mp4" />
                </video>

              </div>

            </div>

          </motion.div>

          {/* CODE BLOCK 1 */}

          <div className="w-full pb-12">

            <CodeBlocks
              position="lg:flex-row"
              heading={
                <div className="text-3xl font-semibold leading-tight text-[#202020] sm:text-4xl">
                  Unlock Your{" "}
                  <HighlightText text="coding potential" /> with our courses
                </div>
              }
              subheading="Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
              ctabtn1={{
                btnText: "Try it yourself",
                linkto: "/signup",
                active: true,
              }}
              ctabtn2={{
                btnText: "Learn More",
                linkto: "/login",
                active: false,
              }}
              codeblock={`<!DOCTYPE html>
<html>
<head>
<title>Example</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>Header</header>
<nav>
<a href="/">One</a>
<a href="/">Two</a>
<a href="/">Three</a>
</nav>
</body>`}
             codeColor="text-yellow-200"
            />

          </div>

          {/* CODE BLOCK 2 */}

          <div className="w-full pb-16">

            <CodeBlocks
              position="lg:flex-row-reverse"
              heading={
                <div className="text-3xl font-semibold leading-tight text-[#202020] sm:text-4xl">
                  Start <HighlightText text="coding in seconds" />
                </div>
              }
              subheading="Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."
              ctabtn1={{
                btnText: "Continue Lesson",
                linkto: "/signup",
                active: true,
              }}
              ctabtn2={{
                btnText: "Learn More",
                linkto: "/login",
                active: false,
              }}
              codeblock={`<!DOCTYPE html>
<html>
<head>
<title>Example</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>Header</header>
<nav>
<a href="/">One</a>
<a href="/">Two</a>
<a href="/">Three</a>
</nav>
</body>`}
              codeColor="text-yellow-200"
            />

          </div>

        </div>

        {/* EXPLORE MORE */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mt-4 translate-y-8 px-4 sm:translate-y-12"
        >
          <ExploreMore />
        </motion.div>

      </section>

      {/* ================= SKILLS SECTION ================= */}

      <section className="relative overflow-hidden bg-[#f7f7f6] text-[#292524]">

        {/* CATALOG CTA */}

        <div className="relative overflow-hidden bg-[#f1ded2]">

          <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#e9b99e]/40 blur-[80px]" />

          <div className="mx-auto flex min-h-[280px] w-11/12 max-w-maxContent flex-col items-center justify-center gap-7 py-12">

            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b65a28]">
                Start your journey
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#292524] sm:text-4xl">
                Discover your next skill
              </h2>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

              <Link
                to="/signup"
                className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[#292524] bg-[#f97316] px-7 py-4 font-semibold text-white shadow-[0_4px_0_#292524] transition hover:-translate-y-1 hover:bg-[#ea580c] sm:w-auto"
              >
                Explore Full Catalog
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-900 transition hover:border-[#f97316] hover:bg-[#fffaf6] sm:w-auto"
              >
                Learn More
                <FaArrowRight className="text-[#f97316]" />
              </Link>

            </div>

          </div>

        </div>

        {/* SKILLS INTRO */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mx-auto flex w-11/12 max-w-maxContent flex-col gap-12 py-16 sm:py-24"
        >

          <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:gap-12">

            <motion.div
              variants={fadeUp}
              className="w-full text-3xl font-bold leading-tight text-[#202020] sm:text-4xl lg:w-[48%]"
            >
              Get the skills you need for a{" "}
              <HighlightText text="job that is in demand" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex w-full flex-col items-start gap-7 lg:w-[42%]"
            >

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                The modern world of technology keeps changing. Build
                practical skills, strengthen your foundations, and take the
                next step toward your career goals with EduNova.
              </p>

              <CTAButton active={true} linkto="/signup">
                <div className="flex items-center gap-2">
                  Learn More
                  <FaArrowRight />
                </div>
              </CTAButton>

            </motion.div>

          </div>

        </motion.div>

        {/* TIMELINE */}

        <div className="mx-auto w-11/12 max-w-maxContent pb-16">
          <TimelineSection />
        </div>

        {/* LEARNING LANGUAGES */}

        <div className="mx-auto w-11/12 max-w-maxContent pb-20">
          <LearingLanguageSection />
        </div>

      </section>

      {/* ================= INSTRUCTOR SECTION ================= */}

      <section className="relative overflow-hidden border-t border-gray-200 bg-white text-[#292524]">

        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#fce7d9]/60 blur-[100px]" />

        <div className="relative mx-auto flex w-11/12 max-w-maxContent flex-col items-center gap-16 py-16 sm:py-24">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <InstructorSection />
          </motion.div>

        </div>

      </section>

      {/* ================= REVIEWS SECTION ================= */}

      <section className="relative overflow-hidden bg-[#f5f5f4] py-16 sm:py-24">

        <div className="mx-auto w-11/12 max-w-maxContent">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >

            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[#e87532]">
              Community feedback
            </p>

            <h2 className="mb-4 text-center text-3xl font-bold text-[#202020] sm:text-4xl">
              Reviews from fellow learners
            </h2>

            <p className="mx-auto mb-10 max-w-xl text-center text-sm leading-7 text-gray-500 sm:text-base">
              See what learners say about their experience with EduNova.
            </p>

            <ReviewSlider />

          </motion.div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <Footer />

    </main>
  );
};

export default Home;
