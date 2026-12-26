(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,6324,a=>{var b=a.i(84682),c=a.i(79657);let d={id:"home",poster:"/posters/home.webp",beats:[{key:"hero",chapter:"kontor"}],chapters:[{id:"kontor",label:"Kontoret"}],sides:{},camera:[(0,c.k)(0,b.X.pos,b.X.look,b.X.fov),(0,c.k)(1,b.X.pos,b.X.look,b.X.fov)],cameraPortrait:[(0,c.k)(0,b.j.pos,b.j.look,b.j.fov),(0,c.k)(1,b.j.pos,b.j.look,b.j.fov)],daylight:[[0,0]],parallax:.12,sceneMoves:"ride",labels:[]};a.s(["f",0,d])},79657,a=>{a.s(["C",0,function(a,b){if(b<=a[0][0])return a[0][1];for(let c=1;c<a.length;c++)if(b<=a[c][0]){let[d,e]=a[c-1],[f,g]=a[c];return e+(b-d)/(f-d)*(g-e)}return a[a.length-1][1]},"k",0,(a,b,c,d=48)=>({t:a,pos:b,look:c,fov:d}),"m",0,function({beats:a,words:b={}},c=[]){let d=function(a){let b=[];for(let c=1;c<a.length;c++){let d=a[c-1],e=a[c];[0,1,2].every(a=>1e-6>Math.abs(d.look[a]-d.pos[a]-(e.look[a]-e.pos[a])))&&(b.push([d.t,e.t]),c+=1)}return b}(c);return a.map(({key:c},e)=>{if(b[c])return b[c].map(a=>e+a);if(!e)return[0,a.length>1?.3:1];let f=d.filter(([a,b])=>Math.floor((a+b)/2)===e);return f.length?[f[0][0]-.05,e===a.length-1?a.length:f.at(-1)[1]]:[e,e+1]})}])},84682,a=>{let b={wide:1.2,high:2.35},c=([a,b],[c,d])=>-Math.atan2(d-b,c-a),d={from:[-6.95,3.25],to:[-4.4,0]},e={from:[4.9,0],to:[8.25,3.75]};d.turn=c(d.from,d.to),e.turn=c(e.from,e.to);let f=({from:a,to:b},c)=>[a[0]+(b[0]-a[0])*c,a[1]+(b[1]-a[1])*c],g={kunder:{at:f(d,.5),turn:d.turn,wide:3.3,deep:3.9},regnskap:{at:[-3.25,0],turn:0,wide:2.9,deep:3.9},moterom:{at:[3.2,0],turn:0,wide:3.1,deep:4.6},salg:{at:f(e,.255),turn:e.turn,wide:2.35,deep:3.9},oppsett:{at:f(e,.735),turn:e.turn,wide:2.4,deep:3.9}};function h(a,[b,c,d]){let{at:e,turn:f}=g[a];return[e[0]+b*Math.cos(f)+d*Math.sin(f),c,e[1]-b*Math.sin(f)+d*Math.cos(f)]}let i={kunder:-.35,regnskap:-.45,moterom:-.1,salg:-.18,oppsett:-.28},j={pult:[-.35,3.28,.25],moterom:[3.2,2.72,.15],...Object.fromEntries(["kunder","regnskap","salg","oppsett"].map(a=>[a,h(a,[0,b.high+.3,.16])]))},k={pult:{at:[-.35,1.75,.3],size:[3.2,2.2]},moterom:{at:[3.2,1.3,.1],size:[2.9,2.6]},...Object.fromEntries(["kunder","regnskap","salg","oppsett"].map(a=>[a,{at:h(a,[0,1.17,.12]),size:[b.wide,b.high]}]))};a.s(["A",0,function(a,b){if("pult"===a)return b?{front:null,pos:[-.35,1.95,6.9],look:[-.35,.55,0],fov:68}:{front:null,pos:[.55,1.75,5.3],look:[.85,1.55,0],fov:44};let{deep:c,wide:d}=g[a],e="moterom"===a,f={pos:h(a,[e?-.9:0,1.7,2.5]),look:h(a,[e?-.9:0,1.4,0])},j=e?-.75:-.12;return b?{front:f,pos:h(a,[j,1.62,-.12]),look:h(a,[i[a]+.04,.45,-c]),fov:76}:{front:f,pos:h(a,[j,1.6,-.12]),look:h(a,[j+.36*d,1.12,-c]),fov:58}},"F",0,e,"X",0,{pos:[.7,2.3,13.1],look:[.7,3.05,0],fov:49},"Z",0,2.95,"_",0,b,"b",0,g,"e",0,h,"j",0,{pos:[.35,2.2,13],look:[.3,1.75,0],fov:66},"k",0,j,"s",0,5.2,"t",0,{at:[-.35,2.12,.2],size:[3.5,1.97]},"w",0,{at:[-.35,2.3],wide:3.3},"x",0,i,"y",0,d,"z",0,k])},20974,81119,a=>{let b={brody:{label:"Brody",why:"Brody 4.0-paletten: blå, nesten svart og lys grå, i et lyst kontor.",style:"matte",accent:"#1f4fd8",main:"#1f4fd8",deep:"#15358f",soft:"#d3def8",tint:"#dfe8ff",glass:"#7f9fcd",button:["#1f4fd8","#ffffff"],card:"#ffffff",city:"#c3cad6",ground:"#2c1d14",ink:"#14181f",paper:"#f6f7f9",night:"#0e1117",light:[[0,{skyTop:"#7fa8dc",skyHorizon:"#e3ebf3",glow:"#f3ecdb",sun:"#fff6e2",sunSize:0,stars:0,key:"#ffe9c9",bounce:"#a8a49d",fog:"#e6eaef",light:1.5,ambient:.85,glowLife:1,ui:1,sunY:.17}]],fonts:{display:"var(--font-display), system-ui, sans-serif",body:"var(--font-display), system-ui, sans-serif",mono:'ui-monospace, "SFMono-Regular", Consolas, monospace',note:"var(--font-display), system-ui, sans-serif"}}};function c(){try{return new URLSearchParams(window.location.search).get("theme")||window.sessionStorage.getItem("journey-theme")}catch{return null}}let d=b[c()]?c():"brody",e=b[d];(({card:a,city:b,accent:c,ink:d,main:e,deep:f,soft:g,tint:h,glass:i,ground:j})=>0)(e),a.s(["f",0,e],81119);let f={journey:{id:"journey",label:e.label,stops:e.light}},g=["sunSize","stars","light","ambient","glowLife","ui","sunY"],h=Object.keys(e.light[0][1]).filter(a=>!g.includes(a));function i(a,b){let c=(f[a]||f.journey).stops;if(1===c.length||b<=c[0][0])return{from:c[0][1],to:c[0][1],mix:0};for(let a=1;a<c.length;a++)if(b<=c[a][0]){let[d,e]=c[a-1],[f,g]=c[a];return{from:e,to:g,mix:(b-d)/(f-d)}}let d=c[c.length-1][1];return{from:d,to:d,mix:0}}a.s(["a",0,g,"g",0,function(a,b,c){let{from:d,to:e,mix:f}=i(a,b);return d[c]+(e[c]-d[c])*f},"q",0,h,"t",0,i],20974)},65179,82436,a=>{var b=a.i(90072),c=a.i(32441);let d={on:!0,taps:4,lamps:0,map:{value:null},min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},step:{value:1},reach:{value:new b.$i},lod:{value:new b.$i},weigh:{value:new b.$i},amount:{value:0},block:{value:1},rim:{value:.2}};function e(a){let b=Float32Array.from(a).sort(),c=a=>b[Math.min(b.length-1,Math.floor(b.length*a))],d=c(.9)-c(.1);return c(.99)-c(.01)<=8*d?[c(.01),c(.99)]:[Math.max(c(.01),c(.1)-1.5*d),Math.min(c(.99),c(.9)+1.5*d)]}let f=new b.cE(0,1,0),g=new b.cE,h=new b.cE,i=new b.FS,j=new b.Es,k={4:{cells:[2,4.5,10,22],most:[1/0,2.4,4,6.5],lod:[0,1,2,3],weigh:[.6,.55,.42,.28]},2:{cells:[2.5,12],most:[1/0,4.5],lod:[1,3],weigh:[.7,.55]}},l=`
  uniform highp sampler3D uShadeMap;
  uniform vec3 uShadeMin;
  uniform vec3 uShadeInv;
  uniform float uShadeStep;
  uniform vec4 uShadeReach;
  uniform vec4 uShadeLod;
  uniform vec4 uShadeWeigh;
  uniform float uShade;
  uniform float uShadeBlock;
  float journeyLook(vec3 from, float lod, float weigh, float gain) {
    return 1.0 - weigh * min(1.0, gain * textureLod(uShadeMap, from, lod).r);
  }
  float journeyShade(vec3 at, vec3 facing) {
    // A machine that cannot keep up reads none of it (Scene.js lets it go).
    if (uShadeBlock <= 0.001) return 1.0;
    vec3 p = (at - uShadeMin) * uShadeInv;
    vec3 away = facing * uShadeStep * uShadeInv;
    #if JOURNEY_SHADE > 2
      float open = journeyLook(p + away * uShadeReach.x, uShadeLod.x, uShadeWeigh.x, 1.0)
        * journeyLook(p + away * uShadeReach.y, uShadeLod.y, uShadeWeigh.y, 1.8)
        * journeyLook(p + away * uShadeReach.z, uShadeLod.z, uShadeWeigh.z, 2.4)
        * journeyLook(p + away * uShadeReach.w, uShadeLod.w, uShadeWeigh.w, 3.2);
    #elif JOURNEY_SHADE > 0
      float open = journeyLook(p + away * uShadeReach.x, uShadeLod.x, uShadeWeigh.x, 1.4)
        * journeyLook(p + away * uShadeReach.y, uShadeLod.y, uShadeWeigh.y, 2.8);
    #else
      float open = 1.0;
    #endif
    // Past the block's edge nothing is known: no shade there, and none switched on at a line.
    vec3 edge = min(p, 1.0 - p);
    float known = smoothstep(-0.01, 0.04, min(edge.x, min(edge.y, edge.z)));
    return 1.0 - uShade * uShadeBlock * (1.0 - open) * known;
  }
`;a.s(["H",0,function(a,c=!1){if(a.attributes.aRise)return a;a.computeBoundingBox();let{min:d,max:e}=a.boundingBox,f=a.attributes.position,g=new Float32Array(f.count),h=e.y-d.y<.12*Math.max(e.x-d.x,e.z-d.z);for(let a=0;a<f.count;a++)g[a]=c||h?1:(f.getY(a)-d.y)/Math.max(e.y-d.y,1e-6);return a.setAttribute("aRise",new b.f5(g,1)),a},"O",0,l,"c",0,d,"h",0,function({built:a,terrain:c=null,scatter:d=[],box:k=null,cells:l=14e5,most:m=256}={}){let n,o,p=a?.attributes.position;if(!p?.count)return null;let q=p.array,r=a.attributes.aBorn?.array;if(k)n=k.slice(0,3),o=k.slice(3,6);else{let a=Math.max(1,Math.floor(p.count/3e4)),b=[[],[],[]];for(let c=0;c<p.count;c+=a)for(let a=0;a<3;a++)b[a].push(q[3*c+a]);let c=b.map(e);n=c.map(([a])=>a),o=c.map(([,a])=>a)}let s=o.map((a,b)=>Math.max(a-n[b],.001)),t=Math.cbrt(s[0]*s[1]*s[2]/l);t=Math.max(t,...s.map(a=>a/(m-4)));let u=s.map(a=>Math.max(4,Math.ceil(a/t-1e-6)+4)),v=n.map((a,b)=>a-(u[b]*t-s[b])/2),[w,x,y]=u,z=2*w,A=2*x,B=2*y,C=new Uint8Array(z*A*B),D=.5*t*.6,E=2/t,F=u.map(a=>2*Math.ceil(a/4)),[G,H,I]=F,J=new Float32Array(G*H*I*4),K=new Float32Array(G*H*I*3),L=!1,M=a.attributes.color?.array,N=a.attributes.aGlow?.array,O=a.index?.array,P=O?O.length:p.count;for(let a=0;a<P;a+=3){let b=(O?O[a]:a)*3,c=(O?O[a+1]:a+1)*3,d=(O?O[a+2]:a+2)*3;if(r&&r[b/3]>-50)continue;let e=(q[b]-v[0])*E,f=(q[b+1]-v[1])*E,g=(q[b+2]-v[2])*E,h=(q[c]-v[0])*E-e,i=(q[c+1]-v[1])*E-f,j=(q[c+2]-v[2])*E-g,k=(q[d]-v[0])*E-e,l=(q[d+1]-v[1])*E-f,m=(q[d+2]-v[2])*E-g;if(0>Math.max(e,e+h,e+k)||Math.min(e,e+h,e+k)>=z||0>Math.max(f,f+i,f+l)||Math.min(f,f+i,f+l)>=A||0>Math.max(g,g+j,g+m)||Math.min(g,g+j,g+m)>=B)continue;let n=Math.max(Math.hypot(h,i,j),Math.hypot(k,l,m),Math.hypot(h-k,i-l,j-m)),[o,p,s]=[0,1,2].map(a=>M?(M[b+a]+M[c+a]+M[d+a])/3:.5),t=N?N[b/3]:0;t>0&&(L=!0);let u=Math.min(1800,Math.max(1,Math.ceil(n/(D*E))));for(let a=0;a<=u;a++){let b=a/u;for(let c=0;c<=u-a;c++){let a=c/u,d=Math.floor(e+h*b+k*a),n=Math.floor(f+i*b+l*a),q=Math.floor(g+j*b+m*a);if(d<0||n<0||q<0||d>=z||n>=A||q>=B)continue;let r=d+z*(n+A*q);if(C[r]&&!t)continue;C[r]=1;let v=(d>>2)+G*((n>>2)+H*(q>>2));J[4*v]+=o,J[4*v+1]+=p,J[4*v+2]+=s,J[4*v+3]+=1,t&&(K[3*v]+=o*t,K[3*v+1]+=p*t,K[3*v+2]+=s*t)}}}let Q=new Uint8Array(w*x*y);for(let a=0;a<y;a++)for(let b=0;b<x;b++)for(let c=0;c<w;c++){let d=2*c+z*(2*b+A*a*2),e=C[d]+C[d+1]+C[d+z]+C[d+z+1]+C[d+z*A]+C[d+z*A+1]+C[d+z*A+z]+C[d+z*A+z+1];e&&(Q[c+w*(b+x*a)]=Math.min(255,64*e))}if(c?.heightAt)for(let a=0;a<y;a++)for(let b=0;b<w;b++){let d=(c.heightAt(v[0]+(b+.5)*t,v[2]+(a+.5)*t)-v[1])/t;if(d>0&&d<x){let[e,f,g]=c.colourAt?.(v[0]+(b+.5)*t,v[2]+(a+.5)*t)||[.25,.25,.22],h=((b>>1)+G*((Math.floor(d)>>1)+H*(a>>1)))*4;J[h]+=4*e,J[h+1]+=4*f,J[h+2]+=4*g,J[h+3]+=4}for(let c=0;c<x&&c<d;c++){let e=b+w*(c+x*a);Q[e]=Math.max(Q[e],Math.min(255,Math.round((d-c)*255)))}}let R=new b.nd,S=new b.as;for(let a of d){if(!a.geometry?.attributes.position||!a.spots?.length||!1===a.shadow||a.near)continue;let b=a.spots.map(a=>Array.isArray(a.scale)?Math.max(...a.scale):a.scale??1),c=function a(b,c,d){let e=b.attributes.position.array,f=b.attributes.color?.array,g=b.index?.array,h=g?g.length:e.length/3,i=[],j=3*Math.max(1,Math.ceil(h/d));for(let k=0;k<h;k+=j){let h=(g?g[k]:k)*3,j=(g?g[k+1]:k+1)*3,l=(g?g[k+2]:k+2)*3,m=e[j]-e[h],n=e[j+1]-e[h+1],o=e[j+2]-e[h+2],p=e[l]-e[h],q=e[l+1]-e[h+1],r=e[l+2]-e[h+2],s=Math.max(1,Math.ceil(Math.max(Math.hypot(m,n,o),Math.hypot(p,q,r),Math.hypot(m-p,n-q,o-r))/c)),[t,u,v]=[0,1,2].map(a=>f?(f[h+a]+f[j+a]+f[l+a])/3:.5);for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++)i.push(e[h]+(m*a+p*b)/s,e[h+1]+(n*a+q*b)/s,e[h+2]+(o*a+r*b)/s,t,u,v);if(i.length>6*d)return a(b,1.6*c,d)}return i}(a.geometry,.45*t/Math.max(.001,...b),Math.max(200,Math.min(6e4,Math.floor(3e6/a.spots.length))));for(let b of a.spots){j.set(b.tint||"#ffffff");let a=Array.isArray(b.scale)?b.scale:[b.scale??1,b.scale??1,b.scale??1];Array.isArray(b.turn)?S.setFromEuler(i.set(b.turn[0],b.turn[1],b.turn[2])):S.setFromAxisAngle(f,b.turn||0);let d=R.compose(g.set(b.at[0],b.at[1],b.at[2]),S,h.set(a[0],a[1],a[2])).elements;for(let a=0;a<c.length;a+=6){let b=Math.floor((d[0]*c[a]+d[4]*c[a+1]+d[8]*c[a+2]+d[12]-v[0])/t),e=Math.floor((d[1]*c[a]+d[5]*c[a+1]+d[9]*c[a+2]+d[13]-v[1])/t),f=Math.floor((d[2]*c[a]+d[6]*c[a+1]+d[10]*c[a+2]+d[14]-v[2])/t);if(b<0||e<0||f<0||b>=w||e>=x||f>=y)continue;let g=b+w*(e+x*f);Q[g]<140&&(Q[g]=140);let h=((b>>1)+G*((e>>1)+H*(f>>1)))*4;J[h]+=c[a+3]*j.r,J[h+1]+=c[a+4]*j.g,J[h+2]+=c[a+5]*j.b,J[h+3]+=1}}}let T=new Uint8Array(G*H*I*4),U=L?new Uint8Array(G*H*I*4):null;for(let a=0;a<I;a++)for(let b=0;b<H;b++)for(let c=0;c<G;c++){let d=0;for(let e=0;e<8;e++){let[f,g,h]=[2*c+(1&e),2*b+(e>>1&1),2*a+(e>>2)];f<w&&g<x&&h<y&&(d+=Q[f+w*(g+x*h)])}if(!d)continue;let e=c+G*(b+H*a),f=J[4*e+3];for(let a=0;a<3;a++)T[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,J[4*e+a]/f):.25)),U&&(U[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,K[3*e+a]/f/8):0)));T[4*e+3]=Math.min(255,Math.round(d/4))}return{data:Q,dims:u,min:v,voxel:t,wide:F,tint:T,glowing:U}},"v",0,function(a,c){d.amount.value=c;let e=a?1-b.rB.smoothstep(a.voxel,.8,3):0;if(e<=0)return d.taps=0,d.map.value=null,null;let f=new b.HY(a.data,a.dims[0],a.dims[1],a.dims[2]);f.format=b.Tr,f.type=b.Zi,f.minFilter=b._j,f.magFilter=b.VV,f.generateMipmaps=!0,f.unpackAlignment=1,f.needsUpdate=!0,d.map.value=f,d.min.value.fromArray(a.min),d.inv.value.set(1/(a.dims[0]*a.voxel),1/(a.dims[1]*a.voxel),1/(a.dims[2]*a.voxel)),d.step.value=a.voxel;let g=k[d.taps]||k[4],h=g.cells.map((b,c)=>Math.min(1,g.most[c]/(b*a.voxel))),i=a=>[0,1,2,3].map(b=>a[b]??0);return d.reach.value.fromArray(i(g.cells.map((a,b)=>Math.max(g.cells[0],a*h[b])))),d.lod.value.fromArray(i(g.lod.map((a,b)=>Math.max(0,Math.round(a+Math.log2(Math.max(g.cells[0],g.cells[b]*h[b])/g.cells[b])))))),d.weigh.value.fromArray(i(g.weigh.map((a,b)=>a*h[b]*e))),f},"x",0,8],82436);let m={on:!1,sharp:!1,amount:{value:0},gain:{value:1},lit:{value:null},light:[{value:null},{value:null},{value:null},{value:null}],min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},cell:{value:1},high:{value:new b.Es},low:{value:new b.Es},ground:{value:new b.Es},sun:{value:new b.cE(0,1,0)},sunColour:{value:new b.Es},panels:0,due:!1,panel:{at:{value:[]},right:{value:[]},up:{value:[]},colour:{value:[]}},panelFloor:{value:-1e6}},n=()=>m.panels?{uPanelAt:m.panel.at,uPanelRight:m.panel.right,uPanelUp:m.panel.up,uPanelColour:m.panel.colour,uPanelFloor:m.panelFloor}:{},o=()=>m.panels?`
  uniform vec3 uPanelAt[${m.panels}];
  uniform vec3 uPanelRight[${m.panels}];
  uniform vec3 uPanelUp[${m.panels}];
  uniform vec3 uPanelColour[${m.panels}];
  uniform float uPanelFloor;
  // The panels seen from a place, looking one way: blurred by how rough what gives them back is.
  vec3 journeyPanels(vec3 at, vec3 way, float rough) {
    vec3 sum = vec3(0.0);
    if (abs(at.y - uPanelFloor) < 0.01) return sum;
    for (int i = 0; i < ${m.panels}; i++) {
      vec3 right = uPanelRight[i], up = uPanelUp[i];
      vec3 face = normalize(cross(right, up));
      float along = dot(way, face);
      float t = dot(uPanelAt[i] - at, face) / min(along, -0.0001);
      if (along >= -0.0001 || t <= 0.0) continue;
      vec3 p = at + way * t - uPanelAt[i];
      vec2 half2 = vec2(dot(right, right), dot(up, up));
      vec2 on = vec2(dot(p, right), dot(p, up)) / half2;
      vec2 soft = 0.05 + rough * rough * 1.6 * t / sqrt(half2);
      vec2 edge = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, abs(on))) / max(vec2(1.0), soft);
      // Brightest at its middle, as a lamp behind cloth is.
      sum += uPanelColour[i] * edge.x * edge.y * (0.72 + 0.28 * (1.0 - min(1.0, dot(on, on) * 0.5)));
    }
    return sum;
  }
`:"  vec3 journeyPanels(vec3 at, vec3 way, float rough) { return vec3(0.0); }\n",p=`
  uniform vec3 uSkyHigh;
  uniform vec3 uSkyLow;
  uniform vec3 uSkyGround;
  uniform vec3 uSunWay;
  uniform vec3 uSunColour;
  vec3 journeySky(vec3 way, float rough) {
    vec3 up = mix(uSkyLow, uSkyHigh, smoothstep(-0.05, 0.75, way.y));
    vec3 sky = mix(uSkyGround, up, smoothstep(-0.12 - rough * 0.4, 0.1 + rough * 0.4, way.y));
    float toward = max(dot(way, uSunWay), 0.0);
    return sky + uSunColour * (0.1 * pow(toward, mix(24.0, 3.0, rough)));
  }
`,q=`
in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,r=`
precision highp float;
precision highp int;
precision highp sampler3D;
#define PI 3.14159265
uniform vec3 uMin;
uniform vec3 uInv;
uniform float uCell;
uniform float uLayer;
bool outside(vec3 p) { return any(lessThan(p, vec3(0.0))) || any(greaterThan(p, vec3(1.0))); }
`,s=`
${r}
uniform sampler3D uTint;
uniform sampler3D uGlowing;
uniform sampler3D uFull;
uniform sampler3D uLight0;
uniform sampler3D uLight1;
uniform sampler3D uLight2;
uniform sampler3D uLight3;
uniform vec3 uFullMin;
uniform vec3 uFullInv;
uniform float uVoxel;
uniform float uGlow;
uniform float uAgain;
uniform vec3 uSunWay;
uniform vec3 uSunColour;
uniform vec4 uLampAt[16];
uniform vec4 uLampColour[16]; // and the inner edge of its cone
uniform vec4 uLampAim[16]; // and the outer
uniform int uLamps;
out vec4 outColor;
float full(vec3 at, float lod) { return textureLod(uFull, (at - uFullMin) * uFullInv, lod).r; }
// How much of a light gets from there to here.
float open(vec3 from, vec3 way, float far) {
  float left = 1.0;
  float along = uVoxel * 2.0;
  for (int i = 0; i < 36; i++) {
    if (along > far) break;
    vec3 at = from + way * along;
    if (outside((at - uFullMin) * uFullInv)) break;
    float lod = clamp(log2(along * 0.05 / uVoxel), 0.0, 3.0);
    left *= 1.0 - min(1.0, full(at, lod) * 1.5);
    if (left < 0.02) return 0.0;
    along += uVoxel * exp2(lod) * 1.3;
  }
  return left;
}
void main() {
  ivec3 cell = ivec3(gl_FragCoord.xy, uLayer);
  vec4 tint = texelFetch(uTint, cell, 0);
  if (tint.a < 0.01) { outColor = vec4(0.0); return; }
  vec3 paint = tint.rgb * tint.rgb;
  vec3 at = uMin + (vec3(cell) + 0.5) * uCell;
  // The way it faces: toward where there is less of anything. A thin wall faces both ways.
  float d = uVoxel * 2.0;
  vec3 facing = vec3(full(at - vec3(d, 0, 0), 1.0) - full(at + vec3(d, 0, 0), 1.0), full(at - vec3(0, d, 0), 1.0) - full(at + vec3(0, d, 0), 1.0), full(at - vec3(0, 0, d), 1.0) - full(at + vec3(0, 0, d), 1.0));
  float sure = length(facing);
  facing = sure > 0.001 ? facing / sure : vec3(0.0);
  sure = smoothstep(0.05, 0.3, sure);
  vec3 from = at + facing * uVoxel * 1.5 * sure;
  vec3 light = vec3(0.0);
  float most = max(uSunColour.r, max(uSunColour.g, uSunColour.b));
  if (most > 0.001 && uSunWay.y > 0.0) {
    float square = mix(0.45, max(dot(facing, uSunWay), 0.0), sure);
    if (square > 0.01) light += uSunColour * square * open(from, uSunWay, 1e4);
  }
  for (int i = 0; i < 16; i++) {
    if (i >= uLamps) break;
    vec3 to = uLampAt[i].xyz - at;
    float far = max(length(to), 0.01);
    float reach = uLampAt[i].w;
    float fall = 1.0 / max(far * far, 0.01);
    if (reach > 0.0) { float k = clamp(1.0 - pow(far / reach, 4.0), 0.0, 1.0); fall *= k * k; }
    fall *= smoothstep(uLampAim[i].w, uLampColour[i].w, dot(-to / far, uLampAim[i].xyz));
    float square = mix(0.45, max(dot(facing, to / far), 0.0), sure);
    if (fall * square > 0.0005) light += uLampColour[i].rgb * fall * square * open(from, to / far, far - uVoxel * 2.0);
  }
  if (uAgain > 0.0) {
    vec3 p = (at + facing * uCell * sure - uMin) * uInv;
    vec4 mean = textureLod(uLight0, p, 0.0);
    vec3 way = vec3(dot(textureLod(uLight1, p, 0.0).xyz, facing), dot(textureLod(uLight2, p, 0.0).xyz, facing), dot(textureLod(uLight3, p, 0.0).xyz, facing));
    light += uAgain * PI * max(mean.rgb + 2.0 * way, vec3(0.0)) / max(mean.a, 0.05);
  }
  vec3 own = texelFetch(uGlowing, cell, 0).rgb;
  // (No more than the picture it is kept in can hold: a strong lamp a hand from a wall.)
  outColor = vec4(min((paint * light / PI + own * own * 8.0 * uGlow) * tint.a, vec3(6e4)), tint.a);
}
`,t=(a,[c,d,e],f)=>{let g=new b.HY(a,c,d,e);return g.format=b.W1,g.type=b.Zi,g.minFilter=g.magFilter=f,g.unpackAlignment=1,g.needsUpdate=!0,g};a.s(["H",0,function(a,e,{amount:f=1,lamps:g=[],glow:h,sharp:i=!1}={}){if(m.on=!1,m.amount.value=0,!e?.tint||f<=0||e.voxel>2.4||!d.map.value||!a.extensions.has("EXT_color_buffer_float")&&!a.extensions.has("EXT_color_buffer_half_float"))return null;let[j,k,l]=e.wide,u=e.wide.map(a=>a/2),v=2*e.voxel,w={type:b.HN,format:b.W1,depthBuffer:!1,magFilter:b.VV,wrapS:b.Jr,wrapT:b.Jr},x=new b.KR(j,k,l,{...w,minFilter:b.Q4,generateMipmaps:!0}),y=new b.KR(...u,{...w,minFilter:b.VV,generateMipmaps:!1});y.textures=[y.texture,...[1,2,3].map(()=>{let a=new b.HY(null,...u);return Object.assign(a,{type:b.HN,format:b.W1,magFilter:b.VV,minFilter:b.VV,generateMipmaps:!1,isRenderTargetTexture:!0}),a})];let z=t(e.tint,e.wide,b.r8),A=t(e.glowing||new Uint8Array(4),e.glowing?e.wide:[1,1,1],b.r8),B=new b.cE().fromArray(e.min),C=new b.cE(1/(j*v),1/(k*v),1/(l*v)),D={uMin:{value:B},uInv:{value:C},uCell:{value:v},uLayer:{value:0}},E={uFull:d.map,uFullMin:d.min,uFullInv:d.inv},F=(a,c)=>new b.or({glslVersion:b.n,vertexShader:q,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}),G={at:Array.from({length:16},()=>new b.$i),colour:Array.from({length:16},()=>new b.$i),aim:Array.from({length:16},()=>new b.$i)};g.slice(0,16).forEach((a,c)=>{let d=new b.Es(a.color).multiplyScalar(a.power),[e,f]=(({aim:a,wide:b=.7,soft:c=.6})=>a?[Math.cos(b),Math.cos(b*(1-c))]:[-3,-2])(a);G.at[c].set(a.at[0],a.at[1],a.at[2],a.reach||0),G.colour[c].set(d.r,d.g,d.b,f),G.aim[c].set(...a.aim?new b.cE(...a.aim).normalize().toArray():[0,0,0],e)});let H=F(s,{...D,...E,uTint:{value:z},uGlowing:{value:A},uVoxel:{value:e.voxel},uGlow:h,uAgain:{value:0},uLight0:{value:y.textures[0]},uLight1:{value:y.textures[1]},uLight2:{value:y.textures[2]},uLight3:{value:y.textures[3]},uSunWay:m.sun,uSunColour:m.sunColour,uLampAt:{value:G.at},uLampColour:{value:G.colour},uLampAim:{value:G.aim},uLamps:{value:Math.min(16,g.length)}}),I=F(`
${r}
uniform sampler3D uLit;
uniform sampler3D uFull;
uniform vec3 uFullMin;
uniform vec3 uFullInv;
${p}
${o()}
layout(location = 0) out vec4 outMean;
layout(location = 1) out vec4 outRed;
layout(location = 2) out vec4 outGreen;
layout(location = 3) out vec4 outBlue;
void main() {
  vec3 at = uMin + (vec3(gl_FragCoord.xy, uLayer + 0.5)) * uCell * 2.0;
  // A point inside something solid knows nothing, and is left out where its neighbours are read.
  float inside = textureLod(uFull, (at - uFullMin) * uFullInv, 1.0).r;
  float sound = 1.0 - smoothstep(0.55, 0.9, inside) * 0.98;
  vec3 mean = vec3(0.0), red = vec3(0.0), green = vec3(0.0), blue = vec3(0.0);
  for (int i = 0; i < 26; i++) {
    float y = 1.0 - (2.0 * float(i) + 1.0) / 26.0;
    float turn = float(i) * 2.39996323;
    vec3 way = vec3(cos(turn) * sqrt(1.0 - y * y), y, sin(turn) * sqrt(1.0 - y * y));
    vec3 seen = vec3(0.0);
    float shut = 0.0;
    float far = uCell * 1.1;
    for (int j = 0; j < 20; j++) {
      vec3 p = (at + way * far - uMin) * uInv;
      if (outside(p)) break;
      float across = max(uCell, 0.72 * far);
      vec4 found = textureLod(uLit, p, log2(across / uCell));
      seen += (1.0 - shut) * found.rgb;
      shut += (1.0 - shut) * found.a;
      if (shut > 0.96) break;
      far += across * 0.7;
    }
    seen += max(0.0, 1.0 - shut) * journeySky(way, 0.6);
    mean += seen;
    red += seen.r * way; green += seen.g * way; blue += seen.b * way;
  }
  ${m.panels?`
  // The panels are looked for one by one: so few ways would pass a small one by.
  for (int i = 0; i < ${m.panels}; i++) {
    vec3 across = cross(uPanelRight[i], uPanelUp[i]);
    float area = 4.0 * length(across);
    vec3 to = uPanelAt[i] - at;
    float gap = max(length(to), 0.001);
    vec3 way = to / gap;
    float share = area * max(-dot(way, normalize(across)), 0.0) / (gap * gap + area * 0.4);
    if (share < 0.0005) continue;
    float shut = 0.0;
    float far = uCell * 1.1;
    for (int j = 0; j < 24; j++) {
      vec3 p = (at + way * far - uMin) * uInv;
      if (far > gap || outside(p)) break;
      float wide = max(uCell, 0.5 * sqrt(area) * far / gap);
      shut += (1.0 - shut) * textureLod(uLit, p, log2(wide / uCell)).a;
      if (shut > 0.96) break;
      far += wide * 0.7;
    }
    vec3 seen = uPanelColour[i] * 0.86 * share * (1.0 - shut) * 26.0 / (4.0 * PI);
    mean += seen;
    red += seen.r * way; green += seen.g * way; blue += seen.b * way;
  }`:""}
  float share = sound / 26.0;
  outMean = vec4(mean * share, sound);
  outRed = vec4(red * share, 0.0);
  outGreen = vec4(green * share, 0.0);
  outBlue = vec4(blue * share, 0.0);
}
`,{...D,...E,uLit:{value:x.texture},uSkyHigh:m.high,uSkyLow:m.low,uSkyGround:m.ground,uSunWay:m.sun,uSunColour:m.sunColour,...n()}),J=new b.CQ(2,2),K=new b.kE(J,H);K.frustumCulled=!1;let L=new b.P6().add(K),M=new b.VT;(0,c.X)(a,new b.C9().add(new b.kE(J,H),new b.kE(J,I))),m.on=!0,m.sharp=i,m.amount.value=Math.min(1,f),m.gain.value=Math.max(1,f),m.lit.value=x.texture,m.light.forEach((a,b)=>a.value=y.textures[b]),m.min.value.copy(B),m.inv.value.copy(C),m.cell.value=v;let N=3,O=0,P=0,Q=null,R=l+u[2];return{all:R,changed(a,b){!(Q&&!m.due&&a.every((a,b)=>Math.abs(a-Q[b])<.012*Math.max(.2,Math.abs(Q[b]))))&&(Q=a.slice(),m.due=!1,N=b?3:Math.max(N,2),b&&(O=P=0))},work(b){if(!N)return!1;let c=a.getRenderTarget(),d=a.autoClear,e=a.shadowMap.needsUpdate;a.autoClear=!1,a.shadowMap.needsUpdate=!1;for(let c=0;c<b&&N;c++){let b=P<l;K.material=b?H:I;let c=b?P:P-l;H.uniforms.uAgain.value=+!!O,D.uLayer.value=c,x.texture.mipmapsAutoUpdate=c===l-1,a.setRenderTarget(b?x:y,c),a.render(L,M),(P+=1)>=R&&(P=0,O+=1,N-=1)}return a.setRenderTarget(c),a.autoClear=d,a.shadowMap.needsUpdate=e,!0},dispose(){for(let a of(m.on=!1,m.amount.value=0,[x,y,z,A,H,I,J]))a.dispose()}}},"J",0,()=>`
  uniform highp sampler3D uLight0;
  uniform highp sampler3D uLight1;
  uniform highp sampler3D uLight2;
  uniform highp sampler3D uLight3;
  uniform highp sampler3D uLit;
  uniform vec3 uBounceMin;
  uniform vec3 uBounceInv;
  uniform float uBounceCell;
  uniform float uBounce;
  uniform float uBounceGain;
  ${p}
  ${o()}
  // The light arriving at a place, for the way it faces. \`even\` is what there is outside the grid.
  vec3 journeyBounce(vec3 at, vec3 facing, vec3 even) {
    vec3 p = (at + facing * uBounceCell * 1.5 - uBounceMin) * uBounceInv;
    vec3 edge = min(p, 1.0 - p);
    float known = smoothstep(0.0, 0.05, min(edge.x, min(edge.y, edge.z))) * uBounce;
    if (known <= 0.0) return even;
    vec4 mean = textureLod(uLight0, p, 0.0);
    float share = max(mean.a, 0.02);
    vec3 way = vec3(dot(textureLod(uLight1, p, 0.0).xyz, facing), dot(textureLod(uLight2, p, 0.0).xyz, facing), dot(textureLod(uLight3, p, 0.0).xyz, facing));
    vec3 light = PI * uBounceGain * max(mean.rgb + 2.0 * way, mean.rgb * 0.08) / share;
    return mix(even, light, known * smoothstep(0.0, 0.08, mean.a));
  }
  #ifdef JOURNEY_SHARP
  // What is seen from a place, looking one way, through a view as wide as the thing is rough.
  vec3 journeyMirrored(vec3 at, vec3 facing, vec3 way, float rough) {
    float wide = max(0.2, rough * 1.3);
    vec3 from = at + facing * uBounceCell * 1.2;
    vec3 seen = vec3(0.0);
    float shut = 0.0;
    float far = uBounceCell * 1.4;
    for (int i = 0; i < 14; i++) {
      vec3 p = (from + way * far - uBounceMin) * uBounceInv;
      if (any(lessThan(p, vec3(0.0))) || any(greaterThan(p, vec3(1.0)))) break;
      float across = max(uBounceCell, wide * far);
      vec4 found = textureLod(uLit, p, log2(across / uBounceCell));
      seen += (1.0 - shut) * found.rgb;
      shut += (1.0 - shut) * found.a;
      if (shut > 0.95) break;
      far += across * 0.8;
    }
    return seen + max(0.0, 1.0 - shut) * (journeySky(way, rough) + journeyPanels(at, way, rough));
  }
  #endif
