const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, message: "Validation failed", errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  }
  next();
};

const validateRegister = [
  body("name").trim().notEmpty().withMessage("Name is required").isLength({ min: 2 }).withMessage("Min 2 characters"),
  body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").isIn(["employee", "employer"]).withMessage("Role must be employee or employer"),
  handleValidationErrors,
];

const validateLogin = [
  body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidationErrors,
];

const validateLeave = [
  body("leaveType").isIn(["sick", "casual", "annual", "maternity", "paternity", "unpaid"]).withMessage("Invalid leave type"),
  body("startDate").notEmpty().withMessage("Start date is required").isISO8601().withMessage("Invalid date"),
  body("endDate").notEmpty().withMessage("End date is required").isISO8601().withMessage("Invalid date")
    .custom((endDate, { req }) => {
      if (new Date(endDate) < new Date(req.body.startDate)) throw new Error("End date must be on or after start date");
      return true;
    }),
  body("reason").trim().notEmpty().withMessage("Reason is required").isLength({ min: 10 }).withMessage("Min 10 characters").isLength({ max: 500 }).withMessage("Max 500 characters"),
  handleValidationErrors,
];

const validateReview = [
  body("status").isIn(["approved", "rejected"]).withMessage("Status must be approved or rejected"),
  body("reviewNote").optional().trim().isLength({ max: 300 }).withMessage("Max 300 characters"),
  handleValidationErrors,
];

module.exports = { validateRegister, validateLogin, validateLeave, validateReview };
