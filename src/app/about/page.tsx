import Link from "next/link";
export default function About() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About WildlifeWatch</h1>
        <p className="text-gray-300 text-lg mb-6">Track wildlife sightings, earn conservation badges, protect endangered species.</p>
        <div className="glass p-6 mb-6">
          <h2 className="text-xl font-bold mb-3">How It Works</h2>
          <ol className="space-y-2 text-gray-400"><li>1. 🎯 Pick a quest from the quest board</li><li>2. 📸 Complete it in real life & log your progress</li><li>3. ⚡ Earn XP and level up</li><li>4. 🏆 Compete on the leaderboard</li><li>5. 🏅 Collect badges and rewards</li></ol>
        </div>
        <Link href="/dashboard" className="inline-block px-6 py-3 bg-primary rounded-xl">Start Your Journey →</Link>
      </div>
    </div>
  );
}