`,"p",0,()=>({uLight0:m.light[0],uLight1:m.light[1],uLight2:m.light[2],uLight3:m.light[3],uLit:m.lit,uBounceMin:m.min,uBounceInv:m.inv,uBounceCell:m.cell,uBounce:m.amount,uBounceGain:m.gain,uSkyHigh:m.high,uSkyLow:m.low,uSkyGround:m.ground,uSunWay:m.sun,uSunColour:m.sunColour,...n()}),"q",0,function(a=[],c=-1e6){let{panel:d}=m;for(let b of(m.panelFloor.value=c,m.panels=Math.min(6,a.length),m.due=!0,Object.keys(d)))d[b].value=[];for(let{at:c,to:e=[0,0,0],size:f=[1,1],color:g="#ffffff",power:h=1}of a.slice(0,6)){let a=new b.cE(...c),i=new b.cE(...e).sub(a).normalize(),j=new b.cE(0,1,0).cross(i);1e-4>j.lengthSq()&&j.set(1,0,0),j.normalize(),d.at.value.push(a),d.right.value.push(j.clone().multiplyScalar(f[0]/2)),d.up.value.push(new b.cE().crossVectors(i,j).multiplyScalar(f[1]/2)),d.colour.value.push(new b.cE(...new b.Es(g).toArray()).multiplyScalar(h))}},"s",0,m],65179)},38262,a=>{var b=a.i(90072),c=a.i(52260),d=a.i(85770);let e=new b.Es,f=new b.FS,g=new b.as,h=new b.cE,i=new b.cE,j=new b.cE,k=a=>Math.min(255,Math.max(0,Math.round(a))),l=(()=>{let a=[],b=b=>{let[c,d,e]=b.map(([a,b])=>a.map((a,c)=>a*(c===b?1:.9))),f=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],g=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],h=(f[1]*g[2]-f[2]*g[1])*(c[0]+d[0]+e[0])+(f[2]*g[0]-f[0]*g[2])*(c[1]+d[1]+e[1])+(f[0]*g[1]-f[1]*g[0])*(c[2]+d[2]+e[2]);a.push(...h>=0?b:[b[0],b[2],b[1]])},c=(a,c,d,e)=>(b([a,c,d]),b([a,d,e])),d=(a,b,c,d)=>{let e=[c,d];return e.splice(a,0,b),e};for(let a=0;a<3;a++)for(let b of[-1,1])c([d(a,b,-1,-1),a],[d(a,b,1,-1),a],[d(a,b,1,1),a],[d(a,b,-1,1),a]);for(let a=0;a<3;a++){let[b,e]=[0,1,2].filter(b=>b!==a);for(let f of[-1,1])for(let g of[-1,1])c([d(a,-1,f,g),b],[d(a,1,f,g),b],[d(a,1,f,g),e],[d(a,-1,f,g),e])}for(let a of[-1,1])for(let c of[-1,1])for(let d of[-1,1])b([[[a,c,d],0],[[a,c,d],1],[[a,c,d],2]]);return a})(),m=new b.cE,n=new b.cE;a.s(["I",0,function({edge:a=0,made:o={},sway:p=!1,mapped:q=!1}={}){let r=[],s=[new b.nd],t=-100,u=({at:a=[0,0,0],turn:c=0,scale:d=1}={})=>{let[e,j,k]=Array.isArray(c)?c:[0,c,0],[l,m,n]=Array.isArray(d)?d:[d,d,d];return new b.nd().compose(h.set(a[0],a[1],a[2]),g.setFromEuler(f.set(e,j,k,"YXZ")),i.set(l,m,n))};function v(a,c={}){let f={...o,...c};q&&!a.attributes.uv&&a.setAttribute("uv",new b.f5(new Float32Array(2*a.attributes.position.count),2));let g=u(f),h=s[s.length-1].clone().multiply(g),i=a.index?a.toNonIndexed():a,l=i.attributes.position.count,m=(0,d.k)(f);if(m.layer){let a=m.laid?new b.nd().makeScale(...new b.cE().setFromMatrixScale(s[s.length-1]).toArray()).multiply(g):h;i.setAttribute("aUv",new b.f5(function(a,c,{matrix:d,wrap:e,seed:f,grain:g}){let h=a.attributes.position,i=a.attributes.uv,j=new Float32Array(2*h.count),k=c.laid?[0,0]:[.618034*f%1,.414214*f%1],l=new b.cE().setFromMatrixScale(d),m=new b.cE,n=new Float32Array(3*h.count);for(let a=0;a<h.count;a++)m.fromBufferAttribute(h,a),c.laid?m.applyMatrix4(d):m.multiply(l),n[3*a]=m.x,n[3*a+1]=m.y,n[3*a+2]=m.z;let{min:o,max:p}=new b.VQ().setFromArray(n),q=[p.x-o.x,p.y-o.y,p.z-o.z],r=g?"xyz".indexOf(g):q.indexOf(Math.max(...q)),s=c.long&&!e?.ends;for(let a=0;a<h.count;a+=3){let b=3*a,d=n[b+3]-n[b],f=n[b+4]-n[b+1],g=n[b+5]-n[b+2],h=n[b+6]-n[b],m=n[b+7]-n[b+1],o=n[b+8]-n[b+2],p=Math.abs(f*o-g*m),t=Math.abs(g*h-d*o),u=Math.abs(d*m-f*h);if(e&&i&&(e.ends||t<.95*Math.hypot(p,t,u))){for(let b=a;b<a+3;b++){let a=i.getX(b)*e.u*l.x,d=i.getY(b)*e.v*l.y;j[2*b]=(s?d:a)/c.span+k[0],j[2*b+1]=(s?a:d)/c.span+k[1]}continue}let v=p>=t&&p>=u?0:t>=u?1:2,w=+(0===v),x=2===v?1:2,y=c.laid?0===v:x===r||w!==r&&q[x]>q[w];for(let b=a;b<a+3;b++)j[2*b]=n[3*b+(y?x:w)]/c.span+k[0],j[2*b+1]=n[3*b+(y?w:x)]/c.span+k[1]}return j}(i,m,{matrix:a,wrap:f.wrap,seed:r.length+1,grain:f.grain}),2))}else i.setAttribute("aUv",new b.f5(new Float32Array(2*l),2));let n=(a,c)=>{let d=new Uint32Array(l).fill(new Uint32Array(Uint8Array.from(a).buffer)[0]);return new b.f5(new Uint8Array(d.buffer),4,c)};i.setAttribute("aSurf",n([m.layer,k(255*m.rough),m.metal<0?k(128-127*m.metal):k(127*m.metal),k(64*m.bump)],!1)),i.setAttribute("aTone",n([k(100*m.dark),k(100*m.light),m.colours+4*Math.round(60*(f.through||0)),k(200*m.vary)],!1)),e.set(f.color||"#ffffff"),m.second?e.set(m.second):e.multiplyScalar(m.share),i.setAttribute("aWith",n([k(255*Math.sqrt(e.r)),k(255*Math.sqrt(e.g)),k(255*Math.sqrt(e.b)),0],!0));let w=new Float32Array(3*l),x=i.attributes.position;if(e.set(f.color||"#ffffff"),f.colours)w.set(f.colours);else for(let a=0;a<l;a++)f.paint&&e.set(f.paint(x.getX(a),x.getY(a),x.getZ(a))),w[3*a]=e.r,w[3*a+1]=e.g,w[3*a+2]=e.b;if(i.setAttribute("color",new b.f5(w,3)),p&&i.setAttribute("aSway",new b.f5(Array.isArray(f.sways)?new Float32Array(f.sways):new Float32Array(l).fill(f.sways||0),1)),i.applyMatrix4(h),0>h.determinant())for(let{array:a,itemSize:b}of Object.values(i.attributes))for(let c=0;c<l;c+=3)for(let d=0;d<b;d++){let[e,f]=[(c+1)*b+d,(c+2)*b+d],g=a[e];a[e]=a[f],a[f]=g}f.flat&&i.computeVertexNormals(),j.setFromMatrixPosition(h);let y=new Float32Array(3*l);for(let a=0;a<3*l;a+=3)y[a]=j.x,y[a+1]=j.y,y[a+2]=j.z;i.setAttribute("aBorn",new b.f5(new Float32Array(l).fill(t),1)),i.setAttribute("aPivot",new b.f5(y,3)),i.setAttribute("aGlow",new b.f5(new Float32Array(l).fill(f.glow||0),1)),q||i.deleteAttribute("uv"),r.push(i)}let w={add:(a,b)=>v(a.index?a:a.clone(),b),keep(a){r.push(a)},at(a=-100){t=a},group(a,b){s.push(s[s.length-1].clone().multiply(u(a))),b(),s.pop()},box(c,d,e,f={}){let g=f.edge??a;v(g>0?function(a,c,d,e){let f=Math.min(e,.49*a,.49*c,.49*d),g=[a/2,c/2,d/2],h=new Float32Array(3*l.length),i=new Float32Array(3*l.length);for(let a=0;a<l.length;a++){let[b,c]=l[a];for(let d=0;d<3;d++)h[3*a+d]=b[d]*(g[d]-(d===c?0:f));i[3*a+c]=b[c]}let j=new b.ld;return j.setAttribute("position",new b.f5(h,3)),j.setAttribute("normal",new b.f5(i,3)),j.translate(0,c/2,0)}(c,d,e,g):new b.kG(c,d,e).translate(0,d/2,0),f)},cushion(a,c,d,e={}){let f=2/(2+6*(1-(e.puff??.4))),g=new b.Gu(1,e.sides||28,Math.round((e.sides||28)/2)),h=g.attributes.position,i=a=>Math.sign(a)*Math.abs(a)**f;for(let b=0;b<h.count;b++){let[e,f,g]=[h.getX(b),h.getY(b),h.getZ(b)];h.setXYZ(b,i(e)*a/2,i(f)*c/2+c/2,i(g)*d/2)}g.computeVertexNormals(),v(g,e)},cylinder(a,c,d,e={}){v(new b.o1(a,c,d,e.sides||16).translate(0,d/2,0),{wrap:{u:Math.PI*(a+c),v:d},...e})},round(a,b,c={}){let d=Math.min(c.edge??.004,.45*a,.45*b),e=[0,1,2,3].map(a=>a/3*(Math.PI/2)),f=e.map(b=>[a-d+d*Math.sin(b),d-d*Math.cos(b)]),g=e.map(c=>[a-d+d*Math.cos(c),b-d+d*Math.sin(c)]);w.lathe([[1e-5,0],[a-1.2*d,0],...f,...g,[a-1.2*d,b],[1e-5,b]],{sides:40,...c,edge:0})},cone(a,c,d={}){v(new b.e0(a,c,d.sides||12).translate(0,c/2,0),{wrap:{u:Math.PI*a,v:c},...d})},ball(a,c={}){v(new b.Pg(a,c.detail??1),c)},lathe(a,c={}){var d;let e,f,g,h,i=c.sides||24,j=c.edge?(d=c.edge,e=a.length-1,f=1e-9>Math.hypot(a[0][0]-a[e][0],a[0][1]-a[e][1]),g=[],(h=f?a.slice(0,e):a).forEach((a,b)=>{let c=b?h[b-1]:f&&h[h.length-1],e=b<h.length-1?h[b+1]:f&&h[0];if(!c||!e)return g.push(a);let[i,j]=[c,e].map(b=>[b[0]-a[0],b[1]-a[1]]),[k,l]=[Math.hypot(...i),Math.hypot(...j)];if(!(Math.acos(Math.min(1,Math.max(-1,-(i[0]*j[0]+i[1]*j[1])/(k*l))))>.3))return g.push(a);let m=Math.min(d,.3*k,.3*l),n=(b,c,d)=>[a[0]+b[0]/c*d,a[1]+b[1]/c*d],[o,p]=[n(i,k,m),n(j,l,m)];g.push(n(i,k,1.5*m),o,[.25*(o[0]+p[0])+.5*a[0],.25*(o[1]+p[1])+.5*a[1]],p,n(j,l,1.5*m))}),f?[...g,g[0]]:g):a,k=new b.rj(j.map(([a,c])=>new b.wq(a,c)),i),l=j.map((a,b)=>b?Math.hypot(j[b][0]-j[b-1][0],j[b][1]-j[b-1][1]):0),m=l.reduce((a,b)=>a+b,0)||1,n=0,o=l.map(a=>(n+=a)/m),p=k.attributes.uv;for(let a=0;a<p.count;a++)p.setY(a,o[a%j.length]);v(k,{wrap:{u:2*Math.PI*Math.max(...j.map(([a])=>a)),v:m},...c})},extrude(a,c,d={}){let e=new b.Ow(a.map(([a,c])=>new b.wq(a,-c)));for(let a of d.holes||[])e.holes.push(new b.pB(a.map(([a,c])=>new b.wq(a,-c))));let f=Math.min(d.edge||0,.45*c);v(new b.Jy(e,f?{depth:c-2*f,bevelEnabled:!0,bevelThickness:f,bevelSize:f,bevelOffset:-f,bevelSegments:2}:{depth:c,bevelEnabled:!1}).translate(0,0,f).rotateX(-Math.PI/2),d)},tube(a,c,d={}){let e=new b.$7(a.map(([a,c,d])=>new b.cE(a,c,d)),!!d.closed),f=d.steps||8*a.length;if("function"!=typeof c&&!d.caps)return void v(new b.Dn(e,f,c,d.sides||8,!!d.closed),{wrap:{u:e.getLength(),v:2*Math.PI*c,ends:!0},...d});let{normals:g,binormals:h}=e.computeFrenetFrames(f,!1),i=d.sides||12,j=g.map((a,b)=>{let d=e.getPointAt(b/f),g="function"==typeof c?c(b/f):c;return Array.from({length:i},(c,e)=>{let f=e/i*Math.PI*2;return d.clone().addScaledVector(a,Math.cos(f)*g).addScaledVector(h[b],Math.sin(f)*g).toArray()})});w.skin(j,{closed:!0,fine:1,...d})},skin(a,c={}){let d=function(a,{closed:c=!1,caps:d=!1,thick:e=0,fine:f=4,flip:g=!1}={}){let[h,i]=[f,f].flat().slice(0,2),j=(a,c,d)=>{if(c<=1||a.length<3)return a;let e=new b.$7(a,d),f=(a.length-!d)*c;return Array.from({length:f+ +!d},(a,b)=>e.getPoint(b/f))},k=a.map(a=>j(a.map(a=>new b.cE(...a)),i,c)),l=k[0].map((a,b)=>j(k.map(a=>a[b]),h,!1)),[o,p]=[l[0].length,l.length],q=(a,b)=>l[(b+p)%p][a],r=c?p:p-1,s=[];for(let a=0;a<o;a++)for(let d=0;d<p;d++)m.subVectors(q(Math.min(o-1,a+1),d),q(Math.max(0,a-1),d)),n.subVectors(q(a,c?d+1:Math.min(p-1,d+1)),q(a,c?d-1:Math.max(0,d-1))),s.push(new b.cE().crossVectors(m,n));for(let a=0;a<o;a++)for(let b=0;b<p;b++){let c=s[a*p+b];if(c.lengthSq()>1e-18)c.normalize();else{let b=a?a-1:1;for(let a=0;a<p;a++)c.add(m.copy(s[b*p+a]).normalize());c.normalize()}}let t=g;if(c){let a=0;for(let c=0;c<o;c++){let d=new b.cE;for(let a=0;a<p;a++)d.addScaledVector(q(c,a),1/p);for(let b=0;b<p;b++)a+=m.subVectors(q(c,b),d).dot(s[c*p+b])}t=a<0!==g}if(t)for(let a of s)a.negate();let u=[0,0];for(let a=1;a<o;a++)u[0]=u[0]+q(a,p>>1).distanceTo(q(a-1,p>>1));for(let a=1;a<=r;a++)u[1]+=q(o>>1,a).distanceTo(q(o>>1,a-1));let v=[],w=[],x=[],y=(a,b,c,d)=>{v.push(a.x,a.y,a.z),w.push(b.x,b.y,b.z),x.push(c,d)},z=(a,b)=>{let c=(c,d)=>{let e=s[c*p+d%p];y(a?q(c,d).clone().addScaledVector(e,-a):q(c,d),b?e.clone().negate():e,c/(o-1),d/r)};for(let a=0;a<o-1;a++)for(let d=0;d<r;d++){let e=[[a,d],[a+1,d],[a+1,d+1],[a,d],[a+1,d+1],[a,d+1]];for(let[a,d]of t!==b?e.reverse():e)c(a,d)}};if(z(0,!1),e){z(e,!0);let a=(a,b,c)=>{let[d,f]=[a,b].map(([a,b])=>[q(a,b),s[a*p+b%p]]),[g,h]=[d,f].map(([a,b])=>a.clone().addScaledVector(b,-e)),i=m.subVectors(f[0],d[0]).cross(n.subVectors(g,d[0])).normalize().clone(),j=0>i.dot(n.subVectors(d[0],c));j&&i.negate();let k=[d[0],f[0],h,d[0],h,g];for(let a of j?k.reverse():k)y(a,i,0,0)};for(let b=0;b<r;b++)a([0,b],[0,b+1],q(1,b)),a([o-1,b],[o-1,b+1],q(o-2,b));if(!c)for(let b=0;b<o-1;b++)a([b,0],[b+1,0],q(b,1)),a([b,p-1],[b+1,p-1],q(b,p-2))}else if(d&&c)for(let[a,c]of[[0,1],[o-1,o-2]]){let d=new b.cE;for(let b=0;b<p;b++)d.addScaledVector(q(a,b),1/p);let e=new b.cE;for(let a=0;a<p;a++)e.addScaledVector(q(c,a),1/p);let f=d.clone().sub(e).normalize();for(let b=0;b<p;b++){let c=[d,q(a,b),q(a,b+1)];for(let a of(0>m.subVectors(c[1],d).cross(n.subVectors(c[2],d)).dot(f)&&c.reverse(),c))y(a,f,0,0)}}let A=new b.ld;return A.setAttribute("position",new b.ki(v,3)),A.setAttribute("normal",new b.ki(w,3)),A.setAttribute("uv",new b.ki(x,2)),A.userData.lengths=u,A}(a,c),[e,f]=d.userData.lengths;v(d,{wrap:{u:e,v:f,ends:!0},...c})},slab(a,c,d){v(new b.CQ(a,c).rotateX(-Math.PI/2),d)},roof(a,c,d,e={}){let f=e.flare??.18,g=[];for(let a=0;a<=14;a++){let b=a/14;g.push([Math.max(.001,1-b),d*b**1.7+f*d*(1-b)**6])}v(new b.rj(g.map(([a,c])=>new b.wq(a,c)),4).rotateY(Math.PI/4).scale(a/Math.SQRT2,1,c/Math.SQRT2),{flat:!0,...e})},wall(a,c,d,e={}){let{thick:f=.2,openings:g=[]}=e,h=Math.hypot(c[0]-a[0],c[1]-a[1]),i=-Math.atan2(c[1]-a[1],c[0]-a[0]);w.group({at:[a[0],e.base||0,a[1]],turn:i},()=>{let a=(a,c,d,g)=>{c-a>.001&&g-d>.001&&v(new b.kG(c-a,g-d,f).translate((a+c)/2,(d+g)/2,0),{...e,at:void 0,turn:void 0,scale:void 0})},c=0;for(let{at:b,width:e,sill:f=0,head:h=d}of[...g].sort((a,b)=>a.at-b.at))a(c,b,0,d),a(b,b+e,0,f),a(b,b+e,h,d),c=b+e;a(c,h,0,d)})},get vertices(){return r.reduce((a,b)=>a+b.attributes.position.count,0)},geometry(){if(!r.length)return null;let a=(0,c.M)(r,!1);return a.computeBoundingSphere(),a}};return w},"J",0,function(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}])},22560,99396,a=>{var b=a.i(90072);let c={eye:{value:new b.cE},dot:{value:new b.cE(.001,0,1)},cast:{value:new b.cE(.001,0,2)},reach:1e6},d=["aSway","aRise","aGlow"],e=`
  attribute vec4 aLeaf;
  attribute vec3 aPlant;
