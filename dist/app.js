"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const router = require("express");
const app = express();
const PORT = 3000;
app.use("/api/v1", router);
app.listen(PORT, () => {
    console.log("server is running");
});
