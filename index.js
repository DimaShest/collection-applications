const express = require("express");
const chalk = require("chalk");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { loginUser } = require("./controllers/users.controller");
const auth = require("./middlewares/auth");
const {
  addApplication,
  getApplications,
} = require("./controllers/applications.controller");
const e = require("express");

const port = 3000;
const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.resolve(__dirname, "public")));
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.get("/application-form", async (req, res) => {
  res.render("application-form", {
    application: { clientName: "", phone: "", problem: "" },
    error: null,
    sentSuccessfully: false,
  });
});

app.post("/application-form", async (req, res) => {
  setTimeout(async () => {
    const { clientName, phone, problem } = req.body;
    const error = await addApplication(clientName, phone, problem);

    if (error) {
      res.render("application-form", {
        application: { clientName, phone, problem },
        error,
        sentSuccessfully: false,
      });

      return;
    }

    res.render("application-form", {
      application: { clientName: "", phone: "", problem: "" },
      error,
      sentSuccessfully: true,
    });
  }, 500);
});

app.get("/login", async (req, res) => {
  res.render("login", {
    owner: { email: "", password: "" },
    error: null,
  });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const token = await loginUser(email, password);

    res.cookie("token", token, { httpOnly: true });

    res.redirect("/applications");
  } catch (e) {
    res.render("login", {
      owner: { email, password },
      error: e.message,
    });
  }
});

app.get("/logout", (req, res) => {
  res.cookie("token", "", { httpOnly: true });

  res.redirect("/login");
});

app.use(auth);

app.get("/applications", async (req, res) => {
  const page = 1;
  const { applications, pagination } = await getApplications(page);

  res.render("applications", {
    applications,
    pagination,
  });
});

app.get("/applications&:sortField&:page&:search", async (req, res) => {
  const sortField = req.params.sortField.split("=")[1];
  const page = req.params.page.split("=")[1];
  const search = req.params.search.split("=")[1];

  const { applications, pagination } = await getApplications(
    page,
    sortField,
    search
  );

  res.send({ applications, pagination });
});

mongoose
  .connect("mongodb://user:mongopass@localhost:27017/testdb?authSource=admin")
  .then(() => {
    app.listen(port, () => {
      console.log(chalk.green(`Server has been started on port ${port}...`));
    });
  });
