'use client'

import { usePathname } from 'next/navigation'

const steps = [
  { path: '/book', label: 'Auth' },
  { path: '/book/info', label: 'Info' },
  { path: '/book/services', label: 'Services' },
  { path: '/book/upsells', label: 'Upsells' },
  { path: '/book/checkout', label: 'Checkout' },
  { path: '/book/confirmation', label: 'Confirmed' },
]

export default function ProgressIndicator() {
  const pathname = usePathname()
  const currentIndex = steps.findIndex((s) => pathname === s.path || pathname?.startsWith(s.path + '/'))
  const activeIndex = currentIndex === -1 ? 0 : currentIndex

  return (
    <div className="flex items-center justify-center gap-2 py-4 px-4">
      {steps.map((step, i) => (
        <div key={step.path} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              i <= activeIndex
                ? 'bg-black text-white'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {i + 1}
          </div>
          {i < steps.length - 1 && (
            <div className={`w-6 h-0.5 ${i < activeIndex ? 'bg-black' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
