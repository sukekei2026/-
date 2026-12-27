// Even-sized leagues; one game per club per round. Existing 12-club ordering preserved.
function schedule(cfg=leagueConfig){
 const rounds=rawSchedule41138(cfg);
 if(cfg.leagueCount===2&&cfg.teamsPerLeague===6&&cfg.districtsPerLeague===undefined)balanceLegacy41138(rounds,12);
 return rounds;
}
function rawSchedule41138(cfg){
 if(cfg.districtsPerLeague!==undefined)return districtSchedule(cfg);
 const {leagueCount:L,teamsPerLeague:N,leagueGamesPerOpponent:R,interleagueGamesPerOpponent:I,interleagueStart:S,seasonGames:T}=cfg;
 if(![L,N,R,I,S,T].every(Number.isInteger)||L<1||N<2||N%2||R<0||I<0||S<0||S>R*(N-1)||T!==R*(N-1)+I*N*(L-1))throw Error('Invalid schedule configuration');
 let out=[],inter=[];
 for(let r=0;r<R;r++){let a=Array.from({length:N},(_,i)=>i);for(let k=0;k<N-1;k++){let games=[];for(let l=0;l<L;l++)for(let j=0;j<N/2;j++){let x=a[j]+l*N,y=a[N-1-j]+l*N;games.push((r+k+j)%2?[y,x]:[x,y]);}out.push(games);a.splice(1,0,a.pop());}}
 if(L===2){for(let r=0;r<I;r++)for(let k=0;k<N;k++){let games=[];for(let j=0;j<N;j++){let x=j,y=N+(j+k)%N;games.push((r+j+k)%2?[y,x]:[x,y]);}inter.push(games);}}
 else if(L>2){const H=N/2;for(let r=0;r<I;r++){let a=Array.from({length:2*L},(_,i)=>i<L?2*i:2*(2*L-1-i)+1);for(let k=0;k<2*L-1;k++){if(k!==0)for(let offset=0;offset<H;offset++){let games=[];for(let j=0;j<L;j++){let g=a[j],h=a[2*L-1-j];for(let p=0;p<H;p++){let x=g*H+p,y=h*H+(p+offset)%H;games.push((r+k+offset+p)%2?[y,x]:[x,y]);}}inter.push(games);}a.splice(1,0,a.pop());}}}
 out.splice(S,0,...inter);return out;
}

// Optional district configuration. Existing saves retain the legacy schedule.
function districtSchedule(cfg){
 const {leagueCount:L,teamsPerLeague:N,districtsPerLeague:D,districtGamesPerOpponent:A,leagueGamesPerOpponent:B,interleagueGamesPerOpponent:C,interleagueStart:S,seasonGames:T}=cfg;
 if(![L,N,D,A,B,C,S,T].every(Number.isInteger)||L<1||D<1||N<2||N%D||N/D%2||Math.min(A,B,C,S)<0)throw Error('Invalid district configuration');
 const H=N/D, domestic=A*(H-1)+B*(N-H);
 if(T!==domestic+C*N*(L-1)||S>domestic)throw Error('Invalid district season length');
 const gen=(l,n,r,i)=>schedule({leagueCount:l,teamsPerLeague:n,leagueGamesPerOpponent:r,interleagueGamesPerOpponent:i,interleagueStart:r*(n-1),seasonGames:r*(n-1)+i*n*(l-1)});
 const local=gen(D,H,A,B).map(round=>Array.from({length:L},(_,l)=>round.map(([a,b])=>[a+l*N,b+l*N])).flat());
 const cross=gen(L,N,0,C);local.splice(S,0,...cross);
 // Orient an Euler tour in the multigraph, adding a dummy edge for odd degrees.
 const V=L*N, adj=Array.from({length:V+1},()=>[]), edges=[];
 function add(a,b,game){const id=edges.length;edges.push({a,b,game,used:false});adj[a].push(id);adj[b].push(id);}
 for(const round of local)for(const game of round)add(game[0],game[1],game);
 for(let a=0;a<V;a++)if(adj[a].length%2)add(a,V,null);
 for(let a=0;a<=V;a++){const stack=[a];while(stack.length){const x=stack[stack.length-1];let id;while(adj[x].length){const candidate=adj[x].pop();if(!edges[candidate].used){id=candidate;break;}}if(id===undefined){stack.pop();continue;}const e=edges[id];e.used=true;const y=e.a===x?e.b:e.a;if(e.game){e.game[0]=x;e.game[1]=y;}stack.push(y);}}
 return local;
}

