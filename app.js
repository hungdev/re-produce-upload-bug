const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

const moduleVersions = {
  "1.0": {
    AuthModule: "1.0.9",
    ERPUserModule: "1.1.2",
    ERPModule: "2.1.3",
  },
  "2.0": {
    AuthModule: "2.0.1",
    ERPUserModule: "2.1.5",
    ERPModule: "3.0.1",
  },
  "3.0": {
    AuthModule: "3.0.0",
    ERPUserModule: "3.1.0",
    ERPModule: "4.0.0",
  },
};

app.get("/version/:version", (req, res) => {
  const { version } = req.params;

  if (!moduleVersions[version]) {
    return res.status(404).json({
      error: "Version not found",
      availableVersions: Object.keys(moduleVersions),
    });
  }

  res.json(moduleVersions[version]);
});

app.get("/version", (req, res) => {
  const version = req.query.version;

  if (!version) {
    return res.status(400).json({
      error: "Version parameter is required",
      availableVersions: Object.keys(moduleVersions),
    });
  }

  if (!moduleVersions[version]) {
    return res.status(404).json({
      error: "Version not found",
      availableVersions: Object.keys(moduleVersions),
    });
  }

  res.json(moduleVersions[version]);
});

app.get("/", (req, res) => {
  res.json({
    message: "Version API Server",
    endpoints: ["GET /version/:version", "GET /version?version=x.x"],
    availableVersions: Object.keys(moduleVersions),
  });
});

app.listen(port, () => {
  console.log(`Version API server running at http://localhost:${port}`);
});

module.exports = app;
