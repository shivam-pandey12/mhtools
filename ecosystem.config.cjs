const port = process.env.PORT || "3000";

module.exports = {
  apps: [
    {
      name: "mh-tools",
      script: "node_modules/next/dist/bin/next",
      args: `start -p ${port}`,
      env: {
        NODE_ENV: "production",
        PORT: port
      }
    }
  ]
};
