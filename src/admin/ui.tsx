import { useState } from 'react'
import type { BookingStatus } from '../data'
import { productImg, serviceImg } from '../images'

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={'status ' + status.toLowerCase().replace(' ', '-')}>{status}</span>
}

/** Service or product illustration; falls back to a tinted monogram when there is no picture. */
export function Thumb({ id, name, size = 40 }: { id: string; name: string; size?: number }) {
  const src = serviceImg[id] ?? productImg[id]
  return src
    ? <img className="thumb" src={src} alt="" style={{ width: size, height: size }} />
    : <span className="thumb blank" style={{ width: size, height: size }}>{name[0]}</span>
}

export function greeting() {
  const h = new Date().getHours()
  return h < 11 ? 'Good morning' : h < 15 ? 'Good afternoon' : 'Good evening'
}

/**
 * Single-series bar chart: one hue, recessive baseline, hover/focus tooltip on every bar,
 * and a direct label only on the highlighted bar.
 */
export function BarChart({
  data, format = (v: number) => String(v), highlight, unit,
}: {
  data: { label: string; value: number }[]
  format?: (v: number) => string
  highlight?: number
  unit?: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...data.map((d) => d.value))
  const hi = highlight ?? data.findIndex((d) => d.value === max)
  return (
    <div className="chart" role="img" aria-label={data.map((d) => `${d.label}: ${format(d.value)}${unit ? ' ' + unit : ''}`).join(', ')}>
      <div className="chart-plot">
        {data.map((d, i) => (
          <div
            key={d.label}
            className={'chart-col' + (i === hi ? ' hi' : '') + (hover === i ? ' hov' : '')}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
          >
            {(hover === i || (hover === null && i === hi)) && (
              <span className={'chart-tip' + (hover === i ? ' pop' : '')} style={{ bottom: `calc(${(d.value / max) * 100}% + 6px)` }}>
                {hover === i && <em>{d.label}</em>}
                {format(d.value)}{unit && hover === i ? ` ${unit}` : ''}
              </span>
            )}
            <div className="chart-bar" style={{ height: `${(d.value / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="chart-axis">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </div>
  )
}
