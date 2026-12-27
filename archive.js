// v308: lossless archive boundary, not yet used as a persistent storage format.
const archiveFields308=Object.freeze(['history','draftHistory32','farmHistory17','farmArchive286']);
function splitArchive308(world){
 if(!world||typeof world!=='object'||Array.isArray(world))throw new TypeError('Invalid world');
 const current={},archives={};
 for(const key of Object.keys(world)){
  const value=world[key];
  Object.defineProperty(archiveFields308.includes(key)&&Array.isArray(value)?archives:current,key,{value,enumerable:true,writable:true,configurable:true});
 }
 return {format:1,current,archives};
}
function joinArchive308(parts){
 if(parts?.format!==1||!parts.current||!parts.archives)throw new TypeError('Invalid archive');
 for(const key of Object.keys(parts.archives))if(!archiveFields308.includes(key)||!Array.isArray(parts.archives[key])||Object.hasOwn(parts.current,key))throw new TypeError('Invalid archive field');
 return {...parts.current,...parts.archives};
}
// Read-only diagnostic; no changes to the live world or save transaction.
function archiveReport308(world){
 const parts=splitArchive308(world),size=x=>new Blob([JSON.stringify(x)]).size;
 return {currentBytes:size(parts.current),archiveBytes:size(parts.archives),fields:Object.entries(parts.archives).map(([key,rows])=>({key,count:rows.length,bytes:size(rows)}))};
}

// v309: optional shadow copy. Legacy current/previous remain authoritative.
async function shadowArchive309(raw,db){
 const world=JSON.parse(raw),parts=splitArchive308(world);
 const reference=await encode298(raw);
 const current=await encode298(JSON.stringify(parts.current));
 const archives=await encode298(JSON.stringify(parts.archives));
 await new Promise((resolve,reject)=>{
  const tx=db.transaction('world','readwrite'),store=tx.objectStore('world');
  tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('Archive save failed'));
  store.put(current,'shadow309-current');store.put(archives,'shadow309-archives');store.put(reference,'shadow3010-reference');
 });
}
let shadowStatus309='未実行';

// v3010: read all three records in one readonly transaction.
async function verifyShadow3010(db){
 const values=await new Promise((resolve,reject)=>{
  const tx=db.transaction('world','readonly'),store=tx.objectStore('world');
  const requests=['shadow309-current','shadow309-archives','shadow3010-reference'].map(k=>store.get(k));
  tx.oncomplete=()=>resolve(requests.map(r=>r.result));
  tx.onabort=tx.onerror=()=>reject(tx.error||Error('Archive read failed'));
 });
 if(values.some(v=>v==null))return 'missing';
 const [current,archives,reference]=await Promise.all(values.map(async v=>JSON.parse(await decode298(v))));
 const joined=joinArchive308({format:1,current,archives});
 return equalArchive3010(joined,reference)?'match':'mismatch';
}
function equalArchive3010(a,b){
 if(a===b)return true;
 if(a===null||b===null||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a)&&a.length!==b.length)return false;
 const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&equalArchive3010(a[k],b[k]));
}

// v3011: automatic shadow copy, isolated from manual diagnostic records.
let autoArchiveStatus3011='未実行';
async function saveAutoArchive3011(raw,db){
 const parts=splitArchive308(JSON.parse(raw));
 const [current,archives]=await Promise.all([encode298(JSON.stringify(parts.current)),encode298(JSON.stringify(parts.archives))]);
 await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite'),store=tx.objectStore('world');tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('Automatic archive failed'));store.put(current,'auto3011-current');store.put(archives,'auto3011-archives');});
}
async function verifyAutoArchive3011(db){
 const values=await new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),store=tx.objectStore('world');const requests=['auto3011-current','auto3011-archives','current'].map(k=>store.get(k));tx.oncomplete=()=>resolve(requests.map(r=>r.result));tx.onabort=tx.onerror=()=>reject(tx.error||Error('Automatic archive read failed'));});
 if(values.some(v=>v==null))return 'missing';
 const [current,archives,reference]=await Promise.all(values.map(async v=>JSON.parse(await decode298(v))));
 return equalArchive3010(joinArchive308({format:1,current,archives}),reference)?'match':'mismatch';
}
async function writeWithAutoArchive3011(raw,db,legacyWrite){
 await legacyWrite(raw);
 try{await saveAutoArchive3011(raw,db);autoArchiveStatus3011='独立自動保存成功';}catch(e){autoArchiveStatus3011='独立自動保存失敗（従来保存成功）';}
}

// v3012: only promote a shadow that exactly matches the authoritative current save.
// A stale shadow can never override a newer legacy save or a reset.
function chooseArchive3012(current,archives,reference,validate){
 try{
  if(!current||!archives||!reference||!validate(reference))return null;
  const joined=joinArchive308({format:1,current,archives});
  if(!validate(joined)||!Number.isSafeInteger(joined.savedAt271)||joined.savedAt271<=0||joined.savedAt271!==reference.savedAt271||!equalArchive3010(joined,reference))return null;
  return joined;
 }catch(e){return null;}
}
async function readAutoArchive3012(db,validate){
 const values=await new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),store=tx.objectStore('world');const requests=['auto3011-current','auto3011-archives','current'].map(k=>store.get(k));tx.oncomplete=()=>resolve(requests.map(r=>r.result));tx.onabort=tx.onerror=()=>reject(tx.error||Error('Archive read failed'));});
 if(values.some(v=>v==null))return null;
 const [current,archives,reference]=await Promise.all(values.map(async v=>JSON.parse(await decode298(v))));
 return chooseArchive3012(current,archives,reference,validate);
}