// Expansion-only orientation: Euler traversal balances total home/away games.
function schedule491(cfg){
 const rounds=schedule(cfg);if(cfg.leagueCount===2&&cfg.teamsPerLeague===6&&!cfg.districtsPerLeague)return rounds;
 const n=cfg.leagueCount*cfg.teamsPerLeague,adj=Array.from({length:n+1},()=>[]),edges=[];
 function add(a,b,g){const i=edges.length;edges.push({a,b,g,used:false});adj[a].push(i);adj[b].push(i);}
 for(const round of rounds)for(const g of round)add(g[0],g[1],g);
 for(let i=0;i<n;i++)if(adj[i].length%2)add(i,n,null);
 for(let i=0;i<=n;i++){const stack=[i];while(stack.length){const a=stack.at(-1);let id;while(adj[a].length){const j=adj[a].pop();if(!edges[j].used){id=j;break;}}if(id===undefined){stack.pop();continue;}const e=edges[id];e.used=true;const b=e.a===a?e.b:e.a;if(e.g){e.g[0]=a;e.g[1]=b;}stack.push(b);}}
 return rounds;
}
function interSchedule491(rounds,cfg){const r=rounds||schedule(cfg);let days=0,games=0;for(const round of r){const n=round.filter(([a,b])=>Math.floor(a/cfg.teamsPerLeague)!==Math.floor(b/cfg.teamsPerLeague)).length;if(n)days++;games+=n;}return {days,games};}
function homeAudit491(rounds,n){const h=Array(n).fill(0),a=Array(n).fill(0);for(const round of rounds)for(const [x,y] of round){h[x]++;a[y]++;}return {min:Math.min(...h),max:Math.max(...h),gap:Math.max(...h.map((v,i)=>Math.abs(v-a[i])))};}

// Balance each opponent pair first, then orient the odd residual edges.
function balanceLegacy41138(rounds,n){
 const pairs=new Map(),adj=Array.from({length:n+1},()=>[]),edges=[];
 for(const r of rounds)for(const g of r){const a=Math.min(...g),b=Math.max(...g),k=a+':'+b;if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push(g);}
 function add(a,b,g){const i=edges.length;edges.push({a,b,g,used:false});adj[a].push(i);adj[b].push(i);}
 for(const gs of pairs.values()){const a=gs[0][0],b=gs[0][1];for(let i=0;i+1<gs.length;i+=2){gs[i][0]=a;gs[i][1]=b;gs[i+1][0]=b;gs[i+1][1]=a;}if(gs.length%2)add(a,b,gs.at(-1));}
 for(let i=0;i<n;i++)if(adj[i].length%2)add(i,n,null);
 for(let i=0;i<=n;i++){const stack=[i];while(stack.length){const a=stack.at(-1);let id;while(adj[a].length){const j=adj[a].pop();if(!edges[j].used){id=j;break;}}if(id===undefined){stack.pop();continue;}const e=edges[id];e.used=true;const b=e.a===a?e.b:e.a;if(e.g){e.g[0]=a;e.g[1]=b;}stack.push(b);}}
}

