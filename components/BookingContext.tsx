'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

// ── Airtable lookup result (read-only, never mutated by the user) ──
// Populated by email lookup on Screen 2. Used to render pet parent card,
// dog card, and unpaid booking cards for returning clients.

export interface ClientRecord {
  id: string
  clientName: string
  clientPhone: string
  clientAddress: string
}

export interface DogRecord {
  id: string
  dogName: string
}

export interface UnpaidBooking {
  id: string
  submissionId: string
  serviceType: string
  serviceDateStart: string
  serviceDateEnd: string | null
  dropoffTime: string | null
  pickupTime: string | null
  serviceDuration: string | null
  bathSelected: boolean
  pickupSelected: boolean
  dropoffSelected: boolean
  quotedPrice: number | null
  bookingStatus: string
}

export interface LookupResult {
  clientRecord: ClientRecord
  dogRecords: DogRecord[]
  unpaidBookings: UnpaidBooking[]
}

// ── Cart item (populated after webhook calls, used by checkout) ──

export interface CartItem {
  submissionId: string
  dogName: string
  serviceType: string
  quotedPrice: number
}

// ── Form state (mutable, assembled into webhook payload) ──
// For new clients: starts empty.
// For returning clients: seeded once from lookupResult, then editable.
//
// Multi-dog booking model:
//   - selectedDogs[] replaces dogName — all dogs selected by default, client deselects
//   - dogBaths keyed by dog ID — per-dog bath selection (Screen 5)
//   - pickupSelected / dropoffSelected are per-booking (one trip, one charge)
//     → pickup/dropoff cost added to FIRST dog's quoted_price only
//   - On submit: one webhook call per selected dog, same service/dates, own submission_id
//   - cartItems[] collects all responses for checkout

export interface BookingState {
  email: string
  clientName: string
  clientPhone: string
  clientAddress: string
  selectedDogs: DogRecord[]
  isReturning: boolean
  lookupResult: LookupResult | null
  mgSubmissionId: string | null
  meetGreetFormat: 'virtual' | 'in_person' | null
  meetGreetPlatform: 'google' | 'whatsapp' | 'facetime' | null
  mgDate: string | null
  mgTime: string | null
  serviceType: 'boarding' | 'daycare' | 'dog_walking' | 'in_home_visit' | null
  serviceDateStart: string | null
  serviceDateEnd: string | null
  dropoffTime: string | null
  pickupTime: string | null
  serviceDuration: '30min' | '1hr' | null
  dogBaths: Record<string, boolean>
  pickupSelected: boolean
  dropoffSelected: boolean
  cartItems: CartItem[]
}

const defaultState: BookingState = {
  email: '',
  clientName: '',
  clientPhone: '',
  clientAddress: '',
  selectedDogs: [],
  isReturning: false,
  lookupResult: null,
  mgSubmissionId: null,
  meetGreetFormat: null,
  meetGreetPlatform: null,
  mgDate: null,
  mgTime: null,
  serviceType: null,
  serviceDateStart: null,
  serviceDateEnd: null,
  dropoffTime: null,
  pickupTime: null,
  serviceDuration: null,
  dogBaths: {},
  pickupSelected: false,
  dropoffSelected: false,
  cartItems: [],
}

interface BookingContextType {
  booking: BookingState
  updateBooking: (updates: Partial<BookingState>) => void
  resetBooking: () => void
  seedFromLookup: (result: LookupResult) => void
  seedFromExistingBooking: (booking: UnpaidBooking) => void
  toggleDog: (dog: DogRecord) => void
  setDogBath: (dogId: string, selected: boolean) => void
  addCartItem: (item: CartItem) => void
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(defaultState)

  const updateBooking = (updates: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...updates }))
  }

  const resetBooking = () => {
    setBooking(defaultState)
  }

  // One-time seed: copies lookup data into form fields for returning clients.
  // All dogs selected by default. After this, form fields are authoritative.
  const seedFromLookup = (result: LookupResult) => {
    const allBaths: Record<string, boolean> = {}
    result.dogRecords.forEach((dog) => { allBaths[dog.id] = false })

    setBooking((prev) => ({
      ...prev,
      isReturning: true,
      lookupResult: result,
      clientName: result.clientRecord.clientName,
      clientPhone: result.clientRecord.clientPhone,
      clientAddress: result.clientRecord.clientAddress,
      selectedDogs: [...result.dogRecords],
      dogBaths: allBaths,
    }))
  }

  // Seed form fields from an existing unpaid booking (Edit button on Screen 2B).
  // Populates service details so Screens 4→5 become an edit flow.
  // performUpsert on the same submissionId updates the existing record.
  const seedFromExistingBooking = (existing: UnpaidBooking) => {
    setBooking((prev) => ({
      ...prev,
      serviceType: existing.serviceType as BookingState['serviceType'],
      serviceDateStart: existing.serviceDateStart,
      serviceDateEnd: existing.serviceDateEnd,
      dropoffTime: existing.dropoffTime,
      pickupTime: existing.pickupTime,
      serviceDuration: existing.serviceDuration as BookingState['serviceDuration'],
      pickupSelected: existing.pickupSelected,
      dropoffSelected: existing.dropoffSelected,
      // Existing booking is single-dog — cartItems handled separately
      cartItems: [{
        submissionId: existing.submissionId,
        dogName: prev.selectedDogs.find((d) => true)?.dogName ?? '',
        serviceType: existing.serviceType,
        quotedPrice: existing.quotedPrice ?? 0,
      }],
    }))
  }

  // Toggle a dog in/out of the selected list (Screen 2B deselect behavior)
  const toggleDog = (dog: DogRecord) => {
    setBooking((prev) => {
      const isSelected = prev.selectedDogs.some((d) => d.id === dog.id)
      const selectedDogs = isSelected
        ? prev.selectedDogs.filter((d) => d.id !== dog.id)
        : [...prev.selectedDogs, dog]
      const dogBaths = { ...prev.dogBaths }
      if (isSelected) {
        delete dogBaths[dog.id]
      } else {
        dogBaths[dog.id] = false
      }
      return { ...prev, selectedDogs, dogBaths }
    })
  }

  // Set bath upsell for a specific dog (Screen 5 per-dog checkboxes)
  const setDogBath = (dogId: string, selected: boolean) => {
    setBooking((prev) => ({
      ...prev,
      dogBaths: { ...prev.dogBaths, [dogId]: selected },
    }))
  }

  // Add a completed booking to the cart after webhook response
  const addCartItem = (item: CartItem) => {
    setBooking((prev) => ({
      ...prev,
      cartItems: [...prev.cartItems, item],
    }))
  }

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateBooking,
        resetBooking,
        seedFromLookup,
        seedFromExistingBooking,
        toggleDog,
        setDogBath,
        addCartItem,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}
