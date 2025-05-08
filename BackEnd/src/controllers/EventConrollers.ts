import { db } from "../server";

const addEvent = async (req: any, res: any) => {
  if (!req.file) {
    return res.json({ success: false, message: "No image uploaded" });
  }

  const image_filename = `${req.file.filename}`;

  try {
    const food = await db.event.create({
      data: {
        name: req.body.name,
        title: req.body.title,
        description: req.body.description,
        price: parseFloat(req.body.price),
        country: req.body.country,
        startTime: new Date(req.body.startTime),
        endTime: req.body.endTime && req.body.endTime.trim() !== "" 
        ? new Date(req.body.endTime) 
        : undefined,
        image: image_filename,
      
      },
    });
    res.json({ success: true, message: "Event added ", data: food });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "error" });
  }
};
const listEvent = async (req: any, res: any) => {
  try {
    const events = await db.event.findMany();  
    if (!events) {
      return res.status(404).json({ success: false, message: "No events found" });
    }
    res.json({ success: true, data: events });  
  } catch (error) {
    console.error(error);  
    return res.status(500).json({ success: false, message: "Internal server error" });  
  }
};
const listEventById = async (req: any, res: any) => {
  const { id } = req.params;

  try {
    const event = await db.event.findUnique({
      where: { id },
    });

    if (!event) {
      return res.status(404).json({ error: "Event not found." });
    }

    res.json(event);
  } catch (error) {
    console.error("Error fetching event:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};



const deleteEvent = async (req: any, res: any) => {
    const { id } = req.params;
  
    try {
      const existingEvent = await db.event.findUnique({ where: { id } });
  
      if (!existingEvent) {
        return res.status(404).json({ success: false, message: 'Event not found' });
      }
  
      await db.event.delete({ where: { id } });
  
      res.json({ success: true, message: 'Event deleted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Error deleting event' });
    }
  };
  

export{addEvent,listEvent,deleteEvent,listEventById}