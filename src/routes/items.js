const express = require("express");
const {
  createItem,
  getAllItems,
  getItemById,
  deleteItem
} = require("../controllers/itemsController");

const router = express.Router();

router.post("/items", createItem);
router.get("/items", getAllItems);
router.get("/items/:id", getItemById);
router.delete("/items/:id", deleteItem);

module.exports = router;