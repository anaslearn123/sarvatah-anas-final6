import { Router, type IRouter } from "express";
import { db, pageVisitsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/page-visit", async (req, res) => {
  try {
    const { page, referrer } = req.body;
    if (page) {
      await db.insert(pageVisitsTable).values({ page, referrer: referrer || null });
    }
  } catch (_err) {
    // fire-and-forget — ignore errors
  }
  res.json({ ok: true });
});

export default router;
