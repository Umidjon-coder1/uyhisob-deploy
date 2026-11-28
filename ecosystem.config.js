// PM2 sozlamalari: production muhitida 2 ta nusxa (cluster)
const { execSync } = require("child_process");
const versiya = execSync("git rev-parse --short HEAD").toString().trim();

module.exports = {
  apps: [
    {
      name: "uyhisob-api",
      script: "server/server.js",
      instances: 2,
      exec_mode: "cluster",
      max_memory_restart: "200M",
      env_production: {
        NODE_ENV: "production",
        PORT: 5000,
        APP_VERSION: versiya,
      },
    },
  ],
};
