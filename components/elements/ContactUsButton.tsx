"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Logo from "@/components/elements/Logo"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string): boolean {
  return emailRegex.test(email.trim())
}

export default function ContactUsButton() {
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [reasons, setReasons] = useState({
    likeIdea: false,
    wantToPartner: false,
    investor: false,
    disagree: false,
  })

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)
    if (value && !isValidEmail(value)) {
      setEmailError("Please enter a valid email address")
    } else {
      setEmailError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const emailValue = formData.get("email") as string
    
    if (!isValidEmail(emailValue)) {
      setEmailError("Please enter a valid email address")
      return
    }

    const name = formData.get("name") as string
    const message = formData.get("message") as string
    
    const selectedReasons = []
    if (reasons.likeIdea) selectedReasons.push("I like the idea and have some comments")
    if (reasons.wantToPartner) selectedReasons.push("I will like to partner")
    if (reasons.investor) selectedReasons.push("I am an investor and will like to know more")
    if (reasons.disagree) selectedReasons.push("I do not agree with ttOS")

    setEmailError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: emailValue,
          reasons: selectedReasons,
          message,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit")
      }

      setSubmitted(true)
    } catch (error: any) {
      setEmailError(error.message || "Something went wrong. Please try again.")
    }
  }

  return (
    <Dialog
      onOpenChange={(open: boolean) => {
        if (!open) {
          setEmail("")
          setEmailError("")
          setSubmitted(false)
          setReasons({
            likeIdea: false,
            wantToPartner: false,
            investor: false,
            disagree: false,
          })
        }
      }}
    >
      <DialogTrigger asChild>
        <Button size="lg" className="bg-white text-neutral-900 hover:bg-neutral-100">
          Contact us
        </Button>
      </DialogTrigger>
      <DialogContent 
        className="sm:top-0 sm:right-0 sm:left-auto sm:m-6 sm:max-w-[360px] sm:translate-x-0 sm:translate-y-0 p-6"
      >
        {submitted ? (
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
          <form onSubmit={handleSubmit}>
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
                  <Label htmlFor="cta-contact-name" className="text-sm">Name</Label>
                  <Input id="cta-contact-name" name="name" className="h-10 text-sm" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cta-contact-email" className="text-sm">Email</Label>
                  <Input
                    id="cta-contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                    className={`h-10 text-sm ${emailError ? "border-destructive aria-invalid:border-destructive" : ""}`}
                    aria-invalid={emailError ? "true" : "false"}
                    required
                  />
                  {emailError && (
                    <p className="text-xs text-destructive text-left">{emailError}</p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label className="text-sm">Select all that apply</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cta-like-idea"
                        checked={reasons.likeIdea}
                        onCheckedChange={(checked) =>
                          setReasons({ ...reasons, likeIdea: checked === true })
                        }
                      />
                      <Label
                        htmlFor="cta-like-idea"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I like the idea and have some comments
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cta-want-partner"
                        checked={reasons.wantToPartner}
                        onCheckedChange={(checked) =>
                          setReasons({ ...reasons, wantToPartner: checked === true })
                        }
                      />
                      <Label
                        htmlFor="cta-want-partner"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I will like to partner
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cta-investor"
                        checked={reasons.investor}
                        onCheckedChange={(checked) =>
                          setReasons({ ...reasons, investor: checked === true })
                        }
                      />
                      <Label
                        htmlFor="cta-investor"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I am an investor and will like to know more
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cta-disagree"
                        checked={reasons.disagree}
                        onCheckedChange={(checked) =>
                          setReasons({ ...reasons, disagree: checked === true })
                        }
                      />
                      <Label
                        htmlFor="cta-disagree"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I do not agree with ttOS
                      </Label>
                    </div>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cta-contact-message" className="text-sm">Message</Label>
                  <textarea
                    id="cta-contact-message"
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
  )
}
