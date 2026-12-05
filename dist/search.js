window.RecallSearch=(()=>{
const normalize=s=>String(s).normalize('NFKC').toLocaleLowerCase();
function tokens(query){return [...new Set(normalize(query).trim().split(/\s+/u).filter(Boolean))].slice(0,12)}
function find(sets,query,limit=50){const words=tokens(query);if(!words.length)return [];const hits=[];for(const set of sets)for(let index=0;index<set.cards.length;index++){const card=set.cards[index],text=normalize(card.q+' '+card.a);if(words.every(word=>text.includes(word)))hits.push({setId:set.id,setTitle:set.title,index,q:card.q,a:card.a,answerMatch:words.some(word=>normalize(card.a).includes(word))&&!words.some(word=>normalize(card.q).includes(word))})}return hits.slice(0,limit)}
function highlight(text,query){const words=tokens(query).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length);if(!words.length)return esc(text);const regex=new RegExp(words.join('|'),'giu');let out='',previous=0;for(const match of String(text).matchAll(regex)){out+=esc(text.slice(previous,match.index))+'<mark>'+esc(match[0])+'</mark>';previous=match.index+match[0].length}return out+esc(text.slice(previous))}
function snippet(text,query){const words=tokens(query),lower=normalize(text),positions=words.map(w=>lower.indexOf(w)).filter(i=>i>=0),position=positions.length?Math.min(...positions):0;const start=Math.max(0,position-55);return (start?'…':'')+text.slice(start,start+220)+(text.length>start+220?'…':'')}
return {find,tokens,highlight,snippet};
})();
