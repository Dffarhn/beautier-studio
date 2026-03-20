import { create } from 'zustand'

export const useBookingStore = create((set) => ({
  branch: null,
  selectedService: null,
  selectedTherapist: null,
  selectedDate: null,
  selectedTimeSlot: null,
  setBranch: (branch) => set({ branch }),
  setService: (service) => set({ selectedService: service, selectedTherapist: null }),
  setTherapist: (therapist) => set({ selectedTherapist: therapist }),
  setDate: (date) => set({ selectedDate: date }),
  setTimeSlot: (slot) => set({ selectedTimeSlot: slot }),
  resetBooking: () =>
    set({
      branch: null,
      selectedService: null,
      selectedTherapist: null,
      selectedDate: null,
      selectedTimeSlot: null,
    }),
}))

