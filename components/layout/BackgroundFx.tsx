import React from 'react'

/** Coloured light drifting slowly behind every page (styles in globals.css). */
export default function BackgroundFx() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb orb-violet" />
      <div className="orb orb-indigo" />
      <div className="orb orb-green" />
    </div>
  )
}
