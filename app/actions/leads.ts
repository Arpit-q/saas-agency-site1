"use server"

import { createClient } from "@/lib/supabase/server"

export async function updateLeadStatus(leadId: string, status: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { success: false, error: "Unauthorized" }
  }

  // Verify user is admin
  const { data: adminUser } = await supabase
    .from("admin_users")
    .select("*")
    .eq("user_id", user.id)
    .single()

  if (!adminUser) {
    return { success: false, error: "Unauthorized" }
  }

  const { error } = await supabase
    .from("leads")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", leadId)

  if (error) {
    console.error("Error updating lead status:", error)
    return { success: false, error: "Failed to update status" }
  }

  return { success: true }
}
