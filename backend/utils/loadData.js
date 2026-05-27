const csv = require("csvtojson");
const path = require("path");

const loadData = async () => {
  const remediesPath = path.join(__dirname, "../data/remedies.csv");
  const productsPath = path.join(__dirname, "../data/products.csv");
  const dermatsPath = path.join(__dirname, "../data/dermats.csv");

  const remedies = await csv().fromFile(remediesPath);
  const products = await csv().fromFile(productsPath);
  const dermats = await csv().fromFile(dermatsPath);

  return { remedies, products, dermats };
};

module.exports = { loadData };
