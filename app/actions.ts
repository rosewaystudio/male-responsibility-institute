"use server";

import { deliverInquiry, deliverSignup, type Inquiry } from "@/lib/delivery";
import { serviceOptions, site } from "@/lib/content";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof Inquiry, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = 5000;

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim().slice(0, MAX_LEN) : "";
}

export async function submitInquiry(_prev: FormState, data: FormData): Promise<FormState> {
  // Honeypot: people never see or fill this field; bots usually do.
  if (field(data, "website")) return { status: "success", message: "Request received." };

  const inquiry: Inquiry = {
    name: field(data, "name"),
    role: field(data, "role"),
    organization: field(data, "organization"),
    email: field(data, "email"),
    phone: field(data, "phone"),
    grades: field(data, "grades"),
    students: field(data, "students"),
    services: data
      .getAll("services")
      .filter((v): v is string => typeof v === "string" && serviceOptions.includes(v)),
    start: field(data, "start"),
    message: field(data, "message"),
  };

  const fieldErrors: FormState["fieldErrors"] = {};
  if (!inquiry.name) fieldErrors.name = "Enter your name.";
  if (!inquiry.organization) fieldErrors.organization = "Enter your school or district.";
  if (!EMAIL_RE.test(inquiry.email)) fieldErrors.email = "Enter a valid email address.";
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Check the highlighted fields.", fieldErrors };
  }

  const result = await deliverInquiry(inquiry);
  if (result.delivered) {
    return { status: "success", message: "Request received. We'll reply within two business days to set up a call." };
  }
  return {
    status: "error",
    message: `Online requests aren't open yet. Email ${site.contact.email} directly.`,
  };
}

export async function submitSignup(_prev: FormState, data: FormData): Promise<FormState> {
  if (field(data, "website")) return { status: "success", message: "You're on the list." };
  const email = field(data, "email");
  if (!EMAIL_RE.test(email)) return { status: "error", message: "Enter a valid email address." };

  const result = await deliverSignup(email);
  if (result.delivered) return { status: "success", message: "You're on the list." };
  return { status: "error", message: "Email sign-up isn't open yet. Check back soon." };
}
