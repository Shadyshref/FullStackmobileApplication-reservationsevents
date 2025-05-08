import express from "express";
import authMiddleWare from "../middleware/auth";
import {
  cancelReservations,
  registerEvent,
  showAllReservations,
  showRegister,
} from "../controllers/ReservationsControllers";

const ReservationRouter = express.Router();

ReservationRouter.post("/registerEvent", authMiddleWare, registerEvent);

ReservationRouter.get("/Myreservations", authMiddleWare, showRegister);
ReservationRouter.delete("/CancelMyreservations/:id", cancelReservations);
ReservationRouter.get("/showAllReservations", showAllReservations);

export default ReservationRouter;
