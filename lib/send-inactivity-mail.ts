import { Resend } from "resend";
import PlabosceInactivityEmail from "@/components/email-templates/inactivity-mail";
import { EMAIL_SENDER } from "@/lib/constants";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function sendInactivityEmail(name: string, to: string) {
  try {
    const { error } = await resend.emails.send({
      from: EMAIL_SENDER,
      to: to,
      subject: "We haven't seen you in a while",
      react: PlabosceInactivityEmail({ userFirstname: name }),
    });
    if (error) throw error;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
