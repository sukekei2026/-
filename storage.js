// 4.21.5.1: bounded, session-only save diagnostics (no player data).
const saveDiag42151={latest:null,lastFailure:null,failures:0};
function error42151(e){return {name:String(e?.name||'Error').slice(0,100),message:String(e?.message||e||'詳細なし').slice(0,400)};}
function beginSave42151(raw){const world=restoreStage5101?.world??s;const a={year:world?.year,day:world?.day,stage:'保存準備',chars:typeof raw==='string'||isPrepared4227(raw)?raw.length:0,attempts:[],result:'処理中',started:Date.now(),stageSince:Date.now()};saveDiag42151.latest=a;if(majorMode42312)markSave42320(a);return a;}
// Separate, small diagnostics only; never stores or changes player data.
let interruptedSave42320=null,markerLoaded42320=false;
function markerKey42320(){return 'baseball-save-pending42320:'+saveKey41126();}
function loadMarker42320(){if(markerLoaded42320)return;markerLoaded42320=true;try{const x=JSON.parse(localStorage.getItem(markerKey42320())||'null');if(x?.format===1&&x.stage)interruptedSave42320=x;}catch(_){}}
function markSave42320(a){try{loadMarker42320();localStorage.setItem(markerKey42320(),JSON.stringify({format:1,year:a.year,day:a.day,stage:a.stage,started:a.started,stageSince:a.stageSince,chars:a.chars}));}catch(_){}}
function stageSave42320(a,k){if(a.stage===k)return;a.stage=k;a.stageSince=Date.now();if(majorMode42312&&a===saveDiag42151.latest)markSave42320(a);}
function clearMarker42320(a){try{if(majorMode42312&&a===saveDiag42151.latest)localStorage.removeItem(markerKey42320());}catch(_){}}
const SAVE_TIMEOUT42320=120000;
function timeoutError42320(stage){const e=Error(stage+'：'+SAVE_TIMEOUT42320/1000+'秒以内に応答なし');e.name='SaveTimeoutError';return e;}
async function boundedSaveRead42320(p,stage,enabled=true,ms=SAVE_TIMEOUT42320){if(!enabled)return p;let timer;try{return await Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(timeoutError42320(stage)),ms);})]);}finally{clearTimeout(timer);}}
function previousPendingLines42320(){if(!majorMode42312)return [];loadMarker42320();const a=interruptedSave42320;if(!a)return ['前ページの未完了保存：記録なし（4.23.20以降）'];return ['前ページの未完了保存：'+(a.year??'—')+'年 '+(a.day??'—')+'試合日 / '+String(a.stage).slice(0,100)+' / '+(Number(a.chars)||0).toLocaleString()+'文字','前ページの終了時点で完了を記録できなかった保存（実際の成否はDB照合が必要）'];}

function saveErrorKey42319(){return 'baseball-save-error42319:'+saveKey41126();}
function rememberSaveError42319(a){
 // Best effort, bounded, no player records, no retry and never block the actual save.
 try{if(!majorMode42312)return;
 const record={format:1,time:Date.now(),year:a.year,day:a.day,phase:String(s?.offStage?'オフ段階'+s.offStage:'公式戦・PS').slice(0,80),result:a.result,stage:String(a.stage).slice(0,100),chars:Number(a.chars)||0,attempts:a.attempts.slice(-4).map(x=>({stage:String(x.stage).slice(0,100),error:error42151(x.error)}))};
 localStorage.setItem(saveErrorKey42319(),JSON.stringify(record));
 }catch(e){}
}
function finishSave42151(a,result){a.result=result;a.finished=Date.now();clearMarker42320(a);if(result==='失敗'||a.attempts.some(x=>x.error)){saveDiag42151.lastFailure=a;if(result==='失敗')saveDiag42151.failures++;rememberSaveError42319(a);}}
function failSave42151(stage,e){const a=saveDiag42151.latest?.result==='処理中'?saveDiag42151.latest:beginSave42151(null);stageSave42320(a,stage);a.attempts.push({stage,error:error42151(e)});finishSave42151(a,'失敗');}
// Storage primitives: legacy database keys and compression format preserved.
function open271(){return openNamed41126(activeDB534());}
function openNamed41126(name){return new Promise((resolve,reject)=>{let r=indexedDB.open(name,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('world'))r.result.createObjectStore('world');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('blocked'));});}
function read271(){return new Promise((resolve,reject)=>{let r=db271.transaction('world','readonly').objectStore('world').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function write271(raw){return new Promise((resolve,reject)=>{let t=db271.transaction('world','readwrite');t.objectStore('world').put(raw,'current');t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}
async function encode298(raw){
 if(typeof CompressionStream!=='function')return raw;
 try{let stream=new Response(raw).body.pipeThrough(new CompressionStream('gzip'));let blob=await new Response(stream).blob();return blob.size<raw.length?blob:raw;}catch(e){return raw;}
}
// Recovery DB only: gzip in memory, persist inline byte arrays, not Blob files.
// Format-3 manifests and archive hashes remain over the original JSON.
function packedBytes42321(x){return x?.format==='gzip-bytes42321'&&ArrayBuffer.isView(x.bytes)&&Object.prototype.toString.call(x.bytes)==='[object Uint8Array]';}
async function encodeBytes42321(raw){
 if(typeof CompressionStream!=='function'||typeof DecompressionStream!=='function')throw Error('復元用の圧縮APIが利用できません');
 const stream=new Response(raw).body.pipeThrough(new CompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 return {format:'gzip-bytes42321',bytes};
}
// Recovery v2: store only ordinary strings in IndexedDB. Each gzip member is
// independently encoded and verified; no binary structured-clone or stored Blob.
const TEXT_GZIP42322='PENNANT-GZIP-42322:';
function textPacked42322(x){return typeof x==='string'&&x.startsWith(TEXT_GZIP42322);}
function base64Bytes42322(bytes){
 if(typeof bytes.toBase64==='function')return bytes.toBase64();
 let out='';for(let i=0;i<bytes.length;i+=0x6000)out+=String.fromCharCode(...bytes.subarray(i,i+0x6000));return btoa(out);}
function bytesFromBase6442322(text){
 if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(text);
 const binary=atob(text),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes;}
async function decodeTextPart42322(text){
 const bytes=bytesFromBase6442322(text);
 const buffer=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(buffer);
}
async function encodeText42322(raw,previous){
 if(typeof CompressionStream!=='function'||typeof DecompressionStream!=='function')throw Error('圧縮APIが利用できません');
 const parts=[];
 // Align gzip members with postseason history even when the roster changes size.
 // Only current-world saves pass a second argument. Keep the existing wire format.
 const anchor=previous!==undefined&&raw.length>4000000?raw.indexOf('"cs330":{'):-1;
 const prior=anchor>=0&&textPacked42322(previous)?previous.slice(TEXT_GZIP42322.length).split('.'):null;
 for(let i=0;i<raw.length;){
  let end=Math.min(i+2000000,raw.length);
  if(i<anchor&&anchor<end)end=anchor;
  // Do not cut a Unicode surrogate pair between chunks.
  if(end<raw.length&&raw.charCodeAt(end-1)>=0xd800&&raw.charCodeAt(end-1)<=0xdbff&&raw.charCodeAt(end)>=0xdc00&&raw.charCodeAt(end)<=0xdfff)end--;
  const part=raw.slice(i,end);
  const candidate=prior&&i>=anchor&&part.length>=1999999?prior[parts.length]:null;
  if(candidate){
   // Never trust a matching position alone. A failed comparison or damaged
   // member falls back to fresh compression and the usual round-trip check.
   try{
    if(await decodeTextPart42322(candidate)===part){
     parts.push(candidate);i=end;continue;
    }
   }catch(e){}
  }
  const gzip=await encodeBytes42321(part),encoded=base64Bytes42322(gzip.bytes);
  if(await decodeTextPart42322(encoded)!==part)throw Error('圧縮文字列の事前照合不一致（分割 '+(parts.length+1)+'）');
  parts.push(encoded);i=end;
 }
 return TEXT_GZIP42322+parts.join('.');
}
async function decodeText42322(value){
 const body=value.slice(TEXT_GZIP42322.length);if(!body)return '';
 const parts=[];for(const [i,part] of body.split('.').entries()){
  try{if(!part)throw Error('空の圧縮分割');parts.push(await decodeTextPart42322(part));}
  catch(e){throw Error('圧縮文字列分割 '+(i+1)+' の展開失敗：'+(e?.message||e));}
 }
 return parts.join('');
}
async function decode298(value){
 if(textPacked42322(value))return await decodeText42322(value);
 if(typeof value==='string'||value==null)return value;
 if(packedBytes42321(value)&&typeof DecompressionStream==='function')return await new Response(new Blob([value.bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 if(value instanceof Blob&&typeof DecompressionStream==='function')return await new Response(value.stream().pipeThrough(new DecompressionStream('gzip'))).text();
 throw Error('Unsupported save format');
}

function showConflict599(){showSaveWarning5106();}
function failedWrite5106(error){
 if(error?.name==='SaveConflictError'){
  fail291('別画面で保存が更新されたため、上書きを停止しました。この画面の進行は未保存です。必要ならバックアップしてから再読み込みしてください。');
  showConflict599();
  return;
 }
 const quota=error?.name==='QuotaExceededError';
 const title=quota?'保存容量が不足しています':'端末に保存できませんでした';
 fail291(title+'。この画面を閉じずにバックアップしてください。');
 showSaveWarning5106(title,quota);
}
function showSaveWarning5106(title,quota){
 const panel=$('conflict599');
 if(!panel||panel.open||typeof panel.showModal!=='function')return;
 const result=$('result599'),button=$('export599');
 const fields=[$('conflictTitle599'),$('conflictInfo599'),$('saveHint5106')];
 for(const el of fields){
  if(el.dataset.original===undefined)el.dataset.original=el.textContent;
  else el.textContent=el.dataset.original;
 }
 if(title){
  fields[0].textContent=title;
  fields[1].textContent='現在の進行は未保存です。再読み込みやページを閉じる前にバックアップを書き出し、ファイルアプリで保存を確認してください。';
  fields[2].textContent=(quota?'サイトデータは削除せず、端末の空き容量を確認してください。':'')+'バックアップ後、「保存状態・エラー診断」の「保存のみ再試行」で試合を進めずに保存できます。';
 }
 result.textContent='';
 button.onclick=()=>{
  if(live||auto156!==null){result.textContent='観戦・自動進行を停止してから書き出してください。';return;}
  exportStorage307();
  result.textContent=$('backupResult506')?.textContent||'ファイルアプリで保存を確認してください。';
 };
 try{panel.showModal();}catch{ /* The existing inline warning remains available. */ }
}

// v307: active storage operations; game state and lifecycle wiring remain in game.js.
async function drainStorage307(){if(saveBusy291)return;saveBusy291=true;try{while(saveJob291){let job=saveJob291;saveJob291=null;try{await write271(job.raw);saveFailed291=false;if(job.stamp===stamp271)status271('端末内に自動保存済み（大容量保存）');}catch(e){if(!job.local){saveJob291=null;failedWrite5106(e);break;}}}}finally{saveBusy291=false;}}
function persistStorage307(){
 if(restoreStage5101&&s!==restoreStage5101.world)return;
 if(blocked271){fail291('保存停止：旧データの復元または新規開始を選択してください');return;}
 let raw;try{s.savedAt271=stamp271=Math.max(Date.now(),stamp271+1);raw=serialize2961(s);}catch(e){failSave42151('データ変換',e);fail291('保存失敗：データ変換エラー');return;}
 if(restoreStage5101){restoreStage5101.raw=raw;return;}
 if(db271){saveJob291={raw,stamp:stamp271,local:false};status271('端末内に保存中…');drain291();return;}
 const a=beginSave42151(raw);a.stage='localStorage書込';try{localStorage.setItem(saveKey41126(),raw);saveFailed291=false;finishSave42151(a,'成功');status271('端末内に自動保存済み');}catch(e){a.attempts.push({stage:a.stage,error:error42151(e)});finishSave42151(a,'失敗');failedWrite5106(e);}
}
async function writeStorage307(raw){let value=await encode298(raw);return new Promise((resolve,reject)=>{let tx=db271.transaction('world','readwrite'),store=tx.objectStore('world'),r=store.get('current');r.onsuccess=()=>{if(r.result!=null)store.put(r.result,'previous');store.put(value,'current');};tx.oncomplete=()=>resolve();tx.onabort=tx.onerror=()=>reject(tx.error||Error('保存失敗'));});}
async function readStorage307(){let found=false;for(let key of ['current','previous']){let value=await new Promise((resolve,reject)=>{let r=db271.transaction('world','readonly').objectStore('world').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});if(value==null)continue;found=true;try{let raw=await decode298(value);if(valid(JSON.parse(raw)))return raw;}catch(e){}}return found?'UNREADABLE_SAVE':null;}
// 5.0.6: descriptive external filename only; JSON and restore remain unchanged.
function backupNamePart506(value,fallback,max=24){
 const cleaned=String(value??'').normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001F\u007F-\u009F\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,'-').replace(/\s+/g,' ').replace(/^[.\s-]+|[.\s-]+$/g,'');
 return Array.from(cleaned).slice(0,max).join('').replace(/[.\s-]+$/g,'')||fallback;
}
function backupFilename506(w,date=new Date()){
 const pad=(n,len=2)=>String(n).padStart(len,'0');
 const localTime=pad(date.getFullYear(),4)+pad(date.getMonth()+1)+pad(date.getDate())+'-'+pad(date.getHours())+pad(date.getMinutes())+pad(date.getSeconds())+'-'+pad(date.getMilliseconds(),3);
 const mode=backupNamePart506(qualifiedSlot534(),'保存枠',40);
 const club=backupNamePart506(w?.teams?.[w.club]?.name,'球団不明',24);
 const year=Number.isSafeInteger(w?.year)&&w.year>=0?String(w.year):'年度不明';
 const day=Number.isSafeInteger(w?.day)&&w.day>=0?pad(w.day,3):'日数不明';
 return 'ペナント_'+mode+'_'+club+'_'+year+'年_'+day+'日_'+localTime+'.json';
}
function exportStorage307(){
 if(live||auto156!==null){alert('試合観戦・オート進行を停止してからバックアップしてください。');return;}
 const out=$('backupResult506');
 try{const filename=backupFilename506(s),blob=backupBlob41123(s),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  if(out){out.hidden=false;out.textContent='書き出し操作：'+filename+' ／ ファイルアプリで保存を確認してください。';}
 }catch(e){if(out){out.hidden=false;out.textContent='バックアップ作成に失敗しました。';}alert('バックアップ作成に失敗しました。');}
}
// 5.0.7: validate the JSON contents, then compare before committing a replacement.
// The file name is informational only. Old major / recovery v2 share a JSON format.
let restoreBusy507=false;
let restoreStage5101=null;
// Use the normal synchronous save hooks (roster, career, slot checks) to
// prepare the candidate. Never expose it to the UI across an await.
function writeLocalRestore5107(raw,previous){
 const key=saveKey41126();
 if(localStorage.getItem(key)!==previous)throw saveConflict598();
 const a=beginSave42151(raw);
 a.stage='localStorage書込';
 try{localStorage.setItem(key,raw);}
 catch(e){
  a.attempts.push({stage:a.stage,error:error42151(e)});
  finishSave42151(a,'失敗');
  throw e;
 }
 finishSave42151(a,'成功');
}
async function writeRestore5101(candidate,previous){
 const old=s,stamp=stamp271,blocked=blocked271,cache=draftCache2955;
 const stage={world:candidate,raw:null};
 restoreStage5101=stage;
 try{
  try{
   s=candidate;blocked271=false;draftCache2955=null;
   save();
  }finally{
   s=old;stamp271=stamp;blocked271=blocked;draftCache2955=cache;
  }
  if(!stage.raw)throw Error('復元用の保存データを作成できませんでした。');
  saveBusy291=true;
  try{
   status271('復元データを保存中…');
   if(db271)await write271(stage.raw);
   else writeLocalRestore5107(stage.raw,previous);
  }catch(e){
   if(e?.name!=='SaveConflictError')status271('復元に失敗しました。元の画面を保持しています。');
   throw e;
  }finally{saveBusy291=false;}
 }finally{restoreStage5101=null;}
}
function restoreType507(w){
 if(w?.majorLive42312||w?.majorRoster4238)return 'major';
 if(w?.districtTrial4236||w?.threeLeague4223?.mode==='district4235')return 'district';
 if(w?.threeLeague4223)return 'three';
 if(w?.testWorld4133)return 'test';
 return 'japan';
}
function restoreValid507(w){
 if(!valid(w))return false;
 const expected=majorMode42312?'major':districtTrial4236?'district':threeMode4224?'three':testSize4133?'test':'japan';
 if(restoreType507(w)!==expected)return false;
 return Number.isSafeInteger(w.year)&&Number.isInteger(w.day)&&typeof w.teams[w.club]?.name==='string'&&w.teams.every(t=>typeof t.name==='string');
}
// Read only year labels. Never sort or rewrite the imported history.
function restoreYears5109(history){
 if(!Array.isArray(history))return {label:'未記録',count:0};
 if(!history.length)return {label:'0年分',count:0};
 const years=new Set();
 let first=Infinity,last=-Infinity;
 for(const row of history){
  if(!Number.isSafeInteger(row?.year))continue;
  years.add(row.year);
  first=Math.min(first,row.year);
  last=Math.max(last,row.year);
 }
 const count=years.size;
 const range=count===1?first+'年':first+'〜'+last+'年';
 const label=count?range+'（'+count+'年分）':'年度不明';
 return {label,count,irregular:count!==history.length||last-first+1!==count};
}
function restoreSummary507(w,years=restoreYears5109(w?.history)){
 if(!w)return '確認できません';
 const team=String(w.teams?.[w.club]?.name||'球団不明').replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,' ').slice(0,80);
 const n=w.teams?.length||0,days=w.schedule?.length||0;
 const type=restoreType507(w),label=type==='major'?'メジャー版':type==='district'?'旧地区制':type==='three'?'旧3リーグ':type==='test'?'検証・復元専用':n===24?'旧2リーグ':'日本版';
 const phase=w.offStage||w.draft?'（オフシーズン）':w.day===days?'（公式戦終了）':'';
 return label+' / '+n+'球団\n担当：'+team+'\n'+w.year+'年 '+w.day+'/'+days+'試合日'+phase+'\n保存済み年度：'+years.label;
}
function restoreBlock507(){
 if(!s||leavingLeague504)return '保存枠の読み込み・移動中です。';
 if(live||auto156!==null||timer4113!==null)return '試合観戦・自動進行を停止してください。';
 if(saveBusy291||saveJob291||batch2963||pending2963||maxWindow353||maxDirty353)return '保存処理が終了してから復元してください。';
 if(busy41113||checkpointBusy4117||recoveryBusy42071||autoScope41113||longAuditBusy42319)return '他の処理が終了してから復元してください。';
 if(expandedBoot41126&&!db271||majorMode42312&&!db271)return '保存先のIndexedDBを確認できません。';
 return '';
}
function restoreConfirm507(old,x){
 const notes=[],current=restoreYears5109(old.history),incoming=restoreYears5109(x.history);
 if(incoming.irregular)notes.push('復元する年度に抜け・重複・年が不明な記録があります。ファイルを確認してください。');
 if(incoming.count<current.count)notes.push('保存済みの年度数が今より少なくなります。');
 if(blocked271)notes.push('現在の保存枠の読み込みに問題があります。画面の現役情報が保存実体と一致しない可能性があります。');
 if(x.year<old.year||x.year===old.year&&x.day<old.day)notes.push('復元する年度・試合日が現在より前です。以降の進行が失われます。');
 if(x.club!==old.club||x.teams[x.club].name!==old.teams?.[old.club]?.name)notes.push('担当球団が変わります。');
 return '【上書き先：'+qualifiedSlot534()+'】\n\n【現在のデータ】\n'+restoreSummary507(old,current)+'\n\n【復元するデータ】\n'+restoreSummary507(x,incoming)+'\n\n保存形式：一致（JSONの内容で確認）'+(notes.length?'\n\n注意：'+notes.join('\n'):'')+'\n\n現在の保存枠を上書きします。先に現在のバックアップを別途保存してください。\nこの内容で復元しますか？';
}
// Check the imported roster only. IDs may recur in past seasons.
function checkRestoreData5113(world){
 const issue=scheduleIssue5116(world.schedule,world.teams.length,seasonLength493(world.teams));
 if(issue)throw Error(issue);
 const ids=new Set();
 for(const [i,team] of world.teams.entries()){
  for(const [j,p] of team.players.entries()){
   const location=(i+1)+'球団目・選手一覧の'+(j+1)+'人目';
   if(!Number.isSafeInteger(p.id)||ids.has(p.id))
    throw Error(location+'の選手IDが不正または重複しています');
   ids.add(p.id);
   if(indices221(p).some(k=>!Number.isFinite(p.a[k])))
    throw Error(location+'の能力値に欠損または不正な値があります');
  }
 }
 if(world.history!=null){
  if(!Array.isArray(world.history))throw Error('年度記録の形式が不正です');
  const bad=world.history.findIndex(row=>!row||typeof row!=='object'||Array.isArray(row));
  if(bad>=0)throw Error('年度記録の'+(bad+1)+'件目が破損しています');
 }
}
async function restoreStorage307(input){
 const file=input.files?.[0];input.value='';if(!file)return;
 const main=document.querySelector('main'),out=$('restoreResult507');
 const status=message=>{if(out){out.hidden=false;out.textContent=message;}};
 if(restoreBusy507||main?.inert){alert('別の処理が完了してから復元してください。');return;}
 const blocked=restoreBlock507();if(blocked){alert(blocked);return;}
 const old=s,stamp=stamp271,year=s.year,day=s.day,club=s.club,prior=main?.inert,disabled=input.disabled;
 const unchanged=()=>s===old&&stamp271===stamp&&s.year===year&&s.day===day&&s.club===club;
 let committed=false;
 restoreBusy507=true;input.disabled=true;if(main)main.inert=true;
 try{
  const size=Number.isFinite(file.size)?'（'+(file.size/1048576).toFixed(1)+' MiB）':'';
  status('バックアップ'+size+'を読み込み中です。画面を閉じないでください。');
  const target=db271,previous=target?null:localStorage.getItem(saveKey41126());
  const x=await parseBackup41123(file,restoreValid507,(done,total)=>{
   if(done===total){status('ファイルを読み込みました。内容を確認中です。まだ上書きしていません。');return;}
   status('バックアップ'+size+'を読み込み中（'+Math.floor(done*100/total)+'%）。画面を閉じないでください。');
  });
  status('復元するデータと保存先を確認中です。まだ上書きしていません。');
  checkRestoreData5113(x);
  await checkRestoreRevision5100(db271);
  if(!unchanged()||restoreBlock507())throw Error('現在の状態が変わりました。進行・保存終了後に選び直してください。');
  if(!confirm(restoreConfirm507(old,x))){status('復元を中止しました。現在のデータは変更していません。');return;}
  await checkRestoreRevision5100(db271);
  if(!unchanged()||restoreBlock507())throw Error('現在の状態が変わりました。進行・保存終了後に選び直してください。');
  if(target&&x.history?.length>=10){
   const progress=(done,total)=>status('年度記録を確認中（'+done+' / '+total+'件）。画面を閉じないでください。');
   progress(0,x.history.length);
   await sealImportedHistory5108(x,progress);
   await checkRestoreRevision5100(target);
   if(!unchanged()||restoreBlock507())throw Error('現在の状態が変わりました。進行・保存終了後に選び直してください。');
  }
  x.clubLocked??=true;
  if(target!==db271)throw Error('保存先が変わりました。ファイルを選び直してください');
  status('復元データを保存中です。完了までこの画面を開いたままにしてください。');
  await writeRestore5101(x,previous);
  stamp271=x.savedAt271;saveFailed291=false;
  blocked271=false;s=x;committed=true;draftCache2955=null;$('viewClub').value=s.club;
  status271(db271?'端末内に自動保存済み（大容量保存）':'端末内に自動保存済み');
  render();
  status(saveFailed291?'復元データの保存に失敗しました。バックアップを保持してください。':'復元データを保存しました。');
 }catch(e){
  if(!committed&&e?.name==='SaveConflictError'){
   const warning='別画面で保存が更新されたため、復元を中止しました。この画面の進行は変更していません。必要ならバックアップしてから再読み込みしてください。';
   status(warning);fail291(warning);showConflict599();return;
  }
  if(!committed&&e?.name==='QuotaExceededError'){
   const warning='復元できません：保存容量が不足しています。現在のデータは変更していません。バックアップを残し、サイトデータを削除せずに空き容量を確認してください。';
   status(warning);alert(warning);return;
  }
  const msg=committed?'復元データの反映後に処理が停止しました。保存状態を確認してください。':'復元できません：'+(e.message||e)+'。現在のデータは変更していません。';
  status(msg);alert(msg);
 }finally{if(main)main.inert=prior;input.disabled=disabled;restoreBusy507=false;}
}

// Split only at commas between complete JSON members. Native JSON.parse still
// validates each group. Keep large yearly arrays/maps out of a full-file string.
async function readBackup5117(file,onProgress){
 const chunk=2*1024*1024;
 if(!(file.size>=8*chunk)||typeof TextDecoder==='undefined'||typeof file.slice!=='function'||typeof file.arrayBuffer!=='function')
  return JSON.parse(await file.text());
 const decoder=new TextDecoder(),world={},stack=[];
 let quoted=false,escape=false,pending='',target=null,finished=false,afterGroup=false;
 const invalid=()=>{throw new SyntaxError('バックアップのJSON形式が不正です');};
 const merge=(dest,part)=>{
  if(Array.isArray(dest)){for(const item of part)dest.push(item);}
  else Object.defineProperties(dest,Object.getOwnPropertyDescriptors(part));
 };
 // A large top-level array or object can span multiple groups. The first
 // group contains the field name; the following groups contain only entries.
 function flush(text,more){
  const end=stack[1];
  if(target){
   const part=JSON.parse((end===']'?'[':'{')+text+end);
   if(!(Array.isArray(part)?part.length:Object.keys(part).length))invalid();
   merge(target,part);
   if(!more)target=null;
  }else{
   const part=JSON.parse('{'+text+(more?end:'')+'}'),keys=Object.keys(part);
   if(!keys.length)invalid();
   merge(world,part);
   if(more){
    target=part[keys[0]];
    if(!(Array.isArray(target)?target.length:Object.keys(target).length))invalid();
   }
  }
 }
 for(let offset=0;offset<file.size;offset+=chunk){
  const limit=Math.min(offset+chunk,file.size);
  const text=decoder.decode(await file.slice(offset,limit).arrayBuffer(),{stream:limit<file.size});
  let start=0;
  for(let i=0;i<text.length;i++){
   const c=text[i];
   if(quoted){
    if(escape)escape=false;
    else if(c==='\\')escape=true;
    else if(c==='"')quoted=false;
    continue;
   }
   if(!stack.length){
    if(c===' '||c==='\n'||c==='\t'||c==='\r')continue;
    if(finished||c!=='{')invalid();
    stack.push('}');start=i+1;continue;
   }
   if(afterGroup){
    if(c===' '||c==='\n'||c==='\t'||c==='\r')continue;
    if(c===','){afterGroup=false;pending='';start=i+1;continue;}
    if(c!=='}')invalid();
   }
   if(c==='"')quoted=true;
   else if(c==='['||c==='{')stack.push(c==='['?']':'}');
   else if(c===','&&(stack.length===1||stack.length===2&&pending.length+i-start>=chunk)){
    flush(pending+text.slice(start,i),stack.length===2);
    pending='';start=i+1;
   }else if(c==='}'||c===']'){
    if(stack[stack.length-1]!==c)invalid();
    if(stack.length===2&&target){
     flush(pending+text.slice(start,i),false);afterGroup=true;
     pending='';start=i+1;
    }else if(stack.length===1){
     if(!afterGroup)flush(pending+text.slice(start,i),false);
     finished=true;
    }
    stack.pop();
   }
  }
  if(!finished&&stack.length&&!afterGroup)pending+=text.slice(start);
  onProgress?.(limit,file.size);
 }
 if(!finished)invalid();
 return world;
}
async function parseBackup41123(file,validator,onProgress){const x=await readBackup5117(file,onProgress);if(!validator(x)||!Number.isInteger(x.year)||!Number.isInteger(x.club)||x.club<0||x.club>=x.teams.length||x.teams.some(t=>t.players.some(p=>!p||!Array.isArray(p.a)||!Number.isFinite(p.id))))throw Error('保存形式または保存枠が一致しません（検証バックアップは安全復元を使用）');return x;}
function backupBlob41123(w){
 const options={type:'application/json'};
 if(!Array.isArray(w?.history)||w.history.length<10||typeof w.toJSON==='function')
  return new Blob([JSON.stringify(w)],options);
 // Preserve JSON.stringify key order and array nulls. Encode each completed
 // season immediately so the whole history never needs a single UTF-16 string.
 const parts=['{'];
 for(const key of Object.keys(w)){
  if(key==='history'){
   parts.push(parts.length>1?',':'','"history":[');
   for(let i=0;i<w.history.length;i++){
    if(i)parts.push(',');
    parts.push(new Blob([JSON.stringify(w.history[i])??'null']));
   }
   parts.push(']');
  }else if(key==='cs330'&&w.cs330&&Object.getPrototypeOf(w.cs330)===Object.prototype&&typeof w.cs330.toJSON!=='function'){
   parts.push(parts.length>1?',':'','"cs330":{');
   let comma='';
   for(const year of Object.keys(w.cs330)){
    const raw=JSON.stringify(w.cs330[year]);
    if(raw===undefined)continue;
    parts.push(comma,JSON.stringify(year),':',new Blob([raw]));
    comma=',';
   }
   parts.push('}');
  }else{
   const raw=JSON.stringify(w[key]);
   if(raw!==undefined)parts.push(parts.length>1?',':'',JSON.stringify(key),':',raw.length>1000000?new Blob([raw]):raw);
  }
 }
 parts.push('}');
 return new Blob(parts,options);
}
