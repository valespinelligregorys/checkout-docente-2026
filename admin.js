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
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => String(value || '').replace(/^\uFEFF/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  const choicesOf = d => Array.from({length:8},(_,i)=>Array.isArray(d?.choices)?d.choices[i]||null:null);
  const count = d => choicesOf(d).filter(v => PROFILE_KEYS.includes(v)).length;
  const statusOf = d => count(d) === 8 ? 'completo' : count(d) > 0 ? 'en-curso' : 'sin-elecciones';
  const statusLabel = s => ({completo:'Completó','en-curso':'En curso','sin-elecciones':'Sin elecciones','sin-borrador':'Cuenta sin borrador','sin-registro':'Sin registro',revisar:'Revisar coincidencia'})[s] || s;
  let auth, db, records = [], roster = [], authUsers = new Map();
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
  function csvCell(value) {
    const s=String(value ?? '');
    return '"' + s.replace(/"/g,'""') + '"';
  }
  function downloadCSV() {
    const rows=[['Nombre','Correo','Sala o rol','Estado','Elecciones respondidas','Preguntas pendientes','Última actualización','UID']];
    buildRows().forEach(r=>{
      const missing=choicesOf(r.draft).map((v,i)=>PROFILE_KEYS.includes(v)?null:i+1).filter(Boolean).join('; ');
      rows.push([r.name,r.email,r.room,statusLabel(r.status),count(r.draft)+'/8',missing,r.updatedAt,r.uid|| (r.id.startsWith('roster-')||r.id.startsWith('review-')?'':r.id.replace(/^auth-/,''))]);
    });
    const csv='\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url; a.download='seguimiento-checkout-docente-2026.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function parseDelimitedRows(source) {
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
    return rows;
  }
  function parseCSV(source) {
    const rows=parseDelimitedRows(source);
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
  function parseAuthExport(source, filename) {
    const input=String(source||'').replace(/^\uFEFF/,'').trim();
    if(!input)throw new Error('El archivo está vacío.');
    if(String(filename||'').toLowerCase().endsWith('.json')||input.startsWith('{')){
      const data=JSON.parse(input);
      const users=Array.isArray(data.users)?data.users:(Array.isArray(data)?data:[]);
      return users.map(u=>{
        const providers=Array.isArray(u.providerUserInfo)?u.providerUserInfo:[];
        const google=providers.find(p=>p.providerId==='google.com')||{};
        return {
          uid:String(u.localId||u.uid||'').trim(),
          email:String(u.email||google.email||'').trim(),
          name:String(u.displayName||google.displayName||'').trim()
        };
      }).filter(u=>u.uid);
    }
    const rows=parseDelimitedRows(input).filter(r=>r.some(v=>String(v||'').trim()));
    if(!rows.length)throw new Error('No se encontraron usuarios en el CSV.');
    const first=rows[0].map(norm);
    const hasHeader=first.some(v=>['uid','localid','local id','user id','id'].includes(v));
    let uidIndex=0,emailIndex=1,nameIndex=5, start=0;
    if(hasHeader){
      uidIndex=first.findIndex(v=>['uid','localid','local id','user id','id'].includes(v));
      emailIndex=first.findIndex(v=>['email','correo','e-mail'].includes(v));
      nameIndex=first.findIndex(v=>['name','nombre','displayname','display name'].includes(v));
      start=1;
    }
    if(uidIndex<0||emailIndex<0)throw new Error('No pude identificar las columnas UID y correo del archivo.');
    return rows.slice(start).map(r=>({
      uid:String(r[uidIndex]||'').trim(),
      email:String(r[emailIndex]||r[8]||'').trim(),
      name:String((nameIndex>=0?r[nameIndex]:'')||r[9]||'').trim()
    })).filter(u=>u.uid);
  }
  function buildRows() {
    const linkedRecords=records.map(r=>{
      const account=authUsers.get(r.id);
      return {...r,name:r.name||account?.name||'',email:account?.email||r.email||''};
    });
    const used=new Set(), usedAuth=new Set(), output=[];
    roster.forEach(person=>{
      let matches=[];
      if(person.email) {
        matches=linkedRecords.map((r,i)=>({r,i})).filter(x=>!used.has(x.i)&&x.r.email&&norm(x.r.email)===norm(person.email));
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
      matches=linkedRecords.map((r,i)=>({r,i})).filter(x=>{
        if(used.has(x.i)||norm(x.r.name)!==norm(person.name))return false;
        if(person.email&&x.r.email)return false;
        return !person.room||!x.r.room||norm(x.r.room)===norm(person.room);
      });
      if(matches.length===1) {
        const {r,i}=matches[0]; used.add(i);
        output.push({...r,name:r.name||person.name,email:r.email||person.email,room:r.room||person.room});
        return;
      }
      if(matches.length>1) {
        output.push({id:'review-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'revisar',reviewNote:'Hay varios borradores compatibles por nombre y sala. Revisá los registros sin asignar.'});
        return;
      }
      if(person.email) {
        const authMatches=Array.from(authUsers.entries()).filter(([uid,account])=>
          !linkedRecords.some(r=>r.id===uid)&&!usedAuth.has(uid)&&norm(account.email)===norm(person.email)
        );
        if(authMatches.length===1) {
          const [uid,account]=authMatches[0]; usedAuth.add(uid);
          output.push({id:'auth-'+uid,uid,name:person.name||account.name,email:account.email||person.email,room:person.room||'',draft:null,updatedAt:'',status:'sin-borrador',reviewNote:'La cuenta existe en Firebase Authentication, pero no hay un borrador guardado en Firestore.'});
          return;
        }
        if(authMatches.length>1) {
          output.push({id:'review-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'revisar',reviewNote:'Hay varias cuentas de Authentication con ese correo. Revisá la exportación.'});
          return;
        }
      }
      output.push({id:'roster-'+output.length,name:person.name,email:person.email,room:person.room,draft:null,updatedAt:'',status:'sin-registro'});
    });
    linkedRecords.forEach((r,i)=>{if(!used.has(i))output.push(r);});
    authUsers.forEach((account,uid)=>{
      if(linkedRecords.some(r=>r.id===uid)||usedAuth.has(uid))return;
      output.push({id:'auth-'+uid,uid,name:account.name||'Cuenta de Authentication',email:account.email||'',room:'',draft:null,updatedAt:'',status:'sin-borrador',reviewNote:'La cuenta existe en Firebase Authentication, pero no hay un borrador guardado en Firestore.'});
    });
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
    $('exportButton').disabled=!records.length&&!roster.length&&!authUsers.size;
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
        cell.innerHTML='<div class="detail-head"><strong>Detalle de la bitácora</strong><span>'+n+'/8 elecciones</span></div>'+
          '<p class="missing">'+(missing.length?'Preguntas sin responder: '+missing.join(', '):'Las ocho elecciones están respondidas.')+'</p>'+
          '<div class="answers">'+answers+'</div>';
      }
      detail.appendChild(cell);
      tr.querySelector('button').addEventListener('click',e=>{
        detail.hidden=!detail.hidden;
        e.currentTarget.textContent=detail.hidden?'Ver detalle':'Ocultar detalle';
        e.currentTarget.setAttribute('aria-expanded',String(!detail.hidden));
      });
      recordsBody.append(tr,detail);
    });
    if(roster.length) {
      const withoutDraft=rows.filter(r=>r.status==='sin-borrador').length;
      $('rosterMessage').textContent=missing+' persona(s) de la nómina no tienen cuenta o borrador verificable; '+withoutDraft+' tienen cuenta de Authentication, pero no borrador guardado. Los casos ambiguos quedan marcados para revisión.';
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
        const account=authUsers.get(doc.id);
        return {
          id:doc.id,draft:d,
          name:d.name||data.name||account?.name||'',
          email:account?.email||data.email||d.email||'',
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
    $('authFile').addEventListener('change',async e=>{
      const file=e.target.files?.[0]; if(!file)return;
      try {
        const imported=parseAuthExport(await file.text(),file.name);
        const next=new Map();
        imported.forEach(user=>{if(user.uid)next.set(user.uid,{email:user.email,name:user.name});});
        authUsers=next;
        const linked=records.filter(r=>authUsers.has(r.id)).length;
        const without=Array.from(authUsers.keys()).filter(uid=>!records.some(r=>r.id===uid)).length;
        $('authImportMessage').textContent='Exportación leída: '+authUsers.size+' cuenta(s). Coincidencias con borradores: '+linked+'. Cuentas sin borrador guardado: '+without+'. El archivo no se envió ni se guardó.';
        $('clearAuthButton').disabled=false;
        render();
      } catch(err) {
        $('authImportMessage').textContent='No se pudo leer la exportación: '+err.message;
      }
    });
    $('clearAuthButton').addEventListener('click',()=>{
      authUsers=new Map();
      $('authFile').value='';
      $('authImportMessage').textContent='Cruce quitado. La exportación ya no está en memoria en esta página.';
      $('clearAuthButton').disabled=true;
      render();
    });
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