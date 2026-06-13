const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contactController");

// Get all contacts
router.get("/", contactController.getContacts);

// Search contacts
router.get("/search", contactController.searchContacts);

// Contact Statistics
router.get("/stats", contactController.getStatistics);

// Export contacts to CSV
router.get("/export", contactController.exportContacts);

// Add contact
router.post("/", contactController.addContact);

// Update contact
router.put("/:id", contactController.updateContact);

// Delete contact
router.delete("/:id", contactController.deleteContact);

module.exports = router;