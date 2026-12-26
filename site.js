/* Shared by all pages: the ringing bell, candles, videos that load only when played, offline support */
(function(){
  var ctx, g=document.querySelector('.ghanti');
  function strike(){
    var A=window.AudioContext||window.webkitAudioContext; if(!A)return;
    ctx=ctx||new A(); ctx.resume();
    var t=ctx.currentTime,out=ctx.createGain(); out.gain.value=.16; out.connect(ctx.destination);
    [[1,1,4.5],[2.01,.6,3.4],[2.42,.45,2.8],[3.01,.3,2.2],[4.1,.22,1.4],[5.43,.12,.8]].forEach(function(p){
      var o=ctx.createOscillator(),v=ctx.createGain(); o.frequency.value=392*p[0];
      v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(p[1],t+.006); v.gain.exponentialRampToValueAtTime(.0001,t+p[2]);
      o.connect(v); v.connect(out); o.start(t); o.stop(t+p[2]);
    });
  }
  function swing(){g.classList.remove('go');void g.offsetWidth;g.classList.add('go')}
  if(g){g.addEventListener('click',function(){swing();strike()});setInterval(function(){if(!document.hidden)swing()},9000)}

  var c=document.querySelectorAll('.candles i'), n=0, b=document.getElementById('light');
  function light(){if(n<c.length)c[n++].classList.add('on')}
  if(b){light();light();light();b.addEventListener('click',function(){light();document.getElementById('lit').textContent='Your candle is lit. Thank you for remembering them.';if(n===c.length)b.hidden=true})}

  document.addEventListener('click',function(e){
    var r=e.target.closest&&e.target.closest('[data-reel]'); if(!r)return;
    var box=r.parentNode,f=document.createElement('iframe');
    f.src='https://www.facebook.com/plugins/video.php?show_text=false&autoplay=true&href='+encodeURIComponent(r.getAttribute('data-reel'));
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.title='Facebook video';
    box.classList.add('on'); box.replaceChildren(f); f.focus();
  });
  if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js');
})();
