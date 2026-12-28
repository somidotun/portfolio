import { NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/components";
import { contactSchema } from "@/lib/validations/contact";
import { ContactEmail } from "@/components/emails/ContactEmail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid form input",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL ?? "delivered@resend.dev";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please add RESEND_API_KEY to .env.local or reach out via LinkedIn/WhatsApp.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, subject, message } = parsed.data;
    const html = await render(ContactEmail({ name, email, subject, message }));

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html,
      text: `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          error:
            process.env.NODE_ENV !== "production"
              ? error.message
              : "Failed to send message. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while processing your request." },
      { status: 500 }
    );
  }
}
