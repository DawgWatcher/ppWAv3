import { NextRequest, NextResponse } from 'next/server'

// ── /api/checkout/pay ──
// Decision #83 (LOCKED): Sole payment endpoint.
//
// Accepts: { submission_ids: string[], payment_nonce: string }
//   - submission_ids: array of Airtable Booking submission_ids to pay
//     (single-dog checkout is a one-element array — no special case)
//   - payment_nonce: token from Square Web Payments SDK (card tokenized in-browser)
//
// Does:
//   1. Charges the card server-side via Square Payments API using payment_nonce
//   2. On success: writes square_transaction_id to all matching Bookings in Airtable
//   3. Marks all matching Bookings as PAID
//   4. Returns success with transaction details
//
// Replaces both /api/webhooks/square (Session 4 spec, never built) and
// /api/webhooks/payment-confirm (Decision #81, renamed here).
//
// No Square-initiated webhook exists in Day 1 payment flow.
// Frontend POSTs nonce → backend charges → backend writes to Airtable → responds.

interface PayRequest {
  submission_ids: string[]
  payment_nonce: string
}

interface PayResponse {
  success: boolean
  square_transaction_id?: string
  bookings_updated?: number
  error?: string
}

export async function POST(request: NextRequest): Promise<NextResponse<PayResponse>> {
  try {
    const body: PayRequest = await request.json()

    // Validate payload
    if (!body.submission_ids || !Array.isArray(body.submission_ids) || body.submission_ids.length === 0) {
      return NextResponse.json(
        { success: false, error: 'submission_ids must be a non-empty array' },
        { status: 400 }
      )
    }

    if (!body.payment_nonce || typeof body.payment_nonce !== 'string') {
      return NextResponse.json(
        { success: false, error: 'payment_nonce is required' },
        { status: 400 }
      )
    }

    // ── STUB: Step 1 — Charge card via Square Payments API ──
    // When implemented:
    //   const squareClient = new Client({ accessToken: process.env.SQUARE_ACCESS_TOKEN })
    //   const { result } = await squareClient.paymentsApi.createPayment({
    //     sourceId: body.payment_nonce,
    //     idempotencyKey: crypto.randomUUID(),
    //     amountMoney: { amount: totalInCents, currency: 'USD' },
    //   })
    //   const squareTransactionId = result.payment?.id
    const squareTransactionId = `stub_txn_${Date.now()}`

    // ── STUB: Step 2 — Update all matching Bookings in Airtable to PAID ──
    // When implemented:
    //   For each submission_id in body.submission_ids:
    //     1. Find Booking record by submission_id
    //     2. Update: { booking_status: 'PAID', square_transaction_id: squareTransactionId }
    const bookingsUpdated = body.submission_ids.length

    return NextResponse.json({
      success: true,
      square_transaction_id: squareTransactionId,
      bookings_updated: bookingsUpdated,
    })
  } catch (error) {
    console.error('[/api/checkout/pay] Error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
