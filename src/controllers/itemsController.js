const inMemoryRepo = require("../repositories/inMemoryRepository");
const mongoRepo = require("../repositories/mongoRepository");

function pickRepo() {
  const backend = String(process.env.DB_BACKEND || "memory").trim().toLowerCase();
  return backend === "mongo" ? mongoRepo : inMemoryRepo;
}

// POST /items
async function createItem(req, res) {
  try {
    const repo = pickRepo();
    const { name, value } = req.body;

    if (typeof name !== "string" || name.trim() === "" || typeof value !== "number") {
      return res.status(400).json({ error: "Invalid body. Expected { name: string, value: number }" });
    }

    const item = await repo.create({ name: name.trim(), value });
    return res.status(201).json(item);
  } catch (e) {
    return res.status(500).json({ error: "Internal error", details: e.message });
  }
}

// GET /items/:id
async function getItemById(req, res) {
  try {
    const repo = pickRepo();
    const { id } = req.params;

    const item = await repo.findById(id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    return res.json(item);
  } catch (e) {
    return res.status(500).json({ error: "Internal error", details: e.message });
  }
}

// GET /items
async function getAllItems(req, res) {
  try {
    const repo = pickRepo();
    const items = await repo.findAll();
    return res.json(items);
  } catch (e) {
    return res.status(500).json({ error: "Internal error", details: e.message });
  }
}

// DELETE /items/:id
async function deleteItem(req, res) {
  try {
    const repo = pickRepo();
    const { id } = req.params;

    const ok = await repo.delete(id);
    if (!ok) return res.status(404).json({ error: "Item not found" });

    return res.status(204).send();
  } catch (e) {
    return res.status(500).json({ error: "Internal error", details: e.message });
  }
}

async function clearItems(req, res) {
  try {
    const repo = pickRepo();
    const ok = await repo.clear();
    return res.json({ ok });
  } catch (e) {
    return res.status(500).json({ error: "Internal error", details: e.message });
  }
}

module.exports = { createItem, getItemById, getAllItems, deleteItem };