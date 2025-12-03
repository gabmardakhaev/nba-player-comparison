import type { PlayerSeason } from "@/types/player";
import { getPlayerSeasons } from "@/lib/players";
import PlayerComparison from "@/components/PlayerComparison";

export default function HomePage() {
  const players: PlayerSeason[] = getPlayerSeasons();

  return (
    <main className="min-h-screen p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-bold mb-2">
          NBA 24/25 Player Comparison Engine
        </h1>
        <p className="text-sm text-gray-600">
          Select any two players from the 2024–25 NBA season and compare
          their season averages and advanced stats.
        </p>
      </header>

      <section>
        <PlayerComparison players={players} />
      </section>
    </main>
  );
}