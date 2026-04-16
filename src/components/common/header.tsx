import { Link, useLocation } from "react-router";
import { ROUTES } from "../../constant/routes";
import SearchBar from "./searchBar";

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="bg-main-500">
      {!isHome && <SearchBar />}
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between ">
        <div className="flex items-center gap-6">
          <Link
            to={ROUTES.HOME}
            className="border-b-[3px] pb-2.25 pt-3 text-[15px] items-center gap-1 leading-6 border-transparent hover:border-b-white hover:text-white"
          >
            홈
          </Link>
          <Link
            to={ROUTES.CHAMPIONS}
            className="border-b-[3px] pb-2.25 pt-3 text-[15px] items-center gap-1 leading-6 border-transparent hover:border-b-white hover:text-white"
          >
            챔피언 분석
          </Link>
          <Link
            to={ROUTES.RANKING}
            className="border-b-[3px] pb-2.25 pt-3 text-[15px] items-center gap-1 leading-6 border-transparent hover:border-b-white hover:text-white"
          >
            랭킹
          </Link>
          <Link
            to={ROUTES.STATISTICS}
            className="border-b-[3px] pb-2.25 pt-3 text-[15px] items-center gap-1 leading-6 border-transparent hover:border-b-white hover:text-white"
          >
            통계
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to={ROUTES.MYPAGE}
            className="flex items-center border-transparent border-b-[3px] pb-2.25 pt-3 text-[15px] leading-6 hover:border-b-white hover:text-white"
          >
            마이페이지
          </Link>
        </div>
      </nav>
    </header>
  );
}
