import type { PlayerSeason } from "@/types/player";
import { getPlayerSeasons } from "@/lib/players";

export default function HomePage() {
  const players: PlayerSeason[] = getPlayerSeasons();
  const firstTen: PlayerSeason[] = players.slice(0, 10);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">
        NBA 24/25 Player Comparison – Season Overview
      </h1>

      <p className="mb-4">
        Showing season averages for the first 10 players (alphabetical).
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border">
          <thead>
            <tr className="border-b">
              <th className="p-2 text-left">Player</th>
              <th className="p-2 text-left">Team</th>
              <th className="p-2 text-right">G</th>
              <th className="p-2 text-right">MP</th>
              <th className="p-2 text-right">PTS</th>
              <th className="p-2 text-right">TRB</th>
              <th className="p-2 text-right">AST</th>
              <th className="p-2 text-right">FG%</th>
              <th className="p-2 text-right">3P%</th>
              <th className="p-2 text-right">FT%</th>
              <th className="p-2 text-right">TS%</th>
              <th className="p-2 text-right">GmSc</th>
            </tr>
          </thead>
          <tbody>
            {firstTen.map((p: PlayerSeason, idx: number) => (
              <tr key={idx} className="border-b">
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.team}</td>
                <td className="p-2 text-right">{p.games}</td>
                <td className="p-2 text-right">
                  {p.minutes_per_game.toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {p.points_per_game.toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {p.rebounds_per_game.toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {p.assists_per_game.toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {(p.fg_pct * 100).toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {(p.threep_pct * 100).toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {(p.ft_pct * 100).toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {(p.true_shooting_pct * 100).toFixed(1)}
                </td>
                <td className="p-2 text-right">
                  {p.game_score_per_game.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}