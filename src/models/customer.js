const mongoose = require("mongoose");
const validator = require("validator");

// Schema
const customerSchema = mongoose.Schema(
  {
    firstName: { type: String, required: true, minLength: 4, maxLength: 50 },
    lastName: { type: String },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Email is not valid");
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!validator.isStrongPassword(password)) {
          throw new Error(
            "Password must contain atleast 1 uppercase, 1 lowercase, 1 number, 1 special symbol"
          );
        }
      },
    },
    gender: { type: String, required: true },
    age: { type: String, required: true },
  },
  { timestamps: true }
);

// Model
const customerModel = mongoose.model("Customers", customerSchema);

module.exports = customerModel;
