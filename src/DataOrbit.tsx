import { FileJson, Table2 } from 'lucide-react'

// Inputs on the left feed the database. Queries and reports leave on the right.
const routes = [
  'M76 120 H114 Q128 120 128 134 V173 Q128 187 142 187 H164',
  'M76 280 H114 Q128 280 128 266 V227 Q128 213 142 213 H164',
  'M236 187 H258 Q272 187 272 173 V134 Q272 120 286 120 H324',
  'M236 213 H258 Q272 213 272 227 V266 Q272 280 286 280 H324',
]

export function DataOrbit() {
  return (
    <svg className="data-orbit" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="copper-side">
          <stop stopColor="#8a3219" />
          <stop offset=".18" stopColor="#cf5e32" />
          <stop offset=".4" stopColor="#ed8c55" />
          <stop offset=".78" stopColor="#ac4022" />
          <stop offset="1" stopColor="#762d1b" />
        </linearGradient>
        <linearGradient id="copper-top" x2=".85" y2="1">
          <stop stopColor="#ffe3bd" />
          <stop offset=".52" stopColor="#ffab72" />
          <stop offset="1" stopColor="#d86739" />
        </linearGradient>
      </defs>
      <g className="data-rings" fill="none">
        {[-33, 33].map(angle => (
          <g key={angle} transform={`rotate(${angle} 200 200)`}>
            <ellipse cx="200" cy="200" rx="178" ry="74" />
            <ellipse className="data-packet" cx="200" cy="200" rx="178" ry="74" pathLength="100" />
          </g>
        ))}
      </g>
      <g className="data-routes" fill="none" strokeLinecap="round">
        {routes.map(d => (
          <g key={d}>
            <path d={d} />
            <path className="data-packet" d={d} pathLength="100" />
          </g>
        ))}
      </g>
      <g className="data-store">
        {[214, 188, 162].map(y => (
          <g key={y} transform={`translate(200 ${y})`}>
            <path d="M-49 0 V20 A49 16 0 0 0 49 20 V0Z" fill="url(#copper-side)" />
            <ellipse rx="49" ry="16" fill="url(#copper-top)" stroke="#ffcf9d" />
            <circle className="data-light" cx="33" cy="21" r="2.6" fill="#fff2c2" />
          </g>
        ))}
        <ellipse cx="200" cy="162" rx="37" ry="10" fill="none" stroke="#923913" opacity=".38" />
      </g>
      <g className="data-nodes">
        <circle cx="76" cy="120" r="27" />
        <circle cx="76" cy="280" r="27" />
        <circle cx="324" cy="120" r="27" />
        <circle cx="324" cy="280" r="27" />
      </g>
      <FileJson x="62" y="106" size={28} />
      <Table2 x="62" y="266" size={28} />
      <text x="324" y="126" textAnchor="middle" fill="currentColor" fontSize="17" fontWeight="700">SQL</text>
      <g className="data-bars" fill="currentColor">
        {[13, 25, 19].map((height, i) => (
          <rect key={height} x={311 + i * 10} y={292 - height} width="6" height={height} rx="1.5" />
        ))}
      </g>
    </svg>
  )
}
