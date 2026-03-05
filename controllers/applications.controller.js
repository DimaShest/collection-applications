const Application = require("../models/Application");
const getPaginationPages = require("../utils/getPaginationPage");

const LIMIT = 4;

async function getApplications(page, sortField = "createdAt", search = null) {
  let searchParams = {};

  if (search) {
    searchParams = {
      problem: { $regex: search, $options: "i" },
    };
  }

  const skip = (page - 1) * LIMIT;

  const applicationsDB = await Application.find(searchParams)
    .skip(skip)
    .limit(LIMIT)
    .sort(sortField);

  const applications = applicationsDB.map((applicationDB) => {
    return {
      ...applicationDB._doc,
      createdAt: applicationDB.createdAt.toLocaleString(),
    };
  });

  const applicationsCount = await Application.find(
    searchParams
  ).countDocuments();

  return {
    applications,
    pagination: getPaginationPages(page, applicationsCount, LIMIT),
  };
}

async function addApplication(clientName, phone, problem) {
  let error = null;

  try {
    await Application.create({
      createdAt: new Date(),
      clientName,
      phone,
      problem,
    });

    return error;
  } catch (e) {
    if (e.toString().includes("`clientName` is required")) {
      error = "Поле «ФИО» является обязательным.";
    } else if (e.toString().includes("`phone` is required")) {
      error = "Поле «Номер телефона» является обязательным.";
    } else {
      error = e.message;
    }

    return error;
  }
}

module.exports = {
  getApplications,
  addApplication,
};
