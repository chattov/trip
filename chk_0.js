
const DAYS = [
  {
    day: 1,
    date: "12.13 (일)",
    city: "장저우 남정현",
    img: "day1.jpg?v=3",
    title: "샤먼 도착 & 장저우 남정현",
    wxIcon: "🌥️",
    wxText: "18~23°C",
    wxSub: "낮 구름 · 밤 이슬비 50%",
    spots: [
      "샤먼 가오치 공항 도착 후 장저우 남정현으로 이동",
      "윈수이야오 고진 (云水谣): 천년 반얀트리·수변 돌다리·물레방아 산책",
      "화이위안루 & 허구이루: 세계유산 원형·방형 토루(土楼) 내부 탐방",
      "토루 야경 산책: 밤 홍등이 켜지는 고진 야경 감상"
    ],
    places: [
      { label: "윈수이야오 고진", url: "https://kr.trip.com/travel-guide/attraction/nanjing/yunshuiyao-scenic-area-18054330/" },
      { label: "화이위안루 · 허구이루 (푸젠 토루)", url: "https://kr.trip.com/travel-guide/attraction/nanjing/yunshuiyao-scenic-area-18054330/" }
    ],
    foods: [
      { label: "토루 현지 가정식", url: "https://www.google.com/maps/search/%E5%AE%A2%E5%AE%B6%E8%8F%9C/@24.657972,117.096120,14z" },
      { label: "고진 길거리 차·간식", url: "https://www.google.com/maps/search/%E5%B0%8F%E5%90%83/@24.657972,117.096120,15z" }
    ],
    entry: { label: "입국 안내 · 중국 온라인 입국신고서 미리 작성", url: "https://s.nia.gov.cn/ArrivalCardFillingPC/entry-registation-home" },
    hotel: "그랜드 스카이라이트 인터내셔널 호텔 링보 (장저우 남정현)",
    links: [
      { label: "윈수이야오 지도", url: "https://www.google.com/maps/search/?api=1&query=24.657972,117.096120" },
      { label: "호텔 위치", url: "https://www.google.com/maps/search/?api=1&query=24.669147,117.105810" }
    ]
  },
  {
    day: 2,
    date: "12.14 (월)",
    city: "장저우 시내",
    img: "day2.jpg",
    title: "장저우 역사 문화 & 고성 탐방",
    wxIcon: "🌦️",
    wxText: "17~21°C",
    wxSub: "이슬비 67% · 우산 챙기기",
    spots: [
      "남정토루 (전라갱·융화루) 탐방 후 장저우 시내로 이동",
      "유창루 (裕昌楼): 700년 역사 원형 토루, 기둥이 기울어진 '동왜서사루'",
      "장저우 고성 (漳州古城): 명·청 시대 전통 석패방과 붉은 벽돌 고택 거리",
      "장저우 홍색 고성 옛 골목 투어, 문묘 & 가라오 옛 거리",
      "장저우 시내 이동 & 저녁 구룡강 야경·야시장 산책"
    ],
    places: [
      { label: "전라갱·융화루 토루", url: "https://kr.trip.com/travel-guide/attraction/nanjing/tianluokeng-tulou-cluster-86388/" },
      { label: "유창루 (裕昌楼)", url: "https://www.google.com/maps/search/?api=1&query=24.593610,117.041670" },
      { label: "장저우 고성 (漳州古城)", url: "https://kr.trip.com/travel-guide/attraction/zhangzhou/zhangzhou-ancient-city-33178792?curr=USD" },
      { label: "문묘 · 가라오 옛 거리", url: "https://www.google.com/maps/search/?api=1&query=24.513474,117.647256" }
    ],
    foods: [
      { label: "로우종 (肉粽)", url: "https://www.google.com/maps/search/?api=1&query=%E6%BC%B3%E5%B7%9E%20%E8%82%89%E7%B2%BD" },
      { label: "루맨 (卤面)", url: "https://www.google.com/maps/search/?api=1&query=%E6%BC%B3%E5%B7%9E%20%E5%8D%A4%E9%9D%A2" },
      { label: "전통 과자 (샤오츠)", url: "https://www.google.com/maps/search/?api=1&query=%E6%BC%B3%E5%B7%9E%20%E4%BC%A0%E7%BB%9F%E7%B3%95%E7%82%B9" },
      { label: "사궈 (砂锅) 요리", url: "https://www.google.com/maps/search/?api=1&query=%E6%BC%B3%E5%B7%9E%20%E7%A0%82%E9%94%85" }
    ],
    hotel: "더블트리 바이 힐튼 장저우",
    links: [
      { label: "유창루 지도", url: "https://www.google.com/maps/search/?api=1&query=24.593610,117.041670" },
      { label: "장저우 고성 지도", url: "https://www.google.com/maps/search/?api=1&query=24.513474,117.647256" },
      { label: "더블트리 힐튼", url: "https://www.google.com/maps/search/?api=1&query=24.502785,117.704611" }
    ]
  },
  {
    day: 3,
    date: "12.15 (화)",
    city: "샤먼 중산로",
    img: "day3.jpg",
    title: "샤먼 복귀 & 중산로 보행자 거리",
    wxIcon: "⛅",
    wxText: "14~18°C",
    wxSub: "구름 조금 0% · 야외 산책 베스트",
    spots: [
      "샤먼 복귀 & 중산로 보행자 거리 (中山路) 동남아풍 기루 아케이드",
      "바이청 해변 & 환도루 해안선: 바다 전망 산책, 해상 산책로",
      "중산로 보행자 거리 야경: 화려한 네온사인 보행가 투어"
    ],
    places: [
      { label: "중산로 보행자 거리", url: "https://kr.trip.com/travel-guide/attraction/xiamen/zhongshanlu-pedestrian-street-10524164" },
      { label: "바이청 해변 & 환도루", url: "https://www.google.com/maps/search/?api=1&query=24.432281,118.100875" }
    ],
    foods: [
      { label: "해산물 구이", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E6%B5%B7%E9%B2%9C%E7%83%A7%E7%83%A4" },
      { label: "사차면 (沙茶面)", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E6%B2%99%E8%8C%B6%E9%9D%A2" },
      { label: "굴전 (해려전/蚵仔煎)", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E6%B5%B7%E8%9B%8E%E7%85%8E" },
      { label: "망고 디저트", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E8%8A%92%E6%9E%9C%E5%86%B0" }
    ],
    hotel: "머큐어 호텔 중산로 보행자 거리 시뷰",
    links: [
      { label: "중산로 보행자 거리", url: "https://www.google.com/maps/search/?api=1&query=24.454732,118.083011" },
      { label: "바이청 해변", url: "https://www.google.com/maps/search/?api=1&query=24.432281,118.100875" },
      { label: "머큐어 호텔", url: "https://www.google.com/maps/search/?api=1&query=24.456400,118.073200" }
    ]
  },
  {
    day: 4,
    date: "12.16 (수)",
    city: "샤먼 구랑위",
    img: "day4.jpg",
    title: "구랑위 섬 & 샤먼 핵심 명소",
    wxIcon: "🌦️",
    wxText: "15~23°C",
    wxSub: "구름 조금 · 밤 이슬비 43%",
    spots: [
      "구랑위 섬 (鼓浪屿) 페리 탑승 & 서양식 영사관 건축물 탐방",
      "일광암 (日光岩): 섬 정상에서 샤먼 해안·구랑위 전경 조망",
      "숙장화원 (菽庄花园) & 피아노 박물관 해안 정원 산책",
      "남보타사 (南普陀寺): 천년 고찰의 고즈넉한 분위기와 오로봉 전망",
      "증조안 (曾厝垵): 아기자기한 예술 상점과 활기찬 먹거리 야시장"
    ],
    places: [
      { label: "구랑위 섬", url: "https://kr.trip.com/travel-guide/attraction/xiamen/kulangsu-10524162/" },
      { label: "일광암", url: "https://kr.trip.com/travel-guide/attraction/xiamen/sunlight-rock-75844/" },
      { label: "숙장화원 & 피아노박물관", url: "https://kr.trip.com/travel-guide/attraction/xiamen/shuzhuang-garden-75845/" },
      { label: "남보타사", url: "https://kr.trip.com/travel-guide/attraction/xiamen/nanputuo-temple-75843/" },
      { label: "증조안", url: "https://kr.trip.com/travel-guide/attraction/xiamen/zeng-cuo-an-village-91537?curr=CNY" }
    ],
    foods: [
      { label: "구랑위 파이", url: "https://www.google.com/maps/search/?api=1&query=%E9%BC%93%E6%B5%AA%E5%B1%BF%20%E9%A6%85%E9%A5%BC" },
      { label: "해산물 요리", url: "https://www.google.com/maps/search/?api=1&query=%E9%BC%93%E6%B5%AA%E5%B1%BF%20%E6%B5%B7%E9%B2%9C" },
      { label: "망고 스무디", url: "https://www.google.com/maps/search/?api=1&query=%E9%BC%93%E6%B5%AA%E5%B1%BF%20%E8%8A%92%E6%9E%9C%E5%86%B0%E6%B2%99" },
      { label: "남보타사 사찰 채식 만두", url: "https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E6%99%AE%E9%99%80%E5%AF%BA%20%E7%B4%A0%E8%8F%9C" }
    ],
    hotel: "머큐어 호텔 중산로 보행자 거리 시뷰",
    links: [
      { label: "구랑위 섬 지도", url: "https://www.google.com/maps/search/?api=1&query=24.447500,118.061944" },
      { label: "남보타사", url: "https://www.google.com/maps/search/?api=1&query=24.443100,118.091610" },
      { label: "증조안", url: "https://www.google.com/maps/search/?api=1&query=24.430530,118.124834" },
      { label: "머큐어 호텔", url: "https://www.google.com/maps/search/?api=1&query=24.456400,118.073200" }
    ]
  },
  {
    day: 5,
    date: "12.17 (목)",
    city: "샤먼→귀국",
    img: "day5.jpg",
    title: "아침 산책, 쇼핑 & 귀국",
    wxIcon: "🌦️",
    wxText: "18~20°C",
    wxSub: "흐림 · 가끔 이슬비 67%",
    spots: [
      "중산로 골목 아침 산책 & 현지 조식(샤오츠) 체험",
      "바다를 바라보며 모닝 커피 & 기념품 쇼핑 (우롱차·파이·공예품)",
      "가오치 국제공항 이동 & 각 팀별 항공편으로 귀국"
    ],
    places: [
      { label: "중산로 골목", url: "https://kr.trip.com/travel-guide/attraction/xiamen/zhongshanlu-pedestrian-street-10524164" },
      { label: "샤먼 여행 가이드", url: "https://kr.trip.com/travel-guide/destination/xiamen-21/" }
    ],
    foods: [
      { label: "로컬 조식 (샤오츠)", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E6%97%A9%E7%82%B9" },
      { label: "샤먼 우롱차", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E9%93%81%E8%A7%82%E9%9F%B3" },
      { label: "디저트", url: "https://www.google.com/maps/search/?api=1&query=%E5%8E%A6%E9%97%A8%20%E7%94%9C%E5%93%81" }
    ],
    hotel: "여행 마무리 & 인천·부산 귀국",
    links: [
      { label: "샤먼 가오치 공항", url: "https://www.google.com/maps/search/?api=1&query=24.544040,118.127740" }
    ]
  }
];

const PACKS = [
  { id: "p_1", text: "여권 & 항공권 E-티켓" },
  { id: "p_7", text: "중국 온라인 입국신고서 작성 (출발 전 · 여권·편명·숙소 주소 미리 확인)" },
  { id: "p_2", text: "접이식 우산 (현지 밤 이슬비 예보)" },
  { id: "p_3", text: "얇은 긴팔·바람막이 (14~23°C) + 출귀국 패딩" },
  { id: "p_4", text: "보조배터리 (기내 반입!) & 충전 케이블·어댑터" },
  { id: "p_5", text: "알리페이·카카오페이 연동·위챗페이 & eSIM/로밍" },
  { id: "p_6", text: "상비약·개인 세면도구·편한 운동화" }
];

function getPack(id) {
  return localStorage.getItem("xmn_pack_" + id) === "1";
}
function togglePack(id) {
  localStorage.setItem("xmn_pack_" + id, getPack(id) ? "0" : "1");
  renderPack();
}
function renderPack() {
  const el = document.getElementById("packGrid");
  el.innerHTML = PACKS.map(p => {
    const ok = getPack(p.id);
    return `<div class="pack-item ${ok ? 'checked' : ''}" data-id="${p.id}">
      <span class="chk">${ok ? '✓' : ''}</span>
      <span class="pack-txt">${p.text}</span>
    </div>`;
  }).join("");
  el.querySelectorAll(".pack-item").forEach(li => {
    li.addEventListener("click", () => togglePack(li.dataset.id));
  });
}

function copyNiaField(btn) {
  const txt = (btn.dataset.copy || "").trim();
  const badge = btn.querySelector(".nia-field-i");
  if (!txt || !badge) return;
  const done = () => {
    const prev = badge.textContent;
    badge.textContent = "복사됨 ✓";
    setTimeout(() => { badge.textContent = prev; }, 1600);
  };
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done).catch(fallback);
  } else fallback();
}

function toggleFold(btn) {
  const card = btn.closest(".nia-card");
  if (!card) return;
  const body = card.querySelector(".nia-fold");
  if (!body) return;
  const label = btn.querySelector(".nia-toggle-txt");
  const isOpen = card.classList.contains("open");
  if (isOpen) {
    body.style.maxHeight = body.scrollHeight + "px";
    void body.offsetHeight;
    body.style.maxHeight = "0px";
    card.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    if (label) label.textContent = "펼치기";
  } else {
    card.classList.add("open");
    body.style.maxHeight = body.scrollHeight + "px";
    btn.setAttribute("aria-expanded", "true");
    if (label) label.textContent = "접기";
    setTimeout(() => {
      if (card.classList.contains("open")) body.style.maxHeight = "none";
    }, 400);
  }
}

function updateDday() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(2026, 11, 13);
  const end = new Date(2026, 11, 17);
  const diff = Math.round((start - today) / 86400000);
  const pill = document.getElementById("ddayPill");
  if (diff > 0) pill.textContent = "출발 D-" + diff;
  else if (today <= end) pill.textContent = "DAY " + (Math.round((today - start) / 86400000) + 1) + " 여행 중";
  else pill.textContent = "여행 완료";
}

let activeDay = sessionStorage.getItem("xmn_active_day") || "all";

function renderWeather() {
  const el = document.getElementById("wxStrip");
  el.innerHTML = DAYS.map(d => `
    <div class="wx-day ${String(activeDay) === String(d.day) ? 'active' : ''}" data-day="${d.day}">
      <div class="wx-d">${d.date}</div>
      <div class="wx-city">${d.city}</div>
      <div class="wx-ico">${d.wxIcon}</div>
      <div class="wx-temp">${d.wxText}</div>
      <div class="wx-rain">${d.wxSub.split('·')[0].trim()}</div>
    </div>
  `).join("");
  el.querySelectorAll(".wx-day").forEach(card => {
    card.addEventListener("click", () => {
      activeDay = card.dataset.day;
      sessionStorage.setItem("xmn_active_day", activeDay);
      renderAll();
    });
  });
}

function renderDays() {
  const grid = document.getElementById("dayGrid");
  const list = activeDay === "all" ? DAYS : DAYS.filter(d => String(d.day) === String(activeDay));
  grid.className = "day-grid" + (activeDay === "all" ? " all-view" : "");
  grid.innerHTML = list.map(d => `
    <article class="day-card">
      <div class="day-photo-wrap">
        <img src="${d.img}" alt="${d.title}">
        <span class="day-photo-wx">${d.wxIcon} ${d.wxText}</span>
      </div>
      <div class="day-body">
        <div>
          <div class="day-kicker">DAY 0${d.day} · ${d.date}</div>
          <h3 class="day-title">${d.title}</h3>
          <div class="day-wx-sub">${d.city} · ${d.wxSub}</div>
        </div>

        <div>
          <div class="sub-label">볼거리 &amp; 즐길거리</div>
          <ul class="spot-list">
            ${d.spots.map(s => `<li>${s}</li>`).join("")}
          </ul>
        </div>

        ${d.entry ? `<a class="day-entry" target="_blank" rel="noopener noreferrer" href="${d.entry.url}">🛂 ${d.entry.label} ↗</a>` : ""}

        <div>
          <div class="sub-label">방문지</div>
          <div class="place-links">
            ${d.places.map(p => `<a class="place-link" target="_blank" rel="noopener noreferrer" href="${p.url}">${p.label} ↗</a>`).join("")}
          </div>
        </div>

        <div>
          <div class="sub-label">로컬 미식</div>
          <div class="food-tags">${d.foods.map(f => `<button type="button" class="food-tag" data-food="${f.label}">${f.label}</button>`).join("")}</div>
        </div>

        <div class="hotel-line">
          <span>🏨</span>
          <div><strong>숙소</strong> · ${d.hotel}</div>
        </div>

        <div class="day-links">
          ${d.links.map(l => `<a class="spot-link" target="_blank" rel="noopener noreferrer" href="${l.url}">📍 ${l.label} ↗</a>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function syncTabs() {
  document.querySelectorAll("#dayTabs .tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.day === String(activeDay));
  });
}

document.querySelectorAll("#dayTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeDay = btn.dataset.day;
    sessionStorage.setItem("xmn_active_day", activeDay);
    renderAll();
  });
});

function openPoster(src, alt) {
  const m = document.getElementById("posterModal");
  const img = document.getElementById("modalImg");
  img.src = src;
  img.alt = alt;
  m.classList.add("open");
}
function closePoster() {
  document.getElementById("posterModal").classList.remove("open");
}

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = t === "dark" ? "☀️ 라이트" : "🌙 다크";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#131B22" : "#FAFBFD");
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  const next = cur === "dark" ? "light" : "dark";
  localStorage.setItem("xmn_theme", next);
  applyTheme(next);
}

function renderAll() {
  applyTheme(localStorage.getItem("xmn_theme") || "light");
  updateDday();
  syncTabs();
  renderWeather();
  renderDays();
  renderPack();
}

renderAll();
