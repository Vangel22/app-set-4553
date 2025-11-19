const express = require("express");
const { expressjwt: jwt } = require("express-jwt");

const { getSection } = require("../../pkg/config");
const db = require("../../pkg/db");
const posts = require("./handlers/posts");

db.init();

const api = express();

api.use(express.json());

api.use(
  jwt({
    secret: getSection("security").jwt_secret,
    algorithms: ["HS256"],
  })
);

api.get("/api/posts", posts.getAll);
api.get("/api/posts/:id", posts.getSingle);
api.post("/api/posts", posts.create);
api.put("/api/posts/:id", posts.update);
api.delete("/api/posts/:id", posts.remove);

api.listen(getSection("services").posts.port, (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(
    "Service [posts] successfully started on port",
    getSection("services").posts.port
  );
});
