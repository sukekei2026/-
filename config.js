const leagueConfig = Object.freeze({leagueCount:2, teamsPerLeague:6, leagueGamesPerOpponent:25, interleagueGamesPerOpponent:3, interleagueStart:45, seasonGames:143, teamNames:Object.freeze(['北都フォックス','青嶺ホークス','東湾セイルズ','中央ライノス','白峰ウルブズ','海峡ドルフィンズ','西都フェニックス','緑川ベアーズ','南海シャークス','山陽ファルコンズ','星浜コメッツ','紅葉スタッグス'])});
const names=leagueConfig.teamNames.slice();
const leagueOf=index=>Math.floor(index/leagueConfig.teamsPerLeague);

// With a season's team array, use its own league membership, never today's layout.
const leagueIndices=(teams)=>Array.isArray(teams)&&teams.length
 ? [...new Set(teams.map((t,i)=>t?teamLeague493(t,i):null).filter(i=>Number.isInteger(i)&&i>=0))].sort((a,b)=>a-b)
 : Array.from({length:leagueConfig.leagueCount},(_,i)=>i);
const leagueLabel=i=>(typeof majorMode42312!=="undefined"&&majorMode42312?["A","B","中央"]:["東","西","中央"])[i]??String(i+1);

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

// 4.23.7: new selectable format catalog, separate from all historical validators.
// These are design rules only; 30-club saves and live simulation are not yet enabled.
const pennantModes4237=Object.freeze({
 japan:Object.freeze({id:'japan',label:'日本版',teamCounts:Object.freeze([12,16,20]),maxTeams:20,leagueCount:2,districtsPerLeague:0,wildcardsPerLeague:0,seasonBase:143}),
 major:Object.freeze({id:'major',label:'メジャー版',teamCounts:Object.freeze([30]),maxTeams:30,leagueCount:2,teamsPerLeague:15,districtsPerLeague:3,teamsPerDistrict:5,seasonGames:162,home:81,away:81,districtGames:52,otherLeagueGames:62,interleagueGames:48,championsPerLeague:3,wildcardsPerLeague:3,byesPerLeague:2,seriesWins:Object.freeze([2,3,4,4])})
});
function modeRules4237(mode,n){
 const r=pennantModes4237[mode];
 if(!r||!r.teamCounts.includes(n))throw Error('新規対応外の球団構成');
 if(mode==='japan')return {...r,teamsPerLeague:n/2,seasonGames:expansionConfig490(n/2).seasonGames};
 return {...r};
}
// Candidate league membership uses fixed club IDs; never interprets an old
// 24-club world's league/district assignments as the new format.
function validMajorLayout4237(teams,layout){
 if(!Array.isArray(teams)||teams.length!==30||layout?.format!==1||layout.mode!=='major'||layout.teamCount!==30||!Array.isArray(layout.leagues)||layout.leagues.length!==2)return false;
 if(teams.some((t,i)=>!t||t.id!==i||typeof t.name!=='string'||!t.name||![0,1].includes(t.league)))return false;
 const seen=new Set();
 for(let l=0;l<2;l++){
  const row=layout.leagues[l];
  if(row?.league!==l||!Array.isArray(row.districts)||row.districts.length!==3)return false;
  for(let d=0;d<3;d++){
   const g=row.districts[d];
   if(g?.district!==d||!Array.isArray(g.clubs)||g.clubs.length!==5)return false;
   for(const id of g.clubs){if(!Number.isInteger(id)||id<0||id>=30||teams[id].league!==l||seen.has(id))return false;seen.add(id);}
  }
 }
 return seen.size===30;
}
function majorLayout4237(teams){
 const layout={format:1,mode:'major',teamCount:30,leagues:[0,1].map(l=>{
  const ids=teams.filter(t=>t.league===l).map(t=>t.id);
  return {league:l,districts:[0,1,2].map(d=>({district:d,clubs:ids.slice(d*5,d*5+5)}))};
 })};
 if(!validMajorLayout4237(teams,layout))throw Error('30球団地区構成異常');
 return layout;
}
function majorPairPlan4237(teams,layout){
 if(!validMajorLayout4237(teams,layout))throw Error('30球団地区構成異常');
 const index=Array(30);
 for(const l of layout.leagues)for(const d of l.districts)d.clubs.forEach((id,i)=>index[id]={league:l.league,district:d.district,position:i});
 // 13 x 4; 7 x 2 (one opponent in each other district), 6 x 8;
 // across leagues, a designated partner gets 6, the other 14 get 3.
 const pairs=Array.from({length:30},(_,a)=>Array.from({length:30},(_,b)=>{
  if(a===b)return 0;const x=index[a],y=index[b];
  if(x.league===y.league)return x.district===y.district?13:x.position===y.position?7:6;
  return x.district===y.district&&x.position===y.position?6:3;
 }));
 return {index,pairs};
}
