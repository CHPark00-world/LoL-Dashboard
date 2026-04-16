function Footer() {
  return (
    <footer className="px-3">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <section className="flex gap-16">
          <strong>OP.GG</strong>
          <div className="flex flex-col gap-2">
            <strong>OP.GG</strong>
            <p>About OP.GG</p>
            <p>블로그</p>
            <p>뉴스</p>
          </div>
          <div className="flex flex-col gap-2">
            <strong>Products</strong>
            <p>리그 오브 레전드</p>
            <p>전략적 팀 전투</p>
            <p>발로란트</p>
          </div>
          <div className="flex flex-col gap-2">
            <strong>Apps</strong>
            <p>OP.GG for Mobile Android</p>
            <p>OP.GG for Mobile iOS</p>
            <p>AllT Android</p>
          </div>
          <div className="flex flex-col gap-2">
            <strong>Resources</strong>
            <p>개인정보처리방침</p>
            <p>이용약관</p>
            <p>도움말</p>
          </div>
          <div className="flex flex-col gap-2">
            <strong>More</strong>
            <p>제휴</p>
            <p>광고</p>
          </div>
        </section>
        <section className="border-t border-gray-200 mt-8 pt-6 flex justify-between items-center">
          <div className="text-xs text-gray-500 flex flex-col gap-1">
            <p>© 2026 LOL.GG. All rights reserved.</p>
            <p>
              LOL.GG is not endorsed by Riot Games and does not reflect the
              views or opinions of Riot Games.
            </p>
          </div>
          <div className="flex gap-3 text-xs text-gray-500">
            <p>Instagram</p>
            <p>Youtube</p>
            <p>Twitter</p>
          </div>
        </section>
      </div>
    </footer>
  );
}

export default Footer;
