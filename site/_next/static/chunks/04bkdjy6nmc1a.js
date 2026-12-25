(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,89742,a=>{var b=a.i(43476),c=a.i(71645);let d=[{sub:"Fra idé til lansering på 30 dager",w:[["Uke 1","Test idéen","AI hjelper deg å beskrive kunden, finne konkurrentene og lage fem spørsmål du stiller ekte kunder."],["Uke 2","Forretningsplan og budsjett","Første utkast til plan og budsjett fra dine stikkord. Du sjekker tallene og tar valgene."],["Uke 3","Navn, logo og nettside","Navneforslag, logo-prompter og en enkel nettside med tekst som selger."],["Uke 4","De første kundene","Salgsmelding, innlegg til sosiale medier og en liste over hvem du skal kontakte først."]]},{sub:"Fra nystartet til fast rutine på 30 dager",w:[["Uke 1","Rydd i papirene","Mal for tilbud og faktura, og en enkel rutine for kvitteringer til regnskapet."],["Uke 2","Synlig på nett","Nettsidetekst, Google-profil og en innleggsplan for en hel måned."],["Uke 3","Salg som går av seg selv","E-postmaler for henvendelser, oppfølging og tilbud, i din egen tone."],["Uke 4","Søknader og støtte","Utkast til søknad om støtte eller lån, med tall du selv har kontrollert."]]},{sub:"Fra de første kundene til vekst på 30 dager",w:[["Uke 1","Svar raskere","Svarutkast til kunde-e-post og meldinger, og faste svar på vanlige spørsmål."],["Uke 2","Få kundene tilbake","Oppfølging, anmeldelser og nyhetsbrev som skriver seg nesten selv."],["Uke 3","Mer tid til kundene","Booking, timelister og rapporter som tar minutter i stedet for timer."],["Uke 4","Klar til å ansette?","Stillingsannonse, intervjuspørsmål og opplæringsplan for den første ansatte."]]}],e=new Intl.NumberFormat("nb-NO"),f=a=>String(+a.toFixed(1)).replace(".",","),g=["Jeg har en idé","Nystartet","Har de første kundene"],h=(a,c,d,e={})=>(0,b.jsxs)("div",{className:"f",children:[(0,b.jsx)("label",{htmlFor:a,children:d}),(0,b.jsx)("input",{id:a,name:c,type:"text",...e})]}),i=(a,c,d,e,f,g="f")=>(0,b.jsxs)("div",{className:g,children:[(0,b.jsx)("label",{htmlFor:a,children:d}),(0,b.jsx)("select",{id:a,name:c,defaultValue:f||e[0],children:e.map(a=>(0,b.jsx)("option",{children:a},a))})]});a.s(["Demoer",0,function({liste:a}){return(0,b.jsx)("ul",{className:"demos",children:a.map(([a,c,,d])=>(0,b.jsxs)("li",{children:[(0,b.jsx)("h3",{children:a}),(0,b.jsx)("p",{children:c}),(0,b.jsx)("span",{children:d})]},a))})},"Kalkulator",0,function(){let[a,d]=(0,c.useState)(2),[g,h]=(0,c.useState)(10),[i,j]=(0,c.useState)(600),k=a*g*46,l=(a,c,d,e,f,g,h,i)=>(0,b.jsxs)("div",{className:"sl",children:[(0,b.jsxs)("label",{htmlFor:a,children:[c,(0,b.jsx)("output",{htmlFor:a,children:e})]}),(0,b.jsx)("input",{id:a,type:"range",min:g,max:h,step:i,value:d,onChange:a=>f(+a.target.value),style:{"--fylt":`${(d-g)/(h-g)*100}%`}})]});return(0,b.jsx)("section",{className:"band regn",id:"regnestykket","aria-labelledby":"ct",children:(0,b.jsxs)("div",{className:"in to",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h2",{id:"ct",children:"Hvor mye tid stjeler rutinearbeidet?"}),(0,b.jsx)("p",{className:"lead",children:"Dra i bryterne og se hva det er verdt i året."}),l("h","Timer spart per ansatt i uka",a,`${f(a)} t`,d,.5,8,.5),l("a","Antall ansatte",g,g,h,1,50,1),l("r","Timekostnad per ansatt",i,`${e.format(i)} kr`,j,300,1500,50),(0,b.jsx)("a",{className:"swap",href:"/?for=entreprenor","data-mode-to":"grunder",children:"Gründer eller entreprenør? Se tilbudet for deg →"})]}),(0,b.jsxs)("div",{className:"kvittering","aria-live":"polite",children:[(0,b.jsx)("p",{className:"kv-topp",children:"Verdien av tiden dere kan få tilbake"}),(0,b.jsxs)("dl",{children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Timer spart i uka, hele bedriften"}),(0,b.jsxs)("dd",{children:[f(a*g)," t"]})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Arbeidsuker i året"}),(0,b.jsx)("dd",{children:"46"})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Timer i året"}),(0,b.jsxs)("dd",{children:[e.format(Math.round(k))," t"]})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Timekostnad"}),(0,b.jsxs)("dd",{children:[e.format(i)," kr"]})]})]}),(0,b.jsxs)("p",{className:"kv-sum",children:[(0,b.jsx)("span",{children:"I året"}),(0,b.jsxs)("strong",{children:[e.format(Math.round(k*i))," kr"]})]}),(0,b.jsx)("p",{className:"kv-note",children:"Regnestykket: timer × ansatte × timekostnad × 46 arbeidsuker. Et anslag, ikke en garanti. I kurset regner vi det ut sammen med deres egne tall."})]})]})})},"Plan",0,function(){let[a,e]=(0,c.useState)(0),{sub:f,w:h}=d[a];return(0,b.jsx)("section",{className:"band regn",id:"planen","aria-labelledby":"g-pt",children:(0,b.jsxs)("div",{className:"in to",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h2",{id:"g-pt",children:"Hvor er du nå?"}),(0,b.jsx)("p",{className:"lead",children:"Velg fasen din og se hva AI kan gjøre for deg de neste 30 dagene."}),(0,b.jsx)("div",{className:"phase",role:"group","aria-label":"Fase",children:g.map((c,d)=>(0,b.jsx)("button",{type:"button","aria-pressed":d===a,onClick:()=>e(d),children:c},c))}),(0,b.jsx)("p",{className:"small mute",children:"Dette er eksempler. På kurset lager vi planen sammen, med din idé og dine tall."}),(0,b.jsx)("a",{className:"swap",href:"/","data-mode-to":"bedrift",children:"Driver du en etablert bedrift? Se tilbudet for bedrifter →"})]}),(0,b.jsxs)("div",{className:"kvittering","aria-live":"polite",children:[(0,b.jsx)("p",{className:"kv-topp",children:f}),(0,b.jsx)("ol",{className:"weeks",children:h.map(([a,c,d])=>(0,b.jsxs)("li",{children:[(0,b.jsx)("span",{children:a}),(0,b.jsxs)("div",{children:[(0,b.jsx)("h3",{children:c}),(0,b.jsx)("p",{children:d})]})]},a))})]})]})})},"Priser",0,function({liste:a}){return(0,b.jsx)("ol",{className:"priser",children:a.map(([a,c,d,e,f])=>(0,b.jsxs)("li",{className:f?"gratis":void 0,children:[(0,b.jsx)("span",{className:"steg",children:a}),(0,b.jsx)("h3",{children:c}),(0,b.jsx)("p",{children:d}),(0,b.jsx)("b",{children:e})]},c))})},"Skjema",0,function({art:a}){let d="bedrift"===a,[e,f]=(0,c.useState)(null),[g,j]=(0,c.useState)(!1),k={type:"email",autoComplete:"email",required:!0},l={type:"tel",autoComplete:"tel"},m={autoComplete:"name",required:!0};return(0,b.jsxs)("form",{name:d?"bestilling":"grunder",method:"POST",action:"/__forms.html",onSubmit:async a=>{a.preventDefault();let b=a.currentTarget,c=new FormData(b),[e,g,h]=["navn","bedrift","epost"].map(a=>String(c.get(a)||"").trim());if(!e||d&&!g||!/^\S+@\S+\.\S+$/.test(h))return void f({feil:!0,tekst:d?"Fyll inn navn, bedrift og en gyldig e-postadresse.":"Fyll inn navn og en gyldig e-postadresse."});if(/claude|artifact/.test(window.location.hostname))return void f({tekst:`Takk, ${e}! Dette er en forh\xe5ndsvisning, s\xe5 skjemaet sender ikke noe her.`});j(!0),f({tekst:"Sender …"});try{let a=await fetch("/__forms.html",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(c).toString()});if(!a.ok)throw Error(a.status);b.reset(),f({tekst:d?`Takk, ${e}! Vi har f\xe5tt foresp\xf8rselen fra ${g} og ringer deg innen to arbeidsdager.`:`Takk, ${e}! Vi har f\xe5tt foresp\xf8rselen din og ringer deg innen to arbeidsdager.`})}catch{f({feil:!0,tekst:"Noe gikk galt. Prøv igjen, eller send oss en e-post på post@brody.no."})}j(!1)},noValidate:!0,children:[(0,b.jsx)("input",{type:"hidden",name:"form-name",value:d?"bestilling":"grunder"}),(0,b.jsx)("p",{hidden:!0,children:(0,b.jsxs)("label",{children:["Ikke fyll ut: ",(0,b.jsx)("input",{name:"bot"})]})}),d?(0,b.jsxs)(b.Fragment,{children:[i("fg","gjelder","Hva gjelder det?",["Gratis AI-kurs","Oppsett av Claude for Small Business","Brody-appen (pilot)","Annet"],null,"f w"),h("fn","navn","Navn",m),h("fc","bedrift","Bedrift",{autoComplete:"organization",required:!0}),h("fe","epost","E-post",k),h("fp","telefon","Telefon",l),i("fs","ansatte","Antall ansatte",["1–4","5–20","21–50","Over 50"],"5–20"),i("fm","sted","Hvor vil dere ha kurset?",["Hos oss","Digitalt","Usikker"]),(0,b.jsxs)("div",{className:"f w",children:[(0,b.jsx)("label",{htmlFor:"ft",children:"Hvilke oppgaver tar mest tid hos dere?"}),(0,b.jsx)("textarea",{id:"ft",name:"oppgaver",placeholder:"For eksempel kunde-e-post, tilbud, rapporter"})]})]}):(0,b.jsxs)(b.Fragment,{children:[h("g-fn","navn","Navn",m),h("g-fe","epost","E-post",k),h("g-fp","telefon","Telefon",l),i("g-fs","fase","Hvor er du nå?",["Jeg har en idé","Nystartet (under 1 år)","Har de første kundene"]),h("g-fc","ide","Idé eller bransje",{placeholder:"For eksempel nettbutikk eller frisør"}),i("g-fm","sted","Hvor vil du ha kurset?",["I Østfold","Digitalt","Usikker"]),(0,b.jsxs)("div",{className:"f w",children:[(0,b.jsx)("label",{htmlFor:"g-ft",children:"Hva trenger du mest hjelp med?"}),(0,b.jsx)("textarea",{id:"g-ft",name:"hjelp",placeholder:"For eksempel forretningsplan, nettside eller de første kundene"})]})]}),(0,b.jsxs)("div",{className:"f w send",children:[(0,b.jsx)("button",{className:"btn g",type:"submit",disabled:g,children:"Send forespørsel"}),(0,b.jsx)("a",{href:"/personvern.html",children:"Slik behandler vi opplysningene"})]}),(0,b.jsx)("div",{className:"ok",role:e?.feil?"alert":"status","data-vis":e?"":void 0,children:e?.tekst})]})},"Svar",0,function({liste:a}){return(0,b.jsx)("div",{children:a.map(([a,c],d)=>(0,b.jsxs)("details",{open:0===d,children:[(0,b.jsx)("summary",{children:a}),(0,b.jsx)("p",{children:c})]},a))})}],89742)},41122,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(79657),e=a.i(20974),f=a.i(60223);let g=a=>a?.closest(".journey-panel")||a,h=null;function i({journey:a,panel:j}){let k=(0,c.useRef)(null),l=(0,c.useRef)(null),m=(0,c.useRef)(0),[n,o]=(0,c.useState)(0),{beats:p,chapters:q}=a,r=(0,c.useMemo)(()=>(a.labels||[]).map(({id:a,title:b,detail:c,kind:d,from:e,to:f})=>({id:a,title:b,detail:c,kind:d,marks:function(a,b){let c="lead"===b,[d,e]=c?[54,-62]:[42,-46],f=Math.min(240,Math.max(56,a.length*(c?9.5:8))),g=e+8;return{leader:`M${d-6},${g} L8,-8`,ring:"M0,-5 A5,5 0 1 1 0,5 A5,5 0 1 1 0,-5",rule:`M${d-6},${g} L${d+f},${g}`,long:f+6,text:[d,-e]}}(b,d),beat:Math.min(p.length-1,Math.floor((e+f)/2))})),[a,p]),s=(0,c.useMemo)(()=>new Set(q.map(a=>p.find(b=>b.chapter===a.id)?.key)),[p,q]);(0,c.useEffect)(()=>{let b=k.current,c=[...b.querySelectorAll("[data-journey-beat]")],e=p.length-.001,i=Object.fromEntries(q.map((a,b)=>[a.id,b])),j=[],n=[],r=[...b.querySelectorAll(".journey-rail, .journey-cue")],s="",t="",u=-1,v="",w=[],x=.5,y=0,z=0,A=!1,B=!1;(0,f.h)(a);let C=d=>{if(!b.isConnected)return;let e=[...c].findIndex(a=>"up"===a.dataset.words),i=c[e]?.querySelector("[data-journey-panel]"),j=i?a.sides?.[p[e].key]||"left":"none";b.dataset.side=j;let k=window.innerHeight,l=window.matchMedia("(max-width: 767px) and (min-height: 481px), (orientation: portrait)").matches,m={},n=b.querySelector(".journey-rail")?.getBoundingClientRect(),o=n?.width?[[n.left,n.top,n.right,n.bottom]]:[];if(i){let{left:a,top:c,width:d,height:e}=i.getBoundingClientRect(),f=g(i).getBoundingClientRect(),h=getComputedStyle(g(i));Object.assign(m,{x:a,y:("fixed"===h.position?f.top:"sticky"!==h.position?f.top+window.scrollY:"auto"!==h.top?parseFloat(h.top):k-f.height-parseFloat(h.bottom))+c-f.top,w:d,h:e}),Object.entries(m).forEach(([a,c])=>b.style.setProperty(`--copy-${a}`,`${Math.round(c)}px`));let j=m.y-c;o.push(...(a=>{let b=document.createRange(),c=document.createTreeWalker(a,NodeFilter.SHOW_TEXT),d=[];for(;c.nextNode();)if(c.currentNode.data.trim()&&!(c.currentNode.parentElement.getBoundingClientRect().width<4))for(let{left:a,top:e,right:f,bottom:g}of(b.selectNodeContents(c.currentNode),b.getClientRects()))d.push([a,e,f,g]);return d})(i).map(([a,b,c,d])=>[a,b+j,c,d+j]))}(0,f.f)(o);let q=l?i&&m.y+m.h/2<.45*k?-1:1:0;if(b.toggleAttribute("data-words-head",q<0),!b.hasAttribute("data-filter"))return(0,f.v)(null);let r=parseFloat(getComputedStyle(document.documentElement).fontSize),s=getComputedStyle(b),t=a=>parseFloat(s.getPropertyValue(a))||0,[u,v,w,x]=(a=>{(h||=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})).clearRect(0,0,1,1),h.fillStyle=a,h.fillRect(0,0,1,1);let[b,c,d,e]=h.getImageData(0,0,1,1).data;return[b,c,d,e/255]})(s.getPropertyValue("--journey-scrim")),y="none"!==getComputedStyle(b,"right"===j&&!l?"::after":"::before").backgroundImage,z=document.querySelector(".site-header"),A=z&&getComputedStyle(z,"::before");(0,f.v)({now:d,beat:i&&p[e].key,depth:i&&!y?t(l?"--journey-shade-foot":"--journey-shade")/100*x:0,edge:q,x:m.x+m.w*t("--copy-middle"),y:q>0?m.y+3*r:q<0?m.y+m.h-3*r:m.y+.5*m.h,wide:.7*m.w+Math.min(14*r,.17*window.innerWidth),high:l?Math.max(12*r,.26*k):.7*m.h+Math.min(12*r,.24*k),head:A&&"none"!==A.content&&"none"===A.backgroundImage?.62*A.opacity:0,reach:z?z.offsetTop+z.offsetHeight+3.5*r:1,tint:[u,v,w]})},D=a=>{let b=window.innerHeight,c=Math.min(j.length-1,Math.floor(a)),d=j[c]+(a-c)*n[c];return d<b*(1+x)?d/(1+x):d-b*x},E=()=>{if(window.innerWidth!==y)return G();let a=(()=>{let a=window.scrollY,b=window.innerHeight,c=a+b*x*Math.min(1,a/b);if(c<j[0])return 0;let d=j.length-1;for(;d>0&&c<j[d];)d-=1;return Math.min(e,Math.max(0,d+(c-j[d])/n[d]))})();(0,f.J)(a);let b=(a/e).toFixed(4);b!==s&&(s=b,r.forEach(a=>a.style.setProperty("--journey-progress",b)));let d=Math.floor(a);d!==u&&(c[u]?.removeAttribute("data-here"),c[d].setAttribute("data-here",""),u=d);let g=w.map(([b,c])=>a<b?"next":a>c?"past":"up");g.join()!==v&&(v=g.join(),g.forEach((a,b)=>c[b].dataset.words=a),C());let h=i[p[d].chapter]??0;h!==m.current&&(m.current=h,o(h))},F=()=>(0,f.A)().still||(0,f.A)().flat&&!a.film,G=()=>{let e=y&&(y!==window.innerWidth||z!==window.innerHeight)&&window.scrollY>0,h=(0,f.A)().target,i=c.findIndex(a=>"up"===a.dataset.words),k=n.join();if(y=window.innerWidth,z=window.innerHeight,j=c.map(a=>a.getBoundingClientRect().top+window.scrollY),n=c.map(a=>a.offsetHeight||1),v="",x=parseFloat(getComputedStyle(b).getPropertyValue("--journey-start"))||.5,w=(A=F())?p.map((a,b)=>[b,b+(b<p.length-1?((a,b,c)=>{let d=g(a.querySelector("[data-journey-panel]"));if(!d)return 1;let{position:e,top:h,bottom:i}=getComputedStyle(d);if("fixed"===e)return 1;let j=window.innerHeight;if("sticky"!==e)return d.getBoundingClientRect().bottom+window.scrollY>j?1:(0,f.A)().flat?.5:.12;let k="auto"!==h?parseFloat(h):j-d.offsetHeight-parseFloat(i);if(k+d.offsetHeight>j)return 1;let l=a.offsetHeight-parseFloat(getComputedStyle(a).paddingBottom)-k-d.offsetHeight;return Math.min(1,Math.max(.12,(l+c*(b?j:Math.min(j,l)))/a.offsetHeight))})(c[b],b,x):1)]):(0,d.m)(a,window.innerWidth<=window.innerHeight&&a.cameraPortrait||a.camera),c.forEach((a,b)=>{if(!b||!a.id)return;let[c,d]=w[b];a.style.scrollMarginTop=`${Math.round(j[b]-D((Math.max(c,b)+Math.min(d,b+1))/2))}px`}),e&&n.join()!==k){let[a,b]=w[i]||[0,p.length];window.scrollTo({top:D(h>=a&&h<=b?h:(a+b)/2),behavior:"instant"})}if(!B){B=!0;let a=window.location.hash.slice(1),b=a?c.findIndex(({id:b})=>b&&(b===a||encodeURIComponent(b)===a)):-1;b>0&&2>Math.abs(window.scrollY-j[b])&&c[b].scrollIntoView({behavior:"instant"})}let l=document.querySelector(".site-header .nav-shell"),m=window.matchMedia("(max-width: 767px) and (min-height: 481px), (orientation: portrait)").matches?[]:[...b.querySelectorAll(".journey-beat--left .journey-panel--sheet:not(.journey-panel--wide)")];(0,f.O)(l?l.getBoundingClientRect().bottom:0,Math.max(0,...m.map(a=>a.getBoundingClientRect().right)));let o=b.querySelector("[data-journey-stand]");if(o){let a=document.documentElement.scrollHeight-(b.getBoundingClientRect().bottom+window.scrollY),c=`${Math.max(0,Math.round(a))}px`;c!==t&&(t=c,b.style.setProperty("--journey-foot",c))}if(o?.offsetWidth>0&&o.offsetParent){let a=(parseFloat(getComputedStyle(o.offsetParent).top)||0)+o.offsetTop,b=o.getBoundingClientRect().left;(0,f.z)([b,a,b+o.offsetWidth,a+o.offsetHeight])}else(0,f.z)(null);E()},H=a=>{let b=document.documentElement;(0,f.e)(a.clientX/b.clientWidth*2-1,1-a.clientY/b.clientHeight*2,"touch"!==a.pointerType)},I=a=>{if(a.target.closest?.("a, button, input, textarea, select, label, summary"))return;let b=document.documentElement;(0,f.D)(a.clientX/b.clientWidth*2-1,1-a.clientY/b.clientHeight*2)};G(),b.dataset.live="",l.current={lay:C,settle:()=>A!==F()&&G()};let J=!0;document.fonts?.ready.then(()=>J&&G());let K=new ResizeObserver(G);K.observe(b);let L=document.querySelector(".site-footer");return L&&K.observe(L),window.addEventListener("scroll",E,{passive:!0}),window.addEventListener("resize",G,{passive:!0}),window.addEventListener("pointermove",H,{passive:!0}),window.addEventListener("click",I),()=>{J=!1,K.disconnect(),window.removeEventListener("click",I),window.removeEventListener("scroll",E),window.removeEventListener("resize",G),window.removeEventListener("pointermove",H)}},[a,p,q]),(0,c.useEffect)(()=>{if(!a.stops)return;let b=window.matchMedia("(prefers-reduced-motion: reduce)"),c=-1/0,d=null,e=0,f=a=>{let f,g,h,i;if(b.matches||a.ctrlKey||!a.deltaY||Math.abs(a.deltaX)>Math.abs(a.deltaY)||window.visualViewport?.scale>1)return;let j=a.deltaY>0;if(((a,b)=>{for(let c=a;c instanceof Element&&c!==document.body;c=c.parentElement)if(/auto|scroll/.test(getComputedStyle(c).overflowY)&&(b?c.scrollTop+c.clientHeight<c.scrollHeight-1:c.scrollTop>0))return!0;return!1})(a.target,j))return;a.preventDefault();let l=performance.now(),m=l-c>200;if(c=l,null!==d&&Math.abs(window.scrollY-d)>1&&l-e<1500||(d=null,!m))return;let n=window.scrollY,o=(f=document.documentElement.scrollHeight-window.innerHeight,g=[...k.current.querySelectorAll("[data-journey-beat]")].map(a=>a.getBoundingClientRect().top+window.scrollY+(parseFloat(getComputedStyle(a,"::before").top)||0)),i=(h=document.querySelector(".site-footer"))?h.getBoundingClientRect().bottom+window.scrollY-window.innerHeight:f,[...g,i].map(a=>Math.round(Math.min(f,Math.max(0,a))))),p=j?o.find(a=>a>n+2):o.findLast(a=>a<n-2);void 0!==p&&(d=p,e=l,window.scrollTo({top:p,behavior:"smooth"}))};return window.addEventListener("wheel",f,{passive:!1}),()=>window.removeEventListener("wheel",f)},[a]),(0,c.useEffect)(()=>{let b=k.current,c=0,d=0,e=()=>{let{ui:g}=(0,f.A)(),h=(0,f.H)()&&d++>=4,i=h?g>.56?"light":g<.44?"dark":b.dataset.ui:b.dataset.ui;b.dataset.ui!==i&&(b.dataset.ui=i);let j=h&&"dark"===i&&(0,f.A)().filter&&!a.film;b.hasAttribute("data-filter")!==j&&(b.toggleAttribute("data-filter",j),l.current?.lay(!0)),l.current?.settle(),c=requestAnimationFrame(e)};return c=requestAnimationFrame(e),()=>cancelAnimationFrame(c)},[a]);let t=q[n],u=/^(scroll\b|.*$)(.*)$/.exec(a.cueText||"scroll");return(0,b.jsxs)("main",{ref:k,id:"main-content",className:"journey-main","data-journey":a.id,"data-ui":(0,e.g)("journey",(0,d.C)(a.daylight,0),"ui")>.5?"light":"dark","data-side":a.sides?.[p[0].key]||"left","data-journey-stops":a.stops?"":void 0,"data-journey-arrive":a.arrive?.by,children:[(0,b.jsx)("div",{className:"journey-notes","aria-hidden":"true",children:r.map(({id:a,title:c,detail:d,kind:e,marks:g})=>(0,b.jsxs)("div",{className:`journey-note journey-note--${e}${c.length>24?" journey-note--long":""}`,ref:b=>(0,f.M)(a,b),style:{"--tx":`${g.text[0]}px`,"--ty":`${g.text[1]}px`,"--long":g.long},children:[(0,b.jsxs)("svg",{className:"journey-note__marks",width:"1",height:"1",focusable:"false",children:[(0,b.jsx)("path",{className:"journey-note__leader",d:g.leader,pathLength:"1"}),(0,b.jsx)("path",{className:"journey-note__ring",d:g.ring,pathLength:"1"}),(0,b.jsx)("path",{className:"journey-note__rule",d:g.rule,pathLength:"1"})]}),(0,b.jsxs)("span",{className:"journey-note__text",children:[(0,b.jsx)("b",{children:c}),d&&(0,b.jsx)("em",{children:d})]})]},a))}),q.length>1&&(0,b.jsx)("nav",{className:"journey-rail","aria-label":"Chapters",children:(0,b.jsx)("ol",{children:q.map(a=>(0,b.jsx)("li",{children:(0,b.jsx)("a",{href:`#journey-${a.id}`,"aria-current":a===t?"step":void 0,children:(0,b.jsx)("span",{children:a.label})})},a.id))})}),p.map((c,d)=>(0,b.jsxs)("section",{id:s.has(c.key)?`journey-${c.chapter}`:void 0,"data-journey-beat":c.key,className:`journey-beat journey-beat--${a.sides?.[c.key]||"left"} journey-beat--${c.key}${d?"":" journey-beat--opening"}`,children:[j(c.key),r.some(a=>a.beat===d)&&(0,b.jsx)("ul",{className:"journey-said",children:r.filter(a=>a.beat===d).map(({id:a,title:c,detail:d})=>(0,b.jsx)("li",{children:d?`${c}: ${d}`:c},a))}),a.cue===c.key&&(0,b.jsxs)("p",{className:"journey-cue","aria-hidden":"true",children:[(0,b.jsxs)("span",{children:[u[1],(0,b.jsx)("span",{className:"with-scene",children:u[2]})]}),(0,b.jsx)("svg",{viewBox:"0 0 24 24",width:"24",height:"24",focusable:"false",children:(0,b.jsx)("path",{d:"M6 9 12 15 18 9"})})]})]},c.key))]})}var j=a.i(98903),k=a.i(38408),l=a.i(90072),m=a.i(34672),n=a.i(64279),o=a.i(65179),p=a.i(43159),q=a.i(1731),r=a.i(86593),s=a.i(75614),t=a.i(32441),u=a.i(66841);let v=`
  uvec2 stir(uvec2 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * 1664525u; v.y += v.x * 1664525u;
    v ^= v >> 16u;
    v.x += v.y * 1664525u; v.y += v.x * 1664525u;
    return v ^ (v >> 16u);
  }
  vec2 dice(vec2 cell, float seed) { return vec2(stir(uvec2(ivec2(cell) + ivec2(int(seed) * 57 + 4096, int(seed) * 131 + 4096)))) / 4294967295.0; }
  float value(vec2 p, vec2 wrap, float seed) {
    vec2 i = floor(p), f = p - i;
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = mod(i, wrap), b = mod(i + 1.0, wrap);
    #define SLOPE(corner, away) dot(dice(corner, seed) * 2.0 - 1.0, away)
    vec2 g = p - i;
    float n = mix(mix(SLOPE(a, g), SLOPE(vec2(b.x, a.y), g - vec2(1.0, 0.0)), f.x), mix(SLOPE(vec2(a.x, b.y), g - vec2(0.0, 1.0)), SLOPE(b, g - 1.0), f.x), f.y);
    return clamp(0.5 + 0.78 * n, 0.0, 1.0);
  }
  float heaped(vec2 p, vec2 wrap, float seed) {
    float sum = 0.0, much = 0.5;
    for (int i = 0; i < 5; i++) { sum += much * value(p, wrap, seed + float(i)); p *= 2.0; wrap *= 2.0; much *= 0.5; }
    return sum / 0.96875;
  }
`,w=`
  in vec3 position;
  out vec2 vAt;
  void main() { vAt = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function x(a,b,c,d,{uniforms:e={},over:f,mips:g=!0,repeat:h=!1,type:i=l.Zi,format:j=l.W1}={}){let k=new l.qL(b,c,{type:i,format:j,depthBuffer:!1,generateMipmaps:g,minFilter:g?l.Q4:l.VV,magFilter:l.VV,wrapS:h?l.FP:l.Jr,wrapT:h?l.FP:l.Jr,anisotropy:g?Math.min(8,a.capabilities.getMaxAnisotropy()):1}),m=new l.or({glslVersion:l.n,vertexShader:w,fragmentShader:`precision highp float;
