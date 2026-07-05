import express from "express";
import cors from "cors";

const app = express();

// ১. গ্লোবাল মিডলওয়্যার সেটআপ
app.use(cors()); // ক্রস-অরিজিন রিকোয়েস্ট হ্যান্ডেল করার জন্য
app.use(express.json()); // ইনকামিং JSON ডাটা পার্স করার জন্য
app.use(express.urlencoded({ extended: true })); // ফর্ম ডাটা হ্যান্ডেল করার জন্য

// ২. হেলথ চেক রুট (সার্ভার ঠিকঠাক চলছে কিনা দেখার জন্য)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Inventra backend is running perfectly! 🚀",
    timestamp: new Date(),
  });
});

// ৩. আমাদের এপিআই রুটগুলো ফিউচারে এখানে কানেক্ট হবে
// app.use('/api/v1/staff', staffRoutes);

// ৪. গ্লোবাল এরর হ্যান্ডলিং মিডলওয়্যার (কোনো এরর ক্র্যাশ করতে দেবে না)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

export default app;
