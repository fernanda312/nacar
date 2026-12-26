
function enc(){try{return JSON.parse(localStorage.nacar_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.nacar_enc=JSON.stringify(a);var n=a.reduce(function(s,i){return s+i.qty},0);var c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,qty){var a=enc();var f=a.find(function(i){return i.id===id});if(f)f.qty+=(qty||1);else a.push({id:id,qty:qty||1});guardarEnc(a);var m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return '<article class="card"><a class="ph" href="produto.html?id='+p.id+'"><img src="'+p.img+'" alt="'+p.nome+'" loading="lazy"></a><div class="cat">'+p.cat+'</div><h3>'+p.nome+'</h3><div class="price">'+fmt(p.preco)+'</div><div class="btns"><a class="btn ghost small" href="produto.html?id='+p.id+'">Detalhes</a><button class="btn small" onclick="adicionar('+p.id+')">Encomendar</button></div></article>'}
document.addEventListener('DOMContentLoaded',function(){
 guardarEnc(enc());
 var b=document.getElementById('burger'),d=document.getElementById('drawer');
 if(b&&d){b.onclick=function(){d.classList.add('open')};d.querySelectorAll('a').forEach(function(a){a.onclick=function(){d.classList.remove('open')}});}
 var els=document.querySelectorAll('section,.svc,.split,.badge,.season,.card');
 if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 els.forEach(function(e){e.classList.add('reveal')});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.05});
 els.forEach(function(e){io.observe(e)});
});
