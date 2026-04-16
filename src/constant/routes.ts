export const ROUTES = {
  HOME: "/",
  SUMMONER: (gameName: string, tagLing: string) =>
    `/summoner/${gameName}-${tagLing}`,
  CHAMPIONS: "/champions",
  STATISTICS: "/statistics",
  MYPAGE: "/mypage",
  RANKING: "/ranking",
} as const;
