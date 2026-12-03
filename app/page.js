'use client';

import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Fish, Search, X, Waves, Flame, Droplets, Snowflake } from 'lucide-react';

const fish = [
  { id: 'mackerel', name: '고등어', english: 'CHUB MACKEREL', group: '등푸른생선', flavor: '기름기가 풍부하고 감칠맛이 진해요.', dish: '소금구이 · 무조림', tip: '물기를 닦고 껍질 쪽부터 구우면 바삭한 식감을 살릴 수 있어요. 무와 함께 조리면 진한 맛이 국물에 배어요.' },
  { id: 'salmon', name: '연어', english: 'ATLANTIC SALMON', group: '붉은살생선', flavor: '부드러운 살결과 고소한 맛이 특징이에요.', dish: '팬구이 · 오븐구이', tip: '레몬과 딜을 곁들이면 연어의 고소한 맛이 더 산뜻해져요. 팬구이에는 껍질이 붙은 필레가 잘 어울려요.' },
  { id: 'flounder', name: '광어', english: 'OLIVE FLOUNDER', group: '흰살생선', flavor: '맛이 담백하고 살이 탄탄해요.', dish: '버터구이 · 찜', tip: '얇은 필레는 밀가루를 가볍게 묻혀 버터에 구워 보세요. 찜에는 대파나 생강을 곁들여도 좋아요.' },
  { id: 'bream', name: '참돔', english: 'RED SEA BREAM', group: '흰살생선', flavor: '은은한 단맛과 단단한 살결이 매력적이에요.', dish: '소금구이 · 솥밥', tip: '껍질에 칼집을 내어 구우면 살이 오그라드는 것을 줄일 수 있어요. 구운 살을 발라 밥에 섞으면 간단한 솥밥이 돼요.' },
];

const categories = ['전체', '등푸른생선', '흰살생선', '붉은살생선'];
const tips = [
  { Icon: Droplets, title: '물기 닦기', body: '굽기 전에 표면의 물기를 키친타월로 닦아 주세요. 기름이 덜 튀고 껍질이 바삭하게 구워져요.' },
  { Icon: Flame, title: '껍질부터 굽기', body: '팬을 달군 뒤 껍질을 아래로 놓고 구워 보세요. 껍질이 단단해지면 뒤집기 쉬워요.' },
  { Icon: Snowflake, title: '냉장고에서 해동하기', body: '냉동 생선은 조리 전날 냉장고로 옮겨 천천히 해동하세요. 받침을 두면 해동 중 나온 물이 새는 것을 막을 수 있어요.' },
];

export default function Home() {
  const [category, setCategory] = useState('전체');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const search = useRef(null);
  const visible = fish.filter((item) =>
    (category === '전체' || item.group === category) &&
    [item.name, item.english, item.group, item.dish].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()))
  );

  function openFish(item) {
    setSelected(item);
    dialog.current.showModal();
  }

  return (
    <>
      <header className="header" id="top">
        <div className="shell bar">
          <a className="brand" href="#top"><span className="mark"><Fish size={21} /></span>물결수산</a>
          <nav aria-label="주 메뉴"><a href="#catalog">생선 도감</a><a href="#guide">손질 가이드</a></nav>
          <a className="search-jump" href="#catalog" aria-label="생선 검색" onClick={() => search.current.focus({ preventScroll: true })}><Search size={20} /></a>
        </div>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-content">
            <div className="eyebrow"><Waves size={18} /> MULGYEOL FIELD GUIDE</div>
            <h1 id="hero-title">바다에서<br /><em>식탁까지.</em></h1>
            <p>고등어부터 참돔까지, 우리 식탁에 오르는 생선의<br className="desktop" /> 맛과 어울리는 조리법을 만나보세요.</p>
            <a className="cta" href="#catalog">생선 도감 보기 <ArrowDown size={17} /></a>
          </div>
        </section>
        <section id="catalog" className="shell catalog">
          <div className="section-head">
            <div><div className="eyebrow">FISH INDEX</div><h2>생선 도감</h2><p>어종별 특징과 맛있게 먹는 방법을 살펴보세요.</p></div>
            <label className="search"><Search size={19} /><input ref={search} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="생선 이름, 조리법 검색" aria-label="생선 이름 또는 조리법 검색" /></label>
          </div>
          <div className="filter-row">
            <div className="filters" aria-label="어종 필터">{categories.map((option) => <button key={option} type="button" aria-pressed={option === category} onClick={() => setCategory(option)}>{option}</button>)}</div>
            <span className="count" aria-live="polite">{visible.length}개 어종</span>
          </div>
          {visible.length ? <div className="grid">{visible.map((item) => (
            <button className="card" type="button" key={item.id} onClick={() => openFish(item)} aria-label={item.name + ' 상세 정보'}>
              <div className={'fish-photo ' + item.id}><span>{item.group}</span></div>
              <div className="card-body"><div className="latin">{item.english}</div><div className="card-title"><h3>{item.name}</h3><span><ArrowUpRight size={18} /></span></div><p>{item.flavor}</p></div>
            </button>
          ))}</div> : <div className="empty"><Fish size={26} /><p>검색 조건에 맞는 생선이 없어요.</p><button type="button" onClick={() => { setQuery(''); setCategory('전체'); }}>검색 초기화</button></div>}
        </section>
        <section id="guide" className="guide">
          <div className="shell"><div className="eyebrow">KITCHEN NOTES</div><h2>손질 가이드</h2><div className="guide-grid">{tips.map(({ Icon, title, body }) => <article key={title}><Icon size={23} /><h3>{title}</h3><p>{body}</p></article>)}</div></div>
        </section>
      </main>
      <footer><div className="shell foot"><a className="brand" href="#top"><span className="mark"><Fish size={21} /></span>물결수산</a><span>바다에서 식탁까지</span></div></footer>
      <dialog ref={dialog} aria-labelledby="fish-detail-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        {selected && <article className="detail">
          <div className={'fish-photo ' + selected.id}><span>{selected.group}</span></div>
          <button className="close" type="button" aria-label="상세 정보 닫기" onClick={() => dialog.current.close()}><X size={22} /></button>
          <div className="detail-body"><div className="latin">{selected.english}</div><h2 id="fish-detail-title">{selected.name}</h2><p>{selected.flavor}</p><h3>어울리는 요리</h3><p>{selected.dish}</p><h3>조리 팁</h3><p>{selected.tip}</p></div>
        </article>}
      </dialog>
    </>
  );
}
