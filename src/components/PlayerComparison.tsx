"use client";

import { useState } from "react";
import type { PlayerSeason } from "../types/player";

type PlayerComparisonProps = {
  players: PlayerSeason[];
};

type StatRow = {
  label: string;
  left: number | undefined;
  right: number | undefined;
  isPercentage?: boolean;
};

export default function PlayerComparison({ players }: PlayerComparisonProps) {
  if (players.length === 0) {
    return <p>No players found.</p>;
  }

  // Default to first two players in the list
  const [leftName, setLeftName] = useState<string>(players[0]?.name ?? "");
  const [rightName, setRightName] = useState<string>(
    players[1]?.name ?? players[0]?.name ?? ""
  );

  const leftPlayer = players.find((p) => p.name === leftName);
  const rightPlayer = players.find((p) => p.name === rightName);

  const rows: StatRow[] = [
    {
      label: "Games",
      left: leftPlayer?.games,
      right: rightPlayer?.games,
    },
    {
      label: "Minutes per game",
      left: leftPlayer?.minutes_per_game,
      right: rightPlayer?.minutes_per_game,
    },
    {
      label: "Points per game",
      left: leftPlayer?.points_per_game,
      right: rightPlayer?.points_per_game,
    },
    {
      label: "Rebounds per game",
      left: leftPlayer?.rebounds_per_game,
      right: rightPlayer?.rebounds_per_game,
    },
    {
      label: "Assists per game",
      left: leftPlayer?.assists_per_game,
      right: rightPlayer?.assists_per_game,
    },
    {
      label: "FG%",
      left: leftPlayer?.fg_pct,
      right: rightPlayer?.fg_pct,
      isPercentage: true,
    },
    {
      label: "3P%",
      left: leftPlayer?.threep_pct,
      right: rightPlayer?.threep_pct,
      isPercentage: true,
    },
    {
      label: "FT%",
      left: leftPlayer?.ft_pct,
      right: rightPlayer?.ft_pct,
      isPercentage: true,
    },
    {
      label: "TS%",
      left: leftPlayer?.true_shooting_pct,
      right: rightPlayer?.true_shooting_pct,
      isPercentage: true,
    },
    {
      label: "Game Score per game",
      left: leftPlayer?.game_score_per_game,
      right: rightPlayer?.game_score_per_game,
    },
  ];

  const formatValue = (value: number | undefined, isPercentage?: boolean): string => {
    if (value === undefined) return "-";
    if (isPercentage) {
      return (value * 100).toFixed(1);
    }
    return value.toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Player selectors */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium mb-1">
            Player 1
          </label>
          <select
            className="w-full border rounded-md p-2 bg-white"
            value={leftName}
            onChange={(e) => setLeftName(e.target.value)}
          >
            {players.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} ({p.team})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Player 2
          </label>
          <select
            className="w-full border rounded-md p-2 bg-white"
            value={rightName}
            onChange={(e) => setRightName(e.target.value)}
          >
            {players.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} ({p.team})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison table */}
      {leftPlayer && rightPlayer ? (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-2 text-left">Stat</th>
                <th className="p-2 text-right">
                  {leftPlayer.name} ({leftPlayer.team})
                </th>
                <th className="p-2 text-right">
                  {rightPlayer.name} ({rightPlayer.team})
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b">
                  <td className="p-2">{row.label}</td>
                  <td className="p-2 text-right">
                    {formatValue(row.left, row.isPercentage)}
                    {row.isPercentage ? " %" : ""}
                  </td>
                  <td className="p-2 text-right">
                    {formatValue(row.right, row.isPercentage)}
                    {row.isPercentage ? " %" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Select two players to compare.</p>
      )}
    </div>
  );
}