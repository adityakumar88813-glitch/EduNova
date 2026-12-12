
const express = require("express");
const router = express.Router();

const { askDoubt } = require("../controllers/AI");

router.post("/ask", askDoubt);

module.exports = router;
