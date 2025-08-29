const mongoose = require("mongoose");
const { Schema } = mongoose;

const PaymentSchema = new Schema({
  razorpay_order_id: {
    type: String,
    required: true,
    unique: true, // prevent duplicates
  },
  razorpay_payment_id: {
    type: String,
    required: true,
    unique: true, // prevent duplicates
  },
  razorpay_signature: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Payment = mongoose.model("payment", PaymentSchema);

module.exports = Payment;
