// index.js
const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware đọc JSON
app.use(bodyParser.json());

// Route test
app.get("/", (req, res) => {
    res.send("Zalo Webhook đang hoạt động ✅");
});

// Route nhận webhook
app.post("/webhook", (req, res) => {
    console.log("📩 Nhận webhook từ Zalo:", req.body);

    // Ghi log ra file để kiểm tra
    fs.appendFileSync("webhook.log", JSON.stringify(req.body) + "\n");

    res.status(200).send("OK");
});

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại cổng ${PORT}`);
});
