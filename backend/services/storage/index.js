const express = require("express");
const { expressjwt: jwt } = require("express-jwt");
const fileUpload = require("express-fileupload");

const { getSection } = require("../../pkg/config");
const storage = require("./handlers/storage");

const api = express();

api.use(
  jwt({
    secret: getSection("security").jwt_secret,
    algorithms: ["HS256"],
  })
);

api.use(fileUpload());

api.post("/api/storage", storage.upload);
api.get("/api/storage/:file", storage.download);

api.listen(getSection("services").storage.port, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(
    "Service [storage] successfully started on port",
    getSection("services").storage.port
  );
});
