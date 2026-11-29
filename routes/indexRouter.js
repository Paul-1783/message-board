const { Router } = require("express");

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: res.app.locals.messages })
});

indexRouter.get("/new", (req, res) => {
  res.render("form")
});

indexRouter.post("/new", (req, res) => {
  res.app.locals.messages.push({ id: res.app.locals.messages.length, text: req.body.messageText, user: req.body.authorName, added: new Date() });
  res.redirect("/");
})

indexRouter.get("/details", (req, res) => {
  const detailedMessage = res.app.locals.messages.find(message => {
      return parseInt(req.query.id) === message.id;
  })
  res.render("messageDetails", { detailedMessage: detailedMessage })
})

module.exports = indexRouter;
