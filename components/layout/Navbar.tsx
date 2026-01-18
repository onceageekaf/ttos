"use client"

import { useState } from "react"
import Link from "next/link"
import PageShell from "@/components/layout/PageShell"
import Logo from "@/components/elements/Logo"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail } from "lucide-react"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string): boolean {
  return emailRegex.test(email.trim())
}

export default function Navbar() {
  const [contactEmail, setContactEmail] = useState("")
  const [contactEmailError, setContactEmailError] = useState("")
  const [waitlistEmail, setWaitlistEmail] = useState("")
  const [waitlistEmailError, setWaitlistEmailError] = useState("")
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [contactReasons, setContactReasons] = useState({
    likeIdea: false,
    wantToPartner: false,
    investor: false,
    disagree: false,
  })

  const handleContactEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setContactEmail(value)
    if (value && !isValidEmail(value)) {
      setContactEmailError("Please enter a valid email address")
    } else {
      setContactEmailError("")
    }
  }

  const handleWaitlistEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setWaitlistEmail(value)
    if (value && !isValidEmail(value)) {
      setWaitlistEmailError("Please enter a valid email address")
    } else {
      setWaitlistEmailError("")
    }
  }

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    
    if (!isValidEmail(email)) {
      setContactEmailError("Please enter a valid email address")
      return
    }

    const name = formData.get("name") as string
    const message = formData.get("message") as string
    
    const selectedReasons = []
    if (contactReasons.likeIdea) selectedReasons.push("I like the idea and have some comments")
    if (contactReasons.wantToPartner) selectedReasons.push("I will like to partner")
    if (contactReasons.investor) selectedReasons.push("I am an investor and will like to know more")
    if (contactReasons.disagree) selectedReasons.push("I do not agree with ttOS")

    setContactEmailError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          reasons: selectedReasons,
          message,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit")
      }

      setContactSubmitted(true)
    } catch (error: any) {
      console.error("Error submitting contact form:", error)
      setContactEmailError(error.message || "Something went wrong. Please try again.")
    }
  }

  const handleWaitlistSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    
    if (!isValidEmail(email)) {
      setWaitlistEmailError("Please enter a valid email address")
      return
    }

    setWaitlistEmailError("")

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit")
      }

      setWaitlistSubmitted(true)
    } catch (error: any) {
      console.error("Error submitting waitlist:", error)
      setWaitlistEmailError(error.message || "Something went wrong. Please try again.")
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur">
      <PageShell width="cards" className="relative flex h-14 items-center">
        <Link href="/" className="flex items-center gap-2">
          <Logo width={24} height={24} />
          <span className="text-sm font-semibold text-black">ttOS</span>
        </Link>

        <div className="ml-auto flex items-center gap-4">
          <Dialog
            onOpenChange={(open: boolean) => {
              if (!open) {
                setContactEmail("")
                setContactEmailError("")
                setContactSubmitted(false)
                setContactReasons({
                  likeIdea: false,
                  wantToPartner: false,
                  investor: false,
                  disagree: false,
                })
              }
            }}
          >
            <DialogTrigger asChild>
              <Button size="default" variant="outline">Contact us</Button>
            </DialogTrigger>
            <DialogContent 
              className="sm:top-0 sm:right-0 sm:left-auto sm:m-6 sm:max-w-[360px] sm:translate-x-0 sm:translate-y-0 p-6"
            >
              {contactSubmitted ? (
                <div className="flex flex-col items-center gap-4 text-center py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Logo width={20} height={20} />
                    <span className="text-sm font-semibold text-black">ttOS</span>
                  </div>
                  <p className="text-base text-neutral-900 leading-relaxed">
                    Thank you for contacting us.
                    <br />
                    We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-center items-center gap-2">
                    <Logo width={20} height={20} />
                    <span className="text-sm font-semibold text-black">ttOS</span>
                  </div>
                  <DialogHeader className="space-y-1.5 text-center">
                    <DialogTitle className="text-xl font-semibold leading-tight">
                      Contact us
                    </DialogTitle>
                  </DialogHeader>
                  <DialogDescription className="text-sm text-muted-foreground text-left">
                    Send us a message and we&apos;ll get back to you as soon as possible.
                  </DialogDescription>
                  <div className="w-full space-y-3">
                    <div className="grid gap-2">
                      <Label htmlFor="contact-name" className="text-sm">Name</Label>
                      <Input id="contact-name" name="name" className="h-10 text-sm" required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="contact-email" className="text-sm">Email</Label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={contactEmail}
                        onChange={handleContactEmailChange}
                        pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                        className={`h-10 text-sm ${contactEmailError ? "border-destructive aria-invalid:border-destructive" : ""}`}
                        aria-invalid={contactEmailError ? "true" : "false"}
                        required
                      />
                      {contactEmailError && (
                        <p className="text-xs text-destructive text-left">{contactEmailError}</p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label className="text-sm">Select all that apply</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="like-idea"
                            checked={contactReasons.likeIdea}
                            onCheckedChange={(checked) =>
                              setContactReasons({ ...contactReasons, likeIdea: checked === true })
                            }
                          />
                          <Label
                            htmlFor="like-idea"
                            className="text-sm font-normal cursor-pointer"
                          >
                            I like the idea and have some comments
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="want-partner"
                            checked={contactReasons.wantToPartner}
                            onCheckedChange={(checked) =>
                              setContactReasons({ ...contactReasons, wantToPartner: checked === true })
                            }
                          />
                          <Label
                            htmlFor="want-partner"
                            className="text-sm font-normal cursor-pointer"
                          >
                            I will like to partner
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="investor"
                            checked={contactReasons.investor}
                            onCheckedChange={(checked) =>
                              setContactReasons({ ...contactReasons, investor: checked === true })
                            }
                          />
                          <Label
                            htmlFor="investor"
                            className="text-sm font-normal cursor-pointer"
                          >
                            I am an investor and will like to know more
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="disagree"
                            checked={contactReasons.disagree}
                            onCheckedChange={(checked) =>
                              setContactReasons({ ...contactReasons, disagree: checked === true })
                            }
                          />
                          <Label
                            htmlFor="disagree"
                            className="text-sm font-normal cursor-pointer"
                          >
                            I do not agree with ttOS
                          </Label>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="contact-message" className="text-sm">Message</Label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        placeholder="Thank you for taking the time to reach out. I will get back to you as soon as possible. Thanks, Ash"
                        className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm leading-relaxed shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="default"
                      className="w-full bg-neutral-900 hover:bg-neutral-800 text-white"
                    >
                      Send
                    </Button>
                    </div>
                  </div>
                </form>
              )}
            </DialogContent>
          </Dialog>

          <Dialog
            onOpenChange={(open: boolean) => {
              if (!open) {
                setWaitlistSubmitted(false)
                setWaitlistEmail("")
                setWaitlistEmailError("")
              }
            }}
          >
            <DialogTrigger asChild>
              <Button size="default">Join Waitlist</Button>
            </DialogTrigger>
            <DialogContent 
              className="sm:top-0 sm:right-0 sm:left-auto sm:m-6 sm:max-w-[360px] sm:translate-x-0 sm:translate-y-0 p-6"
            >
              {waitlistSubmitted ? (
                <div className="flex flex-col items-center gap-4 text-center py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Logo width={20} height={20} />
                    <span className="text-sm font-semibold text-black">ttOS</span>
                  </div>
                  <p className="text-base text-neutral-900 leading-relaxed">
                    Thank you for joining the waitlist.
                    <br />
                    Your support is much appreciated.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit}>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-center items-center gap-2">
                      <Logo width={40} height={40} />
                      <span className="text-sm font-semibold text-black">ttOS</span>
                    </div>
                    <DialogHeader className="space-y-1.5 text-center">
                      <DialogTitle className="text-xl font-semibold leading-tight">
                        Get Early Access
                      </DialogTitle>
                    </DialogHeader>
                    <DialogDescription className="text-sm text-muted-foreground text-left">
                      Join the waitlist to get early access.
                      <br />
                      Launching Feb 18, 2026.
                    </DialogDescription>
                    <div className="w-full space-y-3">
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="waitlist-email"
                          name="email"
                          type="email"
                          value={waitlistEmail}
                          onChange={handleWaitlistEmailChange}
                          pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                          placeholder="Enter your email"
                          className={`h-10 pl-9 pr-3 text-sm ${waitlistEmailError ? "border-destructive aria-invalid:border-destructive" : ""}`}
                          aria-invalid={waitlistEmailError ? "true" : "false"}
                          required
                        />
                      </div>
                      {waitlistEmailError && (
                        <p className="text-xs text-destructive text-left">{waitlistEmailError}</p>
                      )}
                      <Button
                        type="submit"
                        size="default"
                        className="w-full bg-neutral-900 hover:bg-neutral-800 text-white"
                      >
                        Join the Waitlist
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        We&apos;ll notify you when it&apos;s your turn. No spam, ever.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </PageShell>
    </header>
  )
}