precision highp int;
in vec2 vAt;
out vec4 outColor;
${v}
${d}`,uniforms:e,depthTest:!1,depthWrite:!1});return y(a,k,new l.kE(new l.CQ(2,2),m),f),k}function y(a,b,...c){let d=c.filter(Boolean);for(let a of d)a.frustumCulled=!1;(0,t.X)(a,new l.C9().add(...d),()=>d.forEach((c,d)=>(function(a,b,c,d){let[e,f,g]=[a.getRenderTarget(),a.autoClear,a.shadowMap.needsUpdate],[h,i]=[a.getClearColor(new l.Es),a.getClearAlpha()];a.shadowMap.needsUpdate=!1,a.autoClear=!1,a.setRenderTarget(b),a.setClearColor("#000000",0),d&&a.clear(),a.render(c,new l.VT),a.setRenderTarget(e),a.setClearColor(h,i),a.autoClear=f,a.shadowMap.needsUpdate=g})(a,b,c,!d)),b).then(()=>{for(let{geometry:a,material:b}of d)a.dispose(),b.dispose()})}function z(a,b,{uniforms:c={},head:d="",own:e="",after:f="",vertexHead:g="",vertex:h=""}){let{clearcoat:i,...j}=b,k=new(i||b.transmission?l.Ox:l.aV)({vertexColors:!0,roughness:.9,metalness:0,...j,...i?{clearcoat:i}:{}});return k.onBeforeCompile=a=>{Object.assign(a.uniforms,c),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${g}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${h}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${d}`).replace("#include <lights_physical_fragment>",`${e}
  journeyFacing = inverseTransformDirection(normal, viewMatrix);
  #include <lights_physical_fragment>`).replace("#include <opaque_fragment>",`${f}
  #include <opaque_fragment>`)},k.customProgramCacheKey=()=>`desk-${a}`,(0,n.n)(k)}function A(a){let b=a.attributes.position.count;return a.attributes.color||a.setAttribute("color",new l.f5(new Float32Array(3*b).fill(1),3)),(0,u.s)(a)}let B=`
  vec3 raised(vec3 plain, float high) {
    vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
    vec3 a = cross(py, plain), b = cross(plain, px);
    float turn = dot(px, a);
    return normalize(abs(turn) * plain - sign(turn) * (dFdx(high) * a + dFdy(high) * b));
  }
`,C=a=>`vec3(${a.map(a=>a.toFixed(4)).join(", ")})`,D=`
  // How near a line of sight passes to the stretch from a to b, as a share of how far off that is.
  float passes(vec3 from, vec3 way, vec3 a, vec3 b, out float along) {
    vec3 run = b - a, off = from - a;
    float rr = dot(run, run), rw = dot(run, way), ro = dot(run, off), wo = dot(way, off);
    float s = clamp((ro - rw * wo) / max(rr - rw * rw, 1e-6), 0.0, 1.0);
    along = max(dot(a + run * s - from, way), 0.0);
    return distance(from + way * along, a + run * s);
  }
  float tubeSeen(vec3 from, vec3 way, float soft) {
    float along;
    float off = passes(from, way, ${C([s.m[0]-.55,s.m[1],s.m[2]])}, ${C([s.m[0]+.55,s.m[1],s.m[2]])}, along);
    return along > 0.0 ? 1.0 - smoothstep(0.0, soft, off / along) : 0.0;
  }
  // (night: how much of the window is wanted beside the lamp.)
  vec3 room(vec3 from, vec3 way, float night) {
    vec3 seen = vec3(0.0);
    if (way.y > 0.02) {
      float far = (${s.u.shade[1].toFixed(3)} - from.y) / way.y;
      vec2 q = abs((from + way * far - ${C(s.u.shade)}).xz) / vec2(${(s.u.long/2).toFixed(3)}, ${(s.u.deep/2).toFixed(3)});
      float inside = 1.0 - smoothstep(0.92, 1.02, pow(pow(q.x, 3.2) + pow(q.y, 3.2), 0.3125));
      if (far > 0.0) seen += vec3(1.0, 0.93, 0.78) * inside * (2.6 + 26.0 * tubeSeen(from, way, 0.05));
    }
    if (way.z < -0.02) {
      vec2 at = (from + way * ((${s.b.z.toFixed(3)} - from.z) / way.z)).xy;
      float bars = 1.0;
      ${s.b.bars.map(a=>`bars *= smoothstep(0.14, 0.2, abs(at.x - (${a.toFixed(2)})));`).join(" ")}
      bars *= smoothstep(0.12, 0.18, abs(at.y - ${s.b.rail.toFixed(2)})) * step(${s.b.sill.toFixed(2)}, at.y) * step(at.y, ${s.b.top.toFixed(2)}) * step(${s.b.from.toFixed(2)}, at.x) * step(at.x, ${s.b.to.toFixed(2)});
      seen += mix(vec3(0.1, 0.24, 0.34), vec3(0.03, 0.08, 0.14), smoothstep(1.0, 8.0, at.y)) * bars * 1.6 * night;
    }
    return seen;
  }
`,E=`
  in vec3 position;
  in vec4 aFrom; // where this length starts, half its width, when
  in vec4 aTo;
  uniform vec4 uSheet; // the left and top of the sheet in the writing's metres, its width and height
  uniform float uSoft;
  out vec2 vAt;
  flat out vec4 vFrom;
  flat out vec4 vTo;
  void main() {
    vec2 along = aTo.xy - aFrom.xy;
    float far = length(along);
    along = far > 1e-7 ? along / far : vec2(1.0, 0.0);
    float room = max(aFrom.z, aTo.z) + uSoft * 2.0;
    vec2 at = mix(aFrom.xy - along * room, aTo.xy + along * room, position.x) + vec2(-along.y, along.x) * room * position.y;
    vAt = at;
    vFrom = aFrom;
    vTo = aTo;
    vec2 on = (at - uSheet.xy) / uSheet.zw;
    gl_Position = vec4(on.x * 2.0 - 1.0, 1.0 - on.y * 2.0, 0.0, 1.0);
  }
`,F=`
  precision highp float;
  in vec2 vAt;
  flat in vec4 vFrom;
  flat in vec4 vTo;
  uniform float uSoft;
  out vec4 outColor;
  void main() {
    vec2 run = vTo.xy - vFrom.xy;
    float u = clamp(dot(vAt - vFrom.xy, run) / max(dot(run, run), 1e-12), 0.0, 1.0);
    float half2 = mix(vFrom.z, vTo.z, u);
    float off = distance(vAt, vFrom.xy + run * u);
    float ink = clamp((half2 - off) / uSoft + 0.5, 0.0, 1.0);
    if (ink <= 0.0) discard;
    float when = mix(vFrom.w, vTo.w, u);
    float dome = sqrt(max(0.0, 1.0 - (off * off) / (half2 * half2)));
    outColor = vec4(ink, 1.0 - when, when, dome * min(1.0, half2 / 0.007));
  }
`;function G(a,b,c,[d,e],f){let[g,h]=[[],[]];for(let{strokes:a,at:c,long:d}of b)for(let b of a)b.forEach(([a,e,f,i],j)=>{let k=b[Math.max(0,j-1)];j&&(g.push(k[0]+c[0],k[1]+c[1],k[2],d?k[3]/d:0),h.push(a+c[0],e+c[1],f,d?i/d:0))});let i=new l.Kx;i.setAttribute("position",new l.ki([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aFrom",new l.VZ(new Float32Array(g),4)),i.setAttribute("aTo",new l.VZ(new Float32Array(h),4)),i.instanceCount=g.length/4;let j=new l.or({glslVersion:l.n,vertexShader:E,fragmentShader:F,side:l.Vs,uniforms:{uSheet:{value:new l.$i(...c)},uSoft:{value:c[2]/d*1.25}},depthTest:!1,depthWrite:!1,transparent:!0,blending:l.UM,blendEquation:l.Fb,blendSrc:l.Vt,blendDst:l.Vt}),k=new l.qL(d,e,{depthBuffer:!1,type:f?l.HN:l.Zi,format:f?l.W1:l.Tr,generateMipmaps:!0,minFilter:l.Q4,magFilter:l.VV,anisotropy:Math.min(8,a.capabilities.getMaxAnisotropy())});return y(a,k,new l.kE(i,j)),k}let H=()=>getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim()||"Georgia, serif";function I(a,b){let c=document.createElement("canvas");c.width=a,c.height=b;let d=new l.Nk(c);return d.colorSpace=l.nj,d.anisotropy=8,{texture:d,wide:a,high:b,pen:c.getContext("2d")}}function J(a){a(),document.fonts?.load(`600 40px ${H()}`).then(()=>document.fonts.ready).then(a).catch(()=>{})}let K=["Hei! Vi skal pusse opp badet og lurer på om","dere har tid i februar. Hva koster det omtrent?","Hilsen Anne"],L=["Hei Anne!","","Takk for henvendelsen. Ja, vi har ledig tid i","februar. Vi kommer gjerne på en gratis befaring,","så får du en fast pris etterpå.","","Passer det tirsdag klokka 10?"],M=L.join("").length,N=[{name:"KVITTERING",wide:.86,high:1.75,pile:[-6.42,1.55],turn:.1},{name:"FAKTURA",wide:1.36,high:1.92,pile:[-5.1,1.5],turn:.03},{name:"TIMELISTE",wide:1.36,high:1.92,pile:[-3.52,1.55],turn:-.05}],O=a=>Math.min(1,Math.max(0,a)),P=a=>a*a*(3-2*a),Q=[682,1024],R=[[-3.8,-.2,1.35],[-1.72,-1.95,1.75],[1.02,-1.15,1.25],[4.95,-1.75,2.7],[-5.05,-2.4,2.1],[.6,1.1,1.75],[-.85,1.1,1.3]],S=[-1.5,-.42,3,1.2];var T=a.i(38262);let U=2*Math.PI,V=(a,b,c)=>{let d=Math.min(1,Math.max(0,(c-a)/(b-a)));return d*d*(3-2*d)};function W(a,b,c,d=8){return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([e,f,g])=>Array.from({length:d+1},(h,i)=>{let j=Math.PI/2*(g+i/d);return[e*(a/2-c)+Math.cos(j)*c,f*(b/2-c)+Math.sin(j)*c,Math.cos(j),Math.sin(j)]}))}function X(a,b,c,[d,e]=[c,c]){let f=(0,T.I)(),g=[];a.forEach(([b,c],d)=>{let[e,f]=a[(d+1)%a.length];g.push(0,0,0,e,0,f,b,0,c)});let h=new l.ld().setAttribute("position",new l.ki(g,3));return h.computeVertexNormals(),f.add(h,e),f.skin(b.map(([b,c])=>a.map(([a,d,e,f])=>[a+e*b,c,d+f*b])),{...d,closed:!0,fine:1}),f.geometry()}function Y(a,b,c,d,e=!1){let[f,g,h]=[[],[],[]];for(let e=0;e<=b;e++)for(let h=0;h<=a;h++)f.push(...c(h/a,e/b)),g.push(...d(h/a,e/b));for(let c=0;c<b;c++)for(let b=0;b<a;b++){let d=c*(a+1)+b,[f,g,i]=[d+1,d+a+1,d+a+2];h.push(...e?[d,f,g,f,i,g]:[d,g,f,f,g,i])}let i=new l.ld;return i.setAttribute("position",new l.ki(f,3)),i.setAttribute("uv",new l.ki(g,2)),i.setIndex(h),i.computeVertexNormals(),i}function Z(a,b){let[c,d,e]=[s.u.long/2-a,s.u.deep/2-a,s.u.high-a],[f,g]=[26,112],h=Array.from({length:f+1},(a,b)=>{let h=b/f*(Math.PI/2)*.992,i=c-.42*(1-Math.cos(h))**1.15,j=d*Math.cos(h)**.94;return Array.from({length:g},(a,b)=>{let c=b/g*U,d=a=>Math.sign(a)*Math.abs(a)**.62;return[i*d(Math.cos(c)),e*Math.sin(h)**1.02,j*d(Math.sin(c))]})});return(0,T.d)(h,{closed:!0,fine:1,flip:b})}let $=[-1.5,-1.05,3,2.35],_=`
  uniform vec3 uNib;
  uniform vec3 uUp; // the way the pen stands
  float penShadow(vec3 at) {
    vec3 way = normalize(vec3(${s.m.map(a=>a.toFixed(4)).join(", ")}) - at), off = at - uNib;
    float ww = dot(way, uUp), wo = dot(way, off), uo = dot(uUp, off);
    float s = clamp((uo - ww * wo) / max(1.0 - ww * ww, 1e-4), 0.0, ${s.V.long.toFixed(3)});
    float far = max(dot(uNib + uUp * s - at, way), 0.0);
    float off2 = distance(at + way * far, uNib + uUp * s);
    float wide = 0.002 + 0.058 * pow(sin(min(1.0, s / 0.2) * 1.5708), 1.35) + 0.028 * smoothstep(0.5, 0.75, s) - 0.016 * smoothstep(1.0, 1.4, s);
    wide = mix(wide, 0.0, smoothstep(${(s.V.long-.09).toFixed(3)}, ${s.V.long.toFixed(3)}, s));
    float soft = 0.0016 + 0.034 * far;
    return 1.0 - smoothstep(-soft, soft, off2 - wide);
  }
`,aa=`
  uniform sampler2D uDry;
  uniform sampler2D uWet;
  uniform sampler2D uGrit;
  uniform vec4 uDrySheet;
  uniform vec4 uWetSheet;
  uniform vec4 uPen; // how much is written, where the wet begins, how long the wet runs, whether it is the notebook
  varying vec2 vPage;
  ${B}
  ${D}
`,ab=`
  outgoingLight -= 0.94 * penShadow(journeyAt) * (reflectedLight.directDiffuse + reflectedLight.directSpecular);

  outgoingLight -= 0.9 * inky * (1.0 - shines) * reflectedLight.directSpecular;
  if (shines > 0.0) {
    vec3 back = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
    // The lamp in it is a line finer than the screen can draw: wider, then, and as much fainter.
    float soft = 0.17, wider = soft + 0.7 * length(fwidth(back));
    float gleam = tubeSeen(journeyAt, back, wider);
    outgoingLight += shines * (vec3(1.0, 0.95, 0.84) * 7.5 * gleam * gleam * soft / wider + 0.07 * room(journeyAt, back, 1.0));
  }
`,ac=`
  uniform sampler2D uGrit;
  uniform sampler2D uHide;
  uniform vec4 uPad; // its middle, and half its sides
  ${B}
  float petal(vec2 p, float turn, float from, float to, float wide) {
    p = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
    float u = (p.x - from) / (to - from);
    float half2 = wide * sqrt(max(0.0, u * (1.0 - u))) * 2.0 * (0.55 + 0.45 * u);
    return u > 0.0 && u < 1.0 ? half2 - abs(p.y) : -0.02;
  }
`,ad=`
  vec2 q = journeyAt.xz - uPad.xy;
  vec2 in2 = uPad.zw - abs(q);
  float edge = min(in2.x, in2.y);
  float px = max(length(dFdx(journeyAt)), length(dFdy(journeyAt)));
  vec4 broad = texture2D(uGrit, q * 0.21 + 0.1), mid = texture2D(uGrit, q * 0.83), fine = texture2D(uGrit, q * 3.1);
  // Years of sleeves and books: paler and smoother along the front and at the corners.
  float corner = length(max(vec2(0.55) - in2, 0.0)) / 0.55;
  float worn = clamp(smoothstep(0.35, 1.05, corner + 0.5 * (mid.g - 0.5)) * 0.9 + (1.0 - smoothstep(0.0, 0.09, edge)) * 0.8 + 0.5 * smoothstep(0.56, 0.75, broad.r) * smoothstep(0.4, 0.7, mid.r), 0.0, 1.0);
  float scuff = smoothstep(0.35, 0.85, worn + 0.6 * (fine.b - 0.5) + 0.35 * fine.a * corner);
  // Its grain: rounder and deeper where no hand has been.
  vec4 grain = texture2D(uHide, q * 1.13);
  vec2 tilt = (grain.rg - 0.5) * (1.5 - 0.7 * worn) * (0.7 + 0.6 * broad.g);
  normal = normalize(normal - (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);
  diffuseColor.rgb *= mix(0.6, 1.1, grain.b);
  roughnessFactor += 0.22 * (1.0 - grain.b) + 0.1 * smoothstep(0.004, 0.02, px);
  diffuseColor.rgb *= 0.8 + 0.4 * broad.r;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.085, 0.19), 0.6 * scuff);
  roughnessFactor = mix(roughnessFactor, 0.66, scuff * 0.7);

  // The tooling: two lines, a chain between them, and a leaf in each corner.
  float s = in2.x < in2.y ? q.y : q.x;
  float far = in2.x < in2.y ? uPad.w : uPad.z;
  float gold = 0.0;
  float soft = px * 0.75;
  #define LINE(at, half2) (1.0 - smoothstep(half2 - soft, half2 + soft, abs(edge - at))) * min(1.0, half2 / soft)
  gold = max(gold, LINE(0.17, 0.0085));
  gold = max(gold, LINE(0.198, 0.0028));
  gold = max(gold, LINE(0.322, 0.0028));
  float inner = step(0.2, edge) * step(edge, 0.32) * step(abs(s), far - 0.33);
  float link = s * 3.14159 / 0.092;
  float wave = 0.034 * sin(link);
  float chain = min(abs(edge - 0.26 - wave), abs(edge - 0.26 + wave)) / sqrt(1.0 + pow(1.16 * cos(link), 2.0));
  gold = max(gold, inner * (1.0 - smoothstep(0.0033 - soft, 0.0033 + soft, chain)) * min(1.0, 0.0033 / soft));
  vec2 eye = vec2((fract(s / 0.092) - 0.5) * 0.092, edge - 0.26);
  gold = max(gold, inner * (1.0 - smoothstep(0.0085 - soft, 0.0085 + soft, length(eye))));
  vec2 c = in2 - 0.345;
  if (max(c.x, c.y) < 0.62 && min(c.x, c.y) > -0.02) {
    vec2 d = vec2(c.x + c.y, c.y - c.x) * 0.70711;
    float leaf = petal(d, 0.0, 0.05, 0.5, 0.052);
    leaf = max(leaf, petal(d, 0.42, 0.05, 0.42, 0.04));
    leaf = max(leaf, petal(d, -0.42, 0.05, 0.42, 0.04));
    leaf = max(leaf, petal(d, 0.76, 0.04, 0.33, 0.03));
    leaf = max(leaf, petal(d, -0.76, 0.04, 0.33, 0.03));
    leaf = max(leaf, 0.017 - length(d - vec2(0.03, 0.0)));
    leaf = max(leaf, 0.011 - length(d - vec2(0.545, 0.0)));
    float vein = min(abs(d.y), min(abs(d.y * 0.913 + d.x * 0.408), abs(d.y * 0.913 - d.x * 0.408)));
    gold = max(gold, smoothstep(-soft, soft, leaf) * smoothstep(0.0015, 0.0045, vein + step(0.42, d.x)));
  }
  float pressed = gold;
  gold *= (1.0 - smoothstep(0.52, 0.86, worn + 0.75 * (fine.b - 0.5) + 0.5 * (mid.b - 0.5)));
  gold *= 0.72 + 0.28 * fine.g;
  normal = raised(normal, -0.004 * pressed);
  diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - 0.25 * pressed), vec3(0.62, 0.72, 0.86), gold);
  metalnessFactor = max(metalnessFactor, gold);
  roughnessFactor = mix(roughnessFactor, 0.3, gold);
`,ae=`
  vec3 hide = 1.0 - (1.0 - gold) * vec3(0.8, 0.68, 0.4);
  outgoingLight -= (1.0 - hide) * (reflectedLight.directSpecular + reflectedLight.indirectSpecular);
  outgoingLight -= 0.94 * penShadow(journeyAt) * (reflectedLight.directDiffuse + hide * reflectedLight.directSpecular);
  // Right under the lamp the leaf is still gold, and not white.
  outgoingLight /= 1.0 + 0.5 * gold * max(dot(outgoingLight, vec3(0.3, 0.6, 0.1)) - 0.4, 0.0);
`,af=`
  uniform sampler2D uFigure;
  uniform sampler2D uPores;
  uniform sampler2D uGrit;
  uniform vec4 uTop; // its middle and its size
`,ag=`
  vec2 q = journeyAt.xz - uTop.xy;
  vec2 in2 = uTop.zw * 0.5 - abs(q);
  // The top is a sheet of veneer. The moulding round it is a length of the solid, its grain along it.
  float in1 = min(in2.x, in2.y), round2 = clamp(0.5 - (in1 - 0.15) / max(fwidth(in1), 1e-5), 0.0, 1.0);
  bool solid = in1 < 0.15;
  vec2 length2 = vec2(journeyAt.y, in2.x < in2.y ? q.y : q.x);
  vec4 wood = texture2D(uFigure, (solid ? length2 / uTop.z - vec2(0.19, 0.0) : q / uTop.zw) + 0.5);
  bool band = in1 < ${s.O.border.toFixed(3)};
  vec2 along = solid ? length2 : band && in2.x < in2.y ? q.yx : band ? q.xy : q;
  vec4 pores = texture2D(uPores, along * vec2(0.71, 0.55));
  // The ripple in the figure is the wood's fibres rising and falling: it turns light and dark as
  // the eye moves past.
  vec3 eye = normalize(cameraPosition - journeyAt);
  float ripple = (wood.b - 0.5) * (0.65 + 0.8 * eye.z - 0.5 * eye.x);
  float tone = clamp(wood.r + 0.34 * ripple + 0.1 * (pores.g - 0.5), 0.0, 1.0);
  vec3 deep = vec3(0.022, 0.0125, 0.0085), mid = vec3(0.098, 0.05, 0.0275), pale = vec3(0.245, 0.142, 0.08);
  vec3 col = tone < 0.5 ? mix(deep, mid, tone * 2.0) : mix(mid, pale, tone * 2.0 - 1.0);
  col = mix(col, col * vec3(1.14, 0.93, 0.8), wood.g * 0.7);
  col *= 1.0 - 0.6 * pores.r;
  col = mix(col, vec3(0.42, 0.29, 0.15), wood.a);
  diffuseColor.rgb = col;
  // French polish, rubbed down to a satin: the pores show in it, and the odd ring and rub.
  float rubbed = texture2D(uGrit, q * 0.16).g;
  roughnessFactor = 0.27 + 0.12 * rubbed + 0.1 * pores.r + 0.2 * round2;
`,ah=`
  uniform sampler2D uGrit;
  uniform vec3 uTube; // the tube's middle, and half its length
  uniform float uSide; // 0 the outside, 1 the white within, 2 the edge
  varying vec3 vOwn;
`,ai=`
  vec3 near = vec3(clamp(vOwn.x, -uTube.z, uTube.z), uTube.x, uTube.y);
  float gap = distance(vOwn, near);
  float lit = 1.0 / (0.16 + 1.55 * gap * gap);
  float slant = clamp(dot(normal, normalize(vViewPosition)), 0.05, 1.0);
  vec4 cloud = texture2D(uGrit, vec2(vOwn.x * 0.21, vOwn.y * 0.5 + vOwn.z * 0.3));
  if (uSide < 0.5) {
    // Brightest where the tube is near, deep at the ends and over the crown.
    float along2 = vOwn.x / 1.36, up = clamp(vOwn.y / 0.82, 0.0, 1.0);
    float heart = exp(-pow(along2 / 0.62, 2.0) * 1.15) * mix(1.0, 0.34, smoothstep(0.3, 0.95, up)) * smoothstep(-0.35, 0.3, up);
    float path = (1.12 - 0.62 * heart + 0.24 * (cloud.r - 0.5)) / pow(max(slant, 0.3), 0.8);
    vec3 through = exp(-vec3(3.3, 1.75, 0.5) * path * 1.25);
    diffuseColor.rgb = vec3(0.003, 0.011, 0.045);
    roughnessFactor = 0.9; // (what it gives back is drawn below)
    totalEmissiveRadiance = through * (0.24 + 1.15 * heart);
  } else if (uSide < 1.5) {
    // (Lit by the tube it holds, so what the scene's lamps would add is left out.)
    diffuseColor.rgb = vec3(0.0);
    roughnessFactor = 0.9;
    totalEmissiveRadiance = vec3(1.0, 0.925, 0.77) * (0.3 + 0.86 * (1.0 - exp(-0.55 * lit)));
  } else {
    diffuseColor.rgb = vec3(0.0);
    roughnessFactor = 0.9;
    totalEmissiveRadiance = vec3(0.05, 0.2, 0.75) * (0.16 + 0.62 * lit);
  }
`,aj=`
  if (uSide < 0.5) {
    vec3 look = normalize(journeyAt - cameraPosition), back = reflect(look, journeyFacing);
    vec2 at = (journeyAt + back * ((14.0 - journeyAt.z) / max(back.z, 0.04))).xy - vec2(-8.0, 14.5);
    float blur = 0.1 + 2.0 * max(fwidth(at.x), 0.02);
    float seen = step(0.04, back.z) * (1.0 - smoothstep(3.0 - blur, 3.0, abs(at.x))) * (1.0 - smoothstep(4.6 - blur, 4.6, abs(at.y)));
    seen *= smoothstep(0.1, 0.1 + blur, abs(at.x)) * smoothstep(0.1, 0.1 + blur, abs(abs(at.y) - 1.55));
    float glance = 0.045 + 0.955 * pow(1.0 - clamp(-dot(look, journeyFacing), 0.0, 1.0), 5.0);
    outgoingLight += vec3(0.7, 0.88, 1.0) * 5.5 * glance * seen;
  }
`,ak=`
  uniform sampler2D uGrit;
  varying vec3 vOwn;
  ${B}
`,al=`
  // Gold, with a silver heart; a slit from the point to the hole it breathes by; a line cut round it.
  float s = vOwn.y / 0.33;
  float half2 = 0.0035 + 0.0585 * pow(sin(min(1.0, s / 0.6) * 1.5708), 1.35) * (1.0 - 0.24 * smoothstep(0.62, 1.0, s));
  float px = max(length(dFdx(vOwn)), length(dFdy(vOwn)));
  float side = half2 - abs(vOwn.x);
  float slit = (1.0 - smoothstep(0.0009, 0.0009 + px, abs(vOwn.x))) * step(0.0, vOwn.y) * (1.0 - step(0.146, vOwn.y));
  float hole = 1.0 - smoothstep(0.0098 - px, 0.0098 + px, distance(vOwn.xy, vec2(0.0, 0.152)));
  float cut2 = 1.0 - smoothstep(0.0009, 0.0009 + px, abs(side - 0.0105));
  cut2 *= smoothstep(0.045, 0.07, vOwn.y);
  float heart = smoothstep(-px, px, min(side - 0.017, vOwn.y - 0.09 - 0.35 * abs(vOwn.x)));
  // Three arches cut one in another over the hole.
  float arch = length(vec2(vOwn.x * 1.25, vOwn.y - 0.178));
  float engraved = heart * step(0.178, vOwn.y) * step(arch, 0.056) * (1.0 - smoothstep(0.0011, 0.0011 + px, abs(mod(arch, 0.0125) - 0.00625)));
  diffuseColor.rgb = mix(vec3(0.92, 0.66, 0.27), vec3(0.8, 0.79, 0.74), heart);
  roughnessFactor = 0.17 + 0.1 * texture2D(uGrit, vOwn.xy * 9.0).g + 0.1 * heart;
  metalnessFactor = 1.0;
  float dark = max(max(slit, hole), max(cut2, engraved) * 0.6);
  // Ink clings along the slit and at the point.
  float inked = (1.0 - smoothstep(0.004, 0.0075, abs(vOwn.x) + vOwn.y * 0.05)) * (1.0 - smoothstep(0.02, 0.075, vOwn.y));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.006, 0.009, 0.025), max(dark, inked));
  metalnessFactor *= 1.0 - max(dark, inked);
  roughnessFactor = mix(roughnessFactor, 0.08, inked);
