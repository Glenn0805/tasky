"use server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { UserType } from "@/types/board.type";
import { revalidatePath } from "next/cache";

export async function login(email: string, password: string) {
  const supabase = await createSupabaseServerClient();

  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function register(user: UserType & { password: string }) {
  const supabase = await createSupabaseServerClient();
  const { password, ...userData } = user;
  const { email_address, first_name, last_name } = userData;
  const result = await supabase.auth.signUp({
    email: email_address!,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
      data: {
        ...userData,
        full_name: `${first_name} ${last_name}`,
        avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(first_name + " " + last_name)}&background=random`,
      },
    },
  });

  return result;
}

export async function loginWithGoogle() {
  const supabase = await createSupabaseServerClient();

  return await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
}

export async function logout() {
  const supabase = await createSupabaseServerClient();

  return await supabase.auth.signOut();
}

export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  return userData.user;
}

export async function updateUserDetails(user: UserType) {
  const supabase = await createSupabaseServerClient();
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    throw new Error("User not authenticated");
  }
  const { data, error } = await supabase
    .from("user")
    .upsert(
      { ...user, full_name: `${user.first_name} ${user.last_name}` },
      { onConflict: "id" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update user details : ${error.message}`);
  }

  return data;
}

export async function getUserDetails() {
  const supabase = await createSupabaseServerClient();
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    throw new Error("User not authenticated");
  }
  const { data, error, count } = await supabase
    .from("user")
    .select("*")
    .eq("id", currentUser.id)
    .limit(1)
    .maybeSingle();
  if (error) {
    throw new Error(
      `Failed to get user details: ${count} \n Error: ${error.message}`,
    );
  }

  if (!data?.id) {
    const updatedData = await updateUserDetails({
      email_address: currentUser.email,
      avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.email!)}?background=random`,
    });
    console.log("first");
    return updatedData;
  }

  return data;
}
