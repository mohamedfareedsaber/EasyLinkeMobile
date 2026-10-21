const { getDefaultConfig } = require('expo/metro-config');
const https = require('https');

const config = getDefaultConfig(__dirname);

const TARGET_HOST = '196.218.246.250';
const TARGET_PORT = 2121;
const TARGET_PATH_PREFIX = '/UHIA_BE';

// Reusable HTTPS agent that skips SSL certificate validation for internal IP / self-signed certificate
const insecureAgent = new https.Agent({
  rejectUnauthorized: false,
});

const originalEnhanceMiddleware = config.server?.enhanceMiddleware;

config.server = {
  ...config.server,
  enhanceMiddleware: (metroMiddleware, server) => {
    const app = originalEnhanceMiddleware
      ? originalEnhanceMiddleware(metroMiddleware, server)
      : metroMiddleware;

    return (req, res, next) => {
      // Forward all /UHIA_BE requests directly to the UHIA backend
      if (req.url && req.url.startsWith(TARGET_PATH_PREFIX)) {
        // Handle CORS preflight if called from web or app
        if (req.method === 'OPTIONS') {
          res.writeHead(200, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
            'Access-Control-Allow-Headers': '*',
          });
          res.end();
          return;
        }

        const options = {
          hostname: TARGET_HOST,
          port: TARGET_PORT,
          path: req.url,
          method: req.method,
          headers: {
            ...req.headers,
            host: `${TARGET_HOST}:${TARGET_PORT}`,
          },
          agent: insecureAgent,
        };

        const proxyReq = https.request(options, (proxyRes) => {
          const headers = { ...proxyRes.headers };
          headers['access-control-allow-origin'] = '*';
          res.writeHead(proxyRes.statusCode || 500, headers);
          proxyRes.pipe(res);
        });

        proxyReq.on('error', (err) => {
          console.error('[Metro UHIA Proxy Error]', err.message);
          res.writeHead(502, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          });
          res.end(
            JSON.stringify({
              succeeded: false,
              message: `خطأ في وسيط الخادم (Proxy): ${err.message}`,
              data: null,
              errors: [err.message],
            })
          );
        });

        req.pipe(proxyReq);
        return;
      }

      return app(req, res, next);
    };
  },
};

module.exports = config;