`,am={vertex:`
    varying vec2 vUp;
    void main() {
      vUp = uv;
      // It stands up from the cup and turns to face whoever looks.
      vec3 middle = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - middle));
      gl_Position = projectionMatrix * viewMatrix * vec4(middle + side * position.x + vec3(0.0, position.y, 0.0), 1.0);
    }`,fragment:`
    uniform sampler2D uGrit;
    uniform float uSeconds;
    varying vec2 vUp;
    void main() {
      float y = vUp.y, t = uSeconds, all = 0.0;
      // Two thin sheets of it, folding as slow air carries them up: each is brightest where a fold
      // is seen edge on, and thins as it climbs.
      for (int i = 0; i < 2; i++) {
        float f = float(i);
        float drift = (texture2D(uGrit, vec2(0.13 + 0.41 * f, y * 0.2 - t * 0.016)).r - 0.5) * (0.1 + 0.9 * y);
        float x = vUp.x - 0.5 - drift + (f - 0.5) * 0.12;
        vec2 p = vec2(x * 0.62 + f * 0.37, y * 0.34 - t * (0.034 + 0.008 * f));
        float curl = texture2D(uGrit, p * 0.8 + 0.21).r - 0.5;
        float n = texture2D(uGrit, p + vec2(0.5, 0.16) * curl).r - 0.5;
        float edge = exp(-pow(n * 34.0, 2.0)) + 0.5 * exp(-pow((n - 0.075) * 26.0, 2.0));
        float veil = smoothstep(-0.12, 0.16, n);
        float body = exp(-pow(x / (0.085 + 0.15 * y), 2.0));
        all += body * (0.16 * veil + 0.62 * edge * (0.35 + 0.65 * veil));
      }
      all *= smoothstep(0.0, 0.1, y) * pow(max(1.0 - y, 0.0), 1.35);
      gl_FragColor = vec4(vec3(0.62, 0.63, 0.6) * all * 0.42, 1.0);
      #include <tonemapping_fragment>
      gl_FragColor.rgb = max(gl_FragColor.rgb, 0.0);
      #include <colorspace_fragment>
      gl_FragColor.a = 0.0;
    }`},an={vertex:`
    varying vec3 vAt; varying vec3 vOut;
    void main() {
      vAt = (modelMatrix * vec4(position, 1.0)).xyz;
      vOut = mat3(modelMatrix) * normal;
      gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0);
    }`,fragment:`
    varying vec3 vAt; varying vec3 vOut;
    uniform sampler2D uFigure;
    uniform vec4 uTop;
    ${D}
    const vec3 MIDDLE = vec3(${s.l.at.map(a=>a.toFixed(3)).join(", ")});
    const float SIDE = ${(s.l.wide/2).toFixed(3)}, BORE = 0.222, FOOT = 0.09, LEVEL = ${s.l.ink.toFixed(3)}, TOP = 0.4, NEVER = 99.0;
    const vec3 INK = vec3(0.003, 0.005, 0.015), UP = vec3(0.0, 1.0, 0.0);
    // The desk beside it, as it looks under the lamp.
    vec3 desk(vec2 at) {
      float tone = texture2D(uFigure, (at + MIDDLE.xz - uTop.xy) / uTop.zw + 0.5).r;
      return mix(vec3(0.022, 0.0125, 0.0085), vec3(0.245, 0.142, 0.08), tone);
    }
    vec3 outside(vec3 at, vec3 way) {
      return way.y < -0.02 ? desk(at.xz + way.xz * at.y / -way.y) * 0.8 : min(room(at + MIDDLE, way, 1.0), vec3(1.4)) * 0.5 + vec3(0.01, 0.018, 0.017);
    }
    vec3 stillInk(vec3 on, vec3 way) {
      vec3 back = reflect(way, UP);
      return INK + (room(on + MIDDLE, back, 1.0) * vec3(0.55, 0.7, 0.9) + vec3(0.02, 0.035, 0.05)) * (0.03 + 0.97 * pow(1.0 - max(-way.y, 0.0), 5.0));
    }
    void main() {
      vec3 look = normalize(vAt - cameraPosition), face = normalize(vOut), at = vAt - MIDDLE;
      float slant = 1.0 - clamp(-dot(look, face), 0.0, 1.0), glance = 0.04 + 0.96 * pow(slant, 5.0);
      vec3 seen = vec3(0.0), clear = vec3(1.0);
      if (at.y > 0.47 && face.y > 0.9) {
        // Down the neck: on to the ink, or the far wall of the well over it.
        float a = dot(look.xz, look.xz), b = dot(at.xz, look.xz);
        float over = at.y - LEVEL + look.y * (sqrt(max(b * b - a * (dot(at.xz, at.xz) - BORE * BORE), 0.0)) - b) / a;
        seen = over < 0.0 ? stillInk(at + look * (at.y - LEVEL) / -look.y, look) : mix(INK, vec3(0.05, 0.062, 0.058), over / 0.18) + vec3(0.12, 0.16, 0.18) * exp(-pow(over / 0.005, 2.0));
        glance = 0.0;
      } else {
        vec3 way = refract(look, face, 0.6667) + 1e-5;
        for (int i = 0; i < 6; i++) {
          // The nearest of what lies ahead: the well, the foot of the block or its shoulders, a side.
          float a = dot(way.xz, way.xz), b = dot(at.xz, way.xz), d = b * b - a * (dot(at.xz, at.xz) - BORE * BORE);
          float well = d > 0.0 ? (-b - sqrt(d)) / a : NEVER;
          if (well < 0.0005 || at.y + way.y * well < FOOT) well = NEVER;
          float ends = max(((way.y < 0.0 ? 0.0 : TOP) - at.y) / way.y, 0.0);
          vec2 sides = max((sign(way.xz) * SIDE - at.xz) / way.xz, 0.0);
          float go = min(well, min(ends, min(sides.x, sides.y)));
          at += way * go;
          clear *= exp(-go * vec3(0.72, 0.2, 0.4));
          if (go == well) {
            vec3 out2 = vec3(at.x, 0.0, at.z) / BORE;
            if (at.y < LEVEL) {
              // Ink: blue where a little light comes through its edge, and a bright line where it climbs the glass.
              float thin = 1.0 + dot(normalize(vec3(way.x, 0.0, way.z)), out2);
              seen += clear * (INK + vec3(0.008, 0.028, 0.11) * thin * thin * thin + vec3(0.2, 0.27, 0.31) * exp(-pow((LEVEL - at.y) / 0.007, 2.0)));
              break;
            }
            vec3 air = refract(way, out2, 1.5);
            if (dot(air, air) < 0.5) { way = reflect(way, out2); continue; }
            float fall = air.y < 0.0 ? (LEVEL - at.y) / air.y : NEVER, across = -2.0 * dot(at.xz, air.xz) / dot(air.xz, air.xz);
            if (fall < across) { seen += clear * stillInk(at + air * fall, air); break; }
            at += air * across;
            if (at.y > 0.48) { seen += clear * vec3(0.2, 0.13, 0.045); break; } // the brass of the neck
            way = refract(air, -vec3(at.x, 0.0, at.z) / BORE, 0.6667);
          } else if (go == ends) {
            if (way.y > 0.0) { seen += clear * outside(at, normalize(way * vec3(1.5, 1.0, 1.5))); break; }
            // The desk under it, brightest away from the lamp, where the glass has gathered its light;
            // and, seen flatly, a little of what is over that.
            seen += clear * desk(at.xz) * (0.8 + 1.7 * smoothstep(-0.1, 0.42, at.x));
            if (way.y < -0.745) break;
            clear *= 0.18;
            way.y = -way.y;
          } else {
            vec3 out2 = sides.x < sides.y ? vec3(sign(way.x), 0.0, 0.0) : vec3(0.0, 0.0, sign(way.z));
            vec3 air = refract(way, -out2, 1.5);
            if (dot(air, air) > 0.5) { seen += clear * outside(at, air); break; }
            way = reflect(way, out2);
          }
        }
      }
      vec3 all = seen * (1.0 - glance) + room(vAt, reflect(look, face), 1.0) * glance * 1.8;
      // Its own faint green along the edges, most where the light comes down into it.
      all += vec3(0.05, 0.135, 0.1) * pow(slant, 4.0) * (0.1 + 0.5 * smoothstep(0.02, 0.4, vAt.y));
      gl_FragColor = vec4(all, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},ao={transparent:!0,depthWrite:!1,blending:l.UM,blendSrc:l.Vt,blendDst:l.Vt},ap=new l.cE,aq=new l.cE,ar=new l.cE,as=new l.nd;var at=a.i(6324);let au={hero:{b:{title:"Gratis AI-kurs som gir bedriften din timer tilbake hver uke",lede:"På 60 minutter viser vi, live og på deres egne oppgaver, hvordan AI kan svare på kunde-e-post, skrive tilbud og lage møtereferater. For små og mellomstore bedrifter i Fredrikstad, Sarpsborg, Moss og resten av Østfold.",action:["Bestill gratis kurs","#bestill"]},g:{title:"Fra idé til første kunde, med AI som medgründer",lede:"Som gründer gjør du alt selv: forretningsplan, nettside, markedsføring, salg og regnskap. På et gratis kurs på 60 minutter viser vi, på din egen idé, hvordan AI tar grovarbeidet. I Østfold eller digitalt.",action:["Bestill gratis kurs","#g-bestill"]}},papirer:{b:{title:"Kvitteringene sorterer seg",lede:"Ta bilde av bunken og se den bli en ryddig liste med dato, beløp og kategori, klar til regnskapsføreren."},g:{title:"Papirene på plass fra start",lede:"Mal for tilbud og faktura, og en enkel rutine for kvitteringer til regnskapet."}},tilbud:{b:{title:"Tilbud fra stikkord",lede:"Skriv fem stikkord og få et ferdig utkast til tilbud eller dokument i deres mal. Første utkast på ett minutt."},g:{title:"Fra stikkord til plan",lede:"Skriv stikkord om idéen din og få et ryddig førsteutkast. Du skjerper det og står for tallene."}},epost:{b:{title:"Kunde-e-post på 10 sekunder",lede:"Lim inn en ekte henvendelse og få et svar i bedriftens egen tone. Dere leser over og sender."},g:{title:"Svar kunden med en gang",lede:"Svarutkast til kunde-e-post og meldinger, i din egen tone. Du leser over og sender."}},ferdig:{b:{title:"Pulten er ryddet",lede:"Hvor mange timer er det verdt hos dere? Regn det ut rett under.",action:["Regn ut tiden","#regnestykket"]},g:{title:"Pulten er ryddet",lede:"Hva bruker du de første 30 dagene på? Velg fasen din rett under.",action:["Se planen din","#planen"]}}},av={...at.f,Scene:function({lite:a}){let d=(0,k.f)(a=>a.gl),e=(0,k.f)(a=>a.camera),[g,h]=(0,c.useState)(null);(0,c.useLayoutEffect)(()=>{let b=function(a,b){var c,d,e;let g,h,i,j,k,m,o,t,u,v,w,y,B,C,E,F=new l.C9,ap=[],aq=a=>(ap.push(a),a),ar=(a,b,c={})=>{let d=new l.kE(aq(a),aq(b));return d.castShadow=c.casts??!0,d.receiveShadow=!0,d.frustumCulled=c.culled??!0,(c.into||F).add(d),d},as=aq(x(a,512,512,`
  void main() {
    float speck = 1.0;
    vec2 p = vAt * 48.0, i = floor(p);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 cell = i + vec2(x, y), own = dice(mod(cell, 48.0), 40.0), size = dice(mod(cell, 48.0), 41.0);
      speck = min(speck, distance(p, cell + 0.2 + 0.6 * own) / (0.08 + 0.4 * size.x * size.x));
    }
    outColor = vec4(heaped(vAt * 4.0, vec2(4.0), 1.0), heaped(vAt * 14.0, vec2(14.0), 9.0), heaped(vAt * 70.0, vec2(70.0), 17.0), 1.0 - smoothstep(0.6, 1.0, speck));
  }`,{repeat:!0})).texture,at=aq((0,n.R)("matte")),au=aq(((a,[b,c])=>x(a,3072,1536,`
  uniform vec2 uTop;
  // The grain at a place on a leaf: x across it, y along it.
  vec3 grain(vec2 p, float leaf) {
    vec2 free = vec2(4096.0);
    float slow = heaped(p * vec2(0.7, 0.26) + 20.0 + leaf, free, 3.0) - 0.5;
    float bend = heaped(p * vec2(2.4, 0.6) + 60.0, free, 5.0) - 0.5;
    vec2 q = p + vec2(slow * 1.15 + bend * 0.24, 0.0);
    // The leaf is a flat cut through the rings of the trunk, which taper: arches one in another.
    float heart = 0.34 + 0.13 * sin(q.y * 0.8 + 0.6) + 0.1 * (q.y + 4.3) * 0.34;
    float ring = length(vec2(q.x - 0.24, heart)) * (6.4 + 1.6 * slow);
    ring += 0.35 * bend;
    float turn = floor(ring), part = ring - turn;
    vec2 own = dice(vec2(turn, 3.0), 7.0);
    float late = smoothstep(0.25, 0.93, part) * (1.0 - smoothstep(0.93, 1.0, part));
    float fine = heaped(q * vec2(34.0, 0.9) + 9.0, free, 11.0) - 0.5;
    float finer = heaped(q * vec2(90.0, 2.2) + 9.0, free, 14.0) - 0.5;
    float streak = smoothstep(0.55, 0.78, heaped(q * vec2(3.1, 0.16) + 33.0, free, 21.0));
    float tone = 0.66 - (0.34 + 0.22 * own.x) * late + 0.5 * fine + 0.3 * finer - 0.34 * streak + 0.55 * slow;
    float ripple = heaped(vec2(q.x * 1.5 + 5.0, q.y * 5.2 + 1.4 * slow), free, 27.0) + 0.3 * sin(q.y * 17.0 + 5.0 * bend + 2.0 * slow);
    return vec3(clamp(tone, 0.0, 1.0), clamp(0.5 + 1.1 * slow + 0.5 * bend, 0.0, 1.0), clamp(ripple * 0.7 + 0.1, 0.0, 1.0));
  }
  void main() {
    vec2 p = (vAt - 0.5) * uTop;
    vec2 in2 = uTop * 0.5 - abs(p);
    float edge = min(in2.x, in2.y);
    const float LEAF = 1.92;
    float across = p.x + LEAF * 20.0;
    float which = floor(across / LEAF);
    float x = mod(which, 2.0) < 0.5 ? across - which * LEAF : LEAF - (across - which * LEAF);
    vec3 wood = grain(vec2(x, p.y), 0.0);
    // The joint between two leaves is a hair.
    float joint = min(x, LEAF - x);
    wood.r *= 0.72 + 0.28 * smoothstep(0.0, 0.007, joint);
    // The border runs out to the edge, mitred at its corners.
    vec2 out2 = in2.x < in2.y ? vec2(p.y, p.x) : p;
    vec3 band = grain(vec2(out2.x * 0.6 + 7.0, out2.y * 1.0 + 3.0), 40.0);
    band.r *= 0.86;
    float border = ${s.O.border.toFixed(3)};
    vec3 all = mix(band, wood, smoothstep(-0.004, 0.004, edge - border));
    float line = 1.0 - smoothstep(0.011, 0.016, abs(edge - border));
    float dark = 1.0 - smoothstep(0.02, 0.026, abs(edge - border));
    all.r = mix(all.r, 0.02, dark);
    outColor = vec4(all, line);
  }`,{uniforms:{uTop:{value:new l.wq(b,c)}}}))(a,[s.O.wide,s.O.deep])).texture,av=aq(x(a,1024,1024,`
  void main() {
    float deep = 0.0;
    // Four sowings of them, each cell of a grid holding one or none.
    for (int layer = 0; layer < 4; layer++) {
      float f = float(layer);
      vec2 grid = vec2(56.0 + 22.0 * f, 5.0 + 2.0 * f);
      vec2 p = vAt * grid + vec2(0.0, 0.37 * f), i = floor(p);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 cell = i + vec2(x, y);
        vec2 own = dice(mod(cell, grid), 3.0 + f), more = dice(mod(cell, grid), 13.0 + f);
        vec2 d = p - cell - own;
        float long2 = 0.16 + 0.42 * more.x, wide = 0.06 + 0.1 * more.y;
        float bend = d.x + 0.05 * sin(d.y * 4.0 + own.x * 6.0);
        float in2 = (1.0 - smoothstep(wide * 0.4, wide, abs(bend))) * (1.0 - smoothstep(long2 * 0.6, long2, abs(d.y)));
        deep = max(deep, in2 * step(0.35, dice(mod(cell, grid), 23.0 + f).x) * (0.45 + 0.55 * more.y));
      }
    }
    float fibre = heaped(vAt * vec2(180.0, 6.0), vec2(180.0, 6.0), 31.0);
    outColor = vec4(deep, fibre, 0.0, 1.0);
  }`,{repeat:!0})).texture,aw=new l.$i(s.O.at[0],s.O.at[2],s.O.wide,s.O.deep);ar(X(W(s.O.wide-.3,s.O.deep-.3,.1),[[0,0],[.03,-.003],[.055,-.014],[.07,-.034],[.074,-.056],[.1,-.058],[.104,-.066],[.104,-.074],[.094,-.1],[.096,-.128],[.112,-.158],[.138,-.18],[.15,-.206],[.146,-.238],[.122,-.262],[.08,-.272],[0,-.276]],{color:"#ffffff"}).translate(s.O.at[0],0,s.O.at[2]),z("walnut",{},{head:af,own:ag,after:"outgoingLight -= 0.9 * round2 * (reflectedLight.directSpecular + reflectedLight.indirectSpecular);",uniforms:{uFigure:{value:au},uPores:{value:av},uGrit:{value:as},uTop:{value:aw}}}),{casts:!1});let ax={uNib:{value:new l.cE},uUp:{value:new l.cE(0,1,0)}};ar((()=>{let{wide:a,deep:b,high:c,round:d,at:e}=s.z;return X(W(a-.05,b-.05,d,10),[[0,0],[.01,-.001],[.018,-.005],[.024,-.012],[.026,-.021],[.024,-.031],[.018,-.039],[.01,-c]],{color:"#17306f",rough:.46}).translate(e[0],c,e[2])})(),z("leather",{},{head:ac+_,own:ad,after:ae,uniforms:{...ax,uGrit:{value:as},uHide:{value:aq(x(a,1024,1024,`
  const vec2 CELLS = vec2(44.0);
  float high(vec2 p) {
    p += 1.3 * vec2(heaped(p * 0.25, CELLS * 0.25, 3.0), heaped(p * 0.25, CELLS * 0.25, 5.0));
    vec2 i = floor(p);
    float one = 9.0, two = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 cell = i + vec2(x, y);
      float off = distance(p, cell + 0.1 + 0.8 * dice(mod(cell, CELLS), 7.0));
      if (off < one) { two = one; one = off; } else two = min(two, off);
    }
    return (1.0 - exp(-6.0 * (two - one))) * (1.0 - 0.35 * one);
  }
  void main() {
    vec2 p = vAt * CELLS, e = CELLS / 1024.0;
    vec2 slope = vec2(high(p + vec2(e.x, 0.0)) - high(p - vec2(e.x, 0.0)), high(p + vec2(0.0, e.y)) - high(p - vec2(0.0, e.y)));
    outColor = vec4(clamp(0.5 + slope, 0.0, 1.0), high(p), 1.0);
  }`,{repeat:!0})).texture},uPad:{value:new l.$i(s.z.at[0],s.z.at[2],s.z.wide/2,s.z.deep/2)}}}),{casts:!1});let ay=[r.S,r.s].map(a=>({strokes:(0,q.f)(a.lines,a.set).strokes,at:a.at}));ay[1].at=[r.s.at[0]-1.5,r.s.at[1]+1.85];let az=aq(G(a,ay,$,b?[1536,1204]:[3072,2406],!1)).texture,{strokes:aA,long:aB}=(0,r.Y)(),aC=aq(G(a,[{strokes:aA,at:r.L.at,long:aB}],r.t,b?[1024,512]:[2048,1024],!0)).texture,aD={value:new l.$i(0,0,5/aB,1)},aE={uDry:{value:az},uWet:{value:aC},uGrit:{value:as},uDrySheet:{value:new l.$i(...$)},uWetSheet:{value:new l.$i(...r.t)}},aF=z("page",{side:l.Vs},{...{vertexHead:"varying vec2 vPage;",vertex:"vPage = uv;"},head:aa+_,own:`
  // Laid paper: broad unevenness, fibre, and what a hand has left at its edges.
  vec2 at = vPage;
  float shines = 0.0, inky;
  vec4 slow = texture2D(uGrit, at * 0.37), quick = texture2D(uGrit, at * vec2(2.9, 3.7) + 0.3);
  float pulp = 0.93 + 0.08 * slow.r + 0.07 * (quick.b - 0.5) + 0.05 * (quick.g - 0.5);
  vec3 sheet = vec3(0.85, 0.828, 0.757) * pulp;
  float px = length(fwidth(at));
  bool book = uPen.w > 0.5;
  if (book) {
    // Ruled faintly in blue, with a margin.
    float rule = abs(fract((at.y + 0.7) / 0.1 + 0.5) - 0.5) * 0.1;
    float lined = (1.0 - smoothstep(0.0011, 0.0011 + px, rule)) * min(1.0, 0.0022 / px) * step(-0.72, at.y) * step(at.y, 0.93);
    sheet = mix(sheet, vec3(0.42, 0.56, 0.68), 0.5 * lined);
  }
  // It goes down into the fold, and there it is dark.
  if (book) sheet *= 0.22 + 0.78 * smoothstep(-0.01, 0.06, abs(at.x));
  sheet *= 1.0 - 0.12 * smoothstep(0.5, 0.95, quick.a) * smoothstep(0.55, 0.8, slow.g);
  normal = raised(normal, (quick.b * 0.6 + quick.g) * 0.0011 * (1.0 - smoothstep(0.003, 0.012, px)));
  diffuseColor.rgb = sheet;
  roughnessFactor = 0.94;

  // What was written before, sunk in and dry.
  vec2 there = book ? at : at + vec2(0.75, 0.0);
  vec2 dryAt = (there - uDrySheet.xy) / uDrySheet.zw;
  if (book && at.x > 0.0) dryAt = (vec2(at.x - 1.5, at.y + 1.85) - uDrySheet.xy) / uDrySheet.zw * step(at.y, -0.5);
  float old = smoothstep(0.1, 0.75, texture2D(uDry, vec2(dryAt.x, 1.0 - dryAt.y), -0.6).r) * step(0.001, dryAt.y);
  vec3 dried = mix(vec3(0.011, 0.018, 0.056), vec3(0.024, 0.036, 0.088), clamp(quick.b * 1.4 - 0.3, 0.0, 1.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, dried, old * 0.95);
  inky = old;

  if (book && at.x > 0.0) {
    vec2 on = (at - uWetSheet.xy) / uWetSheet.zw;
    if (all(greaterThan(on, vec2(0.0))) && all(lessThan(on, vec2(1.0)))) {
      on.y = 1.0 - on.y;
      vec4 line = texture2D(uWet, on, -0.4), when = textureLod(uWet, on, 0.0);
      float laid = smoothstep(0.06, 0.8, line.r) * smoothstep(-0.0006, 0.0006, uPen.x - (1.0 - when.g));
      // Wet from the nib back to where it has sunk in: standing on the paper, and shining.
      float wet = laid * smoothstep(uPen.y, uPen.y + uPen.z, min(when.b, uPen.x)) * step(when.b, uPen.x + 0.003);
      vec3 sunk = mix(vec3(0.01, 0.017, 0.056), vec3(0.022, 0.035, 0.09), clamp(quick.b * 1.5 - 0.35 + 0.35 * (1.0 - line.a), 0.0, 1.0));
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(sunk, vec3(0.006, 0.009, 0.026), wet), laid * 0.97);
      roughnessFactor = mix(mix(roughnessFactor, 0.72, laid), 0.05, smoothstep(0.15, 0.7, wet));
      // How the bead of it slopes is read off the picture: the screen's own differences come in
      // twos, and would sparkle.
      vec2 near = max(1.0 / vec2(textureSize(uWet, 0)), 0.4 * fwidth(on));
      vec2 slope = vec2(texture2D(uWet, on + vec2(near.x, 0.0)).a - texture2D(uWet, on - vec2(near.x, 0.0)).a, texture2D(uWet, on - vec2(0.0, near.y)).a - texture2D(uWet, on + vec2(0.0, near.y)).a);
      slope *= 0.5 * 0.007 * wet / (near * uWetSheet.zw);
      normal = normalize(normal - (viewMatrix * vec4(slope.x * vec3(${Math.cos(r.P.turn).toFixed(4)}, 0.0, ${(-Math.sin(r.P.turn)).toFixed(4)}) + slope.y * vec3(${Math.sin(r.P.turn).toFixed(4)}, 0.0, ${Math.cos(r.P.turn).toFixed(4)}), 0.0)).xyz);
      // (It shines on its shoulders. All over, it would look like a gap in the line.)
      shines = smoothstep(0.2, 0.8, wet) * smoothstep(0.2, 0.6, line.a) * mix(0.3, 1.0, smoothstep(0.12, 0.5, length(slope)));
      inky = max(inky, laid);
    }
  }
`,after:ab,uniforms:{...aE,...ax,uPen:aD}});for(let a of[-1,1].map(a=>{let b=a=>5e-4+(r.P.wide-5e-4)*a**1.35,c=a=>(a-.5)*r.P.high;return A(Y(64,44,(d,e)=>(0,r.l)(a*b(d),c(e)),(d,e)=>[a*b(d),c(e)],a<0))}))ar(a,aF);let aG=(c=f.K,g=0x135296a,h=()=>(g=1664525*g+0x3c6ef35f>>>0)/0x100000000,i=function(a){let{texture:b,pen:c,wide:d,high:e}=I(2048,2048),f=[["Byggvare","Fredrikstad"],["Drivstoff","Sarpsborg"]],g=[[["Skruer 4x40","189,00"],["Silikon","129,00"],["Fliskryss","79,00"],["Hansker","149,00"],["Fugemasse","238,00"]],[["Diesel 41 l","817,00"],["Spylevæske","89,00"],["Kaffe","35,00"],["Bompenger","62,00"]]];return J(()=>{c.fillStyle="#ffffff",c.fillRect(0,0,d,e);for(let a=0;a<3;a++)for(let b=0;b<2;b++){c.save(),c.translate(a*Q[0],b*Q[1]),c.fillStyle=0===a?"#fbfaf4":1===a?"#ffffff":"#eef3ff",c.fillRect(0,0,...Q);let d="#1b2130",e=(b,e,f,g,h=500,i=d,j="left")=>{c.font=`${h} ${g}px "Courier New", ui-monospace, monospace`,a&&(c.font=`${h} ${g}px Arial, system-ui, sans-serif`),c.fillStyle=i,c.textAlign=j,c.fillText(b,e,f)},h=(a,b=3,e=d)=>{c.fillStyle=e,c.fillRect(54,a,Q[0]-108,b)},i=Q[0]-54;if(0===a){e(f[b][0].toUpperCase(),Q[0]/2,100,62,700,d,"center"),e(f[b][1],Q[0]/2,152,38,500,d,"center"),e(b?"14.11.2026":"03.12.2026",54,232,38),h(262);let a=0;g[b].forEach(([b,c],f)=>{e(b,54,330+66*f,42),e(c,i,330+66*f,42,500,d,"right"),a+=parseFloat(c.replace(",","."))}),h(690),e("SUM",54,764,62,700),e(`${a.toFixed(2).replace(".",",")}`,i,764,62,700,d,"right"),e("Herav mva 25 %",54,826,34);for(let a=54,e=0;a<i-8;e++){let f=3+(7*e+3*b)%5*2;c.fillStyle=d,c.fillRect(a,872,f,96),a+=f+5+5*e%4*2}}else if(1===a){c.fillStyle=b?"#1f4fd8":"#3b4252",c.fillRect(0,0,Q[0],26),e("Faktura",54,128,76,700),e(b?"Nr. 2041":"Nr. 1187",i,122,36,500,"#5a6475","right");for(let a=0;a<3;a++)c.fillStyle="#c3cad6",c.fillRect(54,184+36*a,220-36*a,13);h(326,3);for(let a=0;a<6;a++)c.fillStyle="#9aa4b5",c.fillRect(54,368+62*a,240+(53*a+31*b)%130,15),e(`${(731*a+480+260*b)%4200+300},00`,i,386+62*a,32,500,d,"right");h(760,3),e("Å betale",54,826,42,700),e(b?"18 420,00":"9 865,00",i,826,46,700,d,"right"),e(b?"Forfall 15.01.2027":"Forfall 28.12.2026",54,892,34,500,b?"#5a6475":"#b3261e")}else e("Timeliste",54,118,70,700),e(b?"Uke 50":"Uke 49",i,114,38,500,"#5a6475","right"),["Man","Tir","Ons","Tor","Fre"].forEach((a,d)=>{let f=190+128*d;h(f,2,"#aeb9ce"),e(a,54,f+76,42,600),e(["7,5","8","7,5","9","6"][(d+2*b)%5],250,f+78,52,500,"#1f3f9e"),c.fillStyle="#c3cde0",c.fillRect(370,f+58,150+(47*d+20*b)%100,14)}),h(830,3),e("Sum",54,902,46,700),e(b?"38,5":"38",250,904,54,700,"#1f3f9e");c.restore()}b.needsUpdate=!0,a()}),b}(c),j=(0,n.R)("matte",{map:i,side:l.Vs,roughness:.9}),k=N.map((a,b)=>Array.from({length:2},(c,d)=>(function({wide:a,high:b},c,d){let[e,f]=[10,16],g=new l.CQ(a,b,e,f).rotateX(-Math.PI/2),{position:h,uv:i}=g.attributes;for(let e=0;e<h.count;e++){let[f,g]=[h.getX(e)/a,h.getZ(e)/b];h.setY(e,.075*(2*f)**2*(.4+.6*Math.sin(3*g+d))+.05*Math.max(0,2*g)**3+.03*Math.cos(7*g+c)),i.setXY(e,(c+.004+.992*i.getX(e))*Q[0]/2048,1-(d+.003+(1-i.getY(e))*.994)/2)}return g.computeVertexNormals(),A(g)})(a,b,d))),o=[0,0,0],[...t=Array.from({length:m=b?27:39},(a,b)=>{let c=b%3,d=N[c],e=ar(k[c][b%2],j,{culled:!1}),[f,g]=[0,0];for(let a=0;a<60&&([f,g]=[-7.2+8*h(),.15+2.9*h()],!R.every(([a,b,c])=>Math.hypot(f-a,g-b)>c));a++);return{mesh:e,k:c,mess:{at:new l.cE(f,.055+.0085*b,g),turn:(h()-.5)*3.4},arc:.9+1.1*h(),roll:(h()-.5)*2.4,tip:(h()-.5)*1.8,jitter:[(h()-.5)*.045,(h()-.5)*.05,(h()-.5)*.05],order:0,neat:null,kind:d}})].reverse().forEach((a,b)=>{a.order=b/(m-1);let{pile:c,turn:d}=a.kind;a.neat={at:new l.cE(c[0]+a.jitter[0],.012+.017*o[a.k]++,c[1]+a.jitter[1]),turn:d+a.jitter[2]}}),u=null,(v=a=>{let b=Math.min(1.73,Math.max(.61,a));if(b!==u){for(let{mesh:a,mess:c,neat:d,order:e,arc:f,roll:g,tip:h}of(u=b,t)){let i=O((b-(.62+e*(1.1-.36)))/.36),j=P(i),k=Math.sin(Math.PI*i);a.position.lerpVectors(c.at,d.at,j),a.position.y+=k*f,a.rotation.set(h*k,c.turn+(d.turn-c.turn)*j,g*k,"YXZ"),a.scale.y=1-.86*j}(0,f.a)()}})(0),{move:v,dispose:()=>i.dispose()});ap.push(aG);let aH=new l.C9;aH.position.set(...s.u.shade),aH.rotation.x=s.u.tilt,F.add(aH);let aI={out:A(Z(0,!1)),in2:A(Z(.05,!0)),rim:(()=>{let[a,b]=[s.u.long/2,s.u.deep/2],c=a=>Math.sign(a)*Math.abs(a)**.62,d=[[-.05,.004],[-.046,-.01],[-.034,-.018],[-.018,-.018],[-.004,-.01],[0,.004]].map(([d,e])=>Array.from({length:112},(f,g)=>{let h=g/112*U;return[(a+d)*c(Math.cos(h)),e,(b+d)*c(Math.sin(h))]}));return A((0,T.d)(d,{closed:!0,fine:1,flip:!0}))})(),tube:A(new l.aQ(.085,1.15,10,28).rotateZ(Math.PI/2))},aJ=(a,b={})=>z("shade",{...b},{head:ah,own:ai,after:aj,vertexHead:"varying vec3 vOwn;",vertex:"vOwn = position;",uniforms:{uGrit:{value:as},uTube:{value:new l.cE(s.m[1]-s.u.shade[1],0,.5)},uSide:{value:a}}});ar(aI.out,aJ(0),{into:aH,casts:!1}),ar(aI.in2,aJ(1),{into:aH,casts:!1}),ar(aI.rim,aJ(2,{side:l.Vs}),{into:aH,casts:!1}),ar(aI.tube,(0,n.R)("matte",{emissive:"#fff0d2",emissiveIntensity:5}),{into:aH,casts:!1}).position.y=s.m[1]-s.u.shade[1];let aK=new l.C9;F.add(aK),ar(function(){let a=(0,T.I)(),b={color:"#e0bd62",metal:1,rough:.16},c={color:"#0a0a0c",rough:.07,sides:64},d=[[.001,.045],[.008,.05]];d.push([.014,.08],[.024,.17],[.032,.25],[.034,.34]),a.lathe(d,{color:"#0b0b0c",rough:.32,sides:28,scale:[1.12,1,.8],at:[0,0,-.012]}),a.ball(.0072,{color:"#d9d9d6",metal:1,rough:.2,detail:2,at:[0,.004,-.0015]}),a.lathe([[.04,.3],[.046,.262],[.052,.256],[.058,.262],[.0595,.28],[.058,.32],[.0575,.4],[.061,.48],[.067,.54],[.068,.552]],c),a.lathe([[.066,.55],[.0725,.553],[.074,.561],[.0725,.569],[.066,.572]],{...b,sides:64});for(let b=0;b<5;b++)a.lathe([[.066,.574+.0095*b],[.0705,.577+.0095*b],[.066,.5815+.0095*b]],c);return a.lathe([[.066,.622],[.0785,.624],[.0825,.63],[.086,.7],[.0885,.82],[.0885,.96],[.0855,1.12],[.079,1.28],[.0735,1.375]],c),a.lathe([[.072,1.374],[.078,1.377],[.0795,1.388],[.078,1.399],[.0715,1.402]],{...b,sides:64}),a.lathe([[.071,1.401],[.07,1.43],[.062,1.47],[.046,1.503],[.026,1.518],[.001,1.522]],c),a.geometry()}(),at,{into:aK,casts:!1}),ar((w=Array.from({length:41},(a,b)=>{let c=b/40,d=.0035+.0585*Math.sin(Math.PI/2*Math.min(1,c/.6))**1.35*(1-.24*V(.62,1,c));return Array.from({length:21},(a,b)=>{let e=(b/10-1)*d,f=.09+(.056-.09)*V(.1,.8,c);return[e,.33*c,.047*V(-.25,1,c)**1.2-.006-(f-Math.sqrt(Math.max(0,f*f-e*e)))]})}),A((0,T.d)(w,{fine:1,thick:.0045}))),z("nib",{side:l.Vs},{head:ak,own:al,vertexHead:"varying vec3 vOwn;",vertex:"vOwn = position;",uniforms:{uGrit:{value:as}}}),{into:aK,casts:!1});let aL=ar((y=(0,T.I)(),B={color:"#e0bd62",metal:1,rough:.16},y.group({turn:[0,0,-Math.PI/2]},()=>{y.lathe([[.079,.03],[.084,0],[.094,.001],[.0975,.01],[.098,.05]],{color:"#0a0a0c",rough:.07,sides:64}),y.lathe([[.097,.05],[.101,.053],[.102,.075],[.102,.1],[.101,.118],[.097,.121]],{...B,sides:64}),y.lathe([[.0975,.122],[.0985,.3],[.097,.5],[.0925,.62]],{color:"#0a0a0c",rough:.07,sides:64}),y.lathe([[.092,.62],[.0965,.623],[.0965,.64],[.092,.643]],{...B,sides:64}),y.lathe([[.091,.643],[.087,.68],[.072,.715],[.045,.738],[.001,.745]],{color:"#0a0a0c",rough:.07,sides:64})}),C=Array.from({length:22},(a,b)=>{let c=b/21,d=.017+.009*(1-c)+.012*Math.exp(-(((c-.96)/.05)**2)),e=.112+.016*Math.sin(c*Math.PI)-.012*V(.8,1,c)+.012*V(.93,1,c);return[-1,-.8,0,.8,1].map(a=>[.634-.44*c,e-.004*Math.abs(a)**3,a*d])}),y.skin(C,{...B,fine:[1,1],thick:.008,flip:!0}),y.geometry()),at);aL.position.set(-1.05,s.z.high+.102,-.42),aL.rotation.set(-.5,.2,0,"YXZ"),ar(function(){let{wide:a,high:b}=s.l,c=W(a,a,.075,6),d=c.flatMap((a,b)=>{let d=c[(b+1)%c.length],e=Math.hypot(d[0]-a[0],d[1]-a[1])>.1?10:1;return Array.from({length:e},(b,c)=>a.map((a,b)=>a+(d[b]-a)*(c/e)))}),e=[[-.04,.002],[-.012,.006],[0,.022],[0,.29],[-.01,.32],[-.045,.352]].map(([a,b])=>d.map(([c,d,e,f])=>[c+e*a,b,d+f*a]));for(let[a,c]of[[.35,.385],[.7,.43],[.92,.468],[1,b-.012]])e.push(d.map(([b,d,e,f])=>{let g=Math.atan2(d,b),[h,i]=[b-.045*e,d-.045*f];return[h+(.262*Math.cos(g)-h)*a,c,i+(.262*Math.sin(g)-i)*a]}));return A((0,T.d)(e,{closed:!0,fine:1,caps:!0}).translate(s.l.at[0],0,s.l.at[2]))}(),new l.Zg({uniforms:{uFigure:{value:au},uTop:{value:aw}},vertexShader:an.vertex,fragmentShader:an.fragment}),{casts:!1}).receiveShadow=!1,ar(A(new l.x5(.93*s.q.radius,64).rotateX(-Math.PI/2)),z("coffee",{},{head:`varying vec3 vOwn;
uniform sampler2D uGrit;
${D}`,vertexHead:"varying vec3 vOwn;",vertex:"vOwn = position;",uniforms:{uGrit:{value:as}},own:`float r = length(vOwn.xz) / ${(.93*s.q.radius).toFixed(3)}; vec4 foam = texture2D(uGrit, vOwn.xz * 0.9), froth = texture2D(uGrit, vOwn.xz * 1.7 + 0.4);
      // Nearly black, amber where it thins against the cup, and a few bubbles gone to one side.
      diffuseColor.rgb = mix(vec3(0.016, 0.0065, 0.003), vec3(0.25, 0.098, 0.026), smoothstep(0.84, 1.0, r + 0.12 * (foam.g - 0.5)));
      float bubbles = froth.a * smoothstep(0.62, 0.95, r + 0.2 * dot(normalize(vOwn.xz + 1e-4), vec2(-0.7, 0.7)) - 0.1);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.25, 0.12), 0.8 * bubbles);
      roughnessFactor = 0.95;`,after:"vec3 look = normalize(journeyAt - cameraPosition); outgoingLight += room(journeyAt, reflect(look, normalize(vec3(0.03 * (foam.r - 0.5), 1.0, 0.03 * (foam.g - 0.5)))), 0.18) * (0.03 + 0.97 * pow(1.0 - clamp(-look.y, 0.0, 1.0), 5.0));"}),{casts:!1}).position.set(s.q.at[0],s.q.at[1]+s.q.coffee,s.q.at[2]);let aM=ar(new l.CQ(1.5,2.3).translate(0,1.15,0),new l.Zg({uniforms:{uGrit:{value:as},uSeconds:n.M},vertexShader:am.vertex,fragmentShader:am.fragment,side:l.Vs,...ao}),{casts:!1,culled:!1});aM.receiveShadow=!1,aM.position.set(s.q.at[0],s.q.at[1]+s.q.coffee+.04,s.q.at[2]),aM.layers.set(+!b);let aN=p.SPINES.filter(({name:a})=>a.title),aO=function(a,b){let{texture:c,wide:d,high:e,pen:f}=I(2048,1024),g=e/a.length,h=(a,b,c)=>{for(let d=0;d<8;d++){f.save(),f.translate(a,b),f.rotate(d/8*Math.PI*2),f.beginPath();let e=d%2?.62*c:c;f.moveTo(0,-(.14*c)),f.bezierCurveTo(.34*e,-(.42*e),.2*e,-(.8*e),0,-e),f.bezierCurveTo(-(.2*e),-(.8*e),-(.34*e),-(.42*e),0,-(.14*c)),f.fill(),f.restore()}f.beginPath(),f.arc(a,b,.1*c,0,7),f.fill()};return J(()=>{f.clearRect(0,0,d,e),f.fillStyle=f.strokeStyle="#ffffff",f.textAlign="center",f.textBaseline="middle",a.forEach(({long:a,cords:b,name:c},e)=>{let i=e*g,j=b=>(b/a+.5)*d,k=[-a/2+.03,...b,a/2-.03];for(let a=0;a<k.length-1;a++){let[b,d]=[j(k[a]+.052),j(k[a+1]-.052)],e=(b+d)/2;for(let[a,c]of(f.lineWidth=5,f.strokeRect(b,i+26,d-b,g-52),f.lineWidth=2,f.strokeRect(b+11,i+37,d-b-22,g-74),[[b+22,i+48],[d-22,i+48],[b+22,i+g-48],[d-22,i+g-48]]))f.beginPath(),f.arc(a,c,5,0,7),f.fill();let l=1===a?c.title:a===k.length-3?c.by:null;if(l){let c=74,h=l.length>9&&l.includes(" ")?[l.slice(0,l.lastIndexOf(" ")),l.slice(l.lastIndexOf(" ")+1)]:[l];do c-=2,f.font=`${1===a?"600":"italic 500"} ${c}px ${H()}`;while(Math.max(...h.map(a=>f.measureText(a).width))>d-b-46&&c>20)h.forEach((a,b)=>f.fillText(a,e,i+g/2+(b-(h.length-1)/2)*c*1.02+3))}else h(e,i+g/2,Math.min(.3*g,(d-b)*.36))}}),c.needsUpdate=!0,b()}),c}(aN,f.K);ap.push(aO),ar((d=p.SPINES,e=aN.length,E=(0,T.I)({mapped:!0}),d.forEach(({at:a,turn:b,long:c,thick:d,cords:f,out:g,row:h,steps:i})=>{let j=a=>f.reduce((b,c)=>Math.max(b,Math.exp(-(Math.abs((a-c)/.036)**3))),0),k=Y(i,10,(a,b)=>{let e=(a-.5)*(c-.02),f=(.2+.6*(1-b))*Math.PI;return[e,d/2-Math.cos(f)*(d/2+.006+.008*j(e)),-.06+(.0625+g+.032*j(e))*Math.sin(f)**.72]},(a,b)=>[a,1-(h+b)/e]);E.add(k,{at:a,turn:b,color:"#ecc568",metal:1,rough:.24})}),E.geometry()),z("gilt",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1},{head:"uniform sampler2D uGilt;\nuniform sampler2D uGrit;\nvarying vec2 vPage;",vertexHead:"varying vec2 vPage;",vertex:"vPage = uv;",uniforms:{uGilt:{value:aO},uGrit:{value:as}},own:"vec4 rub = texture2D(uGrit, vPage * vec2(3.0, 1.6)); diffuseColor.a = texture2D(uGilt, vPage).a * (1.0 - smoothstep(0.5, 0.86, rub.g * 0.6 + rub.b * 0.5)) * (0.75 + 0.25 * rub.r);"}),{casts:!1});let aP=aq(function(a){let[b,c]=[2048,820],d=function(){let a,b=(a=77,()=>{let b=Math.imul((a=a+0x6d2b79f5>>>0)^a>>>15,1|a);return(((b^=b+Math.imul(b^b>>>7,61|b))^b>>>14)>>>0)/0x100000000}),c=[],d={gold:[1,.72,.3],cream:[1,.88,.62],white:[.72,.9,1],aqua:[.16,.74,.8],leaf:[.12,.76,.42]},e=(a,b,e,f,g=1)=>c.push([a,b,.0215*g,...d[e].map(a=>a*f)]),f=(a,c,d,f,g,h,i)=>{for(let j=0;j<g;j++){let k=(j+.5*b())/g;e(a+(d-a)*k**1.25+(b()-.5)*.02,c+(f-c)*k**1.25+(b()-.5)*.012,h[Math.floor(b()*h.length)],i*(.45+.75*b()),.85+.25*b())}};f(-1.2,.02,-.2,.1,17,["gold","gold","cream"],.75),f(-.42,-.03,.34,.16,20,["gold","cream","gold","white"],1.15),f(.1,0,1.3,.07,24,["cream","gold","white","aqua"],.8),f(-.9,.12,.1,.21,12,["gold","gold","aqua"],.42),f(.3,.13,1.1,.22,11,["gold","aqua","gold"],.42);for(let a=0;a<30;a++)e(-1.3+2.6*b(),0+b()**1.6*.2,["gold","gold","leaf","aqua"][Math.floor(4*b())],.14+.4*b(),.8+.35*b());for(let[a,b,c,d]of[[-.31,.035,"leaf",.9],[-.18,.02,"aqua",.9],[.23,.06,"aqua",1.1],[.05,.118,"leaf",.8],[.52,.035,"leaf",.8],[.71,.09,"aqua",.8],[-.62,.075,"aqua",.7],[.36,.1,"white",1]])e(a,b,c,d,1.1);return c}(),e=new l.Kx;e.setAttribute("position",new l.ki([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("aPlace",new l.VZ(new Float32Array(d.flatMap(([a,b,c])=>[a,b,c])),3)),e.setAttribute("aTint",new l.VZ(new Float32Array(d.flatMap(a=>a.slice(3))),3)),e.instanceCount=d.length;let f=new l.or({glslVersion:l.n,transparent:!0,depthTest:!1,depthWrite:!1,blending:l.UM,blendSrc:l.Vt,blendDst:l.Vt,uniforms:{uView:{value:new l.$i(...S)}},vertexShader:`
      in vec3 position; in vec3 aPlace; in vec3 aTint; uniform vec4 uView; out vec2 vAt; out vec3 vTint;
      void main() { vAt = position.xy * 1.15; vTint = aTint; vec2 on = (aPlace.xy + vAt * aPlace.z - uView.xy) / uView.zw; gl_Position = vec4(on * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`
      precision highp float; in vec2 vAt; in vec3 vTint; out vec4 outColor;
      void main() { float r = length(vAt); float disc = 1.0 - smoothstep(0.93, 1.05, r); outColor = vec4(vTint * disc * (0.62 + 0.38 * smoothstep(0.55, 0.96, r)), 0.0); }`});return x(a,b,c,`
    uniform vec4 uView;
    void main() {
      vec2 at = uView.xy + vAt * uView.zw;
      // The last of the light, low and to the right; hills in front of it, and nearer ones darker.
      vec3 sky = mix(vec3(0.085, 0.2, 0.3), vec3(0.012, 0.032, 0.068), smoothstep(0.02, 0.62, at.y));
      sky += vec3(0.06, 0.1, 0.1) * exp(-pow((at.x - 0.35) / 0.8, 2.0)) * exp(-pow(max(at.y, 0.0) / 0.16, 2.0));
      vec2 free = vec2(4096.0);
      sky *= 0.86 + 0.34 * heaped(vec2(at.x * 1.4 + 3.0, at.y * 4.5), free, 3.0);
      float far = 0.2 + 0.07 * sin(at.x * 2.1 + 0.4) + 0.03 * sin(at.x * 5.3 + 2.0);
      float near = 0.055 + 0.05 * sin(at.x * 1.7 + 2.4) + 0.02 * sin(at.x * 6.1);
      vec3 col = mix(sky, vec3(0.016, 0.043, 0.064), 1.0 - smoothstep(far - 0.03, far + 0.03, at.y));
      col = mix(col, vec3(0.008, 0.022, 0.034), 1.0 - smoothstep(near - 0.045, near + 0.045, at.y));
      outColor = vec4(col, 1.0);
    }`,{type:l.HN,mips:!0,over:new l.kE(e,f),uniforms:{uView:{value:new l.$i(...S)}}})}(a)).texture,[aQ,aR]=[!1,!0].map(b=>aq(x(a,2048,2048,`
  void main() {
    vec4 best = vec4(0.5, 0.5, 0.0, 0.0);
    for (int layer = 0; layer < 3; layer++) {
      float f = float(layer);
      ${b?"float grid = layer == 0 ? 46.0 : layer == 1 ? 71.0 : 112.0, there = layer == 0 ? 0.26 : layer == 1 ? 0.3 : 0.34;":"float grid = layer == 0 ? 11.0 : layer == 1 ? 17.0 : 27.0, there = layer == 0 ? 0.13 : layer == 1 ? 0.12 : 0.12;"}
      f += ${b?"3.0":"0.0"};
      vec2 p = vAt * grid, i = floor(p);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 cell = i + vec2(x, y), key = mod(cell, grid);
        vec2 own = dice(key, 3.0 + f * 5.0), more = dice(key, 4.0 + f * 5.0);
        if (dice(key, 5.0 + f * 5.0).x > there) continue;
        float r = 0.13 + 0.2 * more.x * more.x;
        vec2 d = p - cell - mix(vec2(r), vec2(1.0 - r), own);
        // None is quite round: the wet glass holds some of its edge, and its weight draws it down.
        float a = atan(d.y, d.x);
        float uneven = 1.0 + 0.09 * sin(a * 2.0 + more.y * 6.3) + 0.06 * sin(a * 3.0 + own.x * 6.3);
        d.y *= d.y > 0.0 ? 0.84 : 1.04;
        float off = length(d) / (r * uneven);
        if (off < 1.0) {
          float in2 = 1.0 - smoothstep(0.9, 1.0, off);
          if (in2 >= best.z) best = vec4(d / (r * uneven) * 0.5 + 0.5, in2, off);
        }
      }
    }
    outColor = best;
  }`,{repeat:!0})).texture),aS={value:0};ar(new l.CQ(s.b.to-s.b.from,s.b.top-s.b.sill).translate((s.b.from+s.b.to)/2,(s.b.top+s.b.sill)/2,s.b.z),function(a,b,c,d,e){let[f,,g]=s.u.shade;return new l.Zg({uniforms:{uTown:{value:a},uBeads:{value:b},uMist:{value:c},uGrit:{value:d},uSeconds:n.M,uDawn:e,uView:{value:new l.$i(...S)},uShade:{value:new l.$i(f,s.u.shade[1],2*s.b.z-g,s.u.high)},uLong:{value:s.u.long/2}},vertexShader:`
      varying vec3 vPane;
      void main() { vPane = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vPane, 1.0); }`,fragmentShader:`
      uniform sampler2D uTown;
      uniform sampler2D uBeads;
      uniform sampler2D uMist;
      uniform sampler2D uGrit;
      uniform float uSeconds;
      uniform float uDawn; // 0 kveld, 1 morgen
      uniform vec4 uView;
      uniform vec4 uShade;
      uniform float uLong;
      varying vec3 vPane;
      vec3 town(vec2 look, float lod) {
        vec3 night = textureLod(uTown, clamp((look - uView.xy) / uView.zw, 0.002, 0.998), lod).rgb;
        // Morgenen: lys lav himmel over de samme aasene, og byens lys er slukket.
        float far = 0.2 + 0.07 * sin(look.x * 2.1 + 0.4) + 0.03 * sin(look.x * 5.3 + 2.0);
        float soft = 0.03 + 0.012 * lod;
        vec3 sky = mix(vec3(1.0, 0.74, 0.5), vec3(0.3, 0.52, 0.86), smoothstep(0.08, 0.62, look.y));
        sky += vec3(0.5, 0.28, 0.1) * exp(-pow((look.x - 0.35) / 0.5, 2.0)) * exp(-pow((look.y - 0.24) / 0.2, 2.0));
        vec3 day = mix(sky, vec3(0.13, 0.2, 0.33), 1.0 - smoothstep(far - soft, far + soft, look.y));
        return mix(night, day, uDawn);
      }
      vec2 pick(vec2 cell, float seed) {
        uvec2 v = uvec2(ivec2(cell) + ivec2(4096 + int(seed) * 57, 4096 + int(seed) * 131));
        v = v * 1664525u + 1013904223u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= v >> 16u; v.x += v.y * 1664525u; v.y += v.x * 1664525u;
        return vec2(v ^ (v >> 16u)) / 4294967295.0;
      }
      // One column of a sheet of glass and the drop that runs down it: it hangs, gathers, runs a way
      // and hangs again. Gives which way the water faces, how much of it there is, and how clear the
      // drop has wiped the glass behind it.
      vec4 runs(vec2 p, float wide, float seed, out float wiped) {
        wiped = 0.0;
        float column = floor(p.x / wide);
        vec4 found = vec4(0.0);
        for (int side = -1; side <= 1; side++) {
          float which = column + float(side);
          vec2 own = pick(vec2(which, seed), 1.0), more = pick(vec2(which, seed), 2.0);
          float takes = 17.0 + 22.0 * own.x;
          float clock = uSeconds / takes + own.y * 7.0;
          float turn = floor(clock), t = clock - turn;
          vec2 now = pick(vec2(which, turn), 3.0 + seed);
          if (now.y < 0.24) continue;
          const float HIGH = 9.4;
          // Four falls and four rests.
          float step4 = t * 4.0, fall = floor(step4), part = step4 - fall;
          float gone = (fall + smoothstep(0.35 + 0.3 * more.x, 1.0, part)) / 4.0;
          float y = 9.8 - gone * HIGH - 0.02 * part;
          float hurry = smoothstep(0.35 + 0.3 * more.x, 0.7, part) * (1.0 - smoothstep(0.75, 1.0, part));
          float x = (which + 0.24 + 0.52 * now.x) * wide;
          float wander = 0.05 * sin(p.y * 1.9 + own.x * 40.0) + 0.02 * sin(p.y * 5.3 + own.y * 50.0);
          float r = 0.052 + 0.03 * more.y;
          vec2 d = vec2(p.x - x - wander, p.y - y);
          vec2 shape = vec2(d.x, d.y > 0.0 ? d.y / (1.35 + 1.9 * hurry) : d.y) / r;
          float off = length(shape);
          float head = 1.0 - smoothstep(0.9, 1.0, off);
          if (head > found.z) found = vec4(shape, head, off);
          // Its trail: glass wiped clear, and small drops left hanging in it.
          float above = step(0.0, d.y) * (1.0 - smoothstep(0.0, 3.6, d.y));
          float path = (1.0 - smoothstep(r * 0.55, r * 0.95, abs(d.x))) * above;
          wiped = max(wiped, path);
          float every = 0.15 + 0.08 * own.x;
          float row = floor(p.y / every);
          vec2 left = pick(vec2(which, row), 9.0 + seed);
          float small = r * (0.2 + 0.34 * left.x) * smoothstep(0.0, 0.25, d.y) * (1.0 - smoothstep(1.4, 3.4, d.y));
          vec2 e = vec2(d.x - (left.y - 0.5) * r * 0.5, p.y - (row + 0.5) * every);
          if (small > 0.002) {
            float near = length(e) / small;
            float bead = 1.0 - smoothstep(0.88, 1.0, near);
            if (bead > found.z) found = vec4(e / small, bead, near);
          }
        }
        return found;
      }
      void main() {
        vec3 way = normalize(vPane - cameraPosition);
        vec2 look = way.xy / max(-way.z, 0.05);
        vec2 p = vPane.xy;
        float px = max(length(dFdx(vPane)), length(dFdy(vPane)));

        // The bare glass: the town, softened by a breath of damp that lies thickest low on each pane.
        float damp = (0.42 + 0.6 * (1.0 - smoothstep(0.0, 0.95, (p.y - ${s.b.sill.toFixed(2)}) / 2.6))) * (0.45 + 0.8 * texture2D(uGrit, p * 0.11).r);
        float wipedA, wipedB;
        vec4 one = runs(p, 0.62, 1.0, wipedA);
        vec4 two = runs(p + vec2(0.27, 3.1), 0.43, 2.0, wipedB);
        float wiped = max(wipedA, wipedB);
        damp *= 1.0 - wiped;
        vec3 seen = mix(town(look, 0.0), town(look, 5.4) * 0.95 + vec3(0.008, 0.024, 0.032), clamp(damp, 0.0, 0.75));

        // What hangs on it, less where a drop has run.
        vec2 tile = p / 3.40;
        float dry = 1.0 - smoothstep(0.1, 0.5, wiped);
        vec4 hang = texture2D(uBeads, tile);
        vec4 drop = vec4(hang.xy * 2.0 - 1.0, hang.z * dry, hang.w);
        vec4 tiny = texture2D(uMist, tile * 1.31 + 0.2);
        tiny.z *= dry * (1.0 - smoothstep(0.0022, 0.0055, px));
        if (tiny.z > drop.z) drop = vec4(tiny.xy * 2.0 - 1.0, tiny.zw);
        if (one.z > drop.z) drop = one;
        if (two.z > drop.z) drop = two;

        // A drop is a small strong lens: it holds the whole view, upside down.
        float lens = smoothstep(0.0, 0.6, drop.w);
        vec2 upside = vec2(look.x * 0.4, 0.13) - drop.xy * vec2(0.62, 0.34) * (0.7 + 0.5 * drop.w * drop.w);
        float lod = clamp(log2(0.5 * 2048.0 / 3.0 * px / 0.05), 0.0, 7.0);
        vec3 held = town(upside, lod) * 1.25;
        // Toward its edge it turns the dark of the room into view, thinly, and at its head the lamp shows.
        held *= 1.0 - 0.82 * smoothstep(0.72, 1.0, drop.w);
        held += vec3(0.03, 0.055, 0.07) * (0.5 + 0.5 * drop.y) * (1.0 - smoothstep(0.6, 1.0, drop.w));
        vec2 lit = drop.xy - vec2(clamp((uShade.x - p.x) * 0.12, -0.45, 0.45), 0.42);
        held += vec3(1.0, 0.94, 0.78) * 1.5 * (1.0 - smoothstep(0.06, 0.16, length(lit * vec2(1.0, 1.4)))) * (1.0 - smoothstep(0.0022, 0.005, px));
        // From across the room a drop is too small to look into: it only keeps back the light behind it.
        held = mix(held, seen * (0.5 + 0.35 * drop.w), smoothstep(0.003, 0.0085, px));
        vec3 all = mix(seen, held, drop.z);

        // The lamp gives itself back in the pane, faintly, and soft: it stands as far behind the
        // glass as the lamp does before it.
        vec3 there = cameraPosition + way * ((uShade.z - cameraPosition.z) / min(way.z, -0.001));
        vec2 q = vec2((there.x - uShade.x) / uLong, (there.y - uShade.y) / uShade.w);
        float glass = (1.0 - smoothstep(0.7, 1.16, pow(pow(abs(q.x), 2.6) + pow(max(q.y, 0.0), 2.2), 0.42))) * smoothstep(-0.12, 0.12, q.y);
        float foot = exp(-pow(q.y / 0.1, 2.0)) * (1.0 - smoothstep(0.72, 1.06, abs(q.x)));
        all += (vec3(0.02, 0.1, 0.36) * glass * exp(-q.x * q.x * 1.6) + vec3(0.42, 0.42, 0.33) * foot) * 0.3 * (1.0 - 0.7 * drop.z);

        gl_FragColor = vec4(all, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}(aP,aQ,aR,as,aS),{casts:!1}).receiveShadow=!1;let aT=new l.C9;aT.position.set(...s.U.at),aT.rotation.y=s.U.turn,F.add(aT);let aU=new l.C9;aU.position.set(0,s.U.high+.004,-s.U.deep/2),aT.add(aU),ar(function(){let{wide:a,deep:b,lid:c}=s.U,d=(0,T.I)(),e={color:"#b2b6ba",metal:1,rough:.38,is:"cast",size:.7,bump:.12},f=[[-.014,0],[-.002,.004],[0,.014],[0,c-.016],[-.005,c-.005],[-.018,c]];d.skin(f.map(([c,d])=>W(a,b,.13,10).map(([a,e,f,g])=>[a+f*c,d,e+g*c+b/2])),{...e,closed:!0,fine:1});let g=(c,e,f,g)=>{let h=W(a-2*f,b-2*f,.13-f,10),i=[];h.forEach(([a,d],f)=>{let[g,j]=h[(f+1)%h.length];i.push(0,c,b/2,...e?[g,c,j+b/2,a,c,d+b/2]:[a,c,d+b/2,g,c,j+b/2])});let j=new l.ld().setAttribute("position",new l.ki(i,3));j.computeVertexNormals(),d.add(j,g)};return g(c,!0,.018,e),g(0,!1,.014,{color:"#08090a",rough:.12}),d.geometry()}(),at,{into:aU});let aV=function(a){let{texture:b,wide:c,high:d,pen:e}=I(1280,800),f=0,g=-1,h=(a,b,c,d,f,g)=>{e.font=`${f} ${d}px ${H()}`,e.fillStyle=g,e.fillText(a,b,c)},i=(a,b,c,d,f,g)=>{e.beginPath(),e.roundRect(a,b,c,d,f),e.fillStyle=g,e.fill()},j=()=>{e.textBaseline="alphabetic",e.fillStyle="#e4e8ef",e.fillRect(0,0,c,d),e.fillStyle="#0e1117",e.fillRect(0,0,c,76),h("Innboks",48,50,32,700,"#ffffff"),h("1 ny henvendelse",1e3,49,26,500,"#7aa2ff"),i(48,108,1184,214,16,"#ffffff"),h("Anne",80,158,30,700,"#14181f"),h("Nytt bad i februar?",172,158,30,500,"#4c5666"),K.forEach((a,b)=>h(a,80,208+40*b,30,400,"#14181f")),i(48,350,1184,410,16,"#ffffff"),i(48,350,10,410,5,"#1f4fd8"),h("Svarutkast fra AI",92,402,28,700,"#1f4fd8");let g=Math.round(f*M);L.forEach((a,b)=>{let c=a.slice(0,Math.max(0,g));g-=a.length;let d=450+34*b;h(c,92,d,30,400,"#14181f"),g<0&&c.length+g+(a.length-c.length)>=0&&c.length<a.length&&(e.fillStyle="#1f4fd8",e.fillRect(96+e.measureText(c).width,d-25,4,32),g=-1e6)}),f>=1&&(i(92,694,300,50,25,"#1f4fd8"),h("Les over og send",128,728,26,600,"#ffffff")),b.needsUpdate=!0,a()};return J(j),{texture:b,show(a){let b=Math.round(a*M);b!==g&&(g=b,f=a,j())}}}(f.K);ap.push(aV.texture);let aW={value:0},aX=ar(new l.CQ(s.s.wide,s.s.high),new l.Zg({uniforms:{uWords:{value:aV.texture},uGlow:aW},vertexShader:"varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D uWords; uniform float uGlow; varying vec2 vAt;
      void main() {
        vec3 page = texture2D(uWords, vAt).rgb * 0.92;
        vec2 in2 = min(vAt, 1.0 - vAt) * vec2(${s.s.wide.toFixed(2)}, ${s.s.high.toFixed(2)});
        page = page * uGlow * smoothstep(0.0, 0.006, min(in2.x, in2.y)) + vec3(0.004);
        gl_FragColor = vec4(page, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),{into:aU,casts:!1});aX.receiveShadow=!1,aX.rotation.x=Math.PI/2,aX.position.set(0,-.0015,s.s.up);let aY=function(){let{texture:a,pen:b}=I(2048,832),c=2048/2.66;b.fillStyle="#e8ecef",b.textAlign="center",b.textBaseline="middle";let d=[[],[[13,1.45]],[[0,1.45]],[[0,1.72],[12,1.72]],[[0,2.2],[11,2.2]],[[4,5.2],[3,1.25],[5,1.25]]],e=.025;return["esc,,,,,,,,,,,,,","`,1,2,3,4,5,6,7,8,9,0,-,=,delete","tab,Q,W,E,R,T,Y,U,I,O,P,[,],\\","caps,A,S,D,F,G,H,J,K,L,;,',return","shift,Z,X,C,V,B,N,M,',',.,/,shift","fn,ctrl,alt,cmd,,cmd,alt,<,>"].forEach((a,f)=>{let g=4===f?["shift","Z","X","C","V","B","N","M",",",".","/","shift"]:a.split(","),h=f?.165:.105,i=g.map((a,b)=>d[f].find(([a])=>a===b)?.[1]??1),j=(2.62-.026*(g.length-1))/i.reduce((a,b)=>a+b,0),k=.02;g.forEach((a,d)=>{let f=j*i[d];b.font=`${a.length>1?400:500} ${(a.length>1?.038:.066)*c}px system-ui, sans-serif`,b.fillText(a,(k+f/2)*c,(e+h/2+.003)*c),k+=f+.026}),e+=h+.024}),a}();ap.push(aY);let aZ=ar(new l.CQ(2.66,1.08).rotateX(-Math.PI/2),new l.p$({map:aY,color:"#8f9aa0",transparent:!0,depthWrite:!1}),{into:aT,casts:!1});return aZ.position.set(0,s.U.high-.0025,-.33),aZ.receiveShadow=!1,{group:F,pen:aK,stands:ax,lid:aU,glow:aW,pen4:aD,words:aV,papers:aG,dawn:aS,dispose(){for(let a of ap)a.dispose()}}}(d,a);return h(b),()=>b.dispose()},[d,a]),(0,c.useEffect)(()=>{e.layers.enable(1)},[e]);let i=(0,k.f)(a=>a.scene);return(0,c.useEffect)(()=>{i.traverse(a=>{a.isSpotLight&&a.castShadow&&(a.shadow.mapSize.set(2360,2360),a.shadow.map?.dispose(),a.shadow.map=null)})},[i]),(0,j.f)((a,b)=>{var c,d,e;let h,i;if(!g)return;let j=(0,f.A)(),k=j.journey?.id!=="about",l=k?(h=j.t,.052*(0,m.k)(.06,.8,h)+.948*Math.min(1,Math.max(0,(h-2.1)/.8))):1,{long:n}=(0,r.Y)(),q=g.pen4.value,t=l-1.5/n;q.x=l,q.y=Math.min(t,Math.max(q.y,l-5/n)+(j.still?0:.0016*Math.min(b,.1))),q.z=Math.max(1e-4,(l-q.y)*.55);let u=k?(0,m.k)(2.92,3.1,j.t):1,[v,w,x]=(0,r.D)(l);g.pen.position.set(v+.05*u,w+.002+.16*u,x-.03*u),c=g.pen,d=s.V.rise+.1*u+.03*Math.sin(40*l),e=s.V.way+.05*Math.sin(23*l),ap.set(Math.cos(d)*Math.cos(e),Math.sin(d),Math.cos(d)*Math.sin(e)),aq.set(0,1,0).addScaledVector(ap,-ap.y).normalize(),ar.crossVectors(ap,aq),c.quaternion.setFromRotationMatrix(as.makeBasis(ar,ap,aq)),g.stands.uNib.value.copy(g.pen.position),g.stands.uUp.value.copy(ap);let y=k?(i=j.t,(0,m.k)(2.95,3.42,i)):1;g.lid.rotation.x=-s.U.open*y,g.glow.value=(0,m.k)(.25,.8,y),o.s.panel.colour.value[p.SCREEN_PANEL]?.set(.62,.8,.92).multiplyScalar(.9*g.glow.value),g.papers.move(k?j.t:9),g.words.show(k?(0,m.k)(3.3,3.72,j.t):1),g.dawn.value=k?(0,m.k)(3.85,4.5,j.t):0},-3),g&&(0,b.jsx)("primitive",{object:g.group})}};function aw(a){let c="hero"===a,d=c?"h1":"h2";return(0,b.jsx)("div",{className:`journey-panel ${c?"journey-panel--bare journey-panel--hero":"journey-panel--sheet"}`,"data-journey-panel":a,children:["b","g"].map(c=>{let{title:e,lede:f,action:g}=au[a][c];return(0,b.jsxs)("div",{className:`ord for-${c}`,children:[(0,b.jsx)(d,{children:e}),(0,b.jsx)("p",{className:"journey-lede",children:f}),g&&(0,b.jsx)("p",{className:"journey-actions",children:(0,b.jsx)("a",{className:"btn g",href:g[1],children:g[0]})})]},c)})})}a.s(["default",0,function(){return(0,b.jsx)(i,{journey:av,panel:aw})}],41122)}]);})()