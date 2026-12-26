(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, app=$('#app'), M=window.TOKHA_MAP, W=window.TOKHA_WARDS, PINS=window.TOKHA_PINS;
var CATS={places:'Places to visit',festivals:'Jatra & festivals',heritage:'History & heritage',culture:'Culture & traditions',food:'Local food & chaku',bazaars:'Bazaars & shopping',nature:'Nature & adventure'};
var STATUS={k:'Established',c:'Needs a site visit',e:'By season or arrangement'};
var EXPERIENCES=[29,65,72,73,74,75,77,95,96,100,115,117,122,124,125,135];
var CENTRE=[27.7046,85.3155]; // Ratna Park, central Kathmandu
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

var ALL=window.TOKHA_ROWS.trim().split('\n').map(function(l){
  var f=l.split('|'), n=+f[0];
  return {n:n,en:f[1],ne:f[2],at:f[3],wards:f[4]==='0'?[]:f[4].split(',').map(Number),time:f[5],cat:f[6],st:f[7],text:f[8],refs:(f[9]||'').trim().split(' ').filter(Boolean),
    id:n+'-'+f[1].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),pin:PINS[n],story:window.TOKHA_STORIES[n]||{},photo:window.TOKHA_PHOTOS[n]};
});
var BY={}; ALL.forEach(function(e){BY[e.n]=e});
var state={q:'',ward:0}, you=null, lastList='#/';

function store(v){try{if(v)localStorage.setItem('tokha-visit',JSON.stringify(v));return JSON.parse(localStorage.getItem('tokha-visit')||'[]').filter(function(n){return BY[n]})}catch(e){return v||[]}}
var visit=store();
function toast(t){$('#toast').textContent=t;clearTimeout(toast.t);toast.t=setTimeout(function(){$('#toast').textContent=''},2600)}
function km(a,b){var r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.sqrt(x*x+y*y)*6371}
function d(k){return k<1?Math.round(k*100)*10+' m':k.toFixed(1)+' km'}
function mins(k,v){var m=Math.max(1,Math.round(k*1.35/v*60));return m<60?m+' min':Math.floor(m/60)+' h '+(m%60?m%60+' min':'')}
function wardText(e){return !e.wards.length?'Several wards':(e.wards.length>1?'Wards ':'Ward ')+e.wards.join(' and ')}
function maps(e,dir){var q=e.pin&&(e.pin[2]||dir)?e.pin[0]+','+e.pin[1]:encodeURIComponent(e.en.split(' / ')[0]+', '+(e.at==='All wards'?'':e.at+', ')+'Tokha, Kathmandu');
  return dir?'https://www.google.com/maps/dir/?api=1&destination='+q:'https://www.google.com/maps/search/?api=1&query='+q}
var BELL='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 6h34M3 35h34" stroke="#06263b" stroke-width="4"/><path d="M8 8h24v25H8z" fill="#fff" stroke="#06263b" stroke-width="3"/><path d="M8 16l8-8M8 24L24 8M8 32L32 8M16 33l16-16M24 33l8-8M32 16l-8-8M32 24L16 8M32 32L8 8M24 33L8 17M16 33l-8-8" stroke="#0077b0" stroke-width="1.8"/></svg>';
function chakuReel(){return '<div class="chaku"><div class="reel"><button type="button" data-reel="https://www.facebook.com/reel/29814699281475813/" aria-label="Play the Tokha chaku video"><img src="images/reel-chaku.webp" alt=""></button></div><div><h3 lang="ne">चाकु किन्न टोखा आउनुस्!</h3><p>Tokha chaku is more than a sweet. It is a living sign of the craft, culture and tradition that families here have passed down for generations.</p><p>In my video: khuwa chaku, masala chaku and sesame laddu for Maghe Sankranti.</p><p><a href="https://www.facebook.com/share/r/1HMGfaCe1W/">Watch on Facebook</a></p></div></div>'}

