/* 絵柄の切り替え。模型・線画・アイソメの3種類。絵を押すと、全ページの絵がまとめて次の絵柄に変わる */
(function(){
  var d=document,r=d.documentElement,A=['photo','line','iso'],N={photo:'模型',line:'線画',iso:'アイソメ'},im=[].slice.call(d.querySelectorAll('img[data-art]')),cur='line',run=0,key='sanbo.art.v2';
  im.forEach(function(e){e._p={src:e.getAttribute('src'),set:e.getAttribute('srcset'),alt:e.alt}});
  function u(s,a){return a==='line'?s:s.replace(/assets\/img\/line\//g,a==='photo'?'assets/img/':'assets/img/iso/')}
  // 同じ写真や線画を使う箇所でも、アイソメでは掲載内容に応じて場面を分ける。
  function pick(e,s,a){
    var k=e.dataset.isoKey;
    if(a==='iso'&&k)s=s.split('assets/img/line/'+e.dataset.art).join('assets/img/line/'+k);
    if(a==='iso'&&k==='duo')s=s.replace(' 1500w',' 2000w');
    return u(s,a)
  }
  function load(e,a){var i=new Image();i.sizes=e.sizes;i.srcset=pick(e,e._p.set,a);i.src=pick(e,e._p.src,a);return i.decode?i.decode().catch(function(){}):Promise.resolve()}
  function put(e,a){e.srcset=pick(e,e._p.set,a);e.src=pick(e,e._p.src,a);e.alt=a==='line'?e._p.alt:e.getAttribute('data-alt-'+a)}
  function near(e){var b=e.getBoundingClientRect();return b.bottom>-200&&b.top<innerHeight+200}
  function set(a,save){
    if(A.indexOf(a)<0)return;cur=a;var id=++run,v=im.filter(near),sans=a==='line'||a==='iso';
    // 絵・ロゴ・見出し書体を読み込んでから、同じフレームで表示を更新する。
    var jobs=v.map(function(e){return load(e,a)});
    // 2種類とも読み込んでおき、表示するロゴは書体と同じCSS属性で選ぶ。
    d.querySelectorAll('img[data-wordmark="'+(sans?'line':'classic')+'"]').forEach(function(el){
      if(el.decode)jobs.push(el.decode().catch(function(){}));
    });
    if(d.fonts) {
      var font=sans?'600 1em "SB Sans"':'700 1em "SB Mincho"';
      jobs.push(d.fonts.load(font,'歯科参謀').catch(function(){}));
    }
    d.dispatchEvent(new CustomEvent('sanbo:artselect',{detail:a}));
    Promise.all(jobs).then(function(){
      if(id!==run)return;
      im.forEach(function(e){put(e,a)});
      r.setAttribute('data-art',a);
      [].forEach.call(d.querySelectorAll('[data-art-set]'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-art-set')===a)});
      v.forEach(function(e){load(e,A[(A.indexOf(a)+1)%3])})
    });
    if(save)try{localStorage.setItem(key,a)}catch(e){}
  }
  // リンクやボタンの中にある絵は、そちらの動きを優先する
  d.addEventListener('click',function(ev){var t=ev.target;
    if(t.hasAttribute&&t.hasAttribute('data-art-set'))return set(t.getAttribute('data-art-set'),true);
    if(ev.defaultPrevented||!t.matches||!t.matches('img[data-art]')||t.closest('a,button,summary,label,[role=button],[onclick]'))return;set(A[(A.indexOf(cur)+1)%3],true)});
  // 展開したZIPをファイルとして開くときも、次のページへ選択中の絵柄を渡す。
  if(location.protocol==='file:')d.addEventListener('click',function(ev){
    var link=ev.target.closest('a[href]');
    if(!link||ev.defaultPrevented||!/(^|\/)index\.html(?:[?#]|$)/.test(link.getAttribute('href')))return;
    var url=new URL(link.href);
    if(url.protocol==='file:'){url.searchParams.set('art',cur);link.href=url.href}
  });
  var q=new URLSearchParams(location.search).get('art'),s=null;try{s=localStorage.getItem(key)}catch(e){}
  if(A.indexOf(q)>=0)set(q,true);else if(A.indexOf(s)>=0)set(s,false);
  // 確認用の欄からも選べる（キーボードでも操作できる）
  var p=d.querySelector('.rv>div');if(p&&im.length){var g=d.createElement('span');g.className='ab art';g.innerHTML='絵柄 '+A.map(function(a){return '<button type="button" data-art-set="'+a+'" aria-pressed="'+(a===cur)+'">'+N[a]+'</button>'}).join('');p.insertBefore(g,p.lastElementChild)}
})();
