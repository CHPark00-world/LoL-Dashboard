import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import SearchPage from "../pages/SearchPage";
import SummonerPage from "../pages/SummonerPage";
import ChampionPage from "../pages/ChampionPage";
import RankingPage from "../pages/RankingPage";
import StatisticsPage from "../pages/StatisticsPage";
import MyPage from "../pages/MyPage";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <SearchPage />,
      },
      {
        path: "/summoner/:slug",
        element: <SummonerPage />,
      },
      {
        path: "/champions",
        element: <ChampionPage />,
      },
      {
        path: "/ranking",
        element: <RankingPage />,
      },
      {
        path: "/statistics",
        element: <StatisticsPage />,
      },
      {
        path: "/mypage",
        element: <MyPage />,
      },
    ],
  },
]);

export default router;
