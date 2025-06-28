import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const sendHtmlMail = async ({from, to, subject, html}) => {
    await resend.emails.send({
        from,
        to,
        subject,
        html,
        });
}

export default sendHtmlMail;