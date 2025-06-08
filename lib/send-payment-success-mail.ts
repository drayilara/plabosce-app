import { Resend } from "resend";
import PlaboscePaymentSuccessEmail from "@/components/email-templates/payment-success-mail";
import { EMAIL_SENDER } from "@/lib/constants";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function sendPaymentSuccessMail(name: string, to: string) {
  try {
    const { error } = await resend.emails.send({
      from: EMAIL_SENDER,
      to: to,
      subject: "Thank you for your support.",
      react: PlaboscePaymentSuccessEmail({ userFirstname: name }),
    });
    if (error) throw error;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
