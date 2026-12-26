(function(){'use strict';
var $=function(i){return document.getElementById(i)},cl=function(v){return v<0?0:v>1?1:v},sm=function(a,b,v){var t=cl((v-a)/(b-a));return t*t*(3-2*t)};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₽'},U='https://ismirnova.ru/product/';
var by={};P.forEach(function(p){by[p[0]]=p});
/* 1. рост */
var K=[[104,'m006','#F3B8C4'],[110,'i006','#8DB7A0'],[120,'i011','#F5CF4B'],[128,'m009','#7FA9D1'],[134,'m008','#E9D3B4'],[140,'i019','#E98B5B'],[152,'m011','#B9A5D6'],[160,'i005','#F2C14E']];
var AR=[466,448,451,520,559,542,372,447].map(function(w){return w/1300}),track=$('track'),st=$('st'),kids=[],u,tw,fit,vh,vw;
K.forEach(function(k){var a=document.createElement('a'),p=by[k[1]];a.className='k';a.href=U+p[1];a.innerHTML='<img src="img/k'+k[0]+'.webp" alt="Ребёнок ростом '+k[0]+' см, '+p[2].toLowerCase()+'"><b>'+k[0]+' см</b>';track.appendChild(a);kids.push({el:a,cm:k[0]})});
function lay(){vh=st.offsetHeight;vw=st.offsetWidth;u=vh*(vw<900?.56:.63)/164;var free=vw-(vw<900?66:150);
 function put(){var x=0,g=vw<900?6:-4;kids.forEach(function(k,i){k.h=k.cm*u;k.w=k.h*AR[i];k.x=x;k.el.style.left=x+'px';k.el.style.height=k.h+'px';k.el.style.width=k.w+'px';x+=k.w+g});tw=x}
 put();fit=Math.min(1,free/tw);if(fit<1&&fit>.72){u*=fit;put();fit=1}
 track.style.width=tw+'px';$('ruler').style.height=64*u+'px';$('ruler').style.bottom=(vh*.09+100*u)+'px';st.style.setProperty('--u',u*2+'px');
 var h='';for(var c=100;c<=160;c+=10)h+='<span style="bottom:'+((c-100)*u)+'px"><em>'+c+'</em></span>';$('ruler').innerHTML=h;pr()}
var cur=-2;
function pr(){var r=$('grow').getBoundingClientRect(),p=cl(-r.top/($('grow').offsetHeight-vh)),A=.05,B=.86,n=K.length,step=(B-A)/n,f=(p-A)/step,idx=Math.floor(f);
 kids.forEach(function(k,i){var t=cl((f-i)/.62),e=1-Math.pow(1-t,3),b=Math.sin(t*Math.PI)*.05;if(i===0){t=1;e=1;b=0}k.el.style.transform='translateY('+((1-e)*108-b*100)+'%)';k.el.classList.toggle('ok',t>.9&&(i>0||p>.02))});
 var i0=cl(f/(n-1))*(n-1),a=Math.min(n-1,Math.max(0,Math.floor(f))),t2=sm(0,.62,f-a),cmv=a===0?104:K[a-1][0]+(K[a][0]-K[a-1][0])*t2,z=sm(B,.95,p);if(z)cmv=160+4*z;
 $('num').textContent=Math.round(cmv);$('pencil').style.transform='translateY('+(-cmv*u)+'px)';
 var left=vw<900?56:110,free=vw-left,s,x;
 if(fit<1){var c=function(i){return kids[i].x+kids[i].w/2},q=a===0?c(0):c(a-1)+(c(a)-c(a-1))*t2;s=1;x=(left+free/2-q)*(1-z);if(z>0){var S=Math.min(.66,(vw-20)/(kids[7].x+kids[7].w-kids[4].x)*1.04),rows=[[0,4],[4,8]];rows.forEach(function(R,ri){var w0=kids[R[1]-1].x+kids[R[1]-1].w-kids[R[0]].x,ox=(vw-w0*S)/2;for(var i=R[0];i<R[1];i++){var k=kids[i],tx=ox+(k.x-kids[R[0]].x)*S,ty=ri?-kids[3].h*S*.62:0;k.el.style.transform='translate('+((tx-k.x-x)*z)+'px,'+(ty*z)+'px) scale('+(1+(S-1)*z)+')';k.el.style.zIndex=ri?1:2}});$('step').style.height=kids[3].h*S*.62*z+'px'}else{$('step').style.height=0;kids.forEach(function(k){k.el.style.zIndex=''})}$('ruler').style.opacity=$('pencil').style.opacity=1-z}
 else{s=1;x=left+(free-tw)/2}
 track.style.transform='translate('+x+'px,0) scale('+s+')';
 st.classList.toggle('duo',fit<1&&z>.35);var c2=p<A*.7?-1:p>.9?99:a;if(c2!==cur){cur=c2;document.querySelector('.s0').classList.toggle('on',c2===-1);document.querySelector('.s1').classList.toggle('on',c2===99);$('capt').classList.toggle('on',c2>=0&&c2<99);$('lead').style.opacity=c2===-1?1:0;$('hint').style.opacity=c2===-1?1:0;$('end').classList.toggle('on',c2===99);
  if(c2>=0&&c2<99){var q2=by[K[c2][1]];$('capt').innerHTML=q2[2]+'<small>'+q2[3]+', '+fmt(q2[4])+' · ростовки '+q2[5].join(', ')+'</small>'}
  st.style.setProperty('--wall',c2===99?'#F3B8C4':K[Math.max(0,c2)][2])}}
var big=$('big').querySelectorAll('img');
function sc(){pr();big.forEach(function(m,i){var r=m.parentNode.getBoundingClientRect(),y=r.top+m.offsetTop-m.parentNode.offsetTop+m.offsetHeight/2;y=m.offsetTop-$('big').offsetTop+r.top;m.style.setProperty('--z',y<innerHeight*.78?1:0);m.style.setProperty('--r',(i%2?7:-7)+'deg')})}
var tk;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;sc()})}},{passive:true});addEventListener('resize',function(){lay();sc()});lay();sc();
/* 2. подбор */
var C={'коричневый':'#E7C9A5','серый':'#F6DDE0','фиолетовый':'#E3D6F2','синий':'#F7E3C2','розовый':'#FFF0E9','бордовый':'#F3C1C6','бежевый':'#CFE0D3','черный':'#F2EAD8','голубой':'#FBE1B6','желтый':'#D5E5EE','зеленый':'#DDEBCF','хаки':'#F7EBC4'};
var kidFor=function(c){return K.reduce(function(a,k){return Math.abs(k[0]-c)<Math.abs(a-c)?k[0]:a},104)};
function size(){var c=+$('rng').value;$('cm').textContent=c;var L=P.map(function(p){var s=p[5].filter(function(x){return x>=c-2&&x<=c+7})[0];return s&&[p,s]}).filter(Boolean);
 var m=L.length%10,h=L.length%100,w=m===1&&h!==11?'вещь':m>1&&m<5&&(h<12||h>14)?'вещи':'вещей';$('fit').textContent=(m===1&&h!==11?'Подойдёт ':'Подойдут ')+L.length+' '+w+' из '+P.length;
 var src='img/k'+kidFor(c)+'.webp';if($('kid').getAttribute('src')!==src)$('kid').src=src;document.querySelector('.sz-k').style.setProperty('--kh',(c/164*94)+'%');
 $('rack').innerHTML=L.map(function(x){var p=x[0];return '<li><a href="'+U+p[1]+'"><div class="t" style="background:'+C[p[3]]+'"><img src="img/p_'+p[0]+'.webp" loading="lazy" alt="'+p[2]+', '+p[3]+'"></div><b>'+p[2]+'</b>, '+p[3]+'<br>'+fmt(p[4])+' · рост '+x[1]+'</a></li>'}).join('')}
