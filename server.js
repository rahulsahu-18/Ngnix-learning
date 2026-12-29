import express from "express";
import path from "node:path";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

app.get("/api/server", (req, res) => {
    res.json({
        message: "Hello from backend",
        port: PORT
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});