import { create } from "zustand";

interface UiState {
    mobileSearchOpen: boolean;
    setMobileSearchOpen: (open: boolean) => void;
    toggleMobileSearch: () => void;
}

export const useUiStore = create<UiState>((set) => ({
    mobileSearchOpen: false,
    setMobileSearchOpen: (mobileSearchOpen) => set({ mobileSearchOpen }),
    toggleMobileSearch: () =>
        set((state) => ({ mobileSearchOpen: !state.mobileSearchOpen })),
}));
