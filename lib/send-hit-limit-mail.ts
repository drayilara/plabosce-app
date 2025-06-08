import React from 'react';
import { Resend } from "resend";
import HitLimitDay1 from "@/components/email-templates/limit1";
import HitLimitDay4 from "@/components/email-templates/limit4";
import HitLimitDay7 from "@/components/email-templates/limit7";
import { EMAIL_SENDER } from "@/lib/constants";

const resend = new Resend(process.env.RESEND_API_KEY!);

const templates = {
  1: HitLimitDay1,
  4: HitLimitDay4,
  7: HitLimitDay7,
} as const;

const subjects = {
  1: "You've reached your free limit on Plabosce",
  4: "Still waiting to unlock more practice?",
  7: "Get £5 off Plabosce.",
} as const;

type Offset = 1 | 4 | 7;

export default async function sendHitLimitMail(
  name: string,
  to: string,
  offset: Offset,
  code?: string
) {

    console.log({
        name, to, offset, code
    })


  const Subject  = subjects[offset];
  const Template = templates[offset];
  const props    = offset === 7
    ? { userFirstname: name, code }
    : { userFirstname: name };

  const { error } = await resend.emails.send({
    from:    EMAIL_SENDER,
    to,
    subject: Subject,
    /* @ts-ignore */
    react: Template(props),
  });
  if (error) throw error;
}
