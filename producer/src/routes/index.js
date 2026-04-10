const { Router } = require("express");
const { createError, health } = require("../controllers/error.controller");

const router = Router();
router.get("/health", health);
router.post("/error", createError);

module.exports = router;