// v3013: independently verifiable snapshot, committed atomically in one record.
async function digest3013(raw){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
// Encode the exact format-3 JSON pair without creating a second giant
// escaped string. Keep the original path for small and unusual inputs.
async function manifestDigest5108(current,fields){
 const standard=()=>digest3013(JSON.stringify([current,fields]));
 if(typeof current!=='string'||current.length<4000000||typeof TextEncoder.prototype.encodeInto!=='function')return standard();
 const encoder=new TextEncoder();
 const bytes=new Uint8Array(Math.ceil(current.length*1.5)+65536);
 let used=0;
 function append(text){
  const {read,written}=encoder.encodeInto(text,bytes.subarray(used));
  used+=written;
  return read===text.length;
 }
 append('["');
 for(let start=0;start<current.length;){
  let end=Math.min(start+262144,current.length);
  // Never separate a UTF-16 surrogate pair at a chunk boundary.
  const last=current.charCodeAt(end-1);
  if(end<current.length&&last>=0xd800&&last<=0xdbff)end--;
  if(!append(JSON.stringify(current.slice(start,end)).slice(1,-1)))return standard();
  start=end;
 }
 if(!append('",'+JSON.stringify(fields)+']'))return standard();
 const hash=await crypto.subtle.digest('SHA-256',bytes.subarray(0,used));
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
}
async function pack3013(raw){const world=JSON.parse(raw),p=splitArchive308(world);const c=JSON.stringify(p.current),a=JSON.stringify(p.archives);const [current,archives,hash]=await Promise.all([encode298(c),encode298(a),digest3013(JSON.stringify([c,a]))]);return {format:1,stamp:world.savedAt271,current,archives,hash};}
async function unpack3013(record,validate){if(record?.format!==1||!Number.isSafeInteger(record.stamp)||record.stamp<=0)throw Error('Invalid snapshot');const [c,a]=await Promise.all([decode298(record.current),decode298(record.archives)]);if(typeof c!=='string'||typeof a!=='string'||await digest3013(JSON.stringify([c,a]))!==record.hash)throw Error('Checksum mismatch');const world=joinArchive308({format:1,current:JSON.parse(c),archives:JSON.parse(a)});if(world.savedAt271!==record.stamp||!validate(world))throw Error('Invalid world');return world;}
async function saveStandalone3013(raw,db){const record=await pack3013(raw);await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite'),store=tx.objectStore('world');tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('Standalone write failed'));store.put(record,'standalone3013');});}
async function readStandalone3013(db,validate){const record=await new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),r=tx.objectStore('world').get('standalone3013');tx.oncomplete=()=>resolve(r.result);tx.onabort=tx.onerror=()=>reject(tx.error||Error('Standalone read failed'));});return record==null?null:await unpack3013(record,validate);}

// v3014: atomic rotation of the independent snapshot; retain legacy records.
async function savePrimary3014(raw,db){
 const record=await pack3013(raw); await unpack3013(record,valid);
 await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite'),store=tx.objectStore('world'),r=store.get('standalone3013');
 r.onsuccess=()=>{if(r.result!=null && !recoveredPrimary3014)store.put(r.result,'standalone3014-previous');store.put(record,'standalone3013');};
 tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('Primary save failed'));});
 recoveredPrimary3014=false;
}
let recoveredPrimary3014=false;
async function readPrimary3014(db,validate){
 const records=await new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),st=tx.objectStore('world'),rs=['standalone3013','standalone3014-previous'].map(k=>st.get(k));tx.oncomplete=()=>resolve(rs.map(r=>r.result));tx.onabort=tx.onerror=()=>reject(tx.error||Error('Primary read failed'));});
 const candidates=[];for(let i=0;i<records.length;i++){if(records[i]==null)continue;try{candidates.push({world:await unpack3013(records[i],validate),i});}catch(e){}}
 candidates.sort((a,b)=>b.world.savedAt271-a.world.savedAt271);recoveredPrimary3014=candidates[0]?.i===1;
 if(!candidates.length&&records.some(r=>r!=null))throw Error('No valid primary snapshot');return candidates[0]?.world||null;
}

