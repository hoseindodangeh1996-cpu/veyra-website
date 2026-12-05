/** Shared validation for the project inquiry form (client + server). */
export type Inquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  description: string;
  language: string;
};

export type InquiryErrors = Partial<Record<"name" | "email" | "service" | "description", true>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(v: Partial<Inquiry>): InquiryErrors {
  const e: InquiryErrors = {};
  if (!v.name || v.name.trim().length < 2) e.name = true;
  if (!v.email || !EMAIL.test(v.email.trim())) e.email = true;
  if (!v.service) e.service = true;
  if (!v.description || v.description.trim().length < 20) e.description = true;
  return e;
}
