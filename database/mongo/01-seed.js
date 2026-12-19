// Jeu de données commun à tous les exercices MongoDB (marketplace).
db = db.getSiblingDB("marketplace");

db.products.deleteMany({});
db.commands.deleteMany({});

db.products.insertMany([
  {
    _id: "product-1",
    name: "Laptop Pro 14",
    description: "Ordinateur portable performant",
    price: 1499,
    categories: [{ id: "computers", name: "Ordinateurs" }],
    stock: { quantity: 12, reserved: 3, warehouse: "PAR" },
    // Piège de l'exercice 2 : aucune variante ne satisfait à la fois
    // "price < 1600" ET "stock > 0".
    variants: [
      { color: "black", price: 1499, stock: 0 },
      { color: "silver", price: 1899, stock: 12 },
    ],
  },
  {
    _id: "product-2",
    name: "Clavier mécanique",
    description: "Clavier RGB switch brown",
    price: 129,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 50, reserved: 0, warehouse: "LYO" },
    variants: [{ color: "black", price: 129, stock: 50 }],
  },
  {
    _id: "product-3",
    name: "Souris verticale",
    description: "Souris ergonomique sans fil",
    price: 59,
    categories: [
      { id: "accessories", name: "Accessoires" },
      { id: "ergonomics", name: "Ergonomie" },
    ],
    stock: { quantity: 30, reserved: 2, warehouse: "PAR" },
    variants: [{ color: "gray", price: 59, stock: 30 }],
  },
  {
    _id: "product-4",
    name: "Écran 27 pouces",
    description: "Écran QHD pour poste de travail",
    price: 299,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 20, reserved: 0, warehouse: "LYO" },
    variants: [{ color: "black", price: 299, stock: 20 }],
  },
  {
    _id: "product-5",
    name: "Clavier sans fil",
    description: "Clavier compact silencieux",
    price: 89,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 5, reserved: 0, warehouse: "PAR" },
    variants: [
      { color: "white", price: 89, stock: 5 },
      { color: "gray", price: 95, stock: 0 },
    ],
  },
]);

db.commands.insertMany([
  {
    _id: "command-1",
    customer: { id: "customer-1", country: "FR" },
    status: "paid",
    createdAt: new Date("2026-09-01T10:00:00Z"),
    lines: [
      { productId: "product-1", categoryId: "computers", quantity: 1, unitPrice: 1499 },
      { productId: "product-2", categoryId: "accessories", quantity: 1, unitPrice: 129 },
    ],
  },
  {
    _id: "command-2",
    customer: { id: "customer-1", country: "FR" },
    status: "pending",
    createdAt: new Date("2026-09-02T14:30:00Z"),
    lines: [
      { productId: "product-3", categoryId: "accessories", quantity: 2, unitPrice: 59 },
    ],
  },
  {
    _id: "command-3",
    customer: { id: "customer-2", country: "BE" },
    status: "paid",
    createdAt: new Date("2026-09-03T09:15:00Z"),
    lines: [
      { productId: "product-4", categoryId: "accessories", quantity: 3, unitPrice: 299 },
      { productId: "product-2", categoryId: "accessories", quantity: 2, unitPrice: 129 },
    ],
  },
  {
    _id: "command-4",
    customer: { id: "customer-2", country: "BE" },
    status: "paid",
    createdAt: new Date("2026-08-15T09:00:00Z"),
    lines: [
      { productId: "product-1", categoryId: "computers", quantity: 1, unitPrice: 1499 },
    ],
  },
  {
    _id: "command-5",
    customer: { id: "customer-3", country: "FR" },
    status: "cancelled",
    createdAt: new Date("2026-09-05T11:00:00Z"),
    lines: [
      { productId: "product-3", categoryId: "accessories", quantity: 1, unitPrice: 59 },
    ],
  },
]);

print(
  "Seed terminé : " +
    db.products.countDocuments() +
    " produits, " +
    db.commands.countDocuments() +
    " commandes."
);
