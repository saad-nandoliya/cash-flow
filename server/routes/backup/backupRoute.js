const express = require("express");
const router = express.Router();

const backup = require("../../controller/backup/backup");

router.get("/backup", backup.Backup)

module.exports = router