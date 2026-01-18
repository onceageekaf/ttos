import { Resend } from "resend"
import { NextResponse } from "next/server"
import { env } from "@/lib/env"

const resend = env.resend.apiKey ? new Resend(env.resend.apiKey) : null

export async function POST(request: Request) {
  try {
    const { name, email, reasons, message } = await request.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }

    if (!name || name.trim() === "") {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      )
    }

    if (!message || message.trim() === "") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    if (!resend) {
      console.error("RESEND_API_KEY is not configured")
      return NextResponse.json(
        { error: "Email service not configured. Please set RESEND_API_KEY in .env.local" },
        { status: 500 }
      )
    }

    const reasonsText = reasons && reasons.length > 0 
      ? `\n\nReasons:\n${reasons.join("\n")}`
      : ""

    const emailBody = `Name: ${name}\nEmail: ${email}${reasonsText}\n\nMessage:\n${message}`

    const result = await resend.emails.send({
      from: env.resend.fromEmail,
      to: "ash@ttos.ai",
      subject: "Contact from website",
      text: emailBody,
    })

    if (result.error) {
      throw new Error(result.error.message || "Failed to send email")
    }

    return NextResponse.json({ success: true, messageId: result.data?.id })
  } catch (error: any) {
    console.error("Error sending email:", error)
    console.error("Error details:", JSON.stringify(error, null, 2))
    return NextResponse.json(
      { error: error.message || "Failed to send email", details: error },
      { status: 500 }
    )
  }
}
