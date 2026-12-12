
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
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const About = () => {
  return (
    <div className="overflow-hidden bg-[#080B16] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-20 sm:px-10 lg:px-20 lg:pb-28 lg:pt-28">
        {/* Background effects */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,0.2),_transparent_45%),radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.12),_transparent_40%)]" />

        <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(148,163,184,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.3)_1px,transparent_1px)] [background-size:45px_45px]" />

        <motion.div
          animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 top-10 -z-10 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]"
        />

        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 left-10 -z-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          {/* Hero content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
            >
              <FiZap />
              <span>Learn smarter. Build your future.</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl"
            >
              Your Future.
              <br />
              Your Skills.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Your EduNova.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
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
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40"
              >
                Explore Courses
                <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                to="/signup"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-semibold transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-400/10"
              >
                <FiPlay />
                Start Learning
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400"
            >
              <span className="flex items-center gap-2">
                <FiCode className="text-cyan-300" /> Practical skills
              </span>
              <span className="flex items-center gap-2">
                <FiCpu className="text-violet-300" /> Modern technology
              </span>
              <span className="flex items-center gap-2">
                <FiTarget className="text-pink-300" /> Career focused
              </span>
            </motion.div>
          </motion.div>

          {/* 3D-inspired visual made with Tailwind and Framer Motion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1 }}
            className="relative mx-auto flex min-h-[390px] w-full max-w-lg items-center justify-center sm:min-h-[490px]"
          >
            {/* Orbit rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute h-[290px] w-[290px] rounded-full border border-cyan-300/20 sm:h-[390px] sm:w-[390px]"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute h-[235px] w-[235px] rounded-full border border-dashed border-violet-300/30 sm:h-[320px] sm:w-[320px]"
            />

            <div className="absolute h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl sm:h-72 sm:w-72" />

            {/* Floating orbit icons */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-3 top-12 z-20 rounded-2xl border border-cyan-300/20 bg-slate-900/90 p-4 shadow-2xl shadow-cyan-500/10 sm:left-5 sm:top-16"
            >
              <FiCode className="text-3xl text-cyan-300" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute right-3 top-20 z-20 rounded-2xl border border-violet-300/20 bg-slate-900/90 p-4 shadow-2xl shadow-violet-500/10 sm:right-5 sm:top-24"
            >
              <FiCpu className="text-3xl text-violet-300" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute bottom-12 left-5 z-20 rounded-2xl border border-pink-300/20 bg-slate-900/90 p-4 shadow-2xl shadow-pink-500/10 sm:bottom-16 sm:left-8"
            >
              <FiZap className="text-3xl text-pink-300" />
            </motion.div>

            {/* Central glass card */}
            <motion.div
              animate={{ y: [0, -10, 0], rotateX: [0, 2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-[270px] rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl shadow-violet-950/60 backdrop-blur-xl sm:w-[320px] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 text-2xl text-slate-950 shadow-lg shadow-cyan-500/20">
                  <FiBookOpen />
                </div>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  Keep Growing
                </span>
              </div>

              <h2 className="mt-7 text-2xl font-bold">Welcome to EduNova</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Turn your curiosity into skills that matter.
              </p>

              <div className="mt-7 space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
                      <FiCode />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Build real projects</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Learn by creating
                      </p>
                    </div>
                    <FiArrowUpRight className="text-slate-400" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-violet-400/10 p-2 text-violet-300">
                      <FiGlobe />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Explore new skills</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Learn at your pace
                      </p>
                    </div>
                    <FiArrowUpRight className="text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: ["25%", "85%", "55%", "90%"] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
                />
              </div>
              <p className="mt-2 text-right text-xs text-slate-500">
                Every step moves you forward
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="border-y border-white/5 bg-white/[0.02] px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <Quote />
        </div>
      </section>

      {/* FOUNDING STORY */}
      <section className="px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 to-violet-600/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-3 shadow-2xl">
              <img
                src={FoundingStory}
                alt="The story behind EduNova"
                className="h-[300px] w-full rounded-2xl object-cover sm:h-[420px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-slate-950/85 p-5 backdrop-blur-xl">
                <p className="text-sm font-semibold text-cyan-300">
                  Our purpose
                </p>
                <p className="mt-1 text-lg font-bold">
                  Making learning meaningful.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
              Our Story
            </p>

            <h2 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Learning should open doors,{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                not create barriers.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              EduNova is built around a simple idea: learners deserve an
              accessible and engaging place to discover knowledge, strengthen
              their skills, and work toward their goals.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              We bring learning resources and courses together in one place so
              students can focus on what matters most: learning, practicing,
              and progressing.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.05] p-5">
                <FiTarget className="text-2xl text-cyan-300" />
                <h3 className="mt-3 font-bold">Our Purpose</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Make learning useful and accessible.
                </p>
              </div>

              <div className="rounded-2xl border border-violet-400/15 bg-violet-400/[0.05] p-5">
                <FiZap className="text-2xl text-violet-300" />
                <h3 className="mt-3 font-bold">Our Approach</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Encourage curiosity and growth.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="relative px-5 py-20 sm:px-10 lg:px-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-violet-500/[0.06] to-transparent" />

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-violet-300">
              What Drives Us
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              A better way to{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                grow.
              </span>
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Every learner has potential. We want to help turn that potential
              into progress.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              whileHover={{ y: -8, rotateX: 2 }}
              className="group rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/[0.10] to-slate-900/60 p-8 shadow-xl shadow-cyan-950/20 transition duration-300 sm:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl text-cyan-300 transition duration-300 group-hover:scale-110">
                <FiGlobe />
              </div>
              <h3 className="mt-7 text-2xl font-bold">Our Vision</h3>
              <p className="mt-4 leading-8 text-slate-400">
                To create a learning environment where students can explore
                ideas, discover opportunities, and continuously develop skills
                for an evolving world.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, rotateX: 2 }}
              className="group rounded-3xl border border-violet-300/15 bg-gradient-to-br from-violet-400/[0.10] to-slate-900/60 p-8 shadow-xl shadow-violet-950/20 transition duration-300 sm:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-400/10 text-3xl text-violet-300 transition duration-300 group-hover:scale-110">
                <FiTarget />
              </div>
              <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-slate-400">
                To make the learning journey more engaging by bringing
                structured courses, practical knowledge, and a supportive
                learning experience into one platform.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXISTING PROJECT STATS */}
      <section className="px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
          <StatsComponenet />
        </div>
      </section>

      {/* EXISTING LEARNING GRID */}
      <section className="px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
              The EduNova Experience
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                keep growing.
              </span>
            </h2>
          </div>

          <LearningGrid />
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/40 p-5 sm:p-10 lg:p-14">
          <ContactFormSection />
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-violet-300">
              Learner Feedback
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Learning is better{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                together.
              </span>
            </h2>
          </div>

          <ReviewSlider />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-cyan-950/80 via-slate-900 to-violet-950/80 px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
              Your next chapter starts here
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
              Ready to turn your curiosity into something extraordinary?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              Explore courses, discover new interests, and take the next step
              in your learning journey with EduNova.
            </p>

            <Link
              to="/catalog"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-300 to-blue-500 px-7 py-4 font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40"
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
