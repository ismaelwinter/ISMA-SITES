const whatsapp = "https://wa.me/5511911337757?text=" + encodeURIComponent("Olá, Ismael! Quero um orçamento de site.");
const universes = [
  {
       name:"SITE INSTITUCIONAL", headline:"Seu negócio merece<br><em>um site próprio.</em>",
    description:"Crio sites modernos para pequenos negócios, que funcionam no celular e levam clientes para o seu WhatsApp.",
    accent:"#527b5e", rgb:"82,123,94", secondary:"#d8c9a7", bg:"#f4f1e8",
    chipTop:"✳ presença digital", chipBottom:"feito para sua marca",
    brand:"SUA MARCA.", links:["Início","Sobre","Contato"], button:"Vamos conversar",
    kicker:"BEM-VINDO AO NOSSO UNIVERSO", title:"Ideias que<br><i>viram presença.</i>",
    text:"Uma marca com propósito merece ser vista, lembrada e escolhida.", link:"Conheça nossa história ↗", footer:"FEITO COM INTENÇÃO.",
    cta:"Conheça esse universo", href:"#explore"
  },
  {
    name:"LANDING PAGE", headline:"Uma ideia forte.<br><em>Uma ação certeira.</em>",
    description:"Páginas criadas para transformar interesse em resultado. Diretas, estratégicas e focadas no que realmente importa: conversão.",
    accent:"#b7794b", rgb:"183,121,75", secondary:"#f0c58f", bg:"#f2eee7",
    chipTop:"↗ foco em conversão", chipBottom:"menos distração, mais resultado",
    brand:"NOVA EXPERIÊNCIA", links:["Benefícios","Como funciona","FAQ"], button:"Quero começar",
    kicker:"SUA PRÓXIMA GRANDE IDEIA", title:"Faça acontecer<br><i>agora.</i>",
    text:"Uma experiência objetiva para apresentar sua oferta e gerar novas oportunidades.", link:"Quero saber mais ↗", footer:"CLAREZA QUE CONVERTE.",
    cta:"Explore a landing page", href:"#explore"
  },
  {
    name:"LOJA VIRTUAL", headline:"Sua vitrine aberta.<br><em>Em qualquer lugar.</em>",
    description:"Uma loja virtual bonita, organizada e prática para apresentar seus produtos, facilitar a compra e levar seu negócio mais longe.",
    accent:"#6685a0", rgb:"102,133,160", secondary:"#d8b9a7", bg:"#eef1f0",
    chipTop:"♡ experiência de compra", chipBottom:"seu negócio sem fronteiras",
    brand:"ATELIÊ STORE", links:["Novidades","Coleção","Contato"], button:"Ver produtos",
    kicker:"DESCOBRIR • ESCOLHER • AMAR", title:"Peças únicas<br><i>para você.</i>",
    text:"Encontre seus favoritos em uma experiência de compra simples e especial.", link:"Explorar coleção ↗", footer:"SUA LOJA, SEU MUNDO.",
    cta:"Explore a loja virtual", href:"#explore"
  },
  {
    name:"PORTFÓLIO", headline:"Seu trabalho fala.<br><em>Deixe o mundo ver.</em>",
    description:"Um espaço para reunir seus projetos, contar sua trajetória e mostrar o valor do que você faz. Seu talento merece uma apresentação à altura.",
    accent:"#9476a8", rgb:"148,118,168", secondary:"#e5c4d5", bg:"#f1edf2",
    chipTop:"✦ feito para destacar", chipBottom:"sua história em cada projeto",
    brand:"SEU NOME®", links:["Projetos","Sobre mim","Contato"], button:"Vamos criar",
    kicker:"DESIGN • IDEIAS • IDENTIDADE", title:"Criatividade<br><i>em movimento.</i>",
    text:"Projetos com personalidade, apresentados de um jeito que fica na memória.", link:"Ver projetos selecionados ↗", footer:"MOSTRE O QUE TE MOVE.",
    cta:"Pedir orçamento pelo WhatsApp", href:"https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20ISMA%20SITES%20e%20quero%20pedir%20um%20or%C3%A7amento."
  }
];
[
  { brand:"CLÍNICA VIVA", links:["Início","Especialidades","Contato"], button:"Agendar consulta",
    kicker:"Saúde perto de você", title:"Cuidado que<br><i>acolhe.</i>",
    text:"Conheça a equipe e marque seu horário.", link:"Ver especialidades", footer:"ATENDIMENTO COM HORA MARCADA",
    art:"<div>🩺 Clínica geral</div><div>🦷 Odontologia</div><div>🧠 Psicologia</div>" },
  { brand:"PULSO FIT", links:[], button:"Matricule-se",
    kicker:"Primeira aula grátis", title:"Comece hoje<br><i>a treinar.</i>",
    text:"Planos sem complicação para sair do sofá.", link:"Quero minha aula", footer:"VAGAS LIMITADAS",
    art:"" },
  { brand:"ATELIÊ LUNA", links:["Novidades","Coleção","Sacola (2)"], button:"Comprar",
    kicker:"Nova coleção", title:"Seu estilo<br><i>chegou.</i>",
    text:"Peças escolhidas para o dia a dia.", link:"Ver tudo", footer:"ENVIO PARA TODO O BRASIL",
    art:"<div>👗<b>R$ 129</b></div><div>👜<b>R$ 89</b></div><div>👟<b>R$ 159</b></div>" },
  { brand:"Ana Reis", links:["Ensaios","Sobre","Contato"], button:"Reservar data",
    kicker:"Fotografia", title:"Momentos que<br><i>ficam.</i>",
    text:"Casamentos, famílias e retratos.", link:"Ver galeria", footer:"PORTFÓLIO",
    art:"<div></div><div></div><div></div><div></div>" }
].forEach((exemplo,i)=>Object.assign(universes[i],exemplo));

