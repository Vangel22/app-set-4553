const mongoose = require("mongoose");
const config = require("../config");

const init = () => {
  const url = config.getSection("db").url;

  // ${username}: Your MongoDB username
  // ${password}: Your MongoDB password
  // ${url}: The URL of your MongoDB cluster or server (excluding the port number)
  // ${dbname}: The name of the MongoDB database you want to connect to
  // const username = config.getSection("db").username;
  // const dbname = config.getSection("db").dbname;

  const { username, password, dbname, host } = config.getSection("db");
  const dsn = `mongodb+srv://${username}:${password}@${host}/${dbname}?retryWrites=true&w=majority`;

  mongoose
    .connect(dsn)
    .then((res) => console.log("DB connected!"))
    .catch((err) => console.log("Failed to connect!"))
    .finally(() => console.log("Finaly done!"));
};

module.exports = {
  init,
};
