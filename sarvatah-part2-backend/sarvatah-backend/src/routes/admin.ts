import { Router, type IRouter } from "express";
import { db, contactsTable, enrollmentsTable, newsletterTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

// Basic auth middleware
function requireAdmin(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Basic ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const decoded = Buffer.from(authHeader.slice(6), "base64").toString("utf8");
    const [user, pass] = decoded.split(":");
    const adminPassword = process.env.ADMIN_PASSWORD || "sarvatah2024";
    if (user === "admin" && pass === adminPassword) {
      next();
    } else {
      res.status(401).json({ error: "Unauthorized" });
    }
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
}

router.get("/admin/contacts", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(contactsTable).orderBy(desc(contactsTable.createdAt));
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/admin/enrollments", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(enrollmentsTable).orderBy(desc(enrollmentsTable.createdAt));
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/admin/newsletter", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(newsletterTable).orderBy(desc(newsletterTable.createdAt));
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
