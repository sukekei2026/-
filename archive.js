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
