import { Router, type IRouter } from "express";
import { db, newsletterTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/newsletter", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400).json({ error: "email is required" });
      return;
    }
    await db.insert(newsletterTable).values({ email }).onConflictDoNothing();
    res.json({ success: true });
  } catch (err) {
    req.log.error(err, "newsletter insert failed");
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
