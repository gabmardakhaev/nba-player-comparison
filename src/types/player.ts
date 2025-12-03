export type PlayerGame = {
  Player: string;  // Player name
  Tm: string;      // Team
  Opp: string;     // Opponent
  Res: string;     // Result W/L

  MP: number;
  FG: number;
  FGA: number;
  FG_pct: number;
  ThreeP: number;      // 3P
  ThreePA: number;     // 3PA
  ThreeP_pct: number;  // 3P%
  FT: number;
  FTA: number;
  FT_pct: number;

  ORB: number;
  DRB: number;
  TRB: number;
  AST: number;
  STL: number;
  BLK: number;
  TOV: number;
  PF: number;
  PTS: number;
  GmSc: number;
  Data: string;        // date string
};

// Aggregated per-player season stats
export type PlayerSeason = {
  name: string;
  team: string;
  games: number;

  minutes_per_game: number;
  points_per_game: number;
  rebounds_per_game: number;
  assists_per_game: number;

  fg_pct: number;
  threep_pct: number;
  ft_pct: number;

  true_shooting_pct: number;
  game_score_per_game: number;
};