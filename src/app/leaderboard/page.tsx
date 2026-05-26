"use client";
import { useUserStore } from "@/lib/store";

const fakeBoard = [
  { name: "EcoWarrior42", xp: 4200, level: 9 }, { name: "GreenRanger", xp: 3800, level: 8 }, { name: "NatureHero", xp: 3100, level: 7 },
  { name: "EarthGuard", xp: 2500, level: 6 }, { name: "CleanAir", xp: 1900, level: 4 }, { name: "OceanDiver", xp: 1400, level: 3 },
  { name: "TreeHugger", xp: 900, level: 2 }, { name: "Seedling", xp: 400, level: 1 },
];

export default function Leaderboard() {
  const { name, xp, level } = useUserStore();
  const all = [...fakeBoard, { name, xp, level }].sort((a, b) => b.xp - a.xp);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🏆 Leaderboard</h1>
        <div className="space-y-3">
          {all.map((u, i) => (
            <div key={i} className={`glass p-4 flex items-center gap-4 ${u.name === name ? "border-primary/50" : ""}`}>
              <div className="w-8 text-center font-bold">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}</div>
              <div className="flex-1"><div className="font-semibold">{u.name}{u.name === name && " (You)"}</div><div className="text-sm text-gray-500">Level {u.level}</div></div>
              <div className="text-primary font-bold">{u.xp.toLocaleString()} XP</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}