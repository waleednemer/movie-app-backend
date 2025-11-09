const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController"); // تأكد المسار صحيح

// CRUD المسارات
router.get("/", movieController.getAllMovies);
router.get("/:id", movieController.getMovieById);
router.post("/", movieController.createMovie);
router.put("/:id", movieController.updateMovie);
router.delete("/:id", movieController.deleteMovie);

module.exports = router; // 🔥 مهم جداً
