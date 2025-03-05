import supabase from "@/lib/supabaseClient";

export async function updateUserField(
  userId: string,
  fieldName: string,
  newValue: any
) {
  const { data, error } = await supabase
    .from("users")
    .update({ [fieldName]: newValue })
    .eq("id", userId);

  if (error) {
    console.error("Error updating user field:", error);
    return null;
  }
  return data;
}
