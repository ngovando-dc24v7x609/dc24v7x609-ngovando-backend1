const express = require("express");
const cors = require("cors");
const ApiError = require("./app/api-error");

const app = express();

app.use(cors());
app.use(express.json());

const contactsRouter = require("./app/routes/contact.route");
app.use("/api/contacts",contactsRouter);

// Middleware xử lý khi route không tồn tại (404)
app.use((req, res, next) => {
  // Code này chạy khi không có route nào khớp với yêu cầu
  return next(new ApiError(404, "Resource not found"));
});

// Middleware xử lý lỗi tổng quát
app.use((err, req, res, next) => {
  return res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to contact book application." });
});


module.exports = app;