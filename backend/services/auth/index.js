const express = require("express");
const { expressjwt: jwt } = require("express-jwt");

const { getSection } = require("../../pkg/config");
const auth = require("./handlers/auth");
const db = require("../../pkg/db");

db.init(); // Ja startuva databazata

const api = express();

api.use(express.json()); // POST, PUT so json body

api.use(
  jwt({
    secret: getSection("security").jwt_secret,
    algorithms: ["HS256"],
  }).unless({
    path: [
      // ovie ruti rabotat bez token
      "/api/auth/login",
      "/api/auth/register",
      "/api/auth/refreshToken",
      "/api/forgotPassword",
      "/api/auth/resetPassword",
    ],
  })
);

api.post("/api/auth/login", auth.login);
api.post("/api/auth/register", auth.register);
api.post("/api/refreshToken", auth.refreshToken);
api.post("/api/forgotPassword", auth.forgotPassword);
api.post("/api/auth/resetPassword", auth.resetPassword);

api.listen(getSection("services").auth.port, (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(
    "Service [auth] successfully started on port",
    getSection("services").auth.port
  );
});