${d.map((a,b)=>`  #define ${a} aPlant.${"xyz"[b]}`).join("\n")}
  uniform vec3 uEye;
  uniform vec3 uDot;
  vec3 journeyThin(vec3 point, vec3 stands, float size) {
    float fine = floor(aLeaf.w) * ${(1/32768).toFixed(9)} * size;
    if (fine <= 0.0) return point;
    float far = max(distance(uEye, stands) * uDot.x, uDot.y) / fine;
    float turn = fract(aLeaf.w);
    if (turn < 0.99) far = max(far, uDot.z);
    float share = max(0.22, 1.0 / max(far, 0.0001));
    float left = clamp((share - turn) / (0.2 * share), 0.0, 1.0);
    return aLeaf.xyz + (point - aLeaf.xyz) * left * clamp(far * 1.07, 1.0, ${(1/.22).toFixed(2)});
  }
`,f=a=>d.reduce((a,b)=>a.replace(`attribute float ${b};`,""),a).replace("#include <common>",`#include <common>
${e}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = journeyThin(transformed, instanceMatrix[3].xyz, length(instanceMatrix[1].xyz));");a.s(["M",0,c,"T",0,f,"Z",0,function({gone:a,turn:b,last:c},d,e=1){let[f,g]=[0,a.length];for(;f<g;){let b=f+g>>1;a[b]>d?f=b+1:g=b}let h=Math.floor(4*e)/4;if(h<=1)return f;if(!c.has(h)){let d=a.length;for(;d&&b[d-1]>=1/h;)d-=1;c.set(h,d)}return Math.min(f,c.get(h))},"f",0,function(){let a=new b.QQ({depthPacking:b.Wq});return a.onBeforeCompile=a=>{Object.assign(a.uniforms,{uEye:c.eye,uDot:c.cast}),a.vertexShader=f(a.vertexShader)},a.customProgramCacheKey=()=>"journey-thin-depth",a},"g",0,function(a){if(a.userData.leaves)return a.userData.leaves;let c=a.attributes.position.array,e=c.length/3,f=2**Math.ceil(Math.log2(2*e)),g=new Int32Array(f).fill(-1),h=new Int32Array(e),i=new Int32Array(c.buffer,c.byteOffset,c.length);for(let a=0;a<e;a++){let b=Math.imul(i[3*a],0x466f45d)^Math.imul(i[3*a+1],0x127409f)^Math.imul(i[3*a+2],0x4f9ffb7),d=((b=Math.imul(b^b>>>15,0x2c1b3c6d))^b>>>13)&f-1;for(;g[d]>=0&&(c[3*g[d]]!==c[3*a]||c[3*g[d]+1]!==c[3*a+1]||c[3*g[d]+2]!==c[3*a+2]);)d=d+1&f-1;g[d]<0&&(g[d]=a),h[a]=g[d]}let j=a=>{for(;h[a]!==a;)a=h[a]=h[h[a]];return a};for(let a=0;a<e;a+=3)h[j(a+1)]=j(a),h[j(a+2)]=j(a);let k=new Map,[l,m,n]=[new b.cE,new b.cE,new b.cE];for(let a=0;a<e;a+=3){let d=j(a);k.has(d)||k.set(d,{faces:[],area:0,faced:new b.cE,middle:[0,0,0],long:0,tip:0});let e=k.get(d);e.faces.push(a),l.fromArray(c,3*a),m.fromArray(c,3*a+3).sub(l),n.fromArray(c,3*a+6).sub(l),e.area+=m.cross(n).length()/2,e.faced.addScaledVector(m,.5);for(let b=0;b<9;b++)e.middle[b%3]+=c[3*a+b]}let o=(a,b)=>a.faces.forEach(a=>[0,1,2].forEach(c=>b(a+c)));a.computeBoundingBox();let p=a.boundingBox,q=Math.max(p.max.x-p.min.x,p.max.y-p.min.y,p.max.z-p.min.z),r=[...k.values()],s={leaf:[0,0,0],blade:[0,0,0]};for(let a of r){a.middle=a.middle.map(b=>b/a.faces.length/3),o(a,b=>{let d=2*Math.hypot(c[3*b]-a.middle[0],c[3*b+1]-a.middle[1],c[3*b+2]-a.middle[2]);d>a.long&&Object.assign(a,{long:d,tip:b})});let b=a.faced.length()>.35*a.area;a.blade=b&&a.long>.45*q,a.wide=a.area/Math.max(a.long,1e-6)/(b?1:Math.PI),a.of=b&&s[a.blade?"blade":"leaf"],b&&[1,a.long,a.wide].forEach((b,c)=>{a.of[c]+=a.area*b})}let t=(s.leaf[1]+s.blade[1])/(s.leaf[0]+s.blade[0]);r.forEach((a,b)=>{let c=!a.of||a.long<.25*t,d=c?0:a.of[2]/a.of[0],e=c?a.wide/.4:d*4**Math.round(Math.log2(a.wide/d)/2)/(a.blade?.4:1.2);a.written=Math.fround(Math.min(32767,Math.max(1,Math.floor(32768*e)))+(c?.998:.002+(.569840291*b+.31)%1*.996)),a.gone=a.written%1<.22?1/0:Math.floor(a.written)/32768/(a.written%1)}),r.sort((a,b)=>b.gone-a.gone);let u=new Float32Array(4*e),v=new Int32Array(e),[w,x]=[new Float32Array(e/3),new Float32Array(e/3)],y=0;for(let a of r)o(a,b=>{let d;v[y]=b;let e=[c[3*b],c[3*b+1],c[3*b+2]];if(a.blade){let[b,f]=[3*a.area/a.long,e];o(a,a=>{let d=[c[3*a],c[3*a+1],c[3*a+2]],g=Math.hypot(d[0]-e[0],d[1]-e[1],d[2]-e[2]);g>1e-6&&g<b&&([b,f]=[g,d])}),d=e.map((a,b)=>(a+f[b])/2)}else{let b=a.middle.map((b,d)=>(c[3*a.tip+d]-b)*2/a.long),f=b.reduce((b,c,d)=>b+c*(e[d]-a.middle[d]),0);d=a.middle.map((a,c)=>a+b[c]*f)}u.set([...d,a.written],4*y),w[Math.floor(y/3)]=a.gone,x[Math.floor(y/3)]=a.written%1,y+=1});for(let[c,{array:d,itemSize:f,normalized:g}]of Object.entries(a.attributes)){let h=new d.constructor(d.length);for(let a=0;a<e;a++)for(let b=0;b<f;b++)h[a*f+b]=d[v[a]*f+b];a.setAttribute(c,new b.f5(h,f,g))}a.setAttribute("aLeaf",new b.f5(u,4));let z=new Float32Array(3*e);return d.forEach((b,c)=>a.attributes[b]?.array.forEach((a,b)=>{z[3*b+c]=a})),a.setAttribute("aPlant",new b.f5(z,3)),a.userData.leaves={gone:w,turn:x,last:new Map}}],99396);let g={on:!1,drawing:!1,map:{value:null},depth:{value:null},matrix:{value:new b.nd},back:{value:new b.nd},set:{value:new b.$i(0,0,.03,540)}},h=`
  uniform sampler2D uMirror;
  uniform highp sampler2D uMirrorDepth;
  uniform mat4 uMirrorMatrix;
  uniform mat4 uMirrorBack;
  uniform vec4 uMirrorSet;
  // How much of what is seen here is the mirror's.
  float journeyLevel(vec3 at, vec3 plain) {
    return uMirrorSet.y * (1.0 - smoothstep(uMirrorSet.z, uMirrorSet.z * 1.6, abs(at.y - uMirrorSet.x))) * smoothstep(0.93, 0.99, plain.y);
  }
  vec3 journeyReflected(vec3 at, vec3 facing, float rough) {
    vec4 place = uMirrorMatrix * vec4(at, 1.0);
    vec2 uv = place.xy / place.w;
    float far = distance(at, cameraPosition);
    // What stands there, and how far off it is: near its foot it is sharp.
    float off = 0.0;
    for (int i = 0; i < 3; i++) {
      vec2 here = uv + vec2(0.0, float(i - 1) * 0.02);
      vec4 seen = uMirrorBack * vec4(vec3(here, textureLod(uMirrorDepth, here, 0.0).r) * 2.0 - 1.0, 1.0);
      off += min(distance(seen.xyz / seen.w, at), 60.0) / 3.0;
    }
    float share = off / (off + far);
    // Bumps turn the way it looks, by more the further off the thing is.
    uv += facing.xz * vec2(0.9, -0.9) * share * 0.35;
    float wide = rough * rough * share;
    float lod = clamp(log2(max(1.0, wide * uMirrorSet.w * 0.9)), 0.0, 6.0);
    vec3 sum = vec3(0.0);
    float weigh = 0.0;
    for (int i = -3; i <= 3; i++) {
      float k = exp(-float(i * i) * 0.22);
      vec2 to = uv + vec2(float(i & 1) * 0.35 - 0.17, float(i)) * wide * vec2(0.5, 0.62);
      sum += k * textureLod(uMirror, clamp(to, 0.001, 0.999), lod).rgb;
      weigh += k;
    }
    return sum / weigh;
  }
