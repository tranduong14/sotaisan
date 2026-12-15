const { getAll } = require('../lib/prices');

module.exports = async (req, res) => {
  const split = (v) => String(v || '').split(',').filter(Boolean).slice(0, 60);
  try {
    const data = await getAll(split(req.query.crypto), split(req.query.stock));
    res.setHeader('Cache-Control', 's-maxage=5, stale-while-revalidate=10');
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
};
