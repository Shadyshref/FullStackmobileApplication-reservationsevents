import { db } from "../server";
const registerEvent = async (req: any, res: any) => {
  const { eventId } = req.body;
  const userId = req.user?.userId;

  try {
    if (!eventId || !userId) {
      return res.status(400).json({ error: "Missing required fields." });
    }

    const event = await db.event.findUnique({ where: { id: eventId } });

    if (!event) {
      return res.status(404).json({ error: "Event not found." });
    }

    if (event.availableSeats <= 0) {
      return res.status(400).json({ error: "No seats available for this event." });
    }

    const existing = await db.registration.findFirst({
      where: { eventId, userId },
    });

    if (existing) {
      return res.status(400).json({ error: "You are already registered for this event." });
    }

    const [register] = await db.$transaction([
      db.registration.create({
        data: {
          userId,
          eventId,
        },
      }),
      db.event.update({
        where: { id: eventId },
        data: {
          availableSeats: { decrement: 1 },
        },
      }),
    ]);

    return res.status(201).json({
      message: "The event was successfully registered.",
      register,
    });

  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ error: "An error occurred while registering." });
  }
};



const showRegister = async (req: any, res: any) => {
  const userId = req.user?.userId;

  try {
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const registered = await db.registration.findMany({
      where: { userId },
      include: {
        event: true,
      },
    });

    res.json({ success: true, reservations: registered });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
const showAllReservations = async (req: any, res: any) => {
  try {
    const allReservations = await db.registration.findMany({
      include: {
        event: true, 
        user: true,  
      },
    });

    res.json({ success: true, reservations: allReservations });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


const cancelReservations = async (req: any, res: any) => {
    const { id } = req.params;
  
    try {
      const existingEvent = await db.registration.findUnique({ where: { id } });
  
      if (!existingEvent) {
        return res.status(404).json({ success: false, message: 'Event not found' });
      }
  
      await db.registration.delete({ where: { id } });
  
      res.json({ success: true, message: 'Event deleted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Error deleting event' });
    }
  };
 
  

export {registerEvent,showRegister,cancelReservations,showAllReservations}