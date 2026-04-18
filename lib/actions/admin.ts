"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { clearAdminSession, getAdminSession, setAdminSession } from "@/lib/auth";
import { setLeadStatus } from "@/lib/supabase/admin";
import { adminLoginSchema } from "@/lib/validation";

export async function authenticateAdmin(
  _previousState: {
    message: string;
    errors: Record<string, string[] | undefined>;
  },
  formData: FormData,
) {
  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      message: "Please enter valid admin credentials.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const expectedEmail = process.env.ADMIN_EMAIL || "admin@webagencykw.com";
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedPassword) {
    return {
      message: "ADMIN_PASSWORD is not configured yet.",
      errors: {},
    };
  }

  if (
    parsed.data.email.toLowerCase() !== expectedEmail.toLowerCase() ||
    parsed.data.password !== expectedPassword
  ) {
    return {
      message: "The email or password is incorrect.",
      errors: {},
    };
  }

  await setAdminSession(parsed.data.email);
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function updateLeadStatus(formData: FormData) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");

  if (!id || !["new", "contacted", "proposal_sent", "closed"].includes(status)) {
    return;
  }

  await setLeadStatus(id, status as "new" | "contacted" | "proposal_sent" | "closed");
  revalidatePath("/admin");
}
