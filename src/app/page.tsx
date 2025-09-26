"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import SpotCard from "@/components/SpotCard"
import { Spot } from "@/types"
import AddSpotForm from "@/components/AddSpotForm"

export default function Page() {
  const [spots, setSpots] = useState<Spot[]>([])
  const [loading, setLoading] = useState(true)

  // Load spots on mount
  useEffect(() => {
    const fetchSpots = async () => {
      const { data, error } = await supabase.from("spots").select("*")
      if (error) {
        console.error(error)
      } else {
        setSpots(data as Spot[])
      }
      setLoading(false)
    }
    fetchSpots()
  }, [])

  // Function to add a new spot to state after form submit
  const handleSpotAdded = (newSpot: Spot) => {
    setSpots((prev) => [...prev, newSpot])
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Available Camper Spots</h1>

      {/* Add new spot form */}
      <AddSpotForm onSpotAdded={handleSpotAdded} />

      {/* Loading / Empty / Spots */}
      {loading ? (
        <p>Loading spots...</p>
      ) : spots.length === 0 ? (
        <p>No spots available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {spots.map((spot) => (
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
      )}
    </main>
  )
}
