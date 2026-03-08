const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    leaveType: { type: String, enum: ["sick", "casual", "annual", "maternity", "paternity", "unpaid"], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String, required: true, trim: true, minlength: 10, maxlength: 500 },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    reviewNote: { type: String, trim: true, default: "" },
    reviewedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

leaveSchema.pre("save", function (next) {
  if (this.endDate < this.startDate) return next(new Error("End date must be on or after start date"));
  next();
});

leaveSchema.virtual("totalDays").get(function () {
  return Math.floor((this.endDate - this.startDate) / (1000 * 60 * 60 * 24)) + 1;
});

leaveSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Leave", leaveSchema);
