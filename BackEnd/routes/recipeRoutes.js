const express = require("express");
const router = express.Router();

const recipeController = require("../controllers/recipeController");
const verifyToken = require("../middleware/auth");


// ======================
// GET ALL RECIPES
// ======================
router.get("/", verifyToken, recipeController.getRecipes);


// ======================
// ADD RECIPE (Protected)
// ======================
router.post("/", verifyToken, recipeController.addRecipe);


// ======================
// UPDATE RECIPE (Protected)
// ======================
router.put("/:id", verifyToken, recipeController.updateRecipe);


// ======================
// DELETE RECIPE (Protected)
// ======================
router.delete("/:id", verifyToken, recipeController.deleteRecipe);


module.exports = router;