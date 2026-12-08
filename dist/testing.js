window.RecallTesting = (() => {
const key=card=>JSON.stringify([card.q,card.a]);
// Whitespace-delimited word counts; never pad, truncate, or invent an answer.
function wordCount(answer){return String(answer).trim().split(/\s+/u).filter(Boolean).length}
function comparableAnswer(answer){return String(answer).trim().replace(/\s+/gu,' ').replace(/[.!?。！？]+$/u,'').toLocaleLowerCase()}
function lengthOptions(card,pool,shuffle){
 const target=wordCount(card.a),tolerance=Math.max(1,Math.floor(target*.25));
 const seen=new Set([comparableAnswer(card.a)]),candidates=[];
 for(const candidate of shuffle(pool)){
  if(!candidate||typeof candidate.a!=='string'||!candidate.a.trim())continue;
  const canonical=comparableAnswer(candidate.a);if(seen.has(canonical))continue;seen.add(canonical);
  const difference=Math.abs(wordCount(candidate.a)-target);
  if(difference<=tolerance)candidates.push({answer:candidate.a,difference});
 }
 candidates.sort((a,b)=>a.difference-b.difference);
 if(candidates.length<3)return null;
 return shuffle([card.a,...candidates.slice(0,3).map(c=>c.answer)]);
}
function priority(record){if(!record)return 1;if(!record.correct&&record.confidence==='confident')return 5;if(!record.correct)return 4;if(record.confidence==='guessing')return 3;if(record.confidence==='somewhat')return 2;return 0}
function summarize(results){return {correct:results.filter(r=>r.correct).length,confidentWrong:results.filter(r=>!r.correct&&r.confidence==='confident').length,uncertainRight:results.filter(r=>r.correct&&r.confidence!=='confident').length}}
return {key,lengthOptions,wordCount,priority,summarize};
})();
