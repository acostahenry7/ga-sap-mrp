const hanaClient = require("@sap/hana-client");
const connection = hanaClient.createConnection();
const hostname = process.env.PROD_DB_HOST || "10.1.100.146";
const defaultConnectionParams = {
  serverNode: `${hostname}:${process.env.HANA_PORT || 30015}`,
  UID: process.env.HANA_USER || "B1ADMIN",
  PWD: process.env.HANA_PASSWORD || "MC6vsaGz",
  sslValidateCertificate: "false",
};

function createHanaConnection(params) {
  if (!params) params = defaultConnectionParams;

  connection.connect(params);
}

module.exports = {
  createHanaConnection,
  db: connection,
};
