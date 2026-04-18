import { z } from "zod";

export const projectRequestSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  businessName: z.string().min(2, "Enter your business name."),
  phone: z.string().min(6, "Enter a valid phone number."),
  email: z.string().email("Enter a valid email address."),
  serviceType: z.string().min(1, "Select a service."),
  packageName: z.string().min(1, "Select a package."),
  features: z.array(z.string()).optional().default([]),
  timeline: z.string().min(1, "Select a timeline."),
  budget: z.string().min(1, "Select a budget."),
  projectDetails: z.string().min(20, "Please share a few more project details."),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  businessName: z.string().optional().default(""),
  phone: z.string().min(6, "Enter a valid phone number."),
  email: z.string().email("Enter a valid email address."),
  projectDetails: z.string().min(12, "Tell us a little more about your enquiry."),
});

export const adminLoginSchema = z.object({
  email: z.string().email("Enter a valid admin email."),
  password: z.string().min(6, "Enter your admin password."),
});
