/* 確認用の切り替え。公開版では読み込まない */
(function(){
  var d=document,r=d.documentElement,q=new URLSearchParams(location.search),get=function(k){try{return localStorage.getItem(k)}catch(e){}},set=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
  var hs=[].slice.call(d.querySelectorAll('[data-h]')),b=d.createElement('details');b.className='rv';
  if(q.get('mark')==='off'||(q.get('mark')!=='on'&&get('rv')==='off'))r.classList.add('off');
  b.innerHTML='<summary>確認用</summary><div><label><input type="checkbox"> 確認中の印を表示</label>'+(hs.length?'<span class="ab">見出し <button data-v="a">A</button><button data-v="b">B</button><button data-v="c">C</button></span>':'')+'<a href="'+d.body.dataset.root+'index.html">制作物の一覧へ</a></div>';
  d.body.appendChild(b);var ap=d.getElementById('apply');if(ap&&'IntersectionObserver'in window)new IntersectionObserver(function(x){b.classList.toggle('hid',x[0].isIntersecting)}).observe(ap);var c=b.querySelector('input');c.checked=!r.classList.contains('off');
  c.addEventListener('change',function(){r.classList.toggle('off',!c.checked);set('rv',c.checked?'on':'off')});
  function h(v){hs.forEach(function(e){e.hidden=e.dataset.h!==v});[].forEach.call(b.querySelectorAll('[data-v]'),function(x){x.setAttribute('aria-pressed',x.dataset.v===v)})}
  if(hs.length){h(/^[abc]$/.test(q.get('h')||'')?q.get('h'):'a');b.addEventListener('click',function(e){if(e.target.dataset.v)h(e.target.dataset.v)})}
})();
