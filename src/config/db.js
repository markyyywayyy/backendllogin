const serverlessMYSQL = require("serverless-mysql");

const db_conn = serverlessMYSQL({
  config: {
    host: "localhost",
    database: "login_register_auth",
    user: "root",
    password: "",
    port: 3306,
  },
});


module.exports = db_conn;
