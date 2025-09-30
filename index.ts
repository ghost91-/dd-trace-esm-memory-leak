import express from "express";

const app = express();
const port = 3000;

app.get(
  "/",
  async (_req, _res, next) => {
    try {
      // will always throw, since the module does not exists
      // @ts-ignore
      await import("non-existing-module");
    } catch {
    }
    next();
  },
  (_req, res) => {
    res.send("Hello World!");
  }
);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
