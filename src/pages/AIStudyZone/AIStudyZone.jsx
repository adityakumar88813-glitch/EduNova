
import React, { useState } from "react";
import {
  FiMessageCircle,
  FiFileText,
  FiHelpCircle,
  FiCalendar,
  FiBookOpen,
} from "react-icons/fi";

import DoubtSolver from "./DoubtSolver";
import PDFNotes from "./PDFNotes";
import QuizGenerator from "./QuizGenerator";
import StudyPlanner from "./StudyPlanner";

const AIStudyZone = () => {
  const [activeTab, setActiveTab] = useState("doubt");

  const menuItems = [
    {
      id: "doubt",
      name: "AI Doubt Solver",
      icon: FiMessageCircle,
      description: "Ask questions and learn",
    },
    {
      id: "pdf",
      name: "PDF Notes Generator",
      icon: FiFileText,
      description: "Convert PDFs into notes",
    },
    {
      id: "quiz",
      name: "AI Quiz Generator",
      icon: FiHelpCircle,
      description: "Test your knowledge",
    },
    {
      id: "planner",
      name: "AI Study Planner",
      icon: FiCalendar,
      description: "Plan your exam preparation",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF7F0] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1500px]">

        {/* Header */}
        <div className="mb-7">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EEDFD2] bg-white">
            <FiBookOpen className="text-xl text-[#F47721]" />
          </div>

          <h1 className="text-2xl font-bold text-[#29231F] sm:text-3xl">
            AI Study Zone
          </h1>

          <p className="mt-2 text-sm text-[#756B63] sm:text-base">
            Your personal AI-powered learning workspace.
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:gap-6">

          {/* Internal Sidebar */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-3 shadow-sm sm:p-4">

              <p className="mb-4 px-2 text-xs font-bold uppercase tracking-wider text-[#B9A99C]">
                Learning Tools
              </p>

              <div className="flex flex-row gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex min-w-[145px] flex-1 items-center rounded-2xl p-3 text-left transition-colors duration-200 lg:w-full lg:min-w-0 ${
                        isActive
                          ? "bg-[#F47721] text-white shadow-md"
                          : "text-[#B9A99C] hover:bg-[#29231F] hover:text-[#FF9A52]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? "bg-white/15"
                            : "bg-[#29231F]"
                        }`}>
                          <Icon className="text-lg" />
                        </div>

                        <div className="min-w-0">
                          <p className="whitespace-nowrap text-xs font-semibold sm:text-sm">
                            {item.name}
                          </p>

                          <p
                            className={`mt-1 hidden text-xs lg:block ${
                              isActive
                                ? "text-white/80"
                                : "text-[#8F8176]"
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Study Tip */}
            <div className="mt-4 hidden rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] p-4 lg:block">
              <p className="text-sm font-semibold text-[#29231F]">
                Study smarter
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[#756B63]">
                Use AI tools to understand concepts, prepare revision notes
                and improve your learning.
              </p>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="min-h-[500px] min-w-0 flex-1 overflow-hidden rounded-2xl border border-[#EEDFD2] bg-white shadow-sm">
            {activeTab === "doubt" && <DoubtSolver />}

            {activeTab === "pdf" && <PDFNotes />}

            {activeTab === "quiz" && <QuizGenerator />}

            {activeTab === "planner" && <StudyPlanner />}
          </main>

        </div>
      </div>
    </div>
  );
};

export default AIStudyZone;
