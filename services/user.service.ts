"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser } from "./auth.service";

export const getUsersByEmailAddress = async (email: string) => {
  const supabase = await createSupabaseServerClient();
  const currentUser = await getCurrentUser();
  console.log("EMAIL", email);
  const { data, error } = await supabase
    .from("user")
    .select("id,email_address,full_name,avatar_url")
    .like("email_address", `%${email}%`);
  // .neq("id", currentUser?.id!);
  if (error) {
    throw new Error("Failed to get users: ", { cause: error.cause });
  }

  return data;
};
