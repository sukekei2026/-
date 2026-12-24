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

// 4.23.0: district rules are a separate candidate format, not an active save format.
// Explicit club indices are stable across league grouping; no roster is reordered.
function districtRules4230(n){
 if(n!==24&&n!==36)throw Error('未対応の3リーグ地区制球団数');
 const D=n/12,N=n/3,A=22,B=n===24?16:6,C=2;
 return Object.freeze({leagueCount:3,teamsPerLeague:N,districtsPerLeague:D,teamsPerDistrict:4,districtGamesPerOpponent:A,leagueGamesPerOpponent:B,interleagueGamesPerOpponent:C,seasonGames:A*3+B*(N-4)+C*N*2,interleagueStart:45,districtChampions:3*D,wildcardCount:n===24?0:3});
}
function districtGroups4230(teams){
 if(!Array.isArray(teams))throw Error('球団一覧異常');
 const cfg=districtRules4230(teams.length),groups=[[],[],[]];
 teams.forEach((t,i)=>{if(!t||!Number.isInteger(t.league)||t.league<0||t.league>=3)throw Error('3リーグ所属異常');groups[t.league].push(i);});
 if(groups.some(g=>g.length!==cfg.teamsPerLeague))throw Error('リーグ球団数異常');
 return groups;
}
function validDistrict4230(teams,layout){
 try{
  const cfg=districtRules4230(teams.length),groups=districtGroups4230(teams);
  if(layout?.format!==1||layout.teamCount!==teams.length||!Array.isArray(layout.leagues)||layout.leagues.length!==3)return false;
  const seen=new Set();
  for(let l=0;l<3;l++){
   const row=layout.leagues[l];
   if(row?.league!==l||!Array.isArray(row.districts)||row.districts.length!==cfg.districtsPerLeague)return false;
   for(let d=0;d<cfg.districtsPerLeague;d++){
    const district=row.districts[d];
    if(district?.district!==d||!Array.isArray(district.clubs)||district.clubs.length!==4)return false;
    for(const id of district.clubs){if(!Number.isInteger(id)||!groups[l].includes(id)||seen.has(id))return false;seen.add(id);}
   }
  }
  return seen.size===teams.length;
 }catch(e){return false;}
}
function districtLayout4230(teams){
 const cfg=districtRules4230(teams.length),groups=districtGroups4230(teams);
 const layout={format:1,teamCount:teams.length,leagues:groups.map((g,l)=>({league:l,districts:Array.from({length:cfg.districtsPerLeague},(_,d)=>({district:d,clubs:g.slice(d*4,d*4+4)}))}))};
 if(!validDistrict4230(teams,layout))throw Error('地区構成異常');
 return layout;
}
function districtIndex4230(teams,layout){
 if(!validDistrict4230(teams,layout))throw Error('地区構成異常');
 const index=Array(teams.length);
 for(const l of layout.leagues)for(const d of l.districts)for(const id of d.clubs)index[id]={league:l.league,district:d.district};
 return index;
}
function districtExpand4230(teams,layout){
 if(teams.length!==24||!validDistrict4230(teams,layout))throw Error('24球団地区制からの仮拡張専用');
 const next=teams.map(t=>({name:t.name,league:t.league}));
 const leagues=layout.leagues.map(l=>({league:l.league,districts:l.districts.map(d=>({district:d.district,clubs:d.clubs.slice()}))}));
 for(const l of leagues){
  const clubs=[];
  for(let i=0;i<4;i++){clubs.push(next.length);next.push({name:'追加候補 '+leagueLabel(l.league)+' '+(i+1),league:l.league});}
  l.districts.push({district:2,clubs});
 }
 const expanded={format:1,teamCount:36,leagues};
 if(!validDistrict4230(next,expanded))throw Error('36球団地区構成異常');
 return {teams:next,layout:expanded};
}

// 4.23.5: season-specific district metadata. Clubs retain their stable array
// indices, and finished seasons retain their own league/district metadata.
function districtRecordLayout4235(teams){
 const cfg=districtRules4230(teams.length),groups=districtGroups4230(teams);
 const layout={format:1,teamCount:teams.length,leagues:groups.map((g,l)=>({league:l,districts:Array.from({length:cfg.districtsPerLeague},(_,d)=>({district:d,clubs:[]}))}))};
 for(const [i,t] of teams.entries()){
  const m=t.district4235;
  if(m?.format!==1||m.seasonGames!==cfg.seasonGames||!Number.isInteger(m.district)||m.district<0||m.district>=cfg.districtsPerLeague)throw Error('年度別地区情報異常');
  layout.leagues[t.league].districts[m.district].clubs.push(i);
 }
 if(!validDistrict4230(teams,layout))throw Error('年度別地区所属異常');
 return layout;
}
function districtRecordTeams4235(teams,layout){
 const index=districtIndex4230(teams,layout),cfg=districtRules4230(teams.length);
 // Copy only team containers. Rosters, identities and completed records are
 // unchanged; the migration result must not edit shared mutable data.
 return teams.map((t,i)=>({...t,district4235:{format:1,district:index[i].district,seasonGames:cfg.seasonGames}}));
}
