const db = require("../config/db");

const getRecipes = (req, res) => {
  const userId = req.user.id; // 🔐 from JWT

  db.query("SELECT * FROM recipes WHERE user_id = ?", [userId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error fetching recipes" });
    }
    res.json(results);
  });
};

const addRecipe = (req, res) => {
  const { title, ingredients, steps, category, difficulty, image_url } = req.body;

  const userId = req.user.id; // 🔐 from JWT

  if (!title || !ingredients || !steps) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query(
    "INSERT INTO recipes (title, ingredients, steps, user_id) VALUES (?, ?, ?, ?)",
    [title, ingredients, steps, userId],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error adding recipe" });
      }

      res.status(201).json({
        message: "Recipe added successfully",
        user_id: userId
      });
    }
  );
};
    

const updateRecipe = (req, res) => {
  const { id } = req.params;
  const { title, ingredients, steps } = req.body;

  if (!title || !ingredients || !steps) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query(
    "UPDATE recipes SET title = ?, ingredients = ?, steps = ? WHERE id = ?",
    [title, ingredients, steps, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error updating recipe" });
      }

      res.json({ message: "Recipe updated successfully" });
    }
  );
};

const deleteRecipe = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM recipes WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error deleting recipe" });
      }

      res.json({ message: "Recipe deleted successfully" });
    }
  );
};

module.exports = {
  getRecipes,
  addRecipe,
  updateRecipe,
  deleteRecipe
};