// Map the canonical schedule to stable club indices. This does not reorder teams.
function leagueSchedule4218(teams){
 const {cfg,order}=leagueLayout4218(teams);
 const rounds=cfg.leagueCount===3?schedule(cfg):schedule491(cfg);
 if(cfg.leagueCount===3)balanceLegacy41138(rounds,teams.length);
 const audit=auditSchedule490(cfg,rounds);
 const mapped=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));
 const counts=teams.map(()=>({home:0,away:0,domestic:0,inter:0})),pairs=new Map();
 for(const r of mapped){
  if(new Set(r.flat()).size!==teams.length||r.length!==teams.length/2)throw Error('日別球団対応異常');
  for(const [h,a] of r){
   counts[h].home++;counts[a].away++;
   const k=teamLeague493(teams[h],h)===teamLeague493(teams[a],a)?'domestic':'inter';
   counts[h][k]++;counts[a][k]++;
   const key=Math.min(h,a)+':'+Math.max(h,a),v=pairs.get(key)||[0,0];v[h<a?0:1]++;pairs.set(key,v);
  }
 }
 for(let a=0;a<teams.length;a++)for(let b=a+1;b<teams.length;b++){
  const p=pairs.get(a+':'+b)||[0,0],n=teamLeague493(teams[a],a)===teamLeague493(teams[b],b)?cfg.leagueGamesPerOpponent:cfg.interleagueGamesPerOpponent;
  if(p[0]+p[1]!==n||(cfg.leagueCount===3&&Math.abs(p[0]-p[1])>1))throw Error('球団別対戦数・ホーム配分異常');
 }
 if(counts.some(c=>c.home+c.away!==cfg.seasonGames||c.domestic!==cfg.leagueGamesPerOpponent*(cfg.teamsPerLeague-1)||c.inter!==cfg.interleagueGamesPerOpponent*cfg.teamsPerLeague*(cfg.leagueCount-1)||Math.abs(c.home-c.away)>1))throw Error('球団別年間試合数異常');
 return {cfg,mapped,counts,audit};
}

