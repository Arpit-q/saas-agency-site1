"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function submitLead(formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const email = formData.get("email") as string;
  const company = formData.get("company") as string;
  const projectType = formData.get("projectType") as string;
  const budget = formData.get("budget") as string;
  const message = formData.get("message") as string;

  if (!firstName || !lastName || !email) {
    throw new Error("Missing required fields");
  }

  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const { error } = await supabase.from("leads").insert({
    first_name: firstName,
    last_name: lastName,
    email,
    company,
    project_type: projectType,
    budget,
    message,
  });

  if (error) {
    console.error(error);
    throw new Error("Failed to submit lead");
  }

  return { success: true };
}
