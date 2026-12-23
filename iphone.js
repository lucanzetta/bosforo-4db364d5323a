// Guidance for the browser edition. Never ask an iPhone to install an APK.
;(()=>{
 if(window.Capacitor?.isNativePlatform()||!/^https?:$/.test(location.protocol))return
 const standalone=!!navigator.standalone||matchMedia('(display-mode:standalone)').matches
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const demo=!window.isSecureContext
 if(!apple&&!demo)return
 const notice=document.createElement('aside')
 notice.style.cssText='position:fixed;z-index:90;top:calc(10px + env(safe-area-inset-top));left:5%;right:5%;margin:auto;max-width:375px;border-radius:20px;padding:17px 18px;font:500 15px/1.45 system-ui;background:#1a2138;color:#fff4db;box-shadow:0 12px 50px #16172f88'
 function say(title,desc,label){
  notice.replaceChildren()
  const b=document.createElement('b'),p=document.createElement('p'),ok=document.createElement('button')
  b.textContent=title;b.style.color='#ffd369';p.textContent=desc;p.style.cssText='margin:.4em 0 .85em;color:inherit;font:inherit'
  ok.textContent=label;ok.style.cssText='background:#ffcf50;color:#171c32;border:0;border-radius:14px;padding:11px 18px;font-weight:700'
  ok.onclick=()=>notice.remove()
  notice.append(b,p,ok);document.body.append(notice)
 }
 if(demo)return say('In prova sul Wi-Fi di casa','Qui puoi esplorare Istanbul mentre il PC è acceso. Usa dati di prova. Per microfono, backup protetti e uso offline apri la versione HTTPS da Safari.','Prova Constatap')
 if(!standalone)return say('Portami sulla schermata Home','In Safari tocca Condividi, poi Aggiungi alla schermata Home. Attiva Apri come app web, se presente. Apri la nuova icona con la rete attiva e aspetta la conferma prima di creare schede.','Ho capito')
 if(!navigator.serviceWorker)return say('Modalità online','Questo browser non supporta la copia offline.','Chiudi')
 const msg=setTimeout(()=>say('Resta online ancora un momento','La copia offline non è ancora pronta. Controlla la rete e riapri l’app prima di uscire.','Chiudi'),15000)
 navigator.serviceWorker.ready.then(async reg=>{
   clearTimeout(msg)
   const stamp=reg.scope+'ready'
   if(!localStorage.getItem(stamp)){
     say('Istanbul è pronta anche offline','Prova a riaprire Constatap in modalità aereo. Crea periodicamente una copia protetta dal menu dei dati.','Partiamo')
     localStorage.setItem(stamp,'1')
   }
   navigator.storage?.persist?.().catch(()=>{})
 })
})()