/* ---------- map ---------- */
function xy(p){return [(p[1]-M.x0)*M.kx,(M.y1-p[0])*M.ky]}
function mapSvg(list,ward,focus){
  var box=[-25,-25,M.w+50,M.h+50], k=1;
  if(ward||focus){
    var pts;
    if(focus){var c=xy(focus.pin);pts=[[c[0]-95,c[1]-95],[c[0]+95,c[1]+95]]}
    else{pts=(M.wards[ward].match(/-?[\d.]+ -?[\d.]+/g)||[]).map(function(s){return s.split(' ').map(Number)});
      list.forEach(function(e){if(e.pin)pts.push(xy(e.pin))})}
    var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]}),x=Math.min.apply(0,xs),y=Math.min.apply(0,ys),w=Math.max.apply(0,xs)-x,h=Math.max.apply(0,ys)-y,m=Math.max(w,h)*.1;
    box=[x-m,y-m,w+2*m,h+2*m]; k=Math.max(box[2]/515,box[3]/1050);
  }
  var s='<svg viewBox="'+box.map(function(v){return v.toFixed(1)}).join(' ')+'" role="group" aria-label="Map of Tokha’s 11 wards">';
  Object.keys(M.wards).forEach(function(n){s+='<path class="wd'+(+n===ward?' on':'')+'" data-ward="'+n+'" d="'+M.wards[n]+'"><title>Ward '+n+', '+W[n]+'</title></path>'});
  s+='<path class="riv" d="'+M.rivers+'"/><path class="road" d="'+M.roads+'"/>';
  Object.keys(M.centres).forEach(function(n){var c=M.centres[n];s+='<text class="wn" style="font-size:'+(24*k).toFixed(1)+'px" x="'+c[0]+'" y="'+c[1]+'">'+n+'</text>'});
  var seen={};
  list.slice().sort(function(a,b){return (b.pin&&b.pin[2]||0)-(a.pin&&a.pin[2]||0)}).forEach(function(e){
    if(!e.pin)return; var key=e.pin[0]+','+e.pin[1]; if(seen[key])return; seen[key]=1;
    var c=xy(e.pin);
    s+='<a class="pin'+(e.pin[2]?'':' ap')+(focus&&focus.n===e.n?' on':'')+'" href="#/p/'+e.id+'" aria-label="'+esc(e.en)+'"><title>'+esc(e.en)+'</title><circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="'+(10*k).toFixed(2)+'"/></a>';
  });
  if(you){var u=xy(you);s+='<g class="you"><title>You are here</title><circle cx="'+u[0]+'" cy="'+u[1]+'" r="'+(9*k).toFixed(2)+'"/></g>'}
  return s+'</svg>';
}
function locate(){
  if(!navigator.geolocation)return toast('This browser can’t share your location');
  toast('Finding your location');
  navigator.geolocation.getCurrentPosition(function(p){you=[p.coords.latitude,p.coords.longitude];toast('Distances now start from you');route()},function(){toast('Location is off. Allow it in your browser settings.')},{timeout:12000});
}

/* ---------- list ---------- */
function row(e){
  var img=e.photo?'<img class="thumb" loading="lazy" alt="" src="images/'+e.photo[0]+'.webp">':'<span class="thumb">'+BELL+'</span>';
  return '<li><a href="#/p/'+e.id+'">'+img+'<span><b>'+esc(e.en)+'</b><small lang="ne">'+e.ne+'</small><small>'+esc(wardText(e))+(you&&e.pin?', '+d(km(you,e.pin))+' from you':'')+'</small></span><span class="t">'+esc(e.time)+'</span></a></li>';
}
function match(e){
  if(state.ward&&e.wards.length&&e.wards.indexOf(state.ward)<0)return false;
  if(state.ward&&!e.wards.length)return false;
  var q=state.q.trim().toLowerCase(); if(!q)return true;
  var hay=(e.en+' '+e.ne+' '+e.at+' '+e.text+' '+CATS[e.cat]).toLowerCase();
  return q.split(/\s+/).every(function(w){return hay.indexOf(w)>=0});
}
function list(title,intro,base){
  app.innerHTML='<div class="finder"><section><h2>'+title+'</h2>'+(intro?'<p>'+intro+'</p>':'')+(title===CATS.food?chakuReel():'')+
    '<div class="tools"><input type="search" id="q" placeholder="Search temples, food, jatras" aria-label="Search Tokha" value="'+esc(state.q)+'"><select id="w" aria-label="Ward"><option value="0">All 11 wards</option>'+
    Object.keys(W).map(function(n){return '<option value="'+n+'"'+(+n===state.ward?' selected':'')+'>Ward '+n+', '+W[n]+'</option>'}).join('')+'</select></div><p class="count" aria-live="polite"></p><ul class="rows"></ul></section>'+
    '<aside class="mapbox"><div id="map"></div><p class="key">Red pins are mapped positions. White pins are approximate. Select a ward to zoom in.</p><button class="btn" id="loc" type="button">Show distance from me</button><button class="btn" id="all" type="button">Show all wards</button></aside></div>';
  function draw(){
    var r=base.filter(match);
    if(you)r=r.slice().sort(function(a,b){return (a.pin?km(you,a.pin):1e6)-(b.pin?km(you,b.pin):1e6)});
    $('.count').textContent=r.length?r.length+(r.length===1?' entry':' entries'):'Nothing matches. Try a shorter word or choose all wards.';
    $('.rows').innerHTML=r.map(row).join('');
    $('#map').innerHTML=mapSvg(r,state.ward);
    $('#w').value=state.ward; $('#all').hidden=!state.ward;
  }
  draw();
  $('#q').oninput=function(){state.q=this.value;draw()};
  $('#w').onchange=function(){state.ward=+this.value;draw()};
  $('#map').onclick=function(ev){var w=ev.target.getAttribute&&ev.target.getAttribute('data-ward');if(w){state.ward=+w===state.ward?0:+w;draw()}};
  $('#loc').onclick=locate; $('#all').onclick=function(){state.ward=0;draw()};
}

