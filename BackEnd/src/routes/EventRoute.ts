import express from "express";
import multer from "multer";
import {
  addEvent,
  deleteEvent,
  listEvent,
  listEventById,
} from "../controllers/EventConrollers";

const EventRouter = express.Router();

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

EventRouter.post("/add", upload.single("image"), (req: any, res: any) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Image is required." });
  }
  addEvent(req, res);
  console.log(req.body.endTime);
});
EventRouter.get("/list", listEvent);
EventRouter.delete("/delete/:id", deleteEvent);
EventRouter.get("/:id",listEventById)

export default EventRouter;
