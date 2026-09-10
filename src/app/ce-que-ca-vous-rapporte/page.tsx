"use client"

import Navbar from "@/components/Navbar"
import SimulateurGain from "@/components/SimulateurGain"
import Footer from "@/components/Footer"

export default function CeQueCaVousRapportePage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh", paddingTop: "clamp(72px, 8vw, 96px)" }}>
        <SimulateurGain />
      </main>
      <Footer />
    </>
  )
}
