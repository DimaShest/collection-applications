const mongoose = require("mongoose");
const validator = require("validator");

const ApplicationShema = mongoose.Schema({
  createdAt: {
    type: Date,
    required: true,
  },
  clientName: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
    validate: {
      validator:
        /^\(?(\+7|[8])\)?[ ]{1}?([0-9]{3})?[ ]{1}?([0-9]{3})?[ ]{1}?([0-9]{2})?[ ]{1}?([0-9]{2})$/,
      message:
        "Неверная маска номера телефона. Маска номера телефона (+7 999 888 22 11)",
    },
  },
  problem: {
    type: String,
  },
});

const Application = mongoose.model("Application", ApplicationShema);

module.exports = Application;
