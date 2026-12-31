self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open("voxa").then(async c=>{try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(x){return (await c.match(r))||Response.error()}}))});
