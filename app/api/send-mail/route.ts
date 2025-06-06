import { NextRequest } from "next/server";


export async function POST(req: NextRequest) {
  try {
    console.log("request: ", req.json());
    /* email to send */

   /*  if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data); */
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}