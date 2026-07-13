import { Router, type IRouter } from "express";
import { db, contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const { fullName, email, phone, interestedCourse, message } = req.body;
    if (!fullName || !email) {
      res.status(400).json({ error: "fullName and email are required" });
      return;
    }
    await db.insert(contactsTable).values({ fullName, email, phone: phone || null, interestedCourse: interestedCourse || null, message: message || null });
    res.json({ success: true });
  } catch (err) {
    req.log.error(err, "contact insert failed");
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
