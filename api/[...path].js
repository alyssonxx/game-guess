import asset from '../api-handlers/asset.js';
import academy from '../api-handlers/academy.js';
import arcadeAuthority from '../api-handlers/arcade-authority.js';
import cs16Config from '../api-handlers/cs16-config.js';
import geoguessConfig from '../api-handlers/geoguess-config.js';
import geoguessMap from '../api-handlers/geoguess-map.js';
import geoguess from '../api-handlers/geoguess.js';
import igdb from '../api-handlers/igdb.js';
import image from '../api-handlers/image.js';
import kofConfig from '../api-handlers/kof-config.js';
import kofHealth from '../api-handlers/kof-health.js';
import kofNetplayRooms from '../api-handlers/kof-netplay-rooms.js';
import quiz from '../api-handlers/quiz.js';
import universe from '../api-handlers/universe.js';
import word from '../api-handlers/word.js';

// One Vercel Function dispatches the existing /api/* endpoints. Keeping the
// handlers outside /api prevents Vercel from creating one Function per file.
const HANDLERS = Object.freeze({
  asset,
  academy,
  'arcade-authority': arcadeAuthority,
  'cs16-config': cs16Config,
  'geoguess-config': geoguessConfig,
  'geoguess-map': geoguessMap,
  geoguess,
  igdb,
  image,
  'kof-config': kofConfig,
  'kof-health': kofHealth,
  'kof-netplay-rooms': kofNetplayRooms,
  quiz,
  universe,
  word
});

function getRoute(req) {
  let pathname = '';
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname;
  } catch {
    pathname = '';
  }

  let route = pathname.match(/^\/api\/(.+?)(?:\/|$)/)?.[1] || '';
  if (!route || route.includes('[')) {
    const queryPath = req.query?.path;
    route = Array.isArray(queryPath) ? queryPath.join('/') : String(queryPath || '');
  }
  return route.split('/').filter(Boolean)[0]?.toLowerCase() || '';
}

export default async function handler(req, res) {
  const route = getRoute(req);
  const selected = HANDLERS[route];

  if (!selected) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Endpoint não encontrado.', route: route || null }));
    return;
  }

  return selected(req, res);
}
