import morgan from "morgan";
import cookieParser from "cookie-parser";

app.use((err, req, res, next) => {
  console.error(err);

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      isSuccess: false,
      code: err.statusCode,
      message: err.message,
    });
  }

  return res.status(500).json({
    isSuccess: false,
    code: 500,
    message: "서버 내부 오류",
  });
});