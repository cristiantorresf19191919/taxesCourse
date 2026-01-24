import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ModuleProgress {
    id: string;
    completed: boolean;
    score?: number;
}

interface AppState {
    language: 'en' | 'es';
    xp: number;
    completedModules: string[];
    currentLevel: number; // 1: Basic, 2: Advanced, etc.

    // Actions
    setLanguage: (lang: 'en' | 'es') => void;
    addXp: (amount: number) => void;
    completeModule: (moduleId: string) => void;
    unlockLevel: (level: number) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            language: 'en',
            xp: 0,
            completedModules: [],
            currentLevel: 1,

            setLanguage: (lang) => set({ language: lang }),
            addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
            completeModule: (moduleId) => set((state) => {
                if (state.completedModules.includes(moduleId)) return state;
                return {
                    completedModules: [...state.completedModules, moduleId],
                    xp: state.xp + 100 // Bonus for completion
                };
            }),
            unlockLevel: (level) => set({ currentLevel: level }),
        }),
        {
            name: 'taxhero-storage',
        }
    )
);
