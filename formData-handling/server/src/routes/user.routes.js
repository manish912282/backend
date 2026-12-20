const express = require("express");
const router = express.Router();
const { create } = require("../controllers/user.controllers");
const uploads=require("../config/multer.config")

router.post("/create",uploads.single("profilePic"),create);
module.exports = router;