const leagueConfig = Object.freeze({leagueCount:2, teamsPerLeague:6, leagueGamesPerOpponent:25, interleagueGamesPerOpponent:3, interleagueStart:45, seasonGames:143, teamNames:Object.freeze(['北都フォックス','青嶺ホークス','東湾セイルズ','中央ライノス','白峰ウルブズ','海峡ドルフィンズ','西都フェニックス','緑川ベアーズ','南海シャークス','山陽ファルコンズ','星浜コメッツ','紅葉スタッグス'])});
const names=leagueConfig.teamNames.slice();
const leagueOf=index=>Math.floor(index/leagueConfig.teamsPerLeague);

// With a season's team array, use its own league membership, never today's layout.
const leagueIndices=(teams)=>Array.isArray(teams)&&teams.length
 ? [...new Set(teams.map((t,i)=>t?teamLeague493(t,i):null).filter(i=>Number.isInteger(i)&&i>=0))].sort((a,b)=>a-b)
 : Array.from({length:leagueConfig.leagueCount},(_,i)=>i);
const leagueLabel=i=>["東","西","中央"][i]??String(i+1);

// Expansion candidates are diagnostic only; existing world indices stay unchanged.
// Supported season formats; 3 × 8 is a read-only candidate in 4.21.8.
function leagueFormat4218(count,size){
 const rules=count===2?{6:[25,3],8:[17,3],10:[13,3],12:[11,2]}:count===3?{8:[16,2]}:{};
 if(!Object.hasOwn(rules,size)||!Number.isInteger(size))throw Error('未対応のリーグ構成');
 const [r,i]=rules[size];
 return {leagueCount:count,teamsPerLeague:size,leagueGamesPerOpponent:r,interleagueGamesPerOpponent:i,interleagueStart:45,seasonGames:r*(size-1)+i*size*(count-1)};
}
function expansionConfig490(n){return leagueFormat4218(2,n);}
function leagueLayout4218(teams){
 if(!Array.isArray(teams)||!teams.length||teams.some(t=>!t))throw Error('球団一覧異常');
 const ids=leagueIndices(teams),groups=ids.map(l=>teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).map(x=>x.i));
 if(ids.some((l,i)=>l!==i)||groups.some(g=>g.length!==groups[0].length)||groups.flat().length!==teams.length)throw Error('リーグ所属・球団数異常');
 const cfg=leagueFormat4218(ids.length,groups[0].length);
 return {cfg,groups,order:groups.flat()};
}
function leagueMembers490(teams,l,cfg=leagueConfig){return teams.filter((t,i)=>cfg===leagueConfig?teamLeague493(t,i)===l:Math.floor(i/cfg.teamsPerLeague)===l);}
function auditSchedule490(cfg,rounds=schedule(cfg)){
 const n=cfg.leagueCount*cfg.teamsPerLeague, counts=Array(n).fill(0),pairs=new Map();
 if(rounds.length!==cfg.seasonGames)throw Error('試合日数不一致');
 for(const round of rounds){const seen=new Set();for(const [a,b] of round){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=n||b>=n||a===b||seen.has(a)||seen.has(b))throw Error('対戦重複・球団番号異常');seen.add(a);seen.add(b);counts[a]++;counts[b]++;const k=[Math.min(a,b),Math.max(a,b)].join(':');pairs.set(k,(pairs.get(k)||0)+1);}if(seen.size!==n)throw Error('未出場球団');}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const expected=Math.floor(a/cfg.teamsPerLeague)===Math.floor(b/cfg.teamsPerLeague)?cfg.leagueGamesPerOpponent:cfg.interleagueGamesPerOpponent;if((pairs.get(a+':'+b)||0)!==expected)throw Error('対戦回数不一致');}
 return {clubs:n,days:rounds.length,games:counts.reduce((a,b)=>a+b,0)/2};
}
