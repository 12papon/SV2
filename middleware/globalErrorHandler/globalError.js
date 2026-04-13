const globalError = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";
  let error = { ...err };
  error.message = err.message;
  error.name = err.name;

  if (err.name === "ValidationError") {
    const dbErrors = Object.values(err.errors).map((el) => el.message);
    error.message = `Invalid input data : ${dbErrors.join(".")}`;
    error.statusCode = 400;
  }
  //development mode error status hiding
  if (process.env.NODE_ENV === "development") {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  } else {
    res.status(err.statusCode).json({
      status: err.status,
      message:
        error.message || err.isOperational
          ? err.message
          : "Somthing want wrong!",
    });
  }
};

export default globalError;
