"use client";
const rewards = [{ name: "Bronze Badge", cost: 100, icon: "🥉" }, { name: "Silver Badge", cost: 250, icon: "🥈" }, { name: "Gold Badge", cost: 500, icon: "🥇" }, { name: "Diamond Badge", cost: 1000, icon: "💎" }, { name: "Custom Avatar", cost: 300, icon: "🎨" }, { name: "XP Boost x2", cost: 750, icon: "⚡" }];
export default function Rewards() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🎁 Rewards</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rewards.map((r, i) => (
            <div key={i} className="glass p-6 text-center hover:bg-white/10 transition cursor-pointer">
              <div className="text-4xl mb-3">{r.icon}</div><div className="font-semibold">{r.name}</div><div className="text-primary text-sm mt-1">{r.cost} XP</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}