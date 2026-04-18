import { createClient } from "@supabase/supabase-js";

import type { LeadRecord } from "@/lib/types";

let adminClient: ReturnType<typeof createClient> | null = null;

function getSupabaseAdmin() {
  if (adminClient) {
    return adminClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase admin environment variables are missing.");
  }

  adminClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return adminClient;
}

export async function insertLead(values: Omit<LeadRecord, "id" | "created_at">) {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("leads").insert(values as never);
  if (error) throw error;
}

export async function getLeads(filters?: {
  service?: string;
  packageName?: string;
}) {
  const supabase = getSupabaseAdmin();
  let query = supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters?.service) {
    query = query.eq("service_type", filters.service);
  }

  if (filters?.packageName) {
    query = query.eq("package_name", filters.packageName);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as LeadRecord[];
}

export async function setLeadStatus(id: string, status: LeadRecord["status"]) {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("leads")
    .update({ status } as never)
    .eq("id", id);
  if (error) throw error;
}
