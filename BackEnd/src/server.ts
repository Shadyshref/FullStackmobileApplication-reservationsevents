import express from "express";
import { PrismaClient } from "./generated/prisma";
import cors from "cors";

import EventRouter from "./routes/EventRoute";
import ReservationRouter from "./routes/ReservationsRoute";
import userRouter from "./routes/userRoute";

export const db = new PrismaClient();

const app = express();
const port = 5000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/user", userRouter);
app.use("/api/events", EventRouter);
app.use("/uploads", express.static("uploads"));
app.use("/api/reservations", ReservationRouter);
console.log("JWT_SECRET from env:", process.env.JWT_SECRET);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
