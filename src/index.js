import express from "express";
import { config } from "dotenv";

config();
const app = express();
const PORT = 3500;

import userRoutes from "./routes/userRoutes.js";
import staffRoute from "./routes/staffRoutes.js";
import resultRoute from "./routes/resultRoutes.js"
import feesRoute from "./routes/feesRoutes.js";
import studentRoute from "./routes/studentRoutes.js";
import annoucementRoute from "./routes/annoucementRoute.js";
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/user", userRoutes);
app.use("/staff", staffRoute);
app.use("/fees", feesRoute);
app.use("/student", studentRoute);
app.use("/result", resultRoute)
app.use("/announcement", annoucementRoute);

app.listen(PORT, () => {
  console.log(`listening at http://localhost:${PORT}`);
});
