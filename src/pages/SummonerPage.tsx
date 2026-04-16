import { useParams } from "react-router";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useSummoner } from "../hooks/useSummoner";

function SummonerPage() {
  const { slug } = useParams();
  const [gameName, tagLine] = slug!.split("-");

  const { account, summoner, league, matches, isLoading, isError } =
    useSummoner(gameName!, tagLine!);

  if (isLoading) return <div>로딩 중...</div>;
  if (isError) return <div>소환사를 찾을 수 없습니다.</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto flex flex-col gap-4">
      <Card>
        <CardContent className="flex items-center gap-4 pt-6">
          <img
            src={`https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/${summoner?.profileIconId}.png`}
            alt="프로필 아이콘"
            width={80}
            className="rounded-full"
          />
          <div>
            <h1 className="text-xl font-bold">
              {account?.gameName} #{account?.tagLine}
            </h1>
            <p className="text-muted-foreground">
              레벨 {summoner?.summonerLevel}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>랭크</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Badge>{league?.[0]?.tier}</Badge>
            <span>{league?.[0]?.rank}</span>
            <span>{league?.[0]?.leaguePoints}</span>
          </div>
          <p>
            승: {league?.[0]?.wins} 패: {league?.[0]?.losses} 승률:{" "}
            {league?.[0]
              ? Math.round(
                  (league[0].wins / (league[0].wins + league[0].losses!)) * 100,
                )
              : 0}
            %
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>최근 전적</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {matches.map((match) => {
            const myParticipant = match.info.participants.find(
              (p) => p.puuid === account?.puuid,
            );
            if (!myParticipant) return null;

            return (
              <div
                key={match.metadata.matchId}
                className={`p-3 rounded-lg ${myParticipant.win ? "bg-blue-50" : "bg-red-50"}`}
              >
                <img
                  src={`https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/${myParticipant.championName}.png`}
                  alt={myParticipant.championName}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-bold">{myParticipant.championName}</p>
                  <p>
                    {myParticipant.kills}/{myParticipant.deaths}/
                    {myParticipant.assists}
                  </p>
                  <p>
                    CS:{" "}
                    {myParticipant.totalMinionsKilled +
                      myParticipant.neutralMinionsKilled}
                  </p>
                  <p>{myParticipant.win ? "승리" : "패배"}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

export default SummonerPage;
