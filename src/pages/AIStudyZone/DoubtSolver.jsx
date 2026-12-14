
import React, { useState } from "react";
import { useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { aiEndpoints } from "../../services/apis";


const DoubtSolver = () => {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const token = useSelector((state) => state.auth.token);

    const handleAskAI = async (e) => {
        if (e) e.preventDefault();

        const currentQuestion = question.trim();

        if (!currentQuestion || loading) return;

        // Add the user's question without removing old messages
        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                content: currentQuestion,
            },
        ]);

        setQuestion("");
        setError("");
        setLoading(true);

        try {
            const response = await fetch(aiEndpoints.AI_ASK_API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    question: currentQuestion,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            // Add AI response below the previous conversation
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data.answer,
                },
            ]);

        } catch (err) {
            setError(err.message || "Unable to connect with EduNova AI.");
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleAskAI(e);
        }
    };

    const clearChat = () => {
        setMessages([]);
        setQuestion("");
        setError("");
    };

    const copyAnswer = async (content) => {
        try {
            await navigator.clipboard.writeText(content);
        } catch (err) {
            setError("Unable to copy answer. Please try again.");
        }
    };

    return (
        <div className="min-h-screen w-full bg-slate-50 px-4 py-8 text-slate-800 sm:px-8">

            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                            <span>✦</span>
                            EduNova AI
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            AI Doubt Solver
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Ask questions and learn with simple explanations.
                        </p>
                    </div>

                    {messages.length > 0 && (
                        <button
                            type="button"
                            onClick={clearChat}
                            disabled={loading}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                        >
                            + New Chat
                        </button>
                    )}
                </div>

                {/* Conversation */}
                <div className="space-y-6">

                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex gap-3 ${
                                message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >

                            {message.role === "assistant" && (
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                    ✦
                                </div>
                            )}

                            <div
                                className={`min-w-0 max-w-[90%] rounded-2xl p-4 sm:p-5 ${
                                    message.role === "user"
                                        ? "bg-blue-600 text-white"
                                        : "border border-slate-200 bg-white text-slate-700 shadow-sm"
                                }`}
                            >

                                {message.role === "user" ? (
                                    <p className="whitespace-pre-wrap text-sm leading-7">
                                        {message.content}
                                    </p>
                                ) : (
                                    <>
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <p className="text-xs font-semibold text-blue-600">
                                                EduNova AI
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() => copyAnswer(message.content)}
                                                className="text-xs text-slate-400 transition hover:text-blue-600"
                                            >
                                                Copy
                                            </button>
                                        </div>

                                        <div className="
                                            break-words text-sm leading-7 text-slate-600
                                            [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-slate-900
                                            [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900
                                            [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-blue-700
                                            [&_p]:mb-4
                                            [&_strong]:font-semibold [&_strong]:text-slate-900
                                            [&_ul]:mb-4 [&_ul]:ml-6 [&_ul]:list-disc
                                            [&_ol]:mb-4 [&_ol]:ml-6 [&_ol]:list-decimal
                                            [&_li]:mb-2
                                            [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-400 [&_blockquote]:bg-blue-50 [&_blockquote]:px-4 [&_blockquote]:py-2
                                            [&_table]:my-5 [&_table]:w-full [&_table]:border-collapse
                                            [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:p-3 [&_th]:text-left [&_th]:text-slate-800
                                            [&_td]:border [&_td]:border-slate-200 [&_td]:p-3
                                            [&_hr]:my-6 [&_hr]:border-slate-200
                                            [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-1 [&_code]:text-blue-700
                                            [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:text-slate-100
                                        ">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    </>
                                )}

                            </div>
                        </div>
                    ))}

                    {/* Loading */}
                    {loading && (
                        <div className="flex gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                ✦
                            </div>

                            <div className="w-full max-w-[85%] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="mb-4 text-xs font-semibold text-blue-600">
                                    EduNova AI is thinking...
                                </p>

                                <div className="animate-pulse space-y-3">
                                    <div className="h-3 w-3/4 rounded bg-slate-100" />
                                    <div className="h-3 w-full rounded bg-slate-100" />
                                    <div className="h-3 w-5/6 rounded bg-slate-100" />
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Empty State */}
                {messages.length === 0 && !loading && (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600">
                            ✦
                        </div>

                        <h3 className="text-base font-semibold text-slate-800">
                            What would you like to learn today?
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Ask any question to get started.
                        </p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Question Input */}
                <form
                    onSubmit={handleAskAI}
                    className="sticky bottom-3 mt-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:p-4"
                >
                    <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask a follow-up question..."
                        rows={2}
                        disabled={loading}
                        className="w-full resize-none rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
                    />

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                       

                        <button
                            type="submit"
                            disabled={loading || !question.trim()}
                            className="rounded-xl bg-blue-400 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? "Thinking..." : "Send ↑"}
                        </button>
                    </div>
                </form>

                <p className="mt-5 text-center text-xs text-slate-400">
                    AI can make mistakes. Verify important information.
                </p>

            </div>
        </div>
    );
};

export default DoubtSolver;
