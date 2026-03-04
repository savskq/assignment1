function getRepository() {
  const backend = String(process.env.DB_BACKEND || "memory").trim().toLowerCase();

  if (backend === "mongo") {
    return require("./mongoRepository");
  }

  return require("./inMemoryRepository");
}

module.exports = { getRepository };