// src/app/page.js
'use client'

export default function Page() {
  return (
    <div style={{ width: '100%', height: '100vh', textAlign: 'center' }}>
      {/* 
         – `src` is your USDZ (works on iOS Safari Quick Look)
         – `ar` + `ar-modes` tells model‑viewer to enable AR
         – `camera-controls` lets you orbit/zoom before entering AR
      */}
      <model-viewer
        src="/box.usdz"
        ios-src="/box.usdz"
        alt="A surprise box for you!"
        ar
        ar-modes="scene-viewer quick-look"
        camera-controls
        auto-rotate
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '600px',
          margin: '0 auto',
        }}
      >
      </model-viewer>

      <p>Tap and hold the model, then “View in your space” to open AR.</p>
    </div>
  )
}