/* ---------- place ---------- */
function place(e){
  var s=e.story, c=e.photo&&window.TOKHA_CREDITS[e.photo[0]], h='';
  var near=e.pin?ALL.filter(function(o){return o.n!==e.n&&o.pin}).map(function(o){return [o,km(e.pin,o.pin)]}).sort(function(a,b){return a[1]-b[1]}).slice(0,5)
    :ALL.filter(function(o){return o.n!==e.n&&o.st==='k'&&o.cat!==e.cat&&o.wards.some(function(w){return e.wards.indexOf(w)>=0})}).slice(0,5).map(function(o){return [o]});
  var food=ALL.filter(function(o){return o.n!==e.n&&(o.n===112||o.n===102)&&e.wards.some(function(w){return w===2||w===3})});
  var fest=ALL.filter(function(o){return o.cat==='festivals'&&o.st==='k'&&o.n!==e.n&&o.wards.length&&o.wards.some(function(w){return e.wards.indexOf(w)>=0})}).slice(0,3);
  h+='<article class="place"><a class="back" href="'+lastList+'">Back to the list</a><div><h2 tabindex="-1">'+esc(e.en)+'</h2><p class="nepali" lang="ne">'+e.ne+'</p><span class="tag '+e.st+'">'+STATUS[e.st]+'</span>';
  if(c)h+='<figure><img src="images/'+e.photo[0]+'.webp" alt="'+esc(c[0])+'"><figcaption>'+esc(c[0])+(e.photo[1]?'':' (not photographed in Tokha)')+'. Photo: '+esc(c[1])+', '+(c[3]||'CC BY-SA 4.0')+'</figcaption></figure>';
  h+='<p style="font-size:1.25rem;margin-top:1.1em">'+esc(e.text)+'</p>';
  h+='<div class="acts"><a class="btn solid" target="_blank" rel="noopener" href="'+maps(e,e.pin)+'">'+(e.pin?'Get directions':'Find on Google Maps')+'</a><button class="btn" id="add" type="button">'+(visit.indexOf(e.n)<0?'Add to my visit':'Remove from my visit')+'</button><button class="btn" id="share" type="button">Share</button>'+('speechSynthesis' in window?'<button class="btn" id="say" type="button">Listen</button>':'')+'</div>';
  h+='<details'+(s.history||s.legend?' open':'')+'><summary>History and cultural significance</summary>';
  if(s.history)h+='<p>'+esc(s.history)+'</p>';
  if(s.legend)h+='<div class="legend"><b>Traditional belief</b><br>'+esc(s.legend)+'</div>';
  if(s.festival)h+='<h3>Festivals here</h3><p>'+esc(s.festival)+(e.n===46?' <a href="#/calendar">Open the calendar</a>':'')+'</p>';
  if(!s.history&&!s.legend)h+='<p>This history hasn’t been written yet. If you know the story, or an elder or Guthi member who does, <a href="'+mail(e,'History of ')+'">send it to Aayush</a>.</p>';
  h+='</details>';
  if(s.visit)h+='<h3>Before you go</h3><p>'+esc(s.visit)+'</p>';
  if([70,76,77,78,102].indexOf(e.n)>=0)h+=chakuReel();
  h+='<h3>Sources</h3><p class="src">'+(e.refs.length?e.refs.map(function(r){var x=window.TOKHA_REFS[r];return x[1]?'<a href="'+x[1]+'">'+esc(x[0])+'</a>':esc(x[0])}).join('<br>'):'From Aayush’s Explore Tokha list. No published source has been checked for this entry yet.')+'</p></div>';
  h+='<aside>'+(e.pin?'<div class="mapbox" style="position:static"><div>'+mapSvg(ALL,0,e).replace('<svg ','<svg style="height:300px" ')+'</div></div>':'')+'<dl class="facts" style="margin-top:18px">';
  var F=[['Where',esc(e.at)+'<br>'+esc(wardText(e))],['Time to allow',esc(e.time)],['Category','<a href="#/c/'+e.cat+'">'+esc(CATS[e.cat])+'</a>']];
  if(e.pin){
    F.push(['Position',e.pin[0].toFixed(5)+', '+e.pin[1].toFixed(5)+(e.pin[2]?'':'<br>Approximate')]);
    F.push(['From central Kathmandu','About '+d(km(CENTRE,e.pin))+' in a straight line']);
    if(you){var k=km(you,e.pin);F.push(['From you',d(k)+' in a straight line. Roughly '+mins(k,4.5)+' on foot, '+mins(k,12)+' by bicycle or '+mins(k,20)+' by vehicle.'])}
  }
  if(s.note)F.push(['Please note',esc(s.note)]);
  F.push(['Last verified on site',window.TOKHA_VERIFIED[e.n]||'Not yet']);
  F.push(['Still to collect',(e.pin&&e.pin[2]?'Opening hours':'Exact position, opening hours')+', parking, toilets and accessibility']);
  h+=F.map(function(f){return '<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>'}).join('')+'</dl>';
  if(e.pin&&!you)h+='<button class="btn" id="loc" type="button">Show distance from me</button>';
  function links(t,a){return a.length?'<h3>'+t+'</h3><ul class="near">'+a.map(function(o){return '<li><a href="#/p/'+o[0].id+'">'+esc(o[0].en)+'</a>'+(o[1]>.03?', '+d(o[1]):'')+'</li>'}).join('')+'</ul>':''}
  h+=links('Nearby',near)+links('Festivals in this ward',fest.map(function(o){return [o]}))+links('Food nearby',food.map(function(o){return [o]}));
  h+='<p style="margin-top:24px"><a href="'+mail(e,'Correction: ')+'">Report a wrong location or detail</a></p></aside></article>';
  app.innerHTML=h;
  $('#add').onclick=function(){var i=visit.indexOf(e.n);if(i<0)visit.push(e.n);else visit.splice(i,1);store(visit);count();this.textContent=i<0?'Remove from my visit':'Add to my visit';toast(i<0?'Added to my visit':'Removed from my visit')};
  $('#share').onclick=function(){var u=location.href;if(navigator.share)navigator.share({title:e.en+', Tokha',url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){toast('Copy the link from the address bar')});else toast('Copy the link from the address bar')};
  if($('#loc'))$('#loc').onclick=locate;
  if($('#say'))$('#say').onclick=function(){var sy=speechSynthesis;if(sy.speaking){sy.cancel();this.textContent='Listen';return}var b=this,u=new SpeechSynthesisUtterance([e.en,e.text,s.history,s.legend&&'Traditional belief: '+s.legend,s.festival].filter(Boolean).join('. '));u.lang='en-GB';u.rate=.95;u.onend=function(){b.textContent='Listen'};sy.speak(u);b.textContent='Stop'};
}
function mail(e,t){return 'mailto:aayushwagle1@gmail.com?subject='+encodeURIComponent('Explore Tokha. '+t+e.en)+'&body='+encodeURIComponent('Entry '+e.n+': '+e.en+'\n\n')}

