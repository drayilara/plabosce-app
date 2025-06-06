import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);



export async function POST(req: NextRequest) {
  try {

    const {record} = await req.json()

    console.log("NEW USER: ", record);

    const name =
        record.raw_user_meta_data?.full_name ??
        record.raw_user_meta_data?.name     ??
        '';

    const {error} =  await insertUser(record);

     if (error) {
        console.error('Insert user failed:', error);
        return Response.json({ succes: false }, { status: 200 });
    }

    /* send email request */



    return Response.json({ succes: true }, { status: 200 });
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}

export async function insertUser(record) {
  const { id, email, raw_user_meta_data } = record;

  const name =
    raw_user_meta_data?.full_name ??
    raw_user_meta_data?.name ??
    null;                  

  return supabaseAdmin
    .from('users')         
    .upsert(
      {
        id,
        email,
        name,
      },
      { onConflict: 'id' }
    );
}