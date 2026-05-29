import express from "express";
import { config } from "dotenv";

config();
const app = express();
const PORT = 3500;

import authRoute from "./routes/authRoute.js";
import staffRoute from "./routes/staffRoute.js";
import feesRoute from "./routes/feesRoutes.js";
import studentRoute from "./routes/studentRoute.js";
import annoucementRoute from "./routes/annoucementRoute.js";
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRoute);
app.use("/staff", staffRoute);
app.use("/fees", feesRoute);
app.use("/student", studentRoute);
app.use("/announcement", annoucementRoute);

app.listen(PORT, () => {
  console.log(`listening at http://localhost:${PORT}`);
});
