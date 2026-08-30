(() => {
  if (!window.Really) return;
  const PRODUCT = () => window.Really.getProduct?.() || window.Really.product || {};
  const CART_WORDS = /add\s*(to)?\s*cart|buy\s*now|add\s*to\s*bag/i;
  let active = false;
  const show = (step) => {
    if (document.getElementById('really-overlay')) return;
    active = true;
    const p=PRODUCT(); const root=document.createElement('div'); root.id='really-overlay';
    Object.assign(root.style,{position:'fixed',inset:'0',zIndex:'2147483647',background:'rgba(0,0,0,.45)',display:'grid',placeItems:'center',fontFamily:'Arial,sans-serif'});
    const box=document.createElement('div'); Object.assign(box.style,{maxWidth:'420px',width:'calc(100% - 32px)',background:'#fff',borderRadius:'18px',padding:'24px',boxShadow:'0 20px 60px rgba(0,0,0,.25)',color:'#111'});
    const title=document.createElement('div'); title.style.cssText='font-size:22px;font-weight:700;margin-bottom:10px';
    const text=document.createElement('div'); text.style.cssText='font-size:15px;line-height:1.5;margin-bottom:18px';
    const next=document.createElement('button'); next.textContent=step===4?'Add to Cart Anyway':'Continue'; Object.assign(next.style,{border:0,borderRadius:'10px',padding:'12px 16px',fontWeight:'700',cursor:'pointer'});
    const close=document.createElement('button'); close.textContent='Not now'; Object.assign(close.style,{border:0;background:'transparent',padding:'12px',cursor:'pointer',marginLeft:'8px'});
    if(step===1){title.textContent='Do you really need this?';text.textContent=`Really is checking whether this purchase is worth making. ${p.product_name?`You are viewing “${p.product_name}”.`:''}`;}
    if(step===2){title.textContent='Could you get a better price?';text.textContent='Really will check whether a relevant sale or better deal may be available before you buy.';}
    if(step===3){title.textContent='Think Again';text.textContent='If you have bought a similar product before, Really can compare your previous price with today’s price.';}
    if(step===4){title.textContent='Find the best deal?';text.textContent='I can search supported retailers for the same product and show the best available offer.';next.textContent='Search best deal';}
    const actions=document.createElement('div'); actions.append(next,close); box.append(title,text,actions); root.append(box); document.documentElement.append(root);
    close.onclick=()=>{root.remove();active=false};
    next.onclick=async()=>{root.remove();active=false;if(step<4)show(step+1);else chrome.runtime.sendMessage({type:'REALLY_SEARCH_DEALS',product:PRODUCT()});};
  };
  document.addEventListener('click',e=>{ if(active)return; const el=e.target?.closest?.('button,a,input[type="submit"]'); if(!el)return; const label=el.innerText||el.value||el.getAttribute('aria-label')||''; if(CART_WORDS.test(label)){e.preventDefault();e.stopImmediatePropagation();show(1);} },true);
  window.addEventListener('really:product-detected',()=>{});
})();