// v3015: content-addressed archive; unchanged archive blobs are not rewritten.
let deltaStatus3015='未実行';
async function getArchiveRecord3015(db,key){return new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),r=tx.objectStore('world').get(key);tx.oncomplete=()=>resolve(r.result);tx.onabort=tx.onerror=()=>reject(tx.error||Error('Archive read failed'));});}
async function unpackDelta3015(record,db,validate){
 if(record?.format===1)return unpack3013(record,validate);
 if(record?.format!==2||!Number.isSafeInteger(record.stamp)||record.stamp<=0||!(/^[a-f0-9]{64}$/).test(record.archiveHash))throw Error('Invalid delta snapshot');
 const [c,blob]=await Promise.all([decode298(record.current),getArchiveRecord3015(db,'archive3015-'+record.archiveHash)]);
 const a=await decode298(blob);
 if(typeof c!=='string'||typeof a!=='string'||await digest3013(a)!==record.archiveHash||await digest3013(JSON.stringify([c,record.archiveHash]))!==record.hash)throw Error('Delta checksum mismatch');
 const world=joinArchive308({format:1,current:JSON.parse(c),archives:JSON.parse(a)});
 if(world.savedAt271!==record.stamp||!validate(world))throw Error('Invalid delta world');return world;
}
async function saveDelta3015(raw,db){
 const world=JSON.parse(raw),p=splitArchive308(world),c=JSON.stringify(p.current),a=JSON.stringify(p.archives);
 if(!validate(world)||!Number.isSafeInteger(world.savedAt271)||world.savedAt271<=0)throw Error('Invalid world');
 const archiveHash=await digest3013(a),key='archive3015-'+archiveHash;
 const existing=await getArchiveRecord3015(db,key);let reuse=false;
 try{reuse=existing!=null&&await decode298(existing)===a;}catch(e){}
 const [current,hash,archive]=await Promise.all([encode298(c),digest3013(JSON.stringify([c,archiveHash])),reuse?Promise.resolve(null):encode298(a)]);
 const record={format:2,stamp:world.savedAt271,current,archiveHash,hash};
 await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite'),store=tx.objectStore('world'),r=store.get('standalone3013');
 r.onsuccess=()=>{if(r.result!=null&&!recoveredPrimary3014)store.put(r.result,'standalone3014-previous');if(!reuse)store.put(archive,key);store.put(record,'standalone3013');};
 tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('Delta save failed'));});
 recoveredPrimary3014=false;deltaStatus3015=reuse?'差分保存成功（過去年度の再保存なし）':'差分保存成功（過去年度を新規保存）';
}
async function readDelta3015(db,validate){
 const records=await Promise.all(['standalone3013','standalone3014-previous'].map(k=>getArchiveRecord3015(db,k)));
 const candidates=[];for(let i=0;i<records.length;i++){if(records[i]==null)continue;try{candidates.push({world:await unpackDelta3015(records[i],db,validate),i});}catch(e){}}
 candidates.sort((a,b)=>b.world.savedAt271-a.world.savedAt271);recoveredPrimary3014=candidates[0]?.i===1;
 if(!candidates.length&&records.some(r=>r!=null))throw Error('No valid delta snapshot');return candidates[0]?.world||null;
}

// v3016: content-addressed annual rows; manifest preserves field and row order.
// v481: exact-content hash reuse, bounded to 16 MiB of UTF-16 text.
const annualHash481=new Map();
const annualPerf481={hits:0,misses:0,chars:0,hitChars:0,missChars:0};
async function hashAnnual481(raw){
 if(annualHash481.has(raw)){annualPerf481.hits++;annualPerf481.hitChars+=raw.length;return annualHash481.get(raw);}
 annualPerf481.misses++;annualPerf481.missChars+=raw.length;
 return digest3013(raw);
}
// Retain exact strings, prioritizing expensive rows within the existing memory budget.
function refreshAnnualHash4209(blobs){
 const entries=[...blobs].filter(([,raw])=>typeof raw==='string').sort((a,b)=>b[1].length-a[1].length);
 annualHash481.clear();annualPerf481.chars=0;
 for(const [hash,raw] of entries){
  if(annualHash481.size>=512)break;
  if(annualPerf481.chars+raw.length>8388608)continue;
  annualHash481.set(raw,hash);annualPerf481.chars+=raw.length;
 }
}
// 4.22.7: snapshot current data and completed rows directly, once per save.
// All pieces are immutable JSON strings, so the asynchronous queue never reads live state.
// No on-disk schema change: format 3, hashes, manifest and legacy recovery are unchanged.
const preparedBrand4227=Symbol('prepared annual save');
const savePerf4227={prepared:0,archiveChars:0,fullRebuilt:0};
function isPrepared4227(raw){return raw?.[preparedBrand4227]===true;}
// 4.22.9: immutable completed-year copies, with weakly held digest metadata.
 // Clone from JSON before freezing: never freeze current players, draft, farm or shared objects.
 // Past record arrays remain editable by replacing rows. Unsealed/mutable inputs use exact
 // string comparison as before. No persistent format or checksum changes.
