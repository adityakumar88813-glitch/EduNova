
require("dotenv").config();

const express = require("express");
const app = express();

// Routes import
const userRoutes = require("./routes/User");
const profileRoutes = require("./routes/Profile");
const paymentRoutes = require("./routes/Payment");
const courseRoutes = require("./routes/Course");
const contactUsRoute = require("./routes/Contact");
const aiRoutes = require("./routes/AI");

// Other imports
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");

const PORT = process.env.PORT || 4000;

// Database connection
database.connect();

// Middlewares
app.use(express.json());
app.use(cookieParser());

app.use(
    cors({
        origin: "*",
        credentials: true,
    })
);


const uploadMiddleware = fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp",
});

app.use((req, res, next) => {
    // Let Multer handle AI PDF uploads
    if (
        req.method === "POST" &&
        req.path === "/api/v1/ai/generate-notes"
    ) {
        return next();
    }

    return uploadMiddleware(req, res, next);
});


// Cloudinary connection
cloudinaryConnect();

// Routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach", contactUsRoute);

// AI Routes
app.use("/api/v1/ai", aiRoutes);

// Default route
app.get("/", (req, res) => {
    return res.json({
        success: true,
        message: "Your server is up and running....",
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`App is running at ${PORT}`);
});
