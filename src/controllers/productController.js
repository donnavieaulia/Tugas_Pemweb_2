import * as store from '../data/productStore.js';

/** Wrap async route handlers so rejected promises forward to errorHandler in Express 4. */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const parsePositiveInt = (value) => {
  if (typeof value === 'number') {
    return Number.isInteger(value) && value > 0 ? value : null;
  }
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
};

const validateProductPayload = (body) => {
  const { name, price } = body ?? {};
  const isNameValid = typeof name === 'string' && name.trim() !== '';
  const isPriceValid =
    typeof price === 'number' && Number.isInteger(price) && price >= 0;

  if (!isNameValid || !isPriceValid) {
    return {
      error: 'name (string tidak boleh kosong) dan price (integer >= 0) wajib diisi',
    };
  }

  return { data: { name: name.trim(), price } };
};

// GET /products
export const listProducts = asyncHandler(async (req, res) => {
  const products = await store.getAll();
  return res.status(200).json(products);
});

// GET /products/:id
export const showProduct = asyncHandler(async (req, res) => {
  const productId = parsePositiveInt(req.params.id);
  if (!productId) {
    return res.status(400).json({ message: 'id harus berupa angka bulat positif' });
  }

  const found = await store.getById(productId);
  if (!found) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.status(200).json(found);
});

// POST /products
export const createProduct = asyncHandler(async (req, res) => {
  const { data, error } = validateProductPayload(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const created = await store.insert(data);
  return res.status(201).json(created);
});

// PUT /products (id di body) dan PUT /products/:id (id di URL)
export const updateProduct = asyncHandler(async (req, res) => {
  const paramId = req.params.id;
  const bodyId = req.body?.id;

  if (paramId !== undefined && bodyId !== undefined && String(paramId) !== String(bodyId)) {
    return res.status(400).json({ message: 'id pada URL dan body tidak cocok' });
  }

  const productId = parsePositiveInt(paramId ?? bodyId);
  if (!productId) {
    return res.status(400).json({ message: 'id (integer > 0) wajib diisi' });
  }

  const { data, error } = validateProductPayload(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const updated = await store.updateById(productId, data);
  if (!updated) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.status(200).json(updated);
});

// DELETE /products/:id dan DELETE /products (id di body/query)
export const deleteProduct = asyncHandler(async (req, res) => {
  const rawId = req.params.id ?? req.body?.id ?? req.query?.id;
  const productId = parsePositiveInt(rawId);

  if (!productId) {
    return res.status(400).json({ message: 'id (integer > 0) wajib diisi' });
  }

  const deleted = await store.removeById(productId);
  if (!deleted) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.status(200).json({
    message: 'Produk berhasil dihapus',
    data: deleted,
  });
});
