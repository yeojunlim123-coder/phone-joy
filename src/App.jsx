import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, ChevronDown, Flame, Heart, Shuffle, X } from 'lucide-react';

const FOODS = [
  { id:'kimchi', name:'김치찌개', category:'국물요리', emoji:'🍲', calories:460, price:9500, spicy:4, protein:22, sodium:1980, cooking:'끓이기', mood:'얼큰한 점심 · 해장', desc:'잘 익은 묵은지와 돼지고기를 푹 끓여낸 한국의 대표 국물 요리.' },
  { id:'doenjang', name:'된장찌개', category:'국물요리', emoji:'🥘', calories:320, price:9000, spicy:2, protein:18, sodium:1650, cooking:'끓이기', mood:'담백한 일상 식사', desc:'구수한 된장에 두부와 애호박, 버섯을 넣은 깊은 감칠맛의 찌개.' },
  { id:'bibimbap', name:'비빔밥', category:'밥·덮밥', emoji:'🍚', calories:580, price:10500, spicy:3, protein:19, sodium:1120, cooking:'비비기 · 무침', mood:'균형 잡힌 한 끼', desc:'다채로운 나물과 달걀, 고추장을 따뜻한 밥에 비벼 먹는 메뉴.' },
  { id:'jeyuk', name:'제육볶음', category:'구이·볶음', emoji:'🌶️', calories:640, price:11000, spicy:4, protein:32, sodium:1540, cooking:'볶기', mood:'든든한 에너지 충전', desc:'매콤달콤한 양념에 재운 돼지고기를 센 불에 볶아낸 밥도둑.' },
  { id:'bulgogi', name:'불고기', category:'구이·볶음', emoji:'🥩', calories:520, price:15000, spicy:1, protein:34, sodium:1180, cooking:'볶기 · 구이', mood:'함께하는 편안한 식사', desc:'달콤한 간장 양념과 배, 마늘을 더해 부드럽게 익힌 소고기.' },
  { id:'pork', name:'삼겹살', category:'구이·볶음', emoji:'🥓', calories:780, price:17000, spicy:1, protein:36, sodium:480, cooking:'직화 구이', mood:'저녁 모임 · 회식', desc:'노릇하게 구운 삼겹살을 쌈 채소와 마늘, 쌈장에 곁들이는 구이.' },
  { id:'sundubu', name:'순두부찌개', category:'국물요리', emoji:'🥣', calories:380, price:9500, spicy:4, protein:21, sodium:1720, cooking:'끓이기', mood:'칼칼하고 부드럽게', desc:'몽글몽글한 순두부와 해물, 달걀을 넣어 끓인 부드러운 찌개.' },
  { id:'naengmyeon', name:'물냉면', category:'면요리', emoji:'🥣', calories:440, price:11000, spicy:1, protein:14, sodium:1490, cooking:'삶기 · 냉육수', mood:'더운 날 · 입맛 없을 때', desc:'시원한 육수에 쫄깃한 면을 말아 먹는 산뜻한 별미.' },
  { id:'ramyeon', name:'라면', category:'면요리', emoji:'🍜', calories:500, price:4500, spicy:3, protein:10, sodium:1790, cooking:'끓이기', mood:'간편한 한 끼 · 출출할 때', desc:'꼬들꼬들한 면과 얼큰한 국물이 어우러진 친숙하고 간편한 메뉴.' },
  { id:'tteokbokki', name:'떡볶이', category:'분식', emoji:'🍢', calories:520, price:5000, spicy:3, protein:12, sodium:1250, cooking:'끓이기', mood:'매콤달콤한 분식이 당길 때', desc:'쫄깃한 떡을 고추장 양념에 볶거나 끓여 어묵 등과 함께 먹는 대표적인 한국 분식.' },
  { id:'malatang', name:'마라탕', category:'국물요리', emoji:'🍲', calories:680, price:13000, spicy:5, protein:28, sodium:2100, cooking:'끓이기', mood:'얼얼하고 진한 맛이 당길 때', desc:'얼얼한 마라 향신료와 다양한 재료를 취향에 맞게 넣어 끓인 중국식 매운 탕 요리.' },
  { id:'gukbap', name:'국밥', category:'국물요리', emoji:'🍚', calories:520, price:10000, spicy:1, protein:25, sodium:1450, cooking:'삶기 · 끓이기', mood:'든든한 아침 · 따뜻한 한 끼', desc:'뜨끈한 국물에 밥을 말아 든든하게 즐기는 대표적인 한식.' },
  { id:'sundae-gukbap', name:'순대국밥', category:'국물요리', emoji:'🥣', calories:600, price:11000, spicy:2, protein:27, sodium:1600, cooking:'삶기 · 끓이기', mood:'든든한 식사 · 해장', desc:'진한 돼지뼈 육수에 순대와 고기를 넣어 끓인 든든한 국밥.' },
  { id:'gopdoritang', name:'곱도리탕', category:'찜·탕요리', emoji:'🍲', calories:780, price:15000, spicy:4, protein:35, sodium:1900, cooking:'끓이기 · 졸이기', mood:'매콤한 저녁 · 여럿이 함께', desc:'매콤한 닭볶음탕에 고소한 대창을 더해 진하게 끓인 메뉴.' },
  { id:'jjimdak', name:'찜닭', category:'찜·탕요리', emoji:'🥘', calories:650, price:13000, spicy:2, protein:38, sodium:1700, cooking:'찜 · 졸이기', mood:'여럿이 함께하는 식사', desc:'간장 양념에 닭고기와 당면, 채소를 넣어 푹 조린 요리.' },
  { id:'fried-chicken', name:'후라이드치킨', category:'치킨', emoji:'🍗', calories:800, price:19000, spicy:0, protein:45, sodium:1400, cooking:'튀기기', mood:'바삭한 치킨이 당길 때', desc:'바삭한 튀김옷과 촉촉한 닭고기의 담백한 맛을 즐기는 대표 치킨.' },
  { id:'yangnyeom-chicken', name:'양념치킨', category:'치킨', emoji:'🍗', calories:900, price:21000, spicy:2, protein:42, sodium:1800, cooking:'튀기기 · 양념 버무리기', mood:'달콤매콤한 야식 · 함께하는 식사', desc:'바삭하게 튀긴 닭에 달콤하고 매콤한 양념을 골고루 버무린 치킨.' },
];

