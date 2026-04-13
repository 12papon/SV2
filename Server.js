import express from "express";
import connectionDB from "./config/database/connectionDB.js";
import corsPolicy from "./config/cors/corsPolicy.js";
import globalError from "./middleware/globalErrorHandler/globalError.js";
import userRouter from "./router/user/user.js";

const app = express();
//cors
app.use(corsPolicy);
//Built-in Body parser
app.use(
  express.json({
    limit: "10kb",
    strict: true,
    type: ["application/json", "text/plain"],
  }),
);
//all router
app.use("/users", userRouter);
//Global errorHandler
app.use(globalError);
//Server sTarting area
const startServer = async () => {
  try {
    await connectionDB();

    //Server listen
    const port = process.env.PORT;
    app.listen(port, () => {
      console.log(`Server is running Port: ${port}`);
    });
  } catch (err) {
    console.error(`Server starting has problem : ${err.message}`);
    process.exit(1);
  }
};

startServer();
