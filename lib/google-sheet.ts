// lib/googleSheets.ts
import { google } from "googleapis";
import path from "path";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];
const SPREADSHEET_ID = process.env.AFFILIATE_SPREADSHEET_ID!;

async function getAuthClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: path.resolve(process.cwd(), "config/sheet-sa.json"),
    scopes: SCOPES,
  });
  return await auth.getClient();
}

async function getSheetsClient() {
  const authClient = await getAuthClient();
  /* @ts-ignore */
  return google.sheets({ version: "v4", auth: authClient });
}

export interface AffiliateRow {
  timestamp: string; // → goes into column A
  userId: string; // → column B
  userEmail: string; // → column C
  affiliateId: string; // → column D
  promoCode?: string; // → column E
  affiliateCode?: string; // → column F (if you actually need it)
  commissionAmount: string; // → column G
  checkoutSessionId: string; // → column H
  status?: string; // → column I
}

export default async function appendAffiliateRow(row: AffiliateRow) {
  const sheets = await getSheetsClient();

  const values = [
    [
      row.timestamp,
      row.userId,
      row.userEmail,
      row.affiliateId,
      row.promoCode ?? "",
      row.affiliateCode ?? "",
      row.commissionAmount,
      row.checkoutSessionId,
      row.status ?? "Pending",
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    // If your tab is named “Sheet1”:
    range: "Sheet1!A1:I",
    // If you renamed it (for example) “Affiliate Payouts”, use:
    // range: "Affiliate Payouts!A1:I",
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values },
  });
}
