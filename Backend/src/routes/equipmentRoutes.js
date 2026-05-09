const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getEquipments,
  createEquipment,
  deleteEquipment
} = require("../controllers/equipmentController");

router.get(
  "/",
  authMiddleware,
  getEquipments
);

router.post(
  "/",
  authMiddleware,
  authMiddleware.adminOnly,
  createEquipment
);

router.delete(
  "/:id",
  authMiddleware,
  authMiddleware.adminOnly,
  deleteEquipment
);

module.exports = router;