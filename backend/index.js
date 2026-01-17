require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");
const admin = require("firebase-admin");

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Firebase Admin
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
app.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: 1900, // ₹19 in paise
      currency: "INR",
      receipt: "mindreader_receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify payment and unlock plays
app.post("/verify-payment", async (req, res) => {
  console.log("Verify payment called with:", req.body);

  const { userId, paymentId } = req.body;

  try {
    const userRef = db.collection("users").doc(userId);
    const userSnap = await userRef.get();

    let currentMax = 2; // default

    if (userSnap.exists && userSnap.data().maxAllowedPlays) {
      currentMax = userSnap.data().maxAllowedPlays;
    }

    const newMax = currentMax + 2;

    await userRef.update({
      maxAllowedPlays: newMax,
      lastPaymentId: paymentId,
      lastPaymentAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log("Updated maxAllowedPlays to:", newMax);

    res.json({ success: true, maxAllowedPlays: newMax });
  } catch (error) {
    console.error("Payment verify error:", error);
    res.status(500).json({ error: error.message });
  }
});



app.get("/", (req, res) => {
  res.send("Mind Reader Payment Server Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
