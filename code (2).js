import express from "express";
import axios from "axios";
const app = express();
app.use(express.static("public"));

app.get("/api/locate", async (req, res) => 