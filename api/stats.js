module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60');

  const token = process.env.GC_TOKEN;
  if (!token) return res.status(500).json({ error: 'Token not configured' });

  const headers = { 'Authorization': `Bearer ${token}` };
  const BASE = 'https://habibabdulghani.goatcounter.com/api/v0/stats/hits';
  const HOMEPAGE_PATHS = ['/', '/index.html'];

  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = fmt(now);

  const last7 = new Set();
  for (let i = 0; i < 7; i++) {
    last7.add(fmt(new Date(now - i * 24 * 60 * 60 * 1000)));
  }
  const weekStart = [...last7].sort()[0];

  const getHits = (start, end) =>
    fetch(`${BASE}?start=${start}&end=${end}`, { headers })
      .then(r => r.json())
      .then(d => {
        if (d.hits === undefined) throw new Error('GoatCounter API error');
        return d.hits.filter(h => HOMEPAGE_PATHS.includes(h.path));
      });

  try {
    const [allHits, weekHits] = await Promise.all([
      getHits('2020-01-01', today),   // range lebar → hit.count = total all-time
      getHits(weekStart, today)      // range pendek → daily per hari
    ]);

    const totalCount = allHits.reduce((sum, h) => sum + (h.count || 0), 0);

    let todayCount = 0;
    let weekCount = 0;
    for (const hit of weekHits) {
      for (const stat of hit.stats || []) {
        const daily = stat.daily || 0;
        if (stat.day === today) todayCount += daily;
        if (last7.has(stat.day)) weekCount += daily;
      }
    }

    res.json({ today: todayCount, week: weekCount, total: totalCount });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
