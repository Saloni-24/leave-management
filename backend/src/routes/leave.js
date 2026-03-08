const express = require("express");
const router = express.Router();
const { applyLeave, getMyLeaves, getAllLeaves, reviewLeave, getLeaveById } = require("../controllers/leaveController");
const { protect, restrictTo } = require("../middleware/auth");
const { validateLeave, validateReview } = require("../middleware/validate");

router.use(protect);

router.post("/", restrictTo("employee"), validateLeave, applyLeave);
router.get("/my", restrictTo("employee"), getMyLeaves);
router.get("/", restrictTo("employer"), getAllLeaves);
router.patch("/:id/review", restrictTo("employer"), validateReview, reviewLeave);
router.get("/:id", getLeaveById);

module.exports = router;
