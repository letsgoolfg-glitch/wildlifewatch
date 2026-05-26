"use client";
import { useUserStore, QUESTS } from "@/lib/store";
import { Award } from "lucide-react";

export default function Profile() {
  const { name, xp, level, badges, completedQuests, setName } = useUserStore();
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="glass p-8 mb-8 text-center">
          <div className="text-6xl mb-4">🦅</div>
          <input className="bg-transparent text-3xl font-bold text-center w-full outline-none" value={name} onChange={(e) => setName(e.target.value)} />
          <p className="text-gray-400 mt-2">Level {level} · {xp} XP · {completedQuests.length}/{QUESTS.length} Quests</p>
        </div>
        <h2 className="text-xl font-bold mb-4">🏅 Badges ({badges.length})</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {badges.length === 0 ? <p className="text-gray-500 col-span-4">No badges yet. Complete quests!</p> : badges.map((b, i) => (
            <div key={i} className="glass p-4 text-center"><Award className="w-8 h-8 mx-auto mb-2 text-yellow-400" /><div className="text-sm">{b}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}