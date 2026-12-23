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
