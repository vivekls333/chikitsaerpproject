/**
 * Square brand mark rendered by next/og (Satori) for PNG icons.
 * Satori has no conic-gradient, so the PNG uses the same linear teal→blue→violet as the SVGs.
 */
export function BrandMarkImage({ size }: { size: number }) {
  const inner = Math.round(size * 0.6);
  const bar = Math.round(size * 0.08);
  const len = Math.round(size * 0.34);
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: size * 0.3,
        background: "linear-gradient(135deg, #2dd4bf 0%, #3b82f6 55%, #a78bfa 100%)",
      }}
    >
      <div
        style={{
          width: inner,
          height: inner,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          borderRadius: inner * 0.32,
          background: "#04060c",
        }}
      >
        <div style={{ position: "absolute", width: bar, height: len, borderRadius: bar, background: "#fff" }} />
        <div style={{ position: "absolute", width: len, height: bar, borderRadius: bar, background: "#fff" }} />
      </div>
    </div>
  );
}