`,i=new b.nd().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);a.s(["S",0,g,"g",0,function({y:a=0,strength:d=1,scale:e=.5,reach:f=.03}={}){g.on=!0,g.set.value.set(a,0,f,540);let h=new b.zm,j=new b.nd,k=new b.cE,l=new b.cE,m=new b.cE,n=new b._m,o=new b.$i,p=new b.$i,q=null;return{draw(f,r,s,t,u,v=!1){let w=Math.max(16,Math.round(t*e)),x=Math.max(16,Math.round(u*e));if(q&&q.width===w&&q.height===x||(q?.depthTexture?.dispose(),q?.dispose(),q=new b.qL(w,x,{type:b.HN,samples:4,generateMipmaps:!0,minFilter:b.Q4,depthTexture:new b.ei(w,x)}),g.map.value=q.texture,g.depth.value=q.depthTexture),v||s.position.y<=a+.01){g.set.value.y=0;return}j.extractRotation(s.matrixWorld),k.copy(s.position),l.set(0,0,-1).applyMatrix4(j).add(k),m.set(0,1,0).applyMatrix4(j),k.y=2*a-k.y,l.y=2*a-l.y,m.y=-m.y,h.position.copy(k),h.up.copy(m),h.lookAt(l),h.near=s.near,h.far=s.far,h.updateMatrixWorld(),h.projectionMatrix.copy(s.projectionMatrix),n.setFromNormalAndCoplanarPoint(m.set(0,1,0),l.set(0,a+3e-4,0)).applyMatrix4(h.matrixWorldInverse),o.set(n.normal.x,n.normal.y,n.normal.z,n.constant);let y=h.projectionMatrix.elements;p.set((Math.sign(o.x)+y[8])/y[0],(Math.sign(o.y)+y[9])/y[5],-1,(1+y[10])/y[14]),o.multiplyScalar(2/o.dot(p)),y[2]=o.x,y[6]=o.y,y[10]=o.z+1,y[14]=o.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),j.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),g.matrix.value.multiplyMatrices(i,j),g.back.value.copy(j).invert(),g.set.value.y=0,g.set.value.w=x,f.setRenderTarget(q),g.drawing=!0;let{x:z,z:A}=c.dot.value;Object.assign(c.dot.value,{x:1.5*z/e,z:Math.max(A,4-3*e)}),f.render(r,h),Object.assign(c.dot.value,{x:z,z:A}),g.drawing=!1,f.setRenderTarget(null),g.set.value.y=d},dispose(){g.on=!1,g.map.value=g.depth.value=null,q?.depthTexture?.dispose(),q?.dispose()}}},"s",0,h,"v",0,()=>({uMirror:g.map,uMirrorDepth:g.depth,uMirrorMatrix:g.matrix,uMirrorBack:g.back,uMirrorSet:g.set})],22560)},32441,a=>{var b=a.i(90072),c=a.i(60223);let d=new b.VT,e=new b.qL(1,1),f=new Map;a.s(["O",0,function(a,b=!1){return f.set(a,b),()=>f.delete(a)},"X",0,function(a,b,f=()=>{},g=null){let h=(0,c.W)(),i=!1;g?.addEventListener("dispose",()=>i=!0);let j=a.getRenderTarget();a.setRenderTarget(e);let k=a.compileAsync(b,d);return a.setRenderTarget(j),k.then(()=>{if(i)return;let b=a.getRenderTarget();f(),a.setRenderTarget(b)}).finally(h)},"l",0,f])},64279,66841,a=>{var b=a.i(90072),c=a.i(8560),d=a.i(65179),e=a.i(22560),f=a.i(82436),g=a.i(85770),h=a.i(32441);let i=`
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 outColor;
#define TAU 6.2831853
uvec2 pcg(uvec2 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  return v;
}
vec2 hash(vec2 cell, float seed) { return vec2(pcg(uvec2(ivec2(cell) + ivec2(seed * 131.0, seed * 57.0) + 7000))) / 4294967295.0; }
// Noise that repeats every \`per\` cells: values 0 to 1, and slopes -1 to 1.
float sq(float x) { return x * x; }
float vn(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(mod(i, per), s).x, hash(mod(i + vec2(1, 0), per), s).x, f.x), mix(hash(mod(i + vec2(0, 1), per), s).x, hash(mod(i + vec2(1, 1), per), s).x, f.x), f.y);
}
float slopeAt(vec2 i, vec2 f, vec2 o, vec2 per, float s) {
  float a = hash(mod(i + o, per), s).x * TAU;
  return dot(vec2(cos(a), sin(a)), f - o);
}
float gn(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return 1.5 * mix(mix(slopeAt(i, f, vec2(0), per, s), slopeAt(i, f, vec2(1, 0), per, s), u.x), mix(slopeAt(i, f, vec2(0, 1), per, s), slopeAt(i, f, vec2(1), per, s), u.x), u.y);
}
float fbm(vec2 p, vec2 per, int octaves, float s) {
  float sum = 0.0, amp = 0.5;
  for (int o = 0; o < octaves; o++) { sum += amp * gn(p, per, s + float(o)); p *= 2.0; per *= 2.0; amp *= 0.5; }
  return 0.5 + 0.62 * sum;
}
float ridged(vec2 p, vec2 per, int octaves, float s) {
  float sum = 0.0, amp = 0.55;
  for (int o = 0; o < octaves; o++) { float n = 1.0 - abs(gn(p, per, s + float(o))); sum += amp * n * n; p *= 2.0; per *= 2.0; amp *= 0.5; }
  return sum;
}
// Cells round scattered points: how far to the nearest and the next, and two numbers of its own.
vec4 cells(vec2 p, vec2 per, float loose, float s) {
  vec2 i = floor(p), f = fract(p);
  float one = 9.0, two = 9.0;
  vec2 own = vec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y);
    vec2 at = hash(mod(i + o, per), s);
    float d = length(o + 0.5 + (at - 0.5) * loose - f);
    if (d < one) { two = one; one = d; own = hash(mod(i + o, per), s + 9.0); } else if (d < two) two = d;
  }
  return vec4(one, two, own);
}
// Split stone: each cell a flat face lying at its own height and tipped its own way, worn where
// two meet. Its height, how far to the next face, and a number of its own.
vec3 faces(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  float one = 9.0, two = 9.0;
  vec3 sum = vec3(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = mod(i + vec2(x, y), per), d = vec2(x, y) + hash(c, s) - f, own = hash(c, s + 9.0);
    float far = length(d);
    if (far < one) { two = one; one = far; } else if (far < two) two = far;
    sum += exp(-15.0 * far) * vec3(0.5 + 0.7 * (own.x - 0.5) + 1.7 * dot(d, own - 0.5), own.y, 1.0);
  }
  return vec3(sum.x / sum.z, two - one, sum.y / sum.z);
}
float two(float w, float t) { return mix(clamp(t, 0.0, 1.0) * 0.2, 0.3 + 0.7 * clamp(t, 0.0, 1.0), w); }
// The grain of a board, q.x along it and q.y across: a trunk's rings, cut through lengthwise. Off to
// the sides of its heart they run straight, and over it they close in long arches. Every year is
// pale and ends in a dark line; some are marked and some hardly show.
vec3 grain(vec2 q, vec2 per, float rings, float s) {
  float bend = gn(q * vec2(2.0, 3.0), per * vec2(2.0, 3.0), s) * 0.035 + gn(q * vec2(5.0, 16.0), per * vec2(5.0, 16.0), s + 1.0) * 0.006;
  float heart = 0.5 - abs(fract(q.y + bend) - 0.5), cut = 0.02 + 0.16 * vn(vec2(q.x * 2.0, 0.5), vec2(per.x * 2.0, 4.0), s + 6.0);
  heart = 0.5 - sqrt((0.5 - heart) * (0.5 - heart) + 0.0006);
  float age = rings * (sqrt(heart * heart + cut * cut) + 0.3 * bend);
  age += 1.4 * (vn(vec2(age * 0.31, 0.5), vec2(999.0), s + 7.0) - 0.5);
  float ring = fract(age), late = smoothstep(0.2, 0.92, ring) * (1.0 - smoothstep(0.92, 1.0, ring)) * (0.3 + hash(vec2(floor(age), 1.0), s + 8.0).x);
  float fibre = vn(q * vec2(5.0, 190.0), per * vec2(5.0, 190.0), s + 2.0) * 0.55 + vn(q * vec2(11.0, 340.0), per * vec2(11.0, 340.0), s + 3.0) * 0.45;
  float pore = smoothstep(0.74, 0.92, vn(q * vec2(34.0, 360.0), per * vec2(34.0, 360.0), s + 4.0)) * (0.4 + 0.6 * late);
  float broad = fbm(q * vec2(1.0, 4.0), per * vec2(1.0, 4.0), 4, s + 5.0);
  return vec3(0.5 + 0.3 * (fibre - 0.5) - 0.5 * pore - 0.18 * late, 0.7 - 0.42 * late + 0.24 * (fibre - 0.5) + 0.5 * (broad - 0.5) - 0.3 * pore, 0.42 + 0.3 * late - 0.2 * (fibre - 0.5) + 0.3 * pore);
}
`,j=`
void main() {
  float h, t, r;
  stuff(vUv, h, t, r);
  outColor = vec4(h, t, r, 1.0);
}
`,k=`
precision highp float;
precision highp int;
out vec4 outColor;
uniform highp sampler2D uMap;
uniform float uTall;
float high(ivec2 at) {
  ivec2 size = textureSize(uMap, 0);
  return texelFetch(uMap, (at + size) % size, 0).r;
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec3 here = texelFetch(uMap, at, 0).rgb;
  vec2 slope = vec2(high(at + ivec2(1, 0)) - high(at - ivec2(1, 0)), high(at + ivec2(0, 1)) - high(at - ivec2(0, 1))) * 0.5 * float(textureSize(uMap, 0).x) * uTall;
  outColor = vec4(-slope / sqrt(1.0 + dot(slope, slope)) * 0.5 + 0.5, clamp(here.g, 0.0, 1.0), clamp(here.b, 0.0, 1.0));
}
`,l={wood:[.0022,"vec3 g = grain(p, vec2(1), 80.0, 1.0); h = g.x; t = g.y; r = g.z;"],planks:[.004,`
    float rows = 8.0, row = floor(p.y * rows), y = fract(p.y * rows);
    vec2 own = hash(vec2(row, 3), 5.0);
    float x = fract(p.x + own.x), joint = 0.5 + 0.24 * (own.y - 0.5), side = step(joint, x);
    vec2 board = hash(vec2(row, side), 8.0);
    float edge = min(min(y, 1.0 - y) * 0.125, min(abs(x - joint), min(x, 1.0 - x)));
    float gap = smoothstep(0.0006, 0.0032, edge);
    vec3 g = grain(vec2(p.x + board.x, y * 0.32 + board.y * 7.0), vec2(1, 64), 48.0, 2.0);
    h = mix(0.0, 0.62 + 0.3 * (g.x - 0.5) + 0.12 * board.x, gap); t = (g.y + 0.34 * (board.y - 0.5)) * mix(0.25, 1.0, gap); r = mix(0.9, g.z, gap);`],bark:[.05,`
    vec2 q = p + vec2(0.03 * gn(p * vec2(4, 9), vec2(4, 9), 3.0), 0.024 * gn(p * vec2(3, 7), vec2(3, 7), 2.0) + 0.006 * gn(p * vec2(12, 26), vec2(12, 26), 7.0));
    vec4 c = cells(q * vec2(5, 17), vec2(5, 17), 1.0, 1.0), k = cells(q * vec2(17, 34), vec2(17, 34), 1.0, 6.0); float plate = smoothstep(0.02, 0.4, c.y - c.x), chip = smoothstep(0.0, 0.14, k.y - k.x);
    float fibre = fbm(p * vec2(12, 88), vec2(12, 88), 3, 4.0), broad = fbm(p * vec2(3, 6), vec2(3, 6), 4, 9.0);
    h = plate * (0.52 + 0.22 * c.z + 0.16 * chip) + 0.26 * (fibre - 0.5); t = 0.1 + 0.52 * plate * (0.72 + 0.5 * c.w) + 0.12 * chip * plate + 0.42 * (fibre - 0.5) + 0.5 * (broad - 0.5); r = 0.75 - 0.25 * plate;`],brushed:[6e-4,`
    float line = vn(p * vec2(3, 380), vec2(3, 380), 1.0) * 0.6 + vn(p * vec2(7, 250), vec2(7, 250), 2.0) * 0.4;
    float broad = fbm(p * vec2(2, 5), vec2(2, 5), 3, 3.0); h = line; t = 0.5 + 0.8 * (line - 0.5) + 0.3 * (broad - 0.5); r = 0.5 + 0.5 * (line - 0.5) + 0.7 * (broad - 0.5);`],polished:[4e-4,`
    float broad = fbm(p * 3.0, vec2(3), 5, 1.0); float hair = smoothstep(0.86, 0.98, vn(p * vec2(4, 340), vec2(4, 340), 3.0));
    h = 0.5 - 0.2 * hair; t = 0.5 + 0.4 * (broad - 0.5); r = 0.36 + 0.9 * (broad - 0.42) + 0.2 * hair;`],cast:[.004,`
    float grit = fbm(p * 60.0, vec2(60), 3, 1.0); vec4 c = cells(p * 22.0, vec2(22), 1.0, 2.0);
    float pit = (1.0 - smoothstep(0.08, 0.22, c.x)) * step(0.8, c.z); h = grit - 0.7 * pit; t = 0.55 + 0.6 * (grit - 0.5) - 0.4 * pit; r = 0.5 + 0.6 * (grit - 0.5) + 0.3 * pit;`],hammered:[.022,`
    vec4 c = cells(p * 9.0, vec2(9), 0.9, 1.0); h = c.x * c.x * 1.3; t = 0.35 + 0.8 * h; r = 0.4 + 0.3 * (vn(p * 90.0, vec2(90), 2.0) - 0.5) + 0.3 * h;`],patina:[.004,`
    float m = fbm(p * 3.0 + 0.9 * vec2(gn(p * 4.0, vec2(4), 7.0), gn(p * 4.0, vec2(4), 8.0)), vec2(3), 6, 1.0); float fine = fbm(p * 40.0, vec2(40), 3, 4.0);
    float w = smoothstep(0.44, 0.56, m + 0.12 * (fine - 0.5)); h = 0.3 * fine + 0.35 * (1.0 - w); t = two(w, 0.5 + 0.9 * (fine - 0.5) + 0.8 * (m - 0.5)); r = mix(0.86, 0.32, w) + 0.3 * (fine - 0.5);`],painted:[.0016,"float peel = gn(p * 46.0, vec2(46), 1.0) * 0.6 + gn(p * 90.0, vec2(90), 2.0) * 0.4; h = 0.5 + 0.5 * peel; float broad = fbm(p * 3.0, vec2(3), 4, 3.0); t = broad; r = 0.5 + 1.0 * (broad - 0.5);"],knurl:[.045,"vec2 q = vec2(p.x + p.y, p.x - p.y) * 10.0; vec2 f = 1.0 - abs(fract(q) * 2.0 - 1.0); h = min(1.0, min(f.x, f.y) * 1.5); t = 0.1 + 0.85 * h; r = 0.7 - 0.4 * h;"],marble:[4e-4,`
    vec2 q = p + 0.12 * vec2(gn(p * 3.0, vec2(3), 1.0), gn(p * 3.0, vec2(3), 2.0)) + 0.045 * vec2(gn(p * 9.0, vec2(9), 3.0), gn(p * 9.0, vec2(9), 4.0));
    float broad = fbm(q * 2.0, vec2(2), 5, 5.0); float strong = abs(gn(q * vec2(2, 3), vec2(2, 3), 6.0)); float thin = abs(gn(q * vec2(5, 4), vec2(5, 4), 7.0));
    float vein = (1.0 - smoothstep(0.0, 0.10 + 0.10 * broad, strong)) * (0.35 + 0.65 * smoothstep(0.35, 0.65, broad)) + 0.5 * (1.0 - smoothstep(0.0, 0.05, thin)) * smoothstep(0.5, 0.75, fbm(p * 3.0, vec2(3), 3, 9.0));
    h = 0.5; t = clamp(0.98 - 0.85 * vein - 0.35 * (0.5 - broad), 0.0, 1.0); r = 0.5 + 0.6 * (fbm(p * 5.0, vec2(5), 4, 11.0) - 0.5);`],terrazzo:[6e-4,`
    vec4 a = cells(p * 13.0, vec2(13), 1.0, 1.0), b = cells(p * 31.0, vec2(31), 1.0, 2.0), c = cells(p * 70.0, vec2(70), 1.0, 3.0);
    float big = smoothstep(0.06, 0.09, a.y - a.x) * step(0.5, a.z), mid = smoothstep(0.08, 0.13, b.y - b.x) * step(0.55, b.z), small = smoothstep(0.1, 0.2, c.y - c.x) * step(0.62, c.z);
    float w = max(big, max(mid, small)); float own = big > 0.5 ? a.w : mid > 0.5 ? b.w : c.w; h = 0.5; t = two(w, own); r = 0.45 + 0.2 * (own - 0.5) + 0.5 * (fbm(p * 4.0, vec2(4), 4, 8.0) - 0.5);`],concrete:[.0022,`
    float blot = fbm(p * 2.0 + 0.3 * vec2(gn(p * 3.0, vec2(3), 11.0)), vec2(2), 6, 1.0), fine = fbm(p * 70.0, vec2(70), 3, 4.0); vec4 c = cells(p * 30.0, vec2(30), 1.0, 5.0), k = cells(p * 11.0, vec2(11), 1.0, 6.0);
    float pit = (1.0 - smoothstep(0.05, 0.16, c.x)) * step(0.78, c.z) + (1.0 - smoothstep(0.03, 0.08, k.x)) * step(0.6, k.z);
    h = 0.6 + 0.22 * (fine - 0.5) + 0.2 * (blot - 0.5) - 0.6 * min(pit, 1.0); t = 0.58 + 1.0 * (blot - 0.5) + 0.22 * (fine - 0.5) - 0.42 * min(pit, 1.0); r = 0.55 - 0.9 * (blot - 0.5) + 0.3 * (fine - 0.5);`],shuttered:[.0042,`
    float rows = 12.0, row = floor(p.y * rows), y = fract(p.y * rows); vec2 own = hash(vec2(row, 1), 3.0); float x = fract(p.x + own.x);
    vec3 g = grain(vec2(p.x + own.x, y * 0.3 + own.y * 5.0), vec2(1, 64), 36.0, 4.0); float edge = min(min(y, 1.0 - y) / rows, min(x, 1.0 - x) * 0.7); float seam = 1.0 - smoothstep(0.0, 0.0028, edge);
    float blot = fbm(p * 2.0, vec2(2), 5, 1.0); vec4 c = cells(p * 24.0, vec2(24), 1.0, 6.0); float pit = (1.0 - smoothstep(0.05, 0.13, c.x)) * step(0.84, c.z);
    h = 0.42 + 0.16 * own.y + 0.3 * (g.x - 0.5) + 0.42 * seam - 0.5 * pit; t = 0.52 + 0.8 * (blot - 0.5) + 0.36 * (own.y - 0.5) + 0.24 * (g.y - 0.6) - 0.3 * pit - 0.12 * seam; r = 0.5 + 0.4 * (g.z - 0.5) - 0.5 * (blot - 0.5);`],rock:[.05,`
    vec2 q = p + 0.04 * vec2(gn(p * 5.0, vec2(5), 1.0), gn(p * 5.0, vec2(5), 2.0)) + 0.01 * vec2(gn(p * 19.0, vec2(19), 3.0), gn(p * 19.0, vec2(19), 4.0));
    vec3 a = faces(q * vec2(4, 6), vec2(4, 6), 5.0), b = faces(q * vec2(11, 17), vec2(11, 17), 6.0), c = faces(q * vec2(31, 43), vec2(31, 43), 7.0); float big = fbm(q * vec2(2, 3), vec2(2, 3), 6, 12.0), fine = fbm(p * 34.0, vec2(34), 5, 9.0), beds = fbm(vec2(q.x * 3.0, q.y * 34.0), vec2(3, 34), 3, 16.0);
    float split = (1.0 - smoothstep(0.0, 0.07, a.y)) * smoothstep(0.42, 0.62, fbm(p * 4.0, vec2(4), 3, 15.0)), face = 0.55 * a.x + 0.3 * b.x + 0.12 * c.x;
    h = face + 0.3 * big + 0.12 * (fine - 0.5) + 0.07 * (beds - 0.5) - 0.12 * split; t = 0.5 + 0.55 * (face - 0.48) + 0.7 * (big - 0.5) + 0.36 * (fine - 0.5) + 0.26 * (beds - 0.5) + 0.2 * (a.z - 0.5) + 0.16 * (b.z - 0.5) - 0.3 * split; r = 0.5 + 0.4 * (fine - 0.5) - 0.2 * (a.z - 0.5);`],paving:[.006,`
    vec2 q = p * vec2(3, 4); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 id = mod(floor(q), vec2(3, 4)), f = fract(q); vec2 own = hash(id, 2.0);
    vec2 m = min(f, 1.0 - f) / vec2(3, 4); float wob = 0.0012 * gn(p * 30.0, vec2(30), 7.0); float w = smoothstep(0.0028, 0.006, min(m.x, m.y) + wob);
    float fine = fbm(p * 26.0, vec2(26), 5, 3.0), broad = fbm(p * 4.0 + own * 3.0, vec2(4), 3, 5.0); h = mix(0.05, 0.7 + 0.25 * (fine - 0.5) + 0.2 * (own.x - 0.5) + 0.12 * dot(f - 0.5, own - 0.5), w); t = two(w, 0.5 + 0.55 * (own.y - 0.5) + 0.7 * (broad - 0.5) + 0.4 * (fine - 0.5)); r = mix(0.95, 0.5 + 0.8 * (broad - 0.5), w);`],cobble:[.045,`
    vec4 c = cells(p * 9.0, vec2(9), 0.62, 1.0); float w = smoothstep(0.05, 0.16, c.y - c.x), fine = fbm(p * 40.0, vec2(40), 4, 3.0); float dome = 1.0 - smoothstep(0.0, 0.75, c.x);
    h = mix(0.0, 0.35 + 0.6 * sqrt(max(dome, 0.0)) + 0.1 * (fine - 0.5), w); t = two(w, 0.35 + 0.5 * c.z + 0.4 * (fine - 0.5)); r = mix(0.95, 0.35 + 0.5 * c.w, w);`],brick:[.0085,`
    vec2 q = p * vec2(8, 24); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 id = mod(floor(q), vec2(8, 24)), f = fract(q); vec2 own = hash(id, 2.0);
    vec2 m = min(f, 1.0 - f) / vec2(8, 24); float wob = 0.0011 * gn(p * 60.0, vec2(60), 7.0) + 0.0007 * gn(p * 130.0, vec2(130), 8.0); float w = smoothstep(0.0022, 0.0042, min(m.x, m.y) + wob);
    float fine = fbm(p * 90.0, vec2(90), 3, 3.0), broad = fbm(p * vec2(9, 20), vec2(9, 20), 3, 5.0); h = mix(0.18 + 0.2 * fine, 0.72 + 0.3 * (fine - 0.5) + 0.16 * (own.x - 0.5), w); t = two(w, 0.46 + 0.95 * (own.y - 0.5) + 0.5 * (broad - 0.5) + 0.5 * (fine - 0.5)); r = 0.6 + 0.4 * (fine - 0.5);`],tiles:[.005,`
    vec2 q = p * 6.0; vec2 id = mod(floor(q), vec2(6)), f = fract(q), own = hash(id, 2.0); vec2 m = min(f, 1.0 - f); float e = min(m.x, m.y); float w = smoothstep(0.012, 0.024, e);
    float wave = gn(p * 14.0, vec2(14), 4.0) * 0.5 + gn(p * 30.0, vec2(30), 5.0) * 0.2; h = mix(0.1, 0.62 + 0.3 * smoothstep(0.02, 0.09, e) + 0.03 * wave + 0.16 * dot(f - 0.5, own - 0.5), w); t = two(w, 0.5 + 0.6 * (own.x - 0.5) + 0.25 * wave); r = mix(1.0, 0.36 + 0.3 * own.y, w);`],asphalt:[.012,`
    vec4 a = cells(p * 80.0, vec2(80), 1.0, 1.0), b = cells(p * 42.0, vec2(42), 1.0, 2.0); float broad = fbm(p * 3.0, vec2(3), 5, 3.0); h = 0.6 * (1.0 - a.x) + 0.5 * (1.0 - b.x) * step(0.5, b.z); t = 0.24 + 0.4 * a.z * (1.0 - a.x) + 0.3 * step(0.86, b.z) * (1.0 - b.x) + 0.5 * (broad - 0.5); r = 0.5 + 0.3 * (a.w - 0.5);`],wet:[.0052,`
    vec4 a = cells(p * 170.0, vec2(170), 1.0, 1.0), b = cells(p * 90.0, vec2(90), 1.0, 2.0); float broad = fbm(p * 2.0 + 0.4 * vec2(gn(p * 5.0, vec2(5), 6.0), gn(p * 5.0, vec2(5), 7.0)), vec2(2), 6, 3.0);
    float pool = smoothstep(0.5, 0.6, broad); float stone = 0.6 * (1.0 - a.x) + 0.45 * (1.0 - b.x) * step(0.5, b.z); h = mix(stone, 0.9, pool); t = mix(0.3 + 0.36 * a.z * (1.0 - a.x), 0.12, pool); r = mix(0.62 + 0.26 * (a.w - 0.5) - 0.7 * smoothstep(0.36, 0.52, broad) * 0.5, 0.0, pool);`],plaster:[.005,`
    vec2 q = p + 0.08 * vec2(gn(p * 3.0, vec2(3), 1.0), gn(p * 3.0, vec2(3), 2.0)); float stroke = fbm(q * vec2(5, 9), vec2(5, 9), 5, 3.0), fine = fbm(p * 80.0, vec2(80), 3, 6.0); h = 0.7 * stroke + 0.12 * fine; t = 0.5 + 0.9 * (stroke - 0.5) + 0.12 * (fine - 0.5); r = 0.5 + 0.7 * (0.5 - stroke);`],clay:[.0035,`
    float turn = vn(p * vec2(2, 70), vec2(2, 70), 1.0) * 0.6 + vn(p * vec2(3, 150), vec2(3, 150), 2.0) * 0.4, broad = fbm(p * 4.0, vec2(4), 5, 3.0), grit = fbm(p * 110.0, vec2(110), 2, 5.0); vec4 c = cells(p * 60.0, vec2(60), 1.0, 6.0); float speck = (1.0 - smoothstep(0.05, 0.2, c.x)) * step(0.88, c.z);
    h = 0.5 + 0.45 * (turn - 0.5) + 0.3 * (grit - 0.5); t = 0.55 + 0.4 * (turn - 0.5) + 0.8 * (broad - 0.5) - 0.5 * speck; r = 0.5 + 0.6 * (grit - 0.5);`],linen:[.0075,`
    vec2 q = p * 48.0; vec2 slub = vec2(vn(vec2(p.x * 9.0, floor(q.y)), vec2(9, 48), 1.0), vn(vec2(floor(q.x), p.y * 9.0), vec2(48, 9), 2.0)); vec2 f = fract(q); float over = mod(floor(q.x) + floor(q.y), 2.0);
    float along = sqrt(max(0.0, 1.0 - sq((f.y * 2.0 - 1.0) / (0.72 + 0.4 * slub.x)))) * (0.45 + 0.55 * sin(3.14159 * f.x)), down = sqrt(max(0.0, 1.0 - sq((f.x * 2.0 - 1.0) / (0.72 + 0.4 * slub.y)))) * (0.45 + 0.55 * sin(3.14159 * f.y));
    h = over > 0.5 ? max(along, 0.3 * down) : max(down, 0.3 * along); t = 0.1 + 0.6 * h + 0.42 * ((over > 0.5 ? slub.x : slub.y) - 0.25); r = 0.5 + 0.3 * (1.0 - h);`],twill:[.007,`
    vec2 q = p * 48.0; vec2 f = fract(q); float k = mod(floor(q.x) + floor(q.y), 3.0); float own = hash(mod(floor(vec2(q.x, 0.0)), vec2(48)), 2.0).x, fuzz = vn(p * 260.0, vec2(260), 4.0);
    float w = step(k, 1.5); float across = f.x * 2.0 - 1.0, run = (k + f.y) / 2.0; h = w > 0.5 ? sqrt(max(0.0, 1.0 - across * across)) * (0.5 + 0.5 * sin(3.14159 * clamp(run, 0.0, 1.0))) : 0.35 * sqrt(max(0.0, 1.0 - sq(f.y * 2.0 - 1.0)));
    t = two(w, 0.25 + 0.5 * h + 0.4 * (own - 0.5) + 0.3 * (fuzz - 0.5)); r = 0.5;`],knit:[.03,`
    vec2 q = p * vec2(18, 24); float x = abs(fract(q.x) * 2.0 - 1.0), y = fract(q.y + x * 0.62), fuzz = vn(p * vec2(300, 200), vec2(300, 200), 2.0); float d = abs(y * 2.0 - 1.0); float yarn = sqrt(max(0.0, 1.0 - d * d * 1.25)) * smoothstep(0.0, 0.22, x) * (1.0 - smoothstep(0.86, 1.02, x));
    h = yarn + 0.08 * fuzz; t = 0.08 + 0.8 * yarn + 0.24 * (fuzz - 0.5); r = 0.5;`],velvet:[.003,`
    vec2 q = p + 0.14 * vec2(gn(p * 2.0, vec2(2), 1.0), gn(p * 3.0, vec2(3), 2.0)); float crush = fbm(q * 3.0, vec2(3), 4, 3.0), pile = vn(p * 420.0, vec2(420), 5.0); h = 0.25 * pile + 0.7 * crush; t = 0.5 + 1.3 * (crush - 0.5) + 0.25 * (pile - 0.5); r = 0.5;`],carpet:[.02,"vec4 c = cells(p * 42.0, vec2(42), 0.7, 1.0); float fuzz = vn(p * 400.0, vec2(400), 2.0); h = 0.85 * (1.0 - c.x) + 0.15 * fuzz; t = 0.05 + 0.75 * (1.0 - c.x) + 0.25 * (c.z - 0.5) + 0.2 * (fuzz - 0.5); r = 0.5;"],leather:[.0075,`
    vec2 q = p + 0.012 * vec2(gn(p * 14.0, vec2(14), 5.0), gn(p * 14.0, vec2(14), 6.0)); vec4 c = cells(q * 40.0, vec2(40), 1.0, 1.0), k = cells(q * 15.0, vec2(15), 1.0, 2.0); float crease = smoothstep(0.02, 0.2, c.y - c.x), fold = smoothstep(0.0, 0.1, k.y - k.x), broad = fbm(p * 3.0, vec2(3), 4, 3.0);
    h = 0.62 * crease * (0.75 + 0.25 * (1.0 - c.x)) + 0.3 * fold; t = 0.12 + 0.5 * crease + 0.2 * fold + 0.55 * (broad - 0.4); r = 0.72 - 0.35 * crease + 0.5 * (broad - 0.5);`],paper:[.0016,"float a = fbm(p * 40.0, vec2(40), 4, 1.0), b = vn(p * vec2(30, 160), vec2(30, 160), 3.0), c = vn(p * vec2(160, 30), vec2(160, 30), 4.0); h = 0.5 * a + 0.25 * (b + c); t = 0.5 + 0.7 * (a - 0.5) + 0.25 * (b * c - 0.25); r = 0.5 + 0.3 * (a - 0.5);"],card:[.0018,"float flute = 0.5 + 0.5 * sin(p.y * TAU * 56.0), a = fbm(p * 46.0, vec2(46), 3, 1.0), b = smoothstep(0.7, 0.9, vn(p * vec2(60, 150), vec2(60, 150), 3.0)); h = 0.3 * flute + 0.35 * a; t = 0.55 + 0.6 * (a - 0.5) - 0.3 * b + 0.08 * flute; r = 0.5;"],turf:[.014,`
    float top = 0.0, own1 = 0.5;
    for (int k = 0; k < 9; k++) {
      vec2 per = vec2(24.0 + 4.0 * float(k)), q = p * per, i = floor(q), f = fract(q); float s = 3.0 + 11.0 * float(k);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(x, y), root = hash(mod(i + o, per), s), own = hash(mod(i + o, per), s + 5.0), d = f - o - root; float turn = own.x * TAU; vec2 way = vec2(cos(turn), sin(turn));
        float far = dot(d, way) / (0.75 + 0.25 * own.y), side = dot(d, vec2(-way.y, way.x)) - 0.3 * (own.y - 0.5) * far * far, wide = 0.1 * sqrt(clamp(1.0 - far, 0.0, 1.0)) * smoothstep(-0.05, 0.1, far);
        float stands = (0.2 + 0.4 * own.y + 0.45 * clamp(far, 0.0, 1.0)) * smoothstep(0.0, 0.8, 1.0 - abs(side) / max(wide, 0.001));
        if (stands > top) { top = stands; own1 = own.y; }
      }
    }
    float broad = fbm(p * 4.0, vec2(4), 5, 7.0); h = 0.8 * top + 0.2 * broad; t = -0.02 + 0.68 * top + 0.2 * (own1 - 0.5) + 0.85 * (broad - 0.5); r = 0.5;`],soil:[.035,`
    vec4 c = cells(p * 26.0, vec2(26), 1.0, 1.0); float a = fbm(p * 9.0, vec2(9), 6, 2.0), clod = (1.0 - c.x) * step(0.55, c.z); h = 0.75 * a + 0.35 * clod; t = 0.2 + 0.9 * (a - 0.25) + 0.2 * clod; r = 0.5 + 0.4 * (a - 0.5);`],gravel:[.03,`
    vec4 a = cells(p * 22.0, vec2(22), 0.95, 1.0), b = cells(p * 46.0, vec2(46), 1.0, 2.0); float da = 1.0 - smoothstep(0.1, 0.62, a.x), db = 0.55 * (1.0 - smoothstep(0.1, 0.6, b.x)); float big = step(0.42, a.z) * da; h = max(big, db); float own = big > db ? a.w : b.w; t = h * (0.35 + 0.75 * own) + 0.12 * fbm(p * 60.0, vec2(60), 2, 5.0); r = 0.35 + 0.4 * own;`],sand:[.009,`
    vec2 q = p; q.y += 0.03 * gn(p * vec2(3, 4), vec2(3, 4), 1.0) + 0.012 * gn(p * vec2(7, 9), vec2(7, 9), 2.0); float wave = fract(q.y * 15.0); wave = smoothstep(0.0, 0.7, wave) * (1.0 - smoothstep(0.7, 1.0, wave)); float strength = 0.35 + 0.65 * fbm(p * 2.0, vec2(2), 3, 6.0), grit = vn(p * 380.0, vec2(380), 3.0), broad = fbm(p * 4.0, vec2(4), 4, 7.0);
    h = 0.75 * wave * strength + 0.07 * grit; t = 0.42 + 0.4 * wave * strength + 0.3 * (grit - 0.5) + 0.5 * (broad - 0.5); r = 0.5;`],snow:[.01,"float a = fbm(p * 5.0, vec2(5), 5, 1.0), g = hash(floor(p * 500.0), 3.0).x; h = 0.85 * a + 0.05 * g; t = 0.6 + 0.7 * (a - 0.5); r = 0.75 - 0.75 * step(0.994, g);"],moss:[.035,`
    vec2 q = p * 44.0 + 0.7 * vec2(gn(p * 13.0, vec2(13), 5.0), gn(p * 13.0, vec2(13), 6.0)), i = floor(q), f = fract(q); float top = 0.0, own1 = 0.5;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(x, y), own = hash(mod(i + o, vec2(44)), 3.0), d = f - o - own; float far = length(d);
      float leaves = 0.5 + 0.5 * cos(atan(d.y, d.x) * (6.0 + floor(own.y * 4.0)) + own.x * TAU);
      float stands = (1.0 - smoothstep(0.0, 1.05, far)) * (0.6 + 0.4 * own.x) * mix(1.0, 0.45 + 0.55 * leaves, smoothstep(0.04, 0.35, far));
      if (stands > top) { top = stands; own1 = own.y; }
    }
    vec4 k = cells(p * 6.0 + 0.4 * vec2(gn(p * 7.0, vec2(7), 8.0), gn(p * 7.0, vec2(7), 9.0)), vec2(6), 1.0, 2.0); float pad = 1.0 - smoothstep(0.0, 0.85, k.x), broad = fbm(p * 5.0, vec2(5), 4, 7.0);
    h = 0.5 * sqrt(pad) + 0.42 * top; t = 0.02 + 0.62 * top + 0.22 * pad + 0.55 * (broad - 0.35) + 0.16 * (own1 - 0.5); r = 0.5;`],plastic:[.0011,"float a = vn(p * 230.0, vec2(230), 1.0), b = vn(p * 130.0, vec2(130), 2.0); h = 0.5 * (a + b); t = 0.5; r = 0.5 + 0.5 * (fbm(p * 4.0, vec2(4), 3, 3.0) - 0.5);"],rubber:[.003,"float a = fbm(p * 90.0, vec2(90), 3, 1.0), b = fbm(p * 5.0, vec2(5), 4, 2.0); h = a; t = 0.5 + 0.5 * (b - 0.5) + 0.3 * (a - 0.5); r = 0.5 + 0.7 * (b - 0.5);"],carbon:[.004,`
    vec2 q = p * 8.0; float k = mod(floor(q.x) + floor(q.y), 4.0); vec2 f = fract(q); float w = step(k, 1.5); float across = w > 0.5 ? f.x : f.y, run = w > 0.5 ? (k + f.y) / 2.0 : (k - 2.0 + 1.0 - f.x) / 2.0; float strand = vn(vec2(across * 26.0 + 40.0 * w, run), vec2(512, 4), 2.0); h = sin(3.14159 * clamp(run, 0.0, 1.0)) * 0.7 + 0.12 * strand; t = mix(0.12, 0.62, w) + 0.3 * h + 0.2 * (strand - 0.5); r = mix(0.35, 0.65, w);`],ripple:[.055,`
    float sum = 0.0, weigh = 0.0;
    for (int i = 0; i < 22; i++) {
      vec2 own = hash(vec2(i, 3), 4.0), more = hash(vec2(i, 8), 6.0);
      float size = 1.0 + floor(pow(own.x, 1.5) * 13.0), turn = own.y * TAU;
      vec2 way = floor(vec2(cos(turn), sin(turn)) * size + 0.5);
      if (dot(way, way) < 0.5) way = vec2(1.0, 0.0);
      float amp = 1.0 / pow(length(way), 1.15);
      // Crests sharper than troughs, as water's are.
      float wave = 1.0 - abs(sin(3.14159265 * dot(way, p) + more.x * 3.14159265 + 0.0));
      sum += amp * pow(wave, 1.6); weigh += amp;
    }
    h = sum / weigh * 1.4; t = clamp(h * 1.05, 0.0, 1.0); r = 0.5;`],frost:[.006,`
    float a = ridged(p * 6.0, vec2(6), 5, 1.0), b = fbm(p * 60.0, vec2(60), 3, 8.0); h = 0.6 * a + 0.3 * b; t = 0.4 + 0.5 * a; r = 0.4 + 0.5 * (b - 0.5) + 0.25 * a;`]},m=`
