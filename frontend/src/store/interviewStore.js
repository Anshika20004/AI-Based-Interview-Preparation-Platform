import { create } from 'zustand'

export const useInterviewStore = create((set) => ({
  currentInterview: null,
  interviews: [],
  loading: false,
  error: null,

  setCurrentInterview: (interview) => set({ currentInterview: interview }),

  setInterviews: (interviews) => set({ interviews }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  addInterview: (interview) => {
    set((state) => ({
      interviews: [interview, ...state.interviews]
    }))
  }
}))
