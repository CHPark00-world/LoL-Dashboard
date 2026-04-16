import { Link, useNavigate } from "react-router";
import LogoSource from "../../assets/LogoSource.webp";
import { ROUTES } from "../../constant/routes";
import { useState } from "react";

function SearchBar() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const [gameName, tagLine] = value.split("#");
    if (!gameName || !tagLine) return;
    navigate(ROUTES.SUMMONER(gameName.trim(), tagLine.trim()));
  };

  return (
    <div className="flex  items-stretch h-12 rounded bg-main-500">
      <div className="flex w-5xl items-center mx-auto gap-2">
        <div>
          <Link to="/">
            <img src={LogoSource} className="w-26 h-11.5 object-contain" />
          </Link>
        </div>
        <div className="flex flex-1 rounded overflow-hidden">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="플레이어 이름 + #KR1"
            className="flex-1 px-3 bg-white outline-none text-sm py-2 text-gray-900 "
          />

          <button
            onClick={handleSearch}
            className="px-4 bg-white text-main-500 font-bold border-l border-gray-200"
          >
            .GG
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
