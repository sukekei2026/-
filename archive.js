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
