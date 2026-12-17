// 플러스저널 측정. GA4 측정 ID(G-...)를 넣으면 방문·클릭 측정이 켜진다.
// ID가 비어 있으면 아무것도 전송하지 않는다. 개인정보는 수집하지 않는다.
var GA_MEASUREMENT_ID = "G-9CE5P9TY5P";
(function(){
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  if (GA_MEASUREMENT_ID) {
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {anonymize_ip:true});
  }
  function clean(url){ try{ var u=new URL(url, location.href); return u.origin+u.pathname; }catch(e){ return ''; } }
  document.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('a');
    if(!a) return;
    var name=null;
    if(a.classList.contains('row-btn')) name='coupang_click';
    else if(a.closest('.link-note')) name='curation_click';
    else if(a.classList.contains('sticky-cta')) name='sticky_cta_click';
    if(!name) return;
    gtag('event', name, {page_path: location.pathname, link_url: clean(a.href), link_text:(a.textContent||'').trim().slice(0,80)});
  }, true);
})();
