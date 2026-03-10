import { NextRequest, NextResponse } from "next/server"
import * as fs from "fs"
import * as path from "path"
import JSZip from "jszip"
import {
  TECHNOLOGY_DOWNLOAD_MANIFEST,
  SHARED_FILES,
  VALID_TECH_IDS,
} from "@/lib/download-manifest"

const ALLOWED_EXT = [".tsx", ".ts", ".css", ".mjs", ".json"]

function collectFiles(dir: string, baseDir: string): string[] {
  const out: string[] = []
  if (!fs.existsSync(dir)) return out
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    const rel = path.relative(baseDir, full)
    if (e.isDirectory()) {
      if (e.name !== "node_modules" && e.name !== ".next") {
        out.push(...collectFiles(full, baseDir))
      }
    } else if (ALLOWED_EXT.includes(path.extname(e.name))) {
      out.push(rel)
    }
  }
  return out
}

function getMinimalPackageJson() {
  return JSON.stringify(
    {
      name: "technology-download",
      version: "0.1.0",
      private: true,
      scripts: {
        dev: "next dev",
        build: "next build",
        start: "next start",
      },
      dependencies: {
        "@radix-ui/react-slot": "^1.1.0",
        "@vercel/analytics": "^1.3.1",
        "class-variance-authority": "^0.7.1",
        clsx: "^2.1.1",
        "lucide-react": "^0.454.0",
        next: "^16.1.6",
        react: "^19.2.0",
        "react-dom": "^19.2.0",
        "tailwind-merge": "^3.3.1",
      },
      devDependencies: {
        "@tailwindcss/postcss": "^4.1.9",
        "@types/node": "^22",
        "@types/react": "^19",
        "@types/react-dom": "^19",
        postcss: "^8.5",
        tailwindcss: "^4.1.9",
        typescript: "^5",
      },
    },
    null,
    2
  )
}

function getReadme(techLabel: string) {
  return `# ${techLabel}

This folder contains the React/Next.js components and pages for this technology so you can run it locally.

## Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) and navigate to the technology route (e.g. \`/nanoparticle-qc\`, \`/oxygen-sensor\`).

## Build for production

\`\`\`bash
npm run build
npm start
\`\`\`
`
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ tech: string }> }
) {
  const { tech } = await params
  if (!VALID_TECH_IDS.includes(tech)) {
    return NextResponse.json({ error: "Invalid technology id" }, { status: 400 })
  }

  const root = process.cwd()
  const manifest = TECHNOLOGY_DOWNLOAD_MANIFEST[tech]
  const appDir = path.join(root, "app", manifest.appRoute)
  const componentsDir = path.join(root, "components", manifest.componentsFolder)

  const appFiles = collectFiles(appDir, root)
  const componentFiles = collectFiles(componentsDir, root)
  const sharedSet = new Set(SHARED_FILES)
  const techFiles = [...appFiles, ...componentFiles].filter((f) => !sharedSet.has(f))
  const allPaths = [...new Set([...SHARED_FILES, ...techFiles])]

  const zip = new JSZip()

  for (const rel of allPaths) {
    const full = path.join(root, rel)
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) continue
    const content = fs.readFileSync(full, "utf-8")
    zip.file(rel, content)
  }

  zip.file("package.json", getMinimalPackageJson())
  zip.file("README.md", getReadme(manifest.label))

  const blob = await zip.generateAsync({ type: "nodebuffer" })
  const filename = `${tech}-technology.zip`

  return new NextResponse(blob, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  })
}
