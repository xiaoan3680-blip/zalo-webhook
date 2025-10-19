// index.js — phiên bản 0.3 (API key mẫu đã chèn)
const express = require("express");
const fs = require("fs");
const axios = require("axios");

const app = express();
app.use(express.json());

// =============================
// 🔧 Cấu hình trực tiếp trong file (API key mẫu đã chèn)
// =============================
const PORT = 4000;
const VERIFY_TOKEN = "123456"; // giữ giống khi bạn cấu hình trên Zalo Developer
const ZALO_ACCESS_TOKEN = "HkT01nHx5dP7vbu54tiVSrhcK00DSXzmKknJ1ZWpPwnuHH1-07S"; // ← API key (ví dụ) đã chèn

// =============================
// 1️⃣ Xác minh Webhook (Zalo gọi GET để verify)
// =============================
app.get("/webhook", (req, res) => {
    const mode = req.query["mode"];
    const token = req.query["verify_token"];
    const challenge = req.query["challenge"];

    if (mode && token === VERIFY_TOKEN) {
        console.log("✅ Webhook xác minh thành công!");
        res.status(200).send(challenge);
    } else {
        console.warn("❌ Xác minh thất bại. Sai VERIFY_TOKEN.");
        res.sendStatus(403);
    }
});

// =============================
// 2️⃣ Nhận dữ liệu từ Zalo (Webhook POST)
// =============================
app.post("/webhook", async (req, res) => {
    try {
        console.log("📩 Dữ liệu webhook từ Zalo:", JSON.stringify(req.body));
        // Ghi log ra file để kiểm tra
        fs.appendFileSync("webhook.log", JSON.stringify(req.body) + "\n");

        // Nếu bạn muốn gửi phản hồi tự động, thay USER_ID_TEST bằng ID người nhận thật
        try {
            await axios.post(
                "https://openapi.zalo.me/v2.0/oa/message",
                {
                    recipient: { user_id: "USER_ID_TEST" }, // <- THAY nếu bạn có user_id để test
                    message: { text: "✅ Webhook đã nhận dữ liệu thành công!" },
                },
                {
                    headers: { access_token: ZALO_ACCESS_TOKEN },
                }
            );
            console.log("📤 Đã gửi phản hồi về Zalo OA thành công!");
        } catch (err) {
            // Nếu gửi phản hồi thất bại (ví dụ do thiếu token), log lỗi nhưng không block webhook
            console.error("⚠️ Gửi phản hồi thất bại:", err.message || err);
        }

        res.status(200).send("OK");
    } catch (err) {
        console.error("❌ Lỗi xử lý webhook:", err);
        res.sendStatus(500);
    }
});

// =============================
// 3️⃣ Khởi chạy server
// =============================
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại cổng ${PORT}`);
});
