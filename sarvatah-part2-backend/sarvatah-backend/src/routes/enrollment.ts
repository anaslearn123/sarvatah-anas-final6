import { Router, type IRouter } from "express";
import { db, enrollmentsTable } from "@workspace/db";

const router: IRouter = Router();

// Save enrollment (called after successful payment or direct enrollment)
router.post("/enrollment", async (req, res) => {
  try {
    const { fullName, email, phone, courseName, planType, amount, paymentStatus, razorpayOrderId, razorpayPaymentId } = req.body;
    if (!fullName || !email || !phone || !courseName || !planType || amount === undefined) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }
    await db.insert(enrollmentsTable).values({
      fullName,
      email,
      phone,
      courseName,
      planType,
      amount: Number(amount),
      paymentStatus: paymentStatus || "pending",
      razorpayOrderId: razorpayOrderId || null,
      razorpayPaymentId: razorpayPaymentId || null,
    });
    res.json({ success: true });
  } catch (err) {
    req.log.error(err, "enrollment insert failed");
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
