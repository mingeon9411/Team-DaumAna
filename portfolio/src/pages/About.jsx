import ImageZoomLink from "../components/ImageZoomLink.jsx";
import canvaIcon from "../assets/icons/canva.png";
import teamRoles from "../../image/팀원 구성 역할 - 2차.jpg";
import trafficStats from "../../image/Cloudflare 트래픽 30일.png";
import ec2Stats from "../../image/AWS EC2 모니터링 6개월.png";

const METRIC_SHOTS = [
  {
    src: trafficStats,
    alt: "Cloudflare 대시보드 최근 30일: 전체 요청 16.97k, 데이터 전송 886.69MB, 5xx 오류 비율 0.00%.",
    width: 1562,
    height: 917,
    caption: "Cloudflare 대시보드 · 2026.11.06–12.06 · 봇 트래픽 포함",
  },
  {
    src: ec2Stats,
    alt: "AWS CloudWatch EC2 모니터링 6개월: 8월 말 일시적 스파이크 이후 CPU 사용률이 낮게 유지되고 CPU 크레딧 밸런스가 최대치 288을 유지.",
    width: 1508,
    height: 486,
    caption: "AWS CloudWatch · EC2 인스턴스 지표 최근 6개월",
  },
];

// shields.io 배지 슬러그 — 루트 README의 Tech Stack 섹션과 동일한 값·구성 사용
const STACK_GROUPS = [
  {
    category: "Frontend",
    items: [
      { slug: "React-61DAFB?logo=react&logoColor=black", name: "React 19", desc: "컴포넌트 기반 SPA UI" },
      { slug: "Vite-646CFF?logo=vite&logoColor=white", name: "Vite", desc: "개발 서버 · 번들러(HMR)" },
      { slug: "React_Router-CA4245?logo=reactrouter&logoColor=white", name: "React Router", desc: "클라이언트 라우팅(SPA 페이지 전환)" },
      { slug: "Axios-5A29E4?logo=axios&logoColor=white", name: "Axios", desc: "Spring Boot API 호출" },
      { slug: "Lenis-111111?logoColor=white", name: "Lenis", desc: "스무스 스크롤(전역 휠 이벤트 인터셉트)" },
    ],
  },
  {
    category: "Backend",
    items: [
      { slug: "Django-092E20?logo=django&logoColor=white", name: "Django", desc: "관리자 화면(admin) · 스키마 마이그레이션" },
      { slug: "Spring_Boot-6DB33F?logo=springboot&logoColor=white", name: "Spring Boot", desc: "장바구니 · 주문 · 결제 · 쿠폰 · 소셜로그인 · 챗봇 전담(별도 저장소 jipdaum_Springboot)" },
      { slug: "Spring_Security-6DB33F?logo=springsecurity&logoColor=white", name: "Spring Security", desc: "OAuth2 클라이언트, 인증/인가 필터 체인" },
      { slug: "Spring_Data_JPA-6DB33F?logo=spring&logoColor=white", name: "Spring Data JPA", desc: "엔티티 매핑, 원자적 조건부 UPDATE로 재고 · 쿠폰 동시성 제어" },
      { slug: "JWT-000000?logo=jsonwebtokens&logoColor=white", name: "JWT", desc: "Spring Boot에서 발급·검증하는 액세스·리프레시 토큰" },
    ],
  },
  {
    category: "AI 챗봇",
    items: [
      { slug: "Gemini_API-8E75B2?logo=googlegemini&logoColor=white", name: "Gemini API", desc: "gemini-3.6-flash 대화 + gemini-embedding-001 기반 RAG 의미 검색, 함수 호출로 상품 추천" },
      { slug: "Bucket4j-2C3E50?logoColor=white", name: "Bucket4j", desc: "IP · 계정 단위 챗봇 API 요청 제한" },
      { slug: "Caffeine-6F4E37?logoColor=white", name: "Caffeine", desc: "인메모리 캐시(Rate-limit 버킷 보관)" },
    ],
  },
  {
    category: "Database",
    items: [
      { slug: "MySQL-4479A1?logo=mysql&logoColor=white", name: "MySQL (Docker)", desc: "Django · Spring Boot 공용 DB, 스키마는 Django 마이그레이션이 소유(ddl-auto: none)" },
    ],
  },
  {
    category: "Auth",
    items: [
      { slug: "Google-4285F4?logo=google&logoColor=white", name: "Google OAuth2", desc: "소셜 로그인" },
      { slug: "Kakao-FFCD00?logo=kakao&logoColor=black", name: "Kakao OAuth2", desc: "소셜 로그인" },
      { slug: "Naver-03C75A?logo=naver&logoColor=white", name: "Naver OAuth2", desc: "소셜 로그인" },
      { slug: "hCaptcha-006BFF?logoColor=white", name: "hCaptcha", desc: "회원가입 · 로그인 봇 방지 캡차" },
    ],
  },
  {
    category: "Payment",
    items: [
      { slug: "PortOne_V2-6C1EF2?logoColor=white", name: "PortOne V2", desc: "결제 연동 — 프론트(browser-sdk)와 Spring Boot(API Secret) 양쪽에서 검증" },
    ],
  },
  {
    category: "DevOps",
    items: [
      { slug: "Git-F05032?logo=git&logoColor=white", name: "Git", desc: "형상 관리" },
      { slug: "GitHub-181717?logo=github&logoColor=white", name: "GitHub", desc: "저장소 3개(프론트+Django / Spring Boot / 포트폴리오) 관리" },
      { slug: "GitHub_Actions-2088FF?logo=githubactions&logoColor=white", name: "GitHub Actions", desc: "Django · Spring Boot CI/CD(Docker Hub 빌드 → EC2 배포)" },
      { slug: "Docker-2496ED?logo=docker&logoColor=white", name: "Docker", desc: "Django · Spring Boot 컨테이너화 배포 단위" },
      { slug: "Amazon_EC2-FF9900?logo=amazonec2&logoColor=white", name: "Amazon EC2", desc: "Django · Spring Boot 컨테이너 호스팅" },
      { slug: "Cloudflare_Pages-F38020?logo=cloudflarepages&logoColor=white", name: "Cloudflare Pages", desc: "프론트엔드 Git 연동 자동 빌드 · 배포" },
    ],
  },
  {
    category: "Tools",
    items: [
      { slug: "Claude-D97757?logo=claude&logoColor=white", name: "Claude", desc: "AI 페어 프로그래밍" },
      { slug: "Google_Gemini-8E75B2?logo=googlegemini&logoColor=white", name: "Gemini", desc: "AI 페어 프로그래밍 · 상품 이미지 생성" },
      { slug: "Figma-F24E1E?logo=figma&logoColor=white", name: "Figma", desc: "상품 목업 · UI 디자인 제작" },
    ],
  },
];

