import { Spot } from "@/types"

type SpotCardProps = {
  spot: Spot
}

export default function SpotCard({ spot }: SpotCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white">
      <h2 className="text-xl font-semibold mb-2">{spot.title}</h2>
      <p className="text-gray-600 mb-4">{spot.description}</p>
      <p className="text-green-600 font-bold">${spot.price} / night</p>
    </div>
  )
}
