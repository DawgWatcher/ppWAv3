export default function ReturningClientPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-3xl font-bold mb-6">Screen 2B — Returning Dog Parent</h1>
      <p className="text-gray-500 mb-8">Pre-filled cards: pet parent + dog → service selection</p>
      <a href="/book/services" className="rounded bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition">→ Next</a>
    </div>
  )
}
