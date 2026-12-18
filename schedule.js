// Even-sized leagues; one game per club per round. Existing 12-club ordering preserved.
function schedule(cfg=leagueConfig){
 const {leagueCount:L,teamsPerLeague:N,leagueGamesPerOpponent:R,interleagueGamesPerOpponent:I,interleagueStart:S,seasonGames:T}=cfg;
 if(![L,N,R,I,S,T].every(Number.isInteger)||L<1||N<2||N%2||R<0||I<0||S<0||S>R*(N-1)||T!==R*(N-1)+I*N*(L-1))throw Error('Invalid schedule configuration');
 let out=[],inter=[];
 for(let r=0;r<R;r++){let a=Array.from({length:N},(_,i)=>i);for(let k=0;k<N-1;k++){let games=[];for(let l=0;l<L;l++)for(let j=0;j<N/2;j++){let x=a[j]+l*N,y=a[N-1-j]+l*N;games.push((r+k+j)%2?[y,x]:[x,y]);}out.push(games);a.splice(1,0,a.pop());}}
 if(L===2){for(let r=0;r<I;r++)for(let k=0;k<N;k++){let games=[];for(let j=0;j<N;j++){let x=j,y=N+(j+k)%N;games.push((r+j+k)%2?[y,x]:[x,y]);}inter.push(games);}}
 else if(L>2){const H=N/2;for(let r=0;r<I;r++){let a=Array.from({length:2*L},(_,i)=>i<L?2*i:2*(2*L-1-i)+1);for(let k=0;k<2*L-1;k++){if(k!==0)for(let offset=0;offset<H;offset++){let games=[];for(let j=0;j<L;j++){let g=a[j],h=a[2*L-1-j];for(let p=0;p<H;p++){let x=g*H+p,y=h*H+(p+offset)%H;games.push((r+k+offset+p)%2?[y,x]:[x,y]);}}inter.push(games);}a.splice(1,0,a.pop());}}}
 out.splice(S,0,...inter);return out;
}