const money = n => n.toLocaleString('ko-KR') + '원';
const categories = ['전체', '국물요리', '밥·덮밥', '구이·볶음', '면요리', '찜·탕요리', '치킨'];

function FoodIcon({ food, className = '' }) {
  if (food.id === 'naengmyeon') return <img className={className + ' naengmyeon-icon'} src="/assets/noodle-bowl.svg" alt="물냉면" />;
  if (food.id !== 'yangnyeom-chicken') return <span className={className}>{food.emoji}</span>;
  return <svg className={className + ' yangnyeom-drumstick'} viewBox="0 0 48 48" role="img" aria-label="빨간 양념치킨 닭다리">
    <path d="M30.8 7.2c-5.5-2.1-12.1 1.1-16.7 7.4-4.1 5.6-5.2 12.2-2.1 16.1 3.7 4.7 11.7 3.5 18.2-2.2 6.4-5.7 9.1-14.1 4.9-18.6-1.1-1.2-2.5-2.1-4.3-2.7Z" fill="#c94b3b" stroke="#a63b31" strokeWidth="1.8"/>
    <path d="M14.4 28.7 8.8 34.3" stroke="#c94b3b" strokeWidth="5" strokeLinecap="round"/>
    <path d="M8.8 34.3 5.4 37.7M8.8 34.3l3.7 3.7" stroke="#f4e8d5" strokeWidth="4.2" strokeLinecap="round"/>
    <path d="M20 12.5c-2.8 2.2-4.7 5.1-5.4 8" fill="none" stroke="#e98b7d" strokeWidth="2.3" strokeLinecap="round"/>
  </svg>;
}

