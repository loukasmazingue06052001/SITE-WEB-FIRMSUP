"use client"

import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import ObjectiveSection from "@/components/ObjectiveSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero - roue d'illustrations */}
        <HeroSection />

        {/* Notre objectif : faire grandir les entreprises, leur faire gagner du temps et de l'argent */}
        <ObjectiveSection />
      </main>
      <Footer />
    </>
  )
}
