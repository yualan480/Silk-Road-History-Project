export function renderOrbitSearch(main, { initialUrl = '' } = {}) {
  const targetOrigin = 'https://orbitsearch.onrender.com';
  const source = targetOrigin + (initialUrl ? '/?url=' + encodeURIComponent(initialUrl) : '/');
  let frame = main.querySelector('[data-orbit-search] iframe');
  if (frame) { if (frame.src !== source) frame.src = source; return; }
  main.innerHTML='<section data-orbit-search style="display:flex;flex-direction:column;flex:1;min-height:0;height:100%;width:100%"></section>';
  const container=main.querySelector('[data-orbit-search]');
  frame=document.createElement('iframe');
  frame.title='Orbit Search';frame.src=source;frame.referrerPolicy='no-referrer';
  frame.style.cssText='display:block;border:0;width:100%;flex:1;min-height:0;background:#080d32';
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox');
  frame.setAttribute('allow','autoplay; fullscreen');frame.allowFullscreen=true;
  container.append(frame);
  if(navigator.userActivation?.isActive&&!document.fullscreenElement){try{main.requestFullscreen?.().catch(()=>{});}catch{}}
  const observer=new MutationObserver(()=>{if(!container.isConnected){observer.disconnect();if(document.fullscreenElement===main)document.exitFullscreen?.().catch(()=>{});}});
  observer.observe(main,{childList:true});
}
