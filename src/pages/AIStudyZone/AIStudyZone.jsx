
import React, { useState } from "react";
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
            icon: "✦",
            description: "Ask questions and learn"
        },
        {
            id: "pdf",
            name: "PDF Notes Generator",
            icon: "▤",
            description: "Convert PDFs into notes"
        },
        {
            id: "quiz",
            name: "AI Quiz Generator",
            icon: "❖",
            description: "Test your knowledge"
        },
        {
    id: "planner",
    name: "AI Study Planner",
    icon: "▦",
    description: "Plan your exam preparation"
}
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-6">

            <div className="max-w-[1500px] mx-auto">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                        AI Study Zone
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Your personal AI-powered learning workspace.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">

                    {/* Internal Sidebar */}
                    <aside className="w-full lg:w-64 shrink-0">
                        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">

                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                                Learning Tools
                            </p>

                            <div className="flex flex-row lg:flex-col gap-2">
                                {menuItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`flex-1 lg:w-full text-left p-3 rounded-xl transition-all ${
                                            activeTab === item.id
                                                ? "bg-blue-600 text-white shadow-md"
                                                : "text-slate-600 hover:bg-slate-100"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl">
                                                {item.icon}
                                            </span>

                                            <div>
                                                <p className="font-semibold text-sm">
                                                    {item.name}
                                                </p>

                                                <p className={`hidden lg:block text-xs mt-1 ${
                                                    activeTab === item.id
                                                        ? "text-blue-100"
                                                        : "text-slate-400"
                                                }`}>
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:block mt-4 bg-blue-50 border border-blue-100 rounded-2xl p-4">
                            <p className="font-semibold text-blue-900 text-sm">
                                Study smarter
                            </p>

                            <p className="text-blue-700 text-xs mt-2 leading-relaxed">
                                Use AI tools to understand concepts, prepare
                                revision notes and improve your learning.
                            </p>
                        </div>
                    </aside>

                    {/* Main Workspace */}
                    <main className="flex-1 min-w-0 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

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
