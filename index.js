import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// POST /push
// body: { expoPushToken, title, body, data }
app.post("/push", async (req, res) => {
    try {
        const { expoPushToken, title, body, data } = req.body;

        if (!expoPushToken) {
            return res.status(400).json({ message: "Missing expoPushToken" });
        }

        const message = {
            to: expoPushToken,
            sound: "default",
            title: title || "Hello",
            body: body || "Test push notification",
            data: data || { screen: "Profile" },
        };

        const r = await fetch("https://exp.host/--/api/v2/push/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(message),
        });

        const result = await r.json();
        res.json(result);
    } catch (e) {
        res.status(500).json({ message: e?.message || "Server error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Push API running on port", PORT));