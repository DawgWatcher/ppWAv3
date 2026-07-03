import { BookingProvider } from '@/components/BookingContext'
import ProgressIndicator from '@/components/ProgressIndicator'

export default function BookLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <BookingProvider>
      <div className="min-h-screen flex flex-col">
        <ProgressIndicator />
        <main className="flex-1 p-8">{children}</main>
      </div>
    </BookingProvider>
  )
}
