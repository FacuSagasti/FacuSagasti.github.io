/** Fondo fijo: grilla HUD, halos de color y scanlines. Puramente decorativo. */
export function HudBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="hud-grid absolute inset-0" />
      {/* Halos con gradientes radiales: mismo efecto que un blur grande, mucho más barato de pintar. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgb(34_211_238/0.12),transparent_70%),radial-gradient(circle_at_100%_60%,rgb(168_85_247/0.10),transparent_40%)]" />
      <div className="scanlines absolute inset-0" />
    </div>
  )
}