// 4.23.2: deterministic 162-day candidate. Do not route legacy seasonSchedule4223
// to this until district championship, postseason and save migration are ready.
function districtSchedule4232(teams,layout){
 const cfg=districtRules4230(teams.length),n=teams.length,N=cfg.teamsPerLeague,D=cfg.districtsPerLeague,H=cfg.teamsPerDistrict;
 if(!validDistrict4230(teams,layout))throw Error('地区構成異常');
 const gen=(l,size,R,I)=>rawSchedule41138({leagueCount:l,teamsPerLeague:size,leagueGamesPerOpponent:R,interleagueGamesPerOpponent:I,interleagueStart:R*(size-1),seasonGames:R*(size-1)+I*size*(l-1)});
 // Each factor consists of a full matching (one game for every club).
 const within=gen(3*D,H,cfg.districtGamesPerOpponent,0);
 const between=gen(D,H,0,cfg.leagueGamesPerOpponent).map(round=>Array.from({length:3},(_,l)=>round.map(([h,a])=>[h+l*N,a+l*N])).flat());
 const cross=gen(3,N,0,cfg.interleagueGamesPerOpponent),domestic=[];
 // Spread district and other intraleague days proportionally, rather than a 66-day block.
 let a=0,b=0;const total=within.length+between.length;
 for(let day=0;day<total;day++){
  if(a<within.length&&(b===between.length||a<Math.ceil((day+1)*within.length/total)))domestic.push(within[a++]);
  else domestic.push(between[b++]);
 }
 domestic.splice(cfg.interleagueStart,0,...cross);
 const order=layout.leagues.flatMap(l=>l.districts.flatMap(d=>d.clubs));
 const mapped=domestic.map(r=>r.map(([h,a])=>[order[h],order[a]]));
 // All pair counts are even: alternation guarantees exactly half of each
 // opponent's games at home, also balancing every club's category totals.
 balanceLegacy41138(mapped,n);
 districtVenueSpread4232(mapped,n);
 const audit=auditDistrictSchedule4232(teams,layout,mapped);
 return {cfg,mapped,...audit};
}
// Flip whole opponent pairs only; preserves exact counts while reducing long
// home/away runs. Fixed small number of passes, deterministic, no game RNG.
function districtVenueSpread4232(rounds,n){
 const signs=Array.from({length:n},()=>new Int8Array(rounds.length)),pairs=new Map();
 for(const [day,r] of rounds.entries())for(const g of r){
  const [h,a]=g,lo=Math.min(h,a),hi=Math.max(h,a),key=lo*n+hi;
  signs[h][day]=1;signs[a][day]=-1;
  if(!pairs.has(key))pairs.set(key,{lo,hi,games:[]});pairs.get(key).games.push({day,g});
 }
 const penalty=seq=>{let run=0,last=0,p=0;for(const v of seq){run=v===last?run+1:1;last=v;if(run>3)p+=(run-3)**2;}return p;};
 const scores=signs.map(penalty);
 for(let pass=0;pass<3;pass++){
  let changed=false;
  for(const {lo,hi,games} of pairs.values()){
   for(const {day} of games){signs[lo][day]*=-1;signs[hi][day]*=-1;}
   const a=penalty(signs[lo]),b=penalty(signs[hi]);
   if(a+b<scores[lo]+scores[hi]){scores[lo]=a;scores[hi]=b;changed=true;for(const {g} of games)g.reverse();}
   else for(const {day} of games){signs[lo][day]*=-1;signs[hi][day]*=-1;}
  }
  if(!changed)break;
 }
}
function auditDistrictSchedule4232(teams,layout,rounds){
 const cfg=districtRules4230(teams.length),n=teams.length,index=districtIndex4230(teams,layout);
 const category=(a,b)=>index[a].league!==index[b].league?'inter':index[a].district!==index[b].district?'other':'district';
 const pair=Array.from({length:n},()=>Array(n).fill(0)),counts=Array.from({length:n},()=>({home:0,away:0,district:0,other:0,inter:0,homeDistrict:0,homeOther:0,homeInter:0}));
 const key={district:'homeDistrict',other:'homeOther',inter:'homeInter'},run=Array(n).fill(0),longest=Array(n).fill(0);
 let crossDays=0;
 if(!Array.isArray(rounds)||rounds.length!==cfg.seasonGames)throw Error('162試合日数異常');
 for(const [day,r] of rounds.entries()){
  if(!Array.isArray(r)||r.length!==n/2)throw Error('日別試合数異常');
  const seen=new Set();let cross=0;
  for(const g of r){
   if(!Array.isArray(g)||g.length!==2)throw Error('対戦形式異常');
   const [h,a]=g;
   if(![h,a].every(i=>Number.isInteger(i)&&i>=0&&i<n)||h===a||seen.has(h)||seen.has(a))throw Error('同日重複・球団番号異常');
   seen.add(h);seen.add(a);pair[h][a]++;counts[h].home++;counts[a].away++;
   const k=category(h,a);counts[h][k]++;counts[a][k]++;counts[h][key[k]]++;if(k==='inter')cross++;
   run[h]=run[h]>0?run[h]+1:1;run[a]=run[a]<0?run[a]-1:-1;
   longest[h]=Math.max(longest[h],Math.abs(run[h]));longest[a]=Math.max(longest[a],Math.abs(run[a]));
  }
  if(seen.size!==n)throw Error('未出場球団');
  const expected=day>=cfg.interleagueStart&&day<cfg.interleagueStart+cfg.interleagueGamesPerOpponent*cfg.teamsPerLeague*2;
  if(cross!==(expected?n/2:0))throw Error('交流戦日程異常');
  if(cross)crossDays++;
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  const k=category(a,b),expected=k==='district'?cfg.districtGamesPerOpponent:k==='other'?cfg.leagueGamesPerOpponent:cfg.interleagueGamesPerOpponent;
  if(pair[a][b]!==expected/2||pair[b][a]!==expected/2)throw Error('相手別ホーム・ビジター配分異常');
 }
 const districts=cfg.districtGamesPerOpponent*3,other=cfg.leagueGamesPerOpponent*(cfg.teamsPerLeague-4),inter=cfg.interleagueGamesPerOpponent*cfg.teamsPerLeague*2;
 if(counts.some(c=>c.home!==81||c.away!==81||c.district!==districts||c.other!==other||c.inter!==inter||c.homeDistrict!==districts/2||c.homeOther!==other/2||c.homeInter!==inter/2))throw Error('球団年間配分異常');
 return {counts,audit:{clubs:n,days:rounds.length,games:n*rounds.length/2,crossDays,maxHomeAwayRun:Math.max(...longest)}};
}

