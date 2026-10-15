// Configuração pública MINIMAL para o lançador; nunca exponha segredos do servidor.
export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ enabled: false, error: 'method_not_allowed' });
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  let url = '';
  try {
    const configured = new URL(String(process.env.CS16_SERVER_URL || '').trim());
    if (configured.protocol === 'https:' && !configured.username && !configured.password &&
        !configured.search && !configured.hash && configured.pathname === '/') {
      url = configured.origin;
    }
  } catch { /* Sem config: mantém o jogo oculto. */ }
  res.status(200).json({ enabled: process.env.CS16_ENABLED === 'true' && !!url, url: url || null });
}
