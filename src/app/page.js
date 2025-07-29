// src/app/page.js
'use client'

import { useRef } from 'react'

export default function Page() {
  const modelRef = useRef(null)

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {/* 
        – src: your GLB (for inline & WebXR) 
        – ios-src: your USDZ (for Safari Quick Look fallback) 
        – ar & ar-modes let model-viewer try WebXR first, then Quick Look
        – camera-controls lets you orbit/zoom in 2D before AR
      */}
      <model-viewer
        ref={modelRef}
        src="/box.glb"
        ios-src="/box.usdz"
        alt="A surprise box"
        camera-controls
        auto-rotate
        ar
        ar-modes="webxr quick-look"
        style={{
          width: '100%',
          height: '100%',
          background: '#f0f0f0',
        }}
      />

      {/* overlay text + custom “View in AR” button */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 0,
          right: 0,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <p style={{ color: '#fff', textShadow: '0 0 5px #000' }}>
          Tap “View in AR” to place me in your space—and I can spin or animate too!
        </p>
        <button
          onClick={() => modelRef.current.enterXR()}
          style={{
            pointerEvents: 'auto',
            padding: '12px 24px',
            fontSize: '16px',
            borderRadius: '8px',
            border: 'none',
            background: '#0070f3',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          View in AR
        </button>
      </div>
    </div>
  )
}
