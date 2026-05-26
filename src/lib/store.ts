import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Quest { id: string; title: string; xp: number; difficulty: string; desc: string; category: string; completed: boolean; }
interface UserState {
  name: string; xp: number; level: number; badges: string[]; completedQuests: string[];
  completeQuest: (id: string, xp: number) => void; setName: (n: string) => void;
}

export const useUserStore = create<UserState>()(persist((set) => ({
  name: "Ranger", xp: 0, level: 1, badges: [], completedQuests: [],
  completeQuest: (id, xp) => set((s) => {
    const nxp = s.xp + xp;
    const nl = Math.floor(nxp / 500) + 1;
    const nb = nl > s.level ? [...s.badges, `Level ${nl} Badge`] : s.badges;
    return { xp: nxp, level: nl, badges: nb, completedQuests: [...s.completedQuests, id] };
  }),
  setName: (n) => set({ name: n }),
}), { name: "wildlifewatch-user-store" }));

export const QUESTS: Quest[] = [{"id": "first-sighting", "title": "First Sighting", "xp": 100, "difficulty": "Easy", "desc": "Log your first wildlife sighting", "category": "observation", "completed": false}, {"id": "bird-watcher", "title": "Bird Watcher", "xp": 200, "difficulty": "Medium", "desc": "Identify 10 bird species", "category": "observation", "completed": false}, {"id": "endangered-alert", "title": "Endangered Alert", "xp": 500, "difficulty": "Hard", "desc": "Report an endangered species sighting", "category": "conservation", "completed": false}, {"id": "habitat-map", "title": "Habitat Mapper", "xp": 300, "difficulty": "Medium", "desc": "Map 3 wildlife habitats", "category": "mapping", "completed": false}, {"id": "night-patrol", "title": "Night Patrol", "xp": 250, "difficulty": "Medium", "desc": "Document nocturnal species", "category": "observation", "completed": false}];