const badgeSrc = (slug) => `https://img.shields.io/badge/${slug}&style=flat-square`;

// 이력서 제출 요구 항목(역할 / 지표 / 문제와 변화 / 기술 선택) 순서 그대로
const PROLOGUE = [
  {
    title: "01. 팀 구성과 맡은 부분",
    items: [
      "1차(2026.05.28–06.11)는 3인 팀 프로젝트였고, 저는 백엔드(Django·Oracle)와 프론트엔드를 함께 맡아 첫 버전을 만들었습니다.",
      "이후 2·3차는 개인 고도화로 진행했습니다. API를 Spring Boot로 이관하고 DB를 MySQL로 전환했으며, 주문·결제·쿠폰 기능과 배포까지 담당했습니다.",
    ],
  },
  {
    title: "02. 운영 지표",
    items: [
      "운영 기간: 2026.05 ~ 현재, jipdaum.life에서 서비스 중",
      "프론트(Cloudflare): 최근 30일(11.06–12.06) 요청 1.7만 건 중 5xx 서버 오류 0건 (해외 크롤러·스캐너 트래픽 포함)",
      "API 서버(AWS EC2 micro 1대): 9월 이후 CPU 크레딧을 최대치로 유지하며 안정 운영 (CloudWatch 기준)",
      "장애 대응: 배포 직후 API 전체가 3시간 9분 동안 502 → 원인 추적·복구 후 설정 폴백과 전역 예외 처리로 재발 방지",
      "성능: 상품 목록 캐시 미스 534ms → 히트 28ms(관측값), 홈 이미지 199.7MB → 6.1MB",
    ],
  },
  {
    title: "03. 찾아낸 문제와 바꾼 것",
    items: [
      "결제창을 닫으면 쿠폰만 소진되는 문제가 있었습니다. 주문 생성 시점에 쿠폰을 사용 처리하는 구조가 원인이었습니다. 재고와 쿠폰을 주문 단계에서 예약하고, 결제가 완료된 경우에만 주문을 확정하도록 변경했습니다.",
      "챗봇 응답에 30~60초가 걸렸습니다. 추천 과정에서 상품 상세 조회를 상품마다 반복 호출한 것이 원인이었습니다. 검색 결과만으로 답변하도록 프롬프트 지침을 추가하고, 호출 상한을 4회에서 3회로 낮췄습니다.",
      "인증 오류를 진입점 한 곳에서만 처리했다가 20일 뒤 다른 경로에서 같은 오류가 재발했습니다. 엔드포인트 19개를 전수 확인한 뒤 전역 예외 처리로 일반화했습니다.",
      "운영 트래픽에서 /.env, /.git/config를 탐색하는 스캐너 요청을 확인했습니다. 해당 경로를 직접 요청해 설정 파일이 아닌 index.html만 응답되는 것을 검증했습니다.",
    ],
  },
  {
    title: "04. 기술 선택 이유",
    items: [
      "Django와 Spring Boot가 MySQL 하나를 공유합니다. 스키마 변경은 Django 마이그레이션만 담당하도록 하고, Spring은 ddl-auto: none으로 관여하지 않게 했습니다. 마이그레이션 순서가 어긋나면 Spring이 즉시 실패한다는 제약은 문서로 정리했습니다.",
      "재고 예약용 테이블을 별도로 두지 않았습니다. 현재 규모에서는 조건부 UPDATE로 초과 판매를 막을 수 있고, PENDING 상태의 주문을 예약 기록으로 활용할 수 있다고 판단했습니다.",
      "Redis 캐시에 폴백을 적용했습니다. 운영 서버에 Redis가 없을 가능성을 고려해 캐시 장애 시 DB를 직접 조회하도록 했고, Redis를 중지한 상태에서 정상 응답(200)을 확인한 뒤 배포했습니다.",
    ],
  },
];

