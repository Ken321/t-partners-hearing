// 会社トップのメインビジュアルは、歯科参謀の挿絵と独立して比較する。
(() => {
  const hero = document.querySelector('.cfv .pic');
  const image = hero.querySelector('img');
  const choices = [
    { key: 'town', name: '街並み', alt: image.alt },
    { key: 'people', name: '対話', alt: '日差しの入る診療室で、歯の模型を前に患者さんと歯科衛生士が笑顔で話す様子を描いた写真風のイメージ' },
    { key: 'paper', name: '切り絵', alt: '子どもからお年寄りまで、地域の人々と歯科医院を一本の道でつないだ切り絵' }
  ];
  const url = new URL(location.href);
  let current = Math.max(0, choices.findIndex(item => item.key === url.searchParams.get('visual')));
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
    art.firstChild.textContent = 'サービス挿絵 ';
    art.before(group);
  }
  function show(index, share) {
    current = index;
    const choice = choices[index];
    const base = '../assets/img/company/' + choice.key;
    if (image.getAttribute('src') !== base + '.webp') {
      image.srcset = base + '-s.webp 1104w, ' + base + '.webp 2172w';
      image.src = base + '.webp';
      image.alt = choice.alt;
    }
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === current));
    hero.setAttribute('aria-label', choice.name + '。' + choice.alt + '。押すと次の案を表示します');
    if (share && location.protocol !== 'file:') {
      const next = new URL(location.href);
      next.searchParams.set('visual', choice.key);
      history.replaceState(history.state, '', next);
    }
  }
  hero.addEventListener('click', () => show((current + 1) % choices.length, true));
  show(current, false);
})();
