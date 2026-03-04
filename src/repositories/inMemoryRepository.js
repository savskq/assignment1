const { v4: uuidv4 } = require("uuid");

class InMemoryRepository {
  constructor() {
    this.items = new Map();
  }

  create(data) {
    const id = uuidv4();
    const item = {
      id,
      name: data.name,
      value: data.value,
      createdAt: new Date()
    };

    this.items.set(id, item);
    return item;
  }

  findById(id) {
    return this.items.get(id) || null;
  }

  findAll() {
    return Array.from(this.items.values()).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  delete(id) {
    return this.items.delete(id);
  }

  clear() {
    this.items.clear();
    return true;
  }
}

module.exports = new InMemoryRepository();