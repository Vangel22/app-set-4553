const express = require("express");
const proxy = require("express-http-proxy");
const cors = require("cors");

const { getSection } = require("../../pkg/config");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));

// Storage
app.use(
  "/api/storage",
  proxy("http://127.0.0.1:10001", {
    proxyReqPathResolver: (req) => {
      const path = `/api/storage${req.url}`;
      console.log("[proxy] forwarding to:", path);
      return path;
    },
  })
);

// Auth
app.use(
  "/api/auth",
  proxy("http://127.0.0.1:10002", {
    proxyReqPathResolver: (req) => {
      const path = `/api/auth${req.url}`;
      console.log("[proxy] forwarding to:", path);
      return path;
    },
  })
);

//Post
app.use(
  "/api/posts",
  proxy("http://127.0.01:10003", {
    proxyReqPathResolver: (req) => {
      const path = `/api/posts${req.url}`;
      console.log("[proxy] forwarding to:", path);
      return path;
    },
  })
);

const PORT = process.env.PORT || getSection("services").proxy.port;

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Service [proxy] successfully started at port", PORT);
});