function Metric({ label, a, b, unit, lowerBetter = false, max }) {
  const aWins = lowerBetter ? a < b : a > b;
  const bWins = lowerBetter ? b < a : b > a;
  const widthA = Math.max(4, (a / max) * 100);
  const widthB = Math.max(4, (b / max) * 100);
  return <div className="metric-row">
    <div className="metric-label">{label}</div>
    {[{value:a,win:aWins,width:widthA},{value:b,win:bWins,width:widthB}].map((item,i) =>
      <div className="metric-value" key={i}>
        <div className="metric-number">{item.value.toLocaleString('ko-KR')}{unit}{item.win && <Check size={14} className="win-check" />}</div>
        <div className="bar"><span className={item.win ? 'bar-fill winner' : 'bar-fill'} style={{width:item.width+'%'}} /></div>
      </div>
    )}
  </div>;
}

export default function App() {
  const [aId,setAId] = useState('kimchi');
  const [bId,setBId] = useState('doenjang');
  const [category,setCategory] = useState('전체');
  const [modal,setModal] = useState(false);
  const [dailyPick,setDailyPick] = useState(null);
  const [slot,setSlot] = useState('A');
  const a = FOODS.find(f=>f.id===aId) || FOODS[0];
  const b = FOODS.find(f=>f.id===bId) || FOODS[1];
  const filtered = useMemo(()=>category==='전체'?FOODS:FOODS.filter(f=>f.category===category),[category]);

  const pickOneFood = () => {
    const pool = dailyPick ? FOODS.filter(f=>f.id!==dailyPick.id) : FOODS;
    setDailyPick(pool[Math.floor(Math.random()*pool.length)]);
  };

  const pickRandom = () => {
    const shuffled = [...FOODS].sort(()=>Math.random()-.5);
    setAId(shuffled[0].id); setBId(shuffled[1].id);
  };
  const chooseFood = id => {
    if(slot==='A') { setAId(id); setSlot('B'); }
    else { setBId(id); setSlot('A'); }
    document.getElementById('compare')?.scrollIntoView({behavior:'smooth'});
  };
  const verdict = a.id===b.id
    ? '같은 메뉴가 선택되어 있어요. 다른 메뉴를 골라 새로운 조합을 비교해 보세요.'
    : '가볍게 즐기고 싶다면 ' + (a.calories<b.calories?a.name:b.name) + ', 단백질을 더 챙기고 싶다면 ' + (a.protein>b.protein?a.name:b.name) + '을 추천해요.';

  return <div>
    <header className="topbar">
      <div className="nav-wrap">
        <a className="brand" href="#top"><span className="brand-mark" />HANSHIK</a>
        <nav className="nav-links"><a href="#compare">비교하기</a><a href="#explore">인기 한식</a><a href="#guide">한 끼 가이드</a></nav>
        <button className="button button-dark nav-cta" onClick={()=>setModal(true)}>비교함 보기 <span className="count">2</span></button>
      </div>
    </header>

    <div className="ticker"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><span key={i}>김치찌개 VS 된장찌개　·　비빔밥　·　삼겹살　·　불고기　·　제육볶음　·　순두부찌개　·　물냉면　·　</span>)}</div></div>

    <main id="top" className="page">
      <section className="hero">
        <p className="eyebrow">KOREAN FOOD COMPARISON</p>
        <h1>오늘 뭐 먹지?<br/>딱 맞게 비교하세요.</h1>
        <p className="hero-copy">맛, 칼로리, 가격대, 매운맛까지 한눈에 비교하는 한식 가이드. 지금 내 컨디션에 가장 잘 맞는 한 끼를 찾아보세요.</p>
        <div className="hero-actions"><a className="button button-dark" href="#compare">지금 바로 비교하기</a><button className="button button-light" onClick={pickRandom}>랜덤 추천 받기 <Shuffle size={15}/></button></div>
      </section>

      <section id="compare" className="compare-section color-panel">
        <div className="section-heading compare-heading">
          <div><p className="eyebrow">01 / HEAD TO HEAD</p><h2>두 메뉴, 직접 비교하기</h2></div>
          <div className="heading-actions"><button className="icon-button" aria-label="메뉴 위치 바꾸기" onClick={()=>{setAId(bId);setBId(aId);}}><ArrowLeftRight size={18}/></button><button className="button button-light small" onClick={pickRandom}>랜덤 매치 <Shuffle size={14}/></button></div>
        </div>

        <div className="select-grid">
          {[{food:a,id:aId,set:setAId,letter:'A'},{food:b,id:bId,set:setBId,letter:'B'}].map(s=><div className="select-card" key={s.letter}>
            <div className="select-top"><span className={'slot-tag '+(s.letter==='A'?'dark-tag':'light-tag')}>SLOT {s.letter}</span><span className="eyebrow">{s.food.category}</span></div>
            <label className="select-label" htmlFor={'food-'+s.letter}>비교할 메뉴</label>
            <div className="select-control"><select id={'food-'+s.letter} value={s.id} onChange={e=>s.set(e.target.value)}>{FOODS.map(f=><option key={f.id} value={f.id}>{f.emoji} {f.name}</option>)}</select><ChevronDown size={18}/></div>
            <p className="select-desc">{s.food.desc}</p>
          </div>)}
        </div>

        <div className="comparison-card">
          <div className="table-head"><span>비교 항목</span><strong><FoodIcon food={a} /> {a.name}</strong><strong><FoodIcon food={b} /> {b.name}</strong></div>
          <Metric label="칼로리" a={a.calories} b={b.calories} unit=" kcal" lowerBetter max={850}/>
          <Metric label="평균 가격" a={a.price} b={b.price} unit="원" lowerBetter max={18000}/>
          <div className="metric-row"><div className="metric-label">매운맛</div>{[a,b].map(f=><div className="metric-value spicy-value" key={f.id}><b>{f.spicy} / 5</b><span className="spice-dots">{[1,2,3,4,5].map(n=><i key={n} className={n<=f.spicy?'on':''}/>)}</span></div>)}</div>
          <Metric label="단백질" a={a.protein} b={b.protein} unit=" g" max={40}/>
          <Metric label="나트륨" a={a.sodium} b={b.sodium} unit=" mg" lowerBetter max={2200}/>
          <div className="text-row"><span>조리 방식</span><span>{a.cooking}</span><span>{b.cooking}</span></div>
          <div className="text-row"><span>추천 상황</span><span>{a.mood}</span><span>{b.mood}</span></div>
          <div className="verdict"><span className="verdict-icon"><Check size={15}/></span><div><p className="eyebrow">EDITOR'S PICK</p><p>{verdict}</p></div></div>
          <p className="data-note">비교 수치는 예시 기준이며 조리법과 식당, 1인분 양에 따라 달라질 수 있습니다.</p>
        </div>
      </section>

      <section id="explore" className="explore-section">
        <div className="section-heading"><div><p className="eyebrow">02 / EXPLORE & PICK</p><h2>인기 한식 둘러보기</h2></div><p className="section-note">카드를 누르면 비교 슬롯에 차례로 담겨요.</p></div>
        <div className="tabs">{categories.map(c=><button key={c} className={'tab '+(category===c?'active':'')} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="food-grid">{filtered.map(f=><button className={'food-card '+((aId===f.id||bId===f.id)?'selected':'')} key={f.id} onClick={()=>chooseFood(f.id)}>
          <div className="food-card-top"><FoodIcon food={f} className="food-emoji" /><span className="food-category">{aId===f.id?'SLOT A':bId===f.id?'SLOT B':f.category}</span></div>
          <h3>{f.name}</h3><p>{f.desc}</p><div className="food-card-bottom"><span>{f.calories} kcal</span><span>{money(f.price)}</span></div>
        </button>)}</div>
      </section>

      <section id="guide" className="guide-panel">
        <p className="eyebrow">03 / A LITTLE BALANCE</p><h2>맛있게 먹고,<br/>가볍게 균형 잡기.</h2>
        <p className="guide-intro">한 끼의 만족감은 그대로, 식사 습관은 조금 더 균형 있게. 기억해 두면 좋은 세 가지 팁을 소개해요.</p>
        <div className="tips-grid">
          <article><span>TIP 01</span><h3>국물은 적당히</h3><p>찌개를 먹을 때는 국물보다 건더기와 채소를 충분히 즐겨보세요. 국물 섭취를 줄이면 나트륨 섭취량 조절에 도움이 됩니다.</p></article>
          <article><span>TIP 02</span><h3>채소 곁들이기</h3><p>고기 메뉴에는 상추와 깻잎, 다양한 채소를 곁들여 식감과 영양의 균형을 더해보세요.</p></article>
          <article><span>TIP 03</span><h3>내 양에 맞게</h3><p>밥과 반찬의 양은 그날의 활동량과 포만감에 맞춰 조절하고, 천천히 식사하는 습관을 들여보세요.</p></article>
        </div>
      </section>

      <section className="closing-banner"><div><p className="eyebrow">YOUR NEXT MEAL</p><h2>고민은 짧게,<br className="mobile-break"/> 한 끼는 맛있게.</h2></div><button className="button button-dark" onClick={()=>{pickRandom();document.getElementById('compare')?.scrollIntoView({behavior:'smooth'});}}>오늘의 메뉴 뽑기 <Shuffle size={15}/></button></section>
    </main>

      <section className="daily-pick-section" aria-labelledby="daily-pick-title">
        <div className="daily-pick-copy">
          <p className="eyebrow">04 / TODAY'S RECOMMENDATION</p>
          <h2 id="daily-pick-title">오늘의 추천 메뉴<br/>한 개 뽑기</h2>
          <p>메뉴 고민은 여기까지. 버튼을 눌러 오늘의 맛있는 한 끼를 추천받아 보세요.</p>
          <button className="button button-dark" onClick={pickOneFood}><Shuffle size={15}/> {dailyPick ? '다른 메뉴 뽑기' : '오늘의 메뉴 뽑기'}</button>
        </div>
        <div className="daily-pick-result" aria-live="polite">
          {dailyPick ? <>
            <FoodIcon food={dailyPick} className="daily-pick-emoji" />
            <p className="eyebrow">TODAY'S PICK</p>
            <h3>{dailyPick.name}</h3>
            <p>{dailyPick.desc}</p>
            <div className="daily-pick-meta"><span>{dailyPick.calories} kcal</span><span>{money(dailyPick.price)}</span></div>
            <button className="daily-pick-compare" onClick={()=>{setAId(dailyPick.id);document.getElementById('compare')?.scrollIntoView({behavior:'smooth'});}}>비교 메뉴 A에 담기 <ArrowLeftRight size={14}/></button>
          </> : <div className="daily-pick-empty"><span>🍽️</span><p>오늘은 어떤 메뉴가<br/>당신을 기다릴까요?</p></div>}
        </div>
      </section>

    <footer className="footer"><div className="footer-inner"><div><div className="footer-brand">HANSHIK</div><p>오늘의 한 끼를 더 즐겁게 선택하는<br/>한식 비교 가이드.</p></div><div className="footer-links"><a href="#compare">비교하기</a><a href="#explore">인기 한식</a><a href="#guide">한 끼 가이드</a></div><span className="copyright">© 2026 HANSHIK · MADE FOR EVERYDAY MEALS</span></div></footer>

    {modal && <div className="modal-backdrop" role="presentation" onClick={e=>e.target===e.currentTarget&&setModal(false)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-top"><span className="eyebrow">COMPARISON BASKET</span><button className="icon-button" onClick={()=>setModal(false)} aria-label="닫기"><X size={18}/></button></div><h2 id="modal-title">현재 비교 중인 메뉴</h2><div className="basket-item"><span><FoodIcon food={a} /> {a.name}</span><span>SLOT A</span></div><div className="basket-item"><span><FoodIcon food={b} /> {b.name}</span><span>SLOT B</span></div><button className="button button-dark modal-confirm" onClick={()=>setModal(false)}>확인</button></div></div>}
  </div>;
}