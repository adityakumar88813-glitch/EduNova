
import { useSelector } from "react-redux";
import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
                throw new Error("Server returned an invalid response. Please check your connection.");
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
            setError("Unable to copy. Please select and copy the notes manually.");
        }
    };

    return (
        <div className="p-5 md:p-8">

            {/* Heading */}
            <div className="mb-7">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 text-xl">
                        ▤
                    </div>

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                            PDF Notes Generator
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Turn your study material into organized notes.
                        </p>
                    </div>
                </div>
            </div>

            {/* Upload Card */}
            <div className="border border-slate-200 rounded-2xl p-5 md:p-7 bg-slate-50">

                <h3 className="font-semibold text-slate-800 mb-2">
                    Upload your study PDF
                </h3>

                <p className="text-sm text-slate-500 mb-5">
                    Select a PDF file to generate clear, exam-friendly notes.
                </p>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-200 bg-white rounded-xl p-8 cursor-pointer hover:border-blue-500 transition">

                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl mb-3">
                        📄
                    </div>

                    <span className="font-semibold text-slate-700">
                        Choose a PDF file
                    </span>

                    <span className="text-xs text-slate-400 mt-2">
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

                {file && (
                    <div className="mt-4 flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <span className="text-2xl">📕</span>

                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-800 truncate">
                                    {file.name}
                                </p>
                                <p className="text-xs text-slate-400">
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
                            className="text-sm text-red-500 hover:text-red-700"
                        >
                            Remove
                        </button>
                    </div>
                )}

                <button
                    onClick={handleGenerateNotes}
                    disabled={!file || loading}
                    className="mt-6 w-full md:w-auto px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Generating Notes..." : "Generate Notes →"}
                </button>

                {error && (
                    <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 p-3 rounded-lg">
                        {error}
                    </p>
                )}
            </div>

            {/* Loading */}
            {loading && (
                <div className="mt-6 p-6 rounded-xl bg-blue-50 text-center">
                    <div className="animate-spin w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-3"></div>

                    <p className="font-semibold text-blue-800">
                        Preparing your notes...
                    </p>

                    <p className="text-sm text-blue-600 mt-1">
                        AI is reading your PDF. Please wait.
                    </p>
                </div>
            )}

            {/* Generated Notes */}
            {notes && !loading && (
                <div className="mt-8 border border-slate-200 rounded-2xl overflow-hidden">

                    <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border-b border-slate-200 p-4 md:px-6">
                        <div>
                            <h3 className="font-bold text-slate-900">
                                Generated Notes
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">
                                Your AI-generated study material
                            </p>
                        </div>

                        <button
                            onClick={handleCopy}
                            className={`px-3 py-2 text-sm font-semibold rounded-lg transition ${
                                copied
                                    ? "bg-green-100 text-green-700"
                                    : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                        >
                            {copied ? "✓ Copied" : "Copy Notes"}
                        </button>
                    </div>

                    <div className="p-5 md:p-7 text-slate-700 leading-7 overflow-x-auto">
                        <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-blue-600">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {notes}
                            </ReactMarkdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Copy Toast */}
            {copied && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-sm font-medium">
                        Notes copied successfully!
                    </span>
                </div>
            )}

        </div>
    );
};

export default PDFNotes;