/* ---------- other pages ---------- */
function link(n){return '<a href="#/p/'+BY[n].id+'">'+esc(BY[n].en)+'</a>'}
function calendar(){
  app.innerHTML='<div class="page"><h2>Events and what’s happening</h2><p>Most of these festivals follow the lunar calendar, so the dates move each year. Check with the organising Guthi or the municipality before you travel.</p><ul class="year">'+
  window.TOKHA_YEAR.map(function(y){return '<li><div><b>'+y[0]+'</b><span>'+y[1]+'</span></div><div>'+y[2].map(link).join('')+'</div></li>'}).join('')+
  '</ul><h3>Biska Jatra, day by day</h3><p>Based on the programme announced for Baisakh 2083 (April 2026). Baisakh 1 falls in mid-April. The next programme may differ.</p><ul class="year">'+
  window.TOKHA_BISKA.map(function(b){return '<li><b>'+b[0]+'</b><div>'+esc(b[1])+'</div></li>'}).join('')+'</ul><p class="src">Source: <a href="'+window.TOKHA_REFS.RP[1]+'">'+esc(window.TOKHA_REFS.RP[0])+'</a></p></div>';
}
function wards(){
  app.innerHTML='<div class="page"><h2>Explore by ward</h2><p>Tokha became a municipality in 2014, when five villages were joined. Choose a ward to see its places on the map.</p><ul class="wardlist">'+
  Object.keys(W).map(function(n){var c=ALL.filter(function(e){return e.wards.indexOf(+n)>=0}).length;return '<li><a href="#/ward/'+n+'"><i>'+n+'</i><span><b>'+W[n]+'</b><br>'+c+(c===1?' entry':' entries')+'</span></a></li>'}).join('')+'</ul></div>';
}
function plan(){
  var v=visit.map(function(n){return BY[n]}), lo=0, hi=0, skip=0;
  v.forEach(function(e){var m=e.time.match(/^(\d+)(?:–(\d+))? (min|hour)/);if(!m){skip++;return}var k=m[3]==='hour'?60:1;lo+=m[1]*k;hi+=(m[2]||m[1])*k});
  var f=function(m){return m<60?m+' min':(Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''))};
  var stops=v.filter(function(e){return e.pin}), uniq=stops.filter(function(e,i){return stops.findIndex(function(o){return o.pin[0]===e.pin[0]&&o.pin[1]===e.pin[1]})===i}).slice(0,10);
  app.innerHTML='<div class="page"><h2>My visit</h2>'+(v.length?'<p>'+(hi?'Allow '+(lo===hi?f(lo):f(lo)+' to '+f(hi))+' at the stops, plus travel.':'')+(skip?' '+skip+(skip===1?' stop has':' stops have')+' no fixed duration.':'')+'</p>'+
    (uniq.length?'<p><a class="btn solid" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+uniq[uniq.length-1].pin.slice(0,2).join(',')+(uniq.length>1?'&waypoints='+uniq.slice(0,-1).map(function(e){return e.pin.slice(0,2).join(',')}).join('%7C'):'')+'">Open the route in Google Maps</a></p>':'')+
    '<ul class="rows">'+v.map(row).join('')+'</ul><p style="margin-top:20px"><button class="btn" id="clear" type="button">Clear my visit</button></p>'
    :'<p>Nothing here yet. Open a place and choose “Add to my visit” to build a day in Tokha.</p><a class="btn solid" href="#/c/places">See places to visit</a>')+'</div>';
  if($('#clear'))$('#clear').onclick=function(){visit=[];store([]);try{localStorage.setItem('tokha-visit','[]')}catch(e){}count();plan()};
}
function sources(){
  app.innerHTML='<div class="page"><h2>Sources and photo credits</h2><p>This directory started as a list of 135 possible entries drawn up by Aayush. An entry marked “Established” is backed by at least one source below or is widely documented. The rest are waiting for a visit.</p><h3>Sources</h3><ul class="near">'+
  Object.keys(window.TOKHA_REFS).map(function(k){var r=window.TOKHA_REFS[k];return '<li>'+(r[1]?'<a href="'+r[1]+'">'+esc(r[0])+'</a>':esc(r[0]))+'</li>'}).join('')+'</ul><h3>Photos</h3><p>All from Wikimedia Commons, resized.</p><ul class="near">'+
  Object.keys(window.TOKHA_CREDITS).map(function(k){var c=window.TOKHA_CREDITS[k],by=c[3]==='CC BY 2.0';return '<li><a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c[2])+'">'+esc(c[0])+'</a> by '+esc(c[1])+', <a href="https://creativecommons.org/licenses/'+(by?'by/2.0':'by-sa/4.0')+'/">'+(c[3]||'CC BY-SA 4.0')+'</a></li>'}).join('')+'</ul></div>';
}

/* ---------- routing ---------- */
var MENU=[['#/','All'],['#/c/places',CATS.places],['#/c/festivals',CATS.festivals],['#/c/heritage',CATS.heritage],['#/c/culture',CATS.culture],['#/c/food',CATS.food],['#/c/bazaars',CATS.bazaars],['#/c/nature',CATS.nature],['#/wards','Explore by ward'],['#/experiences','Experiences & activities'],['#/calendar','Events']];
$('#menu').innerHTML=MENU.map(function(m){return '<a href="'+m[0]+'">'+m[1].replace('&','&amp;')+'</a>'}).join('');
function count(){$('#n').textContent=visit.length?'('+visit.length+')':''}
var first=true;
function route(ev){
  var h=location.hash||'#/', p=h.slice(2).split('/'), t='Explore Tokha', e;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  if(ev)state.q='';
  $('#hero').hidden=h!=='#/';
  if(p[0]==='p'&&(e=BY[parseInt(p[1],10)])){place(e);t=e.en+', Explore Tokha'}
  else if(p[0]==='c'&&CATS[p[1]]){if(ev)state.ward=0;list(CATS[p[1]],p[1]==='food'?'Chaku is Tokha’s own speciality. Most of the other dishes here are Newar food found across the Valley.':'',ALL.filter(function(x){return x.cat===p[1]}));t=CATS[p[1]]+', Explore Tokha'}
  else if(p[0]==='ward'&&W[p[1]]){state.ward=+p[1];list('Ward '+p[1]+', '+W[p[1]],'',ALL)}
  else if(p[0]==='experiences'){if(ev)state.ward=0;list('Experiences and activities','Walks, workshops and performances. Most need arranging in advance with a local host.',ALL.filter(function(x){return EXPERIENCES.indexOf(x.n)>=0}))}
  else if(p[0]==='wards')wards(); else if(p[0]==='calendar')calendar(); else if(p[0]==='plan')plan(); else if(p[0]==='sources')sources();
  else{if(ev)state.ward=0;list('Everything in Tokha','',ALL)}
  if(p[0]!=='p')lastList=h;
  document.title=t;
  document.querySelectorAll('#menu a').forEach(function(a){var on=a.getAttribute('href')===(p[0]==='p'&&e?'#/c/'+e.cat:p[0]==='ward'?'#/wards':h);if(on){a.setAttribute('aria-current','page');var m=$('#menu');m.scrollLeft=a.offsetLeft-m.clientWidth/2+a.offsetWidth/2}else a.removeAttribute('aria-current')});
  if(ev&&!first){var y=h==='#/'?0:$('#menu').offsetTop;window.scrollTo({top:Math.min(window.scrollY,y)===y?y:0,behavior:'instant'});app.focus({preventScroll:true})}
  first=false;
}
window.addEventListener('hashchange',route); count(); route();
})();
