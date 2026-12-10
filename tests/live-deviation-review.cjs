const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const dom=new JSDOM('<main id="view"></main>',{url:'https://test.example',runScripts:'outside-only'}),w=dom.window;
 const deviations=[0,1].map(i=>({original:'Trecho '+i,correction:'Sugestão '+i,rule:'Regra '+i,evidence:'Contexto Trecho '+i,location:'Linha 1',category:'gramática'}));
 const result={quality_version:'enem-evidence-2026-09-20',evidence_audit:{version:'enem-review-2026-10-06',removed:[]},syntax_assessment:'Períodos articulados.',essay_status:'regular',proposal_complete:true,reading_quality:'good',c1_deviations:deviations,competencies:Object.fromEntries(['C1','C2','C3','C4','C5'].map(c=>[c,{score:160,diagnostic:'Diagnóstico'}])),transcription:'Contexto Trecho 0. Contexto Trecho 1.',next_step:'Revisar',total_score:800};
 result.preliminary=true;
 result.c1_counting_version='c1-counting-2026-11-13';
 result.c1_classification={
  syntax_level:'excellent',syntax_excerpt:'Contexto Trecho 0.',syntax_reason:'Estrutura validada no cenário sintético.',
  deviation_frequency:'few',deviation_indices:[0,1],deviation_reason:'Dois apontamentos localizados no cenário sintético.',
 };
 deviations.forEach(d=>{d.counting={type:'grammar',basis:'unique',key:'',reason:'Ocorrência distinta.'};});
 let job={id:'job',status:'completed',purpose:'correction',result},fail=false,calls=[],hold=null;
 w.$=id=>w.document.getElementById(id);w.esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.header=()=>'';w.fmtDate=s=>s;w.navigationCurrent=()=>true;w.S={profile:{role:'teacher'}};
 w.edge=async(_,b)=>{calls.push(b);switch(b.action){case'live_status':return{enabled:true};case'organizations':return{organizations:[]};case'live_history':return{essays:[{id:'essay',created_at:'2026-10-02'}]};case'live_get':return{essay:{id:'essay'},jobs:[job]};case'live_review':if(hold)await hold;if(fail)throw Error('Falha de conexão');job={...job,review:{...result,next_step:b.overall_feedback,c1_deviations:b.deviation_reviews.filter(d=>d.decision==='confirmed').map(d=>({...deviations[d.index],correction:d.correction,rule:d.rule})),review_audit:{policy_version:'enem-review-2026-10-06',decisions:b.deviation_reviews,note:b.review_note,c1_reassessment:b.c1_reassessment,requirement_resolutions:b.requirement_resolutions}}};return{job};default:throw Error(b.action);}};
 const click=async id=>{const b=w.$(id);return b.onclick({target:b});},input=(selector,value)=>{const e=w.document.querySelector(selector);if(e.type==='checkbox')e.checked=value;else e.value=value;e.dispatchEvent(new w.Event('input',{bubbles:true}));},save=async()=>{w.$('tlReview').checked=true;w.$('tlReview').onchange();await click('tlSave');};
 w.eval(fs.readFileSync('enem-review.e12.js','utf8'));Object.assign(result,w.EnemReview.validateEvidence(result));w.eval(fs.readFileSync('teacher-live.e12.js','utf8'));await w.renderTeacherLive({route:'teacher-live-history'});await w.document.querySelector('[data-essay]').onclick({target:w.document.querySelector('[data-essay]')});
 // Historical edits and explicit discards survive reopening; other deviations are retained by default.
 const legacy={result:{c1_deviations:deviations},review:{review_audit:{decisions:[{index:0,decision:'discarded',correction:'Correção docente',rule:'Regra docente',reason:'Leitura conferida'},{index:1,decision:'confirmed',correction:'Outra edição',rule:'Outra regra'}]}}};
 const beforeLegacy=JSON.stringify(legacy),legacyReviews=w.liveDeviationReviews(legacy);
 assert.equal(legacyReviews[0].decision,'discarded');assert.equal(legacyReviews[0].correction,'Correção docente');assert.equal(legacyReviews[0].rule,'Regra docente');assert.equal(legacyReviews[0].reason,'Leitura conferida');assert.equal(legacyReviews[1].decision,'confirmed');assert.equal(legacyReviews[1].correction,'Outra edição');assert.equal(JSON.stringify(legacy),beforeLegacy);
 // A última correção agora abre diretamente.
 assert.equal(w.document.querySelectorAll('[data-live-deviation]').length,2);
 assert.equal(w.$('tlC1').value,'200');
 assert.match(w.document.querySelector('.tl-total-score').textContent,/840/);
 assert.match(w.document.querySelector('[data-c1-counting]').textContent,/Nota preliminar de C1 pela matriz: 200 pontos/);
 assert.equal(job.result.competencies.C1.score,160);
 assert.equal(w.document.querySelector('[data-live-confirm]'),null);input('[data-enem-diagnostic]','Bom domínio com ocorrência localizada.');input('[data-enem-syntax]','Sintaxe preservada.');input('[data-enem-rationale]','Mantida faixa por sintaxe e recorrência, sem contagem.');input('[data-live-correction="0"]','<img src=x onerror=alert(1)>');input('[data-live-rule="0"]','Nova regra');input('[data-live-discard="1"]',true);input('#tlFeedback','Novo próximo passo');input('#tlReviewNote','Minha revisão');
 let release;hold=new Promise(r=>release=r);fail=true;const pendingSave=save();assert.equal(w.$('tlSave').textContent,'Salvando…');assert(w.$('tlFeedback').disabled);assert(w.$('tlSave').disabled);const count=calls.length;await click('tlSave');assert.equal(calls.length,count);release();await pendingSave;hold=null;assert(!w.$('tlFeedback').disabled);assert.match(w.$('tlStatus').textContent,/Falha/);assert.equal(w.document.querySelector('[data-live-discard="1"]').checked,true);fail=false;await save();assert.equal(job.review.c1_deviations.length,1);assert.equal(w.document.querySelector('img'),null);assert.match(w.document.body.textContent,/Novo próximo passo/);
 await click('tlEditReview');assert.equal(w.document.querySelector('[data-live-discard="1"]').checked,true);assert.equal(w.document.querySelector('[data-live-correction="0"]').value,'<img src=x onerror=alert(1)>');assert.equal(w.$('tlSave').disabled,true);
 input('#tlFeedback','Só feedback mudou');await save();assert.equal(job.review.c1_deviations.length,1);assert.equal(job.review.review_audit.decisions[1].index,1);
 await click('tlEditReview');input('[data-live-discard="1"]',false);await click('tlCancelReview');await click('tlEditReview');assert.equal(w.document.querySelector('[data-live-discard="1"]').checked,true);
 input('[data-live-discard="1"]',false);input('[data-live-rule="1"]','');const before=calls.length;await save();assert.equal(calls.length,before);assert.match(w.$('tlStatus').textContent,/Complete/);input('[data-live-rule="1"]','Regra restaurada');await save();assert.equal(job.review.c1_deviations.length,2);
 job={id:'job-new-matrix',status:'completed',purpose:'correction',result};
 await w.renderTeacherLive({route:'teacher-live-history'});
 await w.document.querySelector('[data-essay]').onclick({target:w.document.querySelector('[data-essay]')});
 await save();
 const published=calls.filter(c=>c.action==='live_review').at(-1);
 assert.equal(published.scores.C1,200);
 assert.match(published.c1_reassessment.diagnostic,/Estrutura sintática excelente/);
 assert.equal(calls.filter(c=>c.action==='live_start').length,0);dom.window.close();console.log('PASS live review: edit, discard, persist original indices, restore, cancel, network recovery, required fields, escape, rubric default and diagnostic, no generation');
})().catch(e=>{console.error(e);process.exitCode=1});
