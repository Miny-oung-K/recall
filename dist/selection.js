window.RecallSelection=(()=>{
 function keys(cards){const counts=new Map();return cards.map(c=>{const pair=JSON.stringify([c.q,c.a]);const occurrence=counts.get(pair)||0;counts.set(pair,occurrence+1);return JSON.stringify([c.q,c.a,occurrence])})}
 function clean(cards,state){const valid=new Set(keys(cards));const filter=a=>[...new Set(Array.isArray(a)?a.filter(k=>typeof k==='string'&&valid.has(k)):[])];return {selected:filter(state?.selected),active:filter(state?.active),mode:state?.mode==='selected'?'selected':'all'}}
 function indices(cards,state){const s=clean(cards,state),active=new Set(s.active);return keys(cards).map((key,i)=>({key,i})).filter(x=>s.mode==='all'||active.has(x.key)).map(x=>x.i)}
 function apply(cards,state){const s=clean(cards,state);return {...s,active:[...s.selected],mode:'selected'}}
 return {keys,clean,indices,apply};
})();
