"use server";

import { z } from "zod";
import { Resend } from "resend";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().max(0, "Bot detected"), // Must be empty
});

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Get IP for rate limiting
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") ?? "127.0.0.1";

  // Check rate limit
  const rateLimitResult = await checkRateLimit(ip);
  if (!rateLimitResult.success) {
    return {
      success: false,
      message: "Too many requests. Please try again later.",
    };
  }

  // Parse form data
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    honeypot: formData.get("website") ?? "", // Honeypot field
  };

  // Validate with Zod
  const result = contactSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      message: "Please check your inputs.",
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, phone, subject, message } = result.data;

  // Send email via Resend (if configured)
  if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_TO) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "ALS Website <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL_TO,
        subject: subject || `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      // Don't expose internal error details
      return {
        success: false,
        message: "Failed to send message. Please try again later.",
      };
    }
  } else {
    // Development mode - just log
    console.log("Contact form submission (dev mode):", { name, email, phone, subject, message });
  }

  return {
    success: true,
    message: "Thank you! Your message has been sent successfully.",
  };
}
