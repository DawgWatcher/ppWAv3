export default function HeroPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8">Screen 1 — Hero</h1>
      <a
        href="/book"
        className="rounded-full bg-black text-white px-8 py-4 text-lg font-semibold hover:bg-gray-800 transition"
      >
        Book Now →
      </a>
    </main>
  )
}
