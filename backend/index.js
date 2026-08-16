require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./Model/HoldingsModel");
const { PositionModels } = require("./Model/PositionModels");
const { OrdersModel } = require("./Model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

// ==============================
// Middleware
// ==============================

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


// ==============================
// GET ALL HOLDINGS
// ==============================

app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});

    res.json(allHoldings);
  } catch (error) {
    console.log("Holdings Error:", error);

    res.status(500).json({
      error: "Failed to fetch holdings",
    });
  }
});


// ==============================
// GET ALL POSITIONS
// ==============================

app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionModels.find({});

    res.json(allPositions);
  } catch (error) {
    console.log("Positions Error:", error);

    res.status(500).json({
      error: "Failed to fetch positions",
    });
  }
});


// ==============================
// BUY + SELL ORDER
// ==============================

app.post("/newOrder", async (req, res) => {
  try {

    console.log("Order received:", req.body);

    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
    });

    await newOrder.save();

    res.status(200).json({
      message: `${req.body.mode} order saved successfully`,
      order: newOrder,
    });

  } catch (error) {

    console.log("Error saving order:", error);

    res.status(500).json({
      error: "Failed to save order",
    });
  }
});


// ==============================
// START SERVER
// ==============================

app.listen(PORT, async () => {

  console.log(`Server started on port ${PORT}`);

  try {

    await mongoose.connect(uri);

    console.log("MongoDB connected successfully");

  } catch (error) {

    console.log("MongoDB connection error:", error);

  }

});