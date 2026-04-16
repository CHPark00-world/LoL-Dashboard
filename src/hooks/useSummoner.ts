import { useQuery, useQueries } from "@tanstack/react-query";
import { riotApi } from "../services/riot";
import type { Match } from "../types/riot";

export function useSummoner(gameName: string, tagLine: string) {
  const {
    data: account,
    isLoading: accountLoading,
    isError,
  } = useQuery({
    queryKey: ["account", gameName, tagLine],
    queryFn: () => riotApi.getAccount(gameName, tagLine),
    retry: false,
  });

  const { data: summoner, isLoading: summonerLoading } = useQuery({
    queryKey: ["summoner", account?.puuid],
    queryFn: () => riotApi.getSummoner(account!.puuid),
    enabled: !!account?.puuid,
    retry: false,
  });

  const { data: league, isLoading: leagueLoading } = useQuery({
    queryKey: ["league", account?.puuid],
    queryFn: () => riotApi.getLeague(account!.puuid),
    enabled: !!summoner,
    retry: false,
  });

  const { data: matchIds, isLoading: matchIdsLoading } = useQuery({
    queryKey: ["matchIds", account?.puuid],
    queryFn: () => riotApi.getMatchIds(account!.puuid),
    enabled: !!summoner,
    retry: false,
  });

  const matches = useQueries({
    queries: (matchIds ?? []).map((matchId) => ({
      queryKey: ["match", matchId],
      queryFn: () => riotApi.getMatch(matchId),
      enabled: !!matchIds,
      retry: false,
    })),
  });

  const matchesLoading = matches.some((m) => m.isLoading);
  const matchesData = matches
    .map((m) => m.data)
    .filter((m): m is Match => m !== undefined);

  return {
    account,
    summoner,
    league,
    matchIds,
    matches: matchesData,
    isLoading:
      accountLoading ||
      summonerLoading ||
      leagueLoading ||
      matchIdsLoading ||
      matchesLoading,
    isError,
  };
}