const sealedAnnual4229=new WeakMap();
const annualPerf4229={sealed:0,hashHits:0,hashMisses:0,serializedChars:0,skippedChars:0,materialized:0};
function freezeAnnual4229(value){
 if(value&&typeof value==='object'){for(const v of Object.values(value))freezeAnnual4229(v);Object.freeze(value);}
 return value;
}
function rawAnnual4229(entry){
 if(typeof entry==='string')return entry;
 if(typeof entry.raw==='string')return entry.raw;
 if(!entry.sealed||!sealedAnnual4229.has(entry.sealed))throw Error('Invalid sealed annual entry');
 const raw=JSON.stringify(entry.sealed);
 if(raw.length!==entry.length)throw Error('Sealed annual length mismatch');
 annualPerf4229.materialized++;annualPerf4229.serializedChars+=raw.length;return raw;
}
// Only for an accepted, freshly JSON-parsed backup. Historical rows cannot
// alias the current roster. Retain the frozen row instead of a second full
// history in string form. The ordinary hash and write checks still run.
async function sealImportedHistory5108(world,onProgress){
 if(!Array.isArray(world.history)||world.history.length<10)return;
 const total=world.history.length;
 for(let i=0;i<total;i++){
  if(i&&i%5===0)onProgress?.(i,total);
  const row=world.history[i];
  if(!Number.isSafeInteger(row?.year)||row.year>=world.year||Array.isArray(row))continue;
  const raw=JSON.stringify(row);
  freezeAnnual4229(row);
  const hash=await digest3013(raw);
  sealedAnnual4229.set(row,{year:row.year,length:raw.length,hash});
  annualPerf4229.sealed++;
 }
 onProgress?.(total,total);
}
// The prepared major validator reads only the keys and completion flags
// for past postseasons. Keep this season intact. Never replace the JSON
// used for the manifest, compression, custom validators or disk writes.
function majorSnapshot5118(world){
 const posts=world.cs330;
 if(!world.majorLive42312||!Number.isSafeInteger(world.year)||!posts||
    Object.getPrototypeOf(posts)!==Object.prototype||typeof posts.toJSON==='function'||
    typeof world.toJSON==='function')return null;
 const years=Object.keys(posts),summary=Object.create(null);
 if(years.length<10)return null;
 for(const y of years){
  const row=Object.getOwnPropertyDescriptor(posts,y)?.value;
  if(!/^\d{4,}$/.test(y)||Number(y)>world.year||!row||typeof row!=='object'||
     Array.isArray(row)||typeof row.toJSON==='function')return null;
  if(y===String(world.year)){summary[y]=row;continue;}
  const done=Object.getOwnPropertyDescriptor(row,'done');
  if(!done?.enumerable||typeof done.value!=='boolean')return null;
  summary[y]={done:done.value};
 }
 const validation=JSON.stringify({...world,cs330:summary});
 return {current:JSON.stringify(world),validation};
}
function prepareAnnual4227(world,sealCompleted=false){
 const p=splitArchive308(world),snapshot=majorSnapshot5118(p.current);
 const current=snapshot?.current??JSON.stringify(p.current),rows={};
 let length=current.length,archiveChars=0,hasCurrent=current.length>2,sealedChars=0,sealedCount=0;
 for(const [field,items] of Object.entries(p.archives)){
  // Array entries use the same null fallback as JSON.stringify(array), including holes.
  const values=Array.from(items,(row,index)=>{
   let meta=row&&typeof row==='object'?sealedAnnual4229.get(row):null;
   if(meta&&meta.hash){
    annualPerf4229.skippedChars+=meta.length;
    return Object.freeze({sealed:row,year:meta.year,length:meta.length});
   }
   const raw=JSON.stringify(row)??'null';
   annualPerf4229.serializedChars+=raw.length;
   // JSON-backed game rows are plain objects; handle unusual JSON transforms losslessly too.
   const source=typeof row?.toJSON==='function'?JSON.parse(raw):row;
   const year=source&&typeof source==='object'&&!Array.isArray(source)&&Object.prototype.propertyIsEnumerable.call(source,'year')&&Number.isSafeInteger(source.year)?source.year:null;
   // Only completed, well-formed yearly objects in production can be sealed.
   // Bound the extra cold-start cloning to 4M characters / 32 rows per save;
   // an exceptional oversized row can still progress on its own.
   if(sealCompleted&&year!==null&&year<world.year&&!meta&&row&&typeof row==='object'&&!Array.isArray(row)&&sealedCount<32&&(sealedCount===0||sealedChars+raw.length<=4000000)&&Object.getOwnPropertyDescriptor(items,String(index))?.writable){
    // Optional optimization: if cloning/freezing fails, retain the normal exact-JSON path.
    try{
     const copy=JSON.parse(raw);
     if(copy&&typeof copy==='object'&&!Array.isArray(copy)&&copy.year===year){
      const sealed=freezeAnnual4229(copy);items[index]=sealed;
      row=sealed;meta={year,length:raw.length,hash:null};sealedAnnual4229.set(row,meta);annualPerf4229.sealed++;sealedChars+=raw.length;sealedCount++;
     }
    }catch(e){}
   }
   return Object.freeze(meta?{raw,sealed:row,year:meta.year,length:raw.length}:{raw,year,length:raw.length});
  });
  const chars=2+Math.max(0,values.length-1)+values.reduce((n,row)=>n+row.length,0);
  archiveChars+=chars;
  length+=(hasCurrent?1:0)+JSON.stringify(field).length+1+chars;
  hasCurrent=true;rows[field]=Object.freeze(values);
 }
 savePerf4227.prepared++;savePerf4227.archiveChars+=archiveChars;
 return Object.freeze({[preparedBrand4227]:true,current,validation:snapshot?.validation,rows:Object.freeze(rows),length,archiveChars});
}
function fullRaw4227(raw){
 if(!isPrepared4227(raw))return raw;
 const fields=Object.entries(raw.rows).map(([field,rows])=>JSON.stringify(field)+':['+rows.map(rawAnnual4229).join(',')+']');
 savePerf4227.fullRebuilt++;
 return raw.current.slice(0,-1)+(fields.length?(raw.current.length>2?',':'')+fields.join(','):'')+'}';
}
async function annualPack3016(archives,prepared=false){
 const fields={}, blobs=new Map();
 // v3028: bounded parallel hashing, preserving manifest order.
 for(const [field,rows] of Object.entries(archives)){
  fields[field]=[];
  for(let i=0;i<rows.length;i+=8){
   const batch=await Promise.all(rows.slice(i,i+8).map(async row=>{
    const meta=prepared&&row.sealed?sealedAnnual4229.get(row.sealed):null;
    if(meta?.hash){annualPerf4229.hashHits++;annualPerf481.hits++;annualPerf481.hitChars+=meta.length;return {raw:row,hash:meta.hash,year:meta.year};}
    const raw=prepared?rawAnnual4229(row):JSON.stringify(row),hash=await hashAnnual481(raw);
    if(meta){meta.hash=hash;annualPerf4229.hashMisses++;return {raw:row,hash,year:meta.year};}
    return {raw,hash,year:prepared?row.year:Number.isSafeInteger(row?.year)?row.year:null};
   }));
   for(const {raw,hash,year} of batch){fields[field].push({year,hash});blobs.set(hash,raw);}
  }
 }
 refreshAnnualHash4209(blobs);
 return {fields,blobs};
}
// Only the boot path opts in. A freshly decoded row has no references to
// current players. Keep its verified digest only for exact JSON round trips.
function sealRestored596(row,raw,hash,year){
 if(!Number.isSafeInteger(row?.year)||row.year>=year||Array.isArray(row))return;
 if(JSON.stringify(row)!==raw)return;
 freezeAnnual4229(row);
 sealedAnnual4229.set(row,{year:row.year,length:raw.length,hash});
 annualPerf4229.sealed++;
}
async function unpackAnnual3016(record,db,validate,sealPast=false){
 if(record?.format!==3)return unpackDelta3015(record,db,validate);
 if(!Number.isSafeInteger(record.stamp)||record.stamp<=0||!record.fields||typeof record.fields!=='object')throw Error('Invalid annual snapshot');
 let c;try{c=await decode298(record.current);}catch(e){throw Error('現役データ展開失敗：'+(e?.message||e));}
 if(await manifestDigest5108(c,record.fields)!==record.hash)throw Error('現役・管理情報ハッシュ不一致');
 // v3024: allocate final arrays first and decode only a bounded batch of raw rows.
 const current=JSON.parse(c),archives={},targets=new Map();
 c=null;
 for(const [field,refs] of Object.entries(record.fields)){
  if(!archiveFields308.includes(field)||!Array.isArray(refs))throw Error('Invalid annual field');
  archives[field]=new Array(refs.length);
  refs.forEach((ref,index)=>{if(!/^[a-f0-9]{64}$/.test(ref.hash))throw Error('Invalid annual hash');if(!targets.has(ref.hash))targets.set(ref.hash,[]);targets.get(ref.hash).push({field,index,year:ref.year});});
 }
 const hashes=[...targets.keys()],batchSize=majorRecovery42321?2:(record.fields.history?.length>=10?4:8);
 for(let i=0;i<hashes.length;i+=batchSize){
  const group=hashes.slice(i,i+batchSize);
  const blobs=await readAnnualBatch482(db,group.map(hash=>'annual3016-'+hash));
  await Promise.all(group.map(async (hash,index)=>{
  const where=targets.get(hash).map(t=>t.field+' '+t.year).join(' / '),blob=blobs[index];if(blob==null)throw Error('年度記録欠損：'+where);
  let raw;try{raw=await decode298(blob);}catch(e){throw Error('年度展開失敗：'+where+' / '+(e?.message||e));}if(await digest3013(raw)!==hash)throw Error('年度ハッシュ不一致：'+where);
  for(const target of targets.get(hash)){
   const row=JSON.parse(raw);
   if((Number.isSafeInteger(row?.year)?row.year:null)!==target.year)throw Error('Annual year mismatch');
   if(sealPast&&Number.isSafeInteger(current.year))sealRestored596(row,raw,hash,current.year);
   archives[target.field][target.index]=row;
  }
 }));}
 const world=joinArchive308({format:1,current,archives});if(world.savedAt271!==record.stamp)throw Error('保存時刻不一致');if(!validate(world))throw Error('復元後のゲーム形式検証不合格');return world;
}
// Batch historical reads in a single readonly transaction per group.
const annualIO482={reads:0,batches:0,reused:0};
async function readAnnualBatch482(db,keys){
 return new Promise((resolve,reject)=>{const tx=db.transaction('world','readonly'),st=tx.objectStore('world'),rs=keys.map(k=>st.get(k));tx.oncomplete=()=>{annualIO482.batches++;annualIO482.reads+=keys.length;resolve(rs.map(r=>r.result));};tx.onabort=tx.onerror=()=>reject(tx.error||Error('Annual batch read failed'));});
}
// Session-only verification cache. No persistent format changes.
const verifiedAnnual4207=new WeakMap();
// A backup restore must not rotate a damaged primary into the backup slot.
// Keep just the primary revision observed at recovery, scoped to this connection.
const recoveryRevision595=new WeakMap();
// Only boot and a committed save advance this connection's revision.
// Diagnostic reads must not authorize writes from an older tab.
const primaryRevision598=new WeakMap();
function rememberPrimary598(db,record){
 primaryRevision598.set(db,{stamp:record?.stamp,hash:record?.hash});
}
function changedPrimary598(expected,record){
 return expected.stamp!==record?.stamp||expected.hash!==record?.hash;
}
// Compare the boot/commit revision without updating it or decoding the world.
async function checkRestoreRevision5100(db){
 const expected=primaryRevision598.get(db);
 if(!expected)return;
 const current=await getArchiveRecord3015(db,'standalone3013');
 if(changedPrimary598(expected,current))throw saveConflict598();
}
function saveConflict598(){
 const error=Error('別画面から保存が更新されました');
 error.name='SaveConflictError';
 return error;
}
function rememberRecovery595(db,primary,fromBackup){
 if(fromBackup)recoveryRevision595.set(db,{stamp:primary?.stamp,hash:primary?.hash});
 else recoveryRevision595.delete(db);
}
const annualPerf4207={skipped:0,checked:0};
async function stageAnnualRows42322(db,rows,fields,stage){
 // Content-addressed rows are never made authoritative by these transactions.
 // If interrupted, both prior manifests continue pointing to their old rows.
 const names=new Map();
 for(const [field,refs] of Object.entries(fields))for(const r of refs)names.set('annual3016-'+r.hash,field+' '+r.year);
 for(let i=0;i<rows.length;i+=4){
  const batch=rows.slice(i,i+4);stage('年度先行書込 '+(i+1)+'〜'+(i+batch.length)+'/'+rows.length);
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('world','readwrite'),st=tx.objectStore('world');let cause=null;
   const timer=setTimeout(()=>{cause=timeoutError42320('年度先行書込');stage('年度先行書込タイムアウト・中止確認待ち');try{tx.abort();}catch(_){}},SAVE_TIMEOUT42320);
   tx.oncomplete=()=>{clearTimeout(timer);resolve();};
   tx.onabort=()=>{clearTimeout(timer);reject(cause||tx.error||Error('年度先行書込の中止'));};
   tx.onerror=e=>{if(!cause)cause=e.target?.error||tx.error;};
   try{for(const [k,value] of batch)st.put(value,k);}catch(e){cause=e;try{tx.abort();}catch(_){clearTimeout(timer);reject(e);}}
  });
  stage('年度読戻し照合 '+(i+1)+'〜'+(i+batch.length)+'/'+rows.length);
  const back=await boundedSaveRead42320(readAnnualBatch482(db,batch.map(x=>x[0])),'年度先行読戻し');
  for(let j=0;j<batch.length;j++){
   const k=batch[j][0],where=names.get(k)||k;
   if(back[j]!==batch[j][1])throw Error('年度の保存文字列が不一致：'+where);
   const decoded=await boundedSaveRead42320(decode298(back[j]),'年度先行展開 '+where);
   if(await boundedSaveRead42320(digest3013(decoded),'年度ハッシュ '+where)!==k.slice('annual3016-'.length))throw Error('年度の読戻しハッシュ不一致：'+where);
  }
 }
}
async function saveAnnual3016(raw,db,validate=valid,trace=null){
 const tracker=typeof majorSaveStages42313==="function"?majorSaveStages42313(raw):null;
 const stage=x=>{if(trace)stageSave42320(trace,x);tracker?.stage(x);};try{stage("JSON展開・形式確認");
 const prepared=isPrepared4227(raw);
 // The production slot validators inspect only current fields (teams, schedule, slot, year/day).
 // Explicit imports/diagnostic callers using complete JSON continue to validate the full world.
 const compact=prepared&&majorMode42312&&validate===valid&&raw.validation;
 let world=JSON.parse(compact||(prepared?raw.current:raw));
 const p=prepared?null:splitArchive308(world),c=prepared?raw.current:JSON.stringify(p.current);
 const ok=prepared&&majorMode42312&&world.majorLive42312&&validate===valid?validMajorLive42312(world,raw.rows.history||[]):validate(world);
 if(!ok||!Number.isSafeInteger(world.savedAt271)||world.savedAt271<=0)throw Error('Invalid world');
 // The existing format already accepts raw strings. Major only: avoid creating
 // new persistent Blob payloads; all old Blob rows are still readable and reused.
 const safe=majorMode42312&&!!world.majorLive42312,packed=safe&&majorRecovery42321,textMode=packed&&majorRecovery42322;
 if(packed&&db.name!==majorDbName42321())throw Error("復元専用DBとの不一致");
 const stamp=world.savedAt271;
 world=null; // Release the validation copy before the asynchronous compression steps.
 const wait=(p,k)=>boundedSaveRead42320(p,k,safe);
 if(trace){trace.rawString42320=safe&&!packed;trace.packed42321=packed&&!textMode;trace.textMode42322=textMode;}
 stage("年度記録のハッシュ計算");
 const {fields,blobs}=await wait(annualPack3016(prepared?raw.rows:p.archives,prepared),"年度記録のハッシュ計算"),writes=[];
 if(trace){trace.rows=blobs.size;trace.currentChars=c.length;trace.prepared4227=prepared;trace.archiveChars4227=prepared?raw.archiveChars:0;}
 stage("最新保存の読込");
 const recovery=recoveryRevision595.get(db);
 const keepPrevious=!recovery&&!recoveredPrimary3014;
 const prior=keepPrevious?await wait(getArchiveRecord3015(db,'standalone3013'),"最新保存の読込"):null;
 if(trace?.requireEmpty42321&&prior!=null)throw Error('復元専用枠に既存保存があります');
 const expected=recovery||primaryRevision598.get(db)||prior;
 if(keepPrevious&&expected&&changedPrimary598(expected,prior))throw saveConflict598();
 const cached=verifiedAnnual4207.get(db);
 const trusted=keepPrevious&&prior?.format===3&&cached&&cached.stamp===prior.stamp&&cached.hash===prior.hash?cached.keys:null;
 const entries=[...blobs].filter(([hash])=>{if(trusted?.has(hash)){annualPerf4207.skipped++;return false;}annualPerf4207.checked++;return true;});
 stage("年度記録の照合・圧縮");
 const writeBatch=fields.history?.length>=10?4:8;
 for(let i=0;i<entries.length;i+=writeBatch){
  const group=entries.slice(i,i+writeBatch),keys=group.map(([hash])=>'annual3016-'+hash),olds=await wait(readAnnualBatch482(db,keys),"年度記録の読込");
  const batch=await wait(Promise.all(group.map(async ([hash,entry],j)=>{const value=rawAnnual4229(entry),key=keys[j],old=olds[j];if(typeof entry!=='string'&&typeof entry.raw!=='string'&&await digest3013(value)!==hash)throw Error('Sealed annual checksum mismatch');let reuse=false;try{reuse=old!=null&&await decode298(old)===value;}catch(e){}if(reuse){annualIO482.reused++;return null;}return [key,textMode?await encodeText42322(value):packed?await encodeBytes42321(value):safe?value:await encode298(value)];})),"年度記録の照合・圧縮");
  for(const item of batch)if(item)writes.push(item);
 }
 stage("最新データの圧縮・管理情報作成");
 const current=textMode?await wait(encodeText42322(c,trusted?prior.current:null),"現役データ分割圧縮"):packed?await wait(encodeBytes42321(c),"現役データ圧縮"):safe?c:await encode298(c);
 const record={format:3,stamp,current,fields,hash:await wait(manifestDigest5108(c,fields),"最新保存ハッシュ")};
 if(trace&&packed){if(textMode)trace.textChars42322=current.length;else trace.packedBytes42321=current.bytes.byteLength;}
 if(trace)trace.writes=writes.length;
 if(textMode&&writes.length)await stageAnnualRows42322(db,writes,fields,stage);
 // Materialize the previous manifest payload before replacing its IndexedDB record.
 // Safari may retain a reference to the old Blob rather than an independent copy.
 stage("予備保存の準備");
 const previous=prior?.format===3||prior?.format===2?{...prior,current:packed&&(packedBytes42321(prior.current)||textPacked42322(prior.current))?prior.current:await wait(decode298(prior.current),"予備保存の準備")}:prior;
 stage("IndexedDB 書込トランザクション");
 await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite'),st=tx.objectStore('world'),r=st.get('standalone3013');let cause=null,watchdog;
  const finish=fn=>{clearTimeout(watchdog);fn();};
  // A write is never raced against a rejecting promise. Attempt an abort, then
  // wait for the actual transaction outcome before allowing any subsequent save.
  if(safe)watchdog=setTimeout(()=>{cause=timeoutError42320(trace?.stage||'IndexedDB書込');stage('書込タイムアウト・中止確認待ち');try{tx.abort();}catch(_){}},SAVE_TIMEOUT42320);
  const put=(value,key,label)=>{const req=st.put(value,key);req.onerror=()=>{if(!cause){cause=req.error;if(trace)stageSave42320(trace,label);}};};
  r.onsuccess=()=>{try{
   // Recheck atomically, including a first save into an empty slot.
   if((expected||keepPrevious)&&changedPrimary598(expected||{},r.result)){
    cause=saveConflict598();tx.abort();return;
   }
   if(previous!=null){stage("予備保存の書込");put(previous,'standalone3014-previous',"予備保存の書込");}
   stage("年度記録の書込");if(!textMode)for(const [k,v] of writes)put(v,k,"年度記録の書込");
   stage("最新保存の書込");put(record,'standalone3013',"最新保存の書込");stage("書込完了待ち");
  }catch(e){cause=e;try{tx.abort();}catch(_){finish(()=>reject(e));}}};
  r.onerror=()=>{if(!cause)cause=r.error;};
  tx.onerror=e=>{if(!cause)cause=e.target?.error||tx.error;};
  tx.oncomplete=()=>finish(resolve);tx.onabort=()=>finish(()=>reject(cause||tx.error||Error('Annual save failed')));
 });stage("完了");
 recoveryRevision595.delete(db);
 if(primaryRevision598.has(db))rememberPrimary598(db,record);
 verifiedAnnual4207.set(db,{stamp:record.stamp,hash:record.hash,keys:new Set(blobs.keys())});
 recoveredPrimary3014=false;deltaStatus3015=`年度別保存成功（新規・変更 ${writes.length}件／再利用 ${blobs.size-writes.length}件）`;
 return {stamp:record.stamp,hash:record.hash};
 }finally{tracker?.finish();}
}
async function readAnnual3016(db,validate){
 const records=await readAnnualBatch482(db,['standalone3013','standalone3014-previous']);
 const candidates=[];
 // Format 3 verifies the manifest timestamp against the decoded world.
 // Legacy records still require comparing both decoded timestamps.
 const ordered=records.every(r=>r==null||r.format===3);
 const order=ordered&&records[1]?.stamp>records[0]?.stamp?[1,0]:[0,1];
 for(const i of order){
  if(records[i]==null)continue;
  try{
   candidates.push({world:await unpackAnnual3016(records[i],db,validate),i});
   if(ordered)break;
  }catch(e){}
 }
 candidates.sort((a,b)=>b.world.savedAt271-a.world.savedAt271);
 recoveredPrimary3014=candidates[0]?.i===1;
 if(!candidates.length&&records.some(r=>r!=null))throw Error('No valid annual snapshot');
 rememberRecovery595(db,records[0],recoveredPrimary3014);
 return candidates[0]?.world||null;
}

// v3017: read-only annual selection; verify manifest and selected rows only.
async function annualSelection3017(db,year,expectedStamp,onlyFields=null){
 const record=await getArchiveRecord3015(db,'standalone3013');
 if(record?.format!==3)throw Error('年度別保存がありません');
 if(record.stamp!==expectedStamp)throw Error('最新の保存と一致しません');
 const c=await decode298(record.current);
 if(await manifestDigest5108(c,record.fields)!==record.hash)throw Error('管理情報の整合性異常');
 if(JSON.parse(c).savedAt271!==record.stamp)throw Error('保存日時の不一致');
 const years=new Set(),selected={},cache=new Map();let total=0,count=0;
 for(const [field,refs] of Object.entries(record.fields)){
  if(!archiveFields308.includes(field)||!Array.isArray(refs))throw Error('管理情報の異常');
  selected[field]=[];
  for(const ref of refs){
   if(!/^[a-f0-9]{64}$/.test(ref.hash))throw Error('記録の識別情報異常');
   years.add(ref.year);total++;
   if(ref.year!==year||(onlyFields&&!onlyFields.includes(field)))continue;
   if(!cache.has(ref.hash)){
    const blob=await getArchiveRecord3015(db,'annual3016-'+ref.hash);
    if(blob==null)throw Error('記録が見つかりません');
    const raw=await decode298(blob);
    if(await digest3013(raw)!==ref.hash)throw Error('記録の整合性異常');
    cache.set(ref.hash,raw);
   }
   const row=JSON.parse(cache.get(ref.hash));
   if((Number.isSafeInteger(row?.year)?row.year:null)!==ref.year)throw Error('年度の不一致');
   selected[field].push(row);count++;
  }
 }
 return {years:[...years].filter(Number.isSafeInteger).sort((a,b)=>a-b),hasUnknown:years.has(null),selected,total,count,reads:cache.size};
}

