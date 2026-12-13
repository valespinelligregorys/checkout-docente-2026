(() => {
  'use strict';
  const ADMIN_EMAIL = 'valespinelli@gregorys.com.ar';
  const $ = id => document.getElementById(id);
  const authPanel = $('authPanel'), dashboard = $('dashboard');
  const authMessage = $('authMessage'), recordsBody = $('recordsBody');
  const PROFILE_KEYS = ['exploradora','tejedora','arquitecta','observadora'];
  const QUESTIONS = [
    {title:'Cuando pensás en este año, ¿qué escena vuelve primero?', reflection:'Contá esa escena: ¿qué pasó y por qué fue significativa?', options:{exploradora:'Una propuesta que tomó un rumbo inesperado y nos sorprendió.',tejedora:'Un momento en el que el grupo se encontró de verdad.',arquitecta:'Una idea que pudimos transformar en un proyecto valioso.',observadora:'Un pequeño avance que reveló un gran recorrido.'}},
    {title:'¿En qué sentís que creció más tu práctica?', reflection:'¿Qué decisión pedagógica tuya refleja ese crecimiento?', options:{observadora:'En mirar y escuchar más profundamente a las infancias.',arquitecta:'En diseñar experiencias con mayor intencionalidad.',exploradora:'En animarme a cambiar lo previsto.',tejedora:'En construir vínculos y acuerdos.'}},
    {title:'Frente a una situación compleja, ¿qué recurso te ayudó más?', reflection:'¿Qué desafío persiste y merece ser pensado colectivamente?', options:{tejedora:'Conversar y construir respuestas con otras personas.',observadora:'Observar antes de intervenir.',exploradora:'Ensayar otra manera de hacer las cosas.',arquitecta:'Reorganizar tiempos, espacios o propuestas.'}},
    {title:'¿Qué aprendiste de aquello que no salió como esperabas?', reflection:'¿Qué pregunta te llevás abierta para seguir investigando en la práctica?', options:{exploradora:'Que cambiar de camino también enseña.',observadora:'Que es importante leer el proceso y no solo el resultado.',arquitecta:'Que planificar también implica revisar.',tejedora:'Que pedir ayuda puede abrir posibilidades.'}},
    {title:'¿Qué aporte reconocés en tu manera de estar en el equipo?', reflection:'Reconocé un gesto concreto de alguien del equipo que te haya acompañado este año.', options:{tejedora:'Generar escucha, confianza y encuentro.',arquitecta:'Organizar ideas y hacerlas posibles.',observadora:'Aportar una mirada reflexiva sobre lo cotidiano.',exploradora:'Invitar a ensayar nuevas posibilidades.'}},
    {title:'¿Qué condición institucional favoreció más tu trabajo?', reflection:'¿Qué aspecto del trabajo institucional sería importante revisar o fortalecer?', options:{arquitecta:'Contar con acuerdos claros y tiempos para planificar.',tejedora:'Sentirme acompañado/a por compañeros/as y referentes.',exploradora:'Tener margen para proponer y experimentar.',observadora:'Disponer de espacios para observar y reflexionar.'}},
    {title:'Si pudieras llevar una intención al próximo año, ¿cuál sería?', reflection:'Escribí un deseo pedagógico concreto para 2027.', options:{exploradora:'Explorar nuevas preguntas y formatos.',tejedora:'Profundizar la colaboración y el cuidado mutuo.',observadora:'Documentar mejor los procesos de aprendizaje.',arquitecta:'Afinar la planificación y la evaluación.'}},
    {title:'¿Qué necesitás para que esa intención pueda crecer?', reflection:'¿Qué apoyo concreto te gustaría pedir al equipo directivo?', options:{observadora:'Tiempo para detenerme y leer lo que sucede.',tejedora:'Más espacios de intercambio genuino.',arquitecta:'Organización, recursos y prioridades compartidas.',exploradora:'Confianza para intentar y equivocarme.'}}
  ];
  const PDF_PROFILES={
 exploradora:{name:'Explorador/a',symbol:'🧭',short:'Abrís caminos y habilitás descubrimientos.',description:'Tu impulso pedagógico está en probar, preguntar y animarte a lo inesperado. Ves oportunidades de aprendizaje donde otras miradas encuentran obstáculos.',gift:'Llevá tu curiosidad al próximo ciclo sin sentir que cada propuesta debe ser una novedad.',playlist:[['Here Comes the Sun','The Beatles'],['Color esperanza','Diego Torres'],['Unwritten','Natasha Bedingfield']]},
 tejedora:{name:'Tejedor/a',symbol:'🧶',short:'Hacés lugar para que los vínculos crezcan.',description:'Escuchás, conectás y sostenés la trama del equipo y de la sala. Tu aporte está en construir confianza y transformar lo compartido en posibilidad.',gift:'También podés dejarte acompañar: una red se construye en ambas direcciones.',playlist:[['Lean on Me','Bill Withers'],['Todo se transforma','Jorge Drexler'],['Count on Me','Bruno Mars']]},
 arquitecta:{name:'Arquitecto/a',symbol:'📐',short:'Convertís ideas en experiencias con sentido.',description:'Tu manera de enseñar combina intención, organización y sensibilidad. Te gusta encontrar estructuras que sostengan la libertad de explorar.',gift:'Reservá un espacio para lo que no estaba en los planes: allí también ocurre la enseñanza.',playlist:[['A Sky Full of Stars','Coldplay'],['Beautiful Day','U2'],['Celebra la vida','Axel']]},
 observadora:{name:'Observador/a',symbol:'🔎',short:'Descubrís sentidos en los pequeños detalles.',description:'Tu mirada atenta registra procesos, escucha preguntas y vuelve sobre lo vivido. Reconocés avances que a menudo pasan inadvertidos.',gift:'Confiá en tu lectura de la experiencia y compartí lo que descubrís.',playlist:[['Vienna','Billy Joel'],['Al otro lado del río','Jorge Drexler'],['What a Wonderful World','Louis Armstrong']]}
};

  const PDF_QUESTIONS=[
 {station:'Lo que floreció',title:'Cuando pensás en este año, ¿qué escena vuelve primero?',subtitle:'Elegí la que más se acerca a tu experiencia.',options:[['exploradora','Una propuesta que tomó un rumbo inesperado y nos sorprendió.'],['tejedora','Un momento en el que el grupo se encontró de verdad.'],['arquitecta','Una idea que pudimos transformar en un proyecto valioso.'],['observadora','Un pequeño avance que reveló un gran recorrido.']],reflection:'Contá esa escena: ¿qué pasó y por qué fue significativa?'},
 {station:'Lo que floreció',title:'¿En qué sentís que creció más tu práctica?',options:[['observadora','En mirar y escuchar más profundamente a las infancias.'],['arquitecta','En diseñar experiencias con mayor intencionalidad.'],['exploradora','En animarme a cambiar lo previsto.'],['tejedora','En construir vínculos y acuerdos.']],reflection:'¿Qué decisión pedagógica tuya refleja ese crecimiento?'},
 {station:'Lo que nos desafió',title:'Frente a una situación compleja, ¿qué recurso te ayudó más?',options:[['tejedora','Conversar y construir respuestas con otras personas.'],['observadora','Observar antes de intervenir.'],['exploradora','Ensayar otra manera de hacer las cosas.'],['arquitecta','Reorganizar tiempos, espacios o propuestas.']],reflection:'¿Qué desafío persiste y merece ser pensado colectivamente?'},
 {station:'Lo que nos desafió',title:'¿Qué aprendiste de aquello que no salió como esperabas?',options:[['exploradora','Que cambiar de camino también enseña.'],['observadora','Que es importante leer el proceso y no solo el resultado.'],['arquitecta','Que planificar también implica revisar.'],['tejedora','Que pedir ayuda puede abrir posibilidades.']],reflection:'¿Qué pregunta te llevás abierta para seguir investigando en la práctica?'},
 {station:'Lo que construimos juntos/as',title:'¿Qué aporte reconocés en tu manera de estar en el equipo?',options:[['tejedora','Generar escucha, confianza y encuentro.'],['arquitecta','Organizar ideas y hacerlas posibles.'],['observadora','Aportar una mirada reflexiva sobre lo cotidiano.'],['exploradora','Invitar a ensayar nuevas posibilidades.']],reflection:'Reconocé un gesto concreto de alguien del equipo que te haya acompañado este año.'},
 {station:'Lo que construimos juntos/as',title:'¿Qué condición institucional favoreció más tu trabajo?',options:[['arquitecta','Contar con acuerdos claros y tiempos para planificar.'],['tejedora','Sentirme acompañado/a por compañeros/as y referentes.'],['exploradora','Tener margen para proponer y experimentar.'],['observadora','Disponer de espacios para observar y reflexionar.']],reflection:'¿Qué aspecto del trabajo institucional sería importante revisar o fortalecer?'},
 {station:'Lo que sembramos',title:'Si pudieras llevar una intención al próximo año, ¿cuál sería?',options:[['exploradora','Explorar nuevas preguntas y formatos.'],['tejedora','Profundizar la colaboración y el cuidado mutuo.'],['observadora','Documentar mejor los procesos de aprendizaje.'],['arquitecta','Afinar la planificación y la evaluación.']],reflection:'Escribí un deseo pedagógico concreto para 2027.'},
 {station:'Lo que sembramos',title:'¿Qué necesitás para que esa intención pueda crecer?',options:[['observadora','Tiempo para detenerme y leer lo que sucede.'],['tejedora','Más espacios de intercambio genuino.'],['arquitecta','Organización, recursos y prioridades compartidas.'],['exploradora','Confianza para intentar y equivocarme.']],reflection:'¿Qué apoyo concreto te gustaría pedir al equipo directivo?'}
];

  function pdfCalculate(choices){const counts=Object.fromEntries(Object.keys(PDF_PROFILES).map(k=>[k,0]));(Array.isArray(choices)?choices:[]).forEach(c=>{if(counts[c]!==undefined)counts[c]++});const priority=['exploradora','tejedora','arquitecta','observadora'];const sorted=priority.sort((a,b)=>counts[b]-counts[a]);return{key:sorted[0],counts,secondary:sorted[1]}}
  function pdfLatin1(s){
  const replacements={'\u2018':"'",'\u2019':"'",'\u201c':'"','\u201d':'"','\u2013':'-','\u2014':'-',
    '\u2022':'-','\u2026':'...','\u00a0':' ','\u20ac':'EUR','\u2014':'-'};
  return String(s??'').replace(/[\u2018-\u2022\u2026\u00a0\u20ac]/g,c=>replacements[c]||'')
    .replace(/[\u{10000}-\u{10FFFF}]/gu,'').replace(/[^\u0020-\u00ff\n]/g,' ');
}
function makeAdminPDFBlob(draft){
  draft={...draft,choices:Array.isArray(draft.choices)?draft.choices:Array(8).fill(null),reflections:Array.isArray(draft.reflections)?draft.reflections:Array(8).fill('')};
  // Bitácora editorial V3, creada enteramente en el navegador.
  // Mantiene las respuestas locales: este generador no las envía a ningún servidor.
  const W=595,H=842,L=48,R=48,U=W-L-R;
  const C={forest:[.141,.278,.212],moss:[.325,.451,.365],ink:[.137,.231,.188],paper:[.98,.969,.941],sage:[.898,.922,.867],clay:[.784,.459,.353],gold:[.851,.706,.420],muted:[.431,.475,.431],line:[.847,.875,.827],white:[1,1,1]};
  const rgb=k=>(C[k]||C.ink).map(n=>n.toFixed(3)).join(' ');
  const esc=s=>'('+pdfLatin1(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')+')';
  const pages=[];let commands=[];
  const put=s=>commands.push(s);
  const rectangle=(x,y,w,h,col)=>put(rgb(col)+' rg '+x.toFixed(2)+' '+y.toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2)+' re f');
  const circle=(x,y,r,col)=>{const k=.55228475*r;put(rgb(col)+' rg '+(x+r)+' '+y+' m '+(x+r)+' '+(y+k)+' '+(x+k)+' '+(y+r)+' '+x+' '+(y+r)+' c '+(x-k)+' '+(y+r)+' '+(x-r)+' '+(y+k)+' '+(x-r)+' '+y+' c '+(x-r)+' '+(y-k)+' '+(x-k)+' '+(y-r)+' '+x+' '+(y-r)+' c '+(x+k)+' '+(y-r)+' '+(x+r)+' '+(y-k)+' '+(x+r)+' '+y+' c f');};
  const line=(x1,y1,x2,y2,col='line',width=.8)=>put(rgb(col)+' RG '+width+' w '+x1+' '+y1+' m '+x2+' '+y2+' l S');
  const bezier=(x1,y1,x2,y2,x3,y3,x4,y4,col='moss',weight=1.8)=>put(rgb(col)+' RG '+weight+' w '+x1+' '+y1+' m '+x2+' '+y2+' '+x3+' '+y3+' '+x4+' '+y4+' c S');
  const txt=(s,x,y,size=10,color='ink',font='F1')=>put(rgb(color)+' rg BT /'+font+' '+size+' Tf 1 0 0 1 '+x.toFixed(2)+' '+y.toFixed(2)+' Tm '+esc(s)+' Tj ET');
  const wrap=(s,size,maxWidth,font='F1')=>{
    // Conservative metrics prevent long words and paragraphs from running past the margin.
    const factor=font==='F3'?.54:(font==='F2'?.54:.52);
    const out=[];for(const para of pdfLatin1(s).replace(/\r/g,'').split('\n')){
      if(!para.trim()){out.push('');continue;}
      let str='';for(let word of para.split(/\s+/)){
        if(!word)continue;
        if(str && (str+' '+word).length*size*factor>maxWidth){out.push(str);str='';}
        while(word.length*size*factor>maxWidth){const n=Math.max(1,Math.floor(maxWidth/(size*factor)));if(str){out.push(str);str='';}out.push(word.slice(0,n));word=word.slice(n);}
        str+=(str?' ':'')+word;
      }out.push(str);
    }return out;
  };
  const multi=(s,x,y,maxWidth,size=11,leading=17,col='ink',font='F1')=>{
    const ls=wrap(s,size,maxWidth,font);for(const t of ls){if(t)txt(t,x,y,size,col,font);y-=leading;}return y;
  };
  const motif=(n,x,y,scale=1)=>{
    // Four distinct vector signatures: sprout, detour, network, seeds.
    circle(x,y,54*scale,'sage');
    if(n===1){bezier(x-8*scale,y-30*scale,x+8*scale,y-6*scale,x-10*scale,y+14*scale,x+3*scale,y+36*scale,'moss',2);circle(x-13*scale,y+12*scale,12*scale,'moss');circle(x+12*scale,y+27*scale,10*scale,'moss');circle(x+3*scale,y+43*scale,4*scale,'gold');}
    else if(n===2){bezier(x-34*scale,y-24*scale,x-8*scale,y-45*scale,x+16*scale,y+11*scale,x-6*scale,y+9*scale,'clay',2.8);bezier(x-6*scale,y+9*scale,x-25*scale,y+23*scale,x+15*scale,y+43*scale,x+32*scale,y+26*scale,'clay',2.8);circle(x-34*scale,y-24*scale,5*scale,'forest');circle(x-6*scale,y+9*scale,5*scale,'forest');circle(x+32*scale,y+26*scale,5*scale,'forest');}
    else if(n===3){const p=[[-31,5],[-8,30],[25,14],[11,-25],[-24,-25]].map(a=>[x+a[0]*scale,y+a[1]*scale]);for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[0,2]])line(...p[a],...p[b],'moss',1.7);p.forEach((q,i)=>circle(q[0],q[1],6*scale,i%2?'clay':'forest'));}
    else {for(const [dx,dy,r,k] of [[-22,-7,7,'clay'],[-2,22,6,'gold'],[22,-15,8,'forest']])circle(x+dx*scale,y+dy*scale,r*scale,k);bezier(x+1*scale,y-35*scale,x-8*scale,y-8*scale,x+9*scale,y+12*scale,x+6*scale,y+41*scale,'moss',1.8);}
  };
  const bottom=()=>{if(commands.length){pages.push(commands);commands=[];}};
  const header=(label='BITÁCORA DOCENTE  ·  2026')=>{
    rectangle(0,0,W,H,'paper');rectangle(0,H-10,W,10,'forest');
    txt('LO QUE HICIMOS CRECER',L,H-52,9,'forest','F2');txt(label,W-235,H-52,8.5,'muted');line(L,H-63,W-R,H-63);
  };
  const profile=PDF_PROFILES[pdfCalculate(draft.choices).key];
  const secondary=PDF_PROFILES[pdfCalculate(draft.choices).secondary];
  const stationNames=['Lo que floreció','Lo que nos desafió','Lo que construimos juntos/as','Lo que sembramos'];
  const stationSubs=['Volver a las escenas que nos transformaron.','Escuchar lo incierto también es aprender.','Un año también se escribe en plural.','Lo que hoy dejamos abierto puede crecer mañana.'];
  const stationAccents=['gold','clay','moss','gold'];
  const choices=PDF_QUESTIONS.map((q,i)=>q.options.find(pair=>pair[0]===draft.choices[i])?.[1]||'Sin elección registrada');
  const answers=PDF_QUESTIONS.map((q,i)=>String(draft.reflections[i]||'').trim()||'(Sin reflexión escrita)');
  // Solo frases completas y literales: nunca cortar una idea con puntos suspensivos.
  // Si ninguna unidad de sentido cabe en el destacado, se omite la cita.
  const excerpt=(s,max=67)=>{const clean=String(s||'').replace(/\s+/g,' ').trim();if(!clean)return '';
    if(clean.length<=max)return clean;let cut=clean.slice(0,max);const pos=cut.lastIndexOf(' ');if(pos>=max*.6)cut=cut.slice(0,pos);return cut+'...';};
  const editorialQuote=(source,width=U-40,font=13.3)=>{
    const clean=String(source||'').replace(/\s+/g,' ').trim();
    if(!clean || clean==='(Sin reflexión escrita)')return '';
    const candidates=[];
    const add=(value,priority)=>{
      const v=String(value||'').trim().replace(/^[«“\s]+|[»”\s]+$/g,'');
      if(!v||v.endsWith('...')||v.endsWith('…'))return;
      // Una cláusula que empieza con conectores dependientes no es una cita autónoma.
      // Conservamos las palabras literales: no quitamos «y que» para forzar el destaque.
      if(/^(?:y(?:\s+que)?|e|o|u|pero|aunque|sino|porque|pues|ya\s+que|puesto\s+que|dado\s+que|si\s+bien|mientras\s+que|así\s+que|por\s+lo\s+que|lo\s+cual)\b/i.test(v))return;
      const words=v.match(/[\p{L}\p{N}]+/gu)||[];
      if(words.length<3||words.length>23)return;
      if(wrap('«'+v+'»',font,width,'F4').length>2)return;
      if(!candidates.some(x=>x.text===v))candidates.push({text:v,priority});
    };
    // Una conclusión autónoma introducida por estos conectores conserva
    // palabras originales, sin atribuir a la docente una reformulación ajena.
    for(const match of clean.matchAll(/(?:entendiendo|comprendiendo|reconociendo)\s+que\s+([^,;.!?]+[.!?]?)/gi))add(match[1],0);
    for(const sentence of clean.split(/(?<=[.!?])\s+/)){
      add(sentence,1);
      for(const clause of sentence.split(/;\s*|:\s*/))add(clause,2);
    }
    candidates.sort((a,b)=>a.priority-b.priority||a.text.length-b.text.length);
    return candidates.length?candidates[0].text:'';
  };
  // Portada: esta página tiene composición propia, como la vista previa V3.
  rectangle(0,0,W,H,'paper');rectangle(0,H-363,W,363,'forest');
  circle(476,H-107,90,'moss');circle(517,H-215,45,'gold');circle(391,H-268,25,'clay');
  bezier(483,H-326,466,H-275,486,H-265,484,H-238,'sage',2);
  txt('CHECK-OUT DOCENTE   /   2026',L,H-61,10,'sage','F2');
  txt('Lo que',L,H-144,42,'white','F3');txt('hicimos crecer',L,H-198,36,'white','F3');
  rectangle(L,H-225,92,4,'gold');txt('Una bitácora para volver sobre lo vivido',L,H-270,12,'white');txt('y reconocer aquello que todavía puede crecer.',L,H-289,12,'white');
  let yy=H-406;txt('BITÁCORA PERSONAL DE CIERRE',L,yy,9,'moss','F2');
  yy-=37;yy=multi(draft.name||'Mi bitácora personal',L,yy,U,24,29,'forest','F3')-5;
  if(draft.room)yy=multi(draft.room,L,yy,U,11,15,'muted')-5;
  line(L,yy-10,W-R,yy-10);yy-=41;
  txt('MI PERFIL PEDAGÓGICO',L,yy,9,'moss','F2');yy-=32;
  txt(profile.name,L,yy,22,'forest','F3');yy-=29;
  yy=multi(profile.short,L,yy,U,10.5,15,'forest','F2')-3;
  yy=multi(profile.description,L,yy,U,9.5,14,'ink')-7;
  const sensibil='También reconozco una sensibilidad '+({exploradora:'exploradora',tejedora:'tejedora',arquitecta:'arquitectónica',observadora:'observadora'}[pdfCalculate(draft.choices).secondary])+'.';
  yy=multi(sensibil,L,yy,U,9.3,14,'muted','F4');
  // Playlist placed in the lower part of the cover, without losing the profile section.
  const playlistTop=174;
  const coverPlaylist=yy>=playlistTop+1;
  if(coverPlaylist){
    line(L,playlistTop,W-R,playlistTop);txt('MI BANDA SONORA',L,155,9,'moss','F2');
    for(let i=0;i<profile.playlist.length;i++){
      const x=L+i*174;rectangle(x,76,164,63,i%2?'sage':'white');txt(('0'+(i+1)).slice(-2),x+12,119,8,'clay','F2');
      const song=profile.playlist[i];const title=wrap(song[0],9.3,146,'F2');
      txt(title[0]||'',x+12,103,9.3,'forest','F2');txt(excerpt(song[1],25),x+12,87,8,'muted');
    }
  }
  bottom();
  if(!coverPlaylist){
    // Optional playlist page protects long names and roles from overlapping the cover.
    header();motif(1,W-117,H-175,1);
    txt('MI BANDA SONORA',L,H-124,10,'moss','F2');
    txt('Tres canciones para seguir creciendo',L,H-167,23,'forest','F3');
    profile.playlist.forEach((song,i)=>{const cy=H-240-i*100;rectangle(L,cy-58,U,74,i%2?'sage':'white');
      txt(('0'+(i+1)).slice(-2),L+14,cy-6,11,'clay','F2');
      txt(song[0],L+55,cy-4,13,'forest','F2');txt(song[1],L+55,cy-26,10,'muted');});
    bottom();
  }
  // Each station occupies at least a full page. Longer responses get true continuation pages.
  const stationPage=(k,continuation=false)=>{
    header(continuation?'ESTACIÓN '+k+'  ·  CONTINUACIÓN':'BITÁCORA DOCENTE  ·  2026');
    rectangle(0,136,9,H-325,stationAccents[k-1]);
    if(!continuation){
      motif(k,W-123,H-145,1);
      circle(L+19,H-105,18,'sage');txt('0'+k,L+8,H-110,10,'forest','F2');
      txt('ESTACIÓN '+('0'+k).slice(-2),L+45,H-102,9,'clay','F2');
      txt(stationNames[k-1],L+45,H-137,25,'forest','F3');
      txt(stationSubs[k-1],L+46,H-162,10,'muted','F4');
      line(L,H-184,W-R,H-184);
      return H-219;
    }
    txt(stationNames[k-1]+'  /  continuación',L,H-111,18,'forest','F3');line(L,H-128,W-R,H-128);
    return H-165;
  };
  // Text cards split at safe line boundaries; header/question/choice stay together.
  let activeK=1,py=0;
  const stationNewPage=(k,cont)=>{bottom();activeK=k;py=stationPage(k,cont);};
  const ensure=(min,k)=>{if(py-min<87)stationNewPage(k,true);};
  const responseBlock=(k,qIndex)=>{
    const q=PDF_QUESTIONS[qIndex],n=qIndex+1;
    const title=wrap(q.title,13.2,U-43,'F2');
    const opt=wrap(choices[qIndex],10.4,U-35);
    const questionPrompt=wrap(q.reflection,10.5,U,'F2');
    const overhead=title.length*18+19+(27+opt.length*15)+16+questionPrompt.length*16+12;
    ensure(overhead+62,k);
    txt(('0'+n).slice(-2),L,py,14,'clay','F2');
    let cursor=py;for(const t of title){txt(t,L+38,cursor,13.2,'forest','F2');cursor-=18;}
    py=cursor-16;
    const badgeH=27+opt.length*15;
    rectangle(L,py-badgeH+13,U,badgeH,'sage');rectangle(L,py-badgeH+13,4,badgeH,'moss');
    txt('MI ELECCIÓN',L+16,py,8,'forest','F2');
    opt.forEach((t,j)=>txt(t,L+16,py-17-j*15,10.4,'ink'));
    py-=badgeH+16;
    for(const t of questionPrompt){txt(t,L,py,10.5,'moss','F2');py-=16;}py-=10;
    const ls=wrap(answers[qIndex],11,U-42,'F3');
    let cursorIndex=0;
    while(cursorIndex<ls.length){
      if(py<130)stationNewPage(k,true);
      const canFit=Math.floor((py-105-25)/17);
      if(canFit<1){stationNewPage(k,true);continue;}
      const slice=ls.slice(cursorIndex,cursorIndex+canFit);
      const bh=slice.length*17+25;
      rectangle(L,py-bh+9,U,bh,'white');rectangle(L,py-bh+9,4,bh,'gold');
      slice.forEach((t,j)=>{if(t)txt(t,L+18,py-16-j*17,11,'ink','F3');});
      py-=bh+16;cursorIndex+=slice.length;
    }
    py-=15;
  };
  for(let k=1;k<=4;k++){
    stationNewPage(k,false);
    for(let j=(k-1)*2;j<k*2;j++){
      responseBlock(k,j);
      if(j%2===0 && py>100)line(L,py+5,W-R,py+5,'line');
    }
    // Cita fiel y autosuficiente, tomada de cualquiera de las dos reflexiones.
    // Omitirla si no hay fragmento apropiado o si la página no tiene aire.
    const phrase=editorialQuote(answers[k*2-2])||editorialQuote(answers[k*2-1]);
    if(phrase && py>185){
      rectangle(L,94,U,75,'sage');rectangle(L,94,5,75,stationAccents[k-1]);
      txt('UNA HUELLA DE ESTA ESTACIÓN',L+18,145,8,'moss','F2');
      const quoteLines=wrap('«'+phrase+'»',13.3,U-40,'F4');
      let qy=122;for(const q of quoteLines.slice(0,2)){txt(q,L+18,qy,13.3,'forest','F4');qy-=18;}
    }
  }
  bottom();
  // Autonomous final page: a composed ending, not leftover space below Question 8.
  rectangle(0,0,W,H,'paper');rectangle(0,H-12,W,12,'forest');
  circle(W-75,H-111,89,'sage');circle(W-150,H-115,21,'gold');circle(W-50,H-231,22,'clay');
  bezier(W-97,H-241,W-115,H-178,W-74,H-176,W-91,H-135,'moss',2.1);
  txt('CHECK-OUT DOCENTE  /  2026',L,H-58,9.5,'moss','F2');
  txt('Una huella',L,H-152,35,'forest','F3');
  txt('para seguir creciendo',L,H-197,29,'forest','F3');
  rectangle(L,H-220,91,3,'gold');
  multi('Cerrar un ciclo no es dejarlo atrás: es reconocer qué permanece y qué deseamos seguir cultivando.',L,H-254,380,12,19,'ink');
  rectangle(L,216,U,282,'white');
  txt('DE ESTA BITÁCORA ME LLEVO',L+20,464,9,'moss','F2');
  txt(profile.name,L+20,424,24,'forest','F3');
  multi(profile.short,L+20,399,U-40,10.3,15,'muted');
  line(L+20,379,W-R-20,379);
  txt('UNA INTENCIÓN PARA 2027',L+20,352,9,'clay','F2');
  const intent=wrap(choices[6],14.7,U-40,'F4').slice(0,2);
  intent.forEach((t,i)=>txt(t,L+20,326-i*18,14.7,'forest','F4'));
  // El cierre elige una idea completa del recorrido. Si ninguna es adecuada,
  // ofrece una invitación editorial sin fingir que es una cita de la docente.
  const closing=editorialQuote(answers[2],U-40,13.5)
    ||[0,1,3,4,5,6,7].map(i=>editorialQuote(answers[i],U-40,13.5)).find(Boolean)||'';
  txt(closing?'UNA FRASE QUE DEJA HUELLA':'PARA SEGUIR CULTIVANDO',L+20,279,9,'moss','F2');
  const closingLines=wrap(closing?'«'+closing+'»':'Volver sobre lo vivido también nos permite imaginar lo que viene.',13.5,U-40,'F4');
  closingLines.forEach((t,i)=>txt(t,L+20,255-i*16,13.5,'forest','F4'));
  for(let k=1;k<=4;k++)motif(k,91+(k-1)*136,153,.48);
  line(L,82,W-R,82);txt('Estas reflexiones son personales; no se publican en el jardín colectivo.',L,63,8.8,'muted','F4');
  bottom();
  // Foliation and fully self-contained PDF (base-14 PDF fonts; no external JS libraries).
  pages.forEach((page,i)=>{
    page.push(rgb('line')+' RG .7 w '+L+' 46 m '+(W-R)+' 46 l S');
    page.push(rgb('muted')+' rg BT /F1 7.7 Tf 1 0 0 1 '+L+' 28 Tm '+esc('LO QUE HICIMOS CRECER  /  BITÁCORA PERSONAL')+' Tj ET');
    page.push(rgb('forest')+' rg BT /F2 9 Tf 1 0 0 1 '+(W-R-36)+' 28 Tm '+esc(String(i+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0'))+' Tj ET');
  });
  const objs=[];const obj=s=>{objs.push(s);return objs.length;};
  const catalog=obj(''),root=obj('');
  const f1=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const f3=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>');
  const f4=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>');
  const kids=[];
  for(const p of pages){const stream=p.join('\n')+'\n';const sid=obj('<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');
    const id=obj('<< /Type /Page /Parent '+root+' 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R /F3 '+f3+' 0 R /F4 '+f4+' 0 R >> >> /Contents '+sid+' 0 R >>');kids.push(id+' 0 R');}
  objs[catalog-1]='<< /Type /Catalog /Pages '+root+' 0 R >>';
  objs[root-1]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>';
  const chunks=['%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'];let size=chunks[0].length;const offset=[0];
  for(let i=0;i<objs.length;i++){offset.push(size);const part=(i+1)+' 0 obj\n'+objs[i]+'\nendobj\n';chunks.push(part);size+=part.length;}
  let xref='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  for(const n of offset.slice(1))xref+=String(n).padStart(10,'0')+' 00000 n \n';
  xref+='trailer\n<< /Size '+(objs.length+1)+' /Root '+catalog+' 0 R >>\nstartxref\n'+size+'\n%%EOF';
  chunks.push(xref);
  return new Blob([Uint8Array.from(chunks.join(''),c=>c.charCodeAt(0)&255)],{type:'application/pdf'});
}

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => String(value || '').replace(/^\uFEFF/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  const choicesOf = d => Array.from({length:8},(_,i)=>Array.isArray(d?.choices)?d.choices[i]||null:null);
  const count = d => choicesOf(d).filter(v => PROFILE_KEYS.includes(v)).length;
  const statusOf = d => count(d) === 8 ? 'completo' : count(d) > 0 ? 'en-curso' : 'sin-elecciones';
  const statusLabel = s => ({completo:'Completó','en-curso':'En curso','sin-elecciones':'Sin elecciones','sin-registro':'Sin registro',revisar:'Revisar coincidencia'})[s] || s;
  let auth, db, records = [], roster = [];
  function showMessage(message, error=false) {
    $('recordsMessage').textContent=message;
    $('recordsMessage').classList.toggle('error',error);
  }
  function setLoggedOut(message) {
    authPanel.hidden=false; dashboard.hidden=true;
    authMessage.textContent=message;
  }
  function dateLabel(value) {
    if(!value)return '—';
    const date=new Date(value);
    return Number.isNaN(date.getTime())?String(value):date.toLocaleString('es-AR');
  }

  function downloadRecordPDF(record, button, statusNode) {
    if (!record || !record.draft || count(record.draft) !== 8) return;
    button.disabled = true;
    try {
      const source = record.draft;
      const draft = {
        ...source,
        name: source.name || record.name || 'Mi bitácora personal',
        room: source.room || record.room || '',
        choices: choicesOf(source),
        reflections: Array.isArray(source.reflections) ? source.reflections : Array(8).fill('')
      };
      const blob = makeAdminPDFBlob(draft);
      const normalizedName = String(draft.name || 'docente').normalize('NFD').split('').filter(ch => {
        const code = ch.charCodeAt(0);
        return code < 768 || code > 879;
      }).join('');
      const slug = normalizedName.replace(/[^a-zA-Z0-9-]+/g,'-').toLowerCase().slice(0,40) || 'docente';
      const suffix = String(record.id || '').replace(/[^a-zA-Z0-9]/g,'').slice(0,6) || 'registro';
      const filename = 'bitacora-checkout-2026-' + slug + '-' + suffix + '.pdf';
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url; anchor.download = filename; anchor.style.display = 'none';
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      if (statusNode) {
        statusNode.replaceChildren(document.createTextNode('PDF generado. Si no se descargó automáticamente, '));
        const link = document.createElement('a');
        link.href = url; link.target = '_blank'; link.rel = 'noopener';
        link.textContent = 'abrilo desde este enlace ↗';
        statusNode.appendChild(link);
      }
      setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000);
    } catch (error) {
      if (statusNode) statusNode.textContent = 'No se pudo generar el PDF: ' + (error.message || 'Error desconocido');
    } finally {
      button.disabled = false;
    }
  }

  function csvCell(value) {
    const s=String(value ?? '');
    return '"' + s.replace(/"/g,'""') + '"';
  }
  function downloadCSV() {
    const rows=[['Nombre','Correo','Sala o rol','Estado','Elecciones respondidas','Preguntas pendientes','Última actualización','UID']];
    buildRows().forEach(r=>{
      const missing=choicesOf(r.draft).map((v,i)=>PROFILE_KEYS.includes(v)?null:i+1).filter(Boolean).join('; ');
      rows.push([r.name,r.email,r.room,statusLabel(r.status),count(r.draft)+'/8',missing,r.updatedAt,r.id.startsWith('roster-')?'':r.id]);
    });
    const csv='\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url; a.download='seguimiento-checkout-docente-2026.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function parseCSV(source) {
    const input=String(source||'').replace(/^\uFEFF/,'');
    const rows=[]; let row=[], cell='', quoted=false;
    for(let i=0;i<input.length;i++){
      const ch=input[i];
      if(quoted){
        if(ch==='"'&&input[i+1]==='"'){cell+='"';i++;}
        else if(ch==='"')quoted=false;
        else cell+=ch;
      } else if(ch==='"') quoted=true;
      else if(ch===','||ch===';'){row.push(cell);cell='';}
      else if(ch==='\n'){row.push(cell);rows.push(row);row=[];cell='';}
      else if(ch!=='\r')cell+=ch;
    }
    if(cell.length||row.length){row.push(cell);rows.push(row);}
    if(!rows.length)return [];
    const headers=rows.shift().map(norm);
    const idx=(...keys)=>headers.findIndex(h=>keys.includes(h));
    const ni=idx('nombre','name'), ei=idx('email','correo','e-mail'), ri=idx('sala','rol','sala / rol');
    if(ni<0)throw new Error('El CSV debe incluir una columna «nombre».');
    return rows.filter(r=>r.some(v=>String(v||'').trim())).map(r=>({
      name:String(r[ni]||'').trim(),
      email:ei>=0?String(r[ei]||'').trim():'',
      room:ri>=0?String(r[ri]||'').trim():''
    })).filter(p=>p.name);
  }
  function buildRows() {
    const used=new Set(), output=[];
    roster.forEach(person=>{
      let matches=[];
      if(person.email) {
        matches=records.map((r,i)=>({r,i})).filter(x=>!used.has(x.i)&&x.r.email&&norm(x.r.email)===norm(person.email));
      }
      if(matches.length===1) {
        const {r,i}=matches[0]; used.add(i);
        output.push({...r,name:r.name||person.name,email:r.email||person.email,room:r.room||person.room});
        return;
      }
      if(matches.length>1) {
        output.push({id:'review-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'revisar',reviewNote:'Hay más de un registro con ese correo.'});
        return;
      }
      matches=records.map((r,i)=>({r,i})).filter(x=>{
        if(used.has(x.i)||norm(x.r.name)!==norm(person.name))return false;
        if(person.email&&x.r.email)return false;
        return !person.room||!x.r.room||norm(x.r.room)===norm(person.room);
      });
      if(matches.length===1) {
        const {r,i}=matches[0]; used.add(i);
        output.push({...r,name:r.name||person.name,email:r.email||person.email,room:r.room||person.room});
      } else if(matches.length>1) {
        output.push({id:'review-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'revisar',reviewNote:'Hay varios borradores compatibles por nombre y sala. Revisá los registros sin asignar.'});
      } else {
        output.push({id:'roster-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'sin-registro'});
      }
    });
    records.forEach((r,i)=>{if(!used.has(i))output.push(r);});
    return output;
  }
  function filteredRows() {
    const query=norm($('searchInput').value), filter=$('statusFilter').value;
    return buildRows().filter(r=>{
      const matchesFilter=filter==='todos'||r.status===filter;
      const matchesText=!query||[r.name,r.email,r.room].some(v=>norm(v).includes(query));
      return matchesFilter&&matchesText;
    });
  }
  function render() {
    const rows=buildRows();
    const complete=records.filter(r=>r.status==='completo').length;
    const progress=records.filter(r=>r.status==='en-curso').length;
    const empty=records.filter(r=>r.status==='sin-elecciones').length;
    const missing=rows.filter(r=>r.status==='sin-registro').length;
    $('statTotal').textContent=records.length;
    $('statComplete').textContent=complete;
    $('statProgress').textContent=progress;
    $('statEmpty').textContent=empty;
    $('statMissing').textContent=roster.length?missing:'—';
    $('statMissingNote').textContent=roster.length?'De la nómina cargada':'Cargá la nómina para identificarlo';
    $('exportButton').disabled=!records.length&&!roster.length;
    $('lastRefresh').textContent='Última consulta: '+new Date().toLocaleString('es-AR');
    recordsBody.innerHTML='';
    const visible=filteredRows();
    if(!visible.length){
      recordsBody.innerHTML='<tr><td colspan="7" class="empty">No hay registros para este filtro.</td></tr>';
      return;
    }
    visible.forEach(r=>{
      const d=r.draft||{}, n=count(d), state=r.status, tr=document.createElement('tr');
      const missing=choicesOf(d).map((v,j)=>PROFILE_KEYS.includes(v)?null:j+1).filter(Boolean);
      tr.innerHTML='<td><strong>'+esc(r.name||'Sin nombre')+'</strong></td>'+
        '<td>'+esc(r.email||'—')+'</td><td>'+esc(r.room||'—')+'</td>'+
        '<td><span class="status '+esc(state)+'">'+esc(statusLabel(state))+'</span></td>'+
        '<td>'+n+'/8</td><td>'+esc(dateLabel(r.updatedAt))+'</td>'+
        '<td><button class="detail-button" type="button" aria-expanded="false">Ver detalle</button></td>';
      const detail=document.createElement('tr'); detail.className='detail-row'; detail.hidden=true;
      const cell=document.createElement('td'); cell.colSpan=7;
      if(!d.choices) {
        cell.innerHTML='<p>'+esc(r.reviewNote||'Esta persona no tiene un borrador guardado en Firebase.')+'</p>';
      } else {
        const answers=QUESTIONS.map((q,j)=>{
          const key=choicesOf(d)[j];
          const answer=PROFILE_KEYS.includes(key)?q.options[key]||('Opción guardada: '+key):'Sin responder';
          const reflection=String(d.reflections?.[j]||'').trim();
          return '<article class="answer"><p class="answer-number">Pregunta '+(j+1)+' · '+esc(q.title)+'</p>'+
            '<p><strong>Elección:</strong> '+esc(answer)+'</p>'+
            '<p class="muted"><strong>Disparador de reflexión:</strong> '+esc(q.reflection)+'</p>'+
            '<p><strong>Reflexión:</strong> '+(reflection?esc(reflection):'<span class="muted">Sin respuesta escrita (opcional)</span>')+'</p></article>';
        }).join('');
        const pdfAction = state === 'completo'
          ? '<button class="button secondary pdf-download" type="button">Descargar bitácora PDF ↓</button>'
          : '<span class="pdf-unavailable">PDF disponible al completar las 8 elecciones.</span>';
        cell.innerHTML='<div class="detail-head"><strong>Detalle de la bitácora</strong><div class="detail-actions"><span>'+n+'/8 elecciones</span>'+pdfAction+'</div></div>'+
          '<p class="pdf-status" role="status"></p>'+
          '<p class="missing">'+(missing.length?'Preguntas sin responder: '+missing.join(', '):'Las ocho elecciones están respondidas.')+'</p>'+
          '<div class="answers">'+answers+'</div>';
      }
      const pdfButton = cell.querySelector('.pdf-download');
      if (pdfButton) pdfButton.addEventListener('click', () => downloadRecordPDF(r, pdfButton, cell.querySelector('.pdf-status')));
      detail.appendChild(cell);
      tr.querySelector('button').addEventListener('click',e=>{
        detail.hidden=!detail.hidden;
        e.currentTarget.textContent=detail.hidden?'Ver detalle':'Ocultar detalle';
        e.currentTarget.setAttribute('aria-expanded',String(!detail.hidden));
      });
      recordsBody.append(tr,detail);
    });
    if(roster.length) {
      $('rosterMessage').textContent=missing+' persona(s) de la nómina no tienen un borrador asociado. Los casos ambiguos quedan marcados para revisión.';
    }
  }
  async function loadRecords() {
    if(!auth.currentUser||auth.currentUser.email!==ADMIN_EMAIL)return;
    showMessage('Consultando borradores privados en Firebase…');
    $('refreshButton').disabled=true;
    try {
      const snap=await db.collection('borradores_docentes_2026').get();
      records=snap.docs.map(doc=>{
        const data=doc.data()||{}, d=data.draft||{};
        return {
          id:doc.id,draft:d,
          name:d.name||data.name||'',
          email:data.email||d.email||'',
          room:d.room||data.room||'',
          updatedAt:data.updatedAt||d.updatedAt||'',
          status:statusOf(d)
        };
      });
      showMessage(records.length+' registro(s) consultados.'); render();
    } catch(e) {
      showMessage('No se pudieron leer los borradores ('+(e.code||e.message)+'). Verificá las reglas de Firestore para la cuenta administradora.',true);
    } finally { $('refreshButton').disabled=false; }
  }
  function init() {
    const cfg=window.CHECKOUT_FIREBASE_CONFIG||{};
    if(!window.firebase||!cfg.projectId){setLoggedOut('No se pudo iniciar Firebase.');return;}
    const app=firebase.apps.length?firebase.app():firebase.initializeApp(cfg);
    auth=app.auth(); db=app.firestore();
    $('loginButton').addEventListener('click',async()=>{
      authMessage.textContent='Abriendo Google…';
      try{await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());}
      catch(e){authMessage.textContent='No se pudo iniciar sesión ('+(e.code||e.message)+').';}
    });
    $('refreshButton').addEventListener('click',loadRecords);
    $('exportButton').addEventListener('click',downloadCSV);
    $('logoutButton').addEventListener('click',()=>auth.signOut());
    $('searchInput').addEventListener('input',render);
    $('statusFilter').addEventListener('change',render);
    $('rosterFile').addEventListener('change',async e=>{
      const file=e.target.files?.[0]; if(!file)return;
      try {
        roster=parseCSV(await file.text());
        $('rosterMessage').textContent='Nómina cargada: '+roster.length+' persona(s).';
        render();
      } catch(err) {$('rosterMessage').textContent=err.message;}
    });
    auth.onAuthStateChanged(async user=>{
      if(!user){setLoggedOut('Sesión cerrada. Ingresá para continuar.');return;}
      if(user.email!==ADMIN_EMAIL||!user.emailVerified){
        await auth.signOut();
        setLoggedOut('Esta cuenta no está autorizada o no tiene el correo verificado. Ingresá con '+ADMIN_EMAIL+'.');
        return;
      }
      authPanel.hidden=true; dashboard.hidden=false;
      $('adminEmail').textContent=user.email;
      await loadRecords();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();