const express = require("express");
const {
  createDonation,
  getDonations,
} = require("../controllers/donationController");
const router = express.Router();

router.post("/", createDonation); // Save new donation
router.get("/", getDonations); // Get all donations

module.exports = router;
