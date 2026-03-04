const Item = require("../models/Item");

class MongoRepository {
  async create(data) {
    const doc = await Item.create({
      name: data.name,
      value: data.value
    });

    return {
      id: doc._id.toString(),
      name: doc.name,
      value: doc.value,
      createdAt: doc.createdAt
    };
  }

  async findById(id) {
    const doc = await Item.findById(id).lean();
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      name: doc.name,
      value: doc.value,
      createdAt: doc.createdAt
    };
  }

  async findAll() {
    const docs = await Item.find().sort({ createdAt: -1 }).lean();

    return docs.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name,
      value: doc.value,
      createdAt: doc.createdAt
    }));
  }

  async delete(id) {
    const res = await Item.deleteOne({ _id: id });
    return res.deletedCount === 1;
  }

  async clear() {
  const res = await Item.deleteMany({});
  return true;
}
}

module.exports = new MongoRepository();