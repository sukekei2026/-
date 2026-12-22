// Storage primitives: legacy database keys and compression format preserved.
function open271(){return openNamed41126(expandedBoot41126?expandedDB41128():'baseball-pennant-save');}
function openNamed41126(name){return new Promise((resolve,reject)=>{let r=indexedDB.open(name,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('world'))r.result.createObjectStore('world');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('blocked'));});}
function read271(){return new Promise((resolve,reject)=>{let r=db271.transaction('world','readonly').objectStore('world').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function write271(raw){return new Promise((resolve,reject)=>{let t=db271.transaction('world','readwrite');t.objectStore('world').put(raw,'current');t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}
async function encode298(raw){
 if(typeof CompressionStream!=='function')return raw;
 try{let stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));let blob=await new Response(stream).blob();return blob.size<raw.length?blob:raw;}catch(e){return raw;}
}
async function decode298(value){
 if(typeof value==='string'||value==null)return value;
 if(value instanceof Blob&&typeof DecompressionStream==='function')return await new Response(value.stream().pipeThrough(new DecompressionStream('gzip'))).text();
 throw Error('Unsupported save format');
}

// v307: active storage operations; game state and lifecycle wiring remain in game.js.
async function drainStorage307(){if(saveBusy291)return;saveBusy291=true;try{while(saveJob291){let job=saveJob291;saveJob291=null;try{await write271(job.raw);saveFailed291=false;if(job.stamp===stamp271)status271('端末内に自動保存済み（大容量保存）');}catch(e){if(!job.local){saveJob291=null;fail291('保存失敗：自動進行を停止しました。バックアップしてください');break;}}}}finally{saveBusy291=false;}}
function persistStorage307(){
 if(blocked271){fail291('保存停止：旧データの復元または新規開始を選択してください');return;}
 let raw;try{s.savedAt271=stamp271=Math.max(Date.now(),stamp271+1);raw=serialize2961(s);}catch(e){fail291('保存失敗：データ変換エラー');return;}
 if(db271){saveJob291={raw,stamp:stamp271,local:false};status271('端末内に保存中…');drain291();return;}
 try{localStorage.setItem(saveKey41126(),raw);saveFailed291=false;status271('端末内に自動保存済み');}catch(e){fail291('保存不可：バックアップしてください');}
}
async function writeStorage307(raw){let value=await encode298(raw);return new Promise((resolve,reject)=>{let tx=db271.transaction('world','readwrite'),store=tx.objectStore('world'),r=store.get('current');r.onsuccess=()=>{if(r.result!=null)store.put(r.result,'previous');store.put(value,'current');};tx.oncomplete=()=>resolve();tx.onabort=tx.onerror=()=>reject(tx.error||Error('保存失敗'));});}
async function readStorage307(){let found=false;for(let key of ['current','previous']){let value=await new Promise((resolve,reject)=>{let r=db271.transaction('world','readonly').objectStore('world').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});if(value==null)continue;found=true;try{let raw=await decode298(value);if(valid(JSON.parse(raw)))return raw;}catch(e){}}return found?'UNREADABLE_SAVE':null;}
function exportStorage307(){
 if(live||auto156!==null){alert('試合観戦・オート進行を停止してからバックアップしてください。');return;}
 try{const blob=backupBlob41123(s),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`baseball-${s.year}-${s.day}-${Date.now()}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}catch(e){alert('バックアップ作成に失敗しました。');}
}
async function restoreStorage307(input){
 const file=input.files?.[0];input.value='';if(!file)return;if(live||auto156!==null){alert('進行を停止してから復元してください。');return;}
 try{const x=await parseBackup41123(file,valid);
 if(!confirm(`${x.year}年・${x.day}試合日のデータで上書きしますか？ 先に現在のバックアップを保存してください。`))return;
 if(live||auto156!==null)return;blocked271=false;s=x;s.clubLocked??=true;draftCache2955=null;$('viewClub').value=s.club;save();render();
 }catch(e){alert('復元できません：'+(e.message||e));}
 }

async function parseBackup41123(file,validator){const x=JSON.parse(await file.text());if(!validator(x)||!Number.isInteger(x.year)||!Number.isInteger(x.club)||x.club<0||x.club>=x.teams.length||x.teams.some(t=>t.players.some(p=>!p||!Array.isArray(p.a)||!Number.isFinite(p.id))))throw Error('保存形式または保存枠が一致しません（検証バックアップは安全復元を使用）');return x;}
function backupBlob41123(w){return new Blob([JSON.stringify(w)],{type:'application/json'});}
