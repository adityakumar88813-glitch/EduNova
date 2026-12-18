
import { useSelector } from "react-redux";
import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FiFileText,
  FiUploadCloud,
  FiFile,
  FiX,
  FiCopy,
  FiCheck,
  FiDownload,
} from "react-icons/fi";
import { aiEndpoints } from "../../services/apis";

const PDFNotes = () => {
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const token = useSelector((state) => state.auth.token);

  const handleGenerateNotes = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setLoading(true);
    setError("");
    setNotes("");
    setCopied(false);

    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const response = await fetch(aiEndpoints.PDF_NOTES_API, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const contentType = response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "Server returned an invalid response. Please check your connection."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to generate notes.");
      }

      setNotes(data.notes);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(notes);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (err) {
      setError(
        "Unable to copy. Please select and copy the notes manually."
      );
    }
  };

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 md:p-8">

      {/* Heading */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] text-[#F47721]">
            <FiFileText className="text-2xl" />
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-bold text-[#29231F] sm:text-2xl">
              PDF Notes Generator
            </h2>
            <p className="mt-1 text-sm text-[#756B63]">
              Turn your study material into organized notes.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Card */}
      <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-4 sm:p-6 md:p-7">

        <h3 className="mb-2 font-semibold text-[#FFF7F0]">
          Upload your study PDF
        </h3>

        <p className="mb-5 text-sm leading-6 text-[#B9A99C]">
          Select a PDF file to generate clear, exam-friendly notes.
        </p>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#51463E] bg-[#29231F] p-7 text-center transition-colors duration-200 hover:border-[#F47721] sm:p-10">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47721]/10 text-[#FF9A52]">
            <FiUploadCloud className="text-3xl" />
          </div>

          <span className="font-semibold text-[#FFF7F0]">
            Choose a PDF file
          </span>

          <span className="mt-2 text-xs text-[#8F8176]">
            PDF format · Maximum 10 MB
          </span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            className="hidden"
            onChange={(e) => {
              const selectedFile = e.target.files[0];

              setFile(null);
              setNotes("");
              setError("");
              setCopied(false);

              if (!selectedFile) return;

              if (
                selectedFile.type !== "application/pdf" &&
                !selectedFile.name.toLowerCase().endsWith(".pdf")
              ) {
                setError("Please select a valid PDF file.");
                e.target.value = "";
                return;
              }

              if (selectedFile.size > 10 * 1024 * 1024) {
                setError("PDF must be smaller than 10 MB.");
                e.target.value = "";
                return;
              }

              setFile(selectedFile);
            }}
          />
        </label>

        {/* Selected File */}
        {file && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#51463E] bg-[#29231F] p-3 sm:p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47721]/10 text-[#FF9A52]">
                <FiFile className="text-xl" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#FFF7F0]">
                  {file.name}
                </p>
                <p className="mt-1 text-xs text-[#8F8176]">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setFile(null);
                setNotes("");
                setError("");
                setCopied(false);
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
            >
              <FiX />
              Remove
            </button>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerateNotes}
          disabled={!file || loading}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-7 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
        >
          {loading ? "Generating Notes..." : "Generate Notes"}
          {!loading && <FiFileText />}
        </button>

        {/* Error */}
        {error && (
          <p className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-6 rounded-2xl border border-[#51463E] bg-[#352D27] p-6 text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-[#51463E] border-t-[#F47721]" />

          <p className="font-semibold text-[#FFF7F0]">
            Preparing your notes...
          </p>

          <p className="mt-1 text-sm text-[#B9A99C]">
            AI is reading your PDF. Please wait.
          </p>
        </div>
      )}

      {/* Generated Notes */}
      {notes && !loading && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#51463E] bg-[#29231F] p-4 sm:px-6">
            <div>
              <h3 className="font-bold text-[#FFF7F0]">
                Generated Notes
              </h3>
              <p className="mt-1 text-xs text-[#8F8176]">
                Your AI-generated study material
              </p>
            </div>

            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
                copied
                  ? "bg-green-500/15 text-green-400"
                  : "bg-[#F47721] text-white hover:bg-[#E56513]"
              }`}
            >
              {copied ? <FiCheck /> : <FiCopy />}
              {copied ? "Copied" : "Copy Notes"}
            </button>
          </div>

          <div className="overflow-x-auto p-4 leading-7 text-[#E8DCD2] sm:p-6 md:p-7">
            <div
              className="
                max-w-none break-words text-sm leading-7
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
                {notes}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      )}

      {/* Copy Toast */}
      {copied && (
        <div className="fixed bottom-6 right-4 z-50 flex items-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-5 py-3 text-[#FFF7F0] shadow-xl sm:right-6">
          <FiCheck className="text-green-400" />
          <span className="text-sm font-medium">
            Notes copied successfully!
          </span>
        </div>
      )}
    </div>
  );
};

export default PDFNotes;
