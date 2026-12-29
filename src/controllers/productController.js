import * as store from '../data/productStore.js';

// GET /products
export const listProducts = (req, res) => {
  res.status(200).json(store.getAll());
};

// GET /products/:id
export const showProduct = (req, res) => {
  const productId = Number.parseInt(req.params.id, 10);
  const found = store.getById(productId);

  if (!found) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.status(200).json(found);
};

// POST /products
export const createProduct = (req, res) => {
  const { name, price } = req.body ?? {};

  const isNameValid = typeof name === 'string' && name.trim() !== '';
  const isPriceValid = typeof price === 'number' && Number.isFinite(price) && price >= 0;

  if (!isNameValid || !isPriceValid) {
    return res.status(400).json({
      message: 'name (string) dan price (number >= 0) wajib diisi',
    });
  }

  const created = store.insert({ name: name.trim(), price });
  return res.status(201).json(created);
};
