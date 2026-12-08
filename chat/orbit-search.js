export function renderOrbitSearch(main, options = {}) {
  const initialUrl = options.initialUrl || '';
  const sb = options.sb;
  const targetOrigin = 'https://orbitsearch.onrender.com';
  const existing = main.querySelector('[data-orbit-search] iframe');
  if (existing) {
    if (initialUrl) existing.contentWindow?.postMessage({type:'orbit-search-navigate',url:initialUrl},targetOrigin);
    return;
  }
  main.innerHTML='<section data-orbit-search style="display:flex;flex-direction:column;flex:1;min-height:0;height:100%;width:100%"></section>';
  const container=main.querySelector('[data-orbit-search]');
  const frame=document.createElement('iframe');
  frame.title='Orbit Search';frame.src=targetOrigin+'/';frame.referrerPolicy='no-referrer';
  frame.style.cssText='display:block;border:0;width:100%;flex:1;min-height:0;background:#080d32';
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox');
  frame.setAttribute('allow','autoplay; fullscreen');frame.allowFullscreen=true;
  let ready=false,sent=false,disposed=false;
  const sendSession=async()=>{
    if(!ready||sent||disposed||!sb)return;
    const result=await sb.auth.getSession();
    const accessToken=result?.data?.session?.access_token;
    if(!result?.error&&accessToken){
      sent=true;
      frame.contentWindow?.postMessage({type:'orbit-search-account',accessToken,initialUrl},targetOrigin);
    }
  };
  const onMessage=event=>{
    if(event.origin!==targetOrigin||event.source!==frame.contentWindow)return;
    if(event.data?.type==='orbit-search-ready'){ready=true;sendSession().catch(error=>console.warn('Orbit Search connection unavailable',error));}
  };
  window.addEventListener('message',onMessage);
  container.append(frame);
  if(navigator.userActivation?.isActive&&!document.fullscreenElement){try{main.requestFullscreen?.().catch(()=>{});}catch{}}
  const observer=new MutationObserver(()=>{if(!container.isConnected){disposed=true;observer.disconnect();window.removeEventListener('message',onMessage);if(document.fullscreenElement===main)document.exitFullscreen?.().catch(()=>{});}});
  observer.observe(main,{childList:true});
}
