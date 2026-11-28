"use server";

export type ContactState = {
  ok: boolean;
  message: string;
  fieldErrors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!emailPattern.test(email)) fieldErrors.email = "Enter a valid email.";
  if (message.length < 10)
    fieldErrors.message = "Tell us a bit more (at least 10 characters).";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  // Wire to Resend/SMTP when env vars are set. For now, log server-side in dev.
  console.info("[marspanel contact]", { name, email, company, message });

  return {
    ok: true,
    message:
      "Thank you. We received your message and will respond shortly.",
  };
}