const $ = (id) => document.getElementById(id);
let current = 0, busy = false;
const root = document.documentElement;
const experience = $("experience");

function setText(id, value){ $(id).textContent = value; }
function animateChange(next){
  if (busy || next === current) return;
  busy = true;
  const old = current;
  const u = universes[next];
  const direction = next > old ? 1 : -1;
  const elements = [ $("headline"), $("description"), $("browser"), $("chip-top"), $("chip-bottom") ];
  if (window.gsap) {
    gsap.to(elements, {opacity:0, y:direction * -13, duration:.22, stagger:.025, ease:"power2.in", onComplete:()=>{
      render(next);
      gsap.fromTo(elements,{opacity:0,y:direction*18},{opacity:1,y:0,duration:.58,stagger:.055,ease:"power3.out",onComplete:()=>busy=false});
    }});
  } else {
    elements.forEach(el=>el.style.opacity="0");
    setTimeout(()=>{render(next);elements.forEach(el=>el.style.opacity="1");busy=false;},220);
  }
}
function render(index){
  current=index;
  const u=universes[index];
  root.style.setProperty("--bg",u.bg);
  root.style.setProperty("--accent",u.accent);
  root.style.setProperty("--accent-rgb",u.rgb);
  experience.style.background=u.bg;
  $("headline").innerHTML=u.headline;
  setText("description",u.description);
  setText("counter",`0${index+1} / 04`);
  setText("universe-name",`0${index+1} — ${u.name}`);
  setText("chip-top",u.chipTop);
  setText("chip-bottom",u.chipBottom);
  setText("preview-brand",u.brand);
  $("preview-links").innerHTML=u.links.map(x=>`<span>${x}</span>`).join("");
  setText("preview-button",u.button);
  setText("preview-kicker",u.kicker);
  $("preview-title").innerHTML=u.title;
  setText("preview-text",u.text);
  setText("preview-link",u.link);
  setText("preview-footer-left",u.footer);
  $("preview-art").style.setProperty("--preview-accent",u.accent);
  $("preview-art").style.setProperty("--preview-secondary",u.secondary);
  $("site-preview").style.setProperty("--preview-accent",u.accent);
  $("site-preview").style.setProperty("--preview-secondary",u.secondary);
    $("main-cta").textContent="Pedir orçamento pelo WhatsApp ↗";
  $("main-cta").href=whatsapp;
  $("main-cta").target="_blank";
  $("main-cta").rel="noopener";
  $("progress").style.width=`${(index+1)*25}%`;
  document.querySelectorAll(".dot").forEach((dot,i)=>dot.classList.toggle("active",i===index));
  $("prev").disabled=index===0;
  $("next").disabled=index===3;
  $("prev").style.opacity=index===0?".35":"1";
  $("next").style.opacity=index===3?".35":"1";
  $("site-preview").className="site-preview tipo-"+index;
  $("preview-art").innerHTML=u.art;}
function go(step){const next=Math.max(0,Math.min(3,current+step));animateChange(next)}
$("prev").addEventListener("click",()=>go(-1));
$("next").addEventListener("click",()=>go(1));
document.querySelectorAll(".dot").forEach(dot=>dot.addEventListener("click",()=>animateChange(Number(dot.dataset.index))));

let startX=0,startY=0;
$("showcase").addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;},{passive:true});
$("showcase").addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.25)go(dx<0?1:-1);
},{passive:true});
let mouseX=0,mouseY=0,raf=0;
if(window.matchMedia("(hover:hover) and (pointer:fine)").matches){
  experience.addEventListener("mousemove",e=>{
    const r=experience.getBoundingClientRect();
    mouseX=(e.clientX-r.left)/r.width-.5;mouseY=(e.clientY-r.top)/r.height-.5;
    if(!raf)raf=requestAnimationFrame(()=>{
      $("browser").style.transform=`rotateY(${-5+mouseX*5}deg) rotateX(${2-mouseY*4}deg)`;
      document.querySelectorAll(".float-chip").forEach((el,i)=>el.style.translate=`${mouseX*(i? -12:12)}px ${mouseY*(i? -8:8)}px`);
      raf=0;
    });
  });
}
if(window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  gsap.to(".spark-one",{rotation:35,duration:4,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".spark-two",{rotation:-25,y:-8,duration:3.4,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".orbit-b",{rotation:390,duration:90,repeat:-1,ease:"none"});
  gsap.to(".chip-top",{y:-8,duration:3,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".chip-bottom",{y:7,duration:3.8,repeat:-1,yoyo:true,ease:"sine.inOut"});
}
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)});
render(0);