// Home의 진입 애니메이션(.animate-in, 순서대로 살짝 떠오르며 등장)과 같은 계단식 딜레이
const STEP = 80;

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-6">
      <section className="animate-in card p-14" style={{ animationDelay: "0ms" }}>
        <h1 className="text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
          About
        </h1>
        <p className="mt-2 text-sm font-medium" style={{ color: "var(--color-accent)" }}>
          쿠팡풀필먼트서비스 출고 현장 PS 1년 7개월 → 풀스택 개발자
        </p>
        <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--color-muted)" }}>
          출고 현장에서 1년 7개월 동안 문제 해결 업무를 맡으며, 전산 장애가 현장 전체를 멈춰 세우는 상황을
          직접 겪었습니다. 그래서 개발할 때도 "장애가 나면 어디서부터 확인할 것인가"를 먼저 생각합니다.
          집다움은 이 기준으로 개발하고 운영해 온 가구·인테리어 쇼핑몰입니다.
        </p>
      </section>

      {PROLOGUE.map((p, i) => (
        <section
          key={p.title}
          className="animate-in card p-6 sm:p-10"
          style={{ animationDelay: `${STEP * (i + 1)}ms` }}
        >
          <h2 className="text-lg font-semibold">{p.title}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
            {p.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.title.startsWith("02") &&
            METRIC_SHOTS.map((s) => (
              <figure key={s.src} className="mt-5">
                <ImageZoomLink href={s.src} target="_blank" rel="noreferrer" aria-label={`${s.caption} 원본 열기`}>
                  <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="w-full rounded-2xl" />
                </ImageZoomLink>
                <figcaption className="mt-3 text-xs" style={{ color: "var(--color-muted)" }}>
                  {s.caption}
                </figcaption>
              </figure>
            ))}
        </section>
      ))}

      <section className="card p-6 sm:p-10" aria-labelledby="team-roles-title">
        <h2 id="team-roles-title" className="text-lg font-semibold">집다움 · 단계별 참여와 역할</h2>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
          1차 프로젝트에서는 3인 팀에서 백엔드와 프론트엔드를 함께 담당했습니다.
          이후 2·3차에서는 개인 개발로 데이터베이스와 배포까지 범위를 넓혀 집다움을 고도화했습니다.
        </p>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl p-5" style={{ background: "var(--color-bg)" }}>
            <dt className="font-semibold">1차 · 3인 팀 프로젝트</dt>
            <dd className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              2026.05.28–06.11 · 담당 역할: 백엔드·프론트엔드 개발<br />
              Django·Oracle 기반 초기 프로젝트에 팀원으로 참여했습니다.
            </dd>
            <dd className="mt-3 text-sm"><a href="/work-logs#phase-1" className="underline">1차 작업일지 보기 →</a></dd>
          </div>
          <div className="rounded-2xl p-5" style={{ background: "var(--color-bg)" }}>
            <dt className="font-semibold">2·3차 · 개인 고도화</dt>
            <dd className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              React 화면 개발, Spring Boot API 이관, MySQL 전환, 주문·결제 연동과 배포를 담당했습니다.
              공개한 프로젝트에서 겪은 장애와 개선 과정을 케이스 스터디로 정리했습니다.
            </dd>
            <dd className="mt-3 text-sm"><a href="/case-studies" className="underline">개인 고도화 사례 보기 →</a></dd>
          </div>
        </dl>
        <figure className="mt-5">
          <ImageZoomLink href={teamRoles} target="_blank" rel="noreferrer" aria-label="집다움 개인 고도화 담당 영역 이미지 원본 열기">
            <img
              src={teamRoles}
              alt="1차 팀 프로젝트 이후 개인 고도화 담당 영역: React·Vite 프론트엔드, Django 관리자, Spring Boot API, MySQL 데이터베이스, Docker·EC2·Cloudflare Pages 배포."
              width="2880"
              height="2868"
              loading="lazy"
              className="w-full rounded-2xl"
            />
          </ImageZoomLink>
          <figcaption className="mt-3 text-xs" style={{ color: "var(--color-muted)" }}>
            위 이미지는 1차 팀 구성과 구분되는 이후 개인 개발 범위를 정리한 자료입니다.{" "}
            <ImageZoomLink href={teamRoles} target="_blank" rel="noreferrer" className="underline">확대해서 보기</ImageZoomLink>
          </figcaption>
        </figure>
      </section>

      <h2
        className="animate-in text-lg font-semibold px-2"
        style={{ animationDelay: `${STEP * 2 + PROLOGUE.length * STEP}ms` }}
      >
        Stack
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {STACK_GROUPS.map((g, i) => (
          <section
            key={g.category}
            className="animate-in card p-6"
            style={{ animationDelay: `${STEP * 3 + PROLOGUE.length * STEP + i * STEP}ms` }}
          >
            <p className="text-sm font-semibold" style={{ color: "var(--color-muted)" }}>
              {g.category}
            </p>
            <div className="markdown">
              <table>
                <thead>
                  <tr>
                    <th>기술</th>
                    <th>설명</th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((it) => (
                    <tr key={it.name}>
                      <td className="whitespace-nowrap">
                        <img
                          src={badgeSrc(it.slug)}
                          alt={it.name}
                          style={{ height: 20, width: "auto", maxWidth: "none" }}
                        />
                      </td>
                      <td className="text-sm" style={{ color: "var(--color-muted)" }}>
                        {it.desc}
                      </td>
                    </tr>
                  ))}
                  {g.category === "Tools" && (
                    <tr>
                      <td className="whitespace-nowrap">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-xs pr-2 pl-1.5 text-white"
                          style={{ background: "#00C4CC", height: 20, fontSize: 11, fontWeight: 700 }}
                        >
                          <img src={canvaIcon} alt="" width={14} height={14} className="rounded-full" />
                          Canva
                        </span>
                      </td>
                      <td className="text-sm" style={{ color: "var(--color-muted)" }}>
                        디자인 자산 · 발표 자료 제작
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
