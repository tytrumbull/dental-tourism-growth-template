/**
 * Inline script (runs immediately after each GHL iframe, before anything else)
 * that gives the iframe its src with attribution parameters attached.
 * Reads the current URL first, then the last stored touch written by site.ts.
 * Runs synchronously so the form never waits on other scripts.
 */
export const ghlSrcScript = (iframeId: string) => `(function(){try{
var f=document.getElementById(${JSON.stringify(iframeId)});if(!f)return;
var u=new URL(f.getAttribute('data-ghl-src'));
var K=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid','msclkid'];
var q=new URLSearchParams(location.search),last={};
try{last=(JSON.parse(localStorage.getItem('site_attribution_v1')||'{}').last)||{}}catch(e){}
K.forEach(function(k){var v=q.get(k)||last[k];if(v)u.searchParams.set(k,String(v).slice(0,200));});
var ref=document.referrer&&document.referrer.indexOf(location.origin)!==0?document.referrer.split('?')[0]:(last.referrer||'');
if(ref)u.searchParams.set('referrer',ref.slice(0,300));
u.searchParams.set('landing_page',last.landing_page||location.pathname);
u.searchParams.set('page_url',location.origin+location.pathname);
f.src=u.toString();
}catch(e){var g=document.getElementById(${JSON.stringify(iframeId)});if(g&&!g.src)g.src=g.getAttribute('data-ghl-src');}})();`;
