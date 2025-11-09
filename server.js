const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const movieRoutes = require("./routes/movieRoutes");

// تحميل متغيرات البيئة من .env
dotenv.config();

// الاتصال بقاعدة البيانات
connectDB();

const app = express();

// السماح بقراءة JSON من body
app.use(express.json());

// استخدام Routes
app.use("/movies", movieRoutes);

// اختبار السيرفر
app.get("/", (req, res) => {
  res.send("Welcome to Movie API");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
