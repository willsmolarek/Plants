import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Plant, CareLog, UserProfile } from '../types';

interface PlantStore {
    plants: Plant[];
    logs: CareLog[];
    user: UserProfile;

    addPlant: (plant: Plant) => void;
    removePlant: (id: string) => void;
    updatePlant: (updatedPlant: Plant) => void;
    addLog: (log: CareLog) => void;

    // Gamification Actions
    addXp: (amount: number) => void;

    // Phase 4 Actions
    setPlantStatus: (id: string, status: Plant['status']) => void;
    updateProfile: (updates: Partial<UserProfile>) => void;
}

const TITLES = [
    "Novato do Jardim",       // Lvl 1
    "Aprendiz de Regador",    // Lvl 2
    "Amigo das Folhas",       // Lvl 3
    "Jardineiro Dedicado",    // Lvl 4
    "Guardião do Verde",      // Lvl 5
    "Mestre das Raízes",      // Lvl 6
    "Encantador de Plantas",  // Lvl 7
    "Xamã da Floresta",       // Lvl 8
    "Druida Ancião",          // Lvl 9
    "Espírito da Natureza"    // Lvl 10
];

export const usePlantStore = create<PlantStore>()(
    persist(
        (set) => ({
            plants: [],
            logs: [],
            user: {
                level: 1,
                xp: 0,
                totalPlants: 0,
                title: TITLES[0],
                name: "Jardineiro",
                role: "Jardineiro(a)"
            },

            addPlant: (plant) => set((state) => {
                const newXp = state.user.xp + 50;
                const newTotal = state.user.totalPlants + 1;
                const newLevel = Math.floor(Math.sqrt(newXp / 50)) + 1;
                const actualLevel = Math.min(newLevel, 10);

                return {
                    plants: [...state.plants, { ...plant, status: 'active' }],
                    user: {
                        ...state.user,
                        xp: newXp,
                        totalPlants: newTotal,
                        level: actualLevel,
                        title: TITLES[actualLevel - 1] || TITLES[9]
                    }
                };
            }),

            removePlant: (id) => set((state) => ({
                plants: state.plants.filter((p) => p.id !== id),
                user: { ...state.user, totalPlants: Math.max(0, state.user.totalPlants - 1) }
            })),

            updatePlant: (updatedPlant) => set((state) => ({
                plants: state.plants.map((p) => (p.id === updatedPlant.id ? updatedPlant : p)),
            })),

            addLog: (log) => set((state) => {
                const newXp = state.user.xp + 10;
                const newLevel = Math.floor(Math.sqrt(newXp / 50)) + 1;
                const actualLevel = Math.min(newLevel, 10);

                return {
                    logs: [...state.logs, log],
                    user: {
                        ...state.user,
                        xp: newXp,
                        level: actualLevel,
                        title: TITLES[actualLevel - 1] || TITLES[9]
                    }
                };
            }),

            addXp: (amount) => set((state) => {
                const newXp = state.user.xp + amount;
                const newLevel = Math.floor(Math.sqrt(newXp / 50)) + 1;
                const actualLevel = Math.min(newLevel, 10);
                return {
                    user: {
                        ...state.user,
                        xp: newXp,
                        level: actualLevel,
                        title: TITLES[actualLevel - 1] || TITLES[9]
                    }
                };
            }),

            setPlantStatus: (id, status) => set((state) => {
                let xpChange = 0;
                if (status === 'sold') xpChange = 30;
                if (status === 'gifted') xpChange = 40;
                if (status === 'dead') xpChange = -50;

                const newXp = Math.max(0, state.user.xp + xpChange);
                const newLevel = Math.floor(Math.sqrt(newXp / 50)) + 1;
                const actualLevel = Math.min(newLevel, 10);

                return {
                    plants: state.plants.map(p => p.id === id ? { ...p, status, archivedDate: new Date() } : p),
                    user: {
                        ...state.user,
                        xp: newXp,
                        level: actualLevel,
                        title: TITLES[actualLevel - 1] || TITLES[9],
                        totalPlants: status !== 'active' ? Math.max(0, state.user.totalPlants - 1) : state.user.totalPlants
                    }
                };
            }),

            updateProfile: (profileUpdates) => set((state) => ({
                user: { ...state.user, ...profileUpdates }
            })),
        }),
        {
            name: 'botanica-storage',
        }
    )
);