// 4.23.9: 30 clubs / odd-sized leagues. Each near-perfect matching leaves
// one (or three/five) clubs per league, paired across the leagues. The
// fourteen nonzero shifts on Z3 x Z5 are used once per club, leaving a
// regular 34-game bipartite remainder (14*2 + 6 designated-rival games).
function majorSchedule4239(teams,layout,year=2027){
 const cfg=modeRules4237('major',30);
 if(!validMajorLayout4237(teams,layout)||!Number.isSafeInteger(year)||year<2027)throw Error('メジャー日程の地区・年度異常');
 const ids=layout.leagues.map(l=>l.districts.flatMap(d=>d.clubs));
 const shifts=[];for(let d=0;d<3;d++)for(let p=0;p<5;p++)if(d||p)shifts.push([d,p]);
 const shift=year%14;shifts.push(...shifts.splice(0,shift));
 const partner=(i,[d,p])=>((Math.floor(i/5)+d)%3)*5+(i%5+p)%5;
 const near=(size,bye)=>Array.from({length:(size-1)/2},(_,j)=>[(bye+j+1)%size,(bye-j-1+size)%size]);
 const full=(a,b)=>[ids[0][a],ids[1][b]];
 const base=[],district=[],other=[],cross=[];
 // 6 repetitions of the 15-club round robin (84 domestic games per club).
 for(let r=0;r<6;r++)for(let k=0;k<15;k++){
  const a=(k+r*4+year%15)%15,b=partner(a,shifts[r]),round=[];
  for(const [l,bye] of [[0,a],[1,b]])for(const [x,y] of near(15,bye))round.push([ids[l][x],ids[l][y]]);
  round.push(full(a,b));base.push(round);
 }
 // 7 extra games per district opponent. Each 5-club group has a bye,
 // three per league; all six byes are paired across leagues.
 for(let r=0;r<7;r++)for(let k=0;k<5;k++){
  const p=(k+2*r+year%5)%5,[dd,dp]=shifts[6+r],q=(p+dp)%5,round=[];
  for(const [l,bye] of [[0,p],[1,q]])for(let d=0;d<3;d++)for(const [x,y] of near(5,bye))round.push([ids[l][d*5+x],ids[l][d*5+y]]);
  for(let d=0;d<3;d++)round.push(full(d*5+p,((d+dd)%3)*5+q));
  district.push(round);
 }
 // One extra game with the corresponding club in each other district.
 // Five disjoint 3-club triangles per league leave five byes to pair.
 for(let k=0;k<3;k++){
  const d=(k+year%3)%3,[dd,dp]=shifts[13],e=(d+dd)%3,round=[];
  for(const [l,bye] of [[0,d],[1,e]])for(let p=0;p<5;p++)for(const [x,y] of near(3,bye))round.push([ids[l][x*5+p],ids[l][y*5+p]]);
  for(let p=0;p<5;p++)round.push(full(d*5+p,e*5+(p+dp)%5));
  other.push(round);
 }
 // The residual cross-league graph has exactly two games per nonzero
 // shift and six per zero shift. Each shift is a full bipartite matching.
 for(let rep=0;rep<2;rep++){
  for(let k=0;k<14;k++){
   if(k%5===0)cross.push(Array.from({length:15},(_,i)=>full(i,i)));
   const sh=shifts[(k+rep*7)%14];cross.push(Array.from({length:15},(_,i)=>full(i,partner(i,sh))));
  }
 }
 // Weighted interleaving avoids long blocks of a single category. The
 // queues are fixed-size, deterministic, and never use game RNG.
 const queues=[base,district,other,cross],done=[0,0,0,0],rounds=[];
 for(let day=0;day<cfg.seasonGames;day++){
  let pick=-1,best=-Infinity;
  for(let k=0;k<queues.length;k++)if(done[k]<queues[k].length){
   const deficit=(day+1)*queues[k].length/cfg.seasonGames-done[k];
   if(deficit>best){best=deficit;pick=k;}
  }
  if(pick<0)throw Error('日程生成不足');
  rounds.push(queues[pick][done[pick]++]);
 }
 // Orient each of the three even-degree category graphs independently:
 // home and away are equal overall AND per category; odd pairs differ by 1.
 const index=majorPairPlan4237(teams,layout).index,cat=(a,b)=>index[a].league!==index[b].league?2:index[a].district===index[b].district?0:1;
 for(let k=0;k<3;k++)balanceLegacy41138(rounds.map(r=>r.filter(([a,b])=>cat(a,b)===k)),30);
 majorVenueSpread4239(rounds,30);
 return {cfg,mapped:rounds,...auditMajorSchedule4239(teams,layout,rounds)};
}
// Swap opposite venues for two occurrences of the SAME pair, preserving
// pair/category/global counts even for odd pair frequencies.
function majorVenueSpread4239(rounds,n){
 const signs=Array.from({length:n},()=>new Int8Array(rounds.length)),pairs=new Map();
 for(const [day,r] of rounds.entries())for(const g of r){
  const [h,a]=g,lo=Math.min(h,a),hi=Math.max(h,a),key=lo*n+hi;
  signs[h][day]=1;signs[a][day]=-1;
  if(!pairs.has(key))pairs.set(key,{lo,hi,games:[]});pairs.get(key).games.push({day,g});
 }
 const penalty=seq=>{let run=0,last=0,p=0;for(const v of seq){run=v===last?run+1:1;last=v;if(run>3)p+=(run-3)**2;}return p;};
 const scores=signs.map(penalty);
 // Only consider games involved in a run of >=4 (or their counterparts).
 const bad=(seq,day)=>{let a=day,b=day;while(a>0&&seq[a-1]===seq[day])a--;while(b+1<seq.length&&seq[b+1]===seq[day])b++;return b-a>=3;};
 for(let pass=0;pass<4;pass++){
  let changed=false;
  for(const {lo,hi,games} of pairs.values())for(let i=0;i<games.length;i++){
   const x=games[i];if(!bad(signs[lo],x.day)&&!bad(signs[hi],x.day))continue;
   for(let j=0;j<games.length;j++){
    const y=games[j];if(x.g[0]===y.g[0])continue;
    for(const id of [lo,hi]){signs[id][x.day]*=-1;signs[id][y.day]*=-1;}
    const a=penalty(signs[lo]),b=penalty(signs[hi]);
    if(a+b<scores[lo]+scores[hi]){scores[lo]=a;scores[hi]=b;x.g.reverse();y.g.reverse();changed=true;break;}
    for(const id of [lo,hi]){signs[id][x.day]*=-1;signs[id][y.day]*=-1;}
   }
  }
  if(!changed)break;
 }
}
function auditMajorSchedule4239(teams,layout,rounds){
 const {index,pairs:expected}=majorPairPlan4237(teams,layout),n=30,cfg=modeRules4237('major',n);
 const counts=Array.from({length:n},()=>({home:0,away:0,district:0,other:0,inter:0,homeDistrict:0,homeOther:0,homeInter:0}));
 const directed=Array.from({length:n},()=>new Uint16Array(n)),run=Array(n).fill(0),lastOpp=Array(n).fill(-1),oppRun=Array(n).fill(0);
 const cats=['district','other','inter'],homes=['homeDistrict','homeOther','homeInter'];
 let crossGames=0,crossOnlyDays=0,minCross=Infinity,maxCross=0,maxHomeAwayRun=0,maxOpponentRun=0;
 if(!Array.isArray(rounds)||rounds.length!==cfg.seasonGames)throw Error('メジャー162試合日数異常');
 for(const r of rounds){
  if(!Array.isArray(r)||r.length!==15)throw Error('日別15試合異常');
  const seen=new Set();let cross=0;
  for(const g of r){
   if(!Array.isArray(g)||g.length!==2)throw Error('対戦形式異常');
   const [h,a]=g;
   if(![h,a].every(i=>Number.isInteger(i)&&i>=0&&i<n)||h===a||seen.has(h)||seen.has(a))throw Error('同日重複・不正球団ID');
   seen.add(h);seen.add(a);directed[h][a]++;
   const k=index[h].league!==index[a].league?2:index[h].district===index[a].district?0:1;
   counts[h].home++;counts[a].away++;
   counts[h][cats[k]]++;counts[a][cats[k]]++;counts[h][homes[k]]++;
   if(k===2)cross++;
   run[h]=run[h]>0?run[h]+1:1;run[a]=run[a]<0?run[a]-1:-1;
   maxHomeAwayRun=Math.max(maxHomeAwayRun,Math.abs(run[h]),Math.abs(run[a]));
   for(const [x,y] of [[h,a],[a,h]]){oppRun[x]=lastOpp[x]===y?oppRun[x]+1:1;lastOpp[x]=y;maxOpponentRun=Math.max(maxOpponentRun,oppRun[x]);}
  }
  if(seen.size!==30||cross<1||cross%2!==1)throw Error('奇数リーグの交流戦日程異常');
  if(cross===15)crossOnlyDays++;crossGames+=cross;minCross=Math.min(minCross,cross);maxCross=Math.max(maxCross,cross);
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  const x=directed[a][b],y=directed[b][a];
  if(x+y!==expected[a][b]||Math.abs(x-y)>1)throw Error('相手別対戦数・ホーム配分異常');
 }
 if(counts.some(c=>c.home!==81||c.away!==81||c.district!==52||c.other!==62||c.inter!==48||c.homeDistrict!==26||c.homeOther!==31||c.homeInter!==24))throw Error('球団別年間対戦配分異常');
 if(crossGames!==720||crossOnlyDays!==34)throw Error('交流戦総数異常');
 return {counts,audit:{clubs:30,days:162,games:2430,crossDays:162,crossOnlyDays,crossGames,minCross,maxCross,maxHomeAwayRun,maxOpponentRun}};
}


// Shared by the restore guard and the read-only release audit.
// Check the saved pairings in place without regenerating legacy schedules.
function scheduleIssue5116(rounds,clubs,days){
 if(!Array.isArray(rounds)||rounds.length!==days)return '公式戦日程は'+days+'試合日分必要です';
 for(let i=0;i<days;i++){
  const games=rounds[i],seen=new Set();
  const where='公式戦日程の第'+(i+1)+'試合日';
  if(!Array.isArray(games)||games.length!==clubs/2)return where+'の試合数が不正です';
  for(const pair of games){
   if(!Array.isArray(pair)||pair.length!==2)return where+'の対戦カードが不正です';
   for(const id of pair){
    if(!Number.isInteger(id)||id<0||id>=clubs)return where+'の球団番号が不正です';
    if(seen.has(id))return where+'に同じ球団が複数回登場します';
    seen.add(id);
   }
  }
 }
 return '';
}
