
import React, { useState } from "react";
import { useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FiMessageCircle,
  FiCopy,
  FiPlus,
  FiSend,
  FiCpu,
} from "react-icons/fi";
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
    <div className="min-h-screen w-full bg-[#FFF7F0] px-3 py-6 text-[#29231F] sm:px-6 sm:py-8">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] px-3 py-2 text-xs font-semibold text-[#C45D1B]">
              <FiCpu className="text-sm" />
              EduNova AI
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#29231F] sm:text-3xl">
              AI Doubt Solver
            </h1>

            <p className="mt-2 text-sm text-[#756B63] sm:text-base">
              Ask questions and learn with simple explanations.
            </p>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#EEDFD2] bg-white px-4 py-2.5 text-sm font-semibold text-[#756B63] transition-colors hover:border-[#F47721] hover:text-[#F47721] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiPlus />
              New Chat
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
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#F47721] text-white">
                  <FiCpu className="text-lg" />
                </div>
              )}

              <div
                className={`min-w-0 max-w-[90%] rounded-2xl p-4 sm:p-5 ${
                  message.role === "user"
                    ? "bg-[#F47721] text-white"
                    : "border border-[#51463E] bg-[#352D27] text-[#E8DCD2] shadow-sm"
                }`}
              >
                {message.role === "user" ? (
                  <p className="whitespace-pre-wrap break-words text-sm leading-7">
                    {message.content}
                  </p>
                ) : (
                  <>
                    <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#51463E] pb-3">
                      <p className="text-xs font-semibold text-[#FF9A52]">
                        EduNova AI
                      </p>

                      <button
                        type="button"
                        onClick={() => copyAnswer(message.content)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#B9A99C] transition-colors hover:text-[#FF9A52]"
                      >
                        <FiCopy />
                        Copy
                      </button>
                    </div>

                    <div
                      className="
                        break-words text-sm leading-7 text-[#E8DCD2]
                        [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-[#FFF7F0]
                        [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#FFF7F0]
                        [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#FF9A52]
                        [&_p]:mb-4
                        [&_strong]:font-semibold [&_strong]:text-[#FFF7F0]
                        [&_ul]:mb-4 [&_ul]:ml-6 [&_ul]:list-disc
                        [&_ol]:mb-4 [&_ol]:ml-6 [&_ol]:list-decimal
                        [&_li]:mb-2
                        [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F47721] [&_blockquote]:bg-[#29231F] [&_blockquote]:px-4 [&_blockquote]:py-2
                        [&_table]:my-5 [&_table]:w-full [&_table]:border-collapse
                        [&_th]:border [&_th]:border-[#51463E] [&_th]:bg-[#29231F] [&_th]:p-3 [&_th]:text-left [&_th]:text-[#FFF7F0]
                        [&_td]:border [&_td]:border-[#51463E] [&_td]:p-3
                        [&_hr]:my-6 [&_hr]:border-[#51463E]
                        [&_code]:rounded [&_code]:bg-[#29231F] [&_code]:px-1.5 [&_code]:py-1 [&_code]:text-[#FF9A52]
                        [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-[#211D1A] [&_pre]:p-4 [&_pre]:text-[#FFF7F0]
                      "
                    >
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
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#F47721] text-white">
                <FiCpu className="text-lg" />
              </div>

              <div className="w-full max-w-[85%] rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-sm">
                <p className="mb-4 text-xs font-semibold text-[#FF9A52]">
                  EduNova AI is thinking...
                </p>

                <div className="animate-pulse space-y-3">
                  <div className="h-3 w-3/4 rounded-full bg-[#51463E]" />
                  <div className="h-3 w-full rounded-full bg-[#51463E]" />
                  <div className="h-3 w-5/6 rounded-full bg-[#51463E]" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Empty State */}
        {messages.length === 0 && !loading && (
          <div className="rounded-2xl border border-dashed border-[#E8D8CB] bg-white px-5 py-14 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
              <FiMessageCircle className="text-2xl" />
            </div>

            <h3 className="text-base font-semibold text-[#29231F]">
              What would you like to learn today?
            </h3>

            <p className="mt-2 text-sm text-[#756B63]">
              Ask any question to get started.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Question Input */}
        <form
          onSubmit={handleAskAI}
          className="sticky bottom-3 mt-8 rounded-2xl border border-[#51463E] bg-[#352D27] p-3 shadow-[0_12px_35px_rgba(41,35,31,0.16)] sm:p-4"
        >
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a follow-up question..."
            rows={2}
            disabled={loading}
            className="w-full resize-none rounded-2xl border border-[#51463E] bg-[#29231F] p-3 text-sm leading-6 text-[#FFF7F0] outline-none transition-colors placeholder:text-[#8F8176] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 disabled:opacity-60"
          />

          <div className="mt-3 flex items-center justify-end">
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#F47721] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Thinking..." : "Send"}
              <FiSend />
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-[#8F8176]">
          AI can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
};

export default DoubtSolver;
