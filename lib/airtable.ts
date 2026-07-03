import type { ClientRecord, DogRecord, UnpaidBooking, LookupResult } from '@/components/BookingContext'

const AIRTABLE_PAT = process.env.AIRTABLE_PAT
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID

export type EmailLookupResponse =
  | { found: false }
  | { found: true; lookupResult: LookupResult }

export async function lookupClientByEmail(
  email: string
): Promise<EmailLookupResponse> {
  // Stub — real implementation comes next session.
  //
  // When implemented, this will:
  // 1. Query Clients table by email (lowercase)
  // 2. If no match → return { found: false }
  // 3. If match → fetch linked Dogs records
  // 4. Fetch Bookings linked to that Client where booking_status = "UNPAID"
  // 5. Return { found: true, lookupResult: { clientRecord, dogRecords, unpaidBookings } }
  //
  // Screen 2 uses this to determine 3-way routing:
  //   - found: false → new client → Screen 3
  //   - found: true, unpaidBookings empty → returning, no active bookings → Screen 3 (prefilled)
  //   - found: true, unpaidBookings present → returning with booking cards → Screen 2B
  //     Each booking card has Edit (→ Screen 4) and Checkout (→ Screen 6) buttons.

  return { found: false }
}
