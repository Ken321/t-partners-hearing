// 会社トップと、各サービスのビジュアルは独立して比較する。
(() => {
  const section = document.querySelector('.cfv');
  const hero = section.querySelector('.pic');
  const image = hero.querySelector('img');
  const choices = [
    {key:'identity', name:'シンボル', alt:image.alt},
    {key:'structure', name:'成長', width:1774, alt:'藍色のガラスの層を一本の銅色の帯が水平につなぎ、右肩上がりに連なる立体のグラフィック'},
    {key:'meeting', name:'経営会議', width:1586, alt:'歯科医院の院長と経営支援の担当者が、診療室のそばで資料を囲む様子を描いたイメージ写真'}
  ];
  // 以前の共有URLを開いた場合だけ、その時の案を表示する。
  const archive = {
    town:'住宅街の歯科医院でスタッフが親子を迎える風景',
    people:'歯科衛生士と患者さんが診療室で話すイメージ写真',
    paper:'地域の人々と歯科医院を道でつないだ切り絵'
  };
  const query = new URLSearchParams(location.search).get('visual');
  const group = document.createElement('span');
  group.className = 'ab art';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', '会社トップのメインビジュアル');
  group.append('会社トップ ');
  const buttons = choices.map(({name}, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => show(index, true));
    group.appendChild(button);
    return button;
  });
  const art = document.querySelector('.rv .art');
  if (art) {
    art.firstChild.textContent = 'サービス ';
    art.before(group);
  }
  let current;
  function show(index, share) {
    current = index;
    const choice = choices[index] || {key:query, name:'旧案', alt:archive[query], width:2172};
    const base = '../assets/img/company/' + choice.key;
    section.dataset.visual = index < 0 ? 'archive' : choice.key;
    if (choice.width) {
      const legacy = index < 0;
      image.sizes = choice.key === 'meeting' ? '(max-width:900px) 100vw, 54vw' : '100vw';
      image.srcset = base + '-s.webp ' + (legacy ? 1104 : 768) + 'w, ' + base + '.webp ' + choice.width + 'w';
      image.src = base + '.webp';
    } else {
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
      image.src = base + '.svg';
    }
    image.alt = choice.alt;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === current));
    hero.setAttribute('aria-label', choice.name + '。' + choice.alt + '。押すと次の案を表示します');
    if (share && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('visual', choice.key);
      history.replaceState(history.state, '', url);
    }
  }
  hero.addEventListener('click', () => show((current + 1) % choices.length, true));
  const initial = choices.findIndex(item => item.key === query);
  show(Object.prototype.hasOwnProperty.call(archive,query) ? -1 : Math.max(0,initial), false);
})();
