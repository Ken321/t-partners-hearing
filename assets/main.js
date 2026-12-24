(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var hd=$('.hd'),st=$('.stick'),ap=$('#apply');
  function sc(){var y=window.scrollY;if(hd)hd.classList.toggle('on',y>8);if(st){var r=ap&&ap.getBoundingClientRect();st.classList.toggle('on',y>420&&!(r&&r.top<innerHeight*.8&&r.bottom>0))}}
  addEventListener('scroll',sc,{passive:true});sc();
  var mb=$('.menu-b'),nv=$('.hd nav');
  if(mb){mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});nv.addEventListener('click',function(e){if(e.target.closest('a')){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){nv.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.focus()}})}
  // 経由元（utm）を申し込みと一緒に送る
  var q=new URLSearchParams(location.search),K=['utm_source','utm_campaign','utm_content'],s={};
  try{s=JSON.parse(sessionStorage.getItem('utm')||'{}')}catch(e){}
  if(K.some(function(k){return q.get(k)})){s={};K.forEach(function(k){s[k]=q.get(k)||''});try{sessionStorage.setItem('utm',JSON.stringify(s))}catch(e){}}
  if(mb){hd.addEventListener('focusout',function(e){if(e.relatedTarget&&!hd.contains(e.relatedTarget)){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
    d.addEventListener('click',function(e){if(!hd.contains(e.target)){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)}})}
  var f=$('[data-form]');if(!f)return;
  K.forEach(function(k){f.elements[k].value=s[k]||''});
  function hf(s){return s.replace(/[！-～]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)})}
  function msg(e){var v=e.validity,l={clinic:'医院名',name:'お名前',email:'メールアドレス',tel:'電話番号'}[e.name];
    if(e.name==='agree')return v.valueMissing?'お申し込みには、同意のチェックが必要です。':'';
    if(e.type==='radio')return v.valueMissing?'オンラインか対面のどちらかを選んでください。':'';
    if(e.tagName==='SELECT')return v.valueMissing?(e.name==='role'?'役職':'都道府県')+'を選んでください。':'';
    if(v.valueMissing||(e.required&&!e.value.trim()))return l+'を入力してください。';
    if(e.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value=hf(e.value).trim()))return 'メールアドレスは、name@example.com の形で入力してください。';
    if(e.type==='tel'){var n=hf(e.value).replace(/^\s*\+81[\s-]*0?/,'0').replace(/[^\d]/g,'');if(n.length<10||n.length>11)return '電話番号は、10桁か11桁で入力してください。'}
    return v.badInput||v.rangeUnderflow?'0以上の数字で入力してください。':''}
  function show(e){var m=msg(e),p=d.getElementById(e.name+'-e');if(p){p.textContent=m;p.hidden=!m}if(m)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');return !m}
  var tried=false,els=$$('input,select,textarea',f).filter(function(e){return e.type!=='hidden'&&e.name!=='website'});
  // 直した時点でエラーを消す（欄を離れた瞬間に画面がずれて、次のクリックが外れるのを防ぐ）
  els.forEach(function(e){e.addEventListener('input',function(){if(e.getAttribute('aria-invalid')&&!msg(e))show(e)});e.addEventListener(e.type==='radio'||e.type==='checkbox'||e.tagName==='SELECT'?'change':'blur',function(){if(tried||e.value)show(e)})});
  f.addEventListener('submit',function(ev){ev.preventDefault();tried=true;var bad=els.filter(function(e){return !show(e)});if(bad.length){bad[0].focus();return}
    if(f.elements.website.value)return;
    // 本番ではここで送信する。送信先（T16）が決まるまでつながない
    (window.dataLayer=window.dataLayer||[]).push({event:'form_complete',form:f.id||d.body.className,utm_source:f.elements.utm_source.value,utm_campaign:f.elements.utm_campaign.value,utm_content:f.elements.utm_content.value});
    var n=$('[data-done]');f.hidden=true;n.hidden=false;n.focus({preventScroll:true});n.scrollIntoView({block:'center'})});
})();
