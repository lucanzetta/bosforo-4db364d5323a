(async function(){
 // Chrome su Android offre l’installazione. La teniamo da parte per il pulsante dentro l’app.
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.installaConstatap=e})
 const form=document.querySelector('#unlock'),field=form.querySelector('input'),status=form.querySelector('p')
 const appleHome=navigator.standalone||matchMedia('(display-mode:standalone)').matches
 async function start(key){
   if(!key)return
   const btn=form.querySelector('button')
   btn.disabled=true
   status.textContent='Apro il regalo…'
   try{
    const r=await fetch('./gift.bin')
    if(!r.ok)throw Error('offline')
    const body=new Uint8Array(await r.arrayBuffer())
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
    const aes=await crypto.subtle.importKey('raw',hash,'AES-GCM',false,['decrypt'])
    const code=await crypto.subtle.decrypt({name:'AES-GCM',iv:body.slice(0,12)},aes,body.slice(12))
    try{localStorage.setItem('ctap:open',key)}catch{}
    const script=document.createElement('script')
    const src=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
    script.src=src
    script.onload=()=>{URL.revokeObjectURL(src);form.remove();const tip=document.createElement('script');tip.src='./iphone.js';document.body.append(tip)}
    script.onerror=()=>{status.textContent='Ricarica la pagina per riprovare.';btn.disabled=false}
    document.body.append(script)
   }catch(e){
    btn.disabled=false
    status.textContent=e.name==='OperationError'?'Controlla il codice sotto il QR e riprova.':'Riapri il regalo con la rete attiva.'
   }
 }
 form.onsubmit=e=>{e.preventDefault();start(field.value.replace(/[-\s]/g,'').toUpperCase())}
 let pass=''
 try{pass=localStorage.getItem('ctap:open')||''}catch{}
 const fragment=location.hash.slice(1)
 if(fragment||pass)await start(fragment||pass)
 else if(appleHome)status.textContent='Inserisci una sola volta le lettere e i numeri sotto il QR.'
})()
