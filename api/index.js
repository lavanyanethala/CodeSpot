import app from '../server/index.js';

export default function handler(req, res) {
  try {
    const parsed = new URL(req.url || '/', 'http://localhost');
    const apiPath = parsed.searchParams.get('__path');
    if (apiPath !== null) {
      parsed.searchParams.delete('__path');
      const qs = parsed.searchParams.toString();
      const cleanPath = apiPath.replace(/^\/+/, '');
      req.url = `/api/${cleanPath}${qs ? `?${qs}` : ''}`;
    }
  } catch {
    // Keep original req.url if parsing fails
  }
  return app(req, res);
}