in vec3 position;
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,n={value:null};function o(){let a=new b.N(new Uint8Array([128,128,170,128]),1,1,1);return a.needsUpdate=!0,n.value=a}let p=`
  attribute vec2 aUv;
  attribute vec4 aSurf;
  attribute vec4 aTone;
  attribute vec4 aWith;
  varying vec2 vSurfUv;
  flat varying vec4 vSurf;
  flat varying vec4 vTone;
  flat varying vec4 vWith;
`,q=`
  vSurfUv = aUv;
  vSurf = aSurf;
  vTone = aTone;
  vWith = aWith;
`,r=`
  uniform mediump sampler2DArray uSurfaces;
  varying vec2 vSurfUv;
  flat varying vec4 vSurf;
  flat varying vec4 vTone;
  flat varying vec4 vWith;
  vec4 surfaceHere;
`,s=`
  surfaceHere = vec4(0.5);
  float journeyRough = vSurf.y / 255.0;
  float journeyMetal = vSurf.z < 127.5 ? vSurf.z / 127.0 : 0.0;
  float journeySheen = vSurf.z > 127.5 ? (vSurf.z - 128.0) / 127.0 : 0.0;
  float journeyColours = mod(vTone.z, 4.0);
  float journeyThrough = floor(vTone.z / 4.0) / 60.0;
  if (vSurf.x > 0.5) {
    float layer = floor(vSurf.x - 0.5);
    surfaceHere = texture(uSurfaces, vec3(vSurfUv, layer));
    float wide = textureLod(uSurfaces, vec3(vSurfUv * 0.137 + 0.31, layer), 3.0).z;
    float tone = surfaceHere.z;
    vec3 second = vWith.rgb * vWith.rgb;
    float dark = vTone.x / 100.0;
    float light = vTone.y / 100.0;
    if (journeyColours > 1.5) {
      // Veined: the second colour runs through the first.
      diffuseColor.rgb = mix(second, diffuseColor.rgb, tone);
    } else if (journeyColours > 0.5) {
      // Two colours, told apart in the one number (two() above).
      vec3 first = diffuseColor.rgb * mix(dark, light, clamp((tone - 0.3) / 0.7, 0.0, 1.0));
      diffuseColor.rgb = mix(second * (0.75 + 2.5 * min(tone, 0.2)), first, smoothstep(0.2, 0.3, tone)) * mix(0.9, 1.1, wide);
    } else {
      diffuseColor.rgb *= mix(dark, light, tone) * mix(0.94, 1.06, wide);
    }
    #ifdef JOURNEY_GROUND
      // Land: what is trodden bare, and then what is steep, each coming through the last by its own
      // bumps. (Written out, and told how the pattern runs: read inside a loop, Direct3D takes the
      // largest copy of a texture at any distance, and far hills glitter.)
      float groundTone = mix(dark, light, tone);
      vec2 groundX = dFdx(vSurfUv), groundY = dFdy(vSurfUv);
      vec4 groundOver;
      float groundBare;
      groundOver = uGround[0].x > 0.5 ? textureGrad(uSurfaces, vec3(vSurfUv * uGround[0].y, floor(uGround[0].x - 0.5)), groundX * uGround[0].y, groundY * uGround[0].y) : surfaceHere;
      groundBare = uGround[0].x > 0.5 ? smoothstep(0.3, 0.7, vGround.x + (groundOver.z - surfaceHere.z) * 0.5 * step(0.01, vGround.x)) : 0.0;
      groundTone = mix(groundTone, mix(uGround[0].z, uGround[0].w, groundOver.z), groundBare);
      surfaceHere = mix(surfaceHere, groundOver, groundBare);
      // What is steep has larger faces the further off it is seen, as a mountain has: its pattern is
      // read at the size that still shows there, and never as one small tile over and over.
      float steepSize = uGround[1].y, steepFar = max(0.0, log2(min(length(groundX), length(groundY)) * steepSize * float(textureSize(uSurfaces, 0).x)) - 0.5);
      steepSize *= exp2(-floor(steepFar));
      groundOver = uGround[1].x > 0.5 ? mix(
        textureGrad(uSurfaces, vec3(vSurfUv * steepSize, floor(uGround[1].x - 0.5)), groundX * steepSize, groundY * steepSize),
        textureGrad(uSurfaces, vec3(vSurfUv * steepSize * 0.5, floor(uGround[1].x - 0.5)), groundX * steepSize * 0.5, groundY * steepSize * 0.5), fract(steepFar)) : surfaceHere;
      groundBare = uGround[1].x > 0.5 ? smoothstep(0.3, 0.7, vGround.y + (groundOver.z - surfaceHere.z) * 0.5 * step(0.01, vGround.y)) : 0.0;
      groundTone = mix(groundTone, mix(uGround[1].z, uGround[1].w, groundOver.z), groundBare);
      surfaceHere = mix(surfaceHere, groundOver, groundBare);
      diffuseColor.rgb *= groundTone / max(mix(dark, light, tone), 0.05);
    #endif
  }
`,t=`
  if (journeyRough > 0.0) roughnessFactor = clamp(journeyRough + (surfaceHere.w * 2.0 - 1.0) * vTone.w / 200.0 * step(0.5, vSurf.x), 0.03, 1.0);
`,u=`
  metalnessFactor = max(metalnessFactor, journeyMetal);
`,v=`
  if (vSurf.x > 0.5 && vSurf.w > 0.0) {
    vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
    vec2 sx = dFdx(vSurfUv), sy = dFdy(vSurfUv);
    vec3 qx = cross(py, normal), qy = cross(normal, px);
    vec3 along = qx * sx.x + qy * sy.x, up = qx * sx.y + qy * sy.y;
    float most = max(dot(along, along), dot(up, up));
    if (most > 0.0) {
      vec2 tip = (surfaceHere.xy * 2.0 - 1.0) * vSurf.w / 64.0;
      normal = normalize(normal + (along * tip.x + up * tip.y) * inversesqrt(most) * faceDirection);
    }
  }
`;a.s(["A",0,s,"D",0,v,"F",0,q,"I",0,r,"J",0,p,"Y",0,function(a,c=1024,d=!1){let e=[...(0,g.X)()];if(!e.length)return null;let f=new b.VH(c,c,e.length,{depthBuffer:!1,generateMipmaps:!0,minFilter:b.Q4,magFilter:b.VV,wrapS:b.FP,wrapT:b.FP,anisotropy:Math.min(8,a.capabilities.getMaxAnisotropy())}),p=a.extensions.has("EXT_color_buffer_float")?b.h5:b.HN,q=new b.qL(c,c,{type:p,depthBuffer:!1,minFilter:b.r8,magFilter:b.r8}),r=new b.CQ(2,2),s=new b.P6,t=new b.VT,u=(a,c={})=>{let d=new b.kE(r,new b.or({glslVersion:b.n,vertexShader:m,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}));return d.frustumCulled=!1,s.add(d),d},v=u(k,{uMap:{value:q.texture},uTall:{value:0}}),w=e.map(a=>u(`${i}
void stuff(vec2 p, out float h, out float t, out float r) {${l[a][1]}}
${j}`)),x=(b,c,d)=>{for(let a of s.children)a.visible=a===b;a.setRenderTarget(c,d),a.render(s,t)},y=()=>{a.initRenderTarget(f),w.forEach((a,b)=>{x(a,q,0),v.material.uniforms.uTall.value=l[e[b]][0]*g.n[e[b]].bump,f.texture.mipmapsAutoUpdate=b===e.length-1,x(v,f,b)}),n.value=f.texture},z=()=>{for(let{material:a}of s.children)a.dispose();r.dispose(),q.dispose()};if(d){let b=a.getRenderTarget();y(),a.setRenderTarget(b),z()}else o(),(0,h.X)(a,s,y,f).then(z);return f},"e",0,o,"i",0,n,"j",0,u,"s",0,function(a){let c=a.attributes.position.count,d=(d,e,f)=>{a.attributes[d]||a.setAttribute(d,new b.f5(new f(c*e),e))};for(let a of(d("aGlow",1,Float32Array),d("aUv",2,Float32Array),["aSurf","aTone","aWith"]))d(a,4,Uint8Array);return a},"t",0,t],66841);var w=a.i(99396);let x={value:0},y={value:1},z={value:0},A={value:new b.Es},B={value:new b.cE(-.5,.6,.62).normalize()},C=`
  attribute float aDeep;
  varying vec3 vWaterAt;
  varying float vDeep;
`,D=`
  uniform float uSeconds;
  uniform float uWaves;
  uniform vec3 uShallow;
  uniform vec4 uWater; // foam, clear, flow x, flow z
  uniform mediump sampler2DArray uSurfaces;
  uniform float uRipples;
  varying vec3 vWaterAt;
  varying float vDeep;
  vec4 waterRipple(vec2 at) { return texture(uSurfaces, vec3(at, uRipples)); }
`,E=`
  // Three sizes of ripple, each going its own way: none is seen to repeat. Far off, small waves are
  // finer than a pixel and only shimmer: the water calms with distance.
  float waterFar = length(vViewPosition);
  vec2 waterAt = vWaterAt.xz - uWater.zw * uSeconds;
  float waterWide = 1.0 + uWaves * 1.6;
  vec4 rippleOne = waterRipple(waterAt / (9.0 * waterWide) + uSeconds * vec2(0.011, 0.017));
  vec4 rippleTwo = waterRipple(waterAt.yx / (3.7 * waterWide) + uSeconds * vec2(-0.028, 0.021));
  vec4 rippleThree = waterRipple((waterAt * mat2(0.8, 0.6, -0.6, 0.8)) / (23.0 * waterWide) + uSeconds * vec2(0.006, -0.008));
  vec2 slope = ((rippleOne.xy - 0.5) * 1.1 + (rippleTwo.yx - 0.5) * 0.7 * (1.0 - smoothstep(20.0, 90.0, waterFar)) + (rippleThree.xy - 0.5) * 1.3) * (0.05 + 0.42 * uWaves);
  slope *= 1.0 - 0.82 * smoothstep(40.0, 420.0, waterFar);
  vec3 waterUp = normalize(vec3(slope.x, 1.0, slope.y));
  normal = normalize((viewMatrix * vec4(waterUp, 0.0)).xyz);
  roughnessFactor = mix(roughnessFactor, 0.24, smoothstep(20.0, 260.0, waterFar) * min(1.0, 0.3 + uWaves));
`,F=`
  float waterDepth = max(vDeep, 0.0);
  float waterShut = 1.0 - exp(-waterDepth * 2.4 / max(uWater.y, 0.05));
  diffuseColor.rgb = mix(uShallow, diffuseColor.rgb, waterShut);
  diffuseColor.a = mix(0.16, 0.985, waterShut);
`,G=`
  float waterFacing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float waterGive = 0.02 + 0.98 * pow(1.0 - waterFacing, 5.0);
  vec3 waterWay = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
  vec3 waterSky = journeySky(normalize(vec3(waterWay.x, abs(waterWay.y) + 0.02, waterWay.z)), 0.05);
  #ifdef JOURNEY_MIRROR
    float waterLevel = journeyLevel(vWaterAt, vec3(0.0, 1.0, 0.0));
    if (waterLevel > 0.0) waterSky = mix(waterSky, journeyReflected(vWaterAt, waterUp, 0.06 + 0.12 * uWaves), waterLevel);
  #endif
  outgoingLight = mix(outgoingLight, waterSky, waterGive);
  diffuseColor.a = mix(diffuseColor.a, 1.0, waterGive);
  // White where it washes against something: two bands that come and go, broken up by the ripples.
  float waterEdge = 1.0 - smoothstep(0.0, 0.28 + 0.4 * uWaves, waterDepth);
  float waterWash = smoothstep(0.42, 0.75, rippleTwo.z * 0.55 + rippleOne.z * 0.45 + 0.28 * sin(waterDepth * 16.0 - uSeconds * 1.1) * waterEdge);
  float waterWhite = uWater.x * waterEdge * waterWash + uWater.x * 0.4 * uWaves * smoothstep(0.78, 0.96, rippleOne.z * 0.5 + rippleThree.z * 0.5);
  outgoingLight = mix(outgoingLight, (irradiance + 0.4 * directionalLights[0].color) * RECIPROCAL_PI * 0.95, clamp(waterWhite, 0.0, 0.9));
  diffuseColor.a = max(diffuseColor.a, clamp(waterWhite, 0.0, 0.9));
`,H=`
  attribute float aBorn;
  attribute vec3 aPivot;
  uniform float uT;
  float journeyGrow() {
    float grown = clamp((uT - aBorn) / 0.22, 0.0, 1.0);
    return grown * grown * (3.0 - 2.0 * grown);
  }
`,I=`
  attribute float aGlow;
  varying float vJourneyGlow;
`,J=`
  uniform float uGlow;
  varying float vJourneyGlow;
`,K=`
  vec3 journeyAt = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 journeyFacing = inverseTransformDirection(normal, viewMatrix);
`,L=`
  float journeyLit = journeyShade(journeyAt, journeyFacing);
  #ifdef JOURNEY_FOOTED
    // A thing set down on the ground is darker toward its foot, however small it is.
    journeyLit *= mix(1.0 - 0.4 * min(uShade, 1.5), 1.0, smoothstep(0.0, 0.6, vJourneyRise));
  #endif
  reflectedLight.indirectDiffuse *= journeyLit;
  reflectedLight.indirectSpecular *= mix(1.0, journeyLit, 0.8);
  // The shadows say what the sun cannot reach: the shade only deepens them.
  reflectedLight.directDiffuse *= mix(1.0, journeyLit, 0.3);
`,M=`
  float journeyEdge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  vec3 journeyRound = mix(uSky, irradiance * RECIPROCAL_PI, uBounce);
  outgoingLight += journeyRound * diffuseColor.rgb * journeyEdge * journeyEdge * journeyEdge * journeyLit * (1.0 - smoothstep(0.45, 0.95, journeyFacing.y)) * uRim;
`,N=`
  if (journeySheen > 0.0) {
    float journeyPile = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
    outgoingLight += journeySheen * (diffuseColor.rgb + 0.08) * pow(journeyPile, 2.6) * (irradiance * RECIPROCAL_PI + reflectedLight.directDiffuse * 1.5) * 1.6;
  }
`,O=`
  // How much of a lamp's light gets here, felt through the cells of shade.js: soft-edged, as a
  // lamp with a shade is.
  float journeyOpen(vec3 from, vec3 facing, vec3 lamp) {
    from += facing * uShadeStep * 1.7;
    vec3 to = lamp - from;
    float far = length(to);
    to /= far;
    // Not its own bulb and shade: the last of the way is the lamp's (a lamp that lights only one
    // way is given an \`aim\`).
    far -= max(uShadeStep * 3.0, min(0.4, far * 0.4));
    float rise = dot(to, facing);
    float left = 1.0;
    // The same share of the way each step, so no step is seen on what it falls on.
    for (int i = 0; i < 14; i++) {
      float share = (float(i) + 0.5) / 14.0;
      float along = far * share * share + uShadeStep * 0.8 * float(i);
      if (along > far || left < 0.03) break;
      vec3 p = (from + to * along - uShadeMin) * uShadeInv;
      // As wide as the lamp looks from here, and never so wide that it takes in the surface the
      // light falls on.
      float wide = min(along * 0.1, (along * rise + uShadeStep * 1.7) * 0.55) / uShadeStep;
      left *= 1.0 - min(1.0, textureLod(uShadeMap, p, clamp(log2(max(wide, 1.0)), 0.0, 3.0)).r * (0.5 + 0.9 * share));
    }
    return left;
  }
`,P=`
  #ifdef STANDARD
    void journeyDirect(const in IncidentLight directLight, const in vec3 at, const in vec3 facing, const in vec3 eye, const in vec3 coat, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
      RE_Direct_Physical(directLight, at, facing, eye, coat, material, reflectedLight);
      if (journeyLetThrough > 0.0) {
        float behind = clamp(dot(-facing, directLight.direction) * 0.8 + 0.2, 0.0, 1.0);
        float into = pow(clamp(dot(-eye, directLight.direction), 0.0, 1.0), 6.0);
        reflectedLight.directDiffuse += journeyLetThrough * (behind + into) * directLight.color * material.diffuseColor * sqrt(max(material.diffuseColor, vec3(0.0))) * RECIPROCAL_PI * 1.6;
      }
    }
    #undef RE_Direct
    #define RE_Direct journeyDirect
  #endif
`,Q=a=>{let b=c.Y.lights_fragment_begin,d=(a,b,c)=>`get${a[0].toUpperCase()}${a.slice(1)}LightInfo( ${a}Light, geometryPosition, directLight );
		#if UNROLLED_LOOP_INDEX >= ${b} && UNROLLED_LOOP_INDEX < ${c}
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) directLight.color *= journeyOpen( journeyAt, journeyPlain, cameraPosition + ( vec4( ${a}Light.position, 0.0 ) * viewMatrix ).xyz );
		#endif`;return a.point&&(b=b.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",d("point",0,a.point))),a.spot&&(b=b.replace("getSpotLightInfo( spotLight, geometryPosition, directLight );",d("spot","NUM_SPOT_LIGHT_SHADOWS",a.spot))),`${b}
#if defined( RE_IndirectDiffuse )
  irradiance = journeyBounce(journeyAt, journeyFacing, irradiance);
#endif`},R=[`
  float journeyLampRough = material.roughness;
  material.roughness = max(material.roughness, 0.38);
  #ifdef USE_CLEARCOAT
    float journeyCoatRough = material.clearcoatRoughness;
    material.clearcoatRoughness = max(material.clearcoatRoughness, 0.38);
  #endif`,`
  material.roughness = journeyLampRough;
  #ifdef USE_CLEARCOAT
    material.clearcoatRoughness = journeyCoatRough;
  #endif`],S=`
  #include <lights_fragment_maps>
  #if defined( RE_IndirectSpecular )
    vec3 journeyWay = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
    #ifdef JOURNEY_SHARP
      vec3 journeySeen = material.roughness < 0.72 ? mix(journeyMirrored(journeyAt, journeyPlain, journeyWay, material.roughness), irradiance * RECIPROCAL_PI, smoothstep(0.5, 0.72, material.roughness)) : irradiance * RECIPROCAL_PI;
    #elif defined( JOURNEY_ROOM )
      // A painted set stands all round it, and what that looks like from here is known (the product kit's Set.js).
      vec3 journeySeen = journeySky(journeyWay, material.roughness) + journeyPanels(journeyAt, journeyWay, material.roughness);
    #else
      // Without a look along the reflection: the sky, as much of it as reaches here.
      vec3 journeySeen = mix((journeySky(journeyWay, material.roughness) + journeyPanels(journeyAt, journeyWay, material.roughness)) * clamp(dot(irradiance, vec3(0.3333)) / max(0.0001, dot(uSkyHigh + uSkyLow, vec3(0.5236))), 0.0, 1.0), irradiance * RECIPROCAL_PI, 0.35 + 0.65 * material.roughness);
    #endif
    #ifdef JOURNEY_MIRROR
      float journeyMirror = journeyLevel(journeyAt, journeyPlain);
      if (journeyMirror > 0.0 && material.roughness < 0.8) journeySeen = mix(journeySeen, journeyReflected(journeyAt, journeyFacing, material.roughness), journeyMirror * (1.0 - smoothstep(0.55, 0.8, material.roughness)));
    #endif
    radiance += journeySeen;
    #ifdef USE_CLEARCOAT
      // Lacquer: a smooth skin over the colour, with a reflection of its own.
      vec3 journeyCoat = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix);
      #ifdef JOURNEY_SHARP
        clearcoatRadiance += journeyMirrored(journeyAt, journeyPlain, journeyCoat, material.clearcoatRoughness);
      #else
        clearcoatRadiance += journeySky(journeyCoat, material.clearcoatRoughness) + journeyPanels(journeyAt, journeyCoat, material.clearcoatRoughness);
      #endif
    #endif
  #endif
`,T=`
  attribute float aSway;
  uniform float uSeconds;
  uniform float uWind;
  vec3 journeySway(vec3 point, vec3 stands) {
    float gust = 0.55 + 0.45 * sin(uSeconds * 0.37 + stands.x * 0.05 + stands.z * 0.035);
    float turn = uSeconds * 1.3 + stands.x * 0.35 + stands.z * 0.27;
    vec3 push = vec3(sin(turn) + 0.45 * sin(turn * 2.3 + point.y * 1.7), 0.16 * sin(turn * 1.7 + point.x * 3.0), 0.7 * cos(turn * 0.83) + 0.35 * sin(turn * 2.9 + point.z * 2.1));
    return push * aSway * uWind * gust;
  }
`,U={value:1},V=null;function W(a="matte",{reveal:g=!1,footed:h=!1,sway:i=!1,thin:j=!1,ground:k=null,near:l=0,...m}={}){let o="toon"===a,B=X.some(a=>m[a])?b.Ox:b.aV,C=o?new b.bR({vertexColors:!0,gradientMap:(V||((V=new b.U7(new Uint8Array([70,140,205,255]),4,1,b.Tr)).minFilter=V.magFilter=b.r8,V.needsUpdate=!0),V)}):new B({vertexColors:!0,roughness:.92,metalness:0,flatShading:"faceted"===a,...m});return o&&C.setValues(Object.fromEntries(Object.entries(m).filter(([a])=>a in C))),l&&(C.defines={...C.defines,JOURNEY_NEAR:l.toFixed(1)}),function(a,b={}){let{reveal:g=!1,footed:h=!1,sway:i=!1,thin:j=!1,ground:k=null,toon:l=!1,mirror:m=!0}=b,o=function({reveal:a,footed:b,sway:g,thin:h,ground:i,toon:j,mirror:k}){return l=>{let m=e.S.on&&k,o=f.c.on,B=o&&f.c.map.value&&f.c.taps>2?f.c.lamps:{point:0,spot:0};Object.assign(l.uniforms,{uGlow:y,uSurfaces:n,uSky:A,uRim:f.c.rim},(0,d.p)()),o&&Object.assign(l.uniforms,{uShadeMap:f.c.map,uShadeMin:f.c.min,uShadeInv:f.c.inv,uShadeStep:f.c.step,uShadeReach:f.c.reach,uShadeLod:f.c.lod,uShadeWeigh:f.c.weigh,uShade:f.c.amount,uShadeBlock:f.c.block}),m&&Object.assign(l.uniforms,(0,e.v)());let C=l.vertexShader.replace("#include <common>",`#include <common>
${I}
${p}`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vJourneyGlow = aGlow;
${q}`);o&&b&&(C=C.replace("#include <common>","#include <common>\n  attribute float aRise;\n  varying float vJourneyRise;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vJourneyRise = aRise;")),a&&(l.uniforms.uT=x,C=C.replace("#include <common>",`#include <common>
${H}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = aPivot + (transformed - aPivot) * max(journeyGrow(), 0.0001);")),g&&(Object.assign(l.uniforms,{uSeconds:z,uWind:U}),C=C.replace("#include <common>",`#include <common>
${T}`).replace("#include <shadowmap_vertex>",`vec4 journeyStill = vec4(journeyRest, 1.0);
  #ifdef USE_INSTANCING
    journeyStill = instanceMatrix * journeyStill;
  #endif
  journeyStill = modelMatrix * journeyStill;
  ${c.Y.shadowmap_vertex.replace(/shadowWorldPosition = worldPosition/g,"shadowWorldPosition = journeyStill")}`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 journeyRest = transformed;
  #ifdef USE_INSTANCING
    // Turned back into the thing's own measure, so that all of a wood leans the one way.
    vec3 journeyStands = instanceMatrix[3].xyz;
    mat3 journeyTurn = mat3(instanceMatrix);
    transformed += journeySway(transformed, journeyStands) * journeyTurn / dot(journeyTurn[1], journeyTurn[1]);
    #ifdef JOURNEY_NEAR
      // Drawn only round the visitor: each sinks into the ground before it is too far off.
      transformed *= 1.0 - smoothstep(0.78, 1.0, distance(cameraPosition.xz, journeyStands.xz) / JOURNEY_NEAR + 0.22 * fract(dot(journeyStands.xz, vec2(0.7549, 0.5698))));
    #endif
  #else
    transformed += journeySway(transformed, transformed);
  #endif`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",c.Y.normal_fragment_begin.replace("normal *= faceDirection;",""))),h&&(Object.assign(l.uniforms,{uEye:w.M.eye,uDot:w.M.dot}),C=(0,w.T)(C)),i&&(l.uniforms.uGround={value:i},C=C.replace("#include <common>","#include <common>\n  attribute vec2 aGround;\n  varying vec2 vGround;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vGround = aGround;")),l.vertexShader=C;let D=(a,b)=>a.replace(`#include <${b}>`,c.Y[b].replace(/(centroid )?varying/,"centroid varying"));l.vertexShader=D(l.vertexShader,"color_pars_vertex"),l.fragmentShader=D(l.fragmentShader,"color_pars_fragment");let E=[`#define JOURNEY_SHADE ${o?f.c.taps:0}`,o&&b?"#define JOURNEY_FOOTED\n  varying float vJourneyRise;":"",d.s.on&&d.s.sharp&&!j?"#define JOURNEY_SHARP":"",m?"#define JOURNEY_MIRROR":"",i?"#define JOURNEY_GROUND\n  uniform vec4 uGround[2];\n  varying vec2 vGround;":""].join("\n");l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${E}
${J}
${r}
  uniform vec3 uSky;
  uniform float uRim;
  float journeyLetThrough;
${(0,d.J)()}
${o?f.O:""}
${B.point||B.spot?O:""}
${m?e.s:""}`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
${P}`).replace("#include <color_fragment>",`#include <color_fragment>
${s}
  journeyLetThrough = journeyThrough;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec3 journeyPlain = inverseTransformDirection(normal, viewMatrix);
${v}
${K}`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\n  #ifdef USE_COLOR\n    totalEmissiveRadiance += vColor.rgb * vJourneyGlow * uGlow;\n  #endif").replace("#include <lights_fragment_begin>",d.s.panels&&!j?`${R[0]}
${Q(B)}
${R[1]}`:Q(B)).replace("#include <lights_fragment_maps>",S).replace("#include <aomap_fragment>",`#include <aomap_fragment>
${o?L:"  float journeyLit = 1.0;"}`).replace("#include <opaque_fragment>",`${M}
${N}
  #include <opaque_fragment>`)}}({reveal:g,footed:h,sway:i,thin:j,ground:k,toon:l,mirror:m}),{onBeforeCompile:B,customProgramCacheKey:C}=a;return a.onBeforeCompile=(b,c)=>{o(b),B.call(a,b,c)},a.customProgramCacheKey=()=>["journey",g,h,i,j,!!k,f.c.on,f.c.taps,f.c.lamps?.point,f.c.lamps?.spot,d.s.on,d.s.sharp,d.s.panels,e.S.on&&m,C.call({onBeforeCompile:B})].join("-"),a}(C,{reveal:g,footed:h,sway:i,thin:j,ground:k,toon:o})}let X=["transmission","clearcoat","iridescence","anisotropy"];a.s(["F",0,function({color:a="#ffffff",deep:c=.3,thick:d=.02,bend:e=1.5,rough:f=.02,split:g=0,coat:h=0,coatDepth:i=[120,420],lite:j=!1,...k}={}){let l={vertexColors:!1,color:"#ffffff",roughness:f,metalness:0,...k};if(j){let c=new b.Es(a),d=Math.max(c.r,c.g,c.b,.001),e=1-Math.min(c.r,c.g,c.b)/d,g=.06+.4*f+.4*(1-(.2126*c.r+.7152*c.g+.0722*c.b)),h=W("matte",{...l,color:c.multiplyScalar(.4*(f+e*e)),transparent:!0,opacity:Math.min(g,1),blending:b.UM,blendSrc:b.Vt,blendDst:b.oL,depthWrite:!1}),{onBeforeCompile:i,customProgramCacheKey:j}=h;return h.onBeforeCompile=(a,b)=>{i(a,b),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = mix( diffuseColor.a, 1.0, 0.65 * pow( 1.0 - saturate( abs( dot( normal, normalize( vViewPosition ) ) ) ), 1.6 ) );
	#include <opaque_fragment>`)},h.customProgramCacheKey=()=>`${j()}-skin`,h}return W("matte",{...l,transmission:1,thickness:d,ior:e,attenuationColor:new b.Es(a),attenuationDistance:c,dispersion:g,iridescence:h,iridescenceIOR:1.7,iridescenceThicknessMinimum:i[0],iridescenceThicknessMaximum:i[1]})},"J",0,U,"M",0,z,"N",0,A,"R",0,W,"W",0,y,"c",0,B,"g",0,function({at:a,size:c,bed:d=!0},e){if(!d||!e?.grid){let a=new b.CQ(c[0],c[1]);return a.setAttribute("aDeep",new b.f5(new Float32Array(4).fill(50),1)),a}let{columns:f,rows:g,places:h}=e.grid,i=[],j=[],k=[],l=new Map,m=b=>(l.has(b)||(l.set(b,j.length),i.push(h[3*b]-a[0],a[2]-h[3*b+2],0),j.push(a[1]-h[3*b+1])),l.get(b));for(let b=0;b<g-1;b++)for(let d=0;d<f-1;d++){let e=b*f+d,g=[e,e+f,e+1,e+f+1];if(!g.some(b=>h[3*b+1]<a[1]+.02)||!g.some(b=>Math.abs(h[3*b]-a[0])<=c[0]/2&&Math.abs(h[3*b+2]-a[2])<=c[1]/2))continue;let[i,j,l,n]=g.map(m);k.push(i,j,l,l,j,n)}let n=new b.ld;return n.setAttribute("position",new b.ki(i,3)),n.setAttribute("normal",new b.ki(i.map((a,b)=>+(b%3==2)),3)),n.setAttribute("uv",new b.ki(new Float32Array(2*j.length),2)),n.setAttribute("aDeep",new b.ki(j,1)),n.setIndex(k),n},"h",0,function(){let a=new b.QQ({depthPacking:b.Wq});return a.onBeforeCompile=a=>{a.uniforms.uT=x,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${H}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = aPivot + (transformed - aPivot) * max(journeyGrow(), 0.0001);")},a.customProgramCacheKey=()=>"journey-depth",a},"i",0,function({lite:a=!1}={}){let b=c.Y.shadowmap_pars_fragment,d=b.indexOf("float getShadow( sampler2DShadow"),e=b.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",d);if(d<0||e<0||b.includes("journeyRow"))return;let f=a?[0,1]:[0,1,2];c.Y.shadowmap_pars_fragment=`${b.slice(0,d)}float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			vec2 edge = min( shadowCoord.xy, 1.0 - shadowCoord.xy );
			if ( min( edge.x, edge.y ) <= 0.0 || shadowCoord.z > 1.0 ) return 1.0;
			vec2 at = shadowCoord.xy * shadowMapSize + 0.5;
			vec2 base = floor( at );
			vec2 part = at - base;
			${a?`vec2 journeyRow = vec2( 3.0 - 2.0 * part.x, 1.0 + 2.0 * part.x );
			vec2 journeyColumn = vec2( 3.0 - 2.0 * part.y, 1.0 + 2.0 * part.y );
			vec2 across = vec2( ( 2.0 - part.x ) / journeyRow.x - 1.0, part.x / journeyRow.y + 1.0 );
			vec2 up = vec2( ( 2.0 - part.y ) / journeyColumn.x - 1.0, part.y / journeyColumn.y + 1.0 );`:`vec3 journeyRow = vec3( 4.0 - 3.0 * part.x, 7.0, 1.0 + 3.0 * part.x );
			vec3 journeyColumn = vec3( 4.0 - 3.0 * part.y, 7.0, 1.0 + 3.0 * part.y );
			vec3 across = vec3( ( 3.0 - 2.0 * part.x ) / journeyRow.x - 2.0, ( 3.0 + part.x ) / 7.0, part.x / journeyRow.z + 2.0 );
			vec3 up = vec3( ( 3.0 - 2.0 * part.y ) / journeyColumn.x - 2.0, ( 3.0 + part.y ) / 7.0, part.y / journeyColumn.z + 2.0 );`}
			base -= 0.5;
			vec2 px = 1.0 / shadowMapSize;
			float sum = ${f.flatMap(a=>f.map(b=>`journeyRow[ ${a} ] * journeyColumn[ ${b} ] * texture( shadowMap, vec3( ( base + vec2( across[ ${a} ], up[ ${b} ] ) ) * px, shadowCoord.z ) )`)).join(" + ")};
			// It fades out toward the edge of what the shadows are worked out for.
			return mix( 1.0, mix( 1.0, sum / ${a?"16.0":"144.0"}, shadowIntensity ), smoothstep( 0.0, 0.06, min( edge.x, edge.y ) ) );
		}

	${b.slice(e)}`},"s",0,.22,"u",0,x,"v",0,function({color:a="#3f6f86",shallow:c,waves:f=1,foam:h=.6,clear:i=2.5,flow:j=[0,0]}={}){let k=new b.aV({color:a,roughness:.1,metalness:0,transparent:!0});return k.onBeforeCompile=k=>{Object.assign(k.uniforms,{uSeconds:z,uWaves:{value:f},uShallow:{value:new b.Es(c||a).lerp(new b.Es("#dff3ee"),.35*!c)},uWater:{value:new b.$i(h,i,j[0],j[1])},uSurfaces:n,uRipples:{value:Math.max(0,(0,g.X)().indexOf("ripple"))},...(0,d.p)()},e.S.on?(0,e.v)():{}),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
${C}`).replace("#include <project_vertex>","#include <project_vertex>\n  vWaterAt = (modelMatrix * vec4(transformed, 1.0)).xyz;\n  vDeep = aDeep;"),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
${e.S.on?"#define JOURNEY_MIRROR\n":""}${(0,d.J)()}
${e.S.on?e.s:""}
${D}`).replace("#include <color_fragment>",`#include <color_fragment>
${F}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${E}`).replace("#include <opaque_fragment>",`${G}
  #include <opaque_fragment>`)},k.customProgramCacheKey=()=>`journey-water-${e.S.on}`,k}],64279)},85770,a=>{let b={wood:{span:.9,rough:.5,vary:.22,bump:.35,dark:.52,light:1.22,long:!0},planks:{span:1.6,rough:.46,vary:.24,bump:.6,dark:.45,light:1.25,laid:!0},bark:{span:1.1,rough:.92,vary:.08,bump:2.2,dark:.35,light:1.3,long:!0},brushed:{span:.5,rough:.32,vary:.16,bump:.16,dark:.88,light:1.06,metal:1},polished:{span:.8,rough:.14,vary:.16,bump:.05,dark:.94,light:1.03,metal:1},cast:{span:.25,rough:.56,vary:.18,bump:.7,dark:.75,light:1.12,metal:1},hammered:{span:.3,rough:.26,vary:.12,bump:1.5,dark:.82,light:1.08,metal:1},patina:{span:1.4,rough:.6,vary:.35,bump:.6,dark:.7,light:1.1,with:.45},painted:{span:.35,rough:.34,vary:.1,bump:.12,dark:.96,light:1.03},knurl:{span:.04,rough:.4,vary:.12,bump:2.6,dark:.55,light:1.15},marble:{span:1.9,rough:.16,vary:.1,bump:.05,dark:.96,light:1.04,with:.42,veined:!0},terrazzo:{span:.7,rough:.22,vary:.1,bump:.05,dark:.72,light:1.24,with:.5},concrete:{span:2.6,rough:.72,vary:.2,bump:.55,dark:.74,light:1.12},shuttered:{span:2.4,rough:.7,vary:.18,bump:1.1,dark:.7,light:1.12,laid:!0},rock:{span:3.2,rough:.88,vary:.12,bump:2.6,dark:.45,light:1.25},paving:{span:2.4,rough:.74,vary:.2,bump:1.2,dark:.72,light:1.16,with:.42,laid:!0},cobble:{span:1.3,rough:.6,vary:.3,bump:2.4,dark:.62,light:1.18,with:.3,laid:!0},brick:{span:1.8,rough:.86,vary:.1,bump:1.6,dark:.68,light:1.22,with:1.5,laid:!0},tiles:{span:1.2,rough:.16,vary:.14,bump:.8,dark:.86,light:1.1,with:.55,laid:!0},asphalt:{span:1.5,rough:.86,vary:.12,bump:1.6,dark:.55,light:1.4,laid:!0},wet:{span:5,rough:.52,vary:.95,bump:1.1,dark:.55,light:1.25,laid:!0},plaster:{span:2.2,rough:.88,vary:.1,bump:.42,dark:.9,light:1.06},clay:{span:.6,rough:.8,vary:.14,bump:.5,dark:.8,light:1.12},linen:{span:.09,rough:.94,vary:.05,bump:1.5,dark:.7,light:1.14,sheen:.35},twill:{span:.06,rough:.92,vary:.05,bump:1.4,dark:.7,light:1.12,with:1.9,sheen:.25},knit:{span:.12,rough:.96,vary:.03,bump:2.4,dark:.55,light:1.15,sheen:.45},velvet:{span:.7,rough:.96,vary:.04,bump:.35,dark:.62,light:1.2,sheen:1},carpet:{span:.3,rough:.98,vary:.02,bump:2,dark:.6,light:1.18,sheen:.4},leather:{span:.16,rough:.5,vary:.18,bump:1.1,dark:.62,light:1.1},paper:{span:.3,rough:.92,vary:.05,bump:.35,dark:.93,light:1.03},card:{span:.4,rough:.9,vary:.06,bump:.4,dark:.82,light:1.08},turf:{span:2.2,rough:.96,vary:.04,bump:.6,dark:.62,light:1.36},soil:{span:1.8,rough:.96,vary:.04,bump:2.2,dark:.55,light:1.3},gravel:{span:1.1,rough:.86,vary:.12,bump:2.6,dark:.55,light:1.35},sand:{span:1.8,rough:.94,vary:.05,bump:1,dark:.82,light:1.12},snow:{span:2.6,rough:.8,vary:.2,bump:.7,dark:.9,light:1.04},moss:{span:.7,rough:.98,vary:.02,bump:2.6,dark:.42,light:1.5,sheen:.35},plastic:{span:.2,rough:.42,vary:.05,bump:.18,dark:.98,light:1.02},rubber:{span:.15,rough:.84,vary:.06,bump:.5,dark:.85,light:1.08},carbon:{span:.05,rough:.28,vary:.2,bump:.5,dark:.45,light:1.6},ripple:{span:6,rough:.1,vary:0,bump:1,dark:1,light:1},frost:{span:.5,rough:.62,vary:.3,bump:.6,dark:.92,light:1.06}},c=[],d=a=>c.includes(a)||c.push(a);a.s(["X",0,()=>c,"_",0,d,"k",0,function(a={}){let{is:e,size:f=1}=a;if(e&&!b[e])throw Error(`no surface called "${e}": there are ${Object.keys(b).join(", ")}`);let g=e?b[e]:{};e&&d(e);let h=a.sheen??g.sheen??0;return{layer:e?c.indexOf(e)+1:0,span:(g.span??1)*f,rough:a.rough??g.rough??0,metal:a.metal??g.metal??-h,bump:a.bump??1,dark:a.dark??g.dark??1,light:a.light??g.light??1,vary:a.vary??g.vary??0,colours:g.veined?2:+!!g.with,second:a.with??null,share:g.with??1,laid:a.laid??g.laid??!1,long:g.long??!1}},"n",0,b])},43159,a=>{var b=a.i(90072),c=a.i(38262);new b.Es;let d=new b.cE,e=new b.cE;function f({length:a=.3,width:c=.12,color:g="#4d7c3a",tip:h,fold:i=.3,curl:j=.35,steps:k=4,twice:l=!0,sway:m=0}={}){let n,o,p,q,r,s=(n=[],o=[],p=[],q=[],r=[],{put(a){for(let{at:b,normal:c,colour:d,sway:e=0,uv:f=[0,0]}of a)n.push(b.x,b.y,b.z),o.push(c.x,c.y,c.z),p.push(d.r,d.g,d.b),q.push(e),r.push(...f)},geometry(){let a=new b.ld;return a.setAttribute("position",new b.ki(n,3)),a.setAttribute("normal",new b.ki(o,3)),a.setAttribute("uv",new b.ki(r,2)),a.userData={colours:p,sways:q},a}});!function(a,{at:b,way:c,up:f,length:g,width:h,colour:i,tip:j=i,fold:k=.25,curl:l=.3,steps:m=1,sway:n=0,puff:o=null,puffed:p=0}){d.crossVectors(c,f).normalize(),e.crossVectors(d,c).normalize();let q=[];for(let a=0;a<=2*m;a++){let f=a/(2*m),r=h/2*Math.sin(Math.PI*f**.8)**.85,s=-l*g*f*f,t=b.clone().addScaledVector(c,g*f).addScaledVector(e,s),u=e.clone().addScaledVector(c,2*l*f).normalize();o&&u.lerp(d.clone().copy(t).sub(o).normalize(),p).normalize(),d.crossVectors(c,e).normalize(),q.push({mid:t,half:r,normal:u,lift:r*k,colour:i.clone().lerp(j,f),sway:n*(.6+.8*f)})}let r=(a,b)=>({at:a.mid.clone().addScaledVector(d,b*a.half).addScaledVector(e,a.lift*Math.abs(b)),normal:a.normal,colour:a.colour,sway:a.sway});for(let b=0;b<q.length-1;b++){let[c,d]=[q[b],q[b+1]];for(let e of[-1,1]){let f=[r(c,0),r(c,e),r(d,e),r(c,0),r(d,e),r(d,0)],g=0===b?[f[0],f[2],f[5]]:b===q.length-2?[f[0],f[1],f[5]]:f;a.put(e>0?g:g.slice().reverse())}}}(s,{at:new b.cE,way:new b.cE(0,0,1),up:new b.cE(0,1,0),length:a,width:c,fold:i,curl:j,steps:k,colour:new b.Es(g),tip:new b.Es(h||g),sway:m});let t=s.geometry();if(!l)return t;let{position:u,normal:v,uv:w}=t.attributes,x=(a,c,d=1)=>{let e=a.array,f=new Float32Array(e.length);for(let b=0;b<a.count;b+=3)for(let a=0;a<3;a++)for(let g=0;g<c;g++)f[(b+a)*c+g]=d*e[(b+2-a)*c+g];return new b.ki([...e,...f],c)},y=new b.ld;y.setAttribute("position",x(u,3)),y.setAttribute("normal",x(v,3,-1)),y.setAttribute("uv",x(w,2));let{colours:z,sways:A}=t.userData,B=[];for(let a=0;a<u.count;a+=3)for(let b=0;b<3;b++)B.push(...z.slice((a+2-b)*3,(a+2-b)*3+3));return y.userData={colours:[...z,...B],sways:[...A,...A]},y}let g=(a,b,c={})=>(function(a,b,c){let{colours:d,sways:e}=b.userData;a.add(b,{...c,colours:d,sways:e})})(a,b,{rough:.42,through:.5,...c});var h=a.i(84682);let i="#1f4fd8",j={color:"#eef0f2",is:"plaster",rough:.92,bump:.3},k={color:"#b98d62",is:"wood"},l={color:"#7a5236",is:"wood"},m={color:"#f4f5f7",is:"painted",rough:.4},n={color:"#1b1e24",is:"painted",rough:.5},o={color:"#c3c8ce",is:"brushed"},p={color:"#5d6a80",is:"twill"},q=(0,c.I)({edge:.006}),r=(0,c.J)(11);function s(a,b,c=p.color){q.group({at:a,turn:b},()=>{q.cushion(.5,.1,.48,{at:[0,.42,0],...p,color:c,puff:.25}),q.cushion(.46,.52,.09,{at:[0,.52,-.24],turn:[-.12,0,0],...p,color:c,puff:.25}),q.cylinder(.022,.022,.36,{at:[0,.08,0],...o});for(let a=0;a<5;a++)q.group({turn:a/5*Math.PI*2},()=>{q.box(.03,.025,.28,{at:[0,.06,.14],...n}),q.ball(.03,{at:[0,.03,.27],...n})})})}function t(a,b,[c,d],e=k){q.group({at:a,turn:b},()=>{for(let a of(q.box(c,.035,d,{at:[0,.705,0],...e}),[-1,1])){for(let b of[-1,1])q.box(.045,.705,.045,{at:[a*(c/2-.06),0,b*(d/2-.06)],...m});q.box(.03,.04,d-.15,{at:[a*(c/2-.06),.66,0],...m})}})}function u(a,b,c="#dfe8ff"){q.group({at:a,turn:b},()=>{q.round(.11,.012,{...o}),q.box(.04,.2,.02,{at:[0,.01,-.03],...o}),q.box(.62,.37,.025,{at:[0,.14,0],...n}),q.box(.59,.34,.004,{at:[0,.155,.013],color:c,glow:.55,edge:0}),q.box(.3,.02,.1,{at:[0,0,.27],...m}),q.box(.045,.02,.07,{at:[.24,0,.27],...m})})}function v(a,{high:b=1.3,seed:d=1,pot:e="#e8eaee",leaves:h=26,size:i=.42}={}){let j=(0,c.J)(97*d);q.group({at:a},()=>{q.lathe([[1e-4,0],[.15,0],[.2,.36],[.18,.36],[.17,.32],[1e-4,.32]],{color:e,is:"clay",rough:.6,sides:28}),q.cylinder(.168,.168,.005,{at:[0,.32,0],color:"#3b2c20",is:"soil",sides:28});for(let a=0;a<3;a++){let c=2.1*a+j();q.tube([[0,.3,0],[.05*Math.cos(c),.3+.4*b,.05*Math.sin(c)],[.12*Math.cos(c),.25+.85*b,.12*Math.sin(c)]],.014,{color:"#5a4632",rough:.8})}for(let a=0;a<h;a++){let c=.32+a/h*.68,d=2.4*a+.5*j();g(q,f({length:i*(1.1-.45*c),width:.36*i,color:a%3?"#3f7046":"#5c8f50",curl:.5}),{at:[.07*Math.cos(d),.25+b*c*.9,.07*Math.sin(d)],turn:[-.75+.5*j(),Math.PI/2-d,0]})}})}function w(a,b,{wide:c=1,high:d=2,rows:e=5,tones:f=["#1f4fd8","#e9edf4","#7aa2ff","#0e1117","#cbd5e6"],full:g=.85,thing:h="perm"}={}){q.group({at:a,turn:b},()=>{for(let a of[-1,1])q.box(.025,d,.32,{at:[a*(c/2-.0125),0,0],...k});for(let a=0;a<=e;a++)q.box(c-.05,.025,.31,{at:[0,a/e*(d-.03),0],...k});q.box(c-.05,d,.01,{at:[0,0,-.155],...k});let a=d/e;for(let b=0;b<e;b++){let i=-c/2+.05,j=c/2-.08;for(;i<j;){let c="perm"===h?.065:.025+.03*r();r()<g&&q.box(c-.004,a*("perm"===h?.78:.55+.25*r()),.25,{at:[i+c/2,b/e*(d-.03)+.025,.01],color:f[Math.floor(r()*f.length)],rough:.7,edge:.003}),i+=c}}})}let x=(a,b,c="#ffffff")=>q.box(.21,.003,.297,{at:a,turn:b,color:c,is:"paper",edge:0}),y=(a,b=m.color)=>q.lathe([[1e-4,0],[.036,0],[.04,.09],[.036,.09],[.033,.01],[1e-4,.01]],{at:a,color:b,rough:.3,sides:24});for(let[a,b]of(q.box(30,.6,21,{at:[1,-.6,4],color:"#c9ab86",is:"planks",rough:.5,bump:.4,edge:0}),[[h.s,.12],[h.s+.3,.4]]))q.box(17,b,14.9,{at:[.65,a,6.9],color:"#f3f4f6",is:"plaster",rough:.95,edge:0});q.box(.2,h.s,11.4,{at:[h.y.from[0]-.5,0,8.6],...j,edge:0});let z=(a,b=h._.wide,c=h._.high)=>({at:a-b/2,width:b,head:c}),A=h.y.to[0];function B(a,c,d){let e=[[a,0]];for(let{at:a,width:b,head:c}of d)e.push([a,0],[a,c],[a+b,c],[a+b,0]);e.push([c,0],[c,h.s+.1],[a,h.s+.1]),q.add(new b.Jy(new b.Ow(e.map(([a,c])=>new b.wq(a,c))),{depth:.2,bevelEnabled:!1}).translate(0,0,-.2),j)}for(let[a,b]of(B(A-.1,h.F.from[0]+.1,[z(h.b.regnskap.at[0]),z(h.b.moterom.at[0],2.9,2.62)]),[[h.y,["kunder"]],[h.F,["salg","oppsett"]]])){let c=Math.hypot(a.to[0]-a.from[0],a.to[1]-a.from[1]);q.group({at:[a.from[0],0,a.from[1]],turn:a.turn},()=>{B(-.05,c+.05,b.map(b=>z(Math.hypot(h.b[b].at[0]-a.from[0],h.b[b].at[1]-a.from[1]))))})}q.wall([h.y.from[0]-.1,14.2],[h.y.from[0]-.1,h.y.from[1]-.1],h.s+.1,{thick:.2,...j}),q.wall([h.F.to[0]+.1,h.F.to[1]-.1],[h.F.to[0]+.1,14.2],h.s+.1,{thick:.2,...j});let[C,D]=[h.y.from[0]-.2,h.F.to[0]+.2],E=(D-C-.4)/7;q.wall([C,14.1],[D,14.1],h.s,{thick:.2,openings:Array.from({length:7},(a,b)=>({at:.2+b*E+.08,width:E-.16,sill:.35,head:h.s-.35})),...n,edge:0});for(let a=0;a<7;a++)q.box(E,.06,.06,{at:[C+.2+(a+.5)*E,2.7,14.1],...n});let F=(a,b)=>q.box(b-a,.09,.014,{at:[(a+b)/2,0,.007],...m,edge:0});for(let a of["kunder","regnskap","salg","oppsett"])q.group({at:[h.b[a].at[0],0,h.b[a].at[1]],turn:h.b[a].turn},()=>(function(a=h._.wide,b=h._.high,c=k){for(let d of[-1,1])q.box(.07,b+.07,.25,{at:[d*(a/2+.034),0,-.1],...c,edge:0});q.box(a+.138,.07,.252,{at:[0,b,-.1],...c,edge:0})})());for(let[a,b]of(F(A,h.b.regnskap.at[0]-.67),F(h.b.moterom.at[0]+1.52,h.F.from[0]),[[h.y,[[0,1.4],[2.73,4.13]]],[h.F,[[0,.61],[1.95,3.03],[4.37,5.03]]]]))q.group({at:[a.from[0],0,a.from[1]],turn:a.turn},()=>b.forEach(([a,b])=>F(a,b)));{let[a,b]=[-2.3,1.55];q.box(b-a,3.75,.03,{at:[(a+b)/2,0,.015],color:"#20242c",rough:.9});let[c,d]=[h.t.at[1]-h.t.size[1]/2+.02,h.t.at[1]+h.t.size[1]/2-.02];for(let e=a+.03;e<b;e+=.075)for(let[a,b]of Math.abs(e-h.t.at[0])<h.t.size[0]/2-.03?[[0,c],[d,3.75]]:[[0,3.75]])q.box(.042,b-a,.04,{at:[e,a,.05],...l,edge:0});let[e,j,m]=h.t.at;q.box(h.t.size[0]+.07,h.t.size[1]+.07,.06,{at:[e,j-h.t.size[1]/2-.035,m-.062],...n,edge:.012}),q.box(h.t.size[0]-.1,h.t.size[1]-.1,.004,{at:[e,j-h.t.size[1]/2+.05,m-.004],color:"#cfdcff",glow:.7,edge:0});let[o,p]=h.w.at;q.group({at:[o,0,p]},()=>{let a=h.w.wide;q.box(a,.95,.05,{at:[0,.06,.36],color:i,is:"painted",rough:.42});for(let b=-a/2+.05;b<a/2;b+=.1)q.box(.05,.9,.02,{at:[b,.08,.394],color:"#2a5be6",is:"painted",rough:.42,edge:0});for(let b of(q.box(a-.1,.06,.6,{at:[0,0,.05],...n}),q.box(a+.12,.05,.42,{at:[0,1.01,.28],...l,edge:.01}),q.box(a,.04,.75,{at:[0,.7,-.03],...k}),[-1,1]))q.box(.05,1,.8,{at:[b*(a/2-.025),.01,0],color:i,is:"painted",rough:.42});u([-.95,.74,-.02],Math.PI),u([.95,.74,-.02],Math.PI),y([.45,.74,0],"#7aa2ff"),y([1.32,1.06,.3]),x([-.2,1.06,.27],.2),x([-.16,1.063,.28],-.05),q.lathe([[1e-4,0],[.05,0],[.062,.05],[.045,.17],[.04,.17],[1e-4,.02]],{at:[-1.35,1.06,.28],color:"#e9edf4",is:"clay",sides:28});for(let a=0;a<9;a++)g(q,f({length:.2,width:.055,color:a%2?"#4d8250":"#6fa35c",curl:.3}),{at:[-1.35,1.2,.28],turn:[-1.05+a%3*.2,.7*a,0]})}),s([o-.95,0,p-.85],.1,"#39465c"),s([o+.95,0,p-.85],-.15,"#39465c")}function G(a,b,c=1.9,d="#46597c"){let e={color:d,is:"twill"};q.group({at:a,turn:b},()=>{for(let a of(q.box(c,.2,.8,{at:[0,.16,0],...e,edge:.04}),q.cushion(c-.3,.5,.24,{at:[0,.38,-.29],...e,puff:.2}),[-1,1]))for(let b of(q.cushion(.2,.44,.82,{at:[a*(c/2-.08),.18,0],...e,puff:.2}),q.cushion((c-.32)/2,.17,.62,{at:[a*(c-.32)/4,.34,.08],...e,puff:.25}),[-.3,.3]))q.cylinder(.016,.012,.16,{at:[a*(c/2-.12),0,b],...k});q.cushion(.42,.38,.13,{at:[-c/2+.42,.5,-.06],turn:[-.3,.25,.05],color:"#7aa2ff",is:"linen",puff:.5})})}for(let a of(q.box(4.6,.014,2.7,{at:[-.35,0,4.9],color:"#a9bbe0",is:"carpet",edge:.005}),q.box(4.2,.016,2.3,{at:[-.35,0,4.9],color:"#c6d2ea",is:"carpet",edge:.005}),G([-5.65,0,6.9],Math.PI/2),q.round(.42,.03,{at:[-4.1,.36,6.9],...k}),q.cylinder(.03,.03,.36,{at:[-4.1,0,6.9],...n}),q.round(.22,.015,{at:[-4.1,0,6.9],...n}),x([-4.15,.39,6.8],.5,"#dfe8ff"),y([-3.92,.39,7.05]),G([6.95,0,7.4],-Math.PI/2,1.9,"#8b97ab"),v([-6.3,0,4.4],{high:1.75,seed:2,leaves:34,size:.5}),v([-4.05,0,.42],{high:1.05,seed:5,leaves:20,size:.34}),v([1.6+.06,0,1],{high:1.2,seed:7,pot:i,leaves:24,size:.36}),v([7.55,0,4.9],{high:1.8,seed:9,leaves:34,size:.5}),v([5,0,.75],{high:.9,seed:12,leaves:18,size:.3}),[-4.6,-.35,3.9]))for(let b of[6.4,10])q.box(2.4,.05,.34,{at:[a,h.s-.05,b],...m}),q.box(2.3,.004,.26,{at:[a,h.s-.056,b],color:"#ffffff",glow:4.5,edge:0});function H(a,{rug:b,wall:c=j,inside:d}){let{at:e,turn:f,wide:g,deep:i}=h.b[a];q.group({at:[e[0],0,e[1]],turn:f},()=>{for(let a of(q.wall([-g/2-.05,-.2],[-g/2-.05,-i-.1],h.Z,{thick:.1,...j}),q.wall([g/2+.05,-i-.1],[g/2+.05,-.2],h.Z,{thick:.1,...j}),q.wall([-g/2-.1,-i-.05],[g/2+.1,-i-.05],h.Z,{thick:.1,...c}),q.box(g+.2,.1,i,{at:[0,h.Z,-i/2-.15],color:"#f3f4f6",is:"plaster",edge:0}),b&&q.box(g-.02,.01,i-.22,{at:[0,0,-i/2-.1],color:b,is:"carpet",edge:0}),[-(.36*i),-(.74*i)]))q.box(.62*g,.04,.3,{at:[0,h.Z-.04,a],...m}),q.box(.58*g,.004,.24,{at:[0,h.Z-.046,a],color:"#fffaf0",glow:6.5,edge:0});d(g,i)})}let I=a=>({...j,color:a}),J={kunder:{size:[1.92,1.08],at:[h.x.kunder,1.72]},regnskap:{size:[1.6,.9],at:[h.x.regnskap,1.8]},moterom:{size:[2.24,1.26],at:[h.x.moterom,1.72]},salg:{size:[1.76,.99],at:[h.x.salg,1.72]},oppsett:{size:[1.6,.9],at:[h.x.oppsett,1.78]}},K=(a,b,c,d)=>(function(a,b,c,d,e,f,g=n){q.box(c+.06,d+.06,.05,{at:[e,f-d/2-.03,-b+.026],...g}),q.box(c-.05,d-.05,.004,{at:[e,f-d/2+.025,-b+.052],color:"#dfe8ff",glow:g===n?.5:.12,edge:0})})(0,c,...J[a].size,...J[a].at,d);H("kunder",{rug:"#8fa3cc",wall:I("#d3def8"),inside(a,b){K("kunder",a,b),t([-.35,0,-b+.95],0,[2.1,.75]),u([-.85,.74,-b+.75],.18),u([.1,.74,-b+.75],-.12,"#eef3ff"),s([-.85,0,-b+1.75],Math.PI+.35),s([.2,0,-b+1.7],Math.PI-.3),q.group({at:[-.36,.74,-b+1.12],turn:.4},()=>{for(let a of(q.tube(Array.from({length:9},(a,b)=>[.09*Math.cos(b/8*Math.PI),.05+.13*Math.sin(b/8*Math.PI),0]),.009,{...n}),[-1,1]))q.cushion(.045,.09,.08,{at:[.09*a,0,0],color:i,is:"leather"});q.tube([[-.09,.03,.03],[-.09,.02,.1],[-.04,.02,.14]],.005,{...n})}),y([.55,.74,-b+1.1],i),v([-1.35,0,-b+.32],{high:1,seed:21,leaves:18,size:.3}),w([a/2-.17,0,-b+1.5],-Math.PI/2,{wide:1.2,high:1.25,rows:3,thing:"bok"}),v([a/2-.18,1.25,-b+1.3],{high:.4,seed:23,leaves:12,size:.2,pot:i})}}),H("regnskap",{rug:"#a7aebb",wall:I("#dfe3ea"),inside(a,b){K("regnskap",a,b),t([-.45,0,-b+.95],0,[1.75,.75]),s([-.35,0,-b+1.75],Math.PI-.25),q.group({at:[-.95,.74,-b+1],turn:.25},()=>{let a={color:"#c98f5a",is:"card"};for(let b of(q.box(.36,.008,.24,{...a}),[-1,1]))q.box(.36,.13,.008,{at:[0,0,.12*b],...a});for(let b of[-1,1])q.box(.008,.13,.24,{at:[.18*b,0,0],...a});for(let a=0;a<15;a++)q.box(.07,.002,.16,{at:[-.13+.26*r(),.05+.007*a,-.05+.1*r()],turn:[r()-.5,3*r(),.6*r()-.3],color:a%4?"#ffffff":"#dfe8ff",is:"paper",edge:0})});for(let a=0;a<7;a++)x([-.42,.74+.003*a,-b+1.05],a%3*.03);q.group({at:[0,.74,-b+1.05],turn:-.2},()=>{q.box(.12,.025,.18,{...n}),q.box(.1,.004,.035,{at:[0,.025,-.06],color:"#bcd0b4",rough:.3});for(let a=0;a<4;a++)for(let b=0;b<4;b++)q.box(.018,.008,.018,{at:[-.036+.024*b,.025,-.02+.026*a],color:3===b?i:"#e9edf4",rough:.5,edge:.002})}),y([.28,.74,-b+.85]),w([a/2-.17,0,-b+1.1],-Math.PI/2,{wide:1.9,high:2.2,rows:6,full:.93}),w([-a/2+.17,0,-b+2.35],Math.PI/2,{wide:1.1,high:2.2,rows:6,full:.9})}}),H("salg",{rug:"#8fa3cc",wall:I("#d3def8"),inside(a,b){for(let[c,d]of(K("salg",a,b,m),q.box(1.2,.02,.07,{at:[J.salg.at[0],1.14,-b+.08],...o}),[[-.4,i],[-.24,"#0e1117"],[-.08,"#c0392b"]]))q.cylinder(.009,.009,.13,{at:[c,1.17,-b+.09],turn:[0,0,Math.PI/2],color:d,rough:.4});q.round(.52,.03,{at:[-.25,.71,-b+1.25],...k}),q.cylinder(.035,.035,.71,{at:[-.25,0,-b+1.25],...n}),q.round(.28,.015,{at:[-.25,0,-b+1.25],...n}),s([-.88,0,-b+1.4],Math.PI/2+.2,"#39465c"),s([.42,0,-b+1.5],-Math.PI/2-.4,"#39465c"),x([-.36,.74,-b+1.32],.15),x([-.08,.74,-b+1.22],-.4,"#dfe8ff"),q.cylinder(.005,.005,.14,{at:[-.2,.748,-b+1.42],turn:[0,.5,Math.PI/2],color:i}),y([-.42,.74,-b+1.02],i),v([a/2-.3,0,-b+.35],{high:1.2,seed:31,leaves:20,size:.32})}}),H("oppsett",{rug:"#6f7c93",wall:I("#c3cee4"),inside(a,b){K("oppsett",a,b),t([-.3,0,-b+.9],0,[1.6,.72]),u([-.62,.74,-b+.72],.2,"#7aa2ff"),u([.08,.74,-b+.72],-.15),s([-.3,0,-b+1.7],Math.PI+.2),q.group({at:[a/2-.34,0,-b+1.7],turn:-Math.PI/2},()=>{q.box(.62,1.95,.62,{...n,edge:.012});for(let a=0;a<11;a++){let b=.12+.163*a;q.box(.54,.14,.01,{at:[0,b,.312],color:a%3?"#2b303a":"#39465c",is:"brushed",rough:.5});for(let a=0;a<3;a++)q.box(.012,.012,.004,{at:[-.22+.035*a,b+.065,.32],color:1===a?"#5ee6a0":"#7aa2ff",glow:1.6,edge:0})}}),v([-a/2+.28,0,-b+.3],{high:.9,seed:41,leaves:16,size:.28})}}),H("moterom",{rug:"#8593ad",wall:I("#d3def8"),inside(a,b){for(let c of(K("moterom",a,b),q.box(.95,.04,2.3,{at:[.1,.7,-2.55],...l,edge:.012}),[-1.8,-3.3]))q.box(.5,.7,.06,{at:[.1,0,c],...n});for(let a of[-1.85,-2.55,-3.25])s([-.65,0,a],Math.PI/2,"#39465c"),s([.85,0,a],-Math.PI/2,"#39465c"),x([-.18,.74,a],Math.PI/2+.05),x([.38,.74,a],Math.PI/2-.08);y([.1,.74,-2.2],i),y([.16,.74,-2.95]),v([-a/2+.3,0,-b+.35],{high:1.2,seed:51,leaves:22,size:.34})}}),q.group({at:[h.b.moterom.at[0],0,-.1]},()=>{for(let a of[-1.43,-.33,.55,1.43])q.box(.045,2.62,.07,{at:[a,0,0],...n,edge:0});for(let a of[0,2.575])q.box(2.9,.045,.07,{at:[0,a,0],...n,edge:.002})});let L=q.geometry(),M={sun:1.15,ambient:2,fog:0,shadow:[13,13],sunAt:40,bias:[-2e-4,.02],near:.05,sunY:.17,soft:1.3,shadeBox:[-10.6,-.5,-4.9,12.6,h.s+.6,14.3],bounce:1.7,shade:.55,rim:.03,picture:{exposure:1.5,contrast:1.08,colour:1.05,bloom:.28,reach:.35,corners:.3,vignette:.1}};a.s(["AIR",0,[],"ASSETS",0,[],"BOARDS",0,J,"BUILT",0,L,"EVERYTHING",0,100,"LAMPS",0,[],"SCATTER",0,[],"SETTING",0,M,"TERRAIN",0,null,"WATER",0,[]],43159)},66936,(a,b,c)=>{function d(a,b){var c=a.length;for(a.push(b);0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break}}function e(a){return 0===a.length?null:a[0]}function f(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;for(var d=0,e=a.length,f=e>>>1;d<f;){var h=2*(d+1)-1,i=a[h],j=h+1,k=a[j];if(0>g(i,c))j<e&&0>g(k,i)?(a[d]=k,a[j]=c,d=j):(a[d]=i,a[h]=c,d=h);else if(j<e&&0>g(k,c))a[d]=k,a[j]=c,d=j;else break}}return b}function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if(c.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var h,i=performance;c.unstable_now=function(){return i.now()}}else{var j=Date,k=j.now();c.unstable_now=function(){return j.now()-k}}var l=[],m=[],n=1,o=null,p=3,q=!1,r=!1,s=!1,t=!1,u="function"==typeof setTimeout?setTimeout:null,v="function"==typeof clearTimeout?clearTimeout:null,w="u">typeof setImmediate?setImmediate:null;function x(a){for(var b=e(m);null!==b;){if(null===b.callback)f(m);else if(b.startTime<=a)f(m),b.sortIndex=b.expirationTime,d(l,b);else break;b=e(m)}}function y(a){if(s=!1,x(a),!r)if(null!==e(l))r=!0,z||(z=!0,h());else{var b=e(m);null!==b&&H(y,b.startTime-a)}}var z=!1,A=-1,B=5,C=-1;function D(){return!!t||!(c.unstable_now()-C<B)}function E(){if(t=!1,z){var a=c.unstable_now();C=a;var b=!0;try{a:{r=!1,s&&(s=!1,v(A),A=-1),q=!0;var d=p;try{b:{for(x(a),o=e(l);null!==o&&!(o.expirationTime>a&&D());){var g=o.callback;if("function"==typeof g){o.callback=null,p=o.priorityLevel;var i=g(o.expirationTime<=a);if(a=c.unstable_now(),"function"==typeof i){o.callback=i,x(a),b=!0;break b}o===e(l)&&f(l),x(a)}else f(l);o=e(l)}if(null!==o)b=!0;else{var j=e(m);null!==j&&H(y,j.startTime-a),b=!1}}break a}finally{o=null,p=d,q=!1}}}finally{b?h():z=!1}}}if("function"==typeof w)h=function(){w(E)};else if("u">typeof MessageChannel){var F=new MessageChannel,G=F.port2;F.port1.onmessage=E,h=function(){G.postMessage(null)}}else h=function(){u(E,0)};function H(a,b){A=u(function(){a(c.unstable_now())},b)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(a){a.callback=null},c.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<a?Math.floor(1e3/a):5},c.unstable_getCurrentPriorityLevel=function(){return p},c.unstable_next=function(a){switch(p){case 1:case 2:case 3:var b=3;break;default:b=p}var c=p;p=b;try{return a()}finally{p=c}},c.unstable_requestPaint=function(){t=!0},c.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=p;p=a;try{return b()}finally{p=c}},c.unstable_scheduleCallback=function(a,b,f){var g=c.unstable_now();switch(f="object"==typeof f&&null!==f&&"number"==typeof(f=f.delay)&&0<f?g+f:g,a){case 1:var i=-1;break;case 2:i=250;break;case 5:i=0x3fffffff;break;case 4:i=1e4;break;default:i=5e3}return i=f+i,a={id:n++,callback:b,priorityLevel:a,startTime:f,expirationTime:i,sortIndex:-1},f>g?(a.sortIndex=f,d(m,a),null===e(l)&&a===e(m)&&(s?(v(A),A=-1):s=!0,H(y,f-g))):(a.sortIndex=i,d(l,a),r||q||(r=!0,z||(z=!0,h()))),a},c.unstable_shouldYield=D,c.unstable_wrapCallback=function(a){var b=p;return function(){var c=p;p=b;try{return a.apply(this,arguments)}finally{p=c}}}},89499,(a,b,c)=>{b.exports=a.r(66936)},52260,a=>{var b=a.i(90072);function c(a){let c,d,e,f=-1,g=0;for(let b=0;b<a.length;++b){let h=a[b];if(void 0===c&&(c=h.array.constructor),c!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===d&&(d=h.itemSize),d!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===e&&(e=h.normalized),e!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===f&&(f=h.gpuType),f!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;g+=h.count*d}let h=new c(g),i=new b.f5(h,d,e),j=0;for(let b=0;b<a.length;++b){let c=a[b];if(c.isInterleavedBufferAttribute){let a=j/d;for(let b=0,e=c.count;b<e;b++)for(let e=0;e<d;e++){let d=c.getComponent(b,e);i.setComponent(b+a,e,d)}}else h.set(c.array,j);j+=c.count*d}return void 0!==f&&(i.gpuType=f),i}a.s(["M",0,function(a,d=!1){let e=null!==a[0].index,f=new Set(Object.keys(a[0].attributes)),g=new Set(Object.keys(a[0].morphAttributes)),h={},i={},j=a[0].morphTargetsRelative,k=new b.ld;k.morphTargetsRelative=j;let l=0;for(let b=0;b<a.length;++b){let c=a[b],m=0,n=0;if(e!==(null!==c.index))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let a in c.attributes){if(!f.has(a))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have compatible attributes; make sure "'+a+'" attribute exists among all geometries, or in none of them.'),null;void 0===h[a]&&(h[a]=[]),h[a].push(c.attributes[a]),m++}if(m!==f.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of attributes."),null;if(j!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in c.morphAttributes){if(!g.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[d].length!==a[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;void 0===i[d]&&(i[d]=[]),i[d].push(c.morphAttributes[d]),n++}if(n!==g.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of morph attributes."),null;if(d){let a;if(e)a=c.index.count;else{if(void 0===c.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". The geometry must have either an index or a position attribute"),null;a=c.attributes.position.count}k.addGroup(l,a,b),l+=a}}if(e){let b=0,c=[];for(let d=0;d<a.length;++d){let e=a[d].index;for(let a=0;a<e.count;++a)c.push(e.getX(a)+b);b+=a[d].attributes.position.count}k.setIndex(c)}for(let a in h){let b=c(h[a]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;k.setAttribute(a,b)}for(let a in i){let b=i[a][0].length;if(0!==b){k.morphAttributes=k.morphAttributes||{},k.morphAttributes[a]=[];for(let d=0;d<b;++d){let b=[];for(let c=0;c<i[a].length;++c)b.push(i[a][c][d]);let e=c(b);if(!e)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;k.morphAttributes[a].push(e)}}}return k},"v",0,function(a,c){if(c===b.pV)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(c!==b.wD&&c!==b.ol)return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",c),a;{let d=a.getIndex();if(null===d){let b=[],c=a.getAttribute("position");if(void 0===c)return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a;for(let a=0;a<c.count;a++)b.push(a);a.setIndex(b),d=a.getIndex()}let e=d.count-2,f=[];if(c===b.wD)for(let a=1;a<=e;a++)f.push(d.getX(0)),f.push(d.getX(a)),f.push(d.getX(a+1));else for(let a=0;a<e;a++)a%2==0?(f.push(d.getX(a)),f.push(d.getX(a+1)),f.push(d.getX(a+2))):(f.push(d.getX(a+2)),f.push(d.getX(a+1)),f.push(d.getX(a)));return f.length/3!==e&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),a.setIndex(f),a.clearGroups(),a}}])},55838,(a,b,c)=>{var d=a.r(71645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useState,g=d.useEffect,h=d.useLayoutEffect,i=d.useDebugValue;function j(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!e(a,c)}catch(a){return!0}}var k="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(a,b){return b()}:function(a,b){var c=b(),d=f({inst:{value:c,getSnapshot:b}}),e=d[0].inst,k=d[1];return h(function(){e.value=c,e.getSnapshot=b,j(e)&&k({inst:e})},[a,c,b]),g(function(){return j(e)&&k({inst:e}),a(function(){j(e)&&k({inst:e})})},[a]),i(c),c};c.useSyncExternalStore=void 0!==d.useSyncExternalStore?d.useSyncExternalStore:k},52822,(a,b,c)=>{var d=a.r(71645),e=a.r(2239),f="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},g=e.useSyncExternalStore,h=d.useRef,i=d.useEffect,j=d.useMemo,k=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,e){var l=h(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=g(a,(l=j(function(){function a(a){if(!i){if(i=!0,g=a,a=d(a),void 0!==e&&m.hasValue){var b=m.value;if(e(b,a))return h=b}return h=a}if(b=h,f(g,a))return b;var c=d(a);return void 0!==e&&e(b,c)?(g=a,b):(g=a,h=c)}var g,h,i=!1,j=void 0===c?null:c;return[function(){return a(b())},null===j?void 0:function(){return a(j())}]},[b,c,d,e]))[0],l[1]);return i(function(){m.hasValue=!0,m.value=n},[n]),k(n),n}},2239,(a,b,c)=>{b.exports=a.r(55838)},30224,(a,b,c)=>{b.exports=a.r(52822)}]);})()