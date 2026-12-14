
const { instance } = require("../config/razorpay");
const Course = require("../models/Course");
const User = require("../models/User");
const CourseProgress = require("../models/CourseProgress");

const mailSender = require("../utils/mailSender");
const { courseEnrollmentEmail } = require("../mail/courseEnrollmentEmail");
const { paymentSuccessEmail } = require("../mail/paymentSuccessEmail");

const mongoose = require("mongoose");
const crypto = require("crypto");


// ==========================================
// 1. CAPTURE PAYMENT
// ==========================================

exports.capturePayment = async (req, res) => {
    try {
        const { courses } = req.body;
        const userId = req.user.id;

        // Validate course array
        if (!Array.isArray(courses) || courses.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid Course IDs"
            });
        }

        // Prevent duplicate IDs and excessive requests
        if (
            courses.length > 8 ||
            new Set(courses).size !== courses.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid course selection"
            });
        }

        let totalAmount = 0;

        for (const courseId of courses) {

            if (!mongoose.Types.ObjectId.isValid(courseId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid Course ID"
                });
            }

            const course = await Course.findById(courseId);

            if (!course) {
                return res.status(404).json({
                    success: false,
                    message: "Course not found"
                });
            }

            // Check existing enrollment
            const alreadyEnrolled = course.studentsEnrolled.some(
                id => id.toString() === userId.toString()
            );

            if (alreadyEnrolled) {
                return res.status(400).json({
                    success: false,
                    message: "Student is already enrolled"
                });
            }

            const price = Number(course.price);

            if (!Number.isFinite(price) || price <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid course price"
                });
            }

            totalAmount += price;
        }

        const amountInPaise = Math.round(totalAmount * 100);

        const options = {
            amount: amountInPaise,
            currency: "INR",
            receipt: `edu_${Date.now()}`,
            notes: {
                userId: userId.toString(),
                courseIds: courses.join(",")
            }
        };

        const paymentResponse = await instance.orders.create(options);

        return res.status(200).json({
            success: true,
            message: paymentResponse
        });

    } catch (error) {
        console.log("Payment initiation error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not initiate payment"
        });
    }
};


// ==========================================
// 2. VERIFY PAYMENT
// ==========================================

exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const userId = req.user.id;

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {
            return res.status(400).json({
                success: false,
                message: "Missing payment details"
            });
        }

        // Verify Razorpay signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body)
            .digest("hex");

        const expectedBuffer = Buffer.from(expectedSignature);
        const receivedBuffer = Buffer.from(razorpay_signature);

        if (
            expectedBuffer.length !== receivedBuffer.length ||
            !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature"
            });
        }

        // Fetch actual order and payment from Razorpay
        const order = await instance.orders.fetch(razorpay_order_id);

        const payment = await instance.payments.fetch(
            razorpay_payment_id
        );

        // Verify order ownership
        if (order.notes?.userId !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "Invalid order ownership"
            });
        }

        // Verify actual payment details
        if (
            payment.order_id !== razorpay_order_id ||
            payment.status !== "captured" ||
            order.status !== "paid" ||
            payment.amount !== order.amount ||
            payment.currency !== "INR" ||
            order.currency !== "INR" ||
            order.amount_paid !== order.amount
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        // Get course IDs from trusted Razorpay order notes
        const courses = order.notes.courseIds
            ?.split(",")
            .filter(Boolean);

        if (
            !courses ||
            courses.length === 0 ||
            courses.length > 8 ||
            courses.some(id => !mongoose.Types.ObjectId.isValid(id))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid course details"
            });
        }

        // Enroll student
        await enrollStudents(courses, userId);

        return res.status(200).json({
            success: true,
            message: "Payment verified successfully"
        });

    } catch (error) {
        console.log("Payment verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment verification failed"
        });
    }
};


// ==========================================
// 3. ENROLL STUDENTS
// ==========================================

const enrollStudents = async (courses, userId) => {

    if (!courses || !userId) {
        throw new Error("Please provide course and user details");
    }

    const enrolledStudent = await User.findById(userId);

    if (!enrolledStudent) {
        throw new Error("Student not found");
    }

    for (const courseId of courses) {

        const enrolledCourse = await Course.findById(courseId);

        if (!enrolledCourse) {
            throw new Error("Course not found");
        }

        // Avoid duplicate enrollment
        const alreadyEnrolled = enrolledCourse.studentsEnrolled.some(
            id => id.toString() === userId.toString()
        );

        if (alreadyEnrolled) {
            continue;
        }

        // Create course progress
        const courseProgress = await CourseProgress.create({
            courseID: courseId,
            userId: userId,
            completedVideos: []
        });

        // Add student to course
        await Course.findByIdAndUpdate(
            courseId,
            {
                $addToSet: {
                    studentsEnrolled: userId
                }
            },
            { new: true }
        );

        // Add course and progress to student
        await User.findByIdAndUpdate(
            userId,
            {
                $addToSet: {
                    courses: courseId,
                    courseProgress: courseProgress._id
                }
            },
            { new: true }
        );

        // Send enrollment email
        try {
            await mailSender(
                enrolledStudent.email,
                `Successfully Enrolled into ${enrolledCourse.courseName}`,
                courseEnrollmentEmail(
                    enrolledCourse.courseName,
                    enrolledStudent.firstName
                )
            );
        } catch (emailError) {
            console.log(
                "Enrollment email failed:",
                emailError.message
            );
        }
    }
};


// ==========================================
// 4. SEND PAYMENT SUCCESS EMAIL
// ==========================================

exports.sendPaymentSuccessEmail = async (req, res) => {
    try {
        const { orderId, paymentId } = req.body;
        const userId = req.user.id;

        if (!orderId || !paymentId) {
            return res.status(400).json({
                success: false,
                message: "Please provide payment details"
            });
        }

        // Verify payment directly with Razorpay
        const order = await instance.orders.fetch(orderId);
        const payment = await instance.payments.fetch(paymentId);

        if (
            order.notes?.userId !== userId.toString() ||
            order.status !== "paid" ||
            payment.order_id !== orderId ||
            payment.status !== "captured" ||
            payment.amount !== order.amount ||
            order.amount_paid !== order.amount
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment details"
            });
        }

        const enrolledStudent = await User.findById(userId);

        if (!enrolledStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        await mailSender(
            enrolledStudent.email,
            "Payment Received",
            paymentSuccessEmail(
                enrolledStudent.firstName,
                payment.amount / 100,
                orderId,
                paymentId
            )
        );

        return res.status(200).json({
            success: true,
            message: "Payment success email sent"
        });

    } catch (error) {
        console.log("Payment success email error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not send payment email"
        });
    }
};
