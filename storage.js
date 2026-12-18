// Storage primitives: legacy database keys and compression format preserved.
function open271(){return new Promise((resolve,reject)=>{let r=indexedDB.open('baseball-pennant-save',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('world'))r.result.createObjectStore('world');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('blocked'));});}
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
