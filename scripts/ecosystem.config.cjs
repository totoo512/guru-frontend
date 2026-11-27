/**
 * PM2 config for the unpacked release directory (contents of dist/).
 *
 * Usage on the server (from the release dir):
 *   pm2 start ecosystem.config.cjs
 *   # or point script at this file after copying it next to server.js
 *
 * Do NOT set script to start-prod.sh — PM2 runs scripts with Node by default.
 */
module.exports = {
  apps: [
    {
      name: "speakguru-official-website",
      script: "server.js",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        HOSTNAME: "127.0.0.1",
        PORT: "3000",
        // ARTICLE_API_BASE_URL: "https://test-enginev2.huoideas.com/api/v1/public/seo/articles",
      },
    },
  ],
};
