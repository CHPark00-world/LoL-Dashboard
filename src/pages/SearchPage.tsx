import { useState } from "react";
import { useNavigate } from "react-router";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

function SearchPage() {
  const [gameName, setGameName] = useState("");
  const [tagLine, setTagLine] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!gameName || !tagLine) return;
    navigate(`/summoner/${gameName}-${tagLine}`);
  };

  return (
    <div className="flex flex-col items-center min-h-screen justify-center gap-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">LoL Dashboard</h1>
        <p className="text-muted-foreground">소환사를 검색해보세요</p>
      </div>
      <div className="flex items-center gap-2 w-full max-w-md">
        <Input
          placeholder="게임명 (예: hide on bush)"
          value={gameName}
          onChange={(e) => setGameName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <span className="text-muted-foreground font-bold">#</span>
        <Input
          placeholder="태그 (예: kr1)"
          value={tagLine}
          onChange={(e) => setTagLine(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <Button
          onClick={handleSearch}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          검색
        </Button>
      </div>
    </div>
  );
}

export default SearchPage;
