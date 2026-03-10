"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

type TechId =
  | "oxygen-sensor"
  | "endocytosis-inhibitors"
  | "protein-production"
  | "nanoparticle-qc"
  | "hydrogel-bone"

interface DownloadTechnologyButtonProps {
  techId: TechId
  variant?: "default" | "outline" | "ghost" | "link" | "secondary" | "destructive"
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"
  className?: string
  children?: React.ReactNode
}

export function DownloadTechnologyButton({
  techId,
  variant = "outline",
  size = "default",
  className,
  children,
}: DownloadTechnologyButtonProps) {
  const href = `/api/download-technology/${techId}`

  return (
    <Button variant={variant} size={size} className={className} asChild>
      <a href={href} download={`${techId}-technology.zip`}>
        {children ?? (
          <>
            <Download className="size-4" />
            Download source (TSX, CSS & config)
          </>
        )}
      </a>
    </Button>
  )
}