// v3029: verify the current snapshot and archive directory without fetching historical rows.
async function currentDirectory3029(db,expectedStamp){
 const r=await getArchiveRecord3015(db,'standalone3013');
 if(r?.format!==3||r.stamp!==expectedStamp)throw Error('最新の年度別保存がありません');
 const raw=await decode298(r.current);
 if(await digest3013(JSON.stringify([raw,r.fields]))!==r.hash)throw Error('管理情報の整合性異常');
 const current=JSON.parse(raw);
 if(current.savedAt271!==r.stamp||!r.fields||typeof r.fields!=='object')throw Error('保存情報の異常');
 let count=0;const years=new Set();
 for(const [field,refs] of Object.entries(r.fields)){
  if(!archiveFields308.includes(field)||!Array.isArray(refs)||Object.hasOwn(current,field))throw Error('管理情報の異常');
  for(const ref of refs){if(!ref||! /^[a-f0-9]{64}$/.test(ref.hash)||(ref.year!==null&&!Number.isSafeInteger(ref.year)))throw Error('記録の識別情報異常');count++;if(ref.year!==null)years.add(ref.year);}
 }
 return {current,years:[...years].sort((a,b)=>a-b),count};
}

// v3018: try newest snapshot first; do not decode the redundant previous world on success.
let bootArchive3018='未実行';
async function readAnnualFast3018(db,validate,sealPast=false,onBootRead=null){
 verifiedAnnual4207.delete(db);
 const records=await readAnnualBatch482(db,['standalone3013','standalone3014-previous']);
 if(onBootRead)onBootRead(db,records[0]);
 const order=records.map((record,i)=>({record,i})).filter(x=>x.record!=null).sort((a,b)=>(Number(b.record.stamp)||0)-(Number(a.record.stamp)||0));
 let attempts=0;const reasons=[];
 for(const {record,i} of order){attempts++;try{const world=await unpackAnnual3016(record,db,validate,sealPast);recoveredPrimary3014=i===1;
  rememberRecovery595(db,records[0],recoveredPrimary3014);
  // Only a fully verified primary can prime the existing connection-local cache.
  // The next save also checks the primary stamp and hash before reusing any row.
  if(i===0&&record.format===3){
   const keys=new Set();
   for(const refs of Object.values(record.fields))for(const ref of refs)keys.add(ref.hash);
   verifiedAnnual4207.set(db,{stamp:record.stamp,hash:record.hash,keys});
  }
  bootArchive3018=`起動時優先復元成功（${i===0?'最新':'予備'}／検証 ${attempts}件／未展開 ${order.length-attempts}件）`;return world;}catch(e){reasons.push((i===0?"最新":"予備")+"："+String(e?.message||e).slice(0,240));}}
 bootArchive3018=order.length?'独立保存の復元失敗':'独立保存なし';
 if(order.length)throw Error('復元できる保存なし：'+reasons.join(' / '));return null;
}
