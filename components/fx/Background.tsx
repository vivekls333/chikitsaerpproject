/**
 * Ambient page background: 64px grid + slow-drifting aurora blobs (spec §4.3).
 * Pure CSS, server-rendered, aria-hidden. Blobs below the page's end are clipped.
 */

type Blob = {
  size: number;
  top: number;
  left?: string;
  right?: string;
  color: string;
  opacity?: number;
  delay?: number;
};

// The two hero blobs sit behind body text as they drift: at the prototype's 0.5 opacity the
// muted lead text fell to 1.7:1 contrast. 0.32 keeps it ≥ 4.5:1 (WCAG AA) wherever they drift.
const DEFAULT_BLOBS: Blob[] = [
  { size: 620, top: -120, left: "-180px", color: "var(--accent)", opacity: 0.32 },
  { size: 520, top: 240, right: "-160px", color: "var(--accent-2)", opacity: 0.32, delay: -6 },
  { size: 600, top: 3200, left: "30%", color: "#7c3aed", opacity: 0.28, delay: -10 },
  { size: 560, top: 5600, right: "-120px", color: "var(--accent)", opacity: 0.3 },
  { size: 560, top: 8000, left: "-160px", color: "var(--accent-2)", opacity: 0.3, delay: -4 },
];

export function GridBackground() {
  return <div aria-hidden className="grid-bg" />;
}

export function Aurora({ blobs = DEFAULT_BLOBS }: { blobs?: Blob[] }) {
  return (
    // No clipping wrapper: a page-tall overflow:hidden layer around blurred, animated blobs is
    // expensive to composite. The SiteChrome root already clips horizontal overflow.
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {blobs.map((b, i) => (
        <div
          key={i}
          className="aurora-blob"
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            right: b.right,
            background: b.color,
            opacity: b.opacity,
            animationDelay: b.delay ? `${b.delay}s` : undefined,
          }}
        />
      ))}
    </div>
  );
}
