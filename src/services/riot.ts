import type { Account, Summoner, League, Match } from "../types/riot";

const API_KEY = import.meta.env.VITE_RIOT_API_KEY;
const KR_BASE_URL = "https://kr.api.riotgames.com";
const ASIA_BASE_URL = "https://asia.api.riotgames.com";

export const riotApi = {
  getAccount: async (gameName: string, tagLine: string): Promise<Account> => {
    const response = await fetch(
      `${ASIA_BASE_URL}/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}?api_key=${API_KEY}`,
    );
    if (!response.ok) throw new Error("계정을 찾을 수 없습니다.");
    return response.json();
  },

  getSummoner: async (puuid: string): Promise<Summoner> => {
    const response = await fetch(
      `${KR_BASE_URL}/lol/summoner/v4/summoners/by-puuid/${puuid}?api_key=${API_KEY}`,
    );
    if (!response.ok) throw new Error("소환사를 찾을 수 없습니다.");
    return response.json();
  },

  getLeague: async (puuid: string): Promise<League[]> => {
    const response = await fetch(
      `${KR_BASE_URL}/lol/league/v4/entries/by-puuid/${puuid}?api_key=${API_KEY}`,
    );
    if (!response.ok) throw new Error("랭크 정보를 찾을 수 없습니다.");
    return response.json();
  },

  getMatchIds: async (puuid: string): Promise<string[]> => {
    const response = await fetch(
      `${ASIA_BASE_URL}/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=10&api_key=${API_KEY}`,
    );
    if (!response.ok) throw new Error("전적을 찾을 수 없습니다.");
    return response.json();
  },

  getMatch: async (matchId: string): Promise<Match> => {
    const response = await fetch(
      `${ASIA_BASE_URL}/lol/match/v5/matches/${matchId}?api_key=${API_KEY}`,
    );
    if (!response.ok) throw new Error("게임 정보를 찾을 수 없습니다.");
    return response.json();
  },
};
