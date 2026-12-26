// Molina Growth Agency: textos em inglês/português, WhatsApp e formulário de proposta.
// Contato (WhatsApp e e-mail) fica em "contact" logo abaixo.
const $ = q => document.querySelector(q);
const all = q => [...document.querySelectorAll(q)];
const contact = {whatsapp:"5541988123201",email:"vmfilmmakerflorida@gmail.com"};
const english=Object.fromEntries(all("[data-t]").map(e=>[e.dataset.t,e.innerHTML]));
const pt={
 clientsTitle:"Marcas que atendemos",portfolioLabel:"TRABALHOS SELECIONADOS",portfolioTitle:"Da estratégia<br><span>às telas.</span>",
 portfolioLead:"Uma seleção de conteúdos produzidos para marcas e profissionais do mercado imobiliário no Brasil e nos Estados Unidos.",
 workNayara:"St. Cloud, Flórida · Vídeo imobiliário",workNayara2:"Minneola, Flórida · Vídeo imobiliário",workPraia:"Balneário Atami · Vídeo imobiliário",workPraia2:"Atami Norte · Vídeo imobiliário",workGabriela:"Flórida · Tour imobiliário",workWalneu:"Flórida · Criação de conteúdo para redes sociais",
 portfolioMore:"Quer um trabalho alinhado à sua marca? Vamos conversar.",portfolioCta:"Fale sobre seu projeto",
 resultsLabel:"CASE · REDES SOCIAIS",resultsTitle:"Crescimento em<br><span>números reais.</span>",resultsPeriod:"Desempenho no Instagram · 24 nov – 23 dez de 2026",
 metricViewsLabel:"Visualizações em 30 dias",metricGrowthLabel:"Crescimento das visualizações indicado pelo Instagram",metricFollowersLabel:"Novos seguidores líquidos",
 resultsNote:"Fonte: captura de tela do painel profissional do Instagram. Os números refletem o desempenho do perfil no período indicado e não são garantia de resultados futuros.",
 aboutLabel:"SOBRE A MOLINA GROWTH AGENCY",aboutTitle:"Atendimento próximo.<br><span>Estratégia profissional.</span>",
 aboutText1:"Fundada por Vinicius Molina, a Molina Growth Agency une produção audiovisual, tráfego pago e gestão de redes sociais, com foco no mercado imobiliário e em negócios locais.",
 aboutText2:"Com atuação a partir do Brasil e atendimento a clientes brasileiros e americanos, trabalhamos com comunicação direta, conteúdo personalizado e estratégias de marketing para fortalecer a presença digital do seu negócio.",
 aboutCta:"Entre em contato conosco",
 skip:"Pular para o conteúdo",navServices:"Serviços",navProcess:"Como trabalhamos",navPortfolio:"Portfólio",navAbout:"Sobre",navContact:"Contato",cta:"Solicitar proposta",
 heroLabel:"PRODUÇÃO AUDIOVISUAL E MARKETING DIGITAL",heroTitle:"Conteúdo que conecta.<br><span>Estratégia que impulsiona.</span>",
 heroLead:"Produção audiovisual, tráfego pago e gestão de redes sociais. Tudo o que sua empresa precisa para fortalecer sua presença digital e criar novas oportunidades.",
 heroCta:"Vamos traçar sua estratégia",heroSecondary:"Conheça nossos serviços",markets:"Atendimento no Brasil e nos Estados Unidos",scroll:"Explore",
 strip1:"TRÁFEGO PAGO",strip2:"PRODUÇÃO AUDIOVISUAL",strip3:"GESTÃO DE REDES SOCIAIS",
 servicesLabel:"O QUE FAZEMOS",servicesTitle:"Criatividade encontra<br><span>performance.</span>",
 servicesLead:"Conteúdo atrai a atenção. Estratégia dá direção. Unimos essas duas disciplinas para construir uma presença digital que faz sentido para seu negócio.",
 videoCategory:"CRIATIVO",videoTitle:"Produção audiovisual",videoDesc:"Destaque sua marca com vídeos cinematográficos e edição de alta qualidade.",
 video1:"Reels, Shorts e vídeos verticais",video2:"Vídeos imobiliários e animação de fotos",video3:"Vídeos promocionais e criativos para anúncios",video4:"Edição profissional e pós-produção",
 adsCategory:"PERFORMANCE",adsTitle:"Tráfego pago e geração de leads",adsDesc:"Alcance as pessoas certas com campanhas planejadas, acompanhadas e otimizadas estrategicamente.",
 ads1:"Meta Ads — Facebook e Instagram",ads2:"Google Ads",ads3:"Estratégia de público e geração de leads",ads4:"Acompanhamento de campanhas e relatórios",
 socialCategory:"PRESENÇA",socialTitle:"Gestão de redes sociais",socialDesc:"Construa uma presença digital consistente e profissional, com conteúdo pensado para seus objetivos.",
 social1:"Planejamento e estratégia de conteúdo",social2:"Posts, Reels e Stories",social3:"Criação de legendas e publicações",social4:"Acompanhamento de desempenho",serviceCta:"Iniciar um projeto",
 focusLabel:"MERCADO IMOBILIÁRIO E NEGÓCIOS LOCAIS",focusTitle:"Uma presença mais forte.<br><span>Mais possibilidades.</span>",
 focusDesc:"Ajudamos corretores de imóveis e negócios locais a comunicar seus diferenciais — do vídeo de um imóvel à estratégia de conteúdo e tráfego pago.",
 focusCta:"Fale sobre seu projeto",focus1Title:"Mercado imobiliário",focus1:"Vídeos de imóveis, campanhas de divulgação e conteúdo profissional para redes sociais.",
 focus2Title:"Negócios locais",focus2:"Criativos que valorizam seus serviços e campanhas pensadas para seu público.",
 focus3Title:"Marcas pessoais",focus3:"Conteúdo que constrói reconhecimento, autoridade e confiança.",
 processLabel:"O PROCESSO",processTitle:"Construído para<br><span>o seu negócio.</span>",
 processLead:"Cada proposta é personalizada de acordo com os serviços, os objetivos e o escopo do seu projeto.",
 step1Title:"Entender",step1:"Conhecemos seu negócio, seu público e seus objetivos antes de montar uma estratégia.",
 step2Title:"Criar",step2:"Definimos a direção criativa, o plano de conteúdo ou campanhas e as entregas.",
 step3Title:"Otimizar",step3:"Analisamos os retornos e o desempenho para refinar e aprimorar o trabalho.",
 contactLabel:"VAMOS COMEÇAR",contactTitle:"Seu próximo passo<br><span>começa aqui.</span>",
 contactLead:"Conte sobre seu negócio e o que você procura. Vamos preparar uma proposta alinhada aos seus objetivos.",
 whatsapp:"Conversar no WhatsApp",contactMarkets:"Brasil e Estados Unidos",formTitle:"Solicite uma proposta personalizada",
 name:"Seu nome",business:"Nome da empresa",email:"E-mail",phone:"WhatsApp (opcional)",market:"Onde sua empresa está localizada?",us:"Estados Unidos",br:"Brasil",
 interest:"Tenho interesse em:",formVideo:"Produção audiovisual",formAds:"Tráfego pago",formSocial:"Redes sociais",message:"Conte sobre seu projeto",
 privacy:"Seus dados serão usados somente para responder ao seu contato. Veja a nossa <a href=\"privacy.html\">política de privacidade</a>.",privacyLink:"Política de privacidade",send:"Solicitar proposta",fallback:"Enviar por e-mail",backTop:"Voltar ao topo"
};
const strings={
 en:{title:"Molina Growth Agency — Creative & Performance",description:"Video production, paid media and social media management for businesses in Brazil and the United States.",placeholder:"Your goals, what you need and any relevant details…",namePlaceholder:"John Smith",wa:"Hi! I'd like to learn more about Molina Growth Agency's services.",sending:"Sending…",success:"Request sent. We look forward to discussing your project!",error:"We couldn't send your enquiry. You can send the same details by email or contact us on WhatsApp.",subject:"New enquiry — Molina Growth Agency",missing:"Select at least one service."},
 pt:{title:"Molina Growth Agency — Criatividade e Performance",description:"Produção audiovisual, tráfego pago e gestão de redes sociais para empresas no Brasil e nos Estados Unidos.",placeholder:"Seus objetivos, o que você precisa e outras informações relevantes…",namePlaceholder:"Seu nome completo",wa:"Olá! Gostaria de saber mais sobre os serviços da Molina Growth Agency.",sending:"Enviando…",success:"Solicitação enviada! Vamos conversar sobre seu projeto em breve.",error:"Não foi possível enviar sua solicitação. Você pode enviar os mesmos dados por e-mail ou falar pelo WhatsApp.",subject:"Novo orçamento — Molina Growth Agency",missing:"Selecione pelo menos um serviço."}
};
let lang=/^pt/i.test(navigator.language)?"pt":"en";
try{lang=localStorage.getItem("mga-language")||lang}catch{}
if(!["en","pt"].includes(lang))lang="en";
let submitting=false,statusKey="";
const form=$("#quoteForm"),status=$("#status"),button=$(".submit"),fallback=$("#emailFallback");
const market=form.elements.region;
function applyLanguage(setMarket=true){
 const t=lang==="pt"?pt:english;
 document.documentElement.lang=lang==="pt"?"pt-BR":"en";
 document.title=strings[lang].title;
 $("meta[name=description]").content=strings[lang].description;
 all("[data-t]").forEach(e=>{if(t[e.dataset.t]!==undefined)e.innerHTML=t[e.dataset.t]});
 all("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 $("[data-placeholder]").placeholder=strings[lang].placeholder;
 form.elements.name.placeholder=strings[lang].namePlaceholder;
 const wa="https://wa.me/"+contact.whatsapp+"?text="+encodeURIComponent(strings[lang].wa);
 $("#whatsapp").href=wa;$("#floatChat").href=wa;
 $("#contactEmail").href="mailto:"+contact.email;
 $("#contactEmail").textContent=contact.email;
 $("#metricViews").textContent=lang==="pt"?"113.335":"113,335";
 $("#metricGrowth").textContent=lang==="pt"?"+333,3%":"+333.3%";
 if(setMarket)market.value=lang==="pt"?"br":"us";
 if(submitting)button.textContent=strings[lang].sending;
 if(statusKey)status.textContent=strings[lang][statusKey];
 if(!fallback.hidden)buildEmailFallback();
}
all("[data-lang]").forEach(b=>b.addEventListener("click",()=>{
 lang=b.dataset.lang;
 try{localStorage.setItem("mga-language",lang)}catch{}
 applyLanguage();
}));
all("[data-service]").forEach(a=>a.addEventListener("click",()=>{
 const checkbox=all("input[name=services]").find(i=>i.value===a.dataset.service);
 if(checkbox)checkbox.checked=true;
}));
function getPayload(){
 const fd=new FormData(form);
 return {...Object.fromEntries(fd),services:fd.getAll("services"),lang};
}
function buildEmailFallback(){
 const p=getPayload(),dict=lang==="pt"?pt:english;
 const serviceNames={paid:dict.formAds,video:dict.formVideo,social:dict.formSocial};
 const regionNames={us:dict.us,br:dict.br};
 const body=[dict.name+": "+p.name,dict.business+": "+p.business,dict.email+": "+p.email,dict.phone+": "+p.phone,dict.market+": "+(regionNames[p.region]||p.region),dict.interest+" "+p.services.map(s=>serviceNames[s]).join(", "),dict.message+": "+p.message].join("\n");
 fallback.href="mailto:"+contact.email+"?subject="+encodeURIComponent(strings[lang].subject)+"&body="+encodeURIComponent(body);
}
function report(key,cls){statusKey=key;status.className="status "+cls;status.textContent=strings[lang][key]}
form.addEventListener("input",()=>{if(!fallback.hidden)buildEmailFallback()});
form.addEventListener("submit",async e=>{
 e.preventDefault();if(submitting||!form.reportValidity())return;
 const payload=getPayload();
 if(!payload.services.length){report("missing","error");all("input[name=services]")[0].focus();return}
 submitting=true;button.disabled=true;button.textContent=strings[lang].sending;
 statusKey="";status.textContent="";fallback.hidden=true;
 try{
  const res=await fetch("/api/quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const result=await res.json();
  if(!res.ok||result.ok!==true)throw new Error("Submission failed");
  form.reset();market.value=lang==="pt"?"br":"us";
  report("success","success");
 }catch{report("error","error");buildEmailFallback();fallback.hidden=false}
 finally{submitting=false;button.disabled=false;button.textContent=(lang==="pt"?pt:english).send}
});
$("#year").textContent=new Date().getFullYear();
applyLanguage();
