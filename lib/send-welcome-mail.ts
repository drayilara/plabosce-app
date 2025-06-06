import { Resend } from "resend";
import PlabosceWelcomeEmail from "@/components/email-templates/welcome-email";
import {EMAIL_SENDER} from "@/lib/constants";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function sendWelcomeEmail(name: string, to: string) {
  try {
    const { error } = await resend.emails.send({
      from: EMAIL_SENDER,
      to: to,
      subject: 'Welcome to Plabosce',
      react: PlabosceWelcomeEmail({ userFirstname: name }),
    });
    if (error) throw error;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

