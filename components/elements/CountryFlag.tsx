import Image from "next/image"
import { cn } from "@/lib/utils"

type FlagSize = "sm" | "md"

const SIZES = {
  sm: "h-4 w-4",   // 16px
  md: "h-5 w-5",   // 20px
}

const TEXT_SIZES = {
  sm: "text-[10px]",
  md: "text-xs",
}

export default function CountryFlag({
  country,
  size = "md",
  className,
}: {
  country: "us" | "gb" | "eu" | "ap" | "gs"
  size?: FlagSize
  className?: string
}) {
  if (country === "ap" || country === "gs") {
    const letters = country === "ap" ? "AP" : "GS"
    return (
      <div
        className={cn(
          "rounded-full bg-white text-black font-medium flex items-center justify-center",
          SIZES[size],
          TEXT_SIZES[size],
          className
        )}
      >
        {letters}
      </div>
    )
  }

  return (
    <Image
      src={`/flags/${country}.svg`}
      alt={country}
      width={20}
      height={20}
      className={cn(
        "rounded-full object-cover",
        SIZES[size],
        className
      )}
    />
  )
}