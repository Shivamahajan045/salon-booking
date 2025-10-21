import cron from "node-cron";
import Appointment from "../models/appointment.js";
import { sendEmail } from "../utils/email.js";
import { User } from "../models/index.js";

// Runs every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const appointments = await Appointment.findAll({
    where: { date: tomorrow.toISOString().split("T")[0], status: "confirmed" },
    include: [User],
  });

  appointments.forEach(async (app) => {
    await sendEmail(
      app.User.email,
      "Appointment Reminder",
      `Hello ${app.User.name}, reminder: Your appointment is scheduled for ${app.date} at ${app.time}.`
    );
  });
});
