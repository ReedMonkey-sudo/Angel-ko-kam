// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "backend",
      script: "./dist/index.js",
      interpreter: "bun",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000,
      env: {
        NODE_ENV: "production",
      },
      error_file: "./logs/backend-error.log",
      out_file: "./logs/backend-out.log",
    },
  ],
};