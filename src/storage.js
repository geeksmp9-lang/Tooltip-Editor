// IndexedDB keeps designs and their image assets on this browser, without cookies or a server.
let connection;
function database(){
 if(!connection) connection=new Promise((resolve,reject)=>{
  const request=indexedDB.open('geeksmp-tooltip-library',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('workspace');
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(Error('Close older Tooltip Studio tabs and reload.'));
 }).catch(e=>{connection=undefined;throw e});
 return connection;
}
export async function readLibrary(){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('workspace','readonly'),req=tx.objectStore('workspace').get('library');
  req.onsuccess=()=>resolve(req.result??null);
  req.onerror=()=>reject(req.error);
 });
}
export async function saveLibrary(value){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('workspace','readwrite');
  tx.objectStore('workspace').put(value,'library');
  tx.oncomplete=()=>resolve();
  tx.onabort=()=>reject(tx.error??Error('Storage transaction aborted'));
  tx.onerror=()=>reject(tx.error??Error('Storage transaction failed'));
 });
}
