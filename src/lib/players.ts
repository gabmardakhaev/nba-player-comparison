import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import type { PlayerGame, PlayerSeason } from "@/types/player";

const DATA_FILE = "database_24_25.csv";

export function getAllGames(): PlayerGame[] {
  const filePath = path.join(process.cwd(), "data", DATA_FILE);
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as any[];

  const toNum = (value: any): number => {
    const n = Number(value);
    return Number.isNaN(n) ? 0 : n;
  };

  const games: PlayerGame[] = records.map((row) => ({
    Player: row["Player"],
    Tm: row["Tm"],
    Opp: row["Opp"],
    Res: row["Res"],

    MP: toNum(row["MP"]),
    FG: toNum(row["FG"]),
    FGA: toNum(row["FGA"]),
    FG_pct: toNum(row["FG%"]),
    ThreeP: toNum(row["3P"]),
    ThreePA: toNum(row["3PA"]),
    ThreeP_pct: toNum(row["3P%"]),
    FT: toNum(row["FT"]),
    FTA: toNum(row["FTA"]),
    FT_pct: toNum(row["FT%"]),

    ORB: toNum(row["ORB"]),
    DRB: toNum(row["DRB"]),
    TRB: toNum(row["TRB"]),
    AST: toNum(row["AST"]),
    STL: toNum(row["STL"]),
    BLK: toNum(row["BLK"]),
    TOV: toNum(row["TOV"]),
    PF: toNum(row["PF"]),
    PTS: toNum(row["PTS"]),
    GmSc: toNum(row["GmSc"]),
    Data: row["Data"],
  }));

  return games;
}

// Aggregate per-player season stats from all games
export function getPlayerSeasons(): PlayerSeason[] {
  const games = getAllGames();

  type Accumulator = {
    name: string;
    team: string;
    games: number;

    minutes: number;
    points: number;
    rebounds: number;
    assists: number;

    fg_made: number;
    fg_attempts: number;
    three_made: number;
    three_attempts: number;
    ft_made: number;
    ft_attempts: number;

    game_score_total: number;
  };

  const playersMap = new Map<string, Accumulator>();

  for (const g of games) {
    const key = g.Player;

    if (!playersMap.has(key)) {
      playersMap.set(key, {
        name: g.Player,
        team: g.Tm,
        games: 0,
        minutes: 0,
        points: 0,
        rebounds: 0,
        assists: 0,
        fg_made: 0,
        fg_attempts: 0,
        three_made: 0,
        three_attempts: 0,
        ft_made: 0,
        ft_attempts: 0,
        game_score_total: 0,
      });
    }

    const acc = playersMap.get(key)!;

    acc.games += 1;
    acc.minutes += g.MP;
    acc.points += g.PTS;
    acc.rebounds += g.TRB;
    acc.assists += g.AST;

    acc.fg_made += g.FG;
    acc.fg_attempts += g.FGA;
    acc.three_made += g.ThreeP;
    acc.three_attempts += g.ThreePA;
    acc.ft_made += g.FT;
    acc.ft_attempts += g.FTA;

    acc.game_score_total += g.GmSc;
  }

  const seasons: PlayerSeason[] = [];

  for (const acc of playersMap.values()) {
    const gamesPlayed = acc.games || 1;

    const minutes_per_game = acc.minutes / gamesPlayed;
    const points_per_game = acc.points / gamesPlayed;
    const rebounds_per_game = acc.rebounds / gamesPlayed;
    const assists_per_game = acc.assists / gamesPlayed;

    const fg_pct =
      acc.fg_attempts > 0 ? acc.fg_made / acc.fg_attempts : 0;
    const threep_pct =
      acc.three_attempts > 0 ? acc.three_made / acc.three_attempts : 0;
    const ft_pct =
      acc.ft_attempts > 0 ? acc.ft_made / acc.ft_attempts : 0;

    // Simple True Shooting % approximation:
    const ts_denominator =
      2 * (acc.fg_attempts + 0.44 * acc.ft_attempts);
    const true_shooting_pct =
      ts_denominator > 0 ? acc.points / ts_denominator : 0;

    const game_score_per_game = acc.game_score_total / gamesPlayed;

    seasons.push({
      name: acc.name,
      team: acc.team,
      games: acc.games,
      minutes_per_game,
      points_per_game,
      rebounds_per_game,
      assists_per_game,
      fg_pct,
      threep_pct,
      ft_pct,
      true_shooting_pct,
      game_score_per_game,
    });
  }

  // Sort alphabetically by player name
  seasons.sort((a, b) => a.name.localeCompare(b.name));

  return seasons;
}