const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createRequest,
  getRequests,
  updateRequestStatus
} = require("../controllers/requestController");

router.post(
  "/",
  authMiddleware,
  createRequest
);

router.get(
  "/",
  authMiddleware,
  getRequests
);

router.put(
  "/:id",
  authMiddleware,
  authMiddleware.adminOnly,
  updateRequestStatus
);

module.exports = router;