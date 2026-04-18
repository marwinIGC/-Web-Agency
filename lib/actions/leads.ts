"use server";

import { insertLead } from "@/lib/supabase/admin";
import { hasSupabaseConfig } from "@/lib/supabase/shared";
import type { FormState } from "@/lib/types";
import { contactSchema, projectRequestSchema } from "@/lib/validation";

export async function submitProjectRequest(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = projectRequestSchema.safeParse({
    name: formData.get("name"),
    businessName: formData.get("businessName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    serviceType: formData.get("serviceType"),
    packageName: formData.get("packageName"),
    features: formData.getAll("features"),
    timeline: formData.get("timeline"),
    budget: formData.get("budget"),
    projectDetails: formData.get("projectDetails"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the highlighted fields and try again.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!hasSupabaseConfig()) {
    return {
      success: false,
      message:
        "Supabase environment variables are not configured yet. Add them to enable lead storage.",
    };
  }

  try {
    await insertLead({
      source: "project_request",
      name: parsed.data.name,
      business_name: parsed.data.businessName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      service_type: parsed.data.serviceType,
      package_name: parsed.data.packageName,
      timeline: parsed.data.timeline,
      budget: parsed.data.budget,
      features: parsed.data.features,
      project_details: parsed.data.projectDetails,
      need_admin_dashboard: parsed.data.features.includes("Admin Dashboard"),
      need_booking_system: parsed.data.features.includes("Booking System"),
      status: "new",
    });

    return {
      success: true,
      message:
        "We’ve saved your request and can now review the project details, recommended package, and timeline.",
    };
  } catch {
    return {
      success: false,
      message:
        "Something went wrong while saving your request. Please try again after checking your Supabase table setup.",
    };
  }
}

export async function submitContactLead(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    businessName: formData.get("businessName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    projectDetails: formData.get("projectDetails"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the highlighted fields and try again.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!hasSupabaseConfig()) {
    return {
      success: false,
      message:
        "Supabase environment variables are not configured yet. Add them to enable lead storage.",
    };
  }

  try {
    await insertLead({
      source: "contact",
      name: parsed.data.name,
      business_name: parsed.data.businessName || null,
      phone: parsed.data.phone,
      email: parsed.data.email,
      service_type: "General enquiry",
      package_name: null,
      timeline: null,
      budget: null,
      features: null,
      project_details: parsed.data.projectDetails,
      need_admin_dashboard: null,
      need_booking_system: null,
      status: "new",
    });

    return {
      success: true,
      message:
        "Your message has been saved successfully. We’ll review it and reply with the next best step.",
    };
  } catch {
    return {
      success: false,
      message:
        "Something went wrong while saving your message. Please try again after checking your Supabase table setup.",
    };
  }
}
