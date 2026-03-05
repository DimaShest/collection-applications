const mongoose = require("mongoose");
const validator = require("validator");

const UserShema = mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: validator.isEmail,
      message: "Поле «Почта» заполнено неверно",
    },
  },
  password: {
    type: String,
    required: true,
  },
});

const User = mongoose.model("User", UserShema);

module.exports = User;
