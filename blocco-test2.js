// Lavagna C5: blocco con codice di sblocco per dispositivo.
// Alla prima apertura mostra il codice del dispositivo; si apre solo con il codice di sblocco firmato dall'allenatore.
(function(){
 var PUB={"kty": "EC", "crv": "P-256", "x": "4HgBxPOWrdmFboCCswrhUz8WGaSX8eNIVD5NtVtCDnE", "y": "cm7TIo9cqDaHvocFwRKImQ3gOXkqrN0IF_pnO9T62sY", "ext": true};
 var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
 var K_DEV='c5.dispositivo',K_OK='c5.sblocco';
 function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
 function casuale(n){var a=new Uint8Array(n),s='';crypto.getRandomValues(a);for(var i=0;i<n;i++)s+=A[a[i]%32];return s;}
 var B32='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
 q('wa').onclick=function(){var u='https://wa.me/?text='+encodeURIComponent(testo);try{if(window.LavagnaAndroid&&LavagnaAndroid.apri){LavagnaAndroid.apri(u);return;}}catch(e){}window.open(u,'_blank');};
})();
