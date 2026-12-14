import { TagList } from './TagList'
import { ArrowUpRight, ChevronDown, MonitorPlay } from 'lucide-react'
import { publicFileUrl, type PortfolioEntry } from './data/portfolio'
import { SiteLink } from './SiteLink'

export function EntryDetails({ entry, collapseHighlights = false }: { entry: PortfolioEntry; collapseHighlights?: boolean }) {
  const highlights = entry.highlights?.length ? (
    <ul className="entry-highlights">
      {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
  ) : null

  return (
    <>
      {entry.previewUrl && entry.demoUrl ? (
        <div className="project-intro">
          <p className="entry-description">{entry.description}</p>
          <SiteLink href={entry.demoUrl} className="project-preview" aria-label={`Open ${entry.title} dashboard`}>
            <img
              src={entry.previewUrl}
              alt={`${entry.title} dashboard preview`}
              width={1200}
              height={630}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={({ currentTarget }) => {
                const fallback = publicFileUrl(`previews/${entry.id}.png`)
                if (currentTarget.getAttribute('src') !== fallback) currentTarget.src = fallback
              }}
            />
          </SiteLink>
        </div>
      ) : entry.description && <p className="entry-description">{entry.description}</p>}
      {!collapseHighlights && highlights}
      {!!entry.tags?.length && <TagList tags={entry.tags} />}
      {entry.demoUrl ? (
        <div className="entry-links">
          <SiteLink
            className="button button-primary demo-button"
            href={entry.demoUrl}
            aria-label={`View Live Demo – ${entry.title}`}
          >
            <MonitorPlay size={21} aria-hidden="true" />
            View Live Demo
            <ArrowUpRight size={17} aria-hidden="true" />
          </SiteLink>
        </div>
      ) : !!entry.links?.length && (
        <ul className="entry-links">
          {entry.links.map((link) => (
            <li key={link.href}>
              <SiteLink href={link.href} aria-label={`${link.label} – ${entry.title}`}>
                {link.label}<ArrowUpRight size={15} aria-hidden="true" />
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
      {collapseHighlights && highlights && (
        <details className="entry-disclosure">
          <summary>Details <ChevronDown size={16} aria-hidden="true" /></summary>
          {highlights}
        </details>
      )}
    </>
  )
}
