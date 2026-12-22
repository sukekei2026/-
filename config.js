const leagueConfig = Object.freeze({leagueCount:2, teamsPerLeague:6, leagueGamesPerOpponent:25, interleagueGamesPerOpponent:3, interleagueStart:45, seasonGames:143, teamNames:Object.freeze(['北都フォックス','青嶺ホークス','東湾セイルズ','中央ライノス','白峰ウルブズ','海峡ドルフィンズ','西都フェニックス','緑川ベアーズ','南海シャークス','山陽ファルコンズ','星浜コメッツ','紅葉スタッグス'])});
const names=leagueConfig.teamNames.slice();
const leagueOf=index=>Math.floor(index/leagueConfig.teamsPerLeague);

const leagueIndices=()=>Array.from({length:leagueConfig.leagueCount},(_,i)=>i);
const leagueLabel=i=>["東","西","中央"][i]??String(i+1);

// Expansion candidates are diagnostic only; existing world indices stay unchanged.
function expansionConfig490(n){
 const rules={6:[25,3],8:[17,3],10:[13,3],12:[11,2]};
 if(!rules[n])throw Error('Unsupported league size');
 const [r,i]=rules[n];
 return {leagueCount:2,teamsPerLeague:n,leagueGamesPerOpponent:r,interleagueGamesPerOpponent:i,interleagueStart:45,seasonGames:r*(n-1)+i*n};
}
function leagueMembers490(teams,l,cfg=leagueConfig){return teams.filter((t,i)=>cfg===leagueConfig?teamLeague493(t,i)===l:Math.floor(i/cfg.teamsPerLeague)===l);}
function auditSchedule490(cfg,rounds=schedule(cfg)){
 const n=cfg.leagueCount*cfg.teamsPerLeague, counts=Array(n).fill(0),pairs=new Map();
 if(rounds.length!==cfg.seasonGames)throw Error('試合日数不一致');
 for(const round of rounds){const seen=new Set();for(const [a,b] of round){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=n||b>=n||a===b||seen.has(a)||seen.has(b))throw Error('対戦重複・球団番号異常');seen.add(a);seen.add(b);counts[a]++;counts[b]++;const k=[Math.min(a,b),Math.max(a,b)].join(':');pairs.set(k,(pairs.get(k)||0)+1);}if(seen.size!==n)throw Error('未出場球団');}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const expected=Math.floor(a/cfg.teamsPerLeague)===Math.floor(b/cfg.teamsPerLeague)?cfg.leagueGamesPerOpponent:cfg.interleagueGamesPerOpponent;if((pairs.get(a+':'+b)||0)!==expected)throw Error('対戦回数不一致');}
 return {clubs:n,days:rounds.length,games:counts.reduce((a,b)=>a+b,0)/2};
}
