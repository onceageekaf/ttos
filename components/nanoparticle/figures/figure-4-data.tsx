'use client'

import { useEffect, useState } from 'react'

// Figure 4: Animated data pipeline (time trace → histogram → calibration → size distribution)
export function Figure4Data() {
  const [phase, setPhase] = useState(0)
  const [activePanel, setActivePanel] = useState<string | null>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setPhase((p) => (p + 1) % 100)
    }, 60)
    return () => clearInterval(id)
  }, [])

  const highlightOpacity = (start: number, end: number) => {
    if (phase < start) return 0
    if (phase > end) return 0.3
    return 0.3 + 0.7 * ((phase - start) / (end - start))
  }

  const panels = [
    {
      id: 'A',
      title: 'A — Resolved time plot (calibrant)',
      text:
        'Time-resolved SP-ICP-MS raw data of a calibrant (yellow). Only a 100 ms snapshot is shown for clarity.',
    },
    {
      id: 'B',
      title: 'B — Histogram (calibrant)',
      text:
        'Intensity-versus-events histogram of the calibrant, used to characterize the distribution of signal heights.',
    },
    {
      id: 'C',
      title: 'C — Transport efficiency calibration',
      text:
        'Calibration curve relating observed particle counts to theoretical values to obtain the transport efficiency ηₜ.',
    },
    {
      id: 'D',
      title: 'D — Particle mass distribution',
      text:
        'Mass distribution derived from calibrated single-particle signals after background subtraction and integration.',
    },
    {
      id: 'E',
      title: 'E — Edge-length size distribution',
      text:
        'Final nanoparticle size distribution expressed as edge length, after applying the geometrical model.',
    },
  ]

  return (
    <div className="w-full bg-white border border-slate-100 rounded-xl p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">Data Processing & Analysis</h3>
        <p className="text-slate-600">
          Inspired by the published workflow, this animation shows how raw single-particle traces are converted into
          calibrated mass and, finally, a size distribution for anisotropic nanoparticles.
        </p>

        <svg viewBox="0 0 640 360" className="w-full bg-slate-50 border border-slate-200 rounded-xl">
          {/* Section labels */}
          <text x="80" y="28" fontSize="11" fill="#0f172a" fontWeight="600">
            Instrument calibration
          </text>
          <text x="80" y="190" fontSize="11" fill="#0f172a" fontWeight="600">
            Data processing
          </text>

          {/* A: time-resolved trace */}
          <g
            transform="translate(50, 50)"
            opacity={activePanel && activePanel !== 'A' ? 0.25 : 1}
          >
            <rect x="0" y="0" width="160" height="80" rx="8" fill="#fefce8" stroke="#eab308" strokeWidth="1.5" />
            <text x="10" y="16" fontSize="9" fill="#78350f" fontWeight="600">
              A · Resolved time plot
            </text>
            <polyline
              points="10,60 25,50 40,62 55,40 70,55 85,42 100,65 115,38 130,60 145,45 158,55"
              fill="none"
              stroke="#eab308"
              strokeWidth="2"
              opacity={0.7}
            />
            {/* threshold line */}
            <line x1="10" y1="46" x2="150" y2="46" stroke="#f97316" strokeDasharray="3 2" strokeWidth="1" />
            <text x="152" y="48" fontSize="8" fill="#ea580c">
              μ+3σ
            </text>
            {/* moving highlight bar */}
            <rect
              x={10 + (phase / 100) * 140}
              y={30}
              width="4"
              height="40"
              fill="#f97316"
              opacity={highlightOpacity(0, 30)}
            />
          </g>

          {/* B: histogram of intensities */}
          <g
            transform="translate(250, 50)"
            opacity={activePanel && activePanel !== 'B' ? 0.25 : 1}
          >
            <rect x="0" y="0" width="160" height="80" rx="8" fill="#ecfeff" stroke="#06b6d4" strokeWidth="1.5" />
            <text x="10" y="16" fontSize="9" fill="#0f172a" fontWeight="600">
              B · Histogram
            </text>
            {Array.from({ length: 18 }).map((_, i) => {
              const heights = [4, 8, 12, 16, 22, 28, 30, 25, 20, 14, 10, 7, 5, 3, 2, 1, 1, 1]
              const h = heights[i]
              return (
                <rect
                  key={i}
                  x={8 + i * 7}
                  y={65 - h}
                  width="5"
                  height={h}
                  fill="#06b6d4"
                  opacity={0.4 + 0.6 * highlightOpacity(20, 55)}
                  rx="1"
                />
              )
            })}
          </g>

          {/* C: calibration curve */}
          <g
            transform="translate(450, 50)"
            opacity={activePanel && activePanel !== 'C' ? 0.25 : 1}
          >
            <rect x="0" y="0" width="160" height="80" rx="8" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="10" y="16" fontSize="9" fill="#4c1d95" fontWeight="600">
              C · Calibration curve
            </text>
            {/* axis */}
            <line x1="25" y1="60" x2="130" y2="60" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="25" y1="20" x2="25" y2="60" stroke="#cbd5e1" strokeWidth="1" />
            {/* line */}
            <line x1="25" y1="55" x2="130" y2="25" stroke="#7c3aed" strokeWidth="2" />
            {/* moving calibration point */}
            {(() => {
              const t = Math.min(Math.max((phase - 40) / 40, 0), 1)
              const x = 25 + t * 105
              const y = 55 - t * 30
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#7c3aed"
                  opacity={highlightOpacity(40, 80)}
                />
              )
            })()}
            <text x="130" y="72" fontSize="7" fill="#64748b">
              Mass flux [µg s⁻¹]
            </text>
            <text x="8" y="26" fontSize="7" fill="#64748b" transform="rotate(-90,8,26)">
              Intensity [cts]
            </text>
          </g>

          {/* Arrow connectors (top row) */}
          <g stroke="#9ca3af" strokeWidth="1.2" fill="none" opacity={0.7}>
            <path d="M210 90 L238 90" markerEnd="url(#arrowHead)" />
            <path d="M410 90 L438 90" markerEnd="url(#arrowHead)" />
          </g>

          {/* Bottom row: mass vs size distribution */}
          <g
            transform="translate(120, 210)"
            opacity={activePanel && activePanel !== 'D' ? 0.25 : 1}
          >
            <rect x="0" y="0" width="190" height="90" rx="8" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.5" />
            <text x="10" y="16" fontSize="9" fill="#3730a3" fontWeight="600">
              D · Particle mass distribution
            </text>
            {/* simple mass histogram */}
            {Array.from({ length: 14 }).map((_, i) => {
              const heights = [5, 10, 18, 26, 30, 32, 28, 22, 15, 10, 7, 4, 3, 2]
              const h = heights[i]
              return (
                <rect
                  key={i}
                  x={12 + i * 10}
                  y={70 - h}
                  width="7"
                  height={h}
                  fill="#6366f1"
                  opacity={0.5 + 0.4 * highlightOpacity(55, 90)}
                  rx="1"
                />
              )
            })}
          </g>

          <g
            transform="translate(360, 210)"
            opacity={activePanel && activePanel !== 'E' ? 0.25 : 1}
          >
            <rect x="0" y="0" width="190" height="90" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
            <text x="10" y="16" fontSize="9" fill="#065f46" fontWeight="600">
              E · Edge-length size distribution
            </text>
            {/* size histogram */}
            {Array.from({ length: 12 }).map((_, i) => {
              const heights = [4, 10, 20, 32, 40, 36, 28, 18, 10, 6, 3, 2]
              const h = heights[i]
              return (
                <rect
                  key={i}
                  x={14 + i * 11}
                  y={70 - h}
                  width="8"
                  height={h}
                  fill="#10b981"
                  opacity={0.5 + 0.4 * highlightOpacity(70, 99)}
                  rx="1"
                />
              )
            })}
            <text x="100" y="82" fontSize="7" fill="#64748b" textAnchor="middle">
              Edge length (nm)
            </text>
          </g>

          {/* Arrow connector bottom row */}
          <g stroke="#9ca3af" strokeWidth="1.2" fill="none" opacity={0.7}>
            <path d="M310 255 L348 255" markerEnd="url(#arrowHead)" />
          </g>

          {/* Arrowhead definition */}
          <defs>
            <marker id="arrowHead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#9ca3af" />
            </marker>
          </defs>
        </svg>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {panels.map((panel) => (
            <button
              key={panel.id}
              type="button"
              onMouseEnter={() => setActivePanel(panel.id)}
              onMouseLeave={() => setActivePanel(null)}
              onFocus={() => setActivePanel(panel.id)}
              onBlur={() => setActivePanel(null)}
              className="text-left rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 hover:border-violet-300 hover:bg-violet-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <div className="flex items-baseline gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-xs font-semibold text-white">
                  {panel.id}
                </span>
                <span className="text-sm font-semibold text-slate-900">{panel.title}</span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{panel.text}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
