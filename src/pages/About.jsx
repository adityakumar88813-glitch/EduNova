
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiCode,
  FiCpu,
  FiArrowUpRight,
  FiPlay,
  FiZap,
  FiTarget,
  FiGlobe,
} from "react-icons/fi";

import FoundingStory from "../assets/FoundingStory.png";
import Footer from "../components/common/Footer";
import ContactFormSection from "../components/core/AboutPage/ContactFormSection";
import LearningGrid from "../components/core/AboutPage/LearningGrid";
import Quote from "../components/core/AboutPage/Quote";
import StatsComponenet from "../components/core/AboutPage/Stats";
import ReviewSlider from "../components/common/ReviewSlider";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const About = () => {
  return (
    <div className="overflow-hidden bg-[#FFF7F0] text-[#29231F]">
      {/* HERO SECTION */}
      <section className="relative px-5 pb-20 pt-20 sm:px-10 lg:px-20 lg:pb-28 lg:pt-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-[#A94D1A]"
            >
              <FiZap />
              Learn smarter. Build your future.
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl"
            >
              Your Future.
              <br />
              Your Skills.
              <br />
              <span className="text-[#E87524]">Your EduNova.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-8 text-[#756B63] sm:text-lg"
            >
              Education should do more than teach you concepts. It should help
              you build real skills, create projects, and become ready for
              opportunities in the real world.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="/catalog"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#F47721] px-6 py-4 font-bold text-white shadow-md shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#E56513]"
              >
                Explore Courses
                <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                to="/signup"
                className="inline-flex items-center gap-3 rounded-xl border border-[#E8D8CB] bg-white px-6 py-4 font-semibold text-[#29231F] transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-50"
              >
                <FiPlay className="text-[#E87524]" />
                Start Learning
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#756B63]"
            >
              <span className="flex items-center gap-2">
                <FiCode className="text-[#E87524]" />
                Practical skills
              </span>
              <span className="flex items-center gap-2">
                <FiCpu className="text-[#E87524]" />
                Modern technology
              </span>
              <span className="flex items-center gap-2">
                <FiTarget className="text-[#E87524]" />
                Career focused
              </span>
            </motion.div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto flex min-h-[390px] w-full max-w-lg items-center justify-center sm:min-h-[490px]"
          >
            <div className="absolute h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

            <div className="relative z-10 w-[270px] rounded-2xl border border-[#343434] bg-[#1D2028] p-6 text-white shadow-2xl shadow-orange-200/50 sm:w-[340px] sm:p-8">
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-400">edunova.js</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-2xl text-white">
                  <FiBookOpen />
                </div>
                <div>
                  <h2 className="font-bold">Welcome to EduNova</h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Your learning journey starts here.
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-5 font-mono text-sm">
                <p className="text-gray-400">
                  <span className="text-orange-400">const</span> future ={" "}
                  <span className="text-green-300">"Your next big idea"</span>;
                </p>
                <p className="text-gray-400">
                  <span className="text-orange-400">skills:</span>
                </p>
                <div className="space-y-2 pl-5 text-green-300">
                  <p>"Problem Solving"</p>
                  <p>"Web Development"</p>
                  <p>"DSA"</p>
                </div>
                <p className="pt-3 text-gray-500">
                  // Small steps. Real progress.
                </p>
                <p className="text-orange-300">
                  developer.startLearning()
                </p>
              </div>

              <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      Ready to build something?
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Start your journey today.
                    </p>
                  </div>
                  <FiArrowUpRight className="text-xl text-orange-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="border-y border-[#EEDFD2] bg-[#F9EBDD] px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <Quote />
        </div>
      </section>

      {/* FOUNDING STORY */}
      <section className="px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionReveal}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E8D8CB] bg-white p-3 shadow-xl shadow-orange-100">
              <img
                src={FoundingStory}
                alt="The story behind EduNova"
                className="h-[300px] w-full rounded-2xl object-cover sm:h-[420px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-lg backdrop-blur-md">
                <p className="text-sm font-semibold text-[#E87524]">
                  Our purpose
                </p>
                <p className="mt-1 text-lg font-bold text-[#29231F]">
                  Making learning meaningful.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionReveal}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#E87524]">
              Our Story
            </p>

            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Learning should open doors,{" "}
              <span className="text-[#E87524]">not create barriers.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#756B63]">
              EduNova is built around a simple idea: learners deserve an
              accessible and engaging place to discover knowledge, strengthen
              their skills, and work toward their goals.
            </p>

            <p className="mt-4 leading-8 text-[#756B63]">
              We bring learning resources and courses together in one place so
              students can focus on what matters most: learning, practicing,
              and progressing.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm">
                <FiTarget className="text-2xl text-[#E87524]" />
                <h3 className="mt-3 font-bold">Our Purpose</h3>
                <p className="mt-2 text-sm leading-6 text-[#756B63]">
                  Make learning useful and accessible.
                </p>
              </div>

              <div className="rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm">
                <FiZap className="text-2xl text-[#E87524]" />
                <h3 className="mt-3 font-bold">Our Approach</h3>
                <p className="mt-2 text-sm leading-6 text-[#756B63]">
                  Encourage curiosity and growth.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionReveal}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E87524]">
              What Drives Us
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              A better way to <span className="text-[#E87524]">grow.</span>
            </h2>
            <p className="mt-5 leading-7 text-[#756B63]">
              Every learner has potential. We want to help turn that potential
              into progress.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[#EEDFD2] bg-white p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-orange-100 sm:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-[#E87524]">
                <FiGlobe />
              </div>
              <h3 className="mt-7 text-2xl font-bold">Our Vision</h3>
              <p className="mt-4 leading-8 text-[#756B63]">
                To create a learning environment where students can explore
                ideas, discover opportunities, and continuously develop skills
                for an evolving world.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[#EEDFD2] bg-white p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-orange-100 sm:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-[#E87524]">
                <FiTarget />
              </div>
              <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-[#756B63]">
                To make the learning journey more engaging by bringing
                structured courses, practical knowledge, and a supportive
                learning experience into one platform.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROJECT STATS */}
      <section className="px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#EEDFD2] bg-white p-6 shadow-sm sm:p-10">
          <StatsComponenet />
        </div>
      </section>

      {/* LEARNING GRID */}
      <section className="px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionReveal}
            className="mb-12 text-center"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E87524]">
              The EduNova Experience
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Everything you need to{" "}
              <span className="text-[#E87524]">keep growing.</span>
            </h2>
          </motion.div>

          <LearningGrid />
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm sm:p-10 lg:p-14">
          <ContactFormSection />
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionReveal}
            className="mb-12 text-center"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E87524]">
              Learner Feedback
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Learning is better{" "}
              <span className="text-[#E87524]">together.</span>
            </h2>
          </motion.div>

          <ReviewSlider />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl rounded-2xl border border-orange-200 bg-[#F9EBDD] px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E87524]">
              Your next chapter starts here
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              Ready to turn your curiosity into something extraordinary?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#756B63]">
              Explore courses, discover new interests, and take the next step
              in your learning journey with EduNova.
            </p>

            <Link
              to="/catalog"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#F47721] px-7 py-4 font-bold text-white shadow-md shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#E56513]"
            >
              Explore Courses <FiArrowUpRight />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
