import { publicFileUrl } from './data/portfolio'

const routes = [
  'M76 120 H114 Q128 120 128 134 V168 Q128 182 142 182 H174',
  'M76 280 H114 Q128 280 128 266 V215 Q128 201 142 201 H174',
  'M226 182 H258 Q272 182 272 168 V134 Q272 120 286 120 H324',
  'M226 201 H258 Q272 201 272 215 V266 Q272 280 286 280 H324',
  'M200 54 V162',
  'M200 232 V346',
]

const logos = [
  { file: 'orbit/python.svg', x: 76, y: 120, size: 34 },
  { file: 'orbit/databricks.svg', x: 76, y: 280, size: 31 },
  { file: 'orbit/aws.svg', x: 200, y: 54, size: 40 },
  { file: 'badges/microsoft-fabric.svg', x: 324, y: 280, size: 39 },
]

// Medallion architecture, from raw data at the base to reporting at the top.
const tiers = [
  { tier: 'base', metal: 'bronze', edge: '#633017', mid: '#ac5827', light: '#ec9c61', rim: '#ffd1a0' },
  { tier: 'middle', metal: 'silver', edge: '#485566', mid: '#94a3b4', light: '#d7e2ed', rim: '#f7fcff' },
  { tier: 'lid', metal: 'gold', edge: '#865005', mid: '#d69a16', light: '#ffda61', rim: '#fff4bb' },
]

function DatabaseStack() {
  return (
    <g className="data-store">
      <defs>
        {tiers.map(({ metal, edge, mid, light, rim }) => (
          <g key={metal}>
            <linearGradient id={`${metal}-side`}>
              <stop stopColor={edge} />
              <stop offset=".1" stopColor={mid} />
              <stop offset=".31" stopColor={light} />
              <stop offset=".54" stopColor={mid} />
              <stop offset=".94" stopColor={edge} />
              <stop offset="1" stopColor={mid} />
            </linearGradient>
            <linearGradient id={`${metal}-top`} x2=".85" y2="1">
              <stop stopColor={rim} />
              <stop offset=".5" stopColor={light} />
              <stop offset="1" stopColor={mid} />
            </linearGradient>
          </g>
        ))}
        <radialGradient id="tier-shadow">
          <stop stopColor="#271e15" stopOpacity=".8" />
          <stop offset="1" stopColor="#271e15" stopOpacity="0" />
        </radialGradient>
      </defs>
      {tiers.map(({ tier, metal, edge, rim }, i) => (
        <g key={tier} transform={`translate(200 ${216 - 28 * i})`}>
          <g className={`data-tier tier-${tier}`}>
            <ellipse cy="21" rx="49" ry="16" fill={edge} />
            <path d="M-50 0 V19 A50 16 0 0 0 50 19 V0Z" fill={`url(#${metal}-side)`} />
            <path d="M-49 18 A49 16 0 0 0 49 18" fill="none" stroke={rim} strokeOpacity=".55" />
            <ellipse rx="50" ry="16" fill={`url(#${metal}-top)`} stroke={rim} />
            <ellipse rx="40" ry="11" fill="none" stroke={edge} strokeOpacity=".45" />
            {tier !== 'lid' && <ellipse className="tier-shadow" rx="49" ry="15" fill="url(#tier-shadow)" />}
            <circle cx="33" cy="22" r="3.5" fill={edge} />
            <circle className="data-light" cx="33" cy="22" r="2.5" fill="#fff2c2" />
          </g>
        </g>
      ))}
    </g>
  )
}

export function DataOrbit() {
  return (
    <svg className="data-orbit" viewBox="0 0 400 400" aria-hidden="true">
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
      <DatabaseStack />
      {logos.map(({ file, x, y, size }) => (
        <g key={file} transform={`translate(${x} ${y})`}>
          <circle className="data-node" r="28" />
          <image href={publicFileUrl(file)} x={-size / 2} y={-size / 2} width={size} height={size} />
        </g>
      ))}
      <circle className="data-node" cx="324" cy="120" r="28" />
      <text x="324" y="126" textAnchor="middle" fill="#24334a" fontSize="17" fontWeight="700">SQL</text>
      <circle className="data-node" cx="200" cy="346" r="28" />
      <g className="data-bars" fill="#24334a">
        {[13, 25, 19].map((height, i) => (
          <rect key={height} x={187 + i * 10} y={358 - height} width="6" height={height} rx="1.5" />
        ))}
      </g>
    </svg>
  )
}
