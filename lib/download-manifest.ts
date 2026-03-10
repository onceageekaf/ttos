/**
 * Defines which app routes and component folders belong to each technology
 * for the "Download technology" zip bundle.
 */
export const TECHNOLOGY_DOWNLOAD_MANIFEST: Record<
  string,
  { appRoute: string; componentsFolder: string; label: string }
> = {
  "oxygen-sensor": {
    appRoute: "oxygen-sensor",
    componentsFolder: "oxygen-sensor",
    label: "Dye-Sensitized Oxygen Sensor",
  },
  "endocytosis-inhibitors": {
    appRoute: "endocytosis-inhibitors",
    componentsFolder: "endo",
    label: "Endocytosis Inhibitors for Cancer Immunotherapy",
  },
  "protein-production": {
    appRoute: "protein-production",
    componentsFolder: "protein",
    label: "Non-Canonical Amino Acid Protein Production",
  },
  "nanoparticle-qc": {
    appRoute: "nanoparticle-qc",
    componentsFolder: "nanoparticle",
    label: "In-line Nanoparticle Quality Control",
  },
  "hydrogel-bone": {
    appRoute: "hydrogel-bone",
    componentsFolder: "hydrogel",
    label: "Synthetic Hydrogel for Bone Tissue Engineering",
  },
}

/** Shared files included in every technology zip so the app can run locally. */
export const SHARED_FILES = [
  "app/layout.tsx",
  "app/globals.css",
  "lib/utils.ts",
  "components/site-header.tsx",
  "components/footer.tsx",
  "components/ui/button.tsx",
  "next.config.mjs",
  "tsconfig.json",
  "postcss.config.mjs",
]

export const VALID_TECH_IDS = Object.keys(TECHNOLOGY_DOWNLOAD_MANIFEST)
