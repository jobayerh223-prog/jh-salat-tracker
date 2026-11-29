const express = require('express');
const path = require('path');

function createApp() {
  const app = express();
  const rootDir = __dirname;

  app.disable('x-powered-by');

  // Serve subpages, styles, and fonts under /pages
  app.use('/pages', express.static(path.join(rootDir, 'pages')));

  // Serve the Android APK download
  app.get('/JH-Salat-Tracker.apk', (_req, res) => {
    res.type('application/vnd.android.package-archive');
    res.sendFile(path.join(rootDir, 'JH-Salat-Tracker.apk'));
  });

  // Serve the main landing page
  app.get(['/', '/index.html'], (_req, res) => {
    res.sendFile(path.join(rootDir, 'index.html'));
  });

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const app = createApp();
  app.listen(port, host, () => {
    console.log(`JH Salat Tracker server running at http://${host}:${port}`);
  });
}

module.exports = { createApp };
