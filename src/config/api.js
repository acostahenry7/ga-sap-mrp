module.exports = {
  url: {
    auth:
      process.env.AUTH_API_URL ||
      (process.env.NODE_ENV == "production"
        ? "https://auth-app.grupoavant.com.do/api/auth"
        : "http://localhost:3002/api/auth"),
  },
};
