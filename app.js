const express = require("express");
const app = express();
const path = require("node:path");

const indexRouter = require("./routes/indexRouter")


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// for ejs
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const messages = [
  {
    id: 0,
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id: 1,
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

app.locals.messages = messages;

app.use("/", indexRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My second Express app - listening on port ${PORT}!`);
});
