export function renderOrbitSearch(main, { sb, initialUrl = '' } = {}) {
  const targetOrigin = 'https://orbitsearch.onrender.com';
  let frame = main.querySelector('[data-orbit-search] iframe');
  if (frame) {
    // Reuse the existing Search frame without ever putting a target URL on
    // the Search origin's own address bar.
    return;
  }
  main.innerHTML='<section data-orbit-search style="display:flex;flex-direction:column;flex:1;min-height:0;height:100%;width:100%"></section>';
  const container=main.querySelector('[data-orbit-search]');
  frame=document.createElement('iframe');
  frame.title='Orbit Search';frame.referrerPolicy='no-referrer';
  frame.style.cssText='display:block;border:0;width:100%;flex:1;min-height:0;background:#080d32';
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox');
  frame.setAttribute('allow','autoplay; fullscreen');frame.allowFullscreen=true;
  let handedOff=false;
  const onReady=async event=>{
    if(event.origin!==targetOrigin||event.source!==frame.contentWindow||event.data?.type!=='orbit-search-ready'||handedOff)return;
    handedOff=true;
    window.removeEventListener('message',onReady);
    try{
      const {data,error}=await sb.auth.getSession();
      if(error||!data?.session?.access_token)throw new Error('Your Orbit session expired. Sign in again and reopen Search.');
      frame.contentWindow.postMessage({type:'orbit-search-account',accessToken:data.session.access_token,initialUrl},targetOrigin);
    }catch(error){
      container.textContent=error.message||'Could not connect Orbit Search.';
    }
  };
  window.addEventListener('message',onReady);
  frame.src=targetOrigin+'/';
  container.append(frame);
  if(navigator.userActivation?.isActive&&!document.fullscreenElement){try{main.requestFullscreen?.().catch(()=>{});}catch{}}
  const observer=new MutationObserver(()=>{if(!container.isConnected){observer.disconnect();window.removeEventListener('message',onReady);if(document.fullscreenElement===main)document.exitFullscreen?.().catch(()=>{});}});
  observer.observe(main,{childList:true});
}
