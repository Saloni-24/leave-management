const Leave = require("../models/Leave");

const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;
    const leave = await Leave.create({ employee: req.user._id, leaveType, startDate: new Date(startDate), endDate: new Date(endDate), reason });
    await leave.populate("employee", "name email department");
    res.status(201).json({ success: true, message: "Leave application submitted.", leave });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user._id }).populate("reviewedBy", "name email").sort({ createdAt: -1 });
    res.json({ success: true, count: leaves.length, leaves });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAllLeaves = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && ["pending", "approved", "rejected"].includes(status)) filter.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [leaves, total] = await Promise.all([
      Leave.find(filter).populate("employee", "name email department").populate("reviewedBy", "name email").sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Leave.countDocuments(filter),
    ]);
    res.json({ success: true, total, page: Number(page), count: leaves.length, leaves });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const reviewLeave = async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ success: false, message: "Leave request not found." });
    if (leave.status !== "pending") return res.status(400).json({ success: false, message: "Only pending requests can be reviewed." });
    leave.status = status;
    leave.reviewedBy = req.user._id;
    leave.reviewNote = reviewNote || "";
    leave.reviewedAt = new Date();
    await leave.save();
    await leave.populate("employee", "name email department");
    await leave.populate("reviewedBy", "name email");
    res.json({ success: true, message: `Leave request ${status}.`, leave });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getLeaveById = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id).populate("employee", "name email department").populate("reviewedBy", "name email");
    if (!leave) return res.status(404).json({ success: false, message: "Leave request not found." });
    if (req.user.role === "employee" && leave.employee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Access denied." });
    }
    res.json({ success: true, leave });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { applyLeave, getMyLeaves, getAllLeaves, reviewLeave, getLeaveById };
