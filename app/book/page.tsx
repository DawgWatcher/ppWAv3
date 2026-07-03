export default function AuthGatePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-3xl font-bold mb-6">Screen 2 — Auth Gate</h1>
      <p className="text-gray-500 mb-8">Email lookup → routes to new or returning</p>
      <div className="flex gap-4">
        <a href="/book/new" className="rounded bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition">New Client →</a>
        <a href="/book/returning" className="rounded bg-gray-200 text-black px-6 py-3 font-semibold hover:bg-gray-300 transition">Returning →</a>
      </div>
    </div>
  )
}
