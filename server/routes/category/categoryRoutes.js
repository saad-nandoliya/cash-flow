const express = require("express");
const router = express.Router();

const category = require("../../controller/category/category");

router.get("/getCategoryData", category.getCategoryData);
router.get("/getCategoryById/:id", category.getCategoryById);
router.route("/addCategoryData").post(category.addCategoryData);
router.delete("/deleteCategoryData/:id", category.deleteCategoryData);
router.route("/updateCategoryData/:id").put(category.updateCategoryData);


module.exports = router;