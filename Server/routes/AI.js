
const express = require("express");
const router = express.Router();

const {
    askDoubt,
    generatePDFNotes,
    generateQuiz,
    createStudyPlan
} = require("../controllers/AI");

const { uploadPDF } = require("../middlewares/uploadPDF");
const { auth, isStudent } = require("../middlewares/auth");

// Protect every AI route
router.use(auth, isStudent);

// AI Doubt Solver
router.post("/ask", askDoubt);

// PDF Notes Generator
router.post(
    "/generate-notes",
    (req, res, next) => {
        uploadPDF.single("pdf")(req, res, (err) => {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message:
                        err.code === "LIMIT_FILE_SIZE"
                            ? "PDF must be smaller than 10 MB"
                            : err.message || "PDF upload failed"
                });
            }
            next();
        });
    },
    generatePDFNotes
);

// AI Quiz Generator
router.post("/generate-quiz", generateQuiz);

// AI Study Planner
router.post("/generate-study-plan", createStudyPlan);

module.exports = router;