$('rng').addEventListener('input',size);size();
/* 3. микс */
var T=['m003','i003','m004','i001','m002','i017','i016','i018','i002'],B=['i007','s006','i008','i010','i009'],BG=['#7FA48E','#E98B5B','#9CC0DC','#F3B8C4','#F5CF4B','#B9A5D6'],ix=[0,1],mv=0;
T.concat(B).forEach(function(x){new Image().src='img/p_'+x+'.webp'});
function mix(h,d){if(h!=null){var A=h?B:T;ix[h]=(ix[h]+d+A.length)%A.length;mv++}var a=by[T[ix[0]]],b=by[B[ix[1]]];[[$('imU'),a,0],[$('imD'),b,1]].forEach(function(z){var i=z[0];i.src='img/p_'+z[1][0]+'.webp';i.alt=z[1][2]+', '+z[1][3];if(h===z[2]||h===2){i.classList.remove('a');i.style.setProperty('--dx',d*70+'px');i.style.setProperty('--rt',d*9+'deg');void i.offsetWidth;i.classList.add('a')}});
 var l=function(p){return '<a href="'+U+p[1]+'">'+p[2]+', '+p[3]+'</a><span>'+fmt(p[4])+'</span>'};$('bU').innerHTML=l(a);$('bD').innerHTML=l(b);$('sum').textContent=fmt(a[4]+b[4]);$('cmb').textContent='одно из '+T.length*B.length+' сочетаний';$('mix').style.setProperty('--mx',BG[mv%BG.length])}
mix();document.querySelectorAll('.half').forEach(function(h){var n=+h.dataset.h,x0=null;h.addEventListener('click',function(e){var b=e.target.closest('.ar');if(b)mix(n,+b.dataset.d)});h.addEventListener('pointerdown',function(e){x0=e.clientX});addEventListener('pointerup',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>40)mix(n,e.clientX<x0?1:-1);x0=null})});
$('shuf').addEventListener('click',function(){ix=[ix[0]+1+Math.floor(Math.random()*(T.length-1)),ix[1]+1+Math.floor(Math.random()*(B.length-1))];ix[0]%=T.length;ix[1]%=B.length;mv++;var h=2,d=1;var s=ix.slice();mix2(s,d)});
function mix2(s,d){ix=s;['imU','imD'].forEach(function(i,n){mix(n,0);$(i).style.setProperty('--dx',(n?-90:90)+'px');$(i).style.setProperty('--rt',(n?-10:10)+'deg')})}
})();
