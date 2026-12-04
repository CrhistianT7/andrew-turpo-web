import { create } from 'zustand'
import type { CategoryFilterValue } from '../types'

type WorkFilterState = {
  category: CategoryFilterValue
  setCategory: (category: CategoryFilterValue) => void
}

/**
 * Selected category on /work. Lives in a store (not component state) so the
 * filter survives navigating to a case study and back.
 */
export const useWorkFilterStore = create<WorkFilterState>()((set) => ({
  category: 'all',
  setCategory: (category) => set({ category }),
}))
