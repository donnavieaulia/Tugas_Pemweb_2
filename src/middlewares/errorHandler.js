// Route yang tidak terdaftar
export const notFound = (req, res) => {
  res.status(404).json({ message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan` });
};

// Error umum (misal body JSON rusak)
export const errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Format JSON tidak valid' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
};
