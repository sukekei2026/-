function farewellSub4132(f,l,used,slot,bases,positions){if(slot<0||used.has(f.p))return false;const old=l[slot];l[slot]=f.p;used.add(f.p);f.p.g++;if(positions[slot]==='DH')f.p.dh244=(f.p.dh244||0)+1;if(bases)for(let i=0;i<bases.length;i++)if(bases[i]===old)bases[i]=f.p;f.done=true;return true;}
const $=id=>document.getElementById(id);let s;const rand=n=>Math.floor(Math.random()*n),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),normal=()=>Array.from({length:6},()=>Math.random()).reduce((a,b)=>a+b,0)-3;const ability=(bias)=>clamp(Math.round(50+normal()*19+bias),1,100);const surn=['高瀬','藤原','神谷','佐伯','小林','松田','山本','黒川','大野','森川','石田','水野','岡崎','三浦','岸本','杉浦','相沢','川瀬','村井','早川','坂口','長谷川','北村','安藤'];const given=['蓮','悠斗','大輝','颯太','直樹','拓海','健太','翔','一樹','陽介','亮','陸','和也','誠','隼人','航','修平','蒼','隆志','駿'];
function create(){let used=new Set();let teams=names.map((name,t)=>{let bias=normal()*5;let players=Array.from({length:30},(_,i)=>{let n;do{n=surn[rand(surn.length)]+' '+given[rand(given.length)]}while(used.has(n));used.add(n);let p=i>=18;let a=Array.from({length:p?7:8},()=>ability(bias));return {id:t*30+i,name:n,age:18+rand(21),pos:p?'投':['捕','一','二','三','遊','左','中','右','外'][i%9],a,est:a.map(x=>clamp(x+rand(15)-7,1,100)),pa:0,ab:0,h:0,hr:0,bb:0,k:0,rbi:0,tb:0,outs:0,er:0,pk:0,pbb:0,ph:0,g:0,w:0,l:0};});return {name,players,w:0,l:0,d:0,rf:0,ra:0};});return {version:1,day:0,club:0,teams,schedule:schedule(),last:[]};}
function save(){persist271();}
function fieldErrorRate(catchSkill,apt){return clamp(.018+(50-catchSkill)*.00024+Math.max(0,85-apt)*.00065,.003,.09);}
function* gameSteps(h,a){const today4155=achievementLive4145?.pair?.[0]===h&&achievementLive4145?.pair?.[1]===a?new Map([h,a].flatMap(i=>s.teams[i].players.map(q=>[q.id,Object.fromEntries(todayKeys4155.map(k=>[k,Number(q[k])||0]))]))):null;ensureExtra();aiBullpen294(s.teams[h]);aiBullpen294(s.teams[a]);let ht=s.teams[h],at=s.teams[a],park441=stadiumFactors441(ht.stadium440||stadiumProfile441(h)),match255=new Map([[ht,matchRoster255(ht,true)],[at,matchRoster255(at,true)]]),runs=[0,0],order=[0,0],line=[at,ht].map(t=>{let p=match255.get(t).filter(x=>x.pos!=="投");return p.slice().sort((a,b)=>b.a[0]+b.a[1]-a.a[0]-a.a[1]).slice(0,9);}),pitch=[ht,at].map(t=>starters249(t)[s.day%starters249(t).length]);[at,ht].forEach((t,i)=>{if(t.order?.length===9){let chosen=t.order.map(id=>match255.get(t).find(p=>p.id===id&&p.pos!=="投"));if(chosen.every(Boolean)&&new Set(chosen).size===9)line[i]=chosen;}});[ht,at].forEach((t,i)=>{let rot=starters249(t).map(p=>p.id);if(rot?.length){let chosen=match255.get(t).find(p=>p.id===rot[s.day%rot.length]&&p.pos==="投");if(chosen)pitch[i]=chosen;}});line=[at,ht].map((t,i)=>choose258(t,line[i],pitch[i],match255.get(t)));let originalStarter4131=[...pitch];let plans452=[at,ht].map(t=>farewellPlans452(t));for(let i=0;i<2;i++){let t=[at,ht][i],r=match255.get(t);for(let f of plans452[i])if(!r.includes(f.p)){let protectedIds=new Set([...line[i].map(p=>p.id),...plans452[i].map(z=>z.p.id),pitch[1-i]?.id]);let j=r.findIndex(p=>!protectedIds.has(p.id)&&(p.pos==="投")===(f.p.pos==="投"));if(j>=0)r.splice(j,1,f.p);else r.push(f.p);}}let pending452=plans452.map(a=>a.map(x=>({...x,done:false}))); for(let i=0;i<2;i++){let t=[at,ht][i];for(let f of pending452[i]){if(f.p.pos!=="投"&&["starter","first"].includes(f.mode)){let j=f.order-1,old=line[i].indexOf(f.p);if(old>=0)[line[i][old],line[i][j]]=[line[i][j],line[i][old]];else line[i][j]=f.p;f.done=true;}else if(f.p.pos==="投"&&["one","inning","normal"].includes(f.mode)&&!pending452[i].some(z=>z!==f&&z.done&&z.p.pos==="投")){pitch[1-i]=f.p;f.done=true;}}}for(let i=0;i<2;i++)for(const f of pending452[i])if(['pinch','runner','defense'].includes(f.mode)){let j=line[i].indexOf(f.p);if(j>=0){let target=slots258([at,ht][i],line[i],pitch[i])[j];let q=match255.get([at,ht][i]).filter(q=>q.pos!=='投'&&!line[i].includes(q)&&!pending452[i].some(z=>z.p===q)).sort((a,b)=>Number(target==='DH'||fit258(b,target))-Number(target==='DH'||fit258(a,target)))[0];if(q)line[i][j]=q;else {f.done=true;f.fallback=true;}}}line.flat().forEach(p=>p.g++);pitch.forEach(p=>p.g++);let defensiveSlots=line.map((l,i)=>slots258(i===0?at:ht,l,pitch[i]));for(let i=0;i<2;i++)for(let f of pending452[i])if(f.done&&!f.fallback&&f.p.pos!=="投"&&f.pos){let j=line[i].indexOf(f.p),k=defensiveSlots[i].indexOf(f.pos);if(j>=0&&k>=0)[defensiveSlots[i][j],defensiveSlots[i][k]]=[defensiveSlots[i][k],defensiveSlots[i][j]];}line.forEach((l,i)=>l.forEach((p,j)=>{if(defensiveSlots[i][j]==='DH')p.dh244=(p.dh244||0)+1;}));for(let t of [ht,at])for(let q of t.players){if(q.statYear275!==s.year){q.statYear275=s.year;q.partial275=s.day>0;for(let k of newKeys275)q[k]=0;}}let appearances266=[[],[]],win266=null,lose266=null;let innings=[],logs=[],used=line.map(l=>new Set(l)),usedP=pitch.map(p=>new Set([p])),work=[0,0],starters=[...pitch],clubs=[at,ht];const note=(side,inn,b,p,event,outs,bases,replaced4153)=>logs.push({inn:inn+1,side,b,p,event,outs,...(replaced4153?{replaced4153}:{}),bases:bases.map(Boolean),runnerNames4152:bases.map(q=>q?q.name:null),sc:0,runs:[...runs]});for(let i=0;i<2;i++)appearances266[i].push({p:pitch[i],entry:0,outs:pitch[i].outs,start:true});for(let inn=0;inn<12;inn++){let scores=[0,0];for(let side=0;side<2;side++){if(inn>=8&&side===1&&runs[1]>runs[0])break;let outs=0,bases=[0,0,0],p=pitch[side];for(let guard=0;outs<3&&guard<80;guard++){let defense=clubs[1-side],attack=clubs[side],policy=attack.tactics||{},dp=defense.tactics||{};let cmd;if(guard===0){for(const f of pending452[1-side])if(!f.done&&f.mode==='defense'&&inn+1>=f.inning){let j=defensiveSlots[1-side].indexOf(f.pos);if(j>=0&&f.pos!=='DH'&&!pending452[1-side].some(z=>z.p===line[1-side][j]&&!z.done) ){const old=line[1-side][j];if(farewellSub4132(f,line[1-side],used[1-side],j,null,defensiveSlots[1-side])){note(side,inn,f.p.name,p.name,'引退試合・守備交代',outs,bases,old.name);logs.at(-1).position4154=f.pos;}}}}for(const f of pending452[side])if(!f.done&&f.mode==='runner'&&inn+1>=f.inning){let j=[...bases].reverse().find(q=>q&&line[side].includes(q)&&!pending452[side].some(z=>z.p===q&&!z.done));if(j&&farewellSub4132(f,line[side],used[side],line[side].indexOf(j),bases,defensiveSlots[side]))note(side,inn,f.p.name,p.name,'引退試合・代走',outs,bases,j.name);}let pf=pending452[1-side].find(f=>f.p===p&&f.done), nextF=pending452[1-side].find(f=>!f.done&&f.p.pos==="投"&&["relief","reliefnormal","closer"].includes(f.mode)&&inn+1>=f.inning&&!usedP[side].has(f.p));let forced452=pf&&(( ["one","relief"].includes(pf.mode)&&work[side]>=1)||(pf.mode==="inning"&&inn>=1));if(nextF||forced452||(outs===0&&bases.every(x=>!x)&&work[side]>0&&guard===0&&switch284(defense,p,inn,runs[1-side]-runs[side],match255.get(defense),usedP[side]))||work[side]>= (usedP[side].size===1? 19+p.a[3]*.20+Math.max(0,(p.a[1]+p.a[2]+p.a[4])/3-70)*.08-(runs[side]>0?2:0)+(dp.relief==='early'?-5:0)-(p.fatigue||0)*.12:6+p.a[3]*.09)|| (usedP[side].size>1&&inn>=8&&work[side]>=5&&Math.abs(runs[0]-runs[1])<=3)){let pool=match255.get(defense).filter(q=>q.pos==='投'&&!usedP[side].has(q)&&!starters249(defense).map(x=>x.id).includes(q.id));pool.sort((a,b)=>(b.a[1]+b.a[2]-(b.fatigue||0)*1.5)-(a.a[1]+a.a[2]-(a.fatigue||0)*1.5));if(!nextF&&!forced452){let fresh=pool.filter(q=>!tired284(q));if(fresh.length)pool=fresh;}if(nextF)pool=[nextF.p];else if(forced452&&originalStarter4131[side]&&!usedP[side].has(originalStarter4131[side])&&match255.get(defense).includes(originalStarter4131[side]))pool=[originalStarter4131[side]];if(forced452&&!pool.length)pool=match255.get(defense).filter(q=>q.pos==="投"&&!usedP[side].has(q));if(pool.length){if(nextF)nextF.done=true;pool.sort((a,b)=>roleScore21(defense,b,inn,runs[1-side]-runs[side])-roleScore21(defense,a,inn,runs[1-side]-runs[side]));p.fatigue=clamp((p.fatigue||0)+work[side]*1.6,0,100);let old=p;let prev=appearances266[side].at(-1);prev.exit=runs[1-side]-runs[side];prev.endOut=old.outs;p=pitch[side]=pool[0];appearances266[side].push({p,entry:runs[1-side]-runs[side],outs:p.outs,start:false,saveChance:runs[1-side]>runs[side]&&(runs[1-side]-runs[side]<=3||runs[1-side]-runs[side]<=bases.filter(Boolean).length+2)});usedP[side].add(p);mark284(p);p.g++;work[side]=0;note(side,inn,old.name,p.name,'投手交代',outs,bases);if(nextF||forced452)logs.at(-1).farewellPitch4154=true;}}let slot=order[side]%9;let current=line[side][slot];let bf=pending452[side].find(f=>!f.done&&f.p.pos!=="投"&&f.mode==="pinch"&&inn+1>=f.inning&&!used[side].has(f.p));let firstF=pending452[side].find(f=>f.p===current&&f.mode==="first"&&f.batted);if(bf||firstF){let q=bf?.p||match255.get(attack).find(q=>q.pos!=="投"&&!used[side].has(q)&&!pending452[side].some(f=>f.p===q&&!f.done)&&(q.pos===defensiveSlots[side][slot]||q.extra?.apt?.[defensiveSlots[side][slot]]>0||defensiveSlots[side][slot]==="DH"));if(q){line[side][slot]=q;used[side].add(q);q.g++;if(bf)bf.done=true;note(side,inn,q.name,p.name,bf?"引退試合・代打":"引退試合・交代",outs,bases,current.name);}}else if(!pending452[side].some(f=>f.p===current)&&inn>=6&&Math.abs(runs[0]-runs[1])<=3&&policy.sub!=='off'){let pool=match255.get(attack).filter(q=>q.pos!=='投'&&!used[side].has(q)&&!pending452[side].some(f=>f.p===q&&!f.done)&&(defensiveSlots[side][slot]==='DH'||q.pos===defensiveSlots[side][slot]||q.extra?.apt?.[defensiveSlots[side][slot]]>0)).sort((a,b)=>b.a[0]+b.a[1]-a.a[0]-a.a[1]);if(pool.length&&pool[0].a[0]+pool[0].a[1]-(pool[0].fatigue||0)*.3>current.a[0]+current.a[1]-(current.fatigue||0)*.3+12){let q=pool[0];line[side][slot]=q;used[side].add(q);q.g++;if(defensiveSlots[side][slot]==='DH')q.dh244=(q.dh244||0)+1;note(side,inn,q.name,p.name,'代打',outs,bases,current.name);}}cmd=yield {inn:inn+1,side,outs,bases:bases.map(Boolean),runnerNames4152:bases.map(q=>q?q.name:null),runs:[...runs],logs,batter:line[side][slot].name,batterId:line[side][slot].id,batterOrder4151:slot+1,nextBatter4151:line[side][(slot+1)%9]?.name,nextOrder4151:(slot+1)%9+1,pitcherId:p.id,pitcher:p.name,pitcherFaced4150:work[side],...(today4155?{todayBat4155:todayDelta4155(line[side][slot],today4155),todayPitch4155:todayDelta4155(p,today4155)}:{}),runnerIds:bases.map(q=>q?q.id:null)};let catcher=line[1-side].find((q,i)=>defensiveSlots[1-side][i]==='捕')||line[1-side][0];let runner=bases[0];if(runner&&!bases[1]&&(cmd==='steal'||Math.random()<clamp((policy.steal==='high'?.13:policy.steal==='low'?.015:.055)+(runner.a[3]+runner.a[4]-100)*.001+Math.max(0,runner.a[3]-55)*.0012+Math.pow(Math.max(0,runner.a[3]-65)/35,2)*.23*(policy.steal==='low'?.35:1),.005,.40))){let ok=Math.random()<clamp(.70+(runner.a[3]+runner.a[4]-catcher.a[5]-p.a[6])*.004-(catcher.a[5]-50)*.0008,.35,.92);catcher.ca275++;if(!ok)catcher.cc275++;let key=ok?'sb':'cs';runner[key]=(runner[key]||0)+1;bases[0]=0;if(ok)bases[1]=runner;else{outs++;p.outs++;}logs.push({inn:inn+1,side,b:runner.name,p:p.name,event:ok?'盗塁成功':'盗塁失敗',outs,bases:bases.map(Boolean),runnerNames4152:bases.map(q=>q?q.name:null),sc:0,runs:[...runs]});if(!ok){catcher.as275++;let f=line[1-side].find((q,i)=>['二','遊'].includes(defensiveSlots[1-side][i]));if(f)f.po275++;}if(outs>=3)break;}let b=line[side][order[side]++%9];for(let f of pending452[side])if(f.p===b)f.batted=true;let x=b.a.map(v=>v+(b.form||0)-(b.fatigue||0)*.12),y=p.a.map(v=>v+(p.form||0)-(p.fatigue||0)*.12);x[2]+=(b.extra?.skills?.['選球眼']||0)*2;y[2]+=(p.extra?.skills?.['制球安定']||0)*2;let pitches=Object.values(p.extra?.pitches||{});if(pitches.length)y[1]+=(Math.max(...pitches)-50)*.12;let quality=50+(y[1]*.45+y[2]*.30+y[4]*.25+(y[0]-50)*.55-50)*.88, fielders=line[1-side].filter((q,i)=>defensiveSlots[1-side][i]!=='DH'), defenseSkill=fielders.reduce((v,q)=>v+(q.a[6]+q.a[7])/2,0)/Math.max(1,fielders.length), k=clamp(.195+(quality-x[0])*.0023,.07,.40),bb=clamp(.078+(x[2]-y[1])*.0011,.022,.15),hr=clamp((.021+(x[1]-quality)*.00070+Math.max(0,x[1]-65)*.00065)*park441.hr,.002,.075),hit=clamp(.207+(x[0]-quality)*.00180+Math.max(0,quality-75)*.0004-(defenseSkill-50)*.0007+Math.max(0,-(p.form||0)-4)*.002+Math.max(0,work[side]-28)*.0007,.075,.32);let r=Math.random(),sc=0,event="凡退";b.pa++;work[side]++;let bunt=outs<2&&bases[0]&&!bases[2]&&(cmd==='bunt'||Math.abs(runs[0]-runs[1])<=2)&&(cmd==='bunt'||(inn>=4&&Math.random()<(policy.bunt==='high'?.18:policy.bunt==='low'?0:.045)));let intentional=cmd==='walk'||inn>=7&&outs===2&&!bases[0]&&bases[1]&&Math.abs(runs[0]-runs[1])<=1&&x[1]>65&&Math.random()<.18;if(bunt){let first=line[1-side].find((q,i)=>defensiveSlots[1-side][i]==='一')||catcher;first.po275++;if(first!==p)p.as275++;if(Math.random()<.78){bases[2]=bases[1];bases[1]=bases[0];bases[0]=0;b.sh=(b.sh||0)+1;event='犠牲バント';}else{b.ab++;event='バント失敗';}outs++;p.outs++;}else if(r<bb||intentional){let dead=!intentional&&r<Math.min(bb,clamp(.006+(50-y[1])*.00008,.002,.012));event=intentional?"敬遠":dead?"死球":"四球";if(dead){b.hbp=(b.hbp||0)+1;p.phbp=(p.phbp||0)+1;}else{b.bb++;p.pbb++;}if(bases[0]&&bases[1]&&bases[2])sc++;if(bases[0]&&bases[1])bases[2]=bases[1];if(bases[0])bases[1]=bases[0];bases[0]=b;}else{b.ab++;if(r<bb+k){event="三振";b.k++;p.pk++;catcher.po275++;outs++;p.outs++;}else if(r<bb+k+hr+hit){b.h++;p.ph++;let n=4;if(r>=bb+k+hr){const extraRoll=Math.random(),triple=clamp(.012*park441.triple*(.35+clamp(x[3],0,100)*.014),.003,.035);n=extraRoll<triple?3:extraRoll<triple+clamp((.19+(x[1]-50)*.0012)*park441.double,.10,.30)?2:1;}event=n===4?"本塁打":n===3?"三塁打":n===2?"二塁打":"安打";b.tb+=n;if(n===4)b.hr++;for(let i=2;i>=0;i--)if(bases[i]){let q=bases[i];bases[i]=0;let dest=i+n;if(n<4&&dest<3&&!bases[dest+1]&&Math.random()<clamp(.15+(q.a[3]-50)*.005+(q.a[4]-50)*.003,.02,.48))dest++;if(dest>=3)sc++;else bases[dest]=q;}if(n===4)sc++;else bases[n-1]=b;}else{let fieldIndices=defensiveSlots[1-side].map((v,i)=>v==='DH'?-1:i).filter(i=>i>=0),fi=fieldIndices[rand(fieldIndices.length)],f=line[1-side][fi],pitchField=Math.random()<.055;if(pitchField)f=p;let err=pitchField?.018:clamp(fieldErrorRate(f.a[7],f.extra?.apt?.[defensiveSlots[1-side][fi]]??0)*(1+(50-f.a[6])*.004)*({捕:1.05,遊:1.10,二:1.04,一:.90,三:1.03,左:.96,中:.96,右:.96}[defensiveSlots[1-side][fi]]||1),.002,.12);let ds=field22(f,pitchField?'投':defensiveSlots[1-side][fi]);ds.ch++;if(Math.random()<err){ds.e++;event='失策';f.errors=(f.errors||0)+1;f.e=(f.e||0)+1;if(bases[0]&&bases[1]&&bases[2])sc++;if(bases[0]&&bases[1])bases[2]=bases[1];if(bases[0])bases[1]=bases[0];bases[0]=b;}else if(bases[0]&&outs<2&&Math.random()<clamp(.18+((f.a[6]||50)-x[3])*.003,.05,.35)){event='併殺打';f.as275++;let mid=line[1-side].find((q,i)=>['二','遊'].includes(defensiveSlots[1-side][i])&&q!==f)||f;mid.po275++;let first=line[1-side].find((q,i)=>defensiveSlots[1-side][i]==='一')||f;first.po275++;if(mid!==first)mid.as275++;bases[0]=0;outs+=2;p.outs+=2;b.dp=(b.dp||0)+1;}else if(bases[2]&&outs<2&&Math.random()<clamp(.22+(bases[2].a[3]-(f.a[5]||50))*.003,.05,.45)){event='犠牲フライ';f.po275++;bases[2]=0;sc++;outs++;p.outs++;b.ab--;b.sf=(b.sf||0)+1;}else{if(pitchField||['一','二','三','遊'].includes(defensiveSlots[1-side][fi])){let first=line[1-side].find((q,i)=>defensiveSlots[1-side][i]==='一')||f;if(first!==f)f.as275++;first.po275++;}else f.po275++;outs++;p.outs++;}}}if(event!=='失策')b.rbi+=sc;p.er+=event==='失策'?0:sc;let beforeLead=runs[side]-runs[1-side];runs[side]+=sc;if(runs[side]>=runs[1-side])appearances266[side].at(-1).lostLead=true;if(beforeLead<=0&&runs[side]>runs[1-side]){win266=pitch[1-side];lose266=p;}scores[side]+=sc;logs.push({inn:inn+1,side,b:b.name,bid:b.id,batOrder461:(order[side]-1)%9+1,p:p.name,pid:p.id,event,hrNo:event==='本塁打'?b.hr:null,outs,bases:bases.map(Boolean),runnerNames4152:bases.map(q=>q?q.name:null),sc,runs:[...runs]});let ff=pending452[side].find(f=>f.p===b&&f.mode==="first");if(ff){let j=line[side].indexOf(b),q=match255.get(attack).find(q=>q.pos!=="投"&&!used[side].has(q)&&!pending452[side].some(f=>f.p===q&&!f.done)&&(q.pos===defensiveSlots[side][j]||q.extra?.apt?.[defensiveSlots[side][j]]>0||defensiveSlots[side][j]==="DH"));if(q){line[side][j]=q;used[side].add(q);q.g++;note(side,inn,q.name,p.name,"引退試合・交代",outs,bases,b.name);}}if(inn>=8&&side===1&&runs[1]>runs[0])break;}}innings.push(scores);if(inn>=8&&runs[0]!==runs[1])break;}used.forEach(set=>set.forEach(p=>p.fatigue=clamp((p.fatigue||0)+8,0,100)));pitch.forEach((p,i)=>p.fatigue=clamp((p.fatigue||0)+work[i]*1.6,0,100));let [ar,hr]=runs;ht.rf+=hr;ht.ra+=ar;at.rf+=ar;at.ra+=hr;if(hr>ar){ht.w++;at.l++;}else if(ar>hr){at.w++;ht.l++;}else{ht.d++;at.d++;}if(hr!==ar){let wi=hr>ar?0:1,li=1-wi,apps=appearances266[wi],winner=apps.find(x=>x.p===win266)||apps[0];if(winner.start&&winner.p.outs-winner.outs<15&&apps.length>1)winner=apps.slice(1).sort((a,b)=>(b.endOut??b.p.outs)-b.outs-((a.endOut??a.p.outs)-a.outs))[0];win266=winner.p;winner.p.w++;if(!winner.start){winner.p.rw=(winner.p.rw||0)+1;winner.p.hp=(winner.p.hp||0)+1;}let loser=appearances266[li].find(x=>x.p===lose266)||appearances266[li][0];loser.p.l++;let last=apps.at(-1);if(!last.start&&last!==winner&&last.p.outs>last.outs&&(last.saveChance||last.p.outs-last.outs>=9))last.p.sv=(last.p.sv||0)+1;}for(let i=0;i<2;i++){let apps=appearances266[i];for(let q of apps.slice(0,-1)){if(!q.start&&q.saveChance&&!q.lostLead&&q.exit>0&&q.endOut>q.outs&&q.p!==win266){q.p.hd=(q.p.hd||0)+1;q.p.hp=(q.p.hp||0)+1;}}}for(let i=0;i<2;i++)if(usedP[i].size===1){starters[i].cg275++;if(runs[i]===0&&runs[1-i]>0)starters[i].sho275++;}if(s.day<s.schedule.length)for(const set of usedP)for(const p of set)p.lastAppearance4120={year:s.year,day:s.day+1};return {h,a,hr,ar,innings,logs,pitchOrder4121:appearances266.map(rows=>rows.map(x=>x.p.id)), farewell452:pending452.flat().map(f=>({id:f.p.id,name:f.p.name,mode:f.mode,appeared:f.done&&!f.fallback,actualMode:f.fallback?"starter":f.done?f.mode:null}))};}
function game(h,a){ensureFarm();let it=gameSteps(h,a),r=it.next();while(!r.done)r=it.next();return r.value;}
function advance(n){sync221();if(live)return;if(n>0&&!lockClub())return;for(let i=0;i<n&&s.day<seasonLength493(s.teams);i++){regularDay41110();}save();render();}function pct(t){return t.w+t.l?t.w/(t.w+t.l):0}function rate(x,y){return y?(x/y).toFixed(3).replace(/^0/,''):'—'}function rankBadge(v){if(!Number.isFinite(v))return '<span class="abilityUnknown4171">—</span>';return `<span class="rank r${rank(v)}">${rank(v)}${v}</span>`}function rank(x){return x>=90?'S':x>=80?'A':x>=70?'B':x>=60?'C':x>=50?'D':x>=40?'E':x>=20?'F':'G'}function render(){ensureFarm();ensureYear();ensureGrowth();ensureExtra();renderGrowth(); $('status').textContent=`${s.year||2027}年 / ${s.day} / ${seasonLength493(s.teams)} 試合日 · ${s.teams[s.club].name}`;$('club').value=s.club;$('club').disabled=!!s.clubLocked;$('results').innerHTML=s.last.length?s.last.map(g=>`<div class="${g.h===s.club||g.a===s.club?'own':''}" style="padding:8px">${names[g.a]} ${g.ar} − ${g.hr} ${names[g.h]}${g.h===s.club||g.a===s.club?`<details><summary>イニング詳細</summary>${g.innings.map((x,i)=>`${i+1}回 ${x[0]}:${x[1]}`).join(' / ')}</div>`:''}</div>`).join(''):'まだ試合はありません';$('standings').innerHTML=leagueIndices(s.teams).map(l=>`<h3>${leagueLabel(l)}リーグ</h3><div class="scroll"><table><tr><th>球団</th><th>勝</th><th>敗</th><th>分</th><th>勝率</th><th>ゲーム差</th></tr>${rankTeams4119(s.teams,l).map(x=>x.t).map((t,i,ranked)=>`<tr class="${t===s.teams[s.club]?'own':''}"><td>${i+1} ${t.name}</td><td>${t.w}</td><td>${t.l}</td><td>${t.d}</td><td>${rate(t.w,t.w+t.l)}</td><td>${i?(((gb275==='prev'?ranked[i-1]:ranked[0]).w-t.w+t.l-(gb275==='prev'?ranked[i-1]:ranked[0]).l)/2).toFixed(1):"―"}</td></tr>`).join('')}</table></div>`).join('');document.querySelectorAll('button[onclick^="advance"]').forEach(b=>b.disabled=s.day>=seasonLength493(s.teams));renderPlayers();renderExtra();renderOffseason();refreshRecords();renderFarm();renderMarket();renderEconomy();}
function renderPlayers(){let t=+$('viewClub').value,p=$('kind').value==='p';let rows=s.teams[t].players.filter(x=>(x.pos==='投')===p&&($('rosterFilter').value==='all'||!!x.farm===($('rosterFilter').value==='farm'))).sort((a,b)=>p?b.outs-a.outs:b.pa-a.pa);$('players').innerHTML=`<table><tr><th>選手</th><th>年齢</th><th>主守備</th><th>副守備</th>${(p?['球速','球威','制球','スタミナ','変化球','登板','勝','敗','防御率','奪三振','WHIP']:['ミート','パワー','走力','肩力','守備','捕球','試合','打率','本塁打','打点','盗塁','盗塁死','失策','OPS']).map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(x=>{let a=t===s.club?x.a:x.est;let stats=p?[x.g,x.w,x.l,x.outs?(x.er*27/x.outs).toFixed(2):'—',x.pk,x.outs?((x.ph+x.pbb)*3/x.outs).toFixed(2):'—']:[x.g,rate(x.h,x.ab),x.hr,x.rbi,x.sb||0,x.cs||0,x.errors||0,x.ab?((x.h+x.bb)/(x.ab+x.bb+(x.sf||0))+x.tb/x.ab).toFixed(3):'—'];return `<tr><td><button onclick="detail(${x.id})">${x.name}</button></td><td>${x.age}</td><td>${x.pos}</td><td>${sub241(x)}</td>${indices221(x).map(i=>`<td>${value221(x,i,a[i])}</td>`).join('')}${stats.map(v=>`<td>${v}</td>`).join('')}</tr>`}).join('')}</table>`;}
function resetGame(){if(!live&&confirm('現在の世界を消して新規開始しますか？')){blocked271=false;s=create();s.clubLocked=false;$('viewClub').value=0;save();render();}}function exportSave(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='baseball-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}function valid(x){return x?.version===1&&Array.isArray(x.teams)&&x.teams.length===names.length&&x.teams.every(t=>Array.isArray(t.players)&&t.players.length>=14&&t.players.length<=70)&&Number.isInteger(x.day)&&x.day>=0&&x.day<=143&&x.schedule?.length===143}function init(){s=loaded271;if(!valid(s)){s=create();s.clubLocked=false;}else{s.clubLocked??=true;}for(let id of ['club','viewClub'])$(id).innerHTML=names.map((n,i)=>`<option value="${i}">${n}</option>`).join('');$('viewClub').value=s.club;$('club').onchange=()=>{if(s.clubLocked){$('club').value=s.club;return;}s.club=+$('club').value;$('viewClub').value=s.club;save();render()};$('viewClub').onchange=renderPlayers;$('kind').onchange=renderPlayers;$('restore').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!valid(x))throw Error();if(confirm('現在の世界を上書きしますか？')){blocked271=false;s=x;s.clubLocked??=true;save();render();}}catch(e){alert('読み込みできません')}};render();}
const tabPanelIds41931=['home','games41931','standings41931','players41931','usage','records41931'];
let currentTab=0;function tab(i){if(!Number.isInteger(i)||!tabPanelIds41931[i])return;currentTab=i;tabPanelIds41931.forEach((id,j)=>{const e=$(id);if(e)e.hidden=j!==i;});document.querySelectorAll('#tabs button').forEach((b,j)=>b.classList.toggle('active',i===j));}
function renderExtra(){let t=s.teams[s.club];$('tactics').innerHTML=[['steal','盗塁',[['low','控えめ'],['normal','標準'],['high','積極的']]],['bunt','バント',[['low','控えめ'],['normal','標準'],['high','積極的']]],['relief','継投',[['normal','標準'],['early','早め']]],['sub','代打',[['normal','自動'],['off','なし']]]].map(([k,label,opts])=>`<label class="pick">${label}<select onchange="changeTactic('${k}',this.value)">${opts.map(([v,n])=>`<option value="${v}" ${(t.tactics?.[k]||'normal')===v?'selected':''}>${n}</option>`).join('')}</select></label>`).join('');let next=s.schedule[s.day]?.find(g=>g.includes(s.club));$('overview').innerHTML=`<h2>${t.name}</h2><p>${t.w}勝 ${t.l}敗 ${t.d}分　勝率 ${rate(t.w,t.w+t.l)}</p><p>次の対戦：${next?names[next.find(x=>x!==s.club)]:'シーズン終了'}</p>`;let bat=available(t).filter(p=>p.pos!=='投'),pit=available(t).filter(p=>p.pos==='投');let defaultOrder=['捕','一','二','三','遊','左','中','右','外'].map(pos=>bat.filter(p=>p.pos===pos).sort((a,b)=>b.a[0]+b.a[1]-a.a[0]-a.a[1])[0]?.id).filter(id=>id!=null);let opts=(ps,id)=>ps.map(p=>`<option value="${p.id}" ${p.id===id?'selected':''}>${p.name} (${p.pos}) 疲労${p.fatigue||0}</option>`).join('');$('lineup').innerHTML=(t.order?.length===9?choose258(t,[],null,matchRoster255(t)).map(p=>p.id):defaultOrder).map((id,i)=>`<label class="pick">${i+1}番<select class="batpick">${opts(bat,id)}</select></label>`).join('');$('rotation').innerHTML=(t.rotation?.length===6&&t.rotation.every(id=>pit.some(p=>p.id===id))?t.rotation:starters249(t).map(p=>p.id)).map((id,i)=>`<label class="pick">${i+1}<select class="pitpick">${opts(pit,id)}</select></label>`).join('');let g=s.last.find(g=>g.h===s.club||g.a===s.club);if(g){$('results').innerHTML='<button onclick="replayStart()">結果を隠して再観戦</button>'+'<h3>他球団の結果</h3>'+$('results').innerHTML;}tab(currentTab);}
function changeTactic(k,v){let t=s.teams[s.club];(t.tactics??={})[k]=v;save();}function setUsage(){let a=[...document.querySelectorAll('.batpick')].map(x=>+x.value),b=[...document.querySelectorAll('.pitpick')].map(x=>+x.value);if(new Set(a).size!==9||new Set(b).size!==b.length){alert('同じ選手を重複して選択できません');return;}s.teams[s.club].order=a;s.teams[s.club].rotation=b;save();alert('起用を保存しました');}function autoUsage(){delete s.teams[s.club].order;delete s.teams[s.club].rotation;save();render();}function detail(id){let p=s.teams.flatMap(t=>t.players).find(p=>p.id===id),own=s.teams[s.club].players.includes(p),labels=abilityLabels(p);$('playerDetail').innerHTML=`<div style="background:#eef3f0;padding:12px;border-radius:10px"><button onclick="$('playerDetail').innerHTML=''">閉じる</button><h3>${p.name} ${p.age}歳 ${p.pos}</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${(own?p.a:p.est).map((v,i)=>`<div>${labels[i]} <b>${rankBadge(v)}</b></div>`).join('')}</div>${own?`<p>疲労 ${p.fatigue||0} / 調子 ${p.form||0}</p><label>育成方針 <select onchange="setTraining(${id},this.value)"><option value="auto">自動</option>${indices221(p).map(i=>`<option value="${i}" ${p.training===String(i)?'selected':''}>${labels[i]}</option>`).join('')}</select></label>`:'<p>推定能力</p>'}</div>`;$('playerDetail').scrollIntoView({block:'nearest'});}

let live=null,timer=null,replay=null;
function watchStart(){ensureFarm();if(live||s.day>=seasonLength493(s.teams))return;if(!lockClub())return;stopWatch();replay=null;let original=JSON.stringify(s);prepareDay41111();let pair=s.schedule[s.day].find(g=>g.includes(s.club));let it=gameSteps(...pair);live={it,pair,original,frame:it.next().value};tab(1);lockWatch(true);drawWatch();}
function lockWatch(on){document.querySelectorAll('#mainControls41931 button, #guide4190 button, #club,#restore,#tabs button').forEach(b=>b.disabled=on);}
function stopWatch(){clearInterval(timer);timer=null;}
function finishWatch(g){sync221();stopWatch();let pair=live.pair;finishWatchedDay41111(pair,g);live=null;lockWatch(false);save();render();}
function stepWatch(cmd){if(cmd)return;if(live){let f=live.frame;if(cmd){let own=(f.side?live.pair[0]:live.pair[1])===s.club;let allowed=cmd==='walk'?!own:own&&(cmd==='steal'?f.bases[0]&&!f.bases[1]:f.outs<2&&f.bases[0]&&!f.bases[2]);if(!allowed||(s.interventions||0)>=20)return;s.interventions=(s.interventions||0)+1;}let r=live.it.next(cmd);if(r.done){finishWatch(r.value);return;}live.frame=r.value;drawWatch();}else if(replay){replay.i++;if(replay.i>replay.g.logs.length){stopWatch();replay=null;render();return;}drawWatch();}}
function replayStart(){if(live)return;stopWatch();let g=s.last.find(g=>g.h===s.club||g.a===s.club);if(!g?.logs?.length)return;replay={g,i:0};tab(1);drawWatch();}
function autoWatch(ms){stopWatch();timer=setInterval(()=>stepWatch(),ms);}
function skipWatch(){stopWatch();if(live){let r=live.it.next();while(!r.done)r=live.it.next();finishWatch(r.value);}else{replay=null;render();}}
function inningWatch(){stopWatch();if(live){let f=live.frame;while(live&&live.frame.inn===f.inn&&live.frame.side===f.side)stepWatch();}else if(replay){let f=replay.g.logs[replay.i];while(replay&&f&&replay.g.logs[replay.i]?.inn===f.inn&&replay.g.logs[replay.i]?.side===f.side)stepWatch();}}
function drawWatch(){let f=live?live.frame:replay.g.logs[replay.i-1]||{inn:1,side:0,outs:0,bases:[false,false,false],runs:[0,0]},pair=live?live.pair:[replay.g.h,replay.g.a],logs=live?f.logs:replay.g.logs.slice(0,replay.i);let own=(f.side?pair[0]:pair[1])===s.club;let left=20-(s.interventions||0);$('results').innerHTML=`<div class="score watchSituation4156" style="position:sticky;top:48px;z-index:2;text-align:center"><small style="color:white">${f.inn}回${f.side?'裏':'表'} · ${f.outs}アウト</small><h2>${escape252(watchTeamName4216(pair[1]))} ${f.runs[0]} − ${f.runs[1]} ${escape252(watchTeamName4216(pair[0]))}</h2>${[1,2,0].map(j=>`<i class="diamond ${f.bases[j]?'filled':''}"></i>`).join('')}<p class="watchBatter4151">${live&&f.batter?'現在の打者：'+(f.batterOrder4151?f.batterOrder4151+'番 ':'')+escape252(f.batter):!live&&f.b?'直前のプレー：'+escape252(f.b):''}</p>${live&&f.nextBatter4151?`<p class="watchNext4151">次の打者（予定）：${f.nextOrder4151}番 ${escape252(f.nextBatter4151)}</p>`:''}</div><div class="watchControls4156"><button class="primary" onclick="stopWatch();stepWatch()">次のプレー</button><button onclick="autoWatch(900)">通常</button><button onclick="autoWatch(150)">高速</button><button onclick="stopWatch()">一時停止</button><button onclick="inningWatch()">半イニング送り</button><button onclick="skipWatch()">結果へ</button></div>${live?`<button onclick="cancelWatch()">観戦を取り消す</button>`:'<p>再観戦</p>'}<div>${logs.slice().reverse().map(x=>`<div class="play ${x.sc?'run':''}"><span>${x.inn}回${x.side?'裏':'表'}<br>${x.b}</span><b class="event ${/本塁打/.test(x.event)?'homer':/安打|塁打/.test(x.event)?'hit':/四球|死球|敬遠|成功/.test(x.event)?'safe':'out'}">${x.event}${x.sc?' +'+x.sc+'点':''}</b><span>${x.runs.join(' − ')}</span></div>`).join('')}</div>`;}
function cancelWatch(){if(!live||!confirm('この試合を開始前に戻しますか？'))return;stopWatch();s=JSON.parse(live.original);live=null;lockWatch(false);render();}
function abilityLabels(p){return p.pos==='投'?['球速','球威','制球','スタミナ','変化球総合','緩急','クイック']:['ミート','パワー','選球眼','走力','走塁','肩力','守備力','捕球'];}
function ensureGrowth(){s.growthReport??=[];for(const t of s.teams)for(const p of t.players){if(p.dev)continue;let peak=25+rand(9);p.dev={peak,rate:.65+Math.random()*.7,decline:.65+Math.random()*.7,cap:p.a.map(v=>Math.min(100,v+5+rand(26))),raw:[...p.a],offset:p.est.map((v,i)=>v-p.a[i]),base:[...p.a],lastG:p.g||0,burst:0};p.training='auto';}}
function setTraining(id,v){let p=s.teams[s.club].players.find(q=>q.id===id);if(p){p.training=v;save();}}
function developDay(){sync221();ensureGrowth();ensureEconomy();for(const t of s.teams)for(const p of t.players){let d=p.dev,played=p.g>d.lastG||p.farmPlayed;d.lastG=p.g;let focus=p.training==='auto'?d.raw.indexOf(Math.min(...d.raw)):+p.training; if(Math.random()<(p.age<=23?.00022:p.age<=27?.00015:.00006)&&p.age<30){d.burst=25;if(t===s.teams[s.club])s.growthReport.unshift({day:s.day,id:p.id,text:p.name+'：急成長の兆し'});}const curve=growthCurve424(p,p.age+s.day/(districtTrialWorld4236(s)?162:143));for(let i=0;i<p.a.length;i++){let physical=p.pos==='投'?[0,1,3,6].includes(i):[1,3,4,5].includes(i);let gain=curve.gain*d.rate;gain*= (p.injury?0.2:1)*(played?1.25:1)*(i===focus?1.65:1)*(d.burst?2.5:1);gain*=Math.max(.15,1-(p.fatigue||0)/125)*(1+(t.econ.coach-50)*.002+(facilityLevel287(t,p)-1)*.025);gain*=.85*coachFactor444(t,p,i)*Math.max(.25,1-Math.max(0,d.raw[i]-65)*.018);let loss=(physical?curve.physical:curve.technical)*d.decline*coachLoss444(t,p);d.raw[i]=clamp(d.raw[i]+gain-loss,1,d.cap[i]);p.a[i]=Math.round(d.raw[i]);p.est[i]=clamp(p.a[i]+d.offset[i],1,100);}if(d.burst)d.burst--;if(s.day%28===0||s.day===seasonLength493(s.teams)){let changes=p.a.map((v,i)=>v-d.base[i]);if(t===s.teams[s.club]&&indices221(p).some(i=>changes[i]))s.growthReport.unshift({day:s.day,id:p.id,text:p.name+'：'+changes.map((v,i)=>v&&indices221(p).includes(i)?abilityLabels(p)[i]+(v>0?'+':'')+v:'').filter(Boolean).join(' / ')});d.base=[...p.a];}}s.growthReport=s.growthReport.slice(0,150);}
function renderGrowth(){let e=$('growthReport');if(!e)return;let rows=s.growthReport.filter(r=>s.teams[s.club].players.some(p=>p.id===r.id));e.innerHTML=rows.length?rows.slice(0,40).map(r=>`<p><small>${r.day}試合日</small> ${r.text}</p>`).join(''):'<p>28試合日ごとに能力変化を報告します。</p>';}

const statKeys='pa ab h hr bb k rbi tb outs er pk pbb ph g w l sb cs e sf sh hbp phbp sv hd rw hp'.split(' ');
function ensureYear(){s.year??=2027;s.history??=[];s.retired??=[];s.nextId??=Math.max(...s.teams.flatMap(t=>t.players.map(p=>p.id)))+1;s.offNews??=[];}
function prospect(pos){let age=[18,22,24][rand(3)],a=Array.from({length:pos==='投'?7:8},()=>ability(-8));return {id:s.nextId++,name:surn[rand(surn.length)]+' '+given[rand(given.length)],age,pos,a,est:a.map(v=>clamp(v+rand(19)-9,1,100)),...Object.fromEntries(statKeys.map(k=>[k,0]))};}
function prepareDraft(){if(live||s.day!==seasonLength493(s.teams)||s.draft)return;ensureYear();let slots=[];for(let i=0;i<s.teams.length;i++){let t=s.teams[i];let groups={};t.players.forEach(p=>(groups[p.pos]??=[]).push(p));let leaving=[];for(let ps of Object.values(groups)){let candidates=ps.filter(p=>p.age>=32).sort((a,b)=>b.age-a.age);for(let p of candidates){let avg=indices221(p).reduce((a,i)=>a+p.a[i],0)/indices221(p).length;let chance=clamp((p.age-32)*.065+(45-avg)*.012,.01,.95);if((retirementAnnounced450(i,p.id)||(!retirementChecked450(i,p.id)&&Math.random()<chance))&&leaving.length<5&&ps.length-slots.filter(x=>x.team===i&&x.pos===p.pos).length>(p.pos==='投'?5:1)){leaving.push(p);slots.push({team:i,pos:p.pos,id:p.id});}}} }let order=s.teams.map((t,i)=>i).sort((a,b)=>pct(s.teams[a])-pct(s.teams[b]));slots.sort((a,b)=>order.indexOf(a.team)-order.indexOf(b.team));let scouting=scoutPool430();tick433(scouting);let pool=scouting.pool;for(const q of pool)scoutUpdate430(q,scouting);s.draft={slots,pool,picks:{},generation:scouting.generation,investigations:1,discovery433:!!scouting.discovery433};saveScoutHistory432(scouting);delete s.scout430;save();render();}
function pickDraft(slot,id){if(!s.draft)return;if(+id<0)delete s.draft.picks[slot];else s.draft.picks[slot]=+id;save();}
function nextYear(){if(live||s.day!==seasonLength493(s.teams)||!s.draft||s.offStage!==6)return;let d=s.draft;let chosen=new Set(Object.values(d.picks).filter(id=>d.pool.some(p=>p.id===id)));let own=s.teams[s.club];if(chosen.size>10)return alert('指名は最大10人です');if(own.players.length-d.slots.filter(x=>x.team===s.club).length+chosen.size>70)return alert('保有上限を超えています');if(!confirm('翌年へ進みますか？'))return;extraHistory();settleMarket();economyYear();s.history.push({year:s.year,teams:s.marketSnapshot||s.teams.map(t=>({name:t.name,league:teamLeague493(t,s.teams.indexOf(t)),color279:t.color279,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>({id:p.id,name:p.name,age:p.age,pos:p.pos,farmStat:p.farmStat?{...p.farmStat}:null,statYear275:p.statYear275,partial275:p.partial275,...Object.fromEntries(statKeys.map(k=>[k,newKeys275.includes(k)?p[k]:p[k]||0]))}))}))});let used=new Set(d.used||[]),news=d.news||[];for(let t of s.teams){for(let p of t.players){if(!used.has(p.id))p.age++;for(let k of statKeys)p[k]=0;p.errors=0;delete p.field22;delete p.dh244;p.fatigue=0;p.form=0;if(p.dev){p.dev.lastG=0;p.dev.base=[...p.a];}}for(let k of ['w','l','d','rf','ra'])t[k]=0;if(t===s.teams[s.club]){const ids=new Set(t.players.map(p=>p.id));t.locks2941=(t.locks2941||[]).filter(id=>ids.has(id));t.rotation=(t.rotation||[]).map(id=>ids.has(id)?id:null);for(const id of Object.keys(t.bullpen284||{}))if(!ids.has(+id))delete t.bullpen284[id];}else{delete t.order;delete t.rotation;}}for(let t of s.teams)for(let p of t.players){p.farmStat=null;p.injury=0;p.load=0;}delete s.marketSnapshot;s.year++;s.day=0;s.schedule=seasonSchedule4223(s.teams);s.last=[];s.interventions=0;s.growthReport=[];s.offNews=news;s.draftCarry=carry432(d,used,s.year-1);delete s.draft;delete s.offStage;delete s.retireDecisions;replay=null;ensureGrowth();save();render();}
function renderOffseason(){let el=$('offseason');if(!el)return;let html='';if(s.day===seasonLength493(s.teams)){if(!s.draft)html='<button onclick="prepareDraft()">引退選手・ドラフト候補を確認</button>';else{let d=s.draft;html='<p>引退予定：全リーグ '+d.slots.length+'人。自球団の後継候補を選択（未選択は自動）。</p>'+d.slots.filter(x=>x.team===s.club).map(x=>{let old=s.teams[x.team].players.find(p=>p.id===x.id);return `<label class="pick">${old.name}（${x.pos}）<select onchange="pickDraft(${x.id},this.value)"><option value="-1">自動</option>${d.pool.filter(p=>p.pos===x.pos).map(p=>`<option value="${p.id}" ${d.picks[x.id]===p.id?'selected':''}>${p.name} ${p.age}歳 推定${Math.round(p.est.reduce((a,b)=>a+b,0)/p.est.length)}</option>`).join('')}</select></label>`}).join('')+'<button class="primary" onclick="nextYear()">ドラフト確定・翌年へ</button>';}}else html='<p>シーズン終了後に引退・ドラフトを実施できます。</p>';el.innerHTML=html+(s.offNews.length?'<details><summary>前回の引退・指名結果</summary>'+s.offNews.map(x=>'<p>'+x+'</p>').join('')+'</details>':'')+'<p>保存済み年度：'+s.history.length+'年 / 引退選手：'+s.retired.length+'人</p>';}


const metrics={b:[['avg','打率'],['hr','本塁打'],['rbi','打点'],['h','安打'],['sb','盗塁'],['obp','出塁率（簡易）'],['slg','長打率'],['ops','OPS（簡易）']],p:[['era','防御率'],['w','勝利'],['l','敗戦'],['pk','奪三振'],['whip','WHIP（簡易）'],['wp','勝率']]};
function metricValue(p,k){let ab=p.ab||0,den=ab+(p.bb||0)+(p.hbp||0)+(p.sf||0),ob=den?((p.h||0)+(p.bb||0)+(p.hbp||0))/den:null;switch(k){case 'avg':return ab?p.h/ab:null;case 'obp':return ob;case 'slg':return ab?p.tb/ab:null;case 'ops':return ab&&ob!==null?ob+p.tb/ab:null;case 'era':return p.outs?p.er*27/p.outs:null;case 'whip':return p.outs?(p.ph+p.pbb)*3/p.outs:null;case 'wp':return p.w+p.l?p.w/(p.w+p.l):null;default:return p[k]||0;}}
const rateKeys=['avg','obp','slg','ops','era','whip','wp'];function fmtMetric(v,k){return v===null?'—':rateKeys.includes(k)?v.toFixed(['era','whip'].includes(k)?2:3):String(v);}
function seasons(){return [...s.history,{year:s.year,teams:s.teams,days:s.day}];}
function recordRows(y,league,kind){let years=recordSeasons4219(s).filter(z=>y==='career'||String(z.year)===String(y)),map=new Map(),rows=[];for(let z of years)z.teams.forEach((t,i)=>{if(league!=='all'&&teamLeague493(t,i)!==+league)return;for(let p of t.players){if((p.pos==='投')!==(kind==='p'))continue;let r={...p,team:t.name,year:z.year,days:z.days??seasonLength493(z.teams)};if(y!=='career'){rows.push(r);continue;}let a=map.get(p.id);if(!a){a={id:p.id,name:p.name,pos:p.pos,team:t.name,days:0,year:z.year};map.set(p.id,a);}a.days+=r.days;a.team=t.name;for(let k of statKeys)a[k]=(a[k]||0)+(p[k]||0);}});return y==='career'?[...map.values()]:rows;}
function qualified(p,k,career=false){if(!rateKeys.includes(k))return true;if(k==='wp')return (p.w||0)>=(career?50:Math.ceil(p.days*13/143));if(['era','whip'].includes(k))return p.outs>= (career?3000:p.days*3);return p.pa>= (career?2000:Math.ceil(p.days*3.1));}
function sortedRows(rows,k,q,career=false){return rows.filter(p=>p.g>0&&metricValue(p,k)!==null&&(!q||qualified(p,k,career))).sort((a,b)=>(['era','whip'].includes(k)?1:-1)*(metricValue(a,k)-metricValue(b,k))||a.id-b.id);}
function recordMetricOptions(){let e=$('recordMetric');e.innerHTML=metrics[$('recordKind').value].map(([k,n])=>`<option value="${k}">${n}</option>`).join('');}
function refreshRecords(){let e=$('recordYear'),old=e.value;e.innerHTML=`<option value="${s.year}">${s.year}年（今季）</option>`+s.history.slice().reverse().map(z=>`<option value="${z.year}">${z.year}年</option>`).join('')+'<option value="career">歴代通算</option>';if([...e.options].some(o=>o.value===old))e.value=old;if(!$('recordMetric').value)recordMetricOptions();renderRecords();}
function renderRecords(){let y=$('recordYear').value,l=$('recordLeague').value,kind=$('recordKind').value,k=$('recordMetric').value,q=$('qualified').checked;let rows=sortedRows(recordRows(y,l,kind),k,q,y==='career');$('recordTable').innerHTML='<p><small>通算の率部門：2000打席・1000投球回・50勝。年度は試合日数に応じた規定。</small></p><table><tr><th>順位・選手</th><th>球団</th><th>'+ (metrics[kind].find(x=>x[0]===k)?.[1]||'成績')+'</th></tr>'+($('recordAll').checked?rows:rows.slice(0,5)).map((p,i)=>`<tr class="${p.team===names[s.club]?'own':''}"><td>${i&&metricValue(p,k)===metricValue(rows[i-1],k)?'同':i+1} <button onclick="recordDetail(${p.id})">${p.name}</button></td><td>${p.team}</td><td>${fmtMetric(metricValue(p,k),k)}</td></tr>`).join('')+'</table><small>対象 '+rows.length+'人</small>'+(!rows.length?'<p>対象選手がいません。</p>':'');$('recordDetail').innerHTML='';renderAwards();}
function recordDetail(id){let rows=seasons().flatMap(z=>z.teams.flatMap(t=>t.players.filter(p=>p.id===id).map(p=>({...p,year:z.year,team:t.name}))));if(!rows.length)return;let kind=rows[0].pos==='投'?'p':'b',ms=metrics[kind];let career=recordRows('career','all',kind).find(p=>p.id===id);$('recordDetail').innerHTML='<h3>'+rows[0].name+' 年度別成績'+(s.retired.some(p=>p.id===id)?'（引退）':'')+'</h3><div class="scroll"><table><tr><th>年度</th><th>球団</th>'+ms.map(m=>'<th>'+m[1]+'</th>').join('')+'</tr>'+[...rows,{...career,year:'通算',team:'—'}].map(p=>'<tr><td>'+p.year+'</td><td>'+p.team+'</td>'+ms.map(([k])=>'<td>'+fmtMetric(metricValue(p,k),k)+'</td>').join('')+'</tr>').join('')+'</table></div>';}
function renderAwards(){let years=seasons().filter(z=>z.days===undefined||z.days===seasonLength493(z.teams)).reverse();$('awardTable').innerHTML=years.map(z=>`<details ${z===years[0]?'open':''}><summary>${z.year}年</summary>`+leagueIndices(z.teams).map(l=>{let teams=leagueMembers490(z.teams,l).sort((a,b)=>pct(b)-pct(a)||b.w-a.w);let titles=[['b','avg','首位打者'],['b','hr','本塁打王'],['b','rbi','打点王'],['b','h','最多安打'],['b','sb','盗塁王'],['p','era','最優秀防御率'],['p','w','最多勝'],['p','pk','最多奪三振']];return `<h3>${leagueLabel(l)}リーグ</h3><p>優勝：${teams.filter(t=>pct(t)===pct(teams[0])&&t.w===teams[0].w).map(t=>t.name).join('・')}</p>`+titles.map(([kind,k,n])=>{let r=sortedRows(recordRows(z.year,String(l),kind),k,true);let line=(p,i)=>`<div class="awardrow ${p.team===names[s.club]?'own':''}"><span>${i+1}位 ${p.name}（${p.team}）</span><b>${fmtMetric(metricValue(p,k),k)}</b></div>`;return `<div class="awardbox"><h4>${n}</h4>${r.slice(0,5).map(line).join('')||'該当なし'}${r.length>5?`<details><summary>6位以下を見る</summary>${r.slice(5).map((p,i)=>line(p,i+5)).join('')}</details>`:''}</div>`;}).join('');}).join('')+'</details>').join('')||'<p>シーズン終了後に確定します。</p>';}

function ensureFarm(){ensureYear();for(let t of s.teams){if(!t.farmReady){for(let pos of ['捕','一','二','三','遊','左','中','右','外',...Array(6).fill('投')]){let p=prospect(pos);p.farm=true;t.players.push(p);}t.farmReady=true;}for(let p of t.players){p.farmStat??={g:0,ab:0,h:0,hr:0,outs:0,er:0,k:0};p.injury??=0;p.load??=0;}}}
function available(t){let a=t.players.filter(p=>!p.farm&&!p.injury);for(let pos of ['捕','一','二','三','遊','左','中','右','外','投']){let min=pos==='投'?5:1;let pool=t.players.filter(p=>p.pos===pos&&!a.includes(p)&&!p.injury);while(a.filter(p=>p.pos===pos).length<min&&pool.length)a.push(pool.shift());while(a.filter(p=>p.pos===pos).length<min){let q=t.players.find(p=>p.pos===pos&&!a.includes(p));if(!q)break;a.push(q);}}return a;}
function farmDay(){for(let t of s.teams){let active=available(t);let eligible=t.players.filter(p=>p.farm&&!p.injury), pitchers=eligible.filter(p=>p.pos==='投'), batters=eligible.filter(p=>p.pos!=='投');let day=s.year*200+s.day;let ready=p=>day-(p.farmLast251||-100)>=2;let starters=pitchers.filter(p=>day-(p.farmLast251||-100)>=5).sort((a,b)=>aptitude21(b).starter-aptitude21(a).starter||((a.farmStat?.g||0)-(b.farmStat?.g||0)));let starter=starters[0];let relief=pitchers.filter(p=>p!==starter&&ready(p)).sort((a,b)=>(a.farmStat?.g||0)-(b.farmStat?.g||0)||Math.random()-.5).slice(0,1+rand(3));let hitters=batters.map(p=>({p,v:score260(p)+Math.random()*45})).sort((a,b)=>b.v-a.v).slice(0,9).map(x=>x.p);let selected=new Set([starter,...relief,...hitters]);for(let p of t.players){p.farmPlayed=false;if(p.injury){p.injury=Math.max(0,p.injury-1-(Math.random()<((t.econ?.facilities287?.rehab||1)-1)*.035?1:0));p.load=Math.max(0,p.load-8);continue;}let played=p.g>(p.dev?.lastG||0);p.load=clamp(p.load+((played||selected.has(p)&&s.day%6!==0)?4:-3),0,100);if(Math.random()<.85*(.0006+((played||selected.has(p)&&s.day%6!==0)?p.load*.000035:0))*Math.min(1.65,1+Math.max(0,p.age-30)*.035)){let r=Math.random();p.injury=r<.75?3+rand(8):r<.96?12+rand(20):35+rand(45);continue;}if(p.farm&&selected.has(p)&&s.day%6!==0){let f=p.farmStat??=( {g:0,ab:0,h:0,hr:0,outs:0,er:0,k:0} );p.farmPlayed=true;f.g++;if(p.pos==='投'){p.farmLast251=day;let o=p===starter?12+rand(10):2+rand(5);f.outs+=o;for(let i=0;i<o;i++){if(Math.random()<.12+(60-p.a[1])*.001)f.er++;if(Math.random()<.20+(p.a[1]-50)*.002)f.k++;}}else{for(let i=0;i<4;i++){f.ab++;if(Math.random()<.22+p.a[0]*.0015){f.h++;if(Math.random()<p.a[1]*.0012)f.hr++;}}}}}}}
function farmSwap(id){if(live)return;let t=s.teams[s.club],p=t.players.find(x=>x.id===id);if(!p||p.injury)return;if(!p.farm&&t.players.filter(x=>!x.farm&&x.pos===p.pos&&!x.injury).length<=(p.pos==='投'?5:1)){alert('一軍の必要人数を確保してください');return;}if(p.farm&&t.players.filter(x=>!x.farm).length>=31){alert('先に一軍選手を降格してください');return;}p.farm=!p.farm;save();render();}
function renderFarm(){let t=s.teams[s.club];$('farmPanel').innerHTML='<p>一軍 '+t.players.filter(p=>!p.farm).length+' / 31人　故障 '+t.players.filter(p=>p.injury).length+'人</p><div class="scroll"><table><tr><th>選手</th><th>所属</th><th>故障・復帰まで</th><th>二軍成績</th><th>操作</th></tr>'+t.players.slice().sort((a,b)=>Number(!!a.farm)-Number(!!b.farm)).map(p=>{let f=p.farmStat;return `<tr><td>${p.name} ${positionLabel(p)}</td><td>${p.farm?'二軍':'一軍'}</td><td>${p.injury?p.injury+'試合日':'健康'}</td><td>${f.g}試合 ${p.pos==='投'?(f.outs?(f.er*27/f.outs).toFixed(2):'—')+' 防御率':rate(f.h,f.ab)+' / '+f.hr+'本'}</td><td><button onclick="farmSwap(${p.id})" ${p.injury?'disabled':''}>${p.farm?'昇格':'降格'}</button></td></tr>`}).join('')+'</table></div>';}


function salaryTarget(p){const ix=indices221(p),a=ix.reduce((n,i)=>n+(Number(p.a[i])||0),0)/Math.max(1,ix.length);const n=k=>Number(p[k])||0;let merit=p.pos==='投'?n('outs')*3+n('w')*105+n('sv')*65+n('hp')*35+Math.max(0,4-(metricValue(p,'era')??4))*Math.min(1,n('outs')/430)*900:n('pa')*2+n('h')*5+n('hr')*75+n('rbi')*12+n('sb')*22+Math.max(0,(metricValue(p,'avg')??0)-.25)*Math.min(1,n('pa')/443)*12000;let target=Math.max(500,350+(a-30)*48+merit);if(n('salary')>0)target=clamp(target,n('salary')*.65,n('salary')*(p.age<=25?2.2:1.65));return Math.max(500,Math.round(target/50)*50);}
function ensureMarket(){s.marketNews??=[];for(let t of s.teams)for(let p of t.players){p.salary??=salaryTarget(p);p.service??=0;p.contract??=1;}}
function marketLog(x){s.marketNews.unshift(s.year+'年：'+x);s.marketNews=s.marketNews.slice(0,60);}
function marketSwap(i,a,b,label){let t=s.teams[s.club],u=s.teams[i];let x=t.players.find(p=>p.id===a),y=u.players.find(p=>p.id===b);if(!x||!y||x.injury||y.injury||(s.draft&&s.offStage!==4)||!canReplace(t,x,y)||!canReplace(u,y,x)){alert("必要な守備位置の人数を維持してください");return false;}let f=x.farm;x.farm=y.farm;y.farm=f;t.players[t.players.indexOf(x)]=y;u.players[u.players.indexOf(y)]=x;for(let z of [t,u]){delete z.order;delete z.rotation;}marketLog(label+'：'+x.name+' ⇄ '+y.name+'（'+u.name+'）');save();render();return true;}
function tradeOffer(){if(live||s.draft||s.day>100&&s.day!==seasonLength493(s.teams))return;let i=+$('tradeTeam').value,a=+$('tradeOwn').value,b=+$('tradeOther').value;let x=s.teams[s.club].players.find(p=>p.id===a),y=s.teams[i].players.find(p=>p.id===b);if(!x||!y||x.injury||y.injury){alert('健康な選手を選んでください');return;}let value=p=>p.a.reduce((a,b)=>a+b,0)/p.a.length+(30-p.age)*.6-p.salary/2500;if(value(x)+3<value(y)){alert('相手球団が条件を拒否しました');return;}if(confirm('トレードを成立させますか？'))marketSwap(i,a,b,'トレード');}
function tradeOptions(){let i=+$('tradeTeam').value,a=+$('tradeOwn').value,x=s.teams[s.club].players.find(p=>p.id===a);$('tradeOther').innerHTML=s.teams[i].players.filter(p=>!p.injury).map(p=>`<option value="${p.id}">${p.name} ${p.age}歳 ${p.salary}万円</option>`).join('');tradePreview();}
function renewContract(id,v){if(live||s.day!==seasonLength493(s.teams)||s.offStage!==2)return;let p=s.teams[s.club].players.find(p=>p.id===id);if(!p)return;let offer=Number(v);if(!Number.isFinite(offer)||offer<salaryTarget(p)*.85||offer>50000){alert('提示額が条件を満たしていません');return;}let years=Number(prompt("契約年数（1〜3年）",1));if(![1,2,3].includes(years))return;p.contract=years;p.salary=Math.round(offer);p.renewed=s.year;save();render();}
function settleMarket(){ensureMarket();for(let t of s.teams)for(let p of t.players){if((p.g||0)>=50)p.service++;if(p.renewed!==s.year){if(p.contract>1)p.contract--;else p.salary=salaryTarget(p);}}}
function renderMarket(){ensureMarket();let t=s.teams[s.club],open=!live&&!s.draft&&(s.day<=100||s.day===seasonLength493(s.teams));$('marketPanel').innerHTML=`<p>総年俸 ${t.players.reduce((a,p)=>a+p.salary,0).toLocaleString()}万円（財政制限は未実装）</p><details><summary>選手年俸・契約更改</summary><p>未交渉選手は年度更新時に自動更改。契約は1〜3年。</p><div class="scroll"><table><tr><th>選手</th><th>年俸（万円）</th><th>一軍経験年</th><th>更改</th></tr>${t.players.map(p=>`<tr><td>${p.name}</td><td>${p.salary}（残${p.contract}年）</td><td>${p.service}</td><td>${s.day===seasonLength493(s.teams)&&s.offStage===2&&p.contract<=1?`<button onclick="renewContract(${p.id},prompt('提示年俸（万円）',${salaryTarget(p)}))">提示</button>`:'—'}</td></tr>`).join('')}</table></div></details><details><summary>トレード</summary><p>守備位置自由の1対1交換。100試合日まで、またはドラフト準備前のオフに交渉可能。</p><select id="tradeTeam" onchange="tradeOptions()">${s.teams.map((u,i)=>i===s.club?'':`<option value="${i}">${u.name}</option>`).join('')}</select><select id="tradeOwn" onchange="tradeOptions()">${t.players.filter(p=>!p.injury).map(p=>`<option value="${p.id}">${p.name} ${p.pos}</option>`).join('')}</select><select id="tradeOther" onchange="tradePreview()"></select><div id="tradePreview"></div><button ${open?'':'disabled'} onclick="tradeOffer()">交換を提案</button></details><details><summary>移籍履歴</summary>${s.marketNews.map(x=>'<p>'+x+'</p>').join('')||'まだありません'}</details>`;tradeOptions();}

const oldRenderMarket=renderMarket;
function marketOpen(){return !live&&s.day===seasonLength493(s.teams)&&s.offStage===4;}
function faPrepare(){if(!marketOpen()||s.faYear===s.year)return;ensureMarket();s.faYear=s.year;s.faPool=[];for(let i=0;i<s.teams.length;i++)for(let p of s.teams[i].players){if(p.service+(p.g>=50?1:0)>=7&&!p.injury&&Math.random()<.24)s.faPool.push({team:i,id:p.id});}save();render();}
function snapshotMarket(){if(!s.marketSnapshot)s.marketSnapshot=JSON.parse(JSON.stringify(s.teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),color279:t.color279,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>({id:p.id,name:p.name,age:p.age,pos:p.pos,farmStat:p.farmStat?{...p.farmStat}:null,statYear275:p.statYear275,partial275:p.partial275,...Object.fromEntries(statKeys.map(k=>[k,newKeys275.includes(k)?p[k]:p[k]||0]))}))}))));}
function faBid(id){if(!marketOpen()||s.faDone===s.year)return;let f=s.faPool.find(x=>x.id===id);if(!f||f.team===s.club)return;let p=s.teams[f.team].players.find(x=>x.id===id);if(!p)return;let q=s.teams[s.club].players.filter(x=>x.pos===p.pos&&!x.injury).sort((a,b)=>a.a.reduce((x,y)=>x+y,0)-b.a.reduce((x,y)=>x+y,0))[0];if(!q)return alert('補償選手がいません');let v=prompt('提示年俸（万円）／補償選手：'+q.name,Math.ceil(p.salary*1.3));if(v===null)return;let n=Number(v);if(!Number.isFinite(n)||n<p.salary*1.15||n>50000)return alert('条件不成立');snapshotMarket();p.salary=n;p.renewed=s.year;s.faPool=s.faPool.filter(x=>x.id!==id&&x.id!==q.id);marketSwap(f.team,q.id,p.id,'FA（選手補償）');}
function faFinish(){if(!marketOpen()||s.faYear!==s.year||s.faDone===s.year)return;snapshotMarket();for(let f of s.faPool){let t=s.teams[f.team],p=t.players.find(x=>x.id===f.id);if(!p||Math.random()<.45)continue;let candidates=s.teams.map((u,i)=>({u,i,q:u.players.filter(q=>q.pos===p.pos&&!q.injury&&!s.faPool.some(z=>z.id===q.id)).sort((a,b)=>a.a.reduce((x,y)=>x+y,0)-b.a.reduce((x,y)=>x+y,0))[0]})).filter(z=>z.i!==f.team&&z.i!==s.club&&z.q);if(!candidates.length||f.team===s.club)continue;let z=candidates[rand(candidates.length)],q=z.q;let farm=p.farm;p.farm=q.farm;q.farm=farm;t.players[t.players.indexOf(p)]=q;z.u.players[z.u.players.indexOf(q)]=p;p.salary=Math.ceil(p.salary*1.25);p.renewed=s.year;for(let u of [t,z.u]){delete u.order;delete u.rotation;}marketLog('FA：'+p.name+' → '+z.u.name+'（補償 '+q.name+'）');}s.faDone=s.year;save();render();}
function activeDraft(){if(s.offStage!==5||!marketOpen()||s.activeYear===s.year)return;let own=s.teams[s.club].players.find(p=>p.id===Number($('activePick').value));if(!own||!activeEligible(s.teams[s.club],own))return;let picks=s.teams.map((t,i)=>i===s.club?own:t.players.filter(p=>p.pos===own.pos&&activeEligible(t,p)).sort((a,b)=>a.g-b.g)[0]);if(picks.some(p=>!p))return alert('全球団に同じ守備位置の適格候補が必要です（暫定方式）');if(!confirm('現役ドラフトを実施しますか？'))return;snapshotMarket();let order=[s.club,...s.teams.map((t,i)=>i).filter(i=>i!==s.club)];for(let j=order.length-1;j>1;j--){let k=1+rand(j);[order[j],order[k]]=[order[k],order[j]];}for(let j=0;j<order.length;j++){let i=order[j],from=order[(j+1)%order.length],t=s.teams[i];t.players[t.players.indexOf(picks[i])]=picks[from];delete t.order;delete t.rotation;marketLog('現役ドラフト：'+picks[from].name+' → '+t.name);}s.activeYear=s.year;save();render();}
renderMarket=function(){oldRenderMarket();let open=marketOpen(),t=s.teams[s.club];$('marketPanel').insertAdjacentHTML('beforeend',`<details open><summary>FA・現役ドラフト（試作）</summary><p>FA権：一軍50試合以上の年を7年。オフに実施。</p>${open?(s.faYear!==s.year?'<button onclick="faPrepare()">FA宣言選手を確認</button>':s.faDone===s.year?'<p>今年のFA終了</p>':(s.faPool.map(f=>{let p=s.teams[f.team].players.find(x=>x.id===f.id);return p?'<p>'+p.name+' '+s.teams[f.team].name+' '+p.salary+'万円 '+(f.team!==s.club?'<button onclick="faBid('+p.id+')">交渉</button>':'自球団・残留予定')+'</p>':''}).join('')||'<p>宣言選手なし</p>')+'<button onclick="faFinish()">FA市場を終了（AI交渉）</button>'):'<p>シーズン終了後、ドラフト準備前に利用できます。</p>'}<p>現役ドラフト：二軍・経験2年以上・年俸5000万円以下・FA未取得の候補を自動抽出。安全な守備構成を維持する交換方式。</p>${open&&s.activeYear!==s.year?'<select id="activePick">'+t.players.filter(p=>activeEligible(t,p)).map(p=>'<option value="'+p.id+'">'+p.name+' '+p.pos+'</option>').join('')+'</select><button onclick="activeDraft()">実施</button>':s.activeYear===s.year?'今年は実施済み':''}</details>`);};

function ensureEconomy(){ensureMarket();for(const t of s.teams){t.econ??={cash:250000,pop:50,coach:45+rand(21),scout:45+rand(21),facility:1,auto:true,year:s.year,income:0,cost:0,attendance:0,home:0,history:[],startDay:s.day};}}
function economyDay(){ensureEconomy();stadiumEnsure440();for(const g of s.last){let t=s.teams[g.h],e=t.econ;let capacity=t.stadium440.capacity,crowd=crowd442(e.pop,pct(t),normal(),capacity);e.park442??={games:0,seats:0,crowd:0,full:0};e.park442.games++;e.park442.seats+=capacity;e.park442.crowd+=crowd;e.park442.full+=Number(crowd===capacity);let revenue=Math.round(crowd*.34+1400);e.attendance+=crowd;e.home++;e.income+=revenue;e.cash+=revenue;financeLedger4217(e).operatingIncome+=revenue;}for(const t of s.teams){let e=t.econ;let cost=Math.round((t.players.reduce((a,p)=>a+p.salary,0)+staffPayroll445(t)+facilityMaintenance287(e)+230000+stadiumMaintenance442(t.stadium440)+Math.max(0,e.cash-600000)*.04)/seasonLength493(s.teams));payOperating4217(e,cost);wearDay4217(t);if(s.day%14===0)e.pop=clamp(e.pop+(pct(t)-.5)*1.8+(50-e.pop)*.035,15,95);}}
function economyInvest(t,k){let e=t.econ,price=k==='facility'?30000:k==='coach'?12000:10000;if(!['facility','coach','scout'].includes(k)||!canSpend4217(t,price)|| (k==='facility'?e.facility>=5:e[k]>=95))return false;spend4217(e,price);e[k]+=k==='facility'?1:Math.min(5,95-e[k]);return true;}
function economyYear(){ensureEconomy();for(const t of s.teams){let e=t.econ;const f=financeLedger4217(e);settleOperating4217(e);
 if(t!==s.teams[s.club]||e.auto||auto156!==null){let budget=Math.floor(Math.max(0,e.income-e.cost-f.support-f.legacyAdjustment)*.7);
  for(let j=0;j<3;j++){const keys=Object.keys(facilityNames287).filter(k=>e.facilities287[k]<5).sort((a,b)=>e.facilities287[a]-e.facilities287[b]||wearPercent4217(e,b)-wearPercent4217(e,a));const k=keys.find(k=>facilityPrice287(e.facilities287[k])<=budget&&canSpend4217(t,facilityPrice287(e.facilities287[k]),1800));if(!k)break;const price=facilityPrice287(e.facilities287[k]);if(!economyInvest(t,k))break;budget-=price;}
 }
 e.history.push({year:s.year,income:e.income,cost:e.cost,attendance:e.attendance,home:e.home,cash:e.cash,startDay:e.startDay,park442:e.park442?{...e.park442}:null,finance4217:{...f},facilities4217:{...e.facilities287}});
 e.park442=null;e.year=s.year+1;e.income=e.cost=e.attendance=e.home=e.startDay=0;delete e.finance4217;
}}
function econAction(k){if(live)return;ensureEconomy();let t=s.teams[s.club];if(k==='auto')t.econ.auto=!t.econ.auto;else if(auto156!==null||!economyInvest(t,k))return alert('運営資金の確保が必要、または上限です');save();render();}
function renderEconomy(){ensureEconomy();let e=s.teams[s.club].econ,fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円';$('economyPanel').innerHTML=`<p>保有資金 <b>${fmt(e.cash)}</b>　人気 ${e.pop.toFixed(0)}/100</p><p>今季収入 ${fmt(e.income)} / 支出 ${fmt(e.cost)} / 収支 ${fmt(e.income-e.cost)}</p>${financeStatus4217(s.teams[s.club])}<p>現在の年間選手年俸 ${fmt(s.teams[s.club].players.reduce((a,p)=>a+p.salary,0))}（毎試合日に日割り支出済み）</p><p>年間スタッフ年俸 ${fmt(staffPayroll445(s.teams[s.club]))} ／ 年間人件費合計 ${fmt(s.teams[s.club].players.reduce((a,p)=>a+p.salary,0)+staffPayroll445(s.teams[s.club]))}</p><p>主催試合平均観客 ${e.home?Math.round(e.attendance/e.home).toLocaleString():'—'} 人</p>${e.startDay?'<small>導入時点からの集計です。</small>':''}<p>コーチ ${e.coach} / スカウト ${e.scout} / 施設 Lv.${e.facility}</p><button onclick="econAction('coach')">コーチ強化 1.2億円</button><button onclick="econAction('scout')">スカウト強化 1億円</button><button onclick="econAction('facility')">施設強化 3億円</button><button onclick="econAction('auto')">年末自動投資：${e.auto?'ON':'OFF'}</button><details><summary>年度別収支</summary>${e.history.slice().reverse().map(x=>'<p>'+x.year+'年：'+fmt(x.income-x.cost)+' / 残高 '+fmt(x.cash)+'</p>').join('')||'まだありません'}</details>`;}


function investigateDraft(id){let d=s.draft;if(!d||!(d.investigations>0))return;let q=d.pool.find(p=>p.id===id);if(!q||q.investigated===s.year)return;q.est=q.a.map(v=>clamp(v+Math.round(normal()*4),1,100));q.investigated=s.year;d.investigations--;save();render();}
function draftScore(t,p){return (p.est||p.a).reduce((a,b)=>a+b,0)/(p.est||p.a).length-3*t.players.filter(q=>q.pos===p.pos).length+(p.pos==='投'?20:0);}
function toggleDraft(id){let d=s.draft;if(!d)return;let picks=d.picks;if(Object.values(picks).includes(id)){for(let k of Object.keys(picks))if(picks[k]===id)delete picks[k];}else{let t=s.teams[s.club],n=t.players.length-d.slots.filter(x=>x.team===s.club).length;if(Object.keys(picks).length>=10)return alert('指名は最大10人です');if(n+Object.keys(picks).length>=70)return alert('保有上限です');picks['p'+id]=id;}save();render();}
function releasePlayer(id){if(live||s.day!==seasonLength493(s.teams)||s.offStage!==2)return;let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||p.contract>1||s.draft?.slots.some(x=>x.id===id)||t.players.filter(q=>q.pos===p.pos&&!s.draft?.slots.some(x=>x.id===q.id)).length<=(p.pos==='投'?5:1))return alert('試合に必要な人数を維持してください');if(!confirm(p.name+'を戦力外にしますか？'))return;snapshotMarket();s.freeAgents??=[];s.freeAgents.push({...p,releasedYear:s.year,lastTeam293:t.name});t.players=t.players.filter(q=>q.id!==id);delete t.order;delete t.rotation;save();render();}
renderOffseason=function(){let el=$('offseason'),t=s.teams[s.club],d=s.draft;let html=`<p>保有 ${t.players.length}/70人（空き${70-t.players.length}枠）</p>`;if(s.day===seasonLength493(s.teams)&&!d){html+='<details><summary>戦力外通告（ドラフト準備前）</summary>'+t.players.map(p=>`<p>${p.name} ${p.pos} ${p.age}歳 <button onclick="releasePlayer(${p.id})">放出</button></p>`).join('')+'</details><button onclick="prepareDraft()">引退選手・ドラフト候補を確認</button>';}else if(d){d.investigations??=5;let picks=Object.values(d.picks);html+=`<p>引退予定 ${d.slots.filter(x=>x.team===s.club).length}人／指名希望 ${picks.length}人／調査残り${d.investigations}回</p><p>守備位置自由・最大10人・指名なしでも終了可能</p><div class="scroll"><table><tr><th>候補</th><th>推定能力</th><th>調査</th><th>指名</th></tr>${d.pool.map(q=>`<tr><td>${q.name}<br>${q.age}歳 ${q.source||''} ${q.pos}</td><td>${indices221(q).map(i=>abilityLabels(q)[i]+' '+value221(q,i,q.est[i])).join(' / ')}</td><td><button ${d.investigations<=0||q.investigated===s.year?'disabled':''} onclick="investigateDraft(${q.id})">${q.investigated===s.year?'調査済':'調査'}</button></td><td><button onclick="toggleDraft(${q.id})">${picks.includes(q.id)?'取消':'指名'}</button></td></tr>`).join('')}</table></div><button class="primary" onclick="nextYear()">ドラフト確定・翌年へ</button>`;}else html+='<p>シーズン終了後にドラフトを実施できます。</p>';el.innerHTML=html+(s.offNews.length?'<details><summary>前回の結果</summary>'+s.offNews.map(x=>'<p>'+x+'</p>').join('')+'</details>':'');};

const fieldPositions=['捕','一','二','三','遊','左','中','右','外'];
function ensureExtra(){for(const t of s.teams)for(const p of t.players){if(p.extra)continue;let pitcher=p.pos==='投';p.extra={apt:pitcher?{}:Object.fromEntries(fieldPositions.map(k=>[k,k===p.pos?85:0])),pitches:pitcher?{'スライダー':Math.max(1,p.a[4]-10+rand(21))}:{},skills:{},history:[],target:null,progress:0,entryYear:s.year};if(!pitcher&&Math.random()<.4){let options=fieldPositions.filter(k=>k!==p.pos);let sub=options[rand(options.length)];p.extra.apt[sub]=40+rand(31);}}}
function extraDay(){ensureExtra();for(const t of s.teams)for(const p of t.players){let e=p.extra;if(p.injury)continue;if(e.target){e.progress+=1;if(e.progress>=60){if(p.pos==='投'){e.pitches[e.target]=clamp((e.pitches[e.target]||20)+5+rand(8),1,100);}else{e.apt[e.target]=clamp((e.apt[e.target]||20)+8+rand(8),1,100);}e.progress=0;}}if(Math.random()<.0004){let k=p.pos==='投'?'制球安定':'選球眼';let i=2;if(p.a[i]>=55)e.skills[k]=Math.min(3,(e.skills[k]||0)+1);}if(p.age>=35&&Math.random()<.0003){for(let k of Object.keys(e.skills)){if(--e.skills[k]<=0)delete e.skills[k];}}}}
function extraTrain(id,v){if(live)return;let p=s.teams[s.club].players.find(x=>x.id===id);if(!p)return;ensureExtra();let allowed=p.pos==='投'?['スライダー','カーブ','フォーク','チェンジアップ','シュート','カットボール','シンカー']:fieldPositions;if(v&&!allowed.includes(v))return;p.extra.target=v||null;p.extra.progress=0;save();detail(id);}
function convertPosition(id,v){if(live||s.draft)return;let t=s.teams[s.club],p=t.players.find(x=>x.id===id);if(!p||p.pos==='投'||!fieldPositions.includes(v)||v===p.pos)return;ensureExtra();if(p.extra.apt[v]<1)return alert('適性1以上が必要です');if(t.players.filter(x=>x.pos===p.pos).length<=1)return alert('元の守備位置に選手が必要です');if(!confirm('主守備位置を変更しますか？'))return;p.pos=v;delete t.order;save();render();detail(id);}
function extraHistory(){ensureExtra();for(const t of s.teams)for(const p of t.players)p.extra.history.push({year:s.year,a:[...p.a]});}
const oldDetail=detail;detail=function(id){oldDetail(id);ensureExtra();let p=s.teams[s.club].players.find(x=>x.id===id);if(!p)return;let e=p.extra,labels=abilityLabels(p),pitcher=p.pos==='投',options=pitcher?['スライダー','カーブ','フォーク','チェンジアップ','シュート','カットボール','シンカー']:fieldPositions;let forecast=p.age<25?'成長の余地あり':p.age<32?'成熟期の可能性':'維持・衰退に注意';$('playerDetail').insertAdjacentHTML('beforeend',`<div><h3>育成・適性</h3><p>コーチの見立て（年齢ベースの暫定評価）：${forecast}</p><p>特殊能力：${Object.entries(e.skills).map(([k,v])=>k+' Lv'+v).join(' / ')||'なし'}</p><p>${pitcher?'球種':'守備位置適性'}：${Object.entries(pitcher?e.pitches:e.apt).map(([k,v])=>k+' '+rankBadge(v)).join(' / ')}</p><label>追加練習 <select onchange="extraTrain(${id},this.value)"><option value="">なし</option>${options.map(k=>`<option ${e.target===k?'selected':''}>${k}</option>`).join('')}</select></label><p>練習進捗 ${e.progress}/60日</p>${pitcher?'':`<label>主守備位置変更 <select onchange="if(this.value)convertPosition(${id},this.value)"><option value="">選択</option>${fieldPositions.filter(k=>k!==p.pos&&e.apt[k]>=1).map(k=>`<option>${k}</option>`).join('')}</select></label>`}<details><summary>年度末能力履歴</summary>${e.history.map(h=>`<p>${h.year}年 ${indices221(p).map(i=>labels[i]+' '+value221(p,i,h.a[i])).join(' / ')}</p>`).join('')||'年度末から記録します'}</details></div>`);};
const oldDevelop=developDay;developDay=function(){oldDevelop();extraDay();};

function lockClub(){if(s.clubLocked)return true;if(!confirm(names[s.club]+'で開始しますか？ 開始後は変更できません。'))return false;s.clubLocked=true;save();return true;}

function canReplace(t,x,y){return x.pos===y.pos||t.players.filter(p=>p.pos===x.pos).length>(x.pos==='投'?5:1);}
function activeEligible(t,p){return p.farm&&!p.injury&&p.age>=20&&p.service<7&&p.salary<=5000&&p.contract<=1&&t.players.filter(q=>q.pos===p.pos).length>(p.pos==='投'?5:1);}
function signFree(id){if(!marketOpen())return;let t=s.teams[s.club],p=(s.freeAgents||[]).find(q=>q.id===id);if(!p||t.players.length>=70)return alert('空き枠が必要です');if(!confirm(p.name+'を年俸'+p.salary+'万円で獲得しますか？'))return;p.farm=true;p.contract=1;p.renewed=s.year;t.players.push(p);s.freeAgents=s.freeAgents.filter(q=>q.id!==id);marketLog('自由契約獲得：'+p.name);save();render();}
const market15=renderMarket;renderMarket=function(){market15();$('marketPanel').insertAdjacentHTML('beforeend',`<details><summary>自由契約選手（${s.year}年）</summary>${(s.freeAgents||[]).filter(p=>p.releasedYear===s.year).map(p=>`<p>${p.name} ${p.pos} ${p.age}歳 ${p.salary}万円 ${marketOpen()?`<button onclick="signFree(${p.id})">獲得</button>`:''}</p>`).join('')||'候補なし'}</details>`);};
const settle15=settleMarket;settleMarket=function(){settle15();s.freeAgents=[];};


function positionLabel(p){let subs=Object.entries(p.extra?.apt||{}).filter(([k,v])=>k!==p.pos&&v>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>k);return p.pos+(subs.length?' <small style="color:#52665d">'+subs.join('・')+'</small>':'');}
function tradePreview(){let el=$('tradePreview');if(!el)return;let t=s.teams[+$('tradeTeam').value],p=t?.players.find(q=>q.id===+$('tradeOther').value);if(!p){el.textContent='候補なし';return;}el.innerHTML=`<p><b>${p.name}</b> ${positionLabel(p)} ${p.age}歳・年俸${p.salary}万円</p><p>推定能力：${indices221(p).map(i=>abilityLabels(p)[i]+' '+value221(p,i,(p.est||p.a)[i])).join(' / ')}</p><p>今季：${p.g}試合 ${p.pos==='投'?'防御率 '+(p.outs?(p.er*27/p.outs).toFixed(2):'—')+' / '+p.w+'勝':'打率 '+rate(p.h,p.ab)+' / '+p.hr+'本 / '+p.rbi+'打点'}</p>`;}

function offStart(){if(s.day!==seasonLength493(s.teams)||s.offStage)return;snapshotMarket();s.offStage=1;s.retireDecisions=Object.fromEntries((s.retirement450?.year===s.year?s.retirement450.entries:[]).filter(x=>x.team===s.club&&x.decision451).map(x=>[x.id,x.decision451]));if(!s.draft)prepareDraft();save();render();}
function retireChoice(id,keep){if(s.offStage!==1)return;let slot=s.draft.slots.find(x=>x.team===s.club&&x.id===id);if(!slot||s.retireDecisions[id])return;let p=s.teams[s.club].players.find(x=>x.id===id);if(!p)return;let success=keep&&Math.random()<Math.max(.15,.75-(p.age-32)*.055);s.retireDecisions[id]=success?'現役続行':keep?'説得不成立・引退':'引退了承';save();render();}
function offNext(){if(s.day!==seasonLength493(s.teams))return;if(s.offStage===1){s.draft.slots=s.draft.slots.filter(x=>s.retireDecisions[x.id]!=='現役続行');s.offStage=2;}else if(s.offStage===2){s.offStage=3;}else if(s.offStage===4){if(s.faYear!==s.year)faPrepare();if(s.faDone!==s.year)faFinish();s.offStage=6;}else if(s.offStage===5){if(s.activeYear!==s.year)return alert('現役ドラフトを実施してください');s.offStage=6;}save();render();}
function finishDraft(){if(s.offStage!==3||!s.draft)return;let d=s.draft,chosen=new Set(Object.values(d.picks)),own=s.teams[s.club];if(chosen.size>10||own.players.length-d.slots.filter(x=>x.team===s.club&&own.players.some(p=>p.id===x.id)).length+chosen.size>70)return alert('指名枠を確認してください');if(!confirm('新人ドラフトを確定しますか？'))return;
let used=new Set(),news=[];for(let slot of d.slots){let t=s.teams[slot.team],old=t.players.find(p=>p.id===slot.id);if(!old)continue;s.retired.push({id:old.id,name:old.name,age:old.age,pos:old.pos,team:slot.team,year:s.year,ability2917:[...old.a],abilityHistory456:(old.extra?.history||[]).map(x=>({year:x.year,a:[...x.a]}))});t.players=t.players.filter(p=>p.id!==old.id);news.push(t.name+'：'+old.name+' 引退');}let order=s.teams.map((t,i)=>i).sort((a,b)=>pct(s.teams[a])-pct(s.teams[b]));let requests=[...chosen];for(let round=0;round<Math.max(10,requests.length);round++){for(let i of order){let t=s.teams[i];if(t.players.length>=70)continue;let candidates=d.pool.filter(p=>!used.has(p.id));let pick;if(i===s.club){if(round>=requests.length)continue;pick=candidates.find(p=>p.id===requests[round]);if(!pick){news.push('希望候補は他球団が指名済み');continue;}if(Math.random()<.04){news.push(pick.name+'：指名辞退');continue;}}else{if(round>=10||t.players.length>=60)continue;pick=candidates.sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];}if(!pick)continue;used.add(pick.id);pick.farm=true;t.players.push(pick);news.push(t.name+'：'+pick.name+' 指名');}}
d.used=[...used];d.news=news;d.slots=[];d.picks={};s.offStage=4;save();render();}
function mandatoryActive(){if(s.offStage!==5||s.activeYear===s.year)return;let picks=s.teams.map(t=>t.players.filter(p=>activeEligible(t,p)).sort((a,b)=>a.g-b.g)[0]||t.players.filter(p=>t.players.filter(q=>q.pos===p.pos).length>(p.pos==='投'?5:1)).sort((a,b)=>a.g-b.g)[0]);if(picks.some(p=>!p))return alert('選手不足で実施できません');if(!confirm('暫定方式で全球団1人ずつ交換しますか？'))return;for(let i=0;i<s.teams.length;i++){let t=s.teams[i],p=picks[(i+1)%s.teams.length];t.players[t.players.indexOf(picks[i])]=p;delete t.order;delete t.rotation;marketLog('現役ドラフト：'+p.name+' → '+t.name);}s.activeYear=s.year;save();render();}
const draft152=renderOffseason;renderOffseason=function(){if(s.day!==seasonLength493(s.teams)){draft152();return;}let el=$('offseason'),stage=s.offStage||0,t=s.teams[s.club];if(!stage){el.innerHTML='<button class="primary" onclick="offStart()">オフシーズン開始</button>';return;}let labels=['','引退相談','契約更改・自由契約','新人ドラフト','FA・自由契約獲得','現役ドラフト','来季準備'];let head=`<p><b>${stage}/6 ${labels[stage]}</b></p><p>保有 ${t.players.length}/70人</p>`;if(stage===1){el.innerHTML=head+s.draft.slots.filter(x=>x.team===s.club).map(x=>{let p=t.players.find(p=>p.id===x.id);return p?`<p>${name4197(p.id,p.name,p.pos)} ${p.age}歳 ${s.retireDecisions[x.id]||`<button onclick="retireChoice(${p.id},false)">引退了承</button><button onclick="retireChoice(${p.id},true)">続行を説得</button>`}</p>`:''}).join('')+'<button onclick="offNext()">未回答は引退了承・次へ</button>';}else if(stage===2){el.innerHTML=head+'<p>未更改選手は自動更新。複数年契約中の放出は不可。</p>'+t.players.filter(p=>p.contract<=1&&!s.draft.slots.some(x=>x.id===p.id)).map(p=>`<p>${p.name} ${p.pos} ${p.salary}万円 <button onclick="renewContract(${p.id},prompt(\'提示年俸（万円）\',${salaryTarget(p)}))">更改</button><button onclick="releasePlayer(${p.id})">自由契約</button></p>`).join('')+'<button onclick="offNext()">契約終了・次へ</button>';}else if(stage===3){draft152();el.innerHTML=head+el.innerHTML.replace('onclick="nextYear()"','onclick="finishDraft()"').replace('ドラフト確定・翌年へ','ドラフト確定・次へ');}else if(stage===4){el.innerHTML=head+'<p>下の「契約・選手獲得」からFA交渉ができます。</p>'+ (s.freeAgents||[]).map(p=>`<p>${p.name} ${p.pos} ${p.salary}万円 <button onclick="signFree(${p.id})">獲得</button></p>`).join('')+'<button onclick="offNext()">補強終了・次へ</button>';}else if(stage===5){el.innerHTML=head+(s.activeYear===s.year?'実施済み':'<button onclick="mandatoryActive()">現役ドラフト実施（暫定自動方式）</button>')+'<button onclick="offNext()">次へ</button>';}else{el.innerHTML=head+'<p>球団経営・来季準備を確認してください。</p><button onclick="nextYear()">新シーズン開幕</button>';}};

const oldOff153=renderOffseason;
function setup153(){let d=s.draft;if(d.v153)return;d.v153=true;d.round=0;d.news=[];d.used=[];d.requests=[];for(let p of d.pool){if(p.mark||p.markReady430)continue;let r=Math.random();p.mark=r<.015?'★':r<.07?'●':'';if(p.mark){let delta=(Math.random()<.5?1:-1)*(p.mark==='★'?22:12);p.a=p.a.map(v=>clamp(v+delta,1,100));p.est=p.a.map(v=>clamp(v+Math.round(normal()*15),1,100));p.reveal=[...p.a.keys()].sort(()=>Math.random()-.5).slice(0,2+rand(2));}}for(let slot of d.slots){let t=s.teams[slot.team],p=t.players.find(q=>q.id===slot.id);if(p){s.retired.push({id:p.id,name:p.name,age:p.age,pos:p.pos,team:slot.team,year:s.year,number16:p.number16,numberHistory16:p.numberHistory16||[],ability2917:[...p.a],entry2917:s.career264?.[p.id]?.entryAbility2917||null});t.players=t.players.filter(q=>q.id!==p.id);d.news.push(t.name+'：'+p.name+' 引退');}}d.slots=[];d.picks={};save();}
function ability153(p,estimated=true){let a=estimated?p.est||p.a:p.a;return indices221(p).map(i=>abilityLabels(p)[i]+' '+(p.mark&&!p.star245&&!p.reveal?.includes(i)?'？':value221(p,i,a[i]))).join(' / ');}
function round153(id){if(s.offStage!==3)return;let d=s.draft;setup153();if(d.round>=10)return;let pool=d.pool.filter(p=>!d.used.includes(p.id));let own=s.teams[s.club];if(id>=0&&(!pool.some(p=>p.id===id)||own.players.length>=70))return; if(!confirm(id<0?'残りの指名を終了しますか？':'この選手を指名しますか？（取消不可）'))return;if(id<0)d.passed=true;do{for(let i of [s.club,...s.teams.map((_,i)=>i).filter(i=>i!==s.club)]){let t=s.teams[i];if(t.players.length>=70)continue;let p=i===s.club?(d.passed?null:pool.find(p=>p.id===id)):t.players.length<60?[...pool].sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0]:null;if(!p)continue;pool=pool.filter(q=>q.id!==p.id);d.used.push(p.id);if(Math.random()<.04){d.news.push(p.name+'：指名辞退');continue;}p.farm=true;p.extra??=undefined;t.players.push(p);d.news.push(t.name+'：'+p.name+' 指名');}d.round++;pool=d.pool.filter(p=>!d.used.includes(p.id));}while(d.passed&&d.round<10);if(d.round>=10)s.offStage=4;save();render();}
const oldInvestigate153=investigateDraft;investigateDraft=function(id){if(s.draft?.pool.find(p=>p.id===id)?.mark)return;oldInvestigate153(id);};
function activePool153(){if(s.draft.activePools)return s.draft.activePools;let pools=s.teams.map(t=>{let a=t.players.filter(p=>activeEligible(t,p)).sort((a,b)=>a.g-b.g);return (a.length?a:t.players.filter(p=>t.players.filter(q=>q.pos===p.pos).length>(p.pos==='投'?5:1))).slice(0,5).map(p=>p.id);});s.draft.activePools=pools;save();return pools;}
function active153(){let pools=activePool153(),own=[...document.querySelectorAll('.active153:checked')].map(e=>+e.value);if(!own.length||own.length>5)return alert('候補を1〜5人選択してください');pools[s.club]=own;let candidates=pools.map((ids,i)=>s.teams[i].players.filter(p=>ids.includes(p.id)));if(candidates.some(a=>!a.length))return alert('候補不足');let pref=s.teams.map((t,i)=>{let a=candidates.flatMap((ps,j)=>j===i?[]:ps.map(p=>({j,p}))).filter(x=>candidates[i].some(p=>canReplace(t,p,x.p)));return i===s.club?a.find(x=>x.p.id===+$('wish153').value)||a[0]:a.sort((a,b)=>draftScore(t,{...b.p,est:b.p.a})-draftScore(t,{...a.p,est:a.p.a}))[0];});let votes=s.teams.map((_,i)=>pref.filter(x=>x?.j===i).length);let remaining=new Set(s.teams.map((_,i)=>i)),moves=[];while(remaining.size){let start=[...remaining].sort((a,b)=>votes[b]-votes[a])[0],chain=[start],out=[];while(true){let i=chain.at(-1),options=[...remaining].filter(j=>j!==i&&!chain.includes(j));if(chain.length>1)options.push(start);let opts=options.flatMap(j=>candidates[j].map(p=>({j,p}))).filter(x=>candidates[i].some(p=>canReplace(s.teams[i],p,x.p)));let pick=opts.find(x=>x.p.id===pref[i]?.p.id)||opts[0];if(!pick)return alert('守備位置を維持できる交換がありません。候補を変更してください');out.push(pick);if(pick.j===start)break;chain.push(pick.j);}for(let k=0;k<chain.length;k++){let i=chain[k],incoming=out[k].p,outgoing=out[(k+chain.length-1)%chain.length].p;if(!canReplace(s.teams[i],outgoing,incoming))return alert('守備位置不足。候補を変更してください');moves.push({i,incoming,outgoing});remaining.delete(i);}}if(!confirm('現役ドラフトを確定しますか？'))return;for(let {i,incoming,outgoing} of moves){let t=s.teams[i];t.players[t.players.indexOf(outgoing)]=incoming;delete t.order;delete t.rotation;marketLog('現役ドラフト：'+incoming.name+' → '+t.name);}s.activeYear=s.year;save();render();}
renderOffseason=function(){oldOff153();if(s.day!==seasonLength493(s.teams))return;let el=$('offseason'),d=s.draft;if(s.offStage===3){setup153();let t=s.teams[s.club];el.innerHTML=`<h3>新人ドラフト ${d.round+1}/10巡目</h3><p>★大当たり・大外れ／●当たり・外れ（調査不可）</p><div class="draftbar153"><button onclick="round153(-1)">指名終了</button> 保有${t.players.length}/70 調査残${d.investigations}</div><div class="scroll draftscroll153"><table><thead><tr><th>選手</th><th>推定能力</th><th>操作</th></tr></thead><tbody>${d.pool.filter(p=>!d.used.includes(p.id)).map(p=>`<tr><td>${p.mark||''}${p.name}<br>${p.age}歳 ${p.pos} ${p.source||''}</td><td>${ability153(p)}</td><td><button ${true?'disabled':''} onclick="investigateDraft(${p.id})">調査終了</button><button onclick="round153(${p.id})">指名確定</button></td></tr>`).join('')}</tbody></table></div><details open><summary>指名結果</summary>${d.news.slice(-24).map(x=>'<p>'+x+'</p>').join('')}</details>`;}else if(s.offStage===5&&s.activeYear!==s.year){let pools=activePool153(),t=s.teams[s.club],own=t.players.filter(p=>activeEligible(t,p));if(!own.length)own=t.players.filter(p=>t.players.filter(q=>q.pos===p.pos).length>(p.pos==='投'?5:1));el.innerHTML=`<h3>現役ドラフト</h3><div class="draftbar153"><button onclick="active153()">指名確定</button></div><p>提出候補1〜5人</p>${own.map(p=>`<p><label><input class="active153" type="checkbox" value="${p.id}" ${pools[s.club].includes(p.id)?'checked':''}>${p.name} ${p.pos} ${p.age}歳 ${p.salary}万円</label><br>${ability153(p,false)}</p>`).join('')}<p>希望選手</p><select id="wish153">${pools.flatMap((ids,i)=>i===s.club?[]:s.teams[i].players.filter(p=>ids.includes(p.id)).map(p=>`<option value="${p.id}">${s.teams[i].name} ${p.name}</option>`)).join('')}</select>${pools.map((ids,i)=>i===s.club?'':`<details><summary>${s.teams[i].name}</summary>${s.teams[i].players.filter(p=>ids.includes(p.id)).map(p=>`<p>${p.name} ${p.pos} ${p.age}歳 ${p.salary}万円<br>${ability153(p)}</p>`).join('')}</details>`).join('')}`;}};


function compact1531(p){let a=p.est||p.a;return Array.from({length:4},(_,i)=>`<td class="compact1531">${[i,i+4].map(j=>j>=a.length?'—':p.mark&&!p.reveal?.includes(j)?'？':rankBadge(a[j])).join('<br>')}</td>`).join('');}
function header1531(pitch){let a=pitch?['球速','球威','制球','体力','変化球','緩急','クイック','']:['ミート','パワー','選球眼','走力','走塁','肩力','守備','捕球'];return '<tr><th>選手</th>'+a.slice(0,4).map((x,i)=>`<th>${x}<br>${a[i+4]}</th>`).join('')+'<th>操作</th></tr>';}
const render1531=renderOffseason;renderOffseason=function(){render1531();if(s.day!==seasonLength493(s.teams))return;let el=$('offseason'),d=s.draft;if(s.offStage===3){let box=el.querySelector('.draftscroll153');if(box){box.innerHTML=[true,false].map(pitch=>`<table><thead>${header1531(pitch)}</thead><tbody>${d.pool.filter(p=>!d.used.includes(p.id)&&(p.pos==='投')===pitch).map(p=>`<tr><td>${p.mark||''}${p.name}<br>${p.age}歳 ${p.pos}</td>${compact1531(p)}<td><button ${true?'disabled':''} onclick="investigateDraft(${p.id})">調査終了</button><button onclick="round153(${p.id})">指名</button></td></tr>`).join('')}</tbody></table>`).join('');}}if([1,2,4,5,6].includes(s.offStage)){let btn=[...el.querySelectorAll('button')].filter(b=>/次へ|開幕|指名確定/.test(b.textContent)).at(-1);if(btn){let bar=document.createElement('div');bar.className='fixed1531';bar.append(btn);el.append(bar);}}};


const labels32=['シーズン終了','引退相談','契約更改','新人ドラフト','FA・自由契約','現役ドラフト','来季準備'];
let open32=false, timer32=null;
function openOff32(){open32=true;tab(0);render();}
function closeOff32(){open32=false;stop32();render();}
function stop32(){if(timer32!==null){clearInterval(timer32);timer32=null;}}
function setup32(){let d=s.draft;setup153();if(d.order32)return;d.order32=draftOrder2952();d.cursor32=0;d.log32=[];d.passed32=!!d.passed;save();}
function current32(){let d=s.draft;return d.order32[d.round>=2&&d.round%2===0?d.order32.length-1-d.cursor32:d.cursor32];}
function finish32(){let d=s.draft;s.draftHistory32??=[];s.draftHistory32.push({year:s.year,entries:d.log32.slice(),previous:d.news.slice()});s.offStage=4;stop32();}
function step32(id){if(s.offStage!==3)return false;setup32();let d=s.draft,i=current32(),t=s.teams[i],pool=d.pool.filter(p=>!d.used.includes(p.id));pool=pool.filter(p=>p.privateClub155==null||p.privateClub155===i);let p;if(i===s.club&&!d.passed32&&t.players.length<70&&pool.length){if(id===undefined)return false;if(id===-1)d.passed32=true;else{p=pool.find(q=>q.id===id);if(!p)return false;}}else if(i!==s.club&&t.players.length<draftCap2952(i))p=pool.sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];let entry={round:d.round+1,team:i,name:p?.name||'指名なし',pos:p?.pos||'',id:p?.id,mark:p?.mark||'',result:'終了'};if(p){d.used.push(p.id);if(Math.random()<.04)entry.result='辞退';else{p.farm=true;t.players.push(p);entry.result='指名';}d.news.push(t.name+'：'+p.name+' '+entry.result);}d.log32.push(entry);d.cursor32++;if(d.cursor32>=d.order32.length){d.cursor32=0;d.round++;}if(d.round>=10||(d.cursor32===0&&d.log32.filter(e=>e.round===d.round).length===d.order32.length&&d.log32.filter(e=>e.round===d.round).every(e=>e.result==='終了')))finish32();save();return true;}
function pick32(id){if(current32()!==s.club&&!s.draft?.lottery233?.repick254)return;if(!confirm(id===-1?'残りの指名を終了しますか？':'指名を確定しますか？'))return;step32(id);render();}
function next32(){stop32();step32();render();}
function skip32(){stop32();for(let n=0;n<s.teams.length*10&&s.offStage===3;n++)if(!step32())break;render();}
function auto32(){stop32();timer32=setInterval(()=>{if(!open32||s.offStage!==3||!step32()){stop32();render();return;}render();},650);render();}
let draftHistoryMode4197='all';
function draftHistoryRows4197(entries){const own=entries.filter(e=>e.team===s.club&&e.result==='指名'),ended=new Set(),rows=entries.filter(e=>{if(e.result==='終了'){if(ended.has(e.team))return false;ended.add(e.team);}return draftHistoryMode4197==='all'||e.team===s.club;});return `<small>自球団獲得 ${own.length}人</small><div class="draftlog32">${rows.map(e=>`<p class="${e.team===s.club?'own':''}">${e.round}巡 ${escape252(s.teams[e.team]?.name||'不明')}：${escape252(e.mark||'')}${name4197(e.id,e.name,e.pos)} ${escape252(e.pos||'')} (${escape252(e.result||'')})</p>`).join('')||'<p>指名履歴なし</p>'}</div>`;}
function log32(entries){return `<div class="draftHistory4197"><label>指名履歴 <select onchange="draftHistoryMode4197=this.value;refreshDraftHistory4197()"><option value="all" ${draftHistoryMode4197==='all'?'selected':''}>全球団</option><option value="own" ${draftHistoryMode4197==='own'?'selected':''}>自球団</option></select></label><div class="draftHistoryRows4197">${draftHistoryRows4197(entries)}</div></div>`;}
function refreshDraftHistory4197(){const entries=s.offStage===3?s.draft?.log32:s.draftHistory32?.at(-1)?.entries;for(const el of document.querySelectorAll('.draftHistory4197')){el.querySelector('select').value=draftHistoryMode4197;el.querySelector('.draftHistoryRows4197').innerHTML=draftHistoryRows4197(entries||[]);paintNames2934(el);}}
function name4197(id,name,pos){return `<span data-player2934="${escape252(String(id??''))}" data-pos4197="${escape252(pos||'')}">${escape252(name||'')}</span>`;}
function draftView32(el){setup32();let d=s.draft,t=s.teams[s.club],mine=current32()===s.club&&!d.passed32&&t.players.length<70&&d.pool.some(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===s.club));el.innerHTML=`<h2>新人ドラフト会議 ${d.round+1}/10巡</h2><p>指名中：${s.teams[current32()].name} (${d.cursor32+1}/${d.order32.length})</p><div class="draftbar153">${mine?'<b>自球団の指名順</b> <button onclick="pick32(-1)">指名終了</button>':`<button onclick="next32()">次の球団</button><button onclick="auto32()">自動進行</button><button onclick="stop32();render()">停止</button><button onclick="skip32()">自球団まで進む</button>`}</div><p>保有 ${t.players.length}/70・事前調査結果を反映</p><table><tr><th>順</th><th>球団</th><th>今回の指名</th></tr>${d.order32.map((i,k)=>{let e=d.log32.find(x=>x.round===d.round+1&&x.team===i);return `<tr class="${i===s.club?'own':''}"><td>${k+1}</td><td>${s.teams[i].name}</td><td>${e?e.mark+e.name+' '+e.result:k===d.cursor32?'指名中':'待機'}</td></tr>`}).join('')}</table><h3>指名履歴</h3>${log32(d.log32)}<h3>候補選手</h3><div class="scroll draftscroll153">${[true,false].map(pitch=>`<table><thead>${header1531(pitch)}</thead><tbody>${d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===s.club)&&(p.pos==='投')===pitch).map(p=>`<tr><td>${p.mark||''}${p.name}<br>${p.age}歳 ${p.pos}</td>${compact1531(p)}<td><button ${true?'disabled':''} onclick="investigateDraft(${p.id})">調査終了</button><button ${mine?'':'disabled'} onclick="pick32(${p.id})">指名</button></td></tr>`).join('')}</tbody></table>`).join('')}</div>`;}
const offRender32=renderOffseason;renderOffseason=function(){let el=$('offseason'),page=$('offPage'),body=$('offBody32');if(s.day!==seasonLength493(s.teams)){open32=false;page.hidden=true;offRender32();return;}if(s.offStage===3){draftView32(el);}else offRender32();if(!open32){page.hidden=true;el.innerHTML='<p>'+labels32[s.offStage||0]+'</p><button onclick="openOff32()">オフシーズン専用ページへ</button>';return;}page.hidden=false;$('offNav32').innerHTML='<h2>'+s.year+'年 オフシーズン</h2><div class="offnav32">'+labels32.map((x,i)=>i===5?'':`<span>${i<(s.offStage||0)?'✓':i===(s.offStage||0)?'▶':'・'}${x}</span>`).join('')+'</div>';body.replaceChildren(...el.childNodes);el.innerHTML='<button onclick="openOff32()">専用ページへ</button>';if(s.offStage===4){let h=s.draftHistory32?.at(-1);if(h?.year===s.year){let div=document.createElement('details');div.innerHTML='<summary>新人ドラフト結果</summary>'+log32(h.entries);body.prepend(div);}}};
const tab32=tab;tab=function(i){tab32(i);if(i!==0){open32=false;stop32();$('offPage').hidden=true;}else if(open32){$('offPage').hidden=false;}};
const renderAll32=render;render=function(){renderAll32();if(open32&&s.day===seasonLength493(s.teams)){$('home').hidden=true;let m=$('marketPanel');if(s.offStage===4&&m){let holder=document.createElement('div');holder.innerHTML=m.innerHTML;$('offBody32').append(holder);m.innerHTML='';}}else if(currentTab===0){$('home').hidden=false;}};


function group33(entries){return s.teams.map((t,i)=>{let a=entries.filter(e=>e.team===i&&e.result==='指名');return `<details><summary>${t.name}：${a.length}人獲得</summary>${a.map(e=>`<p>${e.round}巡 ${e.mark}${e.name} ${e.pos}</p>`).join('')}</details>`}).join('');}
function autoPick33(all){let d=s.draft,t=s.teams[s.club];if(current32()!==s.club)return;do{if(current32()===s.club){let p=d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===s.club)).sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];if(!step32(p?.id??-1))break;}else if(!step32())break;}while(all&&s.offStage===3);render();}
function eligible33(t){let a=t.players.filter(p=>activeEligible(t,p));return a.length>=5?a:[...a,...t.players.filter(p=>!a.includes(p)&&!p.injury&&p.contract<=1&&t.players.filter(q=>q.pos===p.pos).length>(p.pos==='投'?5:1))];}
function submit33(){let ids=[...document.querySelectorAll('.a33:checked')].map(e=>+e.value),n=Math.min(5,eligible33(s.teams[s.club]).length);if(ids.length!==n||!n)return alert('候補を'+n+'人選択してください');s.draft.a33={phase:'vote',pools:s.teams.map((t,i)=>i===s.club?ids:eligible33(t).sort((a,b)=>a.g-b.g).slice(0,5).map(p=>p.id)),moves:[]};save();render();}
function options33(i){let a=s.draft.a33;return a.pools.flatMap((ids,j)=>j===i?[]:ids.map(id=>({j,p:s.teams[j].players.find(p=>p.id===id)}))).filter(x=>x.p);}
function vote33(){let a=s.draft.a33,id=+($('vote33')?.value||0);if(!options33(s.club).some(x=>x.p.id===id))return;a.prefs=s.teams.map((t,i)=>i===s.club?id:options33(i).sort((x,y)=>draftScore(t,y.p)-draftScore(t,x.p))[0]?.p.id);a.votes=s.teams.map((t,i)=>a.prefs.filter(id=>a.pools[i].includes(id)).length);a.remaining=s.teams.map((_,i)=>i);a.current=a.remaining.slice().sort((i,j)=>a.votes[j]-a.votes[i]||pct(s.teams[i])-pct(s.teams[j]))[0];a.start=a.current;a.chain=[];a.phase='pick';save();render();}
function choices33(){let a=s.draft.a33,i=a.current;return options33(i).filter(x=>(a.remaining.includes(x.j)&&!a.chain.includes(x.j)||x.j===a.start&&a.chain.length>0)&&!(x.j===a.start&&a.remaining.length-a.chain.length===2)&&a.pools[i].some(id=>{let p=s.teams[i].players.find(q=>q.id===id);return p&&canReplace(s.teams[i],p,x.p)})).filter(x=>{let prev=a.moves.at(-1);if(a.chain.length&&prev){let out=s.teams[i].players.find(p=>p.id===prev.id);if(!out||!canReplace(s.teams[i],out,x.p))return false;}if(x.j===a.start){let first=a.moves.find(m=>m.to===a.start);let incoming=s.teams[first.from].players.find(p=>p.id===first.id);return canReplace(s.teams[a.start],x.p,incoming);}return true;});}
function pickActive33(id){let a=s.draft.a33,i=a.current,opts=choices33(),x=id===undefined?opts.find(x=>x.p.id===a.prefs[i])||opts[0]:opts.find(x=>x.p.id===id);if(!x)return alert('成立可能な候補がありません。候補提出からやり直してください');a.moves.push({to:i,from:x.j,id:x.p.id,name:x.p.name});a.chain.push(i);if(x.j===a.start){a.remaining=a.remaining.filter(j=>!a.chain.includes(j));a.chain=[];if(!a.remaining.length){let transfers=a.moves.map(m=>({...m,p:s.teams[m.from].players.find(p=>p.id===m.id)}));for(let m of transfers){let t=s.teams[m.to],out=transfers.find(q=>q.from===m.to);t.players[t.players.indexOf(out.p)]=m.p;delete t.order;delete t.rotation;marketLog('現役ドラフト：'+m.name+' → '+t.name);}s.activeYear=s.year;a.phase='done';}else{a.start=a.current=a.remaining.slice().sort((i,j)=>a.votes[j]-a.votes[i])[0];}}else a.current=x.j;save();render();}
function activeView33(){let a=s.draft.a33,t=s.teams[s.club],info=p=>`${p.name} ${p.pos} ${p.age}歳 ${p.salary}万円<br>${ability153(p)}`;if(!a)return '<h3>現役ドラフト：候補提出</h3><p>原則5人。候補不足時は条件緩和。</p><div class="draftbar153"><button onclick="submit33()">提出確定</button></div>'+eligible33(t).map(p=>`<p><label><input type="checkbox" class="a33" value="${p.id}">${info(p)}</label></p>`).join('');let log=a.moves.map(m=>`<p>${s.teams[m.to].name} ← ${s.teams[m.from].name} ${m.name}</p>`).join('');if(a.phase==='done')return '<h3>移籍結果</h3>'+log+'<button onclick="offNext()">次へ</button>';if(a.phase==='vote')return '<h3>全候補公開・希望投票</h3>'+a.pools.map((ids,i)=>`<details><summary>${s.teams[i].name} ${ids.length}人</summary>${ids.map(id=>info(s.teams[i].players.find(p=>p.id===id))).join('<hr>')}</details>`).join('')+`<select id="vote33">${options33(s.club).map(x=>`<option value="${x.p.id}">${s.teams[x.j].name} ${x.p.name}</option>`).join('')}</select><button onclick="vote33()">投票確定</button>`;return '<h3>希望票集計・指名会議</h3>'+a.votes.map((v,i)=>`${s.teams[i].name} ${v}票`).join(' / ')+'<h3>指名中：'+s.teams[a.current].name+'</h3>'+log+(a.current===s.club?choices33().map(x=>`<p>${s.teams[x.j].name} ${info(x.p)} <button onclick="pickActive33(${x.p.id})">指名</button></p>`).join(''):'<button onclick="pickActive33()">次の球団の指名</button>')+'<button onclick="if(confirm(&quot;候補提出からやり直しますか？&quot;)){delete s.draft.a33;save();render();}">やり直す</button>';}
const r33=render;render=function(){r33();if(!open32||s.day!==seasonLength493(s.teams))return;let b=$('offBody32');if(s.offStage===3&&current32()===s.club)b.querySelector('.draftbar153')?.insertAdjacentHTML('beforeend','<button onclick="autoPick33(false)">今巡お任せ</button><button onclick="autoPick33(true)">残りお任せ</button>');if(s.offStage===4){let h=s.draftHistory32?.at(-1);if(s.faYear!==s.year){faPrepare();return;}let fa=s.faDone!==s.year;b.innerHTML=(h?.year===s.year?'<h3>球団別ドラフト結果</h3>'+group33(h.entries):'')+(fa?'<h3>FA補強</h3>'+s.faPool.map(f=>{let p=s.teams[f.team].players.find(p=>p.id===f.id);return p?`<p>${p.name} ${s.teams[f.team].name} ${p.salary}万円 ${f.team!==s.club?`<button onclick="faBid(${p.id})">交渉</button>`:'残留予定'}</p>`:''}).join('')+'<button onclick="faFinish()">FA終了・次へ</button>':'<h3>自由契約補強</h3>'+((s.freeAgents||[]).map(p=>`<p>${p.name} ${p.pos} ${p.salary}万円 <button onclick="signFree(${p.id})">獲得</button></p>`).join('')||'候補なし')+'<button onclick="offNext()">補強終了・次へ</button>');}if(s.offStage===5&&s.activeYear!==s.year||s.offStage===5&&s.draft.a33)b.innerHTML=activeView33();};

function pro154(p){if(!p.proEntry){const first=historyLookup3025(s).first.get(p.id),rookie=draftYears3025(s).get(p.id);p.proEntry=rookie!==undefined?rookie+1:Math.min(first??s.year,s.year-Math.max(0,p.age-18));}return Math.max(1,s.year-p.proEntry+1);}
function label154(p){return `${p.name} ${p.twoWay===true||p.twoWay?.enabled===true?'二刀流':p.pos} ${p.age}歳・プロ${pro154(p)}年目${p.proEntry===s.year?'（新人）':''}`;}
function stat154(p,farm=false){if(!p)return '記録なし';let q=farm?p.farmStat:p;if(!q)return '記録なし';let n=k=>q[k]||0;return p.pos==='投'?`登板 ${n('g')} / 投球回 ${Math.floor(n('outs')/3)}.${n('outs')%3} / 防御率 ${n('outs')?(27*n('er')/n('outs')).toFixed(2):'—'} / 奪三振 ${n(farm?'k':'pk')}`:`試合 ${n('g')} / 打率 ${n('ab')?(n('h')/n('ab')).toFixed(3):'—'} / 安打 ${n('h')} / 本塁打 ${n('hr')}${farm?'':' / 打点 '+n('rbi')}`;}
function career154(rows,p,farm){let a={pos:p.pos},keys=['g','ab','h','hr','rbi','outs','er','k','pk'];let valid=rows.filter(q=>!farm||q.farmStat);if(!valid.length)return '記録なし';let sum=Object.fromEntries(keys.map(k=>[k,valid.reduce((v,q)=>v+((farm?q.farmStat:q)[k]||0),0)]));return stat154(farm?{...a,farmStat:sum}:{...a,...sum},farm);}
function renew154(id){let p=s.teams[s.club].players.find(q=>q.id===id);if(!p||s.offStage!==2||p.contract>1||p.renewed===s.year)return;let v=prompt('提示年俸（万円）',salaryTarget(p));if(v===null)return;let offer=Number(v);let y=prompt('契約年数（正の整数・固定上限なし）',1);if(y===null)return;let years=Number(y);if(!Number.isSafeInteger(years)||years<1||!Number.isSafeInteger(offer)||offer<1)return alert('正の整数を入力してください');let target=salaryTarget(p),remaining=Math.max(1,42-p.age),threshold=target*(.85+Math.max(0,years-remaining)*.12+Math.max(0,years-3)*.025);if(offer<threshold)return alert('契約拒否：年俸または契約期間を見直してください。再交渉できます。');p.salary=offer;p.contract=years;p.renewed=s.year;save();render();}
function contract154(){let t=s.teams[s.club];return '<h2>契約更改</h2><p>未交渉は自動更改。過去の二軍記録がない年度は記録なし。初期選手のプロ年数は推定。</p><div class="draftbar153"><button onclick="offNext()">契約終了・次へ</button></div>'+t.players.filter(p=>!s.draft.slots.some(x=>x.id===p.id)).map(p=>{return `<details><summary>${label154(p)} ／ ${p.salary}万円 ／ ${p.renewed===s.year?'更改済・契約'+p.contract+'年':p.contract>1?'残'+p.contract+'年':'希望 '+salaryTarget(p)+'万円'}</summary><p>一軍：${stat154(p)}</p><p>二軍：${stat154(p,true)}</p><div class="scroll"><table><thead>${header1531(p.pos==='投')}</thead><tbody><tr><td>${p.name}</td>${compact1531({...p,est:p.a,mark:''})}<td></td></tr></tbody></table></div>${p.contract<=1&&p.renewed!==s.year?`<button onclick="renew154(${p.id})">契約提示</button><button onclick="releasePlayer(${p.id})">自由契約</button>`:''}</details>`}).join('');}
const render154=render;render=function(){render154();if(open32&&s.day===seasonLength493(s.teams)&&s.offStage===2)$('offBody32').innerHTML=contract154();};
const step154=step32;step32=function(id){let d=s.draft,old=d.log32?.length||0,ok=step154(id);if(ok){let e=d.log32?.[old];if(e?.result==='指名'){let p=s.teams[e.team].players.find(q=>q.id===e.id);if(p)p.proEntry=s.year+1;save();}}return ok;};
const pos154=positionLabel;positionLabel=function(p){return (p.twoWay===true||p.twoWay?.enabled===true?'二刀流':pos154(p))+' <small>プロ'+pro154(p)+'年目</small>';};


const setup155=setup32;setup32=function(){let d=s.draft;if(!d.order32&&!d.privateReady155){d.privateReady155=true;for(let i=0;i<s.teams.length;i++){if(i===s.club&&d.discovery433)continue;let n=1+rand(3);for(let k=0;k<n;k++){let p=prospect(['捕','一','二','三','遊','左','中','右','外','投'][rand(10)]);p.privateClub155=i;p.source='独自発掘';d.pool.push(p);}}}setup155();};
function extraCandidates155(i){let a=s.draft.a33;return a.pools[i].map(id=>s.teams[i].players.find(p=>p.id===id)).filter(Boolean);}
function extraPrepare155(){let a=s.draft.a33;if(a.extra155||a.extraEnd155)return;let eligible=s.teams.map((t,i)=>extraCandidates155(i).length>0);a.extra155={round:2+(a.extraHistory155||[]).length,eligible,wants:eligible.map((v,i)=>i===s.club?null:v&&Math.random()<.45)};save();}
function extraVote155(yes){let a=s.draft.a33,e=a.extra155;if(!e||e.wants[s.club]!==null)return;e.wants[s.club]=yes&&e.eligible[s.club];let ids=e.wants.map((v,i)=>v?i:-1).filter(i=>i>=0);if(ids.length<2){a.extraEnd155=true;e.reason='希望球団が2球団未満';}else{e.pending=ids;e.moves=[];}save();render();}
function extraOptions155(i){let e=s.draft.a33.extra155;return e.pending.filter(j=>j!==i).flatMap(j=>extraCandidates155(j).flatMap(p=>extraCandidates155(i).filter(q=>canReplace(s.teams[i],q,p)&&canReplace(s.teams[j],p,q)).map(q=>({j,p,q}))));}
function extraStep155(id,out){let a=s.draft.a33,e=a.extra155;if(!e?.pending?.length)return;let i=e.pending[0],opts=extraOptions155(i),x=id==null?opts[0]:opts.find(z=>z.p.id===id&&z.q.id===out);if(id!=null&&!x)return;if(x){let t=s.teams[i],u=s.teams[x.j];t.players[t.players.indexOf(x.q)]=x.p;u.players[u.players.indexOf(x.p)]=x.q;for(let z of [t,u]){delete z.order;delete z.rotation;}e.moves.push(`${t.name} ← ${x.p.name} ／ ${u.name} ← ${x.q.name}`);marketLog('現役ドラフト追加：'+e.moves.at(-1));e.pending=e.pending.filter(j=>j!==i&&j!==x.j);}else e.pending.shift();if(e.pending.length<2){a.extraHistory155??=[];a.extraHistory155.push({...e});if(!e.moves.length)a.extraEnd155=true;else delete a.extra155;}save();render();}
const activeView155=activeView33;activeView33=function(){let a=s.draft.a33;if(a?.phase!=='done')return activeView155();extraPrepare155();let e=a.extra155,history=(a.extraHistory155||[]).map(r=>`<h4>${r.round}巡目</h4>${r.moves.join('<br>')}`).join('');let base=activeView155().replace('<button onclick="offNext()">次へ</button>','')+history;if(a.extraEnd155)return base+'<p>追加指名終了</p><div class="bar155"><button onclick="offNext()">次へ</button></div>';let status=e.wants.map((v,i)=>`${s.teams[i].name}：${v===null?'未回答':v?'参加希望':'不参加'}`).join('<br>');if(e.wants[s.club]===null)return base+`<h3>${e.round}巡目に参加しますか？</h3>${status}<div class="bar155"><button onclick="extraVote155(true)" ${e.eligible[s.club]?'':'disabled'}>参加</button><button onclick="extraVote155(false)">不参加</button></div>`;let i=e.pending?.[0];return base+`<h3>${e.round}巡目</h3>${status}<p>${(e.moves||[]).join('<br>')}</p>`+(i===s.club?extraOptions155(i).map(x=>`<p>${s.teams[x.j].name} ${x.p.name} ${ability153(x.p)}<button onclick="extraStep155(${x.p.id},${x.q.id})">${x.q.name}と交換</button></p>`).join('')+'<div class="bar155"><button onclick="extraStep155()">お任せ</button></div>':'<div class="bar155"><button onclick="extraStep155()">次の球団</button></div>');};
const r155=render;render=function(){r155();if(open32&&s.offStage===5){let b=$('offBody32');if(!b.querySelector('.bar155')){let btn=[...b.querySelectorAll('button')].find(x=>x.textContent==='次の球団の指名'||x.textContent==='投票確定');if(btn){let bar=document.createElement('div');bar.className='bar155';bar.append(btn);b.prepend(bar);}}}};


let auto156=null, autoError156='';
function stop156(){if(auto156!==null)clearInterval(auto156);auto156=null;}
function autoTick156(){if(live)throw Error('観戦を終了してください');if(s.day<seasonLength493(s.teams)){let t=s.teams[s.club];delete t.order;delete t.rotation;for(let p of t.players)p.training='auto';advance(7);return;}open32=true;switch(s.offStage||0){case 0:offStart();break;case 1:case 2:offNext();break;case 3:setup32();if(current32()===s.club)autoPick33(true);else skip32();break;case 4:if(s.faYear!==s.year)faPrepare();else if(s.faDone!==s.year){autoFA21();faFinish();}else {autoFree21();offNext();}break;case 5:{let a=s.draft.a33;if(!a){let ids=eligible33(s.teams[s.club]).sort((a,b)=>a.g-b.g).slice(0,5).map(p=>p.id);if(!ids.length)throw Error('現役ドラフト候補不足');s.draft.a33={phase:'vote',pools:s.teams.map((t,i)=>i===s.club?ids:eligible33(t).sort((a,b)=>a.g-b.g).slice(0,5).map(p=>p.id)),moves:[]};save();render();}else if(a.phase==='vote'){let x=options33(s.club).sort((a,b)=>draftScore(s.teams[s.club],b.p)-draftScore(s.teams[s.club],a.p))[0];if(!x)throw Error('投票候補不足');$('vote33').value=x.p.id;vote33();}else if(a.phase==='pick'){if(!choices33().length)throw Error('現役ドラフト成立候補不足');pickActive33();}else if(a.phase==='done'){extraPrepare155();if(a.extraEnd155)offNext();else if(a.extra155.wants[s.club]===null)extraVote155(a.extra155.eligible[s.club]&&Math.random()<.45);else extraStep155();}break;}case 6:{let old=window.confirm;try{window.confirm=()=>true;nextYear();}finally{window.confirm=old;}break;}}}
function start156(){if(auto156!==null)return;autoError156='';auto156=setInterval(()=>{try{autoTick156();}catch(e){stop156();autoError156=e.message;render();}},180);render();}
let edit156=null;
function lineup156(kind,i,id){let t=s.teams[s.club],key=kind==='bat'?'order':'rotation',a=[...document.querySelectorAll('.'+kind+'pick')].map(x=>+x.value);let j=a.indexOf(id);if(j>=0)[a[i],a[j]]=[a[j],a[i]];else a[i]=id;t[key]=a;edit156=null;save();render();}
function move156(kind,i,d){let a=[...document.querySelectorAll('.'+kind+'pick')].map(x=>+x.value);if(i+d>=0&&i+d<a.length)lineup156(kind,i,a[i+d]);}
function editPick156(kind,i){edit156={kind,i};render();}
function roster156(){for(let [kind,box] of [['bat','lineup'],['pit','rotation']]){let el=$(box),sels=[...el.querySelectorAll('select')],ps=available(s.teams[s.club]).filter(p=>(p.pos==='投')===(kind==='pit'));el.innerHTML=sels.map((sel,i)=>{let p=ps.find(p=>p.id===+sel.value);if(!p)return '';return `<div class="row156"><input type="hidden" class="${kind}pick" value="${p.id}"><b>${i+1} ${label154(p)}</b><div>${abilityView221(p)}</div><button onclick="move156('${kind}',${i},-1)" ${i===0?'disabled':''}>↑</button><button onclick="move156('${kind}',${i},1)" ${i===sels.length-1?'disabled':''}>↓</button><button onclick="editPick156('${kind}',${i})">選手変更</button></div>`}).join('');if(edit156?.kind===kind){el.insertAdjacentHTML('beforeend',`<div class="row156"><b>${edit156.i+1}番の候補</b><button onclick="edit156=null;render()">閉じる</button>${ps.map(p=>`<div class="row156">${label154(p)}<div>${abilityView221(p)}</div><button onclick="lineup156('${kind}',${edit156.i},${p.id})">選択</button></div>`).join('')}</div>`);}}}
const draw156=drawWatch;drawWatch=function(){draw156();let f=live?live.frame:replay.g.logs[replay.i-1],pair=live?live.pair:[replay.g.h,replay.g.a],logs=live?f.logs:replay.g.logs.slice(0,replay.i),n=Math.max(9,f?.inn||1),scores=Array.from({length:n},()=>[0,0]);for(let x of logs||[])if(scores[x.inn-1])scores[x.inn-1][x.side]+=x.sc||0;$('results').insertAdjacentHTML('afterbegin',`<div class="score"><table><tr><th>球団</th>${scores.map((_,i)=>`<th>${i+1}</th>`).join('')}<th>計</th></tr>${[0,1].map(j=>`<tr><td>${escape252(watchTeamName4216(pair[1-j]))}</td>${scores.map((x,i)=>`<td>${i+1>(f?.inn||1)?'—':x[j]}</td>`).join('')}<td>${f?.runs?.[j]||0}</td></tr>`).join('')}</table></div>`);};
const render156=render;render=function(){render156();roster156();let e=$('autoPanel156');e.innerHTML=`<button onclick="start156()" ${auto156!==null?'disabled':''}>完全オート開始</button><button onclick="stop156();render()" ${auto156===null?'disabled':''}>停止</button><small>${autoError156|| (auto156!==null?'自動運営中':'試作：補強は既存AI処理、追加現役ドラフトは不参加')}</small>`;};

// Staff and uniform numbers: additive save migration.
function staff16(t,role,base){return {name:['森','石井','藤田','岡田','西村','井上'][rand(6)]+' '+['誠','修','健','浩','亮'][rand(5)],role,age:38+rand(20),skill:base,cap:Math.min(95,base+5+rand(20)),years:1+rand(3),tenure445:0,salary:Math.round(500+base*20),history:[],specialty444:staffNewSpecialty444(role)};}
function ensure16(){ensureEconomy();for(const t of s.teams){if(!t.staff16)t.staff16={manager:staff16(t,'監督',50),coach:staff16(t,'コーチ',t.econ.coach),scout:staff16(t,'スカウト',t.econ.scout),history:[],auto:true};let used=new Set((s.numbers373||[]).filter(x=>x.club===s.teams.indexOf(t)).map(x=>x.number));for(const p of t.players){if(!Number.isInteger(p.number16)||p.number16<0||p.number16>99||used.has(p.number16))delete p.number16;else used.add(p.number16);}for(const p of t.players)if(p.number16==null){let n=0;while(n<100&&used.has(n))n++;if(n>=100)continue;p.number16=n;used.add(n);(p.numberHistory16??=[]).push({year:s.year,team:t.name,number:n});}}}
function number16(id){ensure16();let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p)return;let v=prompt('背番号（0〜99）',p.number16);if(v===null)return;let n=Number(v);if(!v.trim()||!Number.isInteger(n)||n<0||n>99||(s.numbers373||[]).some(x=>x.club===s.club&&x.number===n)||t.players.some(q=>q!==p&&q.number16===n))return alert('使用可能な番号を入力してください');if(n!==p.number16){p.number16=n;(p.numberHistory16??=[]).push({year:s.year,team:t.name,number:n});}save();render();}
function replace16(k){staffOpen443(k);}
function renew16(k){if(live||auto156!==null)return;ensure16();let a=s.teams[s.club].staff16;if(!['coach','scout'].includes(k)||a[k].years>0)return;const n=staffTerm445();if(!n)return;a[k].years=n;save();render();}
const econYear16=economyYear;economyYear=function(){ensure16();econYear16();for(const t of s.teams){let a=t.staff16;for(const k of ['manager','coach','scout']){let p=a[k];p.age++;p.tenure445=(p.tenure445??p.history.length)+1;p.years=Math.max(0,p.years-1);p.skill=clamp(p.skill+(p.age<55?rand(3)-1:-rand(3)),1,p.cap);p.history.push({year:s.year,skill:p.skill,w:t.w,l:t.l});if(p.age>=70||(p.years===0&&(t!==s.teams[s.club]||a.auto||k==='manager'))){if(p.age>=70||Math.random()<.35){a.history.push({...p,end:s.year});a[k]=staffAuto445(t,k,p);}else p.years=3;}}t.econ.coach=a.coach.skill;t.econ.scout=a.scout.skill;}};
const econRender16=renderEconomy;renderEconomy=function(){ensure16();econRender16();let t=s.teams[s.club],a=t.staff16;$('economyPanel').insertAdjacentHTML('beforeend',`<details><summary>スタッフ管理</summary><p>個人能力・契約期間（試作）</p>${['manager','coach','scout'].map(k=>{let p=a[k];return `<p><b>${p.role} ${p.name}</b> ${p.age}歳 / 能力 ${p.skill} / 残り${p.years}年 / 年俸 ${p.salary}万円 ${k!=='manager'&&!p.years?`<button onclick="renew16('${k}')">更新</button><button onclick="replace16('${k}')">交代</button>`:''}</p>`}).join('')}<button onclick="s.teams[s.club].staff16.auto=!s.teams[s.club].staff16.auto;save();render()">スタッフ自動更新 ${a.auto?'ON':'OFF'}</button></details><details><summary>背番号管理</summary>${t.players.slice().sort((a,b)=>a.number16-b.number16).map(p=>`<p><b>${p.number16}</b> ${p.name} ${p.pos} <button onclick="number16(${p.id})">変更</button></p>`).join('')}</details>`);};

// Integrated farm standings and dedicated viewing screen.
function farmTable17(){return s.farm17??={year:s.year,start:s.day,teams:s.teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),w:0,l:0,d:0,rf:0,ra:0}))};}
const farmBase17=farmDay;farmDay=function(){let f=farmTable17(),before=s.teams.map(t=>t.players.reduce((a,p)=>a+(p.farmStat?.h||0)+2*(p.farmStat?.hr||0),0));farmBase17();if(s.day%6===0)return;let runs=s.teams.map((t,i)=>Math.max(0,Math.round((t.players.reduce((a,p)=>a+(p.farmStat?.h||0)+2*(p.farmStat?.hr||0),0)-before[i])*.45)));for(let [h,a] of s.schedule[s.day-1]){let x=f.teams[h],y=f.teams[a],r=runs[h],q=runs[a];x.rf+=r;x.ra+=q;y.rf+=q;y.ra+=r;if(r>q){x.w++;y.l++;}else if(r<q){x.l++;y.w++;}else{x.d++;y.d++;}}};
function standings17(f){return farmStandings4219(s,f);}
function farmStandings4219(world,f){const teams=farmMembers4219(world,f);return leagueIndices(teams).map(l=>`<h4>${leagueLabel(l)}リーグ</h4><div class="scroll"><table><tr><th>球団</th><th>勝</th><th>敗</th><th>分</th><th>勝率</th></tr>${rankTeams4119(teams,l).map(({t})=>`<tr><td>${escape252(t.name)}</td><td>${t.w}</td><td>${t.l}</td><td>${t.d}</td><td>${rate(t.w,t.w+t.l)}</td></tr>`).join('')}</table></div>`).join('');}
const farmRender17=renderFarm;renderFarm=function(){farmRender17();let f=farmTable17();$('farmPanel').insertAdjacentHTML('afterbegin',`<details open><summary>二軍順位表（簡易試合）</summary><small>導入時点以降の記録。個人成績から得点を推定。</small>${standings17(f)}</details><details><summary>二軍個人成績ランキング</summary>${[['h','安打'],['hr','本塁打'],['k','奪三振']].map(([k,n])=>`<h4>${n}</h4>${s.teams.flatMap(t=>t.players.map(p=>({p,t}))).filter(x=>x.p.farmStat?.[k]>0).sort((a,b)=>b.p.farmStat[k]-a.p.farmStat[k]).slice(0,10).map(({p,t})=>`<p>${p.name}（${t.name}） ${p.farmStat[k]}</p>`).join('')||'記録なし'}`).join('')}</details><details><summary>過去の二軍順位</summary>${(s.farmHistory17||[]).slice().reverse().map(y=>`<details><summary>${y.year}年</summary>${standings17(y)}</details>`).join('')||'記録なし'}</details>`);};
const year17=nextYear;nextYear=function(){let old=s.year,f=farmTable17();year17();if(s.year!==old){(s.farmHistory17??=[]).push(f);delete s.farm17;farmTable17();save();render();}};
const watch17=drawWatch;drawWatch=function(){watch17();document.body.classList.add('watch17');};
const render17=render;render=function(){document.body.classList.remove('watch17');render17();if(live||replay)document.body.classList.add('watch17');};


// Historical honours: derived from recorded seasons, not simulated retroactively.
function honours171(){let bat=recordRows('career','all','b'),pit=recordRows('career','all','p'), retired=new Set(s.retired.map(p=>p.id));return [...bat,...pit].filter(p=>retired.has(p.id)&&(p.pos==='投'?p.w>=200||p.pk>=2500:p.h>=2000||p.hr>=400));}
function history171(){let el=$('recordTable');let h=honours171();let clubs=s.teams.map((t,i)=>{let rows=s.history.map(y=>({year:y.year,t:y.teams[i],rank:leagueMembers490(y.teams,teamLeague493(y.teams[i],i)).sort((a,b)=>pct(b)-pct(a)).indexOf(y.teams[i])+1})).filter(x=>x.t);return `<details><summary>${t.name}：記録 ${rows.length}年</summary><table><tr><th>年度</th><th>順位</th><th>勝</th><th>敗</th></tr>${rows.slice().reverse().map(x=>`<tr><td>${x.year}</td><td>${x.rank}</td><td>${x.t.w}</td><td>${x.t.l}</td></tr>`).join('')}</table></details>`;}).join('');el.insertAdjacentHTML('afterend',`<section id="history171"><details><summary>殿堂候補（暫定基準）</summary><small>引退済み・保存された一軍通算成績のみ。正式な殿堂入りではありません。</small>${h.map(p=>`<p><button onclick="recordDetail(${p.id})">${nameHTML2934(p)}</button> ${p.team}：${p.pos==='投'?`${p.w||0}勝 / ${p.pk||0}奪三振`:`${p.h||0}安打 / ${p.hr||0}本塁打`}</p>`).join('')||'<p>候補なし</p>'}</details><details><summary>球団別年度成績</summary>${clubs}</details></section>`);}
const records171=renderRecords;renderRecords=function(){document.getElementById('history171')?.remove();records171();history171();};


// Historical awards based on completed seasons only.
function honours172(){let rows=new Map();for(const y of s.history)for(const t of y.teams)for(const p of t.players){let a=rows.get(p.id)||{id:p.id,name:p.name,pos:p.pos,h:0,hr:0,w:0,pk:0,g:0,clubs:{}};for(const k of ['h','hr','w','pk','g'])a[k]+=p[k]||0;a.clubs[t.name]=(a.clubs[t.name]||0)+(p.g||0);rows.set(p.id,a);}return [...rows.values()];}
function history172(){let rows=honours172(),ret=new Set(s.retired.map(p=>p.id)),hall=rows.filter(p=>ret.has(p.id)&&(p.pos==='投'?p.w>=200||p.pk>=2500:p.h>=2000||p.hr>=400));let elite=hall.filter(p=>p.pos==='投'?p.w>=300||p.pk>=3500:p.h>=3000||p.hr>=600);let positions=['投','捕','一','二','三','遊','左','中','右'];let best=positions.map(pos=>rows.filter(p=>p.pos===pos&&p.g>0).sort((a,b)=>pos==='投'?(b.w*5+b.pk/10)-(a.w*5+a.pk/10):(b.h+b.hr*3)-(a.h+a.hr*3))[0]);let show=p=>`<button onclick="recordDetail(${p.id})">${nameHTML2934(p)}</button> ${p.pos==='投'?p.w+'勝 / '+p.pk+'奪三振':p.h+'安打 / '+p.hr+'本塁打'}`;document.getElementById('history171').insertAdjacentHTML('beforeend',`<details><summary>歴代ベストナイン（暫定評価）</summary><p>保存済み一軍通算成績による自動選出。守備評価は未反映。</p>${positions.map((pos,i)=>`<p>${pos}：${best[i]?show(best[i]):'該当なし'}</p>`).join('')}</details><details><summary>殿堂入り基準達成者</summary>${hall.map(p=>'<p>'+show(p)+'</p>').join('')||'該当なし'}</details><details><summary>永久欠番の審査候補</summary><p>殿堂基準より厳しい通算基準。背番号の永久欠番登録は未実装。</p>${elite.map(p=>'<p>'+show(p)+' / '+Object.entries(p.clubs).sort((a,b)=>b[1]-a[1])[0]?.[0]+'</p>').join('')||'該当なし'}</details>`);}
const records172=renderRecords;renderRecords=function(){records172();history172();};


// Expansion planning only: no mutation of the active league or save.
function schedule18(n){if(![12,16,20,24].includes(n))throw Error('unsupported');let m=n/2, a=Array.from({length:m},(_,i)=>i), rounds=[];for(let k=0;k<m-1;k++){rounds.push(Array.from({length:m/2},(_,j)=>[a[j],a[m-1-j]]));a.splice(1,0,a.pop());}let out=[];for(let d=0;d<125;d++){let games=[];for(let l=0;l<2;l++)for(let [x,y] of rounds[d%(m-1)]){x+=l*m;y+=l*m;games.push(Math.floor(d/(m-1))%2?[y,x]:[x,y]);}out.push(games);}let inter=[];for(let d=0;d<18;d++){let games=[];for(let j=0;j<m;j++){let x=j,y=m+(j+d)%m;games.push(d%2?[y,x]:[x,y]);}inter.push(games);}out.splice(45,0,...inter);return out;}
function preview18(n){let days=schedule18(n),counts=Array(n).fill(0),home=Array(n).fill(0);for(let day of days)for(let [h,a] of day){counts[h]++;counts[a]++;home[h]++;}document.getElementById('preview18').textContent=`${n}球団・2リーグ各${n/2}球団 / ${days.length}試合日 / 全${days.flat().length}試合 / 1球団${Math.min(...counts)}〜${Math.max(...counts)}試合 / 主催${Math.min(...home)}〜${Math.max(...home)}試合（試算）`;}
const econRender18=renderEconomy;renderEconomy=function(){econRender18();$('economyPanel').insertAdjacentHTML('beforeend',`<details><summary>球団拡張計画（試算）</summary><p>現在の世界は変更しません。球団追加・拡張ドラフトは未実装です。</p>${[12,16,20,24].map(n=>`<button onclick="preview18(${n})">${n}球団</button>`).join('')}<p id="preview18"></p></details>`);preview18(12);};

// Integrated beta: preserve existing save schema.
const snap20=snapshotMarket;snapshotMarket=function(){snap20();for(let i=0;i<s.teams.length;i++)for(let p of s.marketSnapshot[i].players){let q=s.teams[i].players.find(x=>x.id===p.id);if(q){p.errors=q.errors||0;p.defense20=[q.a[6],q.a[7]];}}};
const awards20=renderAwards;renderAwards=function(){awards20();let el=$('awardTable');el.insertAdjacentHTML('beforeend',`<details><summary>守備表彰（暫定・参考選出）</summary><p>守備機会の記録が未整備のため正式な守備賞ではありません。保存済みの守備能力・失策・出場数で参考選出します。</p>${s.history.slice().reverse().map(y=>`<details><summary>${y.year}年</summary>${leagueIndices(y.teams).map(l=>['捕','一','二','三','遊','左','中','右'].map(pos=>{let rows=leagueMembers490(y.teams,l).flatMap(t=>t.players.filter(p=>p.pos===pos&&p.g>=70&&p.defense20?.every(Number.isFinite)).map(p=>({...p,team:t.name})));rows.sort((a,b)=>(b.defense20[0]+b.defense20[1]-b.errors)-(a.defense20[0]+a.defense20[1]-a.errors));let p=rows[0];return `<p>${leagueLabel(l)} ${pos}：${p?p.name+'（'+p.team+'）':'記録なし'}</p>`;}).join('')).join('')}</details>`).join('')}</details>`);};
const roster20=roster156;roster156=function(){roster20();for(let kind of ['bat','pit']){let rows=[...document.querySelectorAll('.'+kind+'pick')];rows.forEach((input,i)=>{let row=input.parentElement;row.draggable=true;row.ondragstart=e=>e.dataTransfer.setData('text/plain',kind+':'+input.value);row.ondragover=e=>e.preventDefault();row.ondrop=e=>{e.preventDefault();let [k,id]=e.dataTransfer.getData('text/plain').split(':');if(k===kind&&rows.some(x=>x.value===id))lineup156(kind,i,+id);};});}};

function clubs21(t,p){return t.positions21?.[p.id]||p.pos;}
function aptitude21(p){return {starter:Math.round(p.a[3]*.7+p.a[2]*.3),relief:Math.round(p.a[1]*.45+p.a[2]*.35+p.a[4]*.2),closer:Math.round(p.a[1]*.6+p.a[2]*.4)};}
function roleScore21(t,p,inn,lead){let r=t.roles21?.[p.id]||'auto',close=inn>=8&&lead>0&&lead<=3;return p.a[1]+p.a[2]-(p.fatigue||0)*2.5-Math.max(0,p.g-s.day*.36)*3+(r==='closer'?(close?35:-25):r==='relief'?12:r==='starter'?-30:0);}
function role21(id,r){let t=s.teams[s.club];(t.roles21??={})[id]=r;save();render();}
function pos21(id,pos){let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||!(pos===p.pos||p.extra?.apt?.[pos]>0))return;let order=t.order||[...document.querySelectorAll('.batpick')].map(x=>+x.value),other=order.map(id=>t.players.find(q=>q.id===id)).find(q=>q&&q!==p&&clubs21(t,q)===pos);if(order.includes(id)&&other)return alert('同じ守備位置の選手がいます。先に選手を入れ替えてください');(t.positions21??={})[id]=pos;save();render();}
function autoFA21(){let t=s.teams[s.club];let f=(s.faPool||[]).filter(f=>f.team!==s.club).map(f=>({f,p:s.teams[f.team].players.find(p=>p.id===f.id)})).filter(x=>x.p).sort((a,b)=>draftScore(t,b.p)-draftScore(t,a.p))[0];if(!f)return;let q=t.players.filter(q=>q.pos===f.p.pos&&!q.injury).sort((a,b)=>draftScore(t,a)-draftScore(t,b))[0];if(!q||draftScore(t,f.p)<draftScore(t,q)+8)return;let old=window.prompt;try{window.prompt=()=>String(Math.ceil(f.p.salary*1.3));faBid(f.p.id);}finally{window.prompt=old;}}
function autoFree21(){let t=s.teams[s.club],p=(s.freeAgents||[]).filter(p=>p.age<34&&p.releasedYear===s.year&&p.lastTeam293!==t.name).sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];if(!p||t.players.length>=60)return;let old=window.confirm;try{window.confirm=()=>true;signFree(p.id);}finally{window.confirm=old;}}
let filter21='all';function usage21(){let t=s.teams[s.club],el=$('lineup');document.getElementById('usage21')?.remove();let order=[...document.querySelectorAll('.batpick')].map(x=>+x.value),rot=[...document.querySelectorAll('.pitpick')].map(x=>+x.value);let div=document.createElement('div');div.id='usage21';div.innerHTML=`<h3>全選手の起用・登録</h3><p>一軍 ${t.players.filter(p=>!p.farm).length}/31人</p>${[['all','全員'],['first','一軍'],['farm','二軍']].map(([k,n])=>`<button onclick="filter21='${k}';render()" ${filter21===k?'disabled':''}>${n}</button>`).join('')}${t.players.filter(p=>filter21==='all'||!!p.farm===(filter21==='farm')).map(p=>{let a=aptitude21(p),r=t.roles21?.[p.id]||'auto',i=order.indexOf(p.id),j=rot.indexOf(p.id);return `<div class="row156"><b>${label154(p)}</b> ${p.farm?'二軍':'一軍'} ${p.injury?'故障中':''}<div>${abilityView221(p)}</div><small>${stat154(p)} ／ 二軍 ${stat154(p,true)}</small><div>${p.pos==='投'?`先発適性 ${a.starter} / 中継ぎ ${a.relief} / 抑え ${a.closer}<br>現在：${j>=0?'先発 '+(j+1):r==='auto'?'自動':{starter:'先発候補',relief:'中継ぎ',closer:'抑え'}[r]}<br>${[['auto','自動'],['starter','先発候補'],['relief','中継ぎ'],['closer','抑え']].map(([k,n])=>`<button onclick="role21(${p.id},'${k}')" ${r===k?'disabled':''}>${n}</button>`).join('')}`:`主 ${p.pos} ／ 副 ${Object.entries(p.extra?.apt||{}).filter(([k,v])=>k!==p.pos&&v>0).map(([k,v])=>k+v).join('・')||'なし'} ／ 起用 ${i>=0?clubs21(t,p)+' '+(i+1)+'番':'控え'}<br>${[p.pos,...Object.keys(p.extra?.apt||{}).filter(k=>k!==p.pos&&p.extra.apt[k]>0)].map(k=>`<button onclick="pos21(${p.id},'${k}')" ${clubs21(t,p)===k?'disabled':''}>${k}</button>`).join('')}`}</div><button onclick="farmSwap(${p.id})" ${p.injury?'disabled':''}>${p.farm?'昇格':'降格'}</button></div>`}).join('')}`;el.parentElement.append(div);}
function awards21(){let el=$('awardTable'),years=s.history.slice().sort((a,b)=>b.year-a.year),positions=['投','捕','一','二','三','遊','左','中','右'];function table(rows,def){return positions.filter(p=>!def||p!=='投').map(pos=>{let r=rows.filter(p=>p.pos===pos&&p.g>0&&(!def||p.defense20)).sort((a,b)=>score(b)-score(a))[0];function score(p){return def?(p.defense20[0]+p.defense20[1])*Math.min(1,p.g/80)-(p.errors||0)*2:pos==='投'?(p.w||0)*5+(p.pk||0)/10:(p.h||0)+(p.hr||0)*2+(p.rbi||0)/2;}return `<p>${pos}：${r?r.name+'（'+r.team+'）':'記録なし'}</p>`}).join('');}function rows(ys,l){let m=new Map();for(let y of ys)for(let t of leagueMembers490(y.teams,l))for(let p of t.players){let key=p.id+':'+p.pos,q=m.get(key)||{...p,team:t.name,g:0,h:0,hr:0,rbi:0,w:0,pk:0,errors:0};for(let k of ['g','h','hr','rbi','w','pk','errors'])q[k]+=p[k]||0;if(p.defense20)q.defense20=p.defense20;m.set(key,q);}return [...m.values()];}let block=(ys)=>leagueIndices().map(l=>`<h4>${leagueLabel(l)}リーグ</h4><b>ベストナイン</b>${table(rows(ys,l),false)}<b>守備賞（参考）</b>${table(rows(ys,l),true)}`).join('');let decades=[...new Set(years.map(y=>Math.floor(y.year/10)*10))];el.insertAdjacentHTML('beforeend',`<h3>年度別・10年単位の表彰</h3><small>守備賞は保存済み守備能力と失策による参考評価。10年区分は西暦の下一桁0〜9。</small>${years.map(y=>`<details><summary>${y.year}年 ベストナイン・守備賞</summary>${block([y])}</details>`).join('')}${decades.map(d=>`<details><summary>${d}〜${d+9}年（記録済み期間）</summary>${block(years.filter(y=>y.year>=d&&y.year<d+10))}</details>`).join('')}`);}
const awardBase21=renderAwards;renderAwards=function(){awardBase21();awards21();};
const renderBase21=render;render=function(){let y=window.scrollY,x=window.scrollX,details=[...document.querySelectorAll('details')].map(e=>[e.querySelector('summary')?.textContent,e.open]),scrolls=[...document.querySelectorAll('.scroll')].map(e=>e.scrollLeft);renderBase21();usage21();let map=new Map(details);for(let e of document.querySelectorAll('details')){let k=e.querySelector('summary')?.textContent;if(map.has(k))e.open=map.get(k);}document.querySelectorAll('.scroll').forEach((e,i)=>{if(scrolls[i]!=null)e.scrollLeft=scrolls[i]});window.scrollTo(x,y);};


// 2.2: actual fielding opportunities and explicit DH assignment in the existing nine-batter engine.
const positions22=['捕','一','二','三','遊','左','中','右'];
function slots22(t,line){let slots=Array(line.length).fill(null),used=new Set();for(let i=0;i<line.length;i++){let p=line[i],k=clubs21(t,p);if(positions22.includes(k)&&!used.has(k)){slots[i]=k;used.add(k);}}for(let k of positions22.filter(k=>!used.has(k))){let choices=line.map((p,i)=>({p,i})).filter(x=>!slots[x.i]).sort((a,b)=>(b.p.extra?.apt?.[k]||0)-(a.p.extra?.apt?.[k]||0));if(choices.length)slots[choices[0].i]=k;}return slots.map(k=>k||'DH');}
function field22(p,k){let f=p.field22??={};return f[k]??={ch:0,e:0};}
const snapshot22=snapshotMarket;snapshotMarket=function(){snapshot22();for(let i=0;i<s.teams.length;i++)for(let p of s.marketSnapshot[i].players){let q=s.teams[i].players.find(x=>x.id===p.id);if(q?.field22)p.field22=JSON.parse(JSON.stringify(q.field22));}};
function awardRows22(years,l,k){let m=new Map();for(let y of years)for(let t of leagueMembers490(y.teams,l))for(let p of t.players){let f=p.field22?.[k];if(!f)continue;let a=m.get(p.id)||{id:p.id,name:p.name,team:t.name,ch:0,e:0};a.ch+=f.ch;a.e+=f.e;m.set(p.id,a);}return [...m.values()].filter(p=>p.ch>=100).sort((a,b)=>(a.e/a.ch-b.e/b.ch)||b.ch-a.ch);}
const award22=renderAwards;renderAwards=function(){award22();let ys=s.history.slice().reverse(),block=years=>leagueIndices().map(l=>`<h4>${leagueLabel(l)}リーグ</h4>${positions22.map(k=>{let p=awardRows22(years,l,k)[0];return `<p>${k}：${p?`${p.name}（${p.team}） ${((p.ch-p.e)/p.ch).toFixed(3)} / ${p.ch}機会 / ${p.e}失策`:'対象記録なし'}</p>`}).join('')}`).join('');$('awardTable').insertAdjacentHTML('beforeend',`<h3>ゴールデングラブ賞（実測・試作）</h3><small>打球処理機会100以上、成功率優先。導入前の記録は補完しません。</small>${ys.map(y=>`<details><summary>${y.year}年</summary>${block([y])}</details>`).join('')}${[...new Set(ys.map(y=>Math.floor(y.year/10)*10))].map(d=>`<details><summary>${d}〜${d+9}年</summary>${block(ys.filter(y=>y.year>=d&&y.year<d+10))}</details>`).join('')}`);};
const usage22=usage21;usage21=function(){usage22();let t=s.teams[s.club],order=[...document.querySelectorAll('.batpick')].map(x=>t.players.find(p=>p.id===+x.value));if(order.length===9&&order.every(Boolean)){let slots=slots22(t,order);$('usage21').insertAdjacentHTML('afterbegin',`<details><summary>実際の守備配置・DH</summary>${order.map((p,i)=>`<p>${i+1}番 ${slots[i]} ${p.name}</p>`).join('')}</details>`);} $('usage21').insertAdjacentHTML('beforeend',`<details><summary>今季守備成績（打球処理）</summary>${t.players.filter(p=>p.field22).map(p=>`<p>${p.name}：${Object.entries(p.field22).map(([k,f])=>`${k} ${f.ch}機会 ${f.e}失策 ${f.ch?((f.ch-f.e)/f.ch).toFixed(3):'—'}`).join(' / ')}</p>`).join('')||'記録なし'}</details>`);};


const pitchDays221={'スライダー':65,'カーブ':80,'フォーク':120,'チェンジアップ':85,'シュート':90,'カットボール':55,'シンカー':125};
function indices221(p){return p.pos==='投'?[0,1,2,3,4]:[0,1,3,5,6,7];}
function speed221(v){return Math.min(170,Math.round(120+v*.5));}
function value221(p,i,v){if(!Number.isFinite(v))return '<span class="abilityUnknown4171">—</span>';return p.pos==='投'&&i===0?`<span class="rank r${rank(v)} speed4171">${speed221(v)} km/h</span>`:rankBadge(v);}
function abilityView221(p){return indices221(p).map(i=>`<span style="display:inline-block;margin:3px 7px 3px 0">${abilityLabels(p)[i]} ${value221(p,i,p.a[i])}</span>`).join('');}
function pitchTotal221(e){let a=Object.values(e.pitches||{}).filter(v=>v>0);return a.length?Math.min(100,Math.round(Math.max(...a)+(a.reduce((x,y)=>x+y,0)-Math.max(...a))*.08)):0;}
function sync221(){ensureExtra();for(let t of s.teams)for(let p of t.players){let e=p.extra;if(p.pos==='投'){p.a[4]=pitchTotal221(e);p.a[5]=Math.round((p.a[1]+p.a[4])/2);p.a[6]=Math.round((p.a[2]+p.a[3])/2);}else{p.a[2]=Math.round((p.a[0]+p.a[1])/2);p.a[4]=p.a[3];}if(p.dev)for(let i of (p.pos==='投'?[4,5,6]:[2,4])){p.dev.raw[i]=p.a[i];p.dev.cap[i]=100;}if(p.est)for(let i of (p.pos==='投'?[4,5,6]:[2,4]))p.est[i]=clamp(p.a[i]+(p.dev?.offset?.[i]||0),1,100);if(!indices221(p).includes(+p.training)&&p.training!=='auto')p.training='auto';}}
const ensure221=ensureExtra;ensureExtra=function(){let fresh=s.teams.flatMap(t=>t.players).filter(p=>!p.extra&&p.pos==='投');ensure221();for(let p of fresh){let e=p.extra,keys=Object.keys(pitchDays221);e.pitches={[keys[rand(keys.length)]]:Math.max(1,p.a[4])};let count=Math.random()<.15?3:Math.random()<.55?2:1;while(Object.keys(e.pitches).length<count){let k=keys[rand(keys.length)];if(!e.pitches[k])e.pitches[k]=clamp(p.a[4]-10+rand(21),1,100);}}};
const extra221=extraDay;extraDay=function(){let saved=[];for(let t of s.teams)for(let p of t.players)if(p.pos==='投'&&p.extra?.target){let e=p.extra,k=e.target;saved.push([e,k]);e.target=null;if(!p.injury){e.progress=(e.progress||0)+1;let known=!!e.pitches[k],days=known?45+e.pitches[k]*.5:pitchDays221[k]*(1+Math.max(0,p.age-25)*.035);if(e.progress>=days){if(known)e.pitches[k]=Math.min(100,e.pitches[k]+2+rand(5));else if(Math.random()<.75)e.pitches[k]=15+rand(16);e.progress=0;}}}extra221();for(let [e,k] of saved)e.target=k;sync221();};
function train221(id,v){let p=s.teams[s.club].players.find(p=>p.id===id);if(!p)return;p.training=v;if(v!=='4'||p.pos!=='投'){if(p.pos==='投')p.extra.target=null;}save();detail(id);}
function pitchSelect221(id,k){let p=s.teams[s.club].players.find(p=>p.id===id);if(!p||!Object.hasOwn(pitchDays221,k))return;p.training='4';if(p.extra.target!==k)p.extra.progress=0;p.extra.target=k;save();detail(id);}
const detail221=detail;detail=function(id){detail221(id);let p=s.teams.flatMap(t=>t.players).find(p=>p.id===id),el=$('playerDetail');if(!p||!el)return;let own=s.teams[s.club].players.includes(p);let first=el.querySelector('div[style*="grid-template-columns"]');if(first)first.innerHTML=indices221(p).map(i=>`<div>${abilityLabels(p)[i]} ${value221(p,i,(own?p.a:p.est)[i])}</div>`).join('');for(let q of el.querySelectorAll('p'))if(q.textContent.startsWith('練習進捗'))q.remove();let sel=el.querySelector('select[onchange^="setTraining"]');if(sel){sel.innerHTML='<option value="auto">自動</option>'+indices221(p).map(i=>`<option value="${i}" ${p.training===String(i)?'selected':''}>${abilityLabels(p)[i]}</option>`).join('');sel.onchange=()=>train221(id,sel.value);}if(own&&p.pos==='投'){let old=el.querySelector('select[onchange^="extraTrain"]');if(old)old.parentElement.remove();if(sel&&p.training==='4'){let q=document.createElement('select');q.innerHTML='<option value="">球種選択</option><optgroup label="既存球種強化">'+Object.keys(p.extra.pitches).map(k=>`<option ${p.extra.target===k?'selected':''}>${k}</option>`).join('')+'</optgroup><optgroup label="新球種取得">'+Object.keys(pitchDays221).filter(k=>!p.extra.pitches[k]).map(k=>`<option value="${k}" ${p.extra.target===k?'selected':''}>${k}（${pitchDays221[k]>=110?'高':pitchDays221[k]>=80?'中':'低'}）</option>`).join('')+'</optgroup>';q.onchange=()=>pitchSelect221(id,q.value);sel.after(q);}}};
let selected221=null;const roster221=roster156;roster156=function(){roster221();for(let kind of ['bat','pit'])for(let [i,input] of [...document.querySelectorAll('.'+kind+'pick')].entries()){let row=input.parentElement,p=s.teams[s.club].players.find(p=>p.id===+input.value);let b=document.createElement('button');b.textContent=selected221?.kind===kind&&selected221.id===p.id?'選択中':'入替選択';b.onclick=()=>{if(selected221?.kind===kind&&selected221.id!==p.id){let id=selected221.id;selected221=null;lineup156(kind,i,id);}else{selected221={kind,id:p.id};render();}};row.append(b);}};
const render221=render;render=function(){sync221();render221();};


Object.assign(pitchDays221,{'スラーブ':125,'ナックル':220,'ナックルカーブ':170,'パーム':140,'スプリット':115});
let mode222='all';
function releaseScore222(p){let f=p.farmStat||{},pitch=p.pos==='投',a=indices221(p).reduce((v,i)=>v+p.a[i],0)/indices221(p).length;let previous=p.extra?.history?.slice(-1)[0]?.a;let growth=Array.isArray(previous)?indices221(p).reduce((v,i)=>v+p.a[i]-(previous[i]??p.a[i]),0)/indices221(p).length:0;let perf=pitch?(p.outs>=60?clamp(12-((p.er||0)*27/p.outs)*2,-10,10):0):(p.ab>=50?clamp(((p.h||0)/p.ab-.24)*100,-12,12):0);let farm=pitch?(f.outs>=30?clamp(8-(f.er||0)*27/f.outs,-8,8):0):(f.ab>=30?clamp(((f.h||0)/f.ab-.24)*60,-8,8):0);return a+perf+farm+growth*2+Math.min(10,(p.g||0)/15)-Math.max(0,p.age-29)*1.4+Math.max(0,24-p.age)*1.5;}
function trim222(){if(s.trim222===s.year)return;snapshotMarket();s.freeAgents??=[];for(let [i,t] of s.teams.entries()){if(i===s.club&&auto156===null)continue;let retiring=new Set(s.draft.slots.filter(x=>x.team===i).map(x=>x.id));let target=61+rand(2);let count=()=>t.players.filter(p=>!retiring.has(p.id)).length;while(count()>target){let pool=t.players.filter(p=>!retiring.has(p.id)&&!(p.contract>1)&&t.players.filter(q=>q.pos===p.pos&&!retiring.has(q.id)).length>(p.pos==='投'?24:1)).sort((a,b)=>(releaseScore222(a)-Math.min(12,(a.salary||0)/1500))-(releaseScore222(b)-Math.min(12,(b.salary||0)/1500)));let p=pool[0];if(!p)break;s.freeAgents.push({...p,releasedYear:s.year,lastTeam293:t.name});t.players=t.players.filter(q=>q.id!==p.id);if(t.order)t.order=t.order.filter(id=>id!==p.id);if(t.rotation)t.rotation=t.rotation.filter(id=>id!==p.id);marketLog(t.name+'：'+p.name+' 自由契約');}}s.trim222=s.year;save();}
const step222=step32;step32=function(id){if(auto156!==null&&s.offStage===3){let d=s.draft,i=current32(),t=s.teams[i];if(i===s.club){let n=d.log32.filter(x=>x.team===i&&x.result==='指名').length;if(n>=7||t.players.length>=draftCap2952(i))id=-1;}else if(t.players.length>=60&&t.players.length<63){let pool=d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i));let p=pool.sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];if(p){let old=t.players.length;/* use existing AI branch without altering roster */let entry={round:d.round+1,team:i,name:p.name,pos:p.pos,id:p.id,mark:p.mark||'',result:'辞退'};d.used.push(p.id);if(Math.random()>=.04){p.farm=true;t.players.push(p);entry.result='指名';}d.news.push(t.name+'：'+p.name+' '+entry.result);d.log32.push(entry);d.cursor32++;if(d.cursor32>=s.teams.length){d.cursor32=0;d.round++;}if(d.round>=10||(d.cursor32===0&&d.log32.filter(e=>e.round===d.round).length===d.order32.length&&d.log32.filter(e=>e.round===d.round).every(e=>e.result==='終了')))finish32();save();return true;}}}return step222(id);};
const tick222=autoTick156;autoTick156=function(){if(mode222==='season'&&s.day>=seasonLength493(s.teams)){stop156();render();return;}if(mode222==='off'&&s.day<seasonLength493(s.teams)){stop156();render();return;}if(s.day===seasonLength493(s.teams)&&s.offStage===2&&s.draft?.slots)trim222();if(s.day===seasonLength493(s.teams)&&s.offStage===5&&s.draft?.a33?.phase==='pick'){let x=choices33().sort((a,b)=>draftScore(s.teams[s.draft.a33.current],b.p)-draftScore(s.teams[s.draft.a33.current],a.p))[0];if(x){pickActive33(x.p.id);return;}}tick222();};
function start222(m){if(s.day<seasonLength493(s.teams)&&!lockClub())return;mode222=m;start156();}
const render222=render;render=function(){render222();let e=$('autoPanel156');if(e){let busy=auto156!==null;e.innerHTML=`<button onclick="start222('season')" ${busy||s.day>=seasonLength493(s.teams)?'disabled':''}>オフシーズンまで</button><button onclick="start222('off')" ${busy||s.day<seasonLength493(s.teams)?'disabled':''}>翌年開幕まで</button><button onclick="start222('all')" ${busy?'disabled':''}>完全オート</button><button onclick="stop156();render()" ${busy?'':'disabled'}>停止</button><small>${autoError156||(busy?'自動運営中':'自動運営モードを選択')}</small>`;}};

function prior224(id,k){return historyLookup3025(s).totals.get(id)?.[k]||0;}

function topic224(p,t,text){(s.topics224??=[]).push({year:s.year,day:s.day,id:p.id,team:t.name,name:p.name,text});}
const dev224=developDay;developDay=function(){let before=s.teams.flatMap(t=>t.players.map(p=>[t,p,p.a.slice(),p.dev?.burst||0]));dev224();for(let [t,p,a,b] of before){for(let i of indices221(p))if(i!==0||p.pos!=='投'){if(a[i]<90&&p.a[i]>=90)topic224(p,t,abilityLabels(p)[i]+' S到達');}if((p.dev?.burst||0)>b&&p.dev.burst>=24)topic224(p,t,'覚醒・急成長');for(let [k,step] of (p.pos==='投'?[['w',50],['pk',500]]:[['h',500],['hr',100]])){let past=prior224(p.id,k);let n=past+(p[k]||0),m=Math.floor(n/step);if(m>0&&m>(p.milestone224?.[k]??Math.floor(past/step))){(p.milestone224??={})[k]=m;topic224(p,t,'通算 '+({w:'勝利',pk:'奪三振',h:'安打',hr:'本塁打'}[k])+' '+m*step+' 達成');}}}};
function topics224(){let e=$('topics224');if(!e)return;let a=(s.topics224||[]).filter(x=>$('topicFilter224').value==='all'||x.team===s.teams[s.club].name);e.innerHTML=a.slice(-100).reverse().map(x=>`<p>${x.year}年 第${x.day}試合日：<button onclick="openPlayer224(${x.id})">${x.name}</button> ${x.team} ${x.text}</p>`).join('')||'記録なし';}
function openPlayer224(id){tab(5);recordDetail(id);$('recordDetail').scrollIntoView({block:'nearest'});}
function moves224(){let e=$('moves224');if(!e)return;let years=[...(s.moves224||[])];if(s.day===seasonLength493(s.teams)&&s.marketSnapshot)years.push(rosterDiff224());e.innerHTML=years.slice().reverse().map(y=>`<details><summary>${y.year}年</summary>${y.teams.filter(t=>t.name===s.teams[s.club].name).map(t=>`<p>加入：${t.add.join('、')||'なし'}</p><p>退団：${t.out.join('、')||'なし'}</p>`).join('')}</details>`).join('')||'記録なし';}
function rosterDiff224(){return {year:s.year,teams:s.teams.map((t,i)=>{const old=s.marketSnapshot?.[i]?.players||t.players,oldIds=new Set(old.map(p=>p.id)),newIds=new Set(t.players.map(p=>p.id));return {name:t.name,add:t.players.filter(p=>!oldIds.has(p.id)).map(p=>p.name+'（'+p.pos+'）'),out:old.filter(p=>!newIds.has(p.id)).map(p=>p.name+'（'+p.pos+'）')};})};}
const year224=nextYear;nextYear=function(){let y=s.year,d=rosterDiff224();year224();if(s.year!==y){(s.moves224??=[]).push(d);save();moves224();}};
metrics.b.push(['g','試合'],['pa','打席'],['ab','打数'],['bb','四球'],['hbp','死球'],['k','三振'],['cs','盗塁死'],['tb','塁打'],['e','失策']);metrics.p.push(['g','登板'],['outs','アウト数'],['er','自責点'],['ph','被安打'],['pbb','与四球'],['phbp','与死球']);
const rec224=renderRecords;renderRecords=function(){let e=$('recordTable'),x=e.scrollLeft;rec224();let y=$('recordYear').value,l=$('recordLeague').value,kind=$('recordKind').value,k=$('recordMetric').value,ms=metrics[kind],a=sortedRows(recordRows(y,l,kind),k,$('qualified').checked,y==='career');e.innerHTML='<table><tr><th>順位・選手</th><th>球団</th>'+ms.map(([m,n])=>`<th><button onclick="sort224('${m}')">${n}${m===k?' ▼':''}</button></th>`).join('')+'</tr>'+($('recordAll').checked?a:a.slice(0,5)).map((p,i)=>`<tr class="${p.team===s.teams[s.club].name?'own recordOwn4203':''}"><td>${i+1} <button onclick="recordDetail(${p.id})">${nameHTML2934(p)}</button></td><td>${p.team}</td>${ms.map(([m])=>`<td>${fmtMetric(metricValue(p,m),m)}</td>`).join('')}</tr>`).join('')+'</table><small>対象 '+a.length+'人</small>';e.scrollLeft=x;};
function sort224(k){$('recordMetric').value=k;renderRecords();}
const detailRec224=recordDetail;recordDetail=function(id){detailRec224(id);let e=$('recordDetail'),titles=[];for(let y of seasons().filter(z=>z.days===undefined||z.days===seasonLength493(z.teams))){for(let l of leagueIndices(y.teams))for(let [kind,k,n] of [['b','avg','首位打者'],['b','hr','本塁打王'],['b','rbi','打点王'],['b','h','最多安打'],['b','sb','盗塁王'],['p','era','最優秀防御率'],['p','w','最多勝'],['p','pk','最多奪三振']]){let a=sortedRows(recordRows(y.year,String(l),kind),k,true);if(a.length&&a.some(p=>p.id===id&&metricValue(p,k)===metricValue(a[0],k)))titles.push(y.year+'年 '+n);}}e.insertAdjacentHTML('beforeend','<h3>タイトル履歴</h3>'+titles.map(x=>'<p>'+x+'</p>').join(''));};
const render224=render;render=function(){if(!$('recordLeague').dataset.initial224){syncRecordLeague4219();$('recordLeague').value=String(teamLeague493(s.teams[s.club],s.club));$('recordLeague').dataset.initial224='1';}render224();topics224();moves224();};


// Annual awards: one consistent source for personal history and award tables.
const titles225=[['b','avg','首位打者'],['b','hr','本塁打王'],['b','rbi','打点王'],['b','h','最多安打'],['b','sb','盗塁王'],['p','era','最優秀防御率'],['p','w','最多勝'],['p','pk','最多奪三振']];
function awardYears225(){return recordSeasons4219(s).filter(y=>y.days===undefined||y.days===seasonLength493(y.teams)).sort((a,b)=>a.year-b.year);}
function awardList225(){let out=[];for(let y of awardYears225())for(let l of leagueIndices(y.teams)){for(let [kind,k,n] of titles225){let a=sortedRows(leagueMembers490(y.teams,l).flatMap(t=>t.players.filter(p=>(p.pos==='投')===(kind==='p')).map(p=>({...p,team:t.name,days:y.days??seasonLength493(y.teams)}))),k,true);if(k==='sv')a=a.filter(p=>(p.sv||0)>0);if(a.length)for(let p of a.filter(p=>metricValue(p,k)===metricValue(a[0],k)))out.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n,k,value:fmtMetric(metricValue(p,k),k)});}for(let k of positions22){let p=awardRows22([y],l,k)[0];if(p)out.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ゴールデングラブ賞',k,value:k+' '+((p.ch-p.e)/p.ch).toFixed(3)});}for(let k of ['投',...positions22]){let a=leagueMembers490(y.teams,l).flatMap(t=>t.players.filter(p=>p.pos===k&&p.g>=30).map(p=>({...p,team:t.name})));let score=p=>k==='投'?(p.w||0)*5+(p.pk||0)/10:(p.h||0)+(p.hr||0)*2+(p.rbi||0)/2;a.sort((a,b)=>score(b)-score(a)||a.id-b.id);let p=a[0];if(p)out.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ベストナイン',k,value:k});}}return out;}
// v3021: index award years once per award-list snapshot; preserve duplicate-year semantics.
const awardIndex3021=new WeakMap();
function awardLabel225(a,all){
 let index=awardIndex3021.get(all);
 if(!index){index=new Map();for(const x of all){let byName=index.get(x.id);if(!byName)index.set(x.id,byName=new Map());let years=byName.get(x.n);if(!years)byName.set(x.n,years=new Set());years.add(x.year);}for(const byName of index.values())for(const [n,years] of byName)byName.set(n,[...years].sort((a,b)=>a-b));awardIndex3021.set(all,index);}
 const ys=(index.get(a.id)?.get(a.n)||[]).filter(y=>y<=a.year);let count=ys.length,streak=1;const set=new Set(ys);while(set.has(a.year-streak))streak++;return count===1?'初受賞':streak>1?`${streak}年連続${count}回目`:`${a.year-ys[count-2]}年ぶり${count}回目`;
}
const awards225=renderAwards;renderAwards=function(){awards225();let all=awardList225();$('awardTable').insertAdjacentHTML('afterbegin','<h3>年度別受賞者・受賞回数</h3>'+awardYears225().reverse().map(y=>`<details><summary>${y.year}年 受賞者</summary>${leagueIndices(y.teams).map(l=>`<h4>${leagueLabel(l)}リーグ</h4>`+all.filter(a=>a.year===y.year&&a.l===l).map(a=>`<p>${a.n} ${a.value}：<button onclick="recordDetail(${a.id})">${a.name}</button>（${a.team}） ${awardLabel225(a,all)}</p>`).join('')).join('')}</details>`).join(''));};
const detail225=recordDetail;recordDetail=function(id){detail225(id);let all=awardList225();$('recordDetail').insertAdjacentHTML('beforeend','<h3>年度別表彰・受賞回数</h3>'+ (all.filter(a=>a.id===id).reverse().map(a=>`<p>${a.year}年 ${a.n} ${a.value}：${awardLabel225(a,all)}</p>`).join('')||'受賞記録なし'));};
// Reset cached historical totals when a different save is loaded.
const init225=init;init=function(){priorYear224=-1;priorMap224=new Map();return init225();};

let view231='ability',playerView231='ability';
function select231(opts,val,handler,cls=''){return `<select class="${cls}" onchange="${handler}">${opts.map(([k,n])=>`<option value="${k}" ${String(k)===String(val)?'selected':''}>${n}</option>`).join('')}</select>`;}
function toggle231(v){view231=v;render();}
function rowData231(p){return view231==='ability'?abilityView221(p):`<small>${p.farm?'二軍':'一軍'} ${usageStats262(p)}</small>`;}
roster156=function(){let t=s.teams[s.club];for(let [kind,box] of [['bat','lineup'],['pit','rotation']]){let el=$(box),ids=[...el.querySelectorAll('select')].map(x=>+x.value),ps=available(t).filter(p=>(p.pos==='投')===(kind==='pit'));el.innerHTML=ids.map((id,i)=>{let p=ps.find(q=>q.id===id);if(!p)return '';let opts=ps.map(q=>[q.id,q.name+' '+q.pos]);let pos=kind==='bat'?select231([...new Set([p.pos,...Object.keys(p.extra?.apt||{}).filter(k=>p.extra.apt[k]>0)])].map(k=>[k,k]),clubs21(t,p),`pos21(${id},this.value)`):'';return `<div class="row156 usage231"><input type="hidden" class="${kind}pick" value="${id}"><b>${i+1}${kind==='bat'?'番':'枠'}</b> ${select231(opts,id,`lineup156('${kind}',${i},+this.value)`)} ${pos}<div>${rowData231(p)}</div></div>`;}).join('');}};
usage21=function(){let t=s.teams[s.club],el=$('lineup');$('usage21')?.remove();let order=[...document.querySelectorAll('.batpick')].map(x=>+x.value),rot=[...document.querySelectorAll('.pitpick')].map(x=>+x.value);let div=document.createElement('div');div.id='usage21';let groups=[['一軍控え野手',t.players.filter(p=>!p.farm&&p.pos!=='投'&&!order.includes(p.id))],['一軍中継ぎ',t.players.filter(p=>!p.farm&&p.pos==='投'&&!rot.includes(p.id)&&t.roles21?.[p.id]!=='closer')],['一軍抑え',t.players.filter(p=>!p.farm&&p.pos==='投'&&!rot.includes(p.id)&&t.roles21?.[p.id]==='closer')],['一軍登録・スタメン／先発',t.players.filter(p=>!p.farm&&(order.includes(p.id)||rot.includes(p.id)))],['二軍',t.players.filter(p=>p.farm)]];div.innerHTML=`<h3>登録選手 ${t.players.filter(p=>!p.farm).length}/30</h3>`+groups.map(([n,ps])=>`<h3 class="group231">${n}（${ps.length}）</h3>`+ps.map(p=>`<div class="row156 usage231"><b>${label154(p)}</b> ${p.injury?'故障中':''}<div>${rowData231(p)}</div>${p.pos==='投'?`<small>先発 ${aptitude21(p).starter} / 中継ぎ ${aptitude21(p).relief} / 抑え ${aptitude21(p).closer}</small> ${select231([['auto','自動'],['starter','先発候補'],['relief','中継ぎ'],['closer','抑え']],t.roles21?.[p.id]||'auto',`role21(${p.id},this.value)`)} `:`<small>主 ${p.pos} ／ 副 ${Object.entries(p.extra?.apt||{}).filter(([k,v])=>k!==p.pos&&v>0).map(([k,v])=>k+v).join('・')||'なし'}</small> `}<button onclick="farmSwap(${p.id})" ${p.injury?'disabled':''}>${p.farm?'昇格':'降格'}</button></div>`).join('')).join('');el.parentElement.append(div);};
const rp231=renderPlayers;renderPlayers=function(){rp231();let table=$('players').querySelector('table');if(!table)return;let n=$('kind').value==='p'?5:6;for(let row of table.rows)for(let i=4;i<row.cells.length;i++)row.cells[i].hidden=playerView231==='ability'?i>=4+n:i<4+n;};
function playerMode231(v){playerView231=v;renderPlayers();}
const detail231=detail;detail=function(id){detail231(id);let p=s.teams.flatMap(t=>t.players).find(p=>p.id===id);if(!p)return;let el=$('playerDetail');el.insertAdjacentHTML('beforeend',`<button onclick="openPlayer224(${id})">年度別・通算成績と表彰</button>`);};
const rd231=recordDetail;recordDetail=function(id){rd231(id);let a=awardList225().filter(x=>x.id===id),counts={};for(let x of a)counts[x.n]=(counts[x.n]||0)+1;$('recordDetail').insertAdjacentHTML('afterbegin','<h3>タイトル通算獲得数</h3>'+Object.entries(counts).map(([n,c])=>`<p>${n} ${c}回</p>`).join(''));};
const render231=render;render=function(){let y=window.scrollY||0,x=window.scrollX||0,scrolls=[...document.querySelectorAll('.scroll')].map(e=>[e.id,e.scrollLeft]);render231();for(let [id,left] of scrolls)if(id&&$(id))$(id).scrollLeft=left;window.scrollTo(x,y);};

const sync232=sync221;sync221=function(){sync232();for(const t of s.teams)for(const p of t.players){if(!p.initial232){p.initial232={a:p.extra?.history?.[0]?.a?.slice()||p.a.slice(),year:p.extra?.history?.[0]?.year||s.year,approx:!!p.dev};}}};
const detail232=detail;detail=function(id){detail232(id);let p=s.teams[s.club].players.find(p=>p.id===id),e=$('playerDetail');if(!p)return;for(let d of e.querySelectorAll('details'))if(d.querySelector('summary')?.textContent.includes('年度末能力履歴'))d.remove();let b=p.initial232;if(!b)return;e.insertAdjacentHTML('beforeend',`<h3>初期・現在能力比較</h3><small>${b.approx?'保存済み最古の能力（入団時とは限りません）':'初期記録'} ${b.year}年</small><table><tr><th>能力</th><th>初期</th><th>現在</th><th>変化</th></tr>${indices221(p).map(i=>{let a=b.a[i],v=p.a[i],diff=p.pos==='投'&&i===0?speed221(v)-speed221(a):v-a;return `<tr><td>${abilityLabels(p)[i]}</td><td>${value221(p,i,a)}</td><td>${value221(p,i,v)}</td><td style="color:${diff>0?'#16834b':diff<0?'#c43c42':'inherit'}">${diff>0?'+':''}${diff}</td></tr>`}).join('')}</table>`);};
function diamond232(rows){let coords={'中':[50,10],'左':[17,23],'右':[83,23],'遊':[32,43],'二':[68,43],'三':[12,65],'一':[88,65],'投':[50,65],'捕':[50,90],'外':[50,10]};return `<div style="position:relative;height:310px;background:#39764b;border-radius:12px;overflow:hidden"><div style="position:absolute;left:27%;top:28%;width:46%;height:46%;background:#b89464;transform:rotate(45deg);border:2px solid white"></div>${rows.map(p=>{let c=coords[p.k];if(!c)return '';return `<button style="position:absolute;left:${c[0]}%;top:${c[1]}%;transform:translate(-50%,-50%);width:23%;font-size:11px;padding:3px;background:white;color:#24352a" onclick="recordDetail(${p.id})">${p.k} ${p.name}<br>${p.year}年</button>`}).join('')}</div>`;}
function single232(years,l,k,gg){let candidates=[];for(let y of years){if(gg){let p=awardRows22([y],l,k)[0];if(p)candidates.push({...p,k,year:y.year,score:1-p.e/p.ch,volume:p.ch});}else for(let t of leagueMembers490(y.teams,l))for(let p of t.players)if(p.pos===k&&p.g>=30)candidates.push({...p,k,year:y.year,score:k==='投'?(p.w||0)*5+(p.pk||0)/10:(p.h||0)+(p.hr||0)*2+(p.rbi||0)/2,volume:p.g});}return candidates.sort((a,b)=>b.score-a.score||b.volume-a.volume)[0];}
const awards232=renderAwards;renderAwards=function(){awards232();let e=$('awardTable');for(let d of e.querySelectorAll('details'))if(/^\d{4}[〜～]/.test(d.querySelector('summary')?.textContent||''))d.remove();let ys=awardYears225();let periods=[...new Set(ys.map(y=>Math.floor(y.year/10)*10))];e.insertAdjacentHTML('beforeend','<h3>単年最高成績による表彰</h3><small>ベストナインは打撃・投球実績の暫定評価、守備賞は処理機会100以上の成功率。記録済み年度のみ。</small>'+[...ys.map(y=>[String(y.year),[y]]),...periods.map(d=>[d+'〜'+(d+9)+'年',ys.filter(y=>y.year>=d&&y.year<d+10)])].reverse().map(([label,years])=>`<details><summary>${label} ダイヤモンド表彰</summary>${leagueIndices().map(l=>`<h4>${leagueLabel(l)}リーグ ベストナイン</h4>${diamond232(['投',...positions22].map(k=>single232(years,l,k,false)).filter(Boolean))}<h4>ゴールデングラブ賞</h4>${diamond232(positions22.map(k=>single232(years,l,k,true)).filter(Boolean))}`).join('')}</details>`).join(''));};

// First-round simultaneous nominations, with redraws for losing clubs.
const step233=step32;
step32=function(id){
 if(s.offStage!==3)return false;setup32();let d=s.draft;
 if(d.lottery233?.wait245){if(auto156!==null){resolve245();return true;}return false;}if(d.round!==0||(!d.lottery233&&d.cursor32!==0))return step233(id);
 let pool=i=>d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i));
 let i=current32();if(i===s.club&&id===undefined)return false;
 let p=i===s.club?pool(i).find(p=>p.id===id):pool(i).sort((a,b)=>draftScore(s.teams[i],b)-draftScore(s.teams[i],a))[0];
 if(i===s.club&&id!==-1&&!p)return false;
 let state=d.lottery233??={pending:{},done:[]};
 if(i===s.club&&id===-1)d.passed32=true;
 state.pending[i]=s.teams[i].players.length<(70)&&p?p.id:null;
 d.cursor32++;
 if(d.cursor32>=d.order32.length){
  let mine=state.pending[s.club];let contested=mine!=null&&Object.values(state.pending).filter(x=>x===mine).length>1;
  if(contested&&auto156===null){state.wait245=true;d.cursor32=d.order32.length-1;save();return false;}
  resolve245();
 }save();return true;
};
function resolve245(chosen254){let d=s.draft,state=d.lottery233;if(!state)return;let pool=i=>d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i));
  let unresolved=Object.keys(state.pending).map(Number), nominations=state.pending;
  while(unresolved.length){let groups=new Map();for(let j of unresolved){let pid=nominations[j];if(pid==null){d.log32.push({round:1,team:j,name:'指名なし',pos:'',mark:'',result:'終了'});continue;}if(!groups.has(pid))groups.set(pid,[]);groups.get(pid).push(j);}
   let losers=[];for(let [pid,clubs] of groups){let winner=clubs.includes(s.club)&&clubs.length>1&&chosen254!==undefined?clubs[chosen254]:clubs[Math.floor(Math.random()*clubs.length)],q=d.pool.find(p=>p.id===pid);if(!q||d.used.includes(pid)){losers.push(...clubs);continue;}d.used.push(pid);let accepted=Math.random()>=.04;if(accepted){q.farm=true;q.proEntry=s.year+1;s.teams[winner].players.push(q);}let result=accepted?'指名':'辞退';d.log32.push({round:1,team:winner,name:q.name,pos:q.pos,id:q.id,mark:q.mark||'',result});d.news.push(s.teams[winner].name+'：'+q.name+' '+result+(clubs.length>1?'（'+clubs.length+'球団抽選）':''));for(let j of clubs.filter(j=>j!==winner)){d.log32.push({round:1,team:j,name:q.name,pos:q.pos,id:q.id,mark:q.mark||'',result:'抽選外れ'});losers.push(j);}}
   chosen254=undefined; unresolved=losers; nominations={};for(let j of losers)nominations[j]=pool(j).sort((a,b)=>draftScore(s.teams[j],b)-draftScore(s.teams[j],a))[0]?.id??null;
  if(losers.includes(s.club)&&auto156===null){state.pending=nominations;delete state.pending[s.club];state.repick254=true;state.wait245=false;d.cursor32=d.order32.indexOf(s.club);save();return;} }d.cursor32=0;d.round=1;delete d.lottery233;
save();}
function draw245(){if(!s.draft?.lottery233?.wait245)return;resolve245();render();}
const prep233=extraPrepare155;extraPrepare155=function(){let a=s.draft.a33,h=a.extraHistory155||[];if(h.length>=4){a.extraEnd155=true;return;}prep233();let e=a.extra155;if(e&&h.length){let prev=h.at(-1).wants;for(let i=0;i<e.eligible.length;i++)if(!prev[i]){e.eligible[i]=false;e.wants[i]=false;}if(e.wants[s.club]!==null&&!e.pending){let ids=e.wants.map((v,i)=>v?i:-1).filter(i=>i>=0);if(ids.length<2)a.extraEnd155=true;else{e.pending=ids;e.moves=[];}}}};
const view233=draftView32;draftView32=function(el){view233(el);if(s.draft.round===0)el.insertAdjacentHTML('afterbegin','<p>1位は全球団の指名確定後に抽選。外れた球団の再指名は暫定AI選択です。</p>');};

// AI roster planning: no direct ability or result modifiers.
function policy2331(t){let games=t.w+t.l; if(games>=45){let p=pct(t);return p<.43?'再建':p>.56?'優勝狙い':'バランス';}let prev=s.history.at(-1)?.teams[s.teams.indexOf(t)];return prev&&pct(prev)<.43?'育成':prev&&pct(prev)>.56?'優勝狙い':'バランス';}
function worth2331(p,t){let a=indices221(p).reduce((v,i)=>v+p.a[i],0)/indices221(p).length;let youth=Math.max(0,29-p.age);let policy=policy2331(t);return Math.max(4,a-32+youth*(policy==='再建'||policy==='育成'?2.1:.8)-Math.max(0,p.age-32)*1.5-(p.salary||0)/5000);}
function valid2331(t,out,inc){let a=t.players.filter(p=>!out.includes(p)).concat(inc);return a.length<=70&&a.length>=31&&['捕','一','二','三','遊','左','中','右','外','投'].every(k=>a.filter(p=>p.pos===k).length>=Math.min(t.players.filter(p=>p.pos===k).length,k==='投'?12:2));}
function aiTrade2331(){if(s.day>100||s.day%7!==0||s.day<21)return;let clubs=s.teams.filter((t,i)=>i!==s.club);for(let attempt=0;attempt<35;attempt++){let a=clubs[rand(clubs.length)],b=clubs[rand(clubs.length)];if(a===b)continue;let pa=policy2331(a),pb=policy2331(b);let sizes=rand(5)===0?[1,3]:rand(3)===0?[2,2]:[1,1];let choose=(t,n)=>{let pool=t.players.filter(p=>!p.injury&&p.contract<=1&&(p.tradeYear2331!==s.year));let out=[];while(pool.length&&out.length<n)out.push(pool.splice(rand(pool.length),1)[0]);return out;};let x=choose(a,sizes[0]),y=choose(b,sizes[1]);if(x.length!==sizes[0]||y.length!==sizes[1]||!valid2331(a,x,y)||!valid2331(b,y,x))continue;let sum=(p,t)=>p.reduce((v,q)=>v+worth2331(q,t),0);let da=sum(y,a)-sum(x,a),db=sum(x,b)-sum(y,b);if(da< -4||db< -4||da+db<3)continue;for(let [t,out,inc] of [[a,x,y],[b,y,x]]){t.players=t.players.filter(p=>!out.includes(p)).concat(inc);for(let p of inc){p.tradeYear2331=s.year;p.farm=true;}delete t.order;delete t.rotation;}let msg=`AIトレード ${a.name} ${x.map(p=>p.name).join('・')} ⇄ ${b.name} ${y.map(p=>p.name).join('・')}（${x.length}対${y.length}）`;marketLog(msg);(s.aiTrades2331??=[]).push({year:s.year,day:s.day,from:s.teams.indexOf(a),to:s.teams.indexOf(b),out:x.map(p=>p.id),in:y.map(p=>p.id),text:msg});break;}}
const econ2331=economyDay;economyDay=function(){econ2331();aiTrade2331();};
const draft2331=draftScore;draftScore=function(t,p){let v=draft2331(t,p);if(t===s.teams[s.club])return v;let policy=policy2331(t);let depth=t.players.filter(q=>q.pos===p.pos&&q.age<30).length;return v+(policy==='再建'||policy==='育成'?Math.max(0,24-p.age)*1.2:0)-depth*.6;};

// Auto pacing and daily event checks; settings persist with the save.
function settings234(){const a=s.auto234??={speed:'normal',injury:true,coach:false};return a;}
function category234(x){return x.category||(/推薦|コーチ/.test(x.text)?'coach':/故障|離脱/.test(x.text)?'injury':/覚醒|成長|S到達|球種/.test(x.text)?'growth':'record');}
let filter234='all';
topics224=function(){let e=$('topics224');if(!e)return;let a=(s.topics224||[]).filter(x=>($('topicFilter224').value==='all'||x.team===s.teams[s.club].name)&&(filter234==='all'||category234(x)===filter234));e.innerHTML=a.slice(-100).reverse().map(x=>`<p>${x.year}年 第${x.day}試合日：<button onclick="openPlayer224(${x.id})">${x.name}</button> ${x.team} ${x.text}</p>`).join('')||'記録なし';};
function event234(p,t,text,category){topic224(p,t,text);s.topics224.at(-1).category=category;}
const farm234=farmDay;farmDay=function(){let t=s.teams[s.club],old=new Map(t.players.map(p=>[p.id,p.injury||0]));farm234();for(let p of t.players){if(false){p.farm=true;event234(p,t,`故障で二軍へ（復帰目安 ${p.injury}日）`,'injury');if(settings234().injury&&auto156!==null){stop156();autoError156=p.name+'の故障で停止';}}}if(s.day>=75&&s.day<=115&&s.day%14===0){let candidates=t.players.filter(p=>p.farm&&!p.injury&&(p.pos==='投'?p.farmStat.outs>=30&&p.farmStat.er*27/p.farmStat.outs<2.5:p.farmStat.ab>=40&&p.farmStat.h/p.farmStat.ab>=.32)&&p.recommend234!==s.year);let p=candidates.sort((a,b)=>b.farmStat.g-a.farmStat.g)[0];if(p){p.recommend234=s.year;event234(p,t,'コーチ：二軍成績を評価し一軍昇格を推薦','coach');if(settings234().coach&&auto156!==null){stop156();autoError156=p.name+'の一軍推薦で停止';}}}};
const tick234=autoTick156;autoTick156=function(){if(s.day>=seasonLength493(s.teams)||mode222==='off')return tick234();if(live)throw Error('観戦を終了してください');let t=s.teams[s.club];if(config238(t).mode!=='manual'&&!config238(t).fixed.length)delete t.order;let n=({slow:1,normal:3,fast:7})[settings234().speed]||3;for(let i=0;i<n&&s.day<seasonLength493(s.teams)&&auto156!==null;i++)advance(1);};
function option234(k,v){settings234()[k]=v;if(k==='injury'&&s.autoStops4214)s.autoStops4214.injury=!!v;save();if(k==='injury')render();}
const render234=render;render=function(){render234();let e=$('autoPanel156'),a=settings234();if(e)e.insertAdjacentHTML('beforeend',`<div><label>速度 <select onchange="option234('speed',this.value)">${[['slow','低速'],['normal','標準'],['fast','高速'],['max','最高速']].map(([v,n])=>`<option value="${v}" ${a.speed===v?'selected':''}>${n}</option>`).join('')}</select></label> <label><input type="checkbox" ${a.injury?'checked':''} onchange="option234('injury',this.checked)">故障で停止</label> <label><input type="checkbox" ${a.coach?'checked':''} onchange="option234('coach',this.checked)">推薦で停止</label></div>`);let f=$('topicFilter224');if(f&&!$('category234'))f.insertAdjacentHTML('afterend','<select id="category234" onchange="filter234=this.value;topics224()"><option value="all">全分類</option><option value="coach">コーチ</option><option value="growth">成長・覚醒</option><option value="record">記録</option><option value="injury">故障</option></select>');};

// 2.3.5: special awards, based on completed seasons only.
const baseAwards235=awardList225;
function special235(years,base,drafts){let out=[];for(const y of years){let season=[],three=leagueIndices(y.teams).length===3,days=three?(y.days??seasonLength493(y.teams)):143;for(const l of leagueIndices(y.teams)){let rows=leagueMembers490(y.teams,l).flatMap(t=>t.players.map(p=>({...p,team:t.name,days})));let merged=new Map();for(let p of rows){let q=merged.get(p.id);if(!q)merged.set(p.id,{...p});else{for(let k of statKeys)q[k]=(q[k]||0)+(p[k]||0);q.team=p.team;}}rows=[...merged.values()];let b=rows.filter(p=>p.pos!=='投'&&p.pa>=(three?Math.ceil(days*3.1):444)),a=rows.filter(p=>p.pos==='投'&&p.outs>=days*3);let add=(p,n,value)=>{if(p)out.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n,k:n,value});};let leader=(r,k)=>{let vals=r.map(p=>metricValue(p,k)).filter(v=>v!==null&&Number.isFinite(v));return vals.length?(['era'].includes(k)?Math.min(...vals):Math.max(...vals)):null;};let batAll=rows.filter(p=>p.pos!=='投'&&p.g>0),pitAll=rows.filter(p=>p.pos==='投'&&p.g>0);for(let p of b){if(p.hr>=30&&p.sb>=30&&metricValue(p,'avg')>=.3)add(p,'トリプルスリー',`${metricValue(p,'avg').toFixed(3)}・${p.hr}本・${p.sb}盗塁`);if(p.hr>0&&p.rbi>0&&metricValue(p,'avg')===leader(b,'avg')&&p.hr===leader(batAll,'hr')&&p.rbi===leader(batAll,'rbi'))add(p,'打撃三冠王','打率・本塁打・打点');}let wp=pitAll.filter(p=>p.w>=(three?Math.ceil(days*13/143):13));for(let p of a){if(p.w>0&&p.pk>0&&p.w===leader(pitAll,'w')&&p.pk===leader(pitAll,'pk')&&metricValue(p,'era')===leader(a,'era')&&wp.includes(p)&&metricValue(p,'wp')===leader(wp,'wp'))add(p,'投手四冠','勝利・防御率・奪三振・勝率');let z=saw2941(p);if(z)season.push({p,l,z});}let score=p=>p.pos==='投'?((p.outs||0)/3)*Math.max(0,4.5-(metricValue(p,'era')??4.5))/9:(p.pa||0)*Math.max(0,(metricValue(p,'ops')??0)-.65)/4;let best=r=>r.sort((x,z)=>score(z)-score(x)||x.id-z.id)[0];let m=best(rows.filter(p=>p.pos==='投'?p.outs>=150:p.pa>=250));if(m&&score(m)>0)add(m,'MVP','年間成績評価');let rook=new Set(drafts.filter(d=>d.year+1===y.year).flatMap(d=>d.entries.filter(e=>e.result==='指名').map(e=>e.id)));for(let p of rows)if(p.proEntry===y.year&&!p.foreign236)rook.add(p.id);let r=best(rows.filter(p=>rook.has(p.id)&&(p.pos==='投'?p.outs>=90:p.pa>=100)));if(r)add(r,'新人王','入団初年度・成績評価');}season.sort((a,b)=>b.z.score-a.z.score||a.p.id-b.p.id);if(season.length){let {p,l}=season[0];out.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'沢村賞',k:'沢村賞',value:season[0].z.count+' / 7基準達成・総合評価'});}}return out;}
awardList225=function(){let base=baseAwards235();return base.concat(special235(awardYears225(),base,s.draftHistory32||[]));};

// Overseas recruitment: separate scouting estimates, persistent candidates and acquisition history.
function overseas236(){ensureYear();if(s.overseas236?.year===s.year)return s.overseas236;let pool=[];let regions=[['北米',['Miller','Johnson','Davis','Wilson','Clark'],['Jack','Ryan','Luke','Evan','Alex']],['中南米',['Garcia','Lopez','Cruz','Diaz','Reyes'],['Luis','Carlos','Jose','Miguel','Juan']],['アジア',['Kim','Park','Lee','Lin','Chen'],['Min','Jun','Wei','Hao','Jin']]];for(let i=0;i<marketCounts494(s.teams.length).foreign;i++){let r=regions[rand(regions.length)],p=prospect(['投','投','捕','一','二','三','遊','左','中','右'][rand(10)]);p.name=r[2][rand(r[2].length)]+' '+r[1][rand(r[1].length)];p.age=23+rand(13);p.foreign236=r[0];let roll=rand(100),shift=roll<5?25+rand(9):roll<50?8+rand(12):roll<95?-12+rand(13):-30+rand(10);let baseline=p.a.slice();p.a=p.a.map(v=>clamp(v+shift,1,100));p.est=baseline.map((v,j)=>clamp(Math.round(v*.55+p.a[j]*.45)+rand(31)-15,1,100));p.salary=Math.max(800,Math.round((p.est.reduce((a,b)=>a+b,0)/p.est.length-25)*90));p.contract=1;pool.push(p);}return s.overseas236={year:s.year,pool,scouted:{},aiDone:false};}
function overseasOpen236(){return !live&&(s.day<=100||s.day===seasonLength493(s.teams)&&s.offStage===4);}
function scout236(id){let o=overseas236(),t=s.teams[s.club],p=o.pool.find(q=>q.id===id);if(!p||o.scouted[id]||Object.keys(o.scouted).length>=5||!overseasOpen236()||!canSpend4217(t,100))return;let spread=Math.max(3,Math.round(22-(t.staff16?.scout?.skill||t.econ.scout)*.18));o.scouted[id]=p.a.map(v=>clamp(v+rand(spread*2+1)-spread,1,100));spend4217(t.econ,100);save();render();}
function acquire236(t,p){let o=overseas236();if(!o.pool.includes(p)||t.players.length>=70||!canSpend4217(t,500,p.salary))return false;p.farm=true;p.service=0;p.renewed=s.year;p.foreignEntry236=s.year;spend4217(t.econ,500);t.players.push(p);o.pool=o.pool.filter(q=>q!==p);(s.foreignHistory236??=[]).push({year:s.year,day:s.day,id:p.id,name:p.name,team:t.name,region:p.foreign236,salary:p.salary});marketLog('海外補強：'+t.name+' '+p.name);return true;}
function sign236(id){if(!overseasOpen236())return;let p=overseas236().pool.find(q=>q.id===id);if(!p||!confirm(p.name+'を年俸'+p.salary+'万円・契約金500万円で獲得しますか？'))return;if(!acquire236(s.teams[s.club],p))return alert('資金または保有枠が不足しています');save();render();}
const tick236=autoTick156;autoTick156=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===4){let o=overseas236();if(!o.aiDone&&s.faDone===s.year){o.aiDone=true;autoForeign2953();save();}}return tick236();};
const market236=renderMarket;renderMarket=function(){market236();let e=$('marketPanel');if(!e)return;let o=overseas236(),t=s.teams[s.club],open=overseasOpen236();e.insertAdjacentHTML('beforeend',`<details><summary>海外スカウト・外国人補強</summary><p>個別調査 ${Object.keys(o.scouted).length}/5（100万円）・契約金500万円。推定能力は誤差あり。</p><div class="scroll"><table><tr><th>選手</th><th>地域</th><th>年齢</th><th>位置</th><th>推定能力</th><th>年俸（万円）</th><th>調査</th><th>獲得</th></tr>${o.pool.map(p=>`<tr><td>${p.name}</td><td>${p.foreign236}</td><td>${p.age}</td><td>${p.pos}</td><td>${indices221(p).map(i=>value221(p,i,(o.scouted[p.id]||p.est)[i])).join(' / ')}</td><td>${p.salary}</td><td><button ${!open||o.scouted[p.id]||Object.keys(o.scouted).length>=5?'disabled':''} onclick="scout236(${p.id})">${o.scouted[p.id]?'済':'調査'}</button></td><td><button ${!open||t.players.length>=70?'disabled':''} onclick="sign236(${p.id})">獲得</button></td></tr>`).join('')}</table></div><p>海外補強履歴</p>${(s.foreignHistory236||[]).slice(-30).reverse().map(x=>`<p>${x.year}年 ${x.team} ${x.name}（${x.region}）</p>`).join('')}</details>`);};


// 2.3.7: individual pitch aptitude and rare original pitch development.
const original237='オリジナル変化球';
function aptitude237(p,k){let h=2166136261;for(let c of String(p.id)+':'+k)h=Math.imul(h^c.charCodeAt(0),16777619);return 35+(h>>>0)%66;}
function eligible237(p){return p.pos==='投'&&Object.values(p.extra?.pitches||{}).some(v=>v>=35);}
const select237=pitchSelect221;pitchSelect221=function(id,k){let p=s.teams[s.club].players.find(q=>q.id===id);if(!p||p.pos!=='投'||live)return;if(k===original237){if(!p.extra.pitches[k]&&(!eligible237(p)||Object.keys(p.extra.pitches).length>=7))return;p.training='4';if(p.extra.target!==k)p.extra.progress=0;p.extra.target=k;save();detail(id);return;}if(!p.extra.pitches[k]&&Object.keys(p.extra.pitches).length>=7)return alert('球種は最大7種類です');return select237(id,k);};
// Keep original pitches out of the ordinary rookie generation pool.
extraDay=function(){ensureExtra();let saved=[];for(let t of s.teams)for(let p of t.players){let e=p.extra,k=e?.target;if(p.pos!=='投'||!k)continue;saved.push([e,k]);e.target=null;if(p.injury)continue;let known=!!e.pitches[k],apt=aptitude237(p,k);if(!known&&Object.keys(e.pitches).length>=7)continue;if(k===original237&&!known&&!eligible237(p))continue;let days=(known?45+e.pitches[k]*.5:k===original237?14:pitchDays221[k]||120)*(1+Math.max(0,p.age-25)*.035)*(1.25-apt*.005);e.progress=(e.progress||0)+1;if(e.progress<days)continue;e.progress=0;if(known)e.pitches[k]=Math.min(100,e.pitches[k]+2+rand(5));else if(Math.random()<(k===original237?1:.35+apt*.005)){e.pitches[k]=k===original237?80+rand(11):15+rand(16);if(k===original237){p.originalName237=p.customPitch252||'独自球 '+p.name;event234(p,t,'オリジナル変化球習得','growth');}}}extra221();for(let [e,k] of saved)e.target=k;sync221();};
const detail237=detail;detail=function(id){detail237(id);let p=s.teams[s.club].players.find(q=>q.id===id),el=$('playerDetail');if(!p||p.pos!=='投'||!el)return;let q=[...el.querySelectorAll('select')].find(x=>x.querySelector('optgroup[label="既存球種強化"]'));if(q){if(!p.extra.pitches[original237]&&eligible237(p)&&Object.keys(p.extra.pitches).length<7){let o=document.createElement('option');o.value=original237;o.textContent='オリジナル変化球（極難）';o.selected=p.extra.target===original237;q.lastElementChild.append(o);}for(let o of q.options){if(o.value&&o.value!==original237){let a=aptitude237(p,o.value);o.textContent+=' / 適性 '+(a>=80?'高':a>=55?'中':'低');}}}if(p.originalName237)el.insertAdjacentHTML('beforeend',`<p>固有球種：${p.originalName237}（${p.extra.pitches[original237]}）</p>`);};


// 2.3.8: persistent lineup policy, opponent handedness and youth selection.
function hand238(p){return p.hand238??=(Math.abs(Math.imul(p.id+1,2654435761))%10<3?'左':'右');}
function config238(t){return t.config238??={mode:'manual',fixed:[],left:[]};}
function choose238(t,base,opponent){let c=config238(t),pool=available(t).filter(p=>p.pos!=='投'),left=opponent&&hand238(opponent)==='左',wanted=left&&c.left.length===9?c.left:t.order||[],used=new Set();let youth=c.mode==='youth'||(t!==s.teams[s.club]&&['再建','育成'].includes(policy2331(t)));let score=p=>p.a[0]+p.a[1]+(youth?Math.max(0,29-p.age)*3:0)-(p.fatigue||0)*.5;let slots=base.map(p=>p.pos);let result=base.map((p,i)=>{let q=pool.find(x=>x.id===wanted[i]&&!used.has(x.id)&&!x.injury);if(q&&(left&&c.left.length===9||c.fixed.includes(q.id)||c.mode==='manual')){used.add(q.id);return q;}let k=slots[i],reserved=new Set(wanted.filter(id=>c.fixed.includes(id)||(left&&c.left.length===9)||c.mode==='manual'));let candidates=pool.filter(x=>!used.has(x.id)&&!reserved.has(x.id)&&!x.injury&&x.pos===k).sort((a,b)=>score(b)-score(a));q=candidates[0]||pool.find(x=>!used.has(x.id)&&!reserved.has(x.id)&&!x.injury&&x.pos===k)||pool.find(x=>!used.has(x.id)&&!reserved.has(x.id))||p;used.add(q.id);return q;});return new Set(result).size===9?result:base;}
function set238(k,v){let c=config238(s.teams[s.club]);c[k]=v;save();render();}
function lock238(id,on){let c=config238(s.teams[s.club]);c.fixed=c.fixed.filter(x=>x!==id);if(on){c.fixed.push(id);s.teams[s.club].order=[...document.querySelectorAll('.batpick')].map(x=>+x.value);}save();}
function left238(i,id){let c=config238(s.teams[s.club]);let j=c.left.indexOf(id);if(j>=0)[c.left[i],c.left[j]]=[c.left[j],c.left[i]];else c.left[i]=id;save();render();}
function copy238(){set238('left',[...document.querySelectorAll('.batpick')].map(x=>+x.value));}
const render238=render;render=function(){render238();let t=s.teams[s.club],c=config238(t),el=$('tactics');if(!el)return;let pool=available(t).filter(p=>p.pos!=='投');el.insertAdjacentHTML('beforeend',`<details><summary>スタメン・育成方針</summary>${select231([['normal','自動・実力優先'],['manual','設定打順優先'],['youth','若手育成優先']],c.mode,"set238('mode',this.value)")}<h4>スタメン固定</h4>${[...document.querySelectorAll('.batpick')].map(e=>pool.find(p=>p.id===+e.value)).filter(Boolean).map(p=>`<label style="display:block"><input type="checkbox" ${c.fixed.includes(p.id)?'checked':''} onchange="lock238(${p.id},this.checked)">${p.name}</label>`).join('')}<h4>対左投手専用打順</h4><button onclick="copy238()">現在の打順をコピー</button><button onclick="set238('left',[])">解除</button>${c.left.map((id,i)=>`<p>${i+1}番 ${select231(pool.map(p=>[p.id,p.name+' '+p.pos]),id,`left238(${i},+this.value)`)}</p>`).join('')}</details>`);};


// 2.3.9: foreign registration cap and in-season releases.
const swap239=farmSwap;
farmSwap=function(id){let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(p?.farm&&p.foreign236&&t.players.filter(q=>!q.farm&&q.foreign236).length>=4)return alert('外国人の一軍登録は4人までです');return swap239(id);};
function release239(id){if(live||s.day>=seasonLength493(s.teams))return;let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||p.contract>1)return alert('複数年契約中の選手は対象外です');if(t.players.filter(q=>q!==p&&q.pos===p.pos&&!q.injury).length<(p.pos==='投'?5:1))return alert('必要な選手数を維持してください');if(!confirm(p.name+'を自由契約にしますか？'))return;(s.freeAgents??=[]).push({...p,releasedYear:s.year,lastTeam293:t.name});t.players=t.players.filter(q=>q!==p);t.order=(t.order||[]).filter(x=>x!==id);t.rotation=(t.rotation||[]).filter(x=>x!==id);marketLog(t.name+'：'+p.name+' シーズン中自由契約');save();render();}
function sign239(id){if(live||s.day>=seasonLength493(s.teams)||s.day>100)return;let t=s.teams[s.club],p=(s.freeAgents||[]).find(q=>q.id===id);if(!p||t.players.length>=70)return alert('保有枠が不足しています');if(!confirm(p.name+'を獲得しますか？'))return;p.farm=true;p.contract=1;p.renewed=s.year;t.players.push(p);s.freeAgents=s.freeAgents.filter(q=>q!==p);marketLog('自由契約獲得：'+p.name);save();render();}
const market239=renderMarket;renderMarket=function(){market239();let e=$('marketPanel'),t=s.teams[s.club];if(!e)return;e.insertAdjacentHTML('beforeend',`<details><summary>シーズン中の自由契約・獲得</summary><p>外国人一軍登録 ${t.players.filter(p=>!p.farm&&p.foreign236).length}/4</p>${s.day<seasonLength493(s.teams)?t.players.filter(p=>!(p.contract>1)).map(p=>`<p>${p.name} ${p.pos} <button onclick="release239(${p.id})">自由契約</button></p>`).join(''):''}${s.day<=100?(s.freeAgents||[]).filter(p=>p.releasedYear===s.year).map(p=>`<p>${p.name} ${p.pos} ${p.salary||0}万円 <button onclick="sign239(${p.id})">獲得</button></p>`).join(''):''}</details>`);};

// 2.4.1: unified player profile and temporary pitch development test.
let profile241={id:null,tab:'ability',farm:false};
function sub241(p){return Object.entries(p.extra?.apt||{}).filter(([k,v])=>k!==p.pos&&v>0).sort((a,b)=>b[1]-a[1]).map(([k])=>k).join('・')||'なし';}
function profileTab241(id,k){profile241.tab=k;detail(id);}
function profileFarm241(id,v){profile241.farm=v;detail(id);}
function stats241(p,farm){let rows=seasons().flatMap(y=>y.teams.flatMap(t=>t.players.filter(q=>q.id===p.id).map(q=>({year:y.year,team:t.name,data:farm?q.farmStat:q}))));let pit=p.pos==='投',keys=farm?(pit?['g','outs','er','k']:['g','ab','h','hr']):(pit?['g','w','l','outs','er','pk']:['g','ab','h','hr','rbi','sb']);let total={};for(let k of keys)total[k]=rows.reduce((a,r)=>a+(r.data?.[k]||0),0);let cells=q=>!q?'<td colspan="6">記録なし</td>':(pit?(farm?[q.g,q.outs==null?'—':(Math.floor(q.outs/3)+'.'+q.outs%3),q.outs?(q.er*27/q.outs).toFixed(2):'—',q.k]:[q.g,q.w,q.l,q.outs?(q.er*27/q.outs).toFixed(2):'—',q.pk]):(farm?[q.g,rate(q.h,q.ab),q.h,q.hr]:[q.g,rate(q.h,q.ab),q.hr,q.rbi,q.sb])).map(v=>`<td>${v??'—'}</td>`).join('');return `<div class="scroll"><table><tr><th>年度</th><th>球団</th>${(pit?(farm?['登板','投球回','防御率','奪三振']:['登板','勝','敗','防御率','奪三振']):(farm?['試合','打率','安打','本塁打']:['試合','打率','本塁打','打点','盗塁'])).map(k=>`<th>${k}</th>`).join('')}</tr>${rows.slice().reverse().map(r=>`<tr><td>${r.year}</td><td>${r.team}</td>${cells(r.data)}</tr>`).join('')}<tr><th>通算</th><td>全所属</td>${cells(rows.some(r=>r.data)?total:null)}</tr></table></div>`;}
detail=function(id){ensureExtra();let p=s.teams.flatMap(t=>t.players).find(q=>q.id===id);if(!p)return;let own=s.teams[s.club].players.includes(p),e=$('playerDetail'),pit=p.pos==='投';if(profile241.id!==id)profile241={id,tab:'ability',farm:false};let a=own?p.a:p.est,tab=profile241.tab,b=p.initial232;let btn=(k,n)=>`<button class="${tab===k?'primary':''}" onclick="profileTab241(${id},'${k}')">${n}</button>`;let html=`<button onclick="$ ('playerDetail').innerHTML=''">閉じる</button><h3>${p.name} ${p.age}歳</h3><p>メイン：${p.pos}　サブ：${sub241(p)}　${p.farm?'二軍':'一軍'}</p>${btn('ability','能力')}${btn('stats','成績')}${btn('growth','能力推移')}${btn('history','経歴')}`;
if(tab==='ability'){html+=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${indices221(p).map(i=>`<div>${abilityLabels(p)[i]} ${value221(p,i,a[i])}</div>`).join('')}</div>`;if(own){html+=`<p>疲労 ${p.fatigue||0} / 調子 ${p.form||0}</p><p>特殊能力：${Object.entries(p.extra.skills||{}).map(([k,v])=>k+' Lv'+v).join(' / ')||'なし'}</p><p>${pit?'球種':'守備適性'}：${Object.entries(pit?p.extra.pitches:p.extra.apt).filter(([k,v])=>v>0).map(([k,v])=>(k===original237?escape252(p.originalName237||k):k)+' '+rankBadge(v)).join(' / ')}</p><label>育成 <select onchange="train221(${id},this.value)"><option value="auto" ${p.training==='auto'&&!p.roleTrain248?'selected':''}>自動</option>${indices221(p).map(i=>`<option value="${i}" ${p.training===String(i)?'selected':''}>${abilityLabels(p)[i]}</option>`).join('')}</select></label>`;if(pit){let opts=(ks)=>ks.map(k=>`<option value="${k}" ${p.extra.target===k?'selected':''}>${k}</option>`).join('');html+=`<p>球種練習 <select onchange="pitch241(${id},this.value)"><option value="">なし</option><optgroup label="既存球種強化">${opts(Object.keys(p.extra.pitches))}</optgroup><optgroup label="新球種習得">${opts(Object.keys(pitchDays221).filter(k=>!p.extra.pitches[k]))}</optgroup>${!p.extra.pitches[original237]&&eligible237(p)?`<optgroup label="試験用">${opts([original237])}</optgroup>`:''}</select></p><p>練習対象：${p.extra.target||'なし'} / 進捗 ${p.extra.progress||0}日</p>`;}else html+=`<label>守備練習 <select onchange="extraTrain(${id},this.value)"><option value="">なし</option>${fieldPositions.map(k=>`<option ${p.extra.target===k?'selected':''}>${k}</option>`).join('')}</select></label><label>主守備位置変更 <select onchange="if(this.value)convertPosition(${id},this.value)"><option value="">選択</option>${fieldPositions.filter(k=>k!==p.pos&&p.extra.apt[k]>=1).map(k=>`<option>${k}</option>`).join('')}</select></label>`;}else html+='<p>推定能力</p>';}
if(tab==='stats')html+=`<p><button class="${!profile241.farm?'primary':''}" onclick="profileFarm241(${id},false)">一軍</button><button class="${profile241.farm?'primary':''}" onclick="profileFarm241(${id},true)">二軍</button></p>`+stats241(p,profile241.farm);
if(tab==='growth')html+=own&&b?`<p>${b.approx?'保存済み最古の能力':'初期能力'} ${b.year}年</p><table><tr><th>能力</th><th>初期</th><th>現在</th><th>変化</th></tr>${indices221(p).map(i=>{let d=pit&&i===0?speed221(a[i])-speed221(b.a[i]):a[i]-b.a[i];return `<tr><td>${abilityLabels(p)[i]}</td><td>${value221(p,i,b.a[i])}</td><td>${value221(p,i,a[i])}</td><td style="color:${d>0?'green':d<0?'red':'inherit'}">${d>0?'+':''}${d}</td></tr>`}).join('')}</table><h3>覚醒履歴</h3>${(s.topics224||[]).filter(x=>x.id===id&&/覚醒/.test(x.text)).map(x=>`<p>${x.year}年 第${x.day}日 ${x.text}</p>`).join('')||'保存された覚醒記録なし'}`:'能力推移は自球団のみ';
if(tab==='history')html+=`<p>入団年：${p.extra.entryYear||'不明'}</p>${(s.topics224||[]).filter(x=>x.id===id).slice().reverse().map(x=>`<p>${x.year}年 第${x.day}日 ${x.text}</p>`).join('')||'保存された出来事なし'}`;
e.innerHTML=html;e.scrollIntoView({block:'nearest'});};
function pitch241(id,k){let p=s.teams[s.club].players.find(q=>q.id===id);if(!p||live)return;if(!k){p.extra.target=null;p.extra.progress=0;save();detail(id);return;}pitchSelect221(id,k);}


// 2.4.2: one list switch, numeric batting order, split usage views.
let usage242='bat';
function showUsage242(k){usage242=k;applyUsage242();}
function applyUsage242(){for(let [k,id] of [['bat','lineup'],['pit','rotation']]){let e=$(id);e.hidden=k!==usage242;if(e.previousElementSibling?.tagName==='H2')e.previousElementSibling.hidden=e.hidden;}for(let e of document.querySelectorAll('#usage21 [data-kind242]'))e.hidden=e.dataset.kind242!==usage242;for(let e of document.querySelectorAll('#usageSwitch242 button'))e.classList.toggle('primary',e.dataset.kind===usage242);}
function profileFrom242(id){$('viewClub').value=s.club;tab(3);let p=s.teams[s.club].players.find(q=>q.id===id);if(p){$('kind').value=p.pos==='投'?'p':'b';renderPlayers();detail(id);}}
const roster242=roster156;roster156=function(){roster242();let t=s.teams[s.club];let rows=[...document.querySelectorAll('.batpick')],ps=rows.map(e=>t.players.find(p=>p.id===+e.value)),slots=slots22(t,ps);rows.forEach((e,i)=>{let p=ps[i],r=e.parentElement;if(!p)return;let selects=r.querySelectorAll('select');let name=document.createElement('button');name.textContent=p.name;name.onclick=()=>profileFrom242(p.id);selects[0]?.replaceWith(name);let b=r.querySelector('b');if(b)b.outerHTML=select231(rows.map((_,j)=>[j,j+1+'番']),i,`move156('bat',${i},+this.value-${i})`);let age=document.createElement('small');age.textContent=' '+p.age+'歳 主:'+p.pos+' 副:'+sub241(p)+' 起用:'+slots[i];name.after(age);});for(let e of document.querySelectorAll('.pitpick')){let p=t.players.find(q=>q.id===+e.value);if(p)e.parentElement.insertAdjacentHTML('beforeend',`<small>${p.age}歳</small>`);}};
const usageBase242=usage21;usage21=function(){usageBase242();let e=$('usage21');if(!e)return;let kind='bat';for(let child of e.children){if(child.tagName==='H3'&&child.classList.contains('group231')){kind=/中継ぎ|抑え/.test(child.textContent)?'pit':/登録・|二軍/.test(child.textContent)?'both':'bat';}if(child.classList.contains('group231')||child.classList.contains('usage231')){if(kind==='both'){let sel=child.querySelector('select[onchange^="role21"]');if(child.tagName!=='H3')child.dataset.kind242=sel?'pit':'bat';}else child.dataset.kind242=kind;}}if(!$('usageSwitch242'))$('lineup').previousElementSibling.insertAdjacentHTML('beforebegin',`<div id="usageSwitch242"><button data-kind="bat" onclick="showUsage242('bat')">野手</button><button data-kind="pit" onclick="showUsage242('pit')">投手</button></div>`);applyUsage242();};

// 2.4.3: enforce foreign registration across clubs and emergency selection.
function foreignCount243(t){return t.players.filter(p=>p.foreign236&&!p.farm).length;}
function cap243(t){let a=t.players.filter(p=>p.foreign236&&!p.farm);if(a.length<=4)return;a.sort((x,y)=>Number(!!x.injury)-Number(!!y.injury)||y.a.reduce((a,b)=>a+b,0)-x.a.reduce((a,b)=>a+b,0));for(let p of a.slice(4)){p.farm=true;t.order=(t.order||[]).filter(id=>id!==p.id);t.rotation=(t.rotation||[]).filter(id=>id!==p.id);}}
available=function(t){cap243(t);let a=t.players.filter(p=>!p.farm&&!p.injury);for(let pos of ['捕','一','二','三','遊','左','中','右','外','投']){let min=pos==='投'?5:1;let pool=t.players.filter(p=>p.pos===pos&&!a.includes(p)&&(!p.foreign236||!p.farm)).sort((x,y)=>Number(!!x.injury)-Number(!!y.injury));while(a.filter(p=>p.pos===pos).length<min&&pool.length)a.push(pool.shift());}return a;};
const farmRender243=renderFarm;renderFarm=function(){farmRender243();let t=s.teams[s.club];$('farmPanel').insertAdjacentHTML('afterbegin',`<p><strong>外国人一軍登録 ${foreignCount243(t)}/4人</strong>　保有 ${t.players.filter(p=>p.foreign236).length}人</p>`);};
const render243=render;render=function(){for(let t of s.teams)cap243(t);render243();let t=s.teams[s.club];$('tactics').insertAdjacentHTML('afterbegin',`<p>外国人一軍登録 ${foreignCount243(t)}/4人</p><label><input type="checkbox" ${settings234().swap243!==false?'checked':''} onchange="settings234().swap243=this.checked;save()">オート時の一二軍自動入れ替え</label>`);};
const farm243=farmDay;farmDay=function(){farm243();for(let t of s.teams){cap243(t);if(t===s.teams[s.club])continue;if(s.day%7!==0)continue;let score=p=>indices221(p).reduce((a,i)=>a+p.a[i],0)/indices221(p).length;for(let pos of ['捕','一','二','三','遊','左','中','右','外','投']){let up=t.players.filter(p=>p.farm&&!p.injury&&p.pos===pos).sort((a,b)=>score(b)-score(a))[0],down=t.players.filter(p=>!p.farm&&p.pos===pos).sort((a,b)=>score(a)-score(b))[0];if(!up||!down||(!down.injury&&score(up)<score(down)+8)||up.foreign236&&!down.foreign236&&foreignCount243(t)>=4)continue;up.farm=false;down.farm=true;if(t!==s.teams[s.club]){delete t.order;delete t.rotation;}}}};

// Consolidated awards, historical selector and offseason ceremony.
const kinds244=['投',...positions22,'DH'];
function best244(y,l,k){let rows=leagueMembers490(y.teams,l).flatMap(t=>t.players.map(p=>({...p,team:t.name})));let score=p=>k==='投'?(p.outs||0)/3*Math.max(0,4.5-(metricValue(p,'era')??4.5))+(p.w||0)*3+(p.pk||0)*.15:(p.pa||0)*Math.max(0,(metricValue(p,'ops')??0)-.55)+(p.sb||0)*.6;return rows.filter(p=>p.g>=30&&(k==='DH'?p.dh244>=30:k==='投'?p.pos==='投':p.pos===k||p.field22?.[k]?.ch>=100)).sort((a,b)=>score(b)-score(a))[0];}
const list244=awardList225;awardList225=function(){let all=list244().filter(a=>a.n!=='ベストナイン');for(let y of awardYears225())for(let l of leagueIndices(y.teams)){let used=new Set();for(let k of kinds244){let p=best244(y,l,k);if(p&&!used.has(p.id)){used.add(p.id);all.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ベストナイン',k,value:k});}}let p=awardRows22([y],l,'投')[0];if(p)all.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ゴールデングラブ賞',k:'投',value:'投 '+(1-p.e/p.ch).toFixed(3)});}return all;};
function stats244(p,k){if(!p)return '記録なし';return k==='投'?`防 ${fmtMetric(metricValue(p,'era'),'era')} / ${p.w||0}勝<br>率 ${fmtMetric(metricValue(p,'wp'),'wp')} / ${p.pk||0}K`:`率 ${fmtMetric(metricValue(p,'avg'),'avg')} / ${p.hr||0}本<br>${p.rbi||0}打点 / ${p.sb||0}盗塁`;}
function field244(rows){let coords={'中':[50,9],'左':[17,23],'右':[83,23],'遊':[32,42],'二':[68,42],'三':[15,63],'一':[85,63],'投':[50,63],'捕':[50,88],'DH':[85,88]};return `<div style="position:relative;height:390px;background:#39764b;border-radius:12px"><div style="position:absolute;left:27%;top:29%;width:46%;height:42%;background:#b89464;transform:rotate(45deg);border:2px solid white"></div>${rows.map(a=>{let c=coords[a.k];if(!c)return '';let y=awardYears225().find(y=>y.year===a.year),p=y?.teams.flatMap(t=>t.players).find(p=>p.id===a.id);return `<button class="${a.team===names[s.club]?'own':''}" style="position:absolute;left:${c[0]}%;top:${c[1]}%;transform:translate(-50%,-50%);width:30%;font-size:10px;padding:4px;white-space:normal;margin:0" onclick="recordDetail(${a.id})"><b>${escape252(a.k)} ${awardName2939(a,p)}</b><br>${stats244(p,a.k)}<br>${a.year}年</button>`}).join('')}</div>`;}
let awardKind244='全表彰',awardYear244='';function select244(k,v){if(k==='year')awardYear244=v;else awardKind244=v;renderAwards();}
function awardsBody244(all,year,kind){const selected=all.filter(a=>a.year===year);let types=kind==='全表彰'?[...new Set([...titles225.map(x=>x[2]),'MVP','新人王','沢村賞','打撃三冠王','投手四冠','トリプルスリー','ベストナイン','ゴールデングラブ賞'])]:[kind];return types.map(n=>`<h3>${n}</h3>`+awardLeagues4219(year).map(l=>{let rows=selected.filter(a=>a.l===l&&a.n===n);return `<h4>${leagueLabel(l)}リーグ</h4>`+(n==='ベストナイン'||n==='ゴールデングラブ賞'?field244(rows):rows.map(a=>`<p class="${a.team===names[s.club]?'own':''}"><button onclick="recordDetail(${a.id})">${a.name}</button> ${a.team} ${a.value} ${awardLabel225(a,all)}</p>`).join('')||'<p>該当者なし・記録なし</p>');}).join('')).join('');}
renderAwards=function(){let ys=awardYears225().reverse(),all=awardList225(),types=['全表彰',...new Set([...titles225.map(x=>x[2]),'MVP','新人王','沢村賞','打撃三冠王','投手四冠','トリプルスリー','ベストナイン','ゴールデングラブ賞'])];let year=ys.find(y=>String(y.year)===awardYear244)?.year??ys[0]?.year; $('awardTable').innerHTML=year==null?'シーズン終了後に確定します。':`<h3>歴代タイトル・表彰</h3><select onchange="select244('year',this.value)">${ys.map(y=>`<option ${y.year===year?'selected':''}>${y.year}</option>`).join('')}</select><select onchange="select244('kind',this.value)">${types.map(n=>`<option ${n===awardKind244?'selected':''}>${n}</option>`).join('')}</select>${awardsBody244(all,year,awardKind244)}<h3>10年単位・最高単年表彰</h3>${[...new Set(ys.map(y=>Math.floor(y.year/10)*10))].map(d=>`<details><summary>${d}〜${d+9}年</summary>${yearLeagueIds4219(ys.filter(y=>y.year>=d&&y.year<d+10)).map(l=>`<h4>${leagueLabel(l)} ベストナイン</h4>${field244(kinds244.map(k=>single232(ys.filter(y=>y.year>=d&&y.year<d+10),l,k,false)).filter(Boolean))}<h4>守備賞</h4>${field244(['投',...positions22].map(k=>single232(ys.filter(y=>y.year>=d&&y.year<d+10),l,k,true)).filter(Boolean))}`).join('')}</details>`).join('')}`;};
const off244=renderOffseason;renderOffseason=function(){off244();if(s.day===seasonLength493(s.teams)&&open32&&(s.offStage||0)===0){let e=$('offBody32');if(e)e.insertAdjacentHTML('afterbegin',`<details ${s.offStage===1?'open':''}><summary>🏆 ${s.year}年度 表彰式</summary>${awardsBody244(awardList225(),s.year,'全表彰')}</details>`);}};


const setup245=setup32;setup32=function(){setup245();s.draft.starReady245=true;};
const investigate245=investigateDraft;investigateDraft=function(id){let button=[...document.querySelectorAll('button')].find(b=>b.getAttribute('onclick')===`investigateDraft(${id})`&&b.getClientRects().length);let top=button?.getBoundingClientRect().top,scroll=window.scrollY;let left=button?.closest('.scroll')?.scrollLeft||0;investigate245(id);requestAnimationFrame(()=>{let b=[...document.querySelectorAll('button')].find(b=>b.getAttribute('onclick')===`investigateDraft(${id})`&&b.getClientRects().length);if(b&&top!=null){let e=b.closest('.scroll');if(e)e.scrollLeft=left;window.scrollBy(0,b.getBoundingClientRect().top-top);}else window.scrollTo(0,scroll);});};
const view245=draftView32;draftView32=function(el){view245(el);if(s.draft.lottery233?.wait245)el.innerHTML='<h2>ドラフト1位 抽選</h2><p>自球団の指名が重複しました。</p><button class="primary" onclick="draw245()">抽選を引く</button>'+log32(s.draft.log32);};
// Only expand newly created worlds, never silently change existing saves.
const farm245=ensureFarm;ensureFarm=function(){farm245();if(s.newRoster245){for(let t of s.teams){let target=61+rand(2);while(t.players.length<target){let pos=['捕','一','二','三','遊','左','中','右','外','投','投','投','投'][rand(13)];let p=prospect(pos);p.farm=true;t.players.push(p);}}delete s.newRoster245;farm245();save();}};
const create245=create;create=function(){let x=create245();x.newRoster245=true;return x;};


// 2.4.6: annual news and separate club records.
let newsYear246='',club246=-1;
const market246=marketLog;marketLog=function(x){market246(x);if(/トレード/.test(x)){(s.tradeNews246??=[]).push({year:s.year,day:s.day,text:x});}};
function news246(){let e=$('topics224');if(!e)return;let own=s.teams[s.club].name,year=Number(newsYear246||s.year),all=$('topicFilter224').value==='all';let rows=(s.topics224||[]).filter(x=>x.year===year&&(x.team===own||all&&category234(x)==='record')&&(filter234==='all'||category234(x)===filter234));let trades=(s.tradeNews246||[]).filter(x=>x.year===year&&(all||x.text.includes(own))&&(filter234==='all'||filter234==='trade'));let awards=filter234==='all'||filter234==='record'?awardList225().filter(a=>a.year===year&&/三冠|四冠|トリプル/.test(a.n)&&(all||a.team===own)):[];e.innerHTML=[...awards.map(a=>`<p>年度記録：${a.team} ${a.name} ${a.n}</p>`),...rows.map(x=>({day:x.day,html:`<p>第${x.day}試合日：${x.team} ${x.name} ${x.text}</p>`})).concat(trades.map(x=>({day:x.day,html:`<p>第${x.day}試合日：${x.text}</p>`}))).sort((a,b)=>b.day-a.day).map(x=>x.html)].join('')||'<p>記録なし</p>';}
topics224=news246;
function clubRecords246(){let e=$('clubRecords246');if(!e)return;let i=club246<0?s.club:club246;let rows=seasons().slice().reverse().map(y=>{let t=y.teams[i],league=leagueMembers490(y.teams,teamLeague493(y.teams[i],i)).sort((a,b)=>pct(b)-pct(a)||b.w-a.w);let sum=k=>t.players.reduce((n,p)=>n+(p[k]||0),0);return {year:y.year,t,rank:league.indexOf(t)+1,avg:rate(sum('h'),sum('ab')),era:sum('outs')?(sum('er')*27/sum('outs')).toFixed(2):'—',hr:sum('hr'),complete:y.days===undefined||y.days===seasonLength493(y.teams)};});e.innerHTML=`<h2>球団年度別記録</h2><select onchange="club246=+this.value;clubRecords246()">${s.teams.map((t,j)=>`<option value="${j}" ${i===j?'selected':''}>${t.name}</option>`).join('')}</select><p>リーグ優勝 ${rows.filter(r=>r.complete&&r.rank===1).length}回</p><div class="scroll"><table><tr><th>年度</th><th>順位</th><th>勝</th><th>敗</th><th>分</th><th>勝率</th><th>得点</th><th>失点</th><th>打率</th><th>防御率</th><th>本塁打</th></tr>${rows.map(r=>`<tr><td>${r.year}${r.complete?'':'途中'}</td><td>${r.rank}</td><td>${r.t.w}</td><td>${r.t.l}</td><td>${r.t.d}</td><td>${rate(r.t.w,r.t.w+r.t.l)}</td><td>${r.t.rf}</td><td>${r.t.ra}</td><td>${r.avg}</td><td>${r.era}</td><td>${r.hr}</td></tr>`).join('')}</table></div><small>過年度の打撃・投球成績は保存済み球団別選手記録の合計です。移籍による集計差が生じる場合があります。</small>`;}
const render246=render;render=function(){render246();let f=$('topicFilter224'),d=f?.closest('details');if(d){if(d.nextElementSibling!==$('overview'))$('home').insertBefore(d,$('overview'));if(!$('newsYear246'))f.insertAdjacentHTML('beforebegin','<select id="newsYear246" onchange="newsYear246=this.value;news246()"></select>');$('newsYear246').innerHTML=[...new Set([s.year,...s.history.map(y=>y.year)])].sort((a,b)=>b-a).map(y=>`<option ${String(y)===String(newsYear246||s.year)?'selected':''}>${y}</option>`).join('');let c=$('category234');if(c&&!c.querySelector('[value=trade]'))c.insertAdjacentHTML('beforeend','<option value="trade">トレード</option>');f.options[1].text='球界ニュース';news246();}if(!$('clubRecords246'))$('standings').insertAdjacentHTML('afterend','<div id="clubRecords246"></div>');clubRecords246();};

// 2.4.7: visual-only field, driven by actual recorded play results.
let lastVisual247=null;
function field247(f,x,animate){let bases=f?.bases||[],event=x?.event||'',hr=/本塁打/.test(event),hit=hr||/安打|二塁打|三塁打/.test(event),end=hr?[220,9]:/三塁打/.test(event)?[57,66]:/二塁打/.test(event)?[278,72]:[110,100],path=`M170 224 Q${hr?100:170} ${hr?40:115} ${end.join(' ')}`;return `<div style="max-width:440px;margin:8px auto;text-align:center"><svg viewBox="0 0 340 250" role="img" aria-label="走者 ${bases.map((b,i)=>b?i+1+'塁':'').filter(Boolean).join('、')||'なし'}" style="width:100%;display:block;background:#234a36;border-radius:12px"><path d="M18 108 Q170 -35 322 108 L170 235 Z" fill="#57985c"/><path d="M18 108 Q170 -35 322 108" stroke="#eee0bb" stroke-width="5" fill="none"/><path d="M170 78 L248 151 L170 225 L92 151 Z" fill="#c7a47a"/><path d="M170 96 L229 151 L170 207 L111 151 Z" fill="#57985c"/><path d="M170 225 L18 108 M170 225 L322 108" stroke="white" fill="none"/><circle cx="170" cy="151" r="13" fill="#c7a47a"/><rect x="164" y="149" width="12" height="4" fill="white"/>${[[248,151],[170,78],[92,151]].map(([a,b],i)=>`<rect x="${a-6}" y="${b-6}" width="12" height="12" transform="rotate(45 ${a} ${b})" fill="white"/><text x="${a}" y="${b+23}" text-anchor="middle" fill="white" font-size="12">${i+1}塁</text>${bases[i]&&f?.runnerNames4152?.[i]?`<text x="${a}" y="${b+37}" text-anchor="middle" fill="#fff4c7" stroke="#234a36" stroke-width="2.5" paint-order="stroke" font-size="11" font-weight="bold">${escape252(f.runnerNames4152[i])}</text>`:''}${bases[i]?`<circle cx="${a+12}" cy="${b-12}" r="9" fill="#ffd65a" stroke="#654b16" stroke-width="2"/>`:''}`).join('')}<path d="M163 219 H177 V226 L170 232 L163 226 Z" fill="white"/>${hit&&animate?`<path d="${path}" stroke="#ffe9a0" stroke-width="2" stroke-dasharray="5 4" fill="none"/><circle r="5" fill="white"><animateMotion dur="0.38s" path="${path}" fill="freeze"/></circle>`:''}${hr?'<text x="170" y="48" text-anchor="middle" fill="#ffe27a" stroke="#263b2d" paint-order="stroke" stroke-width="3" font-size="22" font-weight="bold">HOME RUN!</text>':''}</svg><div style="padding:6px;font-weight:bold">${event}${x?.sc?'　+'+x.sc+'点':''}</div></div>`;}
const draw247=drawWatch;drawWatch=function(){draw247();let f=live?live.frame:replay?.g.logs[replay.i-1],logs=live?f?.logs:replay?.g.logs.slice(0,replay.i),x=logs?.[logs.length-1],e=$('results');if(!e)return;let anchor=e.querySelectorAll('.score')[1]||e.querySelector('.score');if(anchor)anchor.insertAdjacentHTML('afterend',field247(f,x,x!==lastVisual247));lastVisual247=x;};


// 2.4.8: persist independent pitcher role aptitude and training.
const apt248=aptitude21;
aptitude21=function(p){if(!p.roleApt248){let a=apt248(p);if(p.pos==='投'){let z=Math.random();if(z<.15)a.starter=0;else if(z<.30)a.relief=0;}p.roleApt248=a;}return p.roleApt248;};
function trainRole248(id,k){let p=s.teams[s.club].players.find(p=>p.id===id&&p.pos==='投');if(!p||!['starter','relief','closer',''].includes(k))return;p.roleTrain248=k;p.roleDays248=0;save();render();}
const roleDay248=extraDay;extraDay=function(){roleDay248();for(let t of s.teams)for(let p of t.players){if(p.pos!=='投')continue;let a=aptitude21(p),k=p.roleTrain248;if(!k||p.injury)continue;p.roleDays248=(p.roleDays248||0)+1;if(p.roleDays248>=14){a[k]=Math.min(100,a[k]+(a[k]===0?15:4));p.roleDays248=0;}}};
const score248=roleScore21;roleScore21=function(t,p,inn,lead){let a=aptitude21(p),k=inn>=8&&lead>0&&lead<=3?'closer':'relief';return score248(t,p,inn,lead)+(a[k]-50)*.35;};
const usage248=usage21;usage21=function(){usage248();let e=$('usage21'),t=s.teams[s.club];if(!e)return;let rows=[...e.querySelectorAll('.usage231')];for(let row of rows){let sel=row.querySelector('select[onchange^="role21"]');let id=Number(sel?.getAttribute('onchange')?.match(/role21\((\d+)/)?.[1]);let p=t.players.find(p=>p.id===id);if(!p)continue;row.insertAdjacentHTML('beforeend',`<label>適性練習 <select onchange="trainRole248(${id},this.value)">${[['','なし'],['starter','先発'],['relief','中継ぎ'],['closer','抑え']].map(([k,n])=>`<option value="${k}" ${(p.roleTrain248||'')===k?'selected':''}>${n}</option>`).join('')}</select></label>`);}};
const snapshot248=snapshotMarket;snapshotMarket=function(){snapshot248();for(let i=0;i<s.teams.length;i++)for(let p of s.marketSnapshot[i].players){let q=s.teams[i].players.find(x=>x.id===p.id);if(q){if(q.proEntry!=null)p.proEntry=q.proEntry;if(q.foreign236)p.foreign236=q.foreign236;if(q.dh244!=null)p.dh244=q.dh244;}}};


function starters249(t){let pool=available(t).filter(p=>p.pos==='投');let score=p=>aptitude21(p).starter*1.5+p.a[3]+p.a[2]*.5-(p.fatigue||0);let chosen=(t.rotation||[]).map(id=>pool.find(p=>p.id===id)).filter(Boolean);return [...new Set([...chosen,...pool.sort((a,b)=>score(b)-score(a))])].slice(0,6);}
function benchOut249(t){let a=available(t),rot=starters249(t),today=rot[s.day%rot.length];let ids=new Set(rot.filter(p=>p!==today).map(p=>p.id));let extra=a.filter(p=>!ids.has(p.id)&&p.pos==='投'&&p!==today).sort((a,b)=>roleScore21(t,a,7,0)-roleScore21(t,b,7,0));while(a.length-ids.size>26&&extra.length>3)ids.add(extra.shift().id);return ids;}
const usage249=usage21;usage21=function(){usage249();let t=s.teams[s.club],e=$('usage21');if(!e)return;let out=benchOut249(t),first=t.players.filter(p=>!p.farm),eligible=first.filter(p=>!p.injury&&!out.has(p.id));e.insertAdjacentHTML('afterbegin',`<p>一軍 ${first.length}人 ／ ベンチ入り候補 ${eligible.length}人 ／ ベンチ外 ${first.length-eligible.length}人</p><details><summary>ベンチ外選手</summary>${first.filter(p=>!eligible.includes(p)).map(p=>`<p>${p.name}（${p.injury?'故障':'登板予定外・救援枠外'}）</p>`).join('')||'なし'}</details>`);};


// v2.5.7: explicit DH and direct lineup replacement
slots22=function(t,line){let slots=Array(line.length).fill(null),used=new Set();for(let i=0;i<line.length;i++){let k=clubs21(t,line[i]);if(k==='DH'&&!used.has(k)){slots[i]=k;used.add(k);}}for(let i=0;i<line.length;i++){let k=clubs21(t,line[i]);if(!slots[i]&&positions22.includes(k)&&!used.has(k)){slots[i]=k;used.add(k);}}for(let k of positions22.filter(k=>!used.has(k))){let choices=line.map((p,i)=>({p,i})).filter(x=>!slots[x.i]).sort((a,b)=>(b.p.extra?.apt?.[k]||0)-(a.p.extra?.apt?.[k]||0));if(choices.length)slots[choices[0].i]=k;}return slots.map(k=>k||'DH');};
function position251(i,k){let t=s.teams[s.club],ids=[...document.querySelectorAll('.batpick')].map(x=>+x.value),ps=ids.map(id=>t.players.find(p=>p.id===id)),slots=slots22(t,ps),j=slots.indexOf(k);if(j>=0)[slots[i],slots[j]]=[slots[j],slots[i]];else slots[i]=k;t.positions21??={};ps.forEach((p,n)=>t.positions21[p.id]=slots[n]);t.order=ids;config238(t).mode='manual';save();render();}
function replace251(i,id){let t=s.teams[s.club],ids=[...document.querySelectorAll('.batpick')].map(x=>+x.value),ps=ids.map(id=>t.players.find(p=>p.id===id)),slots=slots22(t,ps),j=ids.indexOf(id);if(j>=0){[ids[i],ids[j]]=[ids[j],ids[i]];[slots[i],slots[j]]=[slots[j],slots[i]];}else ids[i]=id;t.order=ids;t.positions21??={};ids.forEach((id,n)=>t.positions21[id]=slots[n]);config238(t).mode='manual';save();render();}
const roster251=roster156;roster156=function(){roster251();let t=s.teams[s.club],rows=[...document.querySelectorAll('.batpick')],ps=rows.map(e=>t.players.find(p=>p.id===+e.value)),slots=slots22(t,ps);rows.forEach((e,i)=>{let r=e.parentElement,sel=r.querySelectorAll('select');if(sel[1])sel[1].outerHTML=select231([...positions22,'DH'].map(k=>[k,k]),slots[i],`position251(${i},this.value)`);let opts=available(t).filter(p=>p.pos!=='投'&&!p.farm&&!p.injury).map(p=>[p.id,p.name+' '+p.pos]);r.insertAdjacentHTML('beforeend',`<label>交代 ${select231(opts,e.value,`replace251(${i},+this.value)`)}</label>`);});};


// v2.5.7: local profile overlay, role training and custom pitch name.
function escape252(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let modal252=null,scroll252=null;
function close252(){if(!modal252)return;let e=$('playerDetail');e.innerHTML='';scroll252.parent.insertBefore(e,scroll252.next);modal252.remove();modal252=null;document.body.style.overflow=scroll252.overflow;window.scrollTo(scroll252.x,scroll252.y);scroll252=null;}
const detail252=detail;detail=function(id){let p=s.teams.flatMap(t=>t.players).find(q=>q.id===id);if(!p)return;let e=$('playerDetail');if(!modal252){scroll252={parent:e.parentNode,next:e.nextSibling,x:window.scrollX,y:window.scrollY,overflow:document.body.style.overflow};modal252=document.createElement('div');modal252.style.cssText='position:fixed;inset:0;z-index:9999;background:#0009;display:flex;align-items:center;justify-content:center;padding:12px';document.body.append(modal252);modal252.append(e);e.style.cssText+=';background:var(--card,#fff);color:var(--text,#222);width:min(100%,650px);max-height:85dvh;overflow:auto;padding:14px;border-radius:12px;box-sizing:border-box';document.body.style.overflow='hidden';modal252.addEventListener('click',ev=>{if(ev.target===modal252)close252()});}let top=e.scrollTop;detail252(id);e.querySelector('button').onclick=close252;e.scrollTop=top;if(profile241.tab==='ability'&&p.pos==='投'&&s.teams[s.club].players.includes(p)){let sel=e.querySelector('select[onchange^="train221"]');if(sel){for(let [k,n] of [['starter','先発適性'],['relief','中継ぎ適性'],['closer','抑え適性']]){let o=new Option(n,'role:'+k);sel.add(o);if(p.roleTrain248===k)o.selected=true;}}if(p.extra.target===original237||p.extra.pitches[original237]){let b=document.createElement('button');b.textContent='オリジナル球種の名前を設定';b.onclick=()=>{let n=prompt('球種名（20文字以内）',p.customPitch252||p.originalName237||'');if(n===null||!n.trim())return;p.customPitch252=n.trim().slice(0,20);if(p.extra.pitches[original237])p.originalName237=p.customPitch252;save();detail(id);};e.append(b);}}};
profileFrom242=function(id){detail(id);};
const train252=train221;train221=function(id,v){let p=s.teams[s.club].players.find(q=>q.id===id);if(!p||live)return;if(v.startsWith('role:')){p.roleTrain248=v.slice(5);p.roleDays248=0;p.extra.target=null;p.training='auto';save();detail(id);}else{p.roleTrain248='';train252(id,v);}};
const pitch252=pitch241;pitch241=function(id,k){let p=s.teams[s.club].players.find(q=>q.id===id);if(p&&k)p.roleTrain248='';pitch252(id,k);};
const role252=trainRole248;trainRole248=function(id,k){let p=s.teams[s.club].players.find(q=>q.id===id);if(p&&k){p.extra.target=null;p.training='auto';}role252(id,k);};


// v2.5.7 annual awards and title highlighting
for(const k of ['b','p']){let m=metrics[k],i=m.findIndex(x=>x[0]==='g');if(i>=0)m.unshift(m.splice(i,1)[0]);}
function candidates253(y,l,k){return leagueMembers490(y.teams,l).flatMap(t=>t.players.map(p=>({...p,team:t.name}))).filter(p=>p.g>=30&&(k==='DH'?p.dh244>=30:k==='投'?p.pos==='投':p.pos!=='投'&&(p.pos===k||p.field22?.[k]?.ch>=100)));}
function score253(p,k){return k==='投'?(p.outs||0)/3*Math.max(0,4.5-(metricValue(p,'era')??4.5))+(p.w||0)*3+(p.pk||0)*.15:(p.pa||0)*Math.max(0,(metricValue(p,'ops')??0)-.55)+(p.sb||0)*.6;}
function gg253(y,l,k){return leagueMembers490(y.teams,l).flatMap(t=>t.players.map(p=>({...p,team:t.name,ch:p.field22?.[k]?.ch||0,e:p.field22?.[k]?.e||0}))).filter(p=>p.ch>=(k==='投'?10:100)).sort((a,b)=>a.e/a.ch-b.e/b.ch||b.ch-a.ch)[0];}
const awards253=awardList225;awardList225=function(){let all=awards253().filter(a=>a.n!=='ベストナイン'&&a.n!=='ゴールデングラブ賞');for(let y of awardYears225())for(let l of leagueIndices(y.teams)){let used=new Set();for(let k of ['DH','投',...positions22]){let p=candidates253(y,l,k).filter(p=>!used.has(p.id)).sort((a,b)=>score253(b,k)-score253(a,k))[0];if(p){used.add(p.id);all.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ベストナイン',k,value:k});}}for(let k of ['投',...positions22]){let p=gg253(y,l,k);if(p)all.push({year:y.year,l,id:p.id,name:p.name,team:p.team,n:'ゴールデングラブ賞',k,value:k+' '+(1-p.e/p.ch).toFixed(3)});}}return all;};
single232=function(years,l,k,gg){let rows=years.flatMap(y=>gg?[gg253(y,l,k)].filter(Boolean).map(p=>({...p,k,year:y.year,score:1-p.e/p.ch,volume:p.ch})):candidates253(y,l,k).map(p=>({...p,k,year:y.year,score:score253(p,k),volume:p.g})));return rows.sort((a,b)=>b.score-a.score||b.volume-a.volume)[0];};
awardsBody244=function(all,year,kind){const selected=all.filter(a=>a.year===year);let types=kind==='全表彰'?[...new Set([...titles225.map(x=>x[2]),'MVP','新人王','沢村賞','打撃三冠王','投手四冠','トリプルスリー','ベストナイン','ゴールデングラブ賞'])]:[kind];return awardLeagues4219(year).map(l=>`<h2>${leagueLabel(l)}リーグ</h2>`+types.map(n=>{let rows=selected.filter(a=>a.l===l&&a.n===n);return `<h3>${n}</h3>`+(rows.length?(n==='ベストナイン'||n==='ゴールデングラブ賞'?field244(rows):rows.map(a=>`<p class="${a.team===names[s.club]?'own':''}">${awardName2939(a)} ${escape252(a.team)} ${escape252(a.value)} ${awardLabel225(a,all)}</p>`).join('')):'<p>該当者なし・記録なし</p>');}).join('')).join('');};
function gold253(el,id){let all=awardList225().filter(a=>a.id===id);for(let table of el.querySelectorAll('table')){let rows=[...table.rows],head=rows[0];if(!head)continue;let labels=[...head.cells].map(c=>c.textContent.trim());for(let r of rows.slice(1)){let year=Number(r.cells[0]?.textContent);for(let a of all.filter(a=>a.year===year)){let m=[...metrics.b,...metrics.p].find(x=>x[0]===a.k);if(!m)continue;let i=labels.findIndex(x=>x===m[1]||a.k==='w'&&x==='勝'||a.k==='l'&&x==='敗');if(i>=0&&r.cells[i]){r.cells[i].style.cssText+=';background:#fff0b3;color:#775000;font-weight:bold';r.cells[i].title=a.n;}}}}}
const detail253=detail;detail=function(id){detail253(id);if(profile241.tab==='stats'&&!profile241.farm)gold253($('playerDetail'),id);};
const record253=recordDetail;recordDetail=function(id){record253(id);gold253($('recordDetail'),id);};
const off253=renderOffseason;renderOffseason=function(){off253();if(s.day===seasonLength493(s.teams)&&open32&&(s.offStage||0)===0){let e=$('offBody32');if(e){e.querySelector('details')?.remove();e.insertAdjacentHTML('afterbegin',`<h2>${s.year}年度 年間表彰式</h2>${awardsBody244(awardList225(),s.year,'全表彰')}`);let b=e.querySelector('button[onclick="offStart()"]');if(b)b.textContent='表彰式終了・引退相談へ';}}};


// v254: persisted lottery cards, manual re-nomination and compact ability columns.
const setup254=setup32;setup32=function(){setup254();s.draft.testStars254=true;};
header1531=function(pitch){let a=pitch?['球速','球威','制球','体力','変化球']:['ミート','パワー','走力','肩力','守備','捕球'];return '<tr><th>選手</th>'+a.map(x=>'<th>'+x+'</th>').join('')+'<th>操作</th></tr>';};
compact1531=function(p){let a=p.est||p.a;return indices221(p).map(j=>'<td>'+(p.mark&&!p.reveal?.includes(j)&&!p.star245?'？':rankBadge(a[j]))+'</td>').join('');};
const step254=step32;step32=function(id){if(s.offStage!==3)return false;setup32();let d=s.draft,z=d.lottery233;if(z?.repick254){if(id===undefined)return false;let p=d.pool.find(q=>q.id===id&&!d.used.includes(q.id)&&(q.privateClub155==null||q.privateClub155===s.club));if(!p&&id!==-1)return false;if(id===-1)d.passed32=true;z.pending[s.club]=p?.id??null;delete z.repick254;let n=Object.values(z.pending).filter(x=>x===p?.id).length;if(p&&n>1&&auto156===null){z.wait245=true;save();return false;}resolve245();return true;}let ok=step254(id);if(s.offStage===3&&d.round>0&&!d.lottery233&&d.cursor32===0&&d.log32.filter(x=>x.round===d.round).length>=s.teams.length&&d.log32.filter(x=>x.round===d.round).every(x=>x.result==='終了')){finish32();save();}return ok;};
const view254=draftView32;draftView32=function(el){view254(el);let d=s.draft,z=d.lottery233;if(z?.wait245){let pid=z.pending[s.club],n=Object.values(z.pending).filter(x=>x===pid).length;el.innerHTML='<h2>ドラフト抽選</h2><p>'+d.pool.find(p=>p.id===pid)?.name+'：'+n+'球団競合</p><p>くじを1枚選択してください</p>'+Array.from({length:n},(_,i)=>`<button style="padding:24px 12px" onclick="lot254(${i})">くじ ${i+1}</button>`).join('')+log32(d.log32);}else if(z?.repick254)el.insertAdjacentHTML('afterbegin','<h2>抽選外れ：再指名してください</h2>');};
function lot254(i){let z=s.draft?.lottery233;if(!z?.wait245)return;let n=Object.values(z.pending).filter(x=>x===z.pending[s.club]).length;if(i<0||i>=n)return;let cards=Array.from({length:n},(_,j)=>j);for(let j=n-1;j>0;j--){let k=rand(j+1);[cards[j],cards[k]]=[cards[k],cards[j]];}let clubs=Object.keys(z.pending).map(Number).filter(j=>z.pending[j]===z.pending[s.club]);let win=cards[i]===0;let idx=win?clubs.indexOf(s.club):clubs.filter(j=>j!==s.club).map(j=>clubs.indexOf(j))[rand(n-1)];alert(win?'交渉権獲得！':'抽選外れ：再指名へ');resolve245(idx);render();}
const renew254=renew154;renew154=function(id){renew254(id);let p=s.teams[s.club].players.find(q=>q.id===id);if(p?.renewed===s.year){p.manualRenew254=s.year;save();render();}};
const contract254=contract154;contract154=function(){let html=contract254(),e=document.createElement('div');e.innerHTML=html;let ps=s.teams[s.club].players.filter(p=>!s.draft.slots.some(x=>x.id===p.id));e.querySelectorAll('details').forEach((d,i)=>{let p=ps[i],q=d.querySelector('summary');if(!p||!q)return;if(p.manualRenew254===s.year){q.style.color='#16834c';q.textContent+=' ／ 手動更新済';}else if(p.contract>1){q.style.color='#397ac4';q.textContent+=' ／ 翌年確定';}});return e.innerHTML;};


// v255: registered roster and fixed match-day bench.
function matchRoster255(t,prepare=false){cap243(t);if(prepare&&t!==s.teams[s.club])for(let k of ['捕','一','二','三','遊','左','中','右','外','投']){let min=k==='投'?6:1;while(t.players.filter(p=>!p.farm&&!p.injury&&p.pos===k).length<min){let p=t.players.find(p=>p.farm&&!p.injury&&!p.foreign236&&p.pos===k);if(!p)break;p.farm=false;}}let a=t.players.filter(p=>!p.farm&&!p.injury),out=new Set(t.bench255||[]),rot=starters249(t),today=rot[s.day%Math.max(1,rot.length)];let required=new Set(today?[today.id]:[]);for(let k of ['捕','一','二','三','遊','左','中','右','外']){let p=a.find(p=>p.pos===k&&!out.has(p.id))||a.find(p=>p.pos===k);if(p)required.add(p.id);}let c=config238(t);for(let id of [...(t.order||[]),...(c.left||[])])if(a.some(p=>p.id===id)&&!out.has(id))required.add(id);let rest=new Set(rot.filter(p=>p!==today).map(p=>p.id));return a.filter(p=>required.has(p.id)||!out.has(p.id)&&!rest.has(p.id)).sort((x,y)=>Number(required.has(y.id))-Number(required.has(x.id))).slice(0,26);}
function benchToggle255(id){if(live)return;let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||p.farm)return;let a=new Set(t.bench255||[]);if(a.has(id))a.delete(id);else a.add(id);t.bench255=[...a];save();render();}
const usage255=usage21;usage21=function(){usage255();let t=s.teams[s.club],e=$('usage21');if(!e)return;let a=t.players.filter(p=>!p.farm),b=new Set(matchRoster255(t).map(p=>p.id));e.insertAdjacentHTML('afterbegin',`<details><summary>一軍登録 ${a.length}人 ／ ベンチ入り ${b.size}人 ／ ベンチ外 ${a.length-b.size}人</summary><p>先発予定・守備人数確保を優先。手動除外は必要人数を満たす場合に適用。</p>${a.map(p=>`<p>${escape252(p.name)} ${p.pos} ${b.has(p.id)?'ベンチ入り':'ベンチ外'} <button onclick="benchToggle255(${p.id})">${(t.bench255||[]).includes(p.id)?'除外解除':'除外指定'}</button></p>`).join('')}</details>`);};
function opening255(){ensureFarm();for(let t of s.teams){while(t.players.length<60&&s.year===2026){let k=['捕','一','二','三','遊','左','中','右','外','投','投','投'][rand(12)],p=prospect(k);p.farm=true;t.players.push(p);}cap243(t);}ensureFarm();save();}
const year255=nextYear;nextYear=function(){let y=s.year;year255();if(s.year!==y){opening255();render();}};
const init255=init;init=function(){init255();if(s.day===0&&!s.opening255){opening255();s.opening255=true;save();render();}};

let clubMode256='rank';
function clubRows256(i){return seasons().map(y=>{let teams=y.year===s.year&&s.day===seasonLength493(s.teams)&&s.marketSnapshot?s.marketSnapshot:y.teams,t=teams[i];if(!t)return null;let league=leagueMembers490(teams,teamLeague493(teams[i],i)).sort((a,b)=>pct(b)-pct(a)||b.w-a.w);let r={year:y.year,complete:y.days===undefined||y.days===seasonLength493(y.teams),rank:league.indexOf(t)+1,w:t.w||0,l:t.l||0,d:t.d||0,rf:t.rf||0,ra:t.ra||0};for(let k of statKeys)if(!['w','l','d'].includes(k))r[k]=t.players.reduce((n,p)=>n+(p[k]||0),0);return r;}).filter(Boolean).reverse();}
function clubRecords256(){let e=$('clubRecords246');if(!e)return;let i=club246<0?s.club:club246,rows=clubRows256(i),done=rows.filter(r=>r.complete),total={};for(let r of rows)for(let k of Object.keys(r))if(!['year','rank','complete'].includes(k))total[k]=(total[k]||0)+r[k];let f=(n,d)=>rate(n||0,d||0),dec=(n,d)=>d?(n/d).toFixed(2):'—',cols=clubMode256==='rank'?[['順位',r=>r.rank??'—'],['試合',r=>r.w+r.l+r.d],['勝',r=>r.w],['敗',r=>r.l],['分',r=>r.d],['勝率',r=>f(r.w,r.w+r.l)],['得点',r=>r.rf],['失点',r=>r.ra]]:clubMode256==='bat'?[['試合',r=>r.w+r.l+r.d],['打率',r=>f(r.h,r.ab)],['本塁打',r=>r.hr],['打点',r=>r.rbi],['盗塁',r=>r.sb],['安打',r=>r.h],['打数',r=>r.ab],['四球',r=>r.bb],['死球',r=>r.hbp],['三振',r=>r.k],['出塁率',r=>f(r.h+r.bb+r.hbp,r.ab+r.bb+r.hbp+r.sf)],['長打率',r=>f(r.tb,r.ab)]]:[['試合',r=>r.w+r.l+r.d],['防御率',r=>dec(r.er*27,r.outs)],['勝',r=>r.w],['敗',r=>r.l],['奪三振',r=>r.pk],['投球回',r=>Math.floor(r.outs/3)+'.'+r.outs%3],['自責点',r=>r.er],['被安打',r=>r.ph],['与四球',r=>r.pbb],['与死球',r=>r.phbp],['WHIP',r=>dec((r.ph+r.pbb)*3,r.outs)]];let left=e.querySelector('.scroll')?.scrollLeft||0;e.innerHTML=`<h2>球団成績・歴代記録</h2><select onchange="club246=+this.value;clubRecords256()">${s.teams.map((t,j)=>`<option value="${j}" ${i===j?'selected':''}>${t.name}</option>`).join('')}</select><p>リーグ優勝 ${done.filter(r=>r.rank===1).length}回${done.length?' ／ 年間最多勝 '+Math.max(...done.map(r=>r.w))+' ／ 年間最多本塁打 '+Math.max(...done.map(r=>r.hr)):''}</p><div>${[['rank','順位・勝敗'],['bat','野手成績'],['pit','投手成績']].map(([k,n])=>`<button ${clubMode256===k?'disabled':''} onclick="clubMode256='${k}';clubRecords256()">${n}</button>`).join('')}</div><div class="scroll"><table><tr><th>年度</th>${cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr>${rows.map(r=>`<tr class="${r.complete&&r.rank===1?'own':''}"><td>${r.year}${r.complete?'':'途中'}</td>${cols.map(c=>`<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}<tr><th>通算</th>${cols.map(c=>`<th>${c[1](total)}</th>`).join('')}</tr></table></div><small>通算は保存済み年度と今季途中を含みます。選手の移籍により球団別集計に差が出る場合があります。</small>`;e.querySelector('.scroll').scrollLeft=left;}
clubRecords246=clubRecords256;
const render256=render;render=function(){render256();let e=$('standings');if(e)for(let tr of e.querySelectorAll('tr')){let td=tr.querySelector('td');if(!td)continue;let i=s.teams.findIndex(t=>td.textContent.trim().replace(/^\d+\s+/,'')===t.name);if(i<0)continue;let b=document.createElement('button');b.textContent=td.textContent;b.onclick=()=>{club246=i;clubRecords256();$('clubRecords246').scrollIntoView({block:'start'});};td.replaceChildren(b);}};


// 2.5.7: shared base coordinates; visual movement inferred only for unambiguous hits.
let speed257=900;
const auto257=autoWatch;autoWatch=function(ms){speed257=ms;return auto257(ms);};
field247=function(f,x,animate){
 const pts=[[170,218],[247,141],[170,64],[93,141]], bases=f?.bases||[],event=x?.event||'',hr=/本塁打/.test(event),n=hr?4:/三塁打/.test(event)?3:/二塁打/.test(event)?2:/安打/.test(event)?1:0;
 const dur=Math.min(.55,Math.max(.07,speed257/1000*.65)),end=hr?[170,9]:n===3?[44,74]:n===2?[283,73]:[122,102],path=`M170 218 Q${hr?205:170} ${hr?-30:105} ${end.join(' ')}`;
 const motion=animate&&n&&x&&x.inn===f?.inn&&x.side===f?.side;
 const route=pts.slice(0,Math.min(n,3)+1).concat(n===4?[pts[0]]:[]).map(p=>p.join(' ')).join(' L');
 return `<div style="max-width:440px;margin:8px auto;text-align:center"><svg viewBox="0 0 340 250" role="img" aria-label="走者 ${bases.map((b,i)=>b?i+1+'塁':'').filter(Boolean).join('、')||'なし'}" style="width:100%;display:block;background:#244735;border-radius:12px"><path d="M170 218 L18 66 Q170 -50 322 66 Z" fill="#57985c"/><path d="M18 66 Q170 -50 322 66" stroke="#eee0bb" stroke-width="5" fill="none"/><path d="M170 218 L247 141 L170 64 L93 141 Z" fill="#c7a47a"/><path d="M170 198 L227 141 L170 84 L113 141 Z" fill="#57985c"/><path d="M18 66 L170 218 L322 66" stroke="white" fill="none"/><circle cx="170" cy="141" r="13" fill="#c7a47a"/><rect x="164" y="139" width="12" height="4" fill="white"/>${pts.slice(1).map(([a,b],i)=>`<rect x="${a-5}" y="${b-5}" width="10" height="10" transform="rotate(45 ${a} ${b})" fill="white"/><text x="${a}" y="${b+22}" text-anchor="middle" fill="white" font-size="11">${i+1}塁</text>${bases[i]&&f?.runnerNames4152?.[i]?`<text x="${a}" y="${b+37}" text-anchor="middle" fill="#fff4c7" stroke="#244735" stroke-width="2" paint-order="stroke" font-size="12" font-weight="bold" stroke-linejoin="round">${escape252(f.runnerNames4152[i])}</text>`:''}${bases[i]?`<circle cx="${a}" cy="${b}" r="7" fill="#ffd65a" stroke="#654b16" stroke-width="2"/>`:''}`).join('')}<path d="M163 211 H177 V218 L170 225 L163 218 Z" fill="white"/>${motion?`<path d="${path}" stroke="#ffe9a0" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/><circle r="4" fill="white"><animateMotion dur="${dur}s" path="${path}" fill="freeze"/></circle><circle r="6" fill="#ffd65a" opacity="0"><animate attributeName="opacity" values="1;1;0" dur="${dur}s" fill="freeze"/><animateMotion dur="${dur}s" path="M${route}" fill="freeze"/></circle>`:''}${hr?'<text x="170" y="45" text-anchor="middle" fill="#ffe27a" stroke="#263b2d" paint-order="stroke" stroke-width="3" font-size="22" font-weight="bold">HOME RUN!</text>':''}</svg><div style="padding:6px;font-weight:bold">${event}${x?.sc?'　+'+x.sc+'点':''}</div></div>`;
};


// v2.5.8: preserve configured slots, select replacements from match roster.
function wanted258(t,opp){let c=config238(t);return opp&&hand238(opp)==='左'&&c.left.length===9?c.left:t.order||[];}
function plan258(t,opp){let ids=wanted258(t,opp),c=config238(t),used=new Set(),slots=ids.map(id=>{let p=t.players.find(x=>x.id===id),k=p&&clubs21(t,p);if(k&&!used.has(k)){used.add(k);return k;}return null;});let all=[...positions22,'DH'];return Array.from({length:9},(_,i)=>{if(slots[i])return slots[i];let k=all.find(k=>!used.has(k));used.add(k);return k;});}
function fit258(p,k){return k==='DH'||p.pos===k||(p.extra?.apt?.[k]||0)>0;}
function choose258(t,base,opp,roster){let c=config238(t),ids=wanted258(t,opp),slots=plan258(t,opp),pool=roster.filter(p=>p.pos!=='投'&&!p.farm&&!p.injury),used=new Set(),line=Array(9).fill(null);let manual=c.mode==='manual'||ids===c.left;for(let i=0;i<9;i++){let p=pool.find(p=>p.id===ids[i]);if(p&&(manual||c.fixed.includes(p.id))&&!used.has(p)){line[i]=p;used.add(p);}}let score=p=>p.a[0]+p.a[1]+p.a[5]+p.a[6]+p.a[7];for(let i=0;i<9;i++)if(!line[i]){let a=pool.filter(p=>!used.has(p)).sort((a,b)=>Number(fit258(b,slots[i]))-Number(fit258(a,slots[i]))||score(b)-score(a));line[i]=a[0];if(!line[i])throw Error('健康なベンチ野手が9人未満です');used.add(line[i]);}return line;}
function slots258(t,line,opp){return plan258(t,opp);}
const farm258=farmDay;farmDay=function(){let t=s.teams[s.club],before=new Map(t.players.map(p=>[p.id,!!p.farm]));farm258();return;for(let p of t.players.filter(p=>p.farm&&!before.get(p.id)&&p.injury)){let q=t.players.filter(q=>q.farm&&!q.manualDown292&&!q.injury&&!q.foreign236&&q!==p&&(p.pos==='投'?q.pos==='投':q.pos!=='投')).sort((a,b)=>Number(b.recommend234===s.year)-Number(a.recommend234===s.year)||Number(fit258(b,p.pos))-Number(fit258(a,p.pos))||b.a.reduce((x,y)=>x+y,0)-a.a.reduce((x,y)=>x+y,0))[0];if(q){q.farm=false;event234(q,t,'コーチ：故障離脱に伴う緊急昇格','coach');}}};


// v2.6: return injured fixed starters and retain manual assignments.
function fixed260(t,p){let c=config238(t);return (c.fixed||[]).includes(p.id)||(c.mode==='manual'&&(t.order||[]).includes(p.id))||(c.left||[]).includes(p.id);}
function score260(p){return indices221(p).reduce((n,i)=>n+p.a[i],0)/indices221(p).length;}
function promote260(t,p){let q=t.players.filter(q=>q!==p&&q.farm&&!q.injury&&!q.foreign236&&(q.pos==='投')===(p.pos==='投')).sort((a,b)=>Number(fit258(b,p.pos))-Number(fit258(a,p.pos))||Number(b.recommend234===s.year)-Number(a.recommend234===s.year)||score260(b)-score260(a))[0];if(q){q.farm=false;return q.id;}return null;}
const farm260=farmDay;farmDay=function(){let t=s.teams[s.club],before=new Map(t.players.map(p=>[p.id,{farm:!!p.farm,injury:p.injury||0}])),order=t.order?.slice();farm260();if(order)t.order=order;return;t.return260??={};for(let p of t.players){let b=before.get(p.id);if(!b)continue;if(!b.farm&&p.farm&&p.injury&&fixed260(t,p)){let q=t.players.find(q=>before.get(q.id)?.farm&&!q.farm&&(q.pos==='投')===(p.pos==='投'));t.return260[p.id]=q?.id??null;}if(Object.hasOwn(t.return260,p.id)&&!p.injury&&!p.manualDown292){let q=t.players.find(q=>q.id===t.return260[p.id]&&!q.farm&&!fixed260(t,q));if(!q&&t.players.filter(q=>!q.farm).length>=31)q=t.players.filter(q=>!q.farm&&q!==p&&!fixed260(t,q)&&(q.pos==='投')===(p.pos==='投')).sort((a,b)=>score260(a)-score260(b))[0];if(p.foreign236&&foreignCount243(t)>=4&&!q?.foreign236)continue;if(p.farm&&!q&&t.players.filter(x=>!x.farm).length>=31)continue;if(p.farm&&q)q.farm=true;p.farm=false;delete t.return260[p.id];event234(p,t,'固定選手が復帰','coach');}}};
const swap260=farmSwap;farmSwap=function(id){let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||live)return;let was=!!p.farm;swap260(id);if(!was&&p.farm){if(t.return260)delete t.return260[id];promote260(t,p);save();render();}};
const match260=matchRoster255;matchRoster255=function(t,prepare=false){if(prepare){let a=t.players.filter(p=>!p.farm&&!p.injury&&p.pos!=='投');while(a.length<9){let q=t.players.filter(p=>p.farm&&!p.injury&&!p.foreign236&&p.pos!=='投').sort((a,b)=>score260(b)-score260(a))[0];if(!q)break;q.farm=false;a.push(q);}}return match260(t,prepare);};


// v2.6.2: stable rotation and roster-specific statistics.
function usageStats262(p){let q=p.farm?p.farmStat:p;if(!q)return '記録なし';let n=k=>q[k]||0,show=k=>q[k]==null?'—':q[k],ratio=(a,b)=>b?(a/b).toFixed(3):'—';if(p.pos==='投')return stat154(p,!!p.farm)+` / 勝 ${show('w')} / 敗 ${show('l')} / S ${show('sv')} / WHIP ${q.ph==null||q.pbb==null||!n('outs')?'—':((n('ph')+n('pbb'))*3/n('outs')).toFixed(2)}`;let ob=q.bb==null||q.hbp==null||q.sf==null?null:ratio(n('h')+n('bb')+n('hbp'),n('ab')+n('bb')+n('hbp')+n('sf')),sl=q.tb==null?null:ratio(n('tb'),n('ab'));return stat154(p,!!p.farm)+` / 盗塁 ${show('sb')} / 出塁率 ${ob??'—'} / OPS ${ob!=null&&sl!=null&&ob!=='—'&&sl!=='—'?(+ob + +sl).toFixed(3):'—'}`;}
starters249=function(t){let pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),score=p=>aptitude21(p).starter*1.5+p.a[3]+p.a[2]*.5;let chosen=(t.rotation||[]).map(id=>pool.find(p=>p.id===id)).filter(Boolean);return [...new Set([...chosen,...pool.sort((a,b)=>score(b)-score(a)||a.id-b.id)])].slice(0,6);};
const match262=matchRoster255;matchRoster255=function(t,prepare=false){if(prepare&&t!==s.teams[s.club])match262(t,true);let a=t.players.filter(p=>!p.farm&&!p.injury),rot=starters249(t),today=rot[s.day%Math.max(1,rot.length)],rest=new Set(rot.filter(p=>p!==today).map(p=>p.id)),out=new Set(t.bench255||[]),bat=a.filter(p=>p.pos!=='投'&&!out.has(p.id)),rel=a.filter(p=>p.pos==='投'&&!rest.has(p.id)&&p!==today&&!out.has(p.id)).sort((a,b)=>benchScore284(t,b)-benchScore284(t,a));let wanted=new Set([...(t.order||[]),...(config238(t).left||[])]);bat.sort((a,b)=>Number(wanted.has(b.id))-Number(wanted.has(a.id))||score260(b)-score260(a));let first=bat.slice(0,Math.min(bat.length,9));let result=[...(today?[today]:[]),...first,...rel.slice(0,8),...bat.slice(first.length),...rel.slice(8)];return result.slice(0,26);};
const choose262=choose258;choose258=function(t,base,opp,roster){if(roster.filter(p=>p.pos!=='投'&&!p.farm&&!p.injury).length<9&&!base.length)return roster.filter(p=>p.pos!=='投'&&!p.farm&&!p.injury);return choose262(t,base,opp,roster);};


// v263: local draft row updates, position filtering, explicit re-nomination controls.
let draftPos263='全員';
function filterDraft263(v){draftPos263=v;let root=$('offBody32');if(!root)return;for(let row of root.querySelectorAll('tr[data-draft-pos]'))row.hidden=v!=='全員'&&row.dataset.draftPos!==v&&!(v==='外'&&['左','中','右','外'].includes(row.dataset.draftPos));}
investigateDraft=function(id){let d=s.draft,q=d?.pool.find(p=>p.id===id);if(!q||q.mark||q.investigated===s.year||!(d.investigations>0))return;q.est=q.a.map(v=>clamp(v+Math.round(normal()*4),1,100));q.investigated=s.year;d.investigations--;save();for(let b of document.querySelectorAll(`button[onclick="investigateDraft(${id})"]`)){let row=b.closest('tr');if(row){let tmp=document.createElement('tr');tmp.innerHTML=compact1531(q);[...tmp.cells].forEach((c,i)=>{if(row.cells[i+1])row.cells[i+1].innerHTML=c.innerHTML;});}b.disabled=true;b.textContent='調査済';}let count=$('draftCount263');if(count)count.textContent=d.investigations;if(!d.investigations)for(let b of document.querySelectorAll('button[onclick^="investigateDraft("]'))b.disabled=true;};
const draftView263=draftView32;draftView32=function(el){draftView263(el);let d=s.draft,z=d.lottery233;if(z?.wait245)return;let scroll=el.querySelector('.draftscroll153');if(!scroll)return;let controls=document.createElement('div');controls.innerHTML='<label>ポジション <select onchange="filterDraft263(this.value)">'+['全員','投','捕','一','二','三','遊','外'].map(k=>`<option ${k===draftPos263?'selected':''}>${k}</option>`).join('')+'</select></label>　調査残 <b id="draftCount263">'+d.investigations+'</b>';scroll.before(controls);for(let b of scroll.querySelectorAll('button[onclick^="investigateDraft("]')){let id=Number(b.getAttribute('onclick').match(/\d+/)?.[0]),q=d.pool.find(p=>p.id===id),row=b.closest('tr');if(!q||!row)continue;row.dataset.draftPos=q.pos;if(q.investigated===s.year)b.textContent='調査済';if(z?.repick254){let pick=row.querySelector('button[onclick^="pick32("]');if(pick)pick.disabled=false;}}if(z?.repick254){let bar=el.querySelector('.draftbar153');if(bar)bar.innerHTML='<b>再指名：未指名選手を選択</b> <button onclick="pick32(-1)">指名終了</button>';}filterDraft263(draftPos263);};


// v264: persistent career ledger, position name labels.
function career264(reason='所属変更'){
 if(!s?.teams)return;let book=s.career264??={}, present=new Set(), draftIndex=draftIndex2955();
 for(let t of s.teams)for(let p of t.players){present.add(p.id);let d=draftIndex.get(p.id),c=book[p.id];if(!c){c=book[p.id]={name:p.name,pos:p.pos,source:p.source||null,school:p.school264||null,entry:d?d.year+1:p.proEntry||null,age:d&&s.year===d.year?p.age:null,round:d?.round||null,events:[],team:t.name};if(d)c.events.push({year:d.year+1,team:t.name,reason:'ドラフト入団'});else c.events.push({year:s.year,team:t.name,reason:'記録開始'});}else if(c.team!==t.name){c.events.push({year:s.year,team:t.name,from:c.team,reason});c.team=t.name;}c.pos=p.pos;c.name=p.name;if(d&&!c.round){c.round=d.round;c.entry=d.year+1;if(s.year===d.year)c.age=p.age;}if(p.source)c.source=p.source;if(p.school264)c.school=p.school264;}
 for(let p of s.retired||[]){let c=book[p.id];if(c&&!c.retired){c.retired=true;c.events.push({year:p.year,team:c.team,reason:'引退'});}}
 for(let [id,c] of Object.entries(book))if(!present.has(+id)&&!c.retired&&c.team!==null){c.events.push({year:s.year,from:c.team,team:null,reason:reason==='所属変更'?'退団・所属未確認':reason});c.team=null;}
}
const market264=marketLog;marketLog=function(x){market264(x);career264(x.includes('現役ドラフト')?'現役ドラフト':x.includes('FA')?'FA':x.includes('トレード')?'トレード':x.includes('自由契約')?'自由契約':x.includes('海外補強')?'海外補強':'所属変更');};
const save264=save;save=function(){career264();save264();};
const setup264=setup32;setup32=function(){setup264();for(let p of s.draft.pool){if(!p.school264&&p.source){let n=['青葉','白峰','東雲','星川','北陵','南雲','桜丘','瑞穂'][Math.abs(p.id)%8];p.school264=n+({'高校':'高校','大学':'大学','社会人':'工業','独立リーグ':'フェニックス'}[p.source]||'');}}};
function careerHTML264(id){let c=s.career264?.[id];if(!c)return '';let e=escape252;return `<details open class="career264"><summary>入団情報・球歴</summary><p>入団年度：${c.entry??'不明'}　入団年齢：${c.age??'不明'}<br>出身：${e(c.source||'不明')}　最終所属：${e(c.school||'不明')}<br>ドラフト：${c.round?c.round+'位':'不明'}</p>${c.events.map(v=>`<div>${v.year}年　${e(v.reason)}　${e(v.from?v.from+' → ':'')}${e(v.team||'所属なし')}</div>`).join('')}</details>`;}
const detail264=detail;detail=function(id){career264();detail264(id);let el=$('playerDetail');if(el){el.querySelector('.career264')?.remove();el.insertAdjacentHTML('beforeend',careerHTML264(id));color264(el);}};profileFrom242=detail;
const record264=recordDetail;recordDetail=function(id){record264(id);let el=$('recordDetail');if(el){el.querySelector('.career264')?.remove();el.insertAdjacentHTML('beforeend',careerHTML264(id));color264(el);}};
function color264(root=document){let map=new Map(),add=p=>{if(p?.name&&p.pos)map.set(p.name,p.pos);};for(let t of s.teams)for(let p of t.players)add(p);for(let p of s.draft?.pool||[])add(p);for(let p of Object.values(s.career264||{}))add(p);for(let el of root.querySelectorAll('td,button,h3')){if(el.children.length||el.classList.contains('name264'))continue;let txt=el.textContent.trim(),pos=map.get(txt);if(!pos)continue;el.classList.add('name264',pos==='投'?'pitch264':pos==='捕'?'catch264':['一','二','三','遊'].includes(pos)?'in264':'out264');}}
const render264=render;render=function(){render264();color264();};

// v265: year-by-year league tables and team game-delta totals.
const keys265=['pa','ab','h','hr','bb','hbp','sf','tb','rbi','sb','cs','outs','er','pk','pbb','ph','phbp'];
function totals265(t){return Object.fromEntries(keys265.map(k=>[k,t.players.reduce((n,p)=>n+(p[k]||0),0)]));}
function ledger265(t){if(t.stats265?.year!==s.year)t.stats265={year:s.year,approx:s.day>0,values:totals265(t)};return t.stats265;}
const steps265=gameSteps;gameSteps=function*(h,a){let ts=[s.teams[h],s.teams[a]],before=ts.map(t=>{ledger265(t);return totals265(t)});let prior=ts.map(t=>new Map(t.players.map(p=>[p.id,Object.fromEntries(statKeys.map(k=>[k,p[k]||0]))])));let result=yield* steps265(h,a);result.box266=ts.map((t,i)=>t.players.map(p=>({id:p.id,name:p.name,pos:p.pos,era267:p.outs?27*p.er/p.outs:null,seasonW:p.w,seasonL:p.l,seasonS:p.sv,seasonHR274:p.hr,seasonAVG274:p.ab?p.h/p.ab:null,...Object.fromEntries(statKeys.map(k=>[k,(p[k]||0)-(prior[i].get(p.id)?.[k]||0)]))})).filter(p=>p.g||p.pa||p.outs));if(h===s.club||a===s.club){let list=s.results266??=[];list.push({year:s.year,day:s.day+1,...result});if(list.length>30)list.shift();}ts.forEach((t,i)=>{let after=totals265(t),v=ledger265(t).values;for(let k of keys265)v[k]=(v[k]||0)+after[k]-before[i][k];});return result;};
const snapshot265=snapshotMarket;snapshotMarket=function(){snapshot265();s.marketSnapshot.forEach((t,i)=>{if(!t.stats265)t.stats265=JSON.parse(JSON.stringify(ledger265(s.teams[i])));});};
let year265=null,kind265='rank';
function league265(){let el=$('league265');if(!el)return;el.innerHTML=leagueTable4219(s,year265,kind265,gb275);}
function leagueTable4219(world,year,kind,gapMode){let years=recordSeasons4219(world).slice().reverse(),y=years.find(z=>String(z.year)===String(year))||years[0];let source=y.teams;let esc=escape252,ratio=(n,d)=>d?(n/d).toFixed(3):'—',decimal=(n,d)=>d?(n/d).toFixed(2):'—';let approximate=false;
let html=`<h2>年度別リーグ成績</h2><label>年度 <select onchange="year265=this.value;league265()">${years.map(z=>`<option value="${z.year}" ${z===y?'selected':''}>${z.year}年${z.year===world.year&&world.day<seasonLength493(world.teams)?'（途中）':''}</option>`).join('')}</select></label><label> 表示 <select onchange="kind265=this.value;league265()">${[['rank','順位'],['bat','野手成績'],['pit','投手成績']].map(([k,n])=>`<option value="${k}" ${kind===k?'selected':''}>${n}</option>`).join('')}</select></label>`;
for(const l of leagueIndices(source)){let rows=rankTeams4119(source,l);if(!rows.length)continue;let lead=rows[0].t;let heads=kind==='rank'?['順位','球団','勝','敗','分','勝率','ゲーム差']:kind==='bat'?['順位','球団','打率','出塁率','OPS','安打','本塁打','打点','盗塁','得点']:['順位','球団','防御率','投球回','奪三振','与四球','被安打','WHIP','失点'];html+=`<h3>${leagueLabel(l)}リーグ</h3><div class="scroll"><table><tr>${heads.map(x=>`<th>${x}</th>`).join('')}</tr>`;rows.forEach(({t,i},j)=>{let q=t.stats265?.year===y.year?t.stats265:null,v=q?.values||totals265(t);if(!q||q.approx)approximate=true;let ob=ratio(v.h+v.bb+v.hbp,v.ab+v.bb+v.hbp+v.sf),sl=ratio(v.tb,v.ab);let cells=kind==='rank'?[t.w,t.l,t.d,rate(t.w,t.w+t.l),j?(( (gapMode==='prev'?rows[j-1].t:lead).w-t.w+t.l-(gapMode==='prev'?rows[j-1].t:lead).l)/2).toFixed(1):'—']:kind==='bat'?[ratio(v.h,v.ab),ob,ob==='—'||sl==='—'?'—':(+ob+ +sl).toFixed(3),v.h,v.hr,v.rbi,v.sb,t.rf]:[decimal(v.er*27,v.outs),Math.floor(v.outs/3)+'.'+v.outs%3,v.pk,v.pbb,v.ph,decimal((v.ph+v.pbb)*3,v.outs),t.ra];html+=`<tr class="${i===world.club?'own':''}"><td>${j+1}</td><td>${esc(t.name)}</td>${cells.map(x=>`<td>${x}</td>`).join('')}</tr>`;});html+='</table></div>';}
if(approximate&&kind265!=='rank')html+='<small>旧記録・導入途中の年度は所属選手の累計を基にした参考値です。移籍による集計差があり得ます。</small>';return html;}
const render265=render;render=function(){render265();let e=$('standings');if(e&&!$('league265'))e.insertAdjacentHTML('afterend','<div id="league265"></div>');league265();};
// Starting pitchers are evaluated by innings, not the reliever appearance threshold.
const candidates265=candidates253;candidates253=function(y,l,k){if(k!=='投')return candidates265(y,l,k);return leagueMembers490(y.teams,l).flatMap(t=>t.players.filter(p=>p.pos==='投'&&(p.outs>=429||p.g>=30&&p.outs>=90)).map(p=>({...p,team:t.name})));};
const score265=score253;score253=function(p,k){if(k!=='投')return score265(p,k);let ip=(p.outs||0)/3,era=metricValue(p,'era')??4.5,wp=metricValue(p,'wp')??.5;return ip*(4.5-era)+ip*.25+(p.w||0)*4+(p.pk||0)*.2+wp*15;};


// v266: recent own-club box scores, PA logs and relief metrics.
metrics.p.push(['hd','ホールド'],['hp','ホールドポイント'],['sv','セーブ']);titles225.splice(titles225.findIndex(x=>x[0]==='p'),0,['b','obp','最高出塁率']);titles225.push(['p','hp','最優秀中継ぎ投手'],['p','sv','最多セーブ']);
let resultIndex266=-1;
function result266(){let el=$('result266');if(!el)return;let games=s.results266||[],g=games[resultIndex266]||games.at(-1)||s.last.find(x=>x.h===s.club||x.a===s.club);if(!g){el.innerHTML='<p>試合結果はまだありません。</p>';return;}let e=escape252;let html=`<h3>試合結果詳細</h3><small>自球団の直近30試合を保存（導入後）</small><select onchange="resultIndex266=+this.value;result266()">${games.map((x,i)=>`<option value="${i}" ${x===g?'selected':''}>${x.year}年 第${x.day}試合日 ${e(s.teams[x.a].name)} ${x.ar}−${x.hr} ${e(s.teams[x.h].name)}</option>`).reverse().join('')}</select><p>${e(s.teams[g.a].name)} ${g.ar} − ${g.hr} ${e(s.teams[g.h].name)}</p>`;for(let side of [0,1]){let rows=g.logs.filter(x=>x.side===side&&!['投手交代','代打','盗塁成功','盗塁失敗'].includes(x.event)),m=new Map();for(let x of rows){let id=x.bid??x.b;if(!m.has(id))m.set(id,{name:x.b,pa:[]});m.get(id).pa.push(x);}let n=Math.max(0,...[...m.values()].map(x=>x.pa.length));html+=`<h4>${e(s.teams[side?g.h:g.a].name)} 打席結果</h4><div class="scroll"><table><tr><th>選手</th>${Array.from({length:n},(_,i)=>`<th>${i+1}打席</th>`).join('')}</tr>${[...m.values()].map(x=>`<tr><td>${e(x.name)}</td>${Array.from({length:n},(_,i)=>{let p=x.pa[i];return `<td>${p?e(p.event==='本塁打'&&p.hrNo?p.hrNo+'号本塁打':p.event):'—'}</td>`}).join('')}</tr>`).join('')}</table></div>`;let box=g.box266?.[1-side];if(box)for(let pit of [false,true]){let keys=pit?['outs','ph','pk','pbb','er','w','l','sv','hd','hp']:['ab','h','hr','rbi','bb','k','sb'];let labels=pit?['投球回','被安打','奪三振','与四球','自責','勝','敗','S','H','HP']:['打数','安打','本塁打','打点','四球','三振','盗塁'];html+=`<h4>${pit?'投手':'野手'}成績</h4><div class="scroll"><table><tr><th>選手</th>${labels.map(x=>`<th>${x}</th>`).join('')}</tr>${(pit?pitchRows4121(box,g,1-side):box.filter(p=>p.pos!=='投')).map(p=>`<tr><td>${e(p.name)}</td>${keys.map(k=>`<td>${k==='outs'?Math.floor(p[k]/3)+'.'+p[k]%3:p[k]}</td>`).join('')}</tr>`).join('')}</table></div>`;}}el.innerHTML=html;}
const render266=render;render=function(){render266();let el=$('results');if(el){el.insertAdjacentHTML('afterbegin','<div id="result266"></div>');result266();}};


// v267: inning-based box score and staged FA offers.
result266=function(){let el=$('result266');if(!el)return;let games=s.results266||[],g=games[resultIndex266]||games.at(-1);if(!g){el.textContent='試合結果はまだありません。';return;}let e=escape252,logs=g.logs||[],n=g.innings.length,table=(heads,rows)=>'<div class="scroll"><table><tr>'+heads.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';let html='<h3>試合結果詳細</h3><select onchange="resultIndex266=+this.value;result266()">'+games.map((x,i)=>`<option value="${i}" ${x===g?'selected':''}>${x.year}年 第${x.day}試合日</option>`).reverse().join('')+'</select>';let sides=[g.a,g.h],boxes=[g.box266?.[1]||[],g.box266?.[0]||[]];html+=table(['球団',...Array.from({length:n},(_,i)=>i+1),'計'],sides.map((t,i)=>[e(s.teams[t].name),...g.innings.map(x=>x[i]),i?g.hr:g.ar]));let all=boxes.flat();for(let [k,label,season] of [['w','勝利投手','seasonW'],['l','敗戦投手','seasonL'],['sv','セーブ','seasonS']]){let p=all.find(p=>p[k]);html+=`<div class="resultMeta4173">${label}：${p?nameHTML2934(p)+(p[season]!=null?'（'+p[season]+(k==='sv'?'S':k==='w'?'勝':'敗')+'）':''):'—'}</div>`;}for(let i=0;i<2;i++)html+='<div class="resultMeta4173">本塁打（'+e(s.teams[sides[i]].name)+'）：'+(logs.filter(x=>x.event==='本塁打'&&x.side===i).map(x=>(all.find(p=>p.id===x.bid)?nameHTML2934(all.find(p=>p.id===x.bid)):e(x.b))+(x.hrNo?x.hrNo+'号':'')).join('、')||'なし')+'</div>';for(let i=0;i<2;i++){let box=boxes[i],pa=logs.filter(x=>x.side===i&&x.bid!=null);let ids=[...new Set(pa.map(x=>x.bid))];html+='<h4>'+e(s.teams[sides[i]].name)+' 野手成績</h4>'+table(['選手','打率','打数','安打','本塁打','打点','盗塁','四球','死球','三振','今季HR'],ids.map(id=>{let p=box.find(q=>q.id===id),a=pa.filter(x=>x.bid===id);return [(p?nameHTML2934(p):e(a[0].b)),p?.seasonAVG274==null?'—':p.seasonAVG274.toFixed(3),p?.ab??'—',p?.h??'—',p?.hr??'—',p?.rbi??'—',p?.sb??'—',p?.bb??'—',p?.hbp??'—',p?.k??'—',p?.seasonHR274??'—'];}));html+='<h4>投手成績</h4>'+table(['選手','投球回','被安打','被本塁打','奪三振','与四球','与死球','失点','自責点','防御率'],pitchRows4121(box,g,1-i).map(p=>{let a=logs.filter(x=>x.side===1-i&&x.pid===p.id);return [nameHTML2934(p)+(p.w?' 勝':p.l?' 敗':p.sv?' S':p.hd?' H':''),Math.floor(p.outs/3)+'.'+p.outs%3,p.ph,a.filter(x=>x.event==='本塁打').length,p.pk,p.pbb,a.filter(x=>x.event==='死球').length,a.reduce((v,x)=>v+(x.sc||0),0),p.er,p.era267==null?'—':p.era267.toFixed(2)];}));html+='<details><summary>打席別結果（'+e(s.teams[sides[i]].name)+'）</summary>'+table(['選手',...Array.from({length:n},(_,j)=>(j+1)+'回')],ids.map(id=>{let a=pa.filter(x=>x.bid===id);return [box.find(q=>q.id===id)?nameHTML2934(box.find(q=>q.id===id)):e(a[0].b),...Array.from({length:n},(_,j)=>a.filter(x=>x.inn===j+1).map(x=>e(x.event)).join(' / ')||'—')];}))+'</details>';}el.innerHTML=html;};
function faRank267(f){let t=s.teams[f.team],a=t.players.slice().sort((a,b)=>b.salary-a.salary||a.id-b.id),i=a.findIndex(p=>p.id===f.id);return i<3?'A':i<10?'B':'C';}
function faData267(){if(s.fa267?.year===s.year)return s.fa267;let d=s.fa267={year:s.year,entries:{},counts:{}};for(let f of s.faPool||[]){let p=s.teams[f.team].players.find(p=>p.id===f.id);if(!p)continue;let offers=s.teams.map((t,i)=>({i,salary:Math.round(p.salary*(1.05+Math.random()*.5)),years:1+rand(4)})).filter(o=>o.i!==f.team&&o.i!==s.club&&s.teams[o.i].players.length<70).sort(()=>Math.random()-.5).slice(0,2+rand(3));d.entries[f.id]={rank:faRank267(f),offers,attempts:0};}return d;}
function faCan267(i,r){return s.teams[i].players.length<70&&(r==='C'||(faData267().counts[i]?.[r]||0)<(r==='A'?1:2));}
faBid=function(id){if(!marketOpen()||s.faDone===s.year)return;let f=s.faPool.find(x=>x.id===id),d=faData267().entries[id],p=f&&s.teams[f.team].players.find(p=>p.id===id);if(!p||!d||f.team===s.club||d.attempts>=2||!faCan267(s.club,d.rank))return;let v=prompt('提示年俸（万円） '+(d.attempts+1)+'回目',d.own?.salary||Math.ceil(p.salary*1.3));if(v===null)return;let salary=+v;if(!Number.isFinite(salary)||salary<=0||salary>50000)return;let y=prompt('契約年数',d.own?.years||3);if(y===null)return;let years=+y;if(!Number.isInteger(years)||years<1||years>20)return;d.own={i:s.club,salary,years};d.attempts++;save();render();};
faFinish=function(){if(!marketOpen()||s.faDone===s.year)return;snapshotMarket();let data=faData267();for(let f of s.faPool||[]){let p=s.teams[f.team].players.find(p=>p.id===f.id),d=data.entries[f.id];if(!p||!d)continue;let offers=[...d.offers,...(d.own?[d.own]:[])].filter(o=>faCan267(o.i,d.rank));let score=o=>o.salary*(1+.06*(o.years-1));let o=offers.sort((a,b)=>score(b)-score(a))[0];if(!o||score(o)<p.salary*1.15)continue;let old=s.teams[f.team],dest=s.teams[o.i],fee=Math.round(p.salary*(d.rank==='A'?.8:d.rank==='B'?.6:0));old.players=old.players.filter(q=>q!==p);dest.players.push(p);p.farm=true;p.salary=o.salary;p.contract=o.years;p.renewed=s.year;p.faMoves267=(p.faMoves267||0)+1;let c=data.counts[o.i]??={};c[d.rank]=(c[d.rank]||0)+1;for(let key of ['order','rotation'])if(old[key])old[key]=old[key].filter(id=>id!==p.id);marketLog('FA：'+p.name+' → '+dest.name+'（'+d.rank+'ランク・金銭補償予定 '+fee+'万円）');}s.faDone=s.year;save();render();};
const render267=render;render=function(){render267();if(!marketOpen()||s.faYear!==s.year||s.faDone===s.year)return;let d=faData267(),root=$('offBody32');if(!root)return;let e=escape252;root.querySelector('#fa267')?.remove();let div=document.createElement('div');div.id='fa267';div.innerHTML='<h3>FA交渉条件</h3><small>最大2回。市場終了時に移籍先決定。補償：Aは指名権または金銭、Bは金銭。</small>'+ (s.faPool||[]).map(f=>{let p=s.teams[f.team].players.find(p=>p.id===f.id),q=d.entries[f.id];if(!p||!q)return '';return `<details><summary>${e(p.name)} ${q.rank}ランク ${q.attempts}/2回</summary><p>${p.age}歳 ${e(p.pos)} 年俸${p.salary}万円</p><p>${stat154(p)}</p><p>${indices221(p).map(i=>rankBadge(p.a[i])).join(' ')}</p>${q.offers.map(o=>`<div>${e(s.teams[o.i].name)} ${o.salary}万円 ${o.years}年</div>`).join('')}${q.own?`<p>自球団：${q.own.salary}万円 ${q.own.years}年</p>`:''}<button onclick="faBid(${p.id})" ${q.attempts>=2||f.team===s.club?'disabled':''}>条件提示</button></details>`;}).join('');root.prepend(div);};

// v268: multi-player trades and FA compensation.
function tradeOpen268(){return !live&&(s.day<=100||s.day===seasonLength493(s.teams)&&(!s.draft||s.offStage===4&&s.faDone===s.year));}
function tradeValue268(p){let a=indices221(p);return a.reduce((v,i)=>v+p.a[i],0)/a.length+(30-p.age)*.6-p.salary/2500;}
function tradeLists268(){let i=+$('tradeClub268').value,e=escape252;for(let [key,t] of [['give',s.teams[s.club]],['take',s.teams[i]]]){$(key+'268').innerHTML=t.players.filter(p=>!p.injury).map(p=>`<label style="display:block"><input type="checkbox" value="${p.id}"> ${e(p.name)} ${p.pos} ${p.age}歳 ${p.salary}万円</label>`).join('');}}
function transferCash268(from,to,fee){spend4217(from.econ,fee);to.econ.cash+=fee;to.econ.income+=fee;}
function tradeSubmit268(){if(!tradeOpen268())return;ensureEconomy();let i=+$('tradeClub268').value,t=s.teams[s.club],u=s.teams[i];if(!u||u===t)return;let selected=(key,z)=>[...$(key+'268').querySelectorAll('input:checked')].map(x=>z.players.find(p=>p.id===+x.value));let a=selected('give',t),b=selected('take',u),fee=+$('cash268').value;if(a.length>3||b.length>3||!a.length&&!b.length||(!a.length||!b.length)&&!fee||!Number.isSafeInteger(fee)||Math.abs(fee)>50000||[...a,...b].some(p=>!p||p.injury))return alert('選手は各3人まで。金銭条件を確認してください。');if(fee>0&&!canSpend4217(t,fee)||fee<0&&!canSpend4217(u,-fee))return alert('資金不足');let x=t.players.filter(p=>!a.includes(p)).concat(b),y=u.players.filter(p=>!b.includes(p)).concat(a);let valid=z=>z.length<=70&&['投','捕','一','二','三','遊','外'].every(k=>z.filter(p=>p.pos===k).length>=(k==='投'?5:1));if(!valid(x)||!valid(y))return alert('保有人数・守備位置の条件を満たしません');let score=z=>z.reduce((v,p)=>v+tradeValue268(p),0);if(score(a)+fee/200+3<score(b))return alert('相手球団が条件を拒否しました');if(!confirm('この条件でトレードしますか？'))return;t.players=x;u.players=y;for(let p of [...a,...b])p.farm=true;for(let [z,out] of [[t,a],[u,b]])for(let k of ['order','rotation'])if(z[k])z[k]=z[k].filter(id=>!out.some(p=>p.id===id));if(fee>0)transferCash268(t,u,fee);if(fee<0)transferCash268(u,t,-fee);marketLog('トレード：'+a.map(p=>p.name).join('・')+' ⇄ '+b.map(p=>p.name).join('・')+' 金銭 '+fee+'万円（'+u.name+'）');save();render();}
const market268=renderMarket;renderMarket=function(){market268();let old=$('tradeTeam')?.closest('details');if(!old)return;old.innerHTML='<summary>複数人・金銭トレード</summary><select id="tradeClub268" onchange="tradeLists268()">'+s.teams.map((t,i)=>i===s.club?'':`<option value="${i}">${escape252(t.name)}</option>`).join('')+'</select><p>放出選手（最大3人）</p><div id="give268" style="max-height:180px;overflow:auto"></div><p>獲得選手（最大3人）</p><div id="take268" style="max-height:180px;overflow:auto"></div><label>金銭（万円、正＝自球団支払、負＝受取）<input id="cash268" type="number" value="0" step="1"></label><button onclick="tradeSubmit268()" '+(tradeOpen268()?'':'disabled')+'>交換を提案</button>';tradeLists268();};
faFinish=function(){if(!marketOpen()||s.faDone===s.year)return;snapshotMarket();ensureEconomy();let data=faData267();for(let f of s.faPool||[]){let p=s.teams[f.team].players.find(p=>p.id===f.id),d=data.entries[f.id];if(!p||!d)continue;let fee=Math.round(p.salary*(d.rank==='A'?(p.faMoves267?.4:.8):d.rank==='B'?(p.faMoves267?.3:.6):0));let score=o=>o.salary*(1+.06*(o.years-1));let o=[...d.offers,...(d.own?[d.own]:[])].filter(o=>faCan267(o.i,d.rank)&&(d.rank==='A'||s.teams[o.i].econ.cash>=fee)).sort((a,b)=>score(b)-score(a))[0];if(!o||score(o)<p.salary*1.15)continue;let old=s.teams[f.team],dest=s.teams[o.i],pick=d.rank==='A'&&(dest.econ.cash<fee|| (f.team===s.club&&auto156===null?confirm(p.name+'：2位指名権を選択しますか？（キャンセル＝金銭 '+fee+'万円）'):Math.random()<.5));if(pick)(s.picks268??=[]).push({year:s.year+1,from:o.i,to:f.team});else if(fee)transferCash268(dest,old,fee);old.players=old.players.filter(q=>q!==p);dest.players.push(p);p.farm=true;p.salary=o.salary;p.contract=o.years;p.renewed=s.year;p.faMoves267=(p.faMoves267||0)+1;let c=data.counts[o.i]??={};c[d.rank]=(c[d.rank]||0)+1;for(let k of ['order','rotation'])if(old[k])old[k]=old[k].filter(id=>id!==p.id);marketLog('FA：'+p.name+' → '+dest.name+'（'+d.rank+'ランク・'+(pick?'次回2位指名権':fee+'万円')+'）');}s.faDone=s.year;save();render();};
const step268=step32;step32=function(id){let d=s.draft;if(s.offStage!==3||!d||d.round!==1)return step268(id);setup32();let rights=(s.picks268||[]).filter(x=>x.year===s.year);if(!rights.length)return step268(id);let original=d.order32.slice(),order=original.map(i=>rights.find(x=>x.from===i)?.to??i),i=order[d.cursor32],t=s.teams[i],pool=d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i)),p;if(i===s.club&&t.players.length<70&&pool.length){if(id===undefined)return false;if(id!==-1){p=pool.find(q=>q.id===id);if(!p)return false;}}else if(i!==s.club&&t.players.length<draftCap2952(i))p=pool.sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];let entry={round:2,team:i,name:p?.name||'指名なし',pos:p?.pos||'',id:p?.id,result:'終了',slot268:original[d.cursor32]};if(p){d.used.push(p.id);entry.result=Math.random()<.04?'辞退':'指名';if(entry.result==='指名'){p.farm=true;t.players.push(p);}d.news.push(t.name+'：'+p.name+' '+entry.result);}d.log32.push(entry);if(++d.cursor32>=original.length){d.cursor32=0;d.round++;}save();return true;};
const current268=current32;current32=function(){let i=current268();return s.draft?.round===1?(s.picks268||[]).find(x=>x.year===s.year&&x.from===i)?.to??i:i;};
const view268=draftView32;draftView32=function(el){view268(el);let rights=(s.picks268||[]).filter(x=>x.year===s.year);if(rights.length)el.insertAdjacentHTML('afterbegin','<p>2位指名権補償：'+rights.map(x=>escape252(s.teams[x.from].name)+' → '+escape252(s.teams[x.to].name)).join(' / ')+'</p>');};


// v269: trade feasibility preview, using the same evaluation as submission.
function tradePreview269(){let el=$('preview269');if(!el)return;let t=s.teams[s.club],u=s.teams[+$('tradeClub268').value];if(!u)return;let selected=(k,z)=>[...$(k+'268').querySelectorAll('input:checked')].map(x=>z.players.find(p=>p.id===+x.value));let a=selected('give',t),b=selected('take',u),fee=+$('cash268').value;let msg='';if(!tradeOpen268())msg='交渉期間外';else if(a.length>3||b.length>3||!a.length&&!b.length||(!a.length||!b.length)&&!fee||!Number.isSafeInteger(fee)||Math.abs(fee)>50000||[...a,...b].some(p=>!p||p.injury))msg='選手・金銭条件を確認';else if(fee>0&&!canSpend4217(t,fee)||fee<0&&!canSpend4217(u,-fee))msg='資金不足';else {let valid=z=>z.length<=70&&['投','捕','一','二','三','遊','外'].every(k=>z.filter(p=>p.pos===k).length>=(k==='投'?5:1));if(!valid(t.players.filter(p=>!a.includes(p)).concat(b))||!valid(u.players.filter(p=>!b.includes(p)).concat(a)))msg='人数・守備位置の条件不足';}if(msg){el.textContent=msg;return;}let score=z=>z.reduce((v,p)=>v+tradeValue268(p),0),margin=score(a)+fee/200+3-score(b),rate=Math.max(1,Math.min(99,Math.round(100/(1+Math.exp(-margin/12)))));el.innerHTML='<b>条件評価 '+rate+'%</b>（'+(margin>=0?'成立条件を満たす':'条件改善が必要')+'）<div style="height:8px;background:#8884;border-radius:5px"><div style="height:8px;width:'+rate+'%;background:'+(margin>=0?'#32966b':'#d99a43')+';border-radius:5px"></div></div><small>成立確率ではなく現行AIの条件評価です。</small>';}
const lists269=tradeLists268;tradeLists268=function(){lists269();tradePreview269();};
const market269=renderMarket;renderMarket=function(){market269();let cash=$('cash268');if(!cash)return;cash.insertAdjacentHTML('afterend','<div id="preview269" aria-live="polite"></div>');cash.addEventListener('input',tradePreview269);for(let k of ['give268','take268'])$(k).addEventListener('change',tradePreview269);tradePreview269();};


// v271: keep the legacy save key, with IndexedDB as a larger-capacity fallback.
let loaded271=null, db271=null, stamp271=0, pending271=Promise.resolve(), blocked271=false;
function status271(msg){let e=$('saveStatus');if(e)e.textContent=msg;}
function persist271(){if(blocked271){status271('保存停止：旧データの復元または新規開始を選択してください');return;}let raw;try{s.savedAt271=stamp271=Math.max(Date.now(),stamp271+1);raw=JSON.stringify(s);}catch(e){status271('保存失敗：データ変換エラー');return;}let stamp=stamp271;try{localStorage.setItem('baseball-v01',raw);status271('端末内に自動保存済み');return;}catch(e){}if(!db271){status271('自動保存不可：バックアップを使用してください');return;}status271('端末内に保存中…');pending271=pending271.catch(()=>{}).then(()=>write271(raw)).then(()=>{if(stamp===stamp271)status271('端末内に自動保存済み（大容量保存）');},()=>{if(stamp===stamp271)status271('自動保存不可：バックアップを使用してください');});}
async function start271(){let raw=null,other=null,had=false;try{raw=localStorage.getItem(saveKey41126());had=raw!==null;}catch(e){}try{db271=await open271();other=await read271();had=had||other!=null;}catch(e){}let choices=[raw,other].map(v=>{try{return JSON.parse(v);}catch(e){return null;}}).filter(valid).sort((a,b)=>(b.savedAt271||0)-(a.savedAt271||0));loaded271=choices[0]||null;stamp271=loaded271?.savedAt271||0;blocked271=had&&!loaded271;if(blocked271)alert('旧セーブを読み込めませんでした。元データを上書きせず、バックアップ復元または新規開始を選択してください。');if(loaded271?.offStage===5)loaded271.offStage=6;init();tab(0);}

// v272: transactional lineup editor; pointer drag works on touch and mouse.
let edit272=null, drag272=null, tap272=null;
function begin272(){let t=s.teams[s.club],pool=t.players.filter(p=>!p.farm&&!p.injury&&p.pos!=='投'),ids=t.order?.length===9?t.order.slice():[...document.querySelectorAll('.batpick')].map(x=>+x.value);let slots=plan258(t,null);if(!t.order?.length&&ids.length)slots=slots22(t,ids.map(id=>t.players.find(p=>p.id===id)).filter(Boolean));let used=new Set();let rows=Array.from({length:9},(_,i)=>{let p=pool.find(p=>p.id===ids[i]&&!used.has(p.id));if(!p)p=pool.find(p=>!used.has(p.id)&&fit258(p,slots[i]))||pool.find(p=>!used.has(p.id));if(p)used.add(p.id);return {id:p?.id??null,pos:slots[i]||'DH'};});if(new Set(rows.map(r=>r.pos)).size!==9)rows.forEach((r,i)=>r.pos=[...positions22,'DH'][i]);edit272={club:s.club,year:s.year,day:s.day,rows,down:new Set(),dirty:false};}
function swap272(i,j){if(i===j)return;[edit272.rows[i],edit272.rows[j]]=[edit272.rows[j],edit272.rows[i]];edit272.dirty=true;tap272=null;draw272();}
function pos272(i,k){let a=edit272.rows,j=a.findIndex(r=>r.pos===k);if(j>=0)[a[i].pos,a[j].pos]=[a[j].pos,a[i].pos];edit272.dirty=true;draw272();}
function replace272(i,id){let a=edit272.rows,j=a.findIndex(r=>r.id===id);if(j>=0)[a[i].id,a[j].id]=[a[j].id,a[i].id];else a[i].id=id||null;edit272.dirty=true;draw272();}
function down272(i){let r=edit272.rows[i];if(r.id!=null)edit272.down.add(r.id);r.id=null;edit272.dirty=true;draw272();}
function draw272(){let e=$('lineup'),t=s.teams[s.club],d=edit272;if(!e||!d)return;let pool=t.players.filter(p=>!p.farm&&!p.injury&&p.pos!=='投'&&!d.down.has(p.id));e.innerHTML='<p><b>打順：長押しドラッグ／タップで2行交換</b>　'+(d.dirty?'未保存の変更あり':'保存済みの編成を編集')+'</p>'+d.rows.map((r,i)=>{let p=t.players.find(p=>p.id===r.id);return `<div data-row272="${i}" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:8px 4px;border-bottom:1px solid #8799ad;background:${tap272===i?'#d5e7fa':'transparent'}"><button type="button" data-grip272="${i}" style="touch-action:none;user-select:none;min-width:42px;min-height:44px" aria-label="${i+1}番を移動">☰ ${i+1}</button><select aria-label="守備位置" onchange="pos272(${i},this.value)">${[...positions22,'DH'].map(k=>`<option ${k===r.pos?'selected':''}>${k}</option>`).join('')}</select><button onclick="${p?'detail('+p.id+')':'void(0)'}" ${p?'':'disabled'}>${p?escape252(p.name):'空席'}</button><select aria-label="交代選手" onchange="replace272(${i},+this.value)"><option value="0">交代選手</option>${pool.filter(q=>q.id!==r.id).map(q=>`<option value="${q.id}">${escape252(q.name)} ${q.pos}</option>`).join('')}</select><button onclick="move2922(${p?.id??0})" ${p?'':'disabled'}>降格</button><input type="hidden" class="batpick" value="${r.id??''}"></div>`}).join('')+'<p>降格予定：'+[...d.down].map(id=>escape252(t.players.find(p=>p.id===id)?.name||'')).join('、')+'</p><button onclick="edit272=null;tap272=null;render()">変更取消</button><button onclick="setUsage()">編成を保存</button>';for(let h of e.querySelectorAll('[data-grip272]')){h.onpointerdown=ev=>{if(ev.button!==0)return;drag272={i:+h.dataset.grip272,x:ev.clientX,y:ev.clientY,moved:false};h.setPointerCapture(ev.pointerId);};h.onpointermove=ev=>{if(!drag272)return;if(Math.hypot(ev.clientX-drag272.x,ev.clientY-drag272.y)>8)drag272.moved=true;};h.onpointercancel=()=>{drag272=null;};h.onpointerup=ev=>{let a=drag272;drag272=null;if(!a)return;if(a.moved){let target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-row272]');if(target)swap272(a.i,+target.dataset.row272);}else if(tap272!=null){swap272(tap272,a.i);tap272=null;draw272();}else{tap272=a.i;draw272();}};}}
const roster272=roster156;roster156=function(){roster272();if(!edit272||edit272.club!==s.club||edit272.year!==s.year||edit272.day!==s.day)begin272();draw272();};
const tab272=tab;tab=function(i){if(i!==currentTab){edit272=null;tap272=null;}tab272(i);if($('lineup')&&!$('lineup').closest('section').hidden){if(!edit272)begin272();draw272();}};
setUsage=function(){if(live||!edit272)return;let t=s.teams[s.club],d=edit272,ids=d.rows.map(r=>r.id),rot=[...document.querySelectorAll('.pitpick')].map(x=>+x.value);if(ids.some(id=>id==null||!t.players.some(p=>p.id===id&&!p.farm&&!p.injury&&!d.down.has(id)))||new Set(ids).size!==9||new Set(d.rows.map(r=>r.pos)).size!==9)return alert('空席を埋め、重複のない9人を選択してください');if(rot.length!==6||new Set(rot).size!==6)return alert('先発6人を設定してください');for(let id of d.down){let p=t.players.find(p=>p.id===id);if(p)p.farm=true;}t.order=ids;t.rotation=rot;t.positions21??={};d.rows.forEach(r=>t.positions21[r.id]=r.pos);config238(t).mode='manual';edit272=null;tap272=null;save();render();};
const auto272=autoUsage;autoUsage=function(){edit272=null;tap272=null;auto272();};


// v273: position palettes and profile ability meters.
function palette273(p){if(p.pos==='投'){let a=p.roleApt248||(Array.isArray(p.a)?aptitude21(p):{});const colors=[a.starter>0?'#e88c9a':null,a.relief>0||a.closer>0?'#f7cbd2':null].filter(Boolean);return colors.length?colors:['#f7cbd2'];}let c=k=>k==='捕'?'#9ec8f2':['外','左','中','右'].includes(k)?'#b9e2b0':['一','二','三','遊'].includes(k)?'#f5df91':null;return [...new Set([c(p.pos),...Object.entries(p.extra?.apt||{}).filter(([k,v])=>v>0).map(([k])=>c(k))].filter(Boolean))];}
function paint273(el,p){let a=palette273(p);if(!a.length)return;el.classList.add('name273');el.style.background=a.length===1?a[0]:'linear-gradient(90deg,'+a.map((c,i)=>c+' '+100*i/a.length+'%, '+c+' '+100*(i+1)/a.length+'%').join(',')+')';el.style.color='#202020';}
color264=function(root=document){let ps=[...s.teams.flatMap(t=>t.players),...(s.draft?.pool||[])],map=new Map();for(let p of ps){if(!map.has(p.name))map.set(p.name,p);else map.set(p.name,null);}for(let el of root.querySelectorAll('button,td,h3')){if(el.children.length)continue;let id=el.getAttribute('onclick')?.match(/(?:detail|profileFrom242)\((\d+)\)/),p=id?ps.find(p=>p.id===+id[1]):map.get(el.textContent.trim());if(p)paint273(el,p);}};
const detail273=detail;detail=function(id){detail273(id);let p=s.teams.flatMap(t=>t.players).find(p=>p.id===id),el=$('playerDetail');if(!p||!el)return;let h=el.querySelector('h3');if(h)paint273(h,p);if(profile241.tab==='ability'){let grid=el.querySelector('div[style*="grid-template-columns"]');if(grid){let a=s.teams[s.club].players.includes(p)?p.a:p.est;grid.style.gridTemplateColumns='1fr';grid.innerHTML=indices221(p).map(i=>{let v=a[i],c={S:'#b84cb7',A:'#e96b48',B:'#e5a52f',C:'#b9a72d',D:'#71b96b',E:'#56a7bd',F:'#8093aa',G:'#999'}[rank(v)];return `<div class="meter273"><b>${abilityLabels(p)[i]}</b><span>${value221(p,i,v)}</span><span class="track273"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${c}"></i></span></div>`;}).join('');}}if(p.pos==='投'&&['ability','stats'].includes(profile241.tab)){let a=aptitude21(p);let d=document.createElement('p');d.className='roles273';d.innerHTML='<b>投手適性</b> '+[['starter','先発'],['relief','中継ぎ'],['closer','抑え']].map(([k,n])=>n+' '+(s.teams[s.club].players.includes(p)?(a[k]>0?rankBadge(a[k]):'なし'):(a[k]>0?'あり':'なし'))).join(' / ');h?.after(d);}};profileFrom242=detail;
const draw273=draw272;draw272=function(){draw273();color264($('lineup'));};
const players273=renderPlayers;renderPlayers=function(){players273();color264($('players'));};


const newKeys275=['cg275','sho275','po275','as275','ca275','cc275'];statKeys.push(...newKeys275);
let gb275='lead';const colors275=['#2455a4','#d74747','#23885b','#e38a29','#754ca3','#1595ae','#c39a28','#9e345c','#263d59','#68a342','#d56e43','#64748b'];
const extraB275=[['sh','犠打'],['sf','犠飛'],['po275','刺殺'],['as275','補殺'],['fp275','守備率'],['cc275','阻止'],['cr275','阻止率'],['sr275','盗塁率']];const extraP275=[['cg275','完投'],['sho275','完封']];metrics.b.push(...extraB275);metrics.p.splice(metrics.p.findIndex(x=>x[0]==='outs'),1,['ip275','投球回']);metrics.p.push(...extraP275);
const metric275=metricValue;metricValue=function(p,k){if(newKeys275.includes(k))return p.statYear275==null?null:p[k]??null;if(k==='ip275')return p.outs||0;if(k==='sr275')return p.sb+p.cs?(p.sb||0)/((p.sb||0)+(p.cs||0)):null;if(k==='cr275')return p.ca275?p.cc275/p.ca275:null;if(k==='fp275'){let n=(p.po275||0)+(p.as275||0)+(p.e||0);return p.statYear275!=null&&!p.partial275&&n?((p.po275||0)+(p.as275||0))/n:null;}return metric275(p,k);};
const fmt275=fmtMetric;fmtMetric=function(v,k){if(v==null)return '—';if(k==='ip275')return Math.floor(v/3)+'.'+v%3;if(['fp275','cr275','sr275'].includes(k))return v.toFixed(3);return fmt275(v,k);};
function dim275(p,days){return days>0&&(p.pos==='投'?(p.outs||0)<days*3:(p.pa||0)<Math.round(days*3.1));}
function cells275(p,ms,days){return ms.map(([k])=>`<td class="${dim275(p,days)?'dim275':''}">${fmtMetric(metricValue(p,k),k)}</td>`).join('');}
const players275=renderPlayers;renderPlayers=function(){players275();let t=s.teams[+$('viewClub').value],pit=$('kind').value==='p',table=$('players').querySelector('table');if(!table)return;let ms=pit?metrics.p:metrics.b;for(let r of table.rows){let n=4+(pit?5:6);while(r.cells.length>n)r.deleteCell(n);let p=t.players.find(p=>p.id===+r.querySelector('button')?.getAttribute('onclick')?.match(/\d+/)?.[0]);if(!p){r.insertAdjacentHTML('beforeend',ms.map(([k,v])=>`<th ${playerView231==='ability'?'hidden':''}>${v}</th>`).join(''));continue;}r.insertAdjacentHTML('beforeend',cells275(p,ms,t.w+t.l+t.d));if(playerView231==='ability')for(let c of [...r.cells].slice(n))c.hidden=true;}};
const stats275=stats241;stats241=function(p,farm){if(farm)return stats275(p,farm);let ms=metrics[p.pos==='投'?'p':'b'],rows=seasons().flatMap(y=>y.teams.flatMap(t=>t.players.filter(q=>q.id===p.id).map(q=>({q,t,y}))));let total=recordRows('career','all',p.pos==='投'?'p':'b').find(q=>q.id===p.id)||p;return '<div class="scroll"><table><tr><th>年度</th><th>球団</th>'+ms.map(m=>`<th>${m[1]}</th>`).join('')+'</tr>'+rows.reverse().map(({q,t,y})=>`<tr><td>${y.year}</td><td>${escape252(t.name)}</td>${cells275(q,ms,t.w+t.l+t.d)}</tr>`).join('')+'<tr><th>通算</th><td>全所属</td>'+cells275(total,ms,0)+'</tr></table></div><small>新規記録は導入後のみ。途中導入年度は部分集計。</small>';};
// v3020: aggregate supplemental career statistics in one pass, preserving existing all-league semantics.
function careerExtras3020(years,keys){const index=new Map();for(const z of years)for(const t of z.teams)for(const p of t.players){if(p.statYear275==null)continue;let a=index.get(p.id);if(!a){a=Object.fromEntries(keys.map(k=>[k,0]));index.set(p.id,a);}for(const k of keys)a[k]+=p[k]||0;}return index;}
const rows275=recordRows;recordRows=function(y,l,k){let rows=rows275(y,l,k);if(y==='career'){const index=careerExtras3020(seasons(),newKeys275);for(const r of rows){const a=index.get(r.id);if(a){r.statYear275=1;r.partial275=true;for(const k of newKeys275)r[k]=a[k];}}}return rows;};
const records275=renderRecords;renderRecords=function(){records275();let y=$('recordYear').value;if(y==='career')return;let rows=recordRows(y,$('recordLeague').value,$('recordKind').value);for(let r of $('recordTable').querySelectorAll('tr')){let id=+r.querySelector('button[onclick^="recordDetail"]')?.getAttribute('onclick')?.match(/\d+/)?.[0],p=rows.find(p=>p.id===id);if(p&&dim275(p,p.days))for(let c of [...r.cells].slice(2))c.classList.add('dim275');}};
const rd275=recordDetail;recordDetail=function(id){rd275(id);for(let r of $('recordDetail').querySelectorAll('tr')){let y=seasons().find(y=>y.year===+r.cells[0]?.textContent);if(!y)continue;let t=y.teams.find(t=>t.players.some(p=>p.id===id)),p=t?.players.find(p=>p.id===id);if(p&&dim275(p,t.w+t.l+t.d))for(let c of [...r.cells].slice(2))c.classList.add('dim275');}};
function paintClubs275(){for(let root of ['standings','league265','clubRecords246'])for(let td of $(root)?.querySelectorAll('td')||[]){let n=td.textContent.trim().replace(/^\d+\s+/,'');let source=root==='league265'?(seasons().find(y=>String(y.year)===String(year265))?.teams||s.teams):s.teams;let i=source.findIndex(t=>t.name===n);if(i>=0){td.style.borderLeft='5px solid '+color279(source[i],i);td.style.fontWeight='bold';}}}
const render275=render;render=function(){render275();$('standings').insertAdjacentHTML('afterbegin',`<label>ゲーム差 <select onchange="gb275=this.value;render()"><option value="lead" ${gb275==='lead'?'selected':''}>首位との差</option><option value="prev" ${gb275==='prev'?'selected':''}>直上との差</option></select></label>`);paintClubs275();};
const league275=league265;league265=function(){league275();paintClubs275();};


// v276: persisted lottery selection and reveal; no reroll on reopening.
const view276=draftView32;draftView32=function(el){view276(el);let d=s.draft,z=d.lottery233;if(!z?.wait245)return;let pid=z.pending[s.club],p=d.pool.find(q=>q.id===pid),clubs=Object.keys(z.pending).map(Number).filter(j=>z.pending[j]===pid);if(!z.ticket276||z.ticket276.pid!==pid){z.ticket276={pid,winning:rand(clubs.length),other:clubs.filter(j=>j!==s.club)[rand(clubs.length-1)],pick:null,opened:false};save();}let a=z.ticket276;el.innerHTML=`<div class="lot276"><small>ROOKIE DRAFT</small><h2>ドラフト1位指名抽選</h2><p>${escape252(p?.name||'候補選手')} ／ ${clubs.length}球団競合</p><p>${clubs.map(i=>escape252(s.teams[i].name)).join('・')}</p><div class="lotgrid276">${clubs.map((_,i)=>`<button class="lotcard276 ${a.pick===i?'chosen':''} ${a.opened&&a.pick===i?(a.winning===i?'win':'lose'):''}" ${a.pick!==null?'disabled':''} onclick="select276(${i})">${a.opened&&a.pick===i?(a.winning===i?'★ 交渉権獲得':'交渉権なし'):'✉<br>抽選券 '+(i+1)}</button>`).join('')}</div><p>${a.pick===null?'くじを1枚選択してください':a.opened?(a.pick===a.winning?'交渉権獲得！':'抽選外れ・再指名へ'):'選択したくじを開封してください'}</p>${a.pick===null?'':a.opened?'<button onclick="finish276()">結果を確定して次へ</button>':'<button onclick="open276()">抽選券を開封する</button>'}</div>`+log32(d.log32);};
function select276(i){let a=s.draft?.lottery233?.ticket276;if(!a||a.pick!==null||i<0||i>=Object.values(s.draft.lottery233.pending).filter(x=>x===a.pid).length)return;a.pick=i;save();render();}
function open276(){let a=s.draft?.lottery233?.ticket276;if(!a||a.pick===null||a.opened)return;a.opened=true;save();render();document.querySelector('#offBody32 .lotcard276.chosen, #offseason .lotcard276.chosen')?.classList.add('flip');}
function finish276(){let z=s.draft?.lottery233,a=z?.ticket276;if(!a?.opened)return;let clubs=Object.keys(z.pending).map(Number).filter(j=>z.pending[j]===a.pid),winner=a.pick===a.winning?s.club:a.other;delete z.ticket276;resolve245(clubs.indexOf(winner));render();}
const resolve276=resolve245;resolve245=function(i){let z=s.draft?.lottery233,a=z?.ticket276;if(a?.pick!=null){let clubs=Object.keys(z.pending).map(Number).filter(j=>z.pending[j]===a.pid);i=clubs.indexOf(a.pick===a.winning?s.club:a.other);}if(z)delete z.ticket276;return resolve276(i);};
const farm276=renderFarm;renderFarm=function(){farm276();let t=s.teams[s.club],table=$('farmPanel').querySelector('table');if(!table)return;let rows=[...table.rows].slice(1),inj=[],healthy=[];for(let r of rows){let id=+r.querySelector('button')?.getAttribute('onclick')?.match(/\d+/)?.[0],p=t.players.find(q=>q.id===id);if(p?.injury){r.cells[2].classList.add('inj276');r.cells[2].style.color=p.injury>=30?'#a62929':p.injury>=12?'#b65d16':'#967000';inj.push([r,p.injury]);}else healthy.push(r);}for(let [r] of inj.sort((a,b)=>b[1]-a[1]))table.tBodies[0].append(r);for(let r of healthy)table.tBodies[0].append(r);};
const injury276=farmDay;farmDay=function(){let before=new Map(s.teams.flatMap(t=>t.players.map(p=>[p.id,p.injury||0])));injury276();for(let t of s.teams)for(let p of t.players){let old=before.get(p.id)||0;if((!old&&p.injury)||(old&&!p.injury)){if(!s.career264?.[p.id])career264();let c=s.career264[p.id];if(c)c.events.push({year:s.year,team:t.name,reason:`第${s.day}試合日：${p.injury?'故障（復帰目安 '+p.injury+'試合日）':'故障から復帰'}`});}}};
const render276=render;render=function(){render276();let a=$('backup276'),b=$('saveControls276');if(a&&b&&a.parentNode!==b)b.append(a);};

function state277(){let d=faData267();if(!d.round277){d.round277=1;d.results277=[];for(let q of Object.values(d.entries)){q.status277='open';q.own=null;}}return d;}
function limit277(d,i,r){return r==='C'?Infinity:Math.max(0,(r==='A'?1:2)-(d.counts[i]?.[r]||0));}
function candidates277(d,i,r){return Object.values(d.entries).filter(q=>q.status277==='open'&&q.rank===r&&q.own?.i===i&&s.faPool.some(f=>d.entries[f.id]===q&&f.team!==i)).length;}
faBid=function(id){if(!marketOpen()||s.faDone===s.year)return;let d=state277(),q=d.entries[id],f=s.faPool.find(x=>x.id===id),p=f&&s.teams[f.team].players.find(x=>x.id===id);if(!p||!q||q.status277!=='open')return;if(f.team!==s.club&&!q.own&&candidates277(d,s.club,q.rank)>=limit277(d,s.club,q.rank))return alert('交渉枠の上限です');let v=prompt('提示年俸（万円）',q.own?.salary||Math.ceil(p.salary*1.3));if(v===null||!Number.isFinite(+v)||+v<=0||+v>50000)return;let y=prompt('契約年数',q.own?.years||3);if(y===null||!Number.isInteger(+y)||+y<1||+y>20)return;q.own={i:s.club,salary:+v,years:+y};save();render();};
function cancel277(id){let q=state277().entries[id];if(q?.status277==='open'){q.own=null;save();render();}}
faFinish=function(){if(!marketOpen()||s.faDone===s.year)return;if(s.faYear!==s.year){faPrepare();return;}let d=state277();snapshotMarket();ensureEconomy();let rows=s.faPool.map(f=>({f,q:d.entries[f.id],p:s.teams[f.team].players.find(p=>p.id===f.id)})).filter(x=>x.p&&x.q?.status277==='open');let bids={};for(let i=0;i<s.teams.length;i++){if(i===s.club)continue;let t=s.teams[i];for(let r of ['A','B','C']){let a=rows.filter(x=>x.f.team!==i&&x.q.rank===r).map(x=>({x,score:need2953(t,x.p)})).filter(x=>x.score>2&&budget2953(t,x.x.p.salary*1.8)).sort((a,b)=>b.score-a.score);let n=Math.min(limit277(d,i,r),r==='C'?Math.max(0,Math.min(2,69-t.players.length)):70-t.players.length);for(let {x} of a.slice(0,Math.max(0,n))){(bids[x.f.id]??=[]).push({i,salary:Math.ceil(x.p.salary*(1.25+Math.random()*.55)),years:1+rand(4)});}}}let results=[];for(let {f,q,p} of rows){let prior=q.own?{...q.own}:null;let old=s.teams[f.team],fee=Math.round(p.salary*(q.rank==='A'?(p.faMoves267?.4:.8):q.rank==='B'?(p.faMoves267?.3:.6):0));let score=o=>score295(p,f,o);let offers=[...(bids[f.id]||[]),...(q.own?[q.own]:[]),...(f.team!==s.club?[{i:f.team,salary:Math.ceil(p.salary*1.12),years:2}]:[])].filter(o=>o.i===f.team||limit277(d,o.i,q.rank)>0&&s.teams[o.i].players.length<70&&(o.i===s.club&&auto156===null||budget2953(s.teams[o.i],o.salary+fee))&&(q.rank==='A'||canSpend4217(s.teams[o.i],fee))).sort((a,b)=>score(b)-score(a));let o=offers[0];let stay=score295(p,f,{i:f.team,salary:p.salary,years:1});let msg;if(d.round277===1&&Math.random()<.4){msg='交渉継続';}else if(o&&o.i===f.team&&score(o)>=stay){p.salary=o.salary;p.contract=o.years;p.renewed=s.year;q.status277='done';msg='宣言残留（'+o.salary+'万円・'+o.years+'年）';marketLog('FA：'+p.name+' '+msg);}else if(o&&score(o)>=stay){let dest=s.teams[o.i],pick=q.rank==='A'&&(!canSpend4217(dest,fee)||(f.team===s.club&&auto156===null?confirm(p.name+'：翌年2位指名権を選択しますか？ キャンセル＝金銭 '+fee+'万円'):Math.random()<.5));if(pick)(s.picks268??=[]).push({year:s.year+1,from:o.i,to:f.team});else if(fee)transferCash268(dest,old,fee);old.players=old.players.filter(z=>z!==p);dest.players.push(p);p.farm=true;p.salary=o.salary;p.contract=o.years;p.renewed=s.year;p.faMoves267=(p.faMoves267||0)+1;let c=d.counts[o.i]??={};c[q.rank]=(c[q.rank]||0)+1;for(let k of ['order','rotation'])if(old[k])old[k]=old[k].filter(id=>id!==p.id);q.status277='done';msg=dest.name+'へ移籍（'+(pick?'翌年2位指名権':fee?fee+'万円':'補償なし')+'）';marketLog('FA：'+p.name+' → '+msg);}else{q.status277='done';p.renewed=s.year;msg='宣言残留';marketLog('FA：'+p.name+' 宣言残留');}if(prior){let w=weights295(p),t=s.teams[prior.i],better=t.players.filter(x=>x!==p&&x.pos===p.pos&&draftScore(t,x)>draftScore(t,p)).length;let factors=[['年俸',w['年俸']*Math.max(0,1.5-prior.salary/Math.max(1,p.salary)),'年俸条件をもう少し検討してほしいです。'],['出場機会',w['出場機会']*Math.max(0,1.5-1.5/(1+better*.25)),'出場機会を重視しています。'],['優勝',w['優勝']*(1-(t.w||0)/Math.max(1,(t.w||0)+(t.l||0))),'チームの競争力も重視しています。'],['契約年数',w['契約年数']*Math.max(0,1.5-(.6+prior.years*.15)),'契約期間も検討したいです。'],['愛着',w['愛着']*(prior.i===f.team?0:1),'現在の球団にも思い入れがあります。']].sort((a,b)=>b[1]-a[1]);let won=q.status277==='done'&&o?.i===prior.i&&score(o)>=stay;let comment=won?'提示条件を受け入れました。':factors[0][2];(q.history251??=[]).push({round:d.round277,salary:prior.salary,years:prior.years,msg,comment});}results.push({name:p.name,rank:q.rank,msg,history251:q.history251?.at(-1)?.round===d.round277?q.history251.at(-1):null});q.own=null;q.offers=bids[f.id]||[];}d.results277.push({round:d.round277,rows:results});if(d.round277===2)s.faDone=s.year;else d.round277=2;save();render();};
const off277=offNext;offNext=function(){if(marketOpen()&&s.faDone!==s.year){faFinish();return;}return off277();};
autoFA21=function(){let d=state277(),t=s.teams[s.club];for(let r of ['A','B','C']){let a=s.faPool.filter(f=>f.team!==s.club&&d.entries[f.id]?.rank===r&&d.entries[f.id]?.status277==='open').map(f=>({f,p:s.teams[f.team].players.find(p=>p.id===f.id)})).filter(x=>x.p).sort((a,b)=>draftScore(t,b.p)-draftScore(t,a.p));for(let {f,p} of a.slice(0,Math.min(limit277(d,s.club,r),r==='C'?1:2,Math.max(0,70-t.players.length))))d.entries[f.id].own={i:s.club,salary:Math.ceil(p.salary*1.3),years:3};}};
const render277=render;render=function(){render277();if(!marketOpen()||s.faYear!==s.year)return;let d=state277(),root=$('offBody32');if(!root)return;root.querySelector('#fa267')?.remove();root.querySelector('#fa277')?.remove();let div=document.createElement('section');div.id='fa277';let e=escape252;div.innerHTML=`<div style="background:#18354e;color:white;padding:14px;border-radius:10px"><small style="color:#e5c784">FREE AGENT MARKET</small><h3>${s.year}年 FA交渉 ${s.faDone===s.year?'終了':'第'+d.round277+'回'}</h3></div><p>${['A','B','C'].map(r=>r+'：'+(d.counts[s.club]?.[r]||0)+' / '+(r==='C'?'無制限':r==='A'?1:2)).join('　')}</p>`+d.results277.map(z=>`<details open><summary>第${z.round}回交渉結果</summary>${z.rows.map(x=>`<p>${e(x.name)} ${x.rank}：${e(x.msg)}${x.history251?`<br><small>自球団提示：${x.history251.salary}万円・${x.history251.years}年／${e(x.history251.comment)}</small>`:''}</p>`).join('')||'対象なし'}</details>`).join('')+(s.faDone===s.year?'':s.faPool.map(f=>{let q=d.entries[f.id],p=s.teams[f.team].players.find(p=>p.id===f.id);if(!p||q?.status277!=='open')return '';return `<details><summary><b style="color:${q.rank==='A'?'#b68b36':q.rank==='B'?'#507da9':'#39896d'}">${q.rank}</b> ${e(p.name)} ${e(s.teams[f.team].name)}</summary><p>${p.age}歳 ${p.pos} 年俸${p.salary}万円</p><p>${stat154(p)}</p><p>${indices221(p).map(i=>rankBadge(p.a[i])).join(' ')}</p>${(q.history251||[]).map(h=>`<p>第${h.round}回：${e(h.msg)}／${h.salary}万円・${h.years}年<br>${e(h.comment)}</p>`).join('')}${q.own?`提示 ${q.own.salary}万円 ${q.own.years}年 <button onclick="cancel277(${p.id})">取消</button>`:''}<p>${Object.entries(weights295(p)).map(([k,v])=>k+' '+v+'%').join(' / ')}</p><button onclick="faBid(${p.id})">${f.team===s.club?'残留交渉':'条件提示'}</button></details>`;}).join('')+'<button onclick="faFinish()">第'+d.round277+'回交渉を確定</button>');if(s.faDone!==s.year)root.innerHTML='';root.prepend(div);};


// v278: fixed lineup editor and direct roster exchanges.
function abilities278(p){return indices221(p).map(i=>abilityLabels(p)[i]+' '+value221(p,i,p.a[i])).join(' / ');}
const begin278=begin272;begin272=function(){begin278();let t=s.teams[s.club];if(t.order?.length===9){let slots=plan258(t,null);edit272.rows=t.order.map((id,i)=>({id,pos:slots[i]}));}};
const draw278=draw272;draw272=function(){draw278();let t=s.teams[s.club],d=edit272;if(!d)return;let e=$('lineup'),actual=[];try{actual=choose258(t,[],null,matchRoster255(t));}catch(_){};for(let row of e.querySelectorAll('[data-row272]')){let i=+row.dataset.row272,r=d.rows[i],p=t.players.find(q=>q.id===r.id),sel=row.querySelector('select[aria-label="交代選手"]');if(sel){sel.innerHTML='<option value="0">交代候補（能力比較）</option>'+t.players.filter(q=>q.pos!=='投'&&!q.injury&&q.id!==r.id&&!d.down.has(q.id)).map(q=>`<option value="${q.id}">${escape252(q.name)} ${q.farm?'二軍':'一軍'} ${escape252(indices221(q).map(i=>abilityLabels(q)[i]+" "+q.a[i]).join(" / "))}</option>`).join('');sel.style.maxWidth='100%';}if(p){let b=row.querySelector('button[onclick^="detail"]');if(b){paint273(b,p);if(p.injury||p.farm)b.insertAdjacentHTML('afterend',`<small style="color:#b42318">${p.injury?'故障 '+p.injury+'日':'二軍'}</small>`);}row.insertAdjacentHTML('beforeend',`<div style="width:100%;overflow-x:auto;white-space:nowrap;font-size:12px">${abilities278(p)}</div>`);}if(actual[i])row.insertAdjacentHTML('beforeend',`<small style="color:#285a85">実際の起用候補：${escape252(actual[i].name)}</small>`);}};
setUsage=function(){if(live||!edit272)return;let t=s.teams[s.club],d=edit272,ids=d.rows.map(r=>r.id),rot=[...document.querySelectorAll('.pitpick')].map(x=>+x.value);if(ids.some(id=>!t.players.some(p=>p.id===id&&p.pos!=='投'&&!d.down.has(id)))||new Set(ids).size!==9||new Set(d.rows.map(r=>r.pos)).size!==9)return alert('重複のない9人を設定してください');if(rot.length!==6||new Set(rot).size!==6)return alert('先発6人を設定してください');let promote=ids.filter(id=>!(t.order||[]).includes(id)).map(id=>t.players.find(p=>p.id===id)).filter(p=>p.farm);let down=t.players.filter(p=>d.down.has(p.id)&&!p.farm);for(let p of promote){let q=t.players.find(q=>!q.farm&&!ids.includes(q.id)&&q.pos!=='投'&&!down.includes(q));if(q)down.push(q);else return alert('降格する選手を指定してください');}if(t.players.filter(p=>p.foreign236&&!p.farm&&!down.includes(p)).length+promote.filter(p=>p.foreign236).length>4)return alert('外国人一軍登録は4人までです');down.forEach(p=>{p.farm=true;p.manualDown292=true;if(t.return260)delete t.return260[p.id];});promote.forEach(p=>{p.farm=false;delete p.manualDown292;});t.order=ids;t.rotation=rot;t.positions21??={};d.rows.forEach(r=>t.positions21[r.id]=r.pos);config238(t).mode='manual';edit272=null;tap272=null;save();render();};
function exchange278(a,b){if(live||edit272?.dirty)return alert('編成を保存または取消してください');let t=s.teams[s.club],p=t.players.find(q=>q.id===a),q=t.players.find(q=>q.id===b);if(!p||!q||p.farm||!q.farm||q.injury||(p.pos==='投')!==(q.pos==='投'))return;if(q.foreign236&&!p.foreign236&&foreignCount243(t)>=4)return alert('外国人登録上限');p.farm=true;q.farm=false;edit272=null;save();render();}
const render278=render;render=function(){render278();let t=s.teams[s.club],e=$('usage21');if(!e)return;let div=document.createElement('details');div.open=true;div.innerHTML='<summary>一軍・二軍直接入れ替え</summary>'+t.players.filter(p=>!p.farm).map(p=>`<div style="padding:5px;border-bottom:1px solid #ddd"><button onclick="detail(${p.id})">${escape252(p.name)}</button> <small>${abilities278(p)}</small><select style="max-width:100%" onchange="if(this.value)exchange278(${p.id},+this.value)"><option value="">二軍から交代</option>${t.players.filter(q=>q.farm&&!q.injury&&(q.pos==='投')===(p.pos==='投')).map(q=>`<option value="${q.id}">${escape252(q.name)} ${escape252(indices221(q).map(i=>abilityLabels(q)[i]+" "+q.a[i]).join(" / "))}</option>`).join('')}</select></div>`).join('');e.prepend(div);color264(e);};
const palette278=palette273;palette273=function(p){let a=palette278(p);return a.length?a:[p.pos==='投'?'#e88c9a':p.pos==='捕'?'#9ec8f2':p.pos==='外'?'#b9e2b0':'#f5df91'];};
const tick278=autoTick156;autoTick156=function(){if(s.day>=seasonLength493(s.teams)||mode222==='off')return tick278();let speed=settings234().speed,n=({slow:1,normal:3,fast:7})[speed]||3;let old=render;try{render=()=>{};for(let i=0;i<n&&s.day<seasonLength493(s.teams)&&auto156!==null;i++)advance(1);}finally{render=old;render();}};

// v279: presentation and persistent club identity.
const defaults279=names.slice(), colors279=['#3678a5','#d74747','#23885b','#e38a29','#754ca3','#1595ae','#c39a28','#9e345c','#263d59','#68a342','#d56e43','#64748b'];
const expansionColors41132=['#b45309','#8b1e3f','#087e83','#e0a11b','#547baf','#426b36','#793c28','#315e91','#a33d85','#b64c24','#343d72','#08744d'];
function color279(t,i){return /^#[0-9a-f]{6}$/i.test(t?.color279||'')?t.color279:(i>=12?expansionColors41132[i-12]:colors279[i])||'#64748b';}
function identity279(){names.length=s.teams.length;s.teams.forEach((t,i)=>{names[i]=t.name||defaults279[i];});document.documentElement.style.setProperty('--club',color279(s.teams[s.club],s.club));}
function changeClub279(){if(live||auto156!==null)return alert('進行を停止してください');let t=s.teams[s.club],n=$('clubName279').value.trim(),c=$('clubColor279').value;if(!n||n.length>24||/[<>&"']/ .test(n)||s.teams.some(q=>q!==t&&q.name===n))return alert('重複しない24文字以内の球団名を入力してください');t.name=n;t.color279=c;identity279();save();render();}
const palette279=palette273;palette273=function(p){if(p.pos==='投')return palette279(p);let c=k=>k==='捕'?'#9ec8f2':['外','左','中','右'].includes(k)?'#b9e2b0':['一','二','三','遊'].includes(k)?'#f5df91':null;return [...new Set([c(p.pos),...Object.entries(p.extra?.apt||{}).filter(([k,v])=>v>0).map(([k])=>c(k))].filter(Boolean))];};
const paint279=paint273;paint273=function(el,p){paint279(el,p);if(el.style.background)el.style.setProperty('background',el.style.background,'important');};
const render279=render;render=function(){identity279();render279();let t=s.teams[s.club],e=escape252;for(let id of ['club','viewClub']){let el=$(id);if(el)for(let o of el.options)if(s.teams[+o.value])o.textContent=s.teams[+o.value].name;}let next=s.schedule[s.day]?.find(g=>g.includes(s.club)),rank=leagueMembers490(s.teams,teamLeague493(s.teams[s.club],s.club)).sort((a,b)=>pct(b)-pct(a)||b.w-a.w).indexOf(t)+1;$('overview').innerHTML=`<div class="clubhero279"><small>TEAM HOME</small><h2 style="margin:5px 0">${e(t.name)}</h2><small>${s.year}年 · ${s.day}/${s.schedule.length}試合日</small></div><div class="tiles279"><div><small>リーグ順位</small><b>${s.day?rank:'―'}</b></div><div><small>勝利</small><b>${t.w}</b></div><div><small>敗戦</small><b>${t.l}</b></div></div><p>次の対戦：${next?e(names[next.find(x=>x!==s.club)]):'シーズン終了'}</p>`;let ce=$('clubEdit279');if(ce&&!ce.contains(document.activeElement))ce.innerHTML=`<p><label>球団名 <input id="clubName279" maxlength="24" value="${e(t.name)}"></label></p><label>球団カラー <input type="color" id="clubColor279" value="${color279(t,s.club)}"></label> <button onclick="changeClub279()">変更を保存</button>`;for(let cell of document.querySelectorAll('#standings td:first-child,#league265 td:first-child,#clubRecords246 td:first-child')){let name=cell.textContent.trim().replace(/^\d+\s+/,''),i=names.indexOf(name);if(i>=0&&!cell.querySelector('.clubmark279')){let mark=document.createElement('span');mark.className='clubmark279';mark.style.background=color279(s.teams[i],i);cell.prepend(mark);}}};


// v281: unified roster controls, pure lineup preview.
function cap281(t){let a=t.players.filter(p=>!p.farm);if(a.length<=31)return;let fixed=new Set([...(t.order||[]),...(t.rotation||[])]);a.sort((x,y)=>Number(fixed.has(y.id))-Number(fixed.has(x.id))||Number(!!x.injury)-Number(!!y.injury)||y.a.reduce((a,b)=>a+b,0)-x.a.reduce((a,b)=>a+b,0));a.slice(31).forEach(p=>p.farm=true);}
const match281=matchRoster255;matchRoster255=function(t,prepare=false){let r=match281(t,prepare);cap281(t);return r.filter(p=>!p.farm);};
const farm281=farmDay;farmDay=function(){farm281();s.teams.forEach(cap281);};
const save281=save;save=function(){if(s?.teams)s.teams.forEach(cap281);return save281();};
function ability281(p){return indices221(p).map(i=>`<span style="display:inline-block;min-width:66px">${escape252(abilityLabels(p)[i])} ${rankBadge(p.a[i])}</span>`).join('');}
let pick281=null;
function bench281(id){if(!edit272)return;pick281=id;draw272();}
function target281(i){if(pick281!==null){replace272(i,pick281);pick281=null;draw272();}}
const tab281=tab;tab=function(i){if(i!==currentTab)pick281=null;return tab281(i);};
const draw281=draw273;draw272=function(){draw281();let t=s.teams[s.club],d=edit272,e=$('lineup');if(!d||!e)return;for(let row of e.querySelectorAll('[data-row272]')){let i=+row.dataset.row272,p=t.players.find(q=>q.id===d.rows[i].id);row.querySelector('select[aria-label="交代選手"]')?.remove();if(p){let name=row.querySelector('button[onclick^="detail("]');if(name){paint273(name,p);name.textContent+=' '+p.age+'歳';}row.insertAdjacentHTML('beforeend',`<small>適性 ${positionLabel(p)}</small><div style="width:100%;overflow-x:auto;white-space:nowrap">${ability281(p)}</div>`);if(p.farm||p.injury)row.insertAdjacentHTML('beforeend',`<small>${p.injury?'故障':'二軍'}</small>`);}let b=document.createElement('button');b.textContent='交代先';b.onclick=()=>target281(i);row.append(b);}
let box=document.createElement('div');box.innerHTML='<small>選手を選択して交代先を押す、または長押しして打順へ移動</small>';for(let farm of [false,true]){box.insertAdjacentHTML('beforeend',`<h3>${farm?'二軍野手':'一軍控え野手'}</h3>`);for(let p of t.players.filter(p=>!!p.farm===farm&&p.pos!=='投'&&!d.rows.some(r=>r.id===p.id)&&!d.down.has(p.id))){let r=document.createElement('div');r.style.cssText='padding:5px;border-bottom:1px solid #ddd;overflow-x:auto;white-space:nowrap';let b=document.createElement('button');b.textContent=(pick281===p.id?'✓ ':'')+p.name+' '+(p.farm?'二軍':'一軍');paint273(b,p);b.style.touchAction='none';b.disabled=!!p.injury;b.onpointerdown=ev=>{b.setPointerCapture(ev.pointerId);};b.onpointerup=ev=>{let target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-row272]');if(target){replace272(+target.dataset.row272,p.id);pick281=null;draw272();}else bench281(p.id);};r.append(b);let move=document.createElement('button');move.textContent=p.farm?'昇格':'降格';move.onclick=()=>move2922(p.id);move.disabled=!!(p.farm&&p.injury);r.append(move);r.insertAdjacentHTML('beforeend',(p.injury?' <strong style="color:#a62929">故障 残り'+p.injury+'日</strong> ':' ')+p.age+'歳 '+positionLabel(p)+' '+ability281(p));box.append(r);}}e.append(box);};
function downPit281(id){if(live||edit272?.dirty)return alert('編成を保存または取消してください');let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||p.farm)return;if(t.players.filter(q=>q.pos==='投'&&!q.farm&&!q.injury&&q!==p).length<6)return alert('健康な一軍投手を6人以上確保してください');p.farm=true;edit272=null;save();render();}
const render281=render;render=function(){s.teams.forEach(cap281);render281();let e=$('usage21'),t=s.teams[s.club];if(e){e.querySelector('details')?.remove();for(let h of e.querySelectorAll('h3,h4,summary'))if(h.textContent.includes('一軍登録・スタメン')){let parent=h.parentElement;if(parent!==e)parent.remove();}for(let sel of e.querySelectorAll('select'))if(sel.textContent.includes('二軍から交代'))sel.remove();}let rot=$('rotation');if(rot){for(let input of rot.querySelectorAll('.pitpick')){let p=t.players.find(q=>q.id===+input.value);if(!p)continue;let row=input.parentElement;row.insertAdjacentHTML('beforeend',`<div style="overflow-x:auto;white-space:nowrap">${ability281(p)}</div><button onclick="downPit281(${p.id})">降格</button>`);}}};


let farmMode283=false;
function recordLevel283(v){farmMode283=v;$('farmRecords283').hidden=!v;$('firstRecords283').hidden=v;}
renderFarm=function(){let t=s.teams[s.club],e=escape252,inj=t.players.filter(p=>p.injury>0).sort((a,b)=>b.injury-a.injury);$('farmPanel').innerHTML=inj.length?'<p>故障者 '+inj.length+'人</p><div class="scroll"><table><tr><th>選手</th><th>所属</th><th>復帰目安</th></tr>'+inj.map(p=>`<tr><td><button onclick="detail(${p.id})">${e(p.name)}</button></td><td>${p.farm?'二軍':'一軍'}</td><td style="color:${p.injury>=30?'#a62929':p.injury>=12?'#b65d16':'#967000'};font-weight:bold">${p.injury}試合日</td></tr>`).join('')+'</table></div>':'<p>現在、故障者はいません。</p>';color264($('farmPanel'));let f=$('farmRecords283');if(!f)return;f.innerHTML='<h3>二軍順位表</h3><small>簡易試合：個人成績から得点を推定</small>'+standings17(farmTable17())+'<h3>二軍個人成績</h3>'+[['h','安打'],['hr','本塁打'],['pk','奪三振']].map(([k,n])=>'<details><summary>'+n+'</summary>'+s.teams.flatMap(t=>t.players.map(p=>({p,t}))).filter(x=>x.p.farmStat?.[k]>0).sort((a,b)=>b.p.farmStat[k]-a.p.farmStat[k]).slice(0,30).map(({p,t})=>`<p>${e(p.name)}（${e(t.name)}） ${p.farmStat[k]}</p>`).join('')+'</details>').join('')+'<h3>過去の二軍順位</h3>'+(s.farmHistory17||[]).slice().reverse().map(y=>`<details><summary>${y.year}年</summary>${standings17(y)}</details>`).join('');recordLevel283(farmMode283);};


// v284: situational bullpen assignments, with fatigue-aware fallback.
const labels284={auto:'自動',seven:'7回担当',setup:'8回セットアッパー',closer:'9回抑え',long:'ロングリリーフ',behind:'ビハインド'};
function role284(t,p){return t.bullpen284?.[p.id]||'auto';}
function desired284(inn,lead){return lead>0&&lead<=3?(inn>=8?'closer':inn===7?'setup':inn===6?'seven':'long'):lead<0?'behind':inn<6?'long':'auto';}
function mark284(p){let d=s.year*200+s.day;if(p.lastRelief284!==d){p.streak284=p.lastRelief284===d-1?(p.streak284||1)+1:1;p.lastRelief284=d;}}
function tired284(p){let d=s.year*200+s.day;return (p.fatigue||0)>=65||(p.lastRelief284===d-1&&(p.streak284||0)>=3);}
const score284=roleScore21;roleScore21=function(t,p,inn,lead){let r=role284(t,p),want=desired284(inn,lead),d=s.year*200+s.day;let bonus=r==='auto'?0:r===want?65:r==='closer'?-55:r==='setup'||r==='seven'?-25:-10;return score284(t,p,inn,lead)+bonus-(tired284(p)?100:0)-(p.lastRelief284===d-1?Math.max(0,(p.streak284||1)-1)*18:0);};
function benchScore284(t,p){return score284(t,p,7,0)+(role284(t,p)!=='auto'?75:0);}
function switch284(t,p,inn,lead,roster,used){let want=desired284(inn,lead);if(!['seven','setup','closer'].includes(want)||role284(t,p)===want)return false;let starters=new Set(starters249(t).map(q=>q.id));return roster.some(q=>q.pos==='投'&&!used.has(q)&&!starters.has(q.id)&&!q.injury&&!tired284(q)&&role284(t,q)===want);}
function assign284(id,r){if(live||auto156!==null)return alert('進行を停止してください');let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p||p.pos!=='投'||p.farm||!Object.hasOwn(labels284,r))return;t.bullpen284??={};if(['seven','setup','closer'].includes(r))for(let k of Object.keys(t.bullpen284))if(t.bullpen284[k]===r)delete t.bullpen284[k];t.bullpen284[id]=r;save();render();}
const render284=render;render=function(){render284();let e=$('rotation'),t=s.teams[s.club];if(!e)return;document.getElementById('bullpen284')?.remove();let b=document.createElement('div');b.id='bullpen284';let starters=new Set(starters249(t).map(p=>p.id));b.innerHTML='<h3>リリーフ起用</h3><p>僅差リード時の7・8・9回を指定。疲労・連投時は自動で代替します。</p>'+t.players.filter(p=>p.pos==='投'&&!p.farm&&!starters.has(p.id)).map(p=>`<div style="padding:6px;border-bottom:1px solid #ddd"><button onclick="detail(${p.id})">${escape252(p.name)}</button> <select onchange="assign284(${p.id},this.value)">${Object.entries(labels284).map(([k,v])=>`<option value="${k}" ${role284(t,p)===k?'selected':''}>${v}</option>`).join('')}</select><div style="overflow-x:auto;white-space:nowrap">${ability281(p)} 疲労 ${p.fatigue||0}</div></div>`).join('');e.append(b);color264(b);};

// 2.8.6: manual and automatic offseason share the same roster review.
const off285=offNext;offNext=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===2&&s.draft?.slots)trim222();return off285();};
const setup285=setup32;setup32=function(){if(s.offStage===3&&s.draft&&!s.draft.v153)trim222();return setup285();};
function aiFree285(){if(s.day!==seasonLength493(s.teams)||s.offStage!==4||s.aiFree285===s.year)return;s.aiFree285=s.year;ensureMarket();ensureEconomy();for(let [i,t] of s.teams.entries()){if(i===s.club||t.players.length>=68)continue;let candidates=(s.freeAgents||[]).filter(p=>!p.injury&&p.age<36&&p.releasedYear===s.year&&p.lastTeam293!==t.name&&!s.teams.some(u=>u.players.some(q=>q.id===p.id))).map(p=>{let peers=t.players.filter(q=>q.pos===p.pos),score=releaseScore222(p),weak=peers.length?Math.min(...peers.map(releaseScore222)):35;return {p,value:score-weak-Math.min(10,(p.salary||0)/1000)+cpuNeed385(t,p)*.55+cpuAge385(t,p)-5};}).filter(x=>x.value>=12&&budget2953(t,Math.max(500,x.p.salary||0))).sort((a,b)=>b.value-a.value);let p=candidates[0]?.p;if(!p)continue;p.farm=true;p.contract=1;p.renewed=s.year;t.players.push(p);s.freeAgents=s.freeAgents.filter(q=>q.id!==p.id);marketLog(t.name+'：'+p.name+' 自由契約から獲得');}save();}
const fa285=faPrepare;faPrepare=function(){aiFree285();return fa285();};


// v286: sortable annual club tables and farm season archive.
let sort286={},farmYear286=null,farmKind286='bat',farmLeague286='all',farmSort286=null;
const league286=league265;league265=function(){league286();let el=$('league265');if(!el)return;el.querySelectorAll('table').forEach((table,l)=>{let rows=[...table.rows].slice(1),heads=[...table.rows[0].cells],key=kind265+':'+l,choice=sort286[key];let num=c=>{let v=c.textContent.trim();return v==='—'||v===''?NaN:Number(v)};heads.forEach((h,j)=>{if(j<2)return;let low=['防御率','WHIP','失点','敗','ゲーム差','与四球','被安打'].includes(h.textContent.trim());let vals=rows.map(r=>num(r.cells[j])).filter(Number.isFinite);if(vals.length>1&&Math.min(...vals)!==Math.max(...vals)){let best=low?Math.min(...vals):Math.max(...vals),worst=low?Math.max(...vals):Math.min(...vals);rows.forEach(r=>{let v=num(r.cells[j]);if(v===best)r.cells[j].classList.add('best286');if(v===worst)r.cells[j].classList.add('worst286');});}let b=document.createElement('button');b.textContent=h.textContent+(choice?.j===j?(choice.asc?' ▲':' ▼'):'');b.onclick=()=>{sort286[key]={j,asc:choice?.j===j?!choice.asc:low};league265();};h.replaceChildren(b);});if(choice){rows.sort((a,b)=>{let x=num(a.cells[choice.j]),y=num(b.cells[choice.j]);return !Number.isFinite(x)?1:!Number.isFinite(y)?-1:(choice.asc?x-y:y-x);});rows.forEach(r=>table.tBodies[0].appendChild(r));}});};
function farmSnapshot286(){return {year:s.year,partial:true,teams:s.teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),players:t.players.filter(p=>p.farmStat?.g>0).map(p=>({id:p.id,name:p.name,pos:p.pos,...p.farmStat}))}))};}
const year286=nextYear;nextYear=function(){if(live||s.day!==seasonLength493(s.teams)||!s.draft||s.offStage!==6)return year286();let old=s.year,snap=farmSnapshot286();year286();if(s.year!==old){(s.farmArchive286??=[]).push(snap);save();farmView286();}};
function farmView286(){let el=$('farmRecords283');if(!el)return;let current=farmSnapshot286(),years=[current,...(s.farmArchive286||[])],tables=[farmTable17(),...(s.farmHistory17||[])],ids=[...new Set([...years,...tables].map(y=>y.year))].sort((a,b)=>b-a),y=ids.includes(+farmYear286)?+farmYear286:s.year,z=years.find(a=>a.year===y),f=tables.find(a=>a.year===y),esc=escape252;const choices=leagueChoices4219([ {teams:farmMembers4219(s,z||f)} ]);if(!choices.some(([k])=>k===farmLeague286))farmLeague286='all';let cols=farmKind286==='bat'?[['g','試合'],['avg','打率'],['ab','打数'],['h','安打'],['hr','本塁打']]:[['g','登板'],['era','防御率'],['outs','投球回'],['er','自責点'],['k','奪三振']];let val=(p,k)=>k==='avg'?(p.ab?p.h/p.ab:null):k==='era'?(p.outs?p.er*27/p.outs:null):p[k]??null;let fmt=(p,k)=>{let v=val(p,k);return v===null?'—':k==='avg'?v.toFixed(3):k==='era'?v.toFixed(2):k==='outs'?Math.floor(v/3)+'.'+v%3:v;};let html=`<h2>二軍年度別記録</h2><select onchange="farmYear286=this.value;farmView286()">${ids.map(n=>`<option ${n===y?'selected':''}>${n}</option>`).join('')}</select><select onchange="farmLeague286=this.value;farmView286()">${choices.map(([k,n])=>`<option value="${k}" ${k===farmLeague286?'selected':''}>${n}</option>`).join('')}</select><h3>順位表</h3>${f?standings17(f):'記録なし'}<h3>個人成績</h3><button onclick="farmKind286='bat';farmSort286=null;farmView286()">野手</button><button onclick="farmKind286='pit';farmSort286=null;farmView286()">投手</button>`;if(!z){el.innerHTML=html+'<p>この年度の二軍個人成績は未保存です。</p>';return;}let rows=farmRows4219(s,z,farmLeague286,farmKind286),k=farmSort286|| (farmKind286==='bat'?'h':'k');rows.sort((a,b)=>{let x=val(a,k),y=val(b,k);return x===null?1:y===null?-1:k==='era'?x-y:y-x;});html+='<div class="scroll"><table><tr><th>選手</th><th>球団</th>'+cols.map(([k,n])=>`<th><button onclick="farmSort286='${k}';farmView286()">${n}</button></th>`).join('')+'</tr>'+rows.map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.team)}</td>${cols.map(([k])=>`<td>${fmt(p,k)}</td>`).join('')}</tr>`).join('')+'</table></div><small>簡易二軍成績。年度末の所属選手を保存するため、途中退団・移籍による集計差があります。未記録項目は表示しません。</small>';el.innerHTML=html;}
const farmRender286=renderFarm;renderFarm=function(){farmRender286();if(farmMode283)farmView286();};const level286=recordLevel283;recordLevel283=function(v){level286(v);if(v)farmView286();};


const facilityNames287={firstBat:'一軍 野手練習',firstPit:'一軍 投手練習',farmBat:'二軍 野手練習',farmPit:'二軍 投手練習',rehab:'リハビリ',analysis:'分析施設'};
const ensureE287=ensureEconomy;ensureEconomy=function(){ensureE287();for(const t of s.teams){let e=t.econ;e.facilities287??=Object.fromEntries(Object.keys(facilityNames287).map(k=>[k,k==='rehab'||k==='analysis'?1:Math.max(1,Math.min(5,e.facility||1))]));ensureFinance4217(e);}};
function facilityLevel287(t,p){return t.econ.facilities287?.[(p.farm?'farm':'first')+(p.pos==='投'?'Pit':'Bat')]||t.econ.facility||1;}
function facilityMaintenance287(e){return Object.values(e.facilities287||{}).reduce((a,v)=>a+v*1800,0);}
function facilityPrice287(v){return 18000+v*6000;}
const invest287=economyInvest;economyInvest=function(t,k){if(!Object.hasOwn(facilityNames287,k))return invest287(t,k);let e=t.econ,v=e.facilities287[k],price=facilityPrice287(v);if(v>=5||!canSpend4217(t,price,1800))return false;spend4217(e,price);e.facilities287[k]++;e.wear4217[k]=0;return true;};
const renderE287=renderEconomy;renderEconomy=function(){renderE287();let e=s.teams[s.club].econ,el=$('economyPanel');for(const b of el.querySelectorAll('button'))if(b.getAttribute('onclick')==="econAction('facility')")b.remove();el.insertAdjacentHTML('beforeend',`<h3>練習・支援施設</h3><p>年間施設維持費 ${facilityMaintenance287(e).toLocaleString()}万円</p><div class="scroll"><table><tr><th>施設</th><th>レベル</th><th>強化</th></tr>${Object.entries(facilityNames287).map(([k,n])=>{let v=e.facilities287[k];return `<tr><td>${n}</td><td>Lv.${v}/5<br><small>摩耗 ${v>1?wearPercent4217(e,k)+'%':'—'}</small></td><td><button onclick="econAction('${k}')" ${v>=5||!canSpend4217(s.teams[s.club],facilityPrice287(v),1800)?'disabled':''}>${v>=5?'上限':facilityPrice287(v).toLocaleString()+'万円'}</button></td></tr>`}).join('')}</table></div><small>練習施設は所属区分別の成長を支援。リハビリは回復を補助。分析施設の効果は今後追加予定。</small>`);};


// v288: mobile polish and transactional roster validation.
const palette288=palette273;palette273=function(p){if(p.pos==='投')return palette288(p);let c=k=>k==='捕'?'#9ec8f2':['外','左','中','右'].includes(k)?'#b9e2b0':['一','二','三','遊'].includes(k)?'#f5df91':null;return [...new Set([c(p.pos),...Object.entries(p.extra?.apt||{}).filter(([k,v])=>v>0).map(([k])=>c(k))].filter(Boolean))];};
setUsage=function(){if(live||!edit272)return;let t=s.teams[s.club],d=edit272,ids=d.rows.map(r=>r.id),rot=[...document.querySelectorAll('.pitpick')].map(x=>+x.value),ps=ids.map(id=>t.players.find(p=>p.id===id));if(ps.some(p=>!p||p.pos==='投'||p.injury||d.down.has(p.id))||new Set(ids).size!==9||new Set(d.rows.map(r=>r.pos)).size!==9)return alert('健康な野手9人と重複しない守備位置を設定してください');if(rot.length!==6||new Set(rot).size!==6||rot.some(id=>!t.players.some(p=>p.id===id&&p.pos==='投'&&!p.farm&&!p.injury)))return alert('健康な一軍先発投手6人を設定してください');let promote=ps.filter(p=>p.farm),down=t.players.filter(p=>d.down.has(p.id)&&!p.farm),final=t.players.filter(p=>!p.farm&&!down.includes(p)).concat(promote);if(final.length>31)return alert('一軍は31人までです。降格する選手を指定してください');if(final.filter(p=>p.foreign236).length>4)return alert('外国人一軍登録は4人までです');down.forEach(p=>{p.farm=true;p.manualDown292=true;if(t.return260)delete t.return260[p.id];});promote.forEach(p=>{p.farm=false;delete p.manualDown292;});t.order=ids;t.rotation=rot;t.positions21??={};d.rows.forEach(r=>t.positions21[r.id]=r.pos);config238(t).mode='manual';edit272=null;tap272=null;pick281=null;save();render();};
const render288=render;render=function(){let offsets=new Map();for(let el of document.querySelectorAll('.scroll')){let parent=el.closest('[id]');if(!parent)continue;let list=offsets.get(parent.id)||[];list.push(el.scrollLeft);offsets.set(parent.id,list);}render288();for(let [id,list] of offsets){let parent=$(id);if(!parent)continue;let els=parent.matches('.scroll')?[parent]:[...parent.querySelectorAll('.scroll')].filter(el=>el.closest('[id]')===parent);els.forEach((el,i)=>{if(list[i])el.scrollLeft=list[i];});}};


// v291: bounded save pipeline and cooperative automatic progression.
let saveJob291=null, saveBusy291=false, saveFailed291=false, autoToken291=0;
function fail291(message){saveFailed291=true;stop156();status271(message);autoError156=message;}
async function drain291(){return drainStorage307();}
persist271=function(){if(blocked271){fail291('保存停止：旧データの復元または新規開始を選択してください');return;}let raw;try{s.savedAt271=stamp271=Math.max(Date.now(),stamp271+1);raw=JSON.stringify(s);}catch(e){fail291('保存失敗：データ変換エラー');return;}let local=false;try{localStorage.setItem('baseball-v01',raw);local=true;}catch(e){}if(local){saveFailed291=false;status271('端末内に自動保存済み');return;}if(!db271){fail291('保存不可：自動進行を停止しました。バックアップしてください');return;}saveJob291={raw,stamp:stamp271,local};status271('端末内に保存中…');drain291();};
stop156=function(){autoToken291++;if(auto156!==null)clearTimeout(auto156);auto156=null;};
const tick291=autoTick156;
start156=function(){if(auto156!==null)return;if(saveFailed291){save();if(saveFailed291){status271('保存の再試行中です。完了後にもう一度開始してください');return;}}autoError156='';let token=++autoToken291;let delay=()=>({slow:700,normal:300,fast:120,max:0})[settings234().speed]??300;function schedule(){if(token===autoToken291){const scope=autoScope41113;auto156=setTimeout(()=>scope?scope(run):run(),delay());}}function run(){if(token!==autoToken291)return;if(saveBusy291||saveJob291){schedule();return;}if(saveFailed291){stop156();return;}try{if(checkAuto4214())return;if(mode222==='season'&&s.day>=seasonLength493(s.teams)||mode222==='postoff'&&s.day>=seasonLength493(s.teams)&&postDone340(s)||mode222==='off'&&s.day<seasonLength493(s.teams)){stop156();render();return;}if(s.day===seasonLength493(s.teams)&&!s.offStage&&!postDone340(s)){csAdvance330();}else if(s.day<seasonLength493(s.teams)&&mode222!=='off'){if(settings234().speed==='max')maxBatch353();else advance(1);}else if(s.day===seasonLength493(s.teams)&&s.offStage===5){s.offStage=6;save();render();}else tick291();}catch(e){stop156();autoError156=String(e.message||e);lastError2959=`${s.year}年 ${s.day}試合日 / ${settings234().speed}\n${String(e.stack||e).slice(0,12000)}`;try{render();}catch(_){}return;}if(token===autoToken291)schedule();}schedule();render();};
const off291=offNext;offNext=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===5){s.offStage=6;save();render();return;}return off291();};
// A legacy save already partway through active draft retains completed moves.
const render291=render;render=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===5)s.offStage=6;render291();for(const b of document.querySelectorAll('button')){let a=b.getAttribute('onclick')||'';if(/^(activeDraft|mandatoryActive|active153|submit33)\(/.test(a))b.hidden=true;}for(const e of document.querySelectorAll('summary'))if(e.textContent.includes('FA・現役ドラフト'))e.textContent='FA';};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto156!==null){stop156();save();}});


// v292: explicit registration, no automatic replacement of manual vacancies.
farmSwap=function(id){if(live||auto156!==null)return;let t=s.teams[s.club],p=t.players.find(q=>q.id===id);if(!p)return;if(p.farm){if(p.injury)return alert('故障中の選手は昇格できません');if(t.players.filter(q=>!q.farm).length>=31)return alert('一軍は31人までです');if(p.foreign236&&foreignCount243(t)>=4)return alert('外国人は4人までです');p.farm=false;delete p.manualDown292;}else{p.farm=true;p.manualDown292=true;if(t.return260)delete t.return260[id];if(t.rotation)t.rotation=t.rotation.map(x=>x===id?null:x);if(t.order)t.order=t.order.map(x=>x===id?null:x);}edit272=null;save();render();};
downPit281=function(id){if(edit272?.dirty)return alert('編成を保存または取消してください');let t=s.teams[s.club];t.rotation??=starters249(t).map(p=>p.id);farmSwap(id);};
const draw292=draw272;draw272=function(){draw292();let t=s.teams[s.club],el=$('lineup');if(!el)return;let h=document.createElement('p');h.textContent='一軍登録 '+t.players.filter(p=>!p.farm).length+'/31人';el.prepend(h);};
const render292=render;render=function(){render292();$('usage21')?.remove();let t=s.teams[s.club],el=$('rotation');if(!el)return;let inputs=[...el.querySelectorAll('.pitpick')];if(t.rotation?.length===6)inputs.forEach((x,i)=>{if(t.rotation[i]===null){let o=document.createElement('option');o.value='';o.textContent='空席';x.prepend(o);x.value='';let row=x.parentElement;for(let b of row.querySelectorAll('button[onclick^="downPit281"]'))b.remove();}});let box=document.createElement('div');box.innerHTML='<h3>二軍投手</h3>';for(let p of t.players.filter(p=>p.pos==='投'&&p.farm&&!p.injury)){let r=document.createElement('div');r.innerHTML=`<button onclick="farmSwap(${p.id})">昇格</button> <button onclick="detail(${p.id})">${escape252(p.name)}</button> ${ability281(p)}`;paint273(r.children[1],p);box.append(r);}el.append(box);for(let b of document.querySelectorAll('button[onclick^="detail("]')){let id=Number(b.getAttribute('onclick').match(/detail\((\d+)\)/)?.[1]);let p=s.teams.flatMap(t=>t.players).find(p=>p.id===id);if(p)paint273(b,p);}};
const advance292=advance;advance=function(n){let t=s.teams[s.club];if(n>0&&auto156===null&&(t.rotation?.includes(null)||t.order?.includes(null)||t.players.filter(p=>!p.farm&&!p.injury&&p.pos==='投').length<6||t.players.filter(p=>!p.farm&&!p.injury&&p.pos!=='投').length<9)){if(auto156!==null)stop156();alert('一軍編成の空席・必要人数を確認してください');return;}return advance292(n);};

function aiBullpen294(t){if(t===s.teams[s.club])return;let starters=new Set(starters249(t).map(p=>p.id));let pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury&&!starters.has(p.id));let score=p=>p.a[1]*.30+p.a[3]*.35+p.a[4]*.35+(aptitude21(p).relief||0)*.15;pool.sort((a,b)=>score(b)-score(a));t.bullpen284={};for(let [i,r] of ['closer','setup','seven'].entries())if(pool[i])t.bullpen284[pool[i].id]=r;}
// v295: persistent FA preferences and roster counts.
function weights295(p){if(p.faWeights295)return p.faWeights295;let keys=['年俸','出場機会','優勝','契約年数','愛着'],raw=keys.map(()=>10+rand(41)),sum=raw.reduce((a,b)=>a+b,0),v=raw.map(x=>Math.floor(x*100/sum));v[0]+=100-v.reduce((a,b)=>a+b,0);return p.faWeights295=Object.fromEntries(keys.map((k,i)=>[k,v[i]]));}
function score295(p,f,o){let t=s.teams[o.i],w=weights295(p),peers=t.players.filter(q=>q.pos===p.pos&&q!==p),better=peers.filter(q=>draftScore(t,q)>draftScore(t,p)).length;return (w['年俸']*Math.min(2,o.salary/Math.max(1,p.salary))+w['出場機会']*(1.5/(1+better*.25))+w['優勝']*(.5+(t.w||0)/Math.max(1,(t.w||0)+(t.l||0)))+w['契約年数']*Math.min(1.5,.6+o.years*.15)+w['愛着']*(o.i===f.team?1.15:.65));}
const autoFA295=autoFA21;autoFA21=function(){autoFA295();let d=state277();for(let f of s.faPool||[]){let q=d.entries[f.id],p=s.teams[f.team].players.find(p=>p.id===f.id);if(f.team===s.club&&p&&q?.status277==='open')q.own={i:s.club,salary:Math.ceil(p.salary*1.15),years:2};}};
const render295=render;render=function(){render295();let t=s.teams[s.club];for(let id of ['marketPanel','offBody32']){let el=$(id);if(!el)continue;el.querySelector('.count295')?.remove();let h=document.createElement('div');h.className='count295';h.style.cssText='position:sticky;top:0;z-index:3;background:#18354e;color:white;padding:8px;border-radius:6px';h.textContent=`所属 ${t.players.length}/70人　空き ${Math.max(0,70-t.players.length)}人`;el.prepend(h);}for(let b of document.querySelectorAll('button[onclick^="signFree("],button[onclick^="sign239("]')){let id=+b.getAttribute('onclick').match(/\((\d+)\)/)?.[1],p=(s.freeAgents||[]).find(q=>q.id===id);if(p&&!b.previousElementSibling?.classList.contains('last295')){let a=document.createElement('span');a.className='last295';a.textContent=' 最終所属：'+(p.lastTeam293||'不明')+' ';b.before(a);}}};

// v296: record decoration on direct view changes as well as full renders.
function recordPaint296(root){if(!root)return;let byId=new Map(),byName=new Map();let add=p=>{if(!p||!p.name||!p.pos)return;if(p.id!=null&&!byId.has(p.id))byId.set(p.id,p);let a=byName.get(p.name);if(!a)byName.set(p.name,p);else if(a.id!==p.id)byName.set(p.name,{ambiguous:true});};for(let t of s.teams)for(let p of t.players)add(p);for(let p of s.retired||[])add(p);for(let y of s.history||[])for(let t of y.teams||[])for(let p of t.players||[])add(p);for(let el of root.querySelectorAll('button,td')){if(el.children.length)continue;let id=el.getAttribute('onclick')?.match(/(?:recordDetail|detail|profileFrom242)\((\d+)\)/),name=el.textContent.trim().replace(/ (勝|敗|S|H)$/,'');let p=id?byId.get(+id[1]):byName.get(name);if(p&&!p.ambiguous){el.classList.remove('name264','pitch264','catch264','in264','out264');paint273(el,p);}}}
const records296=renderRecords;renderRecords=function(){records296();recordPaint296($('recordTable'));};
const farm296=farmView286;farmView286=function(){farm296();recordPaint296($('farmRecords283'));};
const result296=result266;result266=function(){result296();let el=$('result266');if(!el)return;let outer=el.closest('details');if(outer)outer.open=true;for(let d of el.querySelectorAll('details'))d.open=!d.querySelector('summary')?.textContent.includes('打席別');recordPaint296(el);};
const render296=render;render=function(){render296();for(let id of ['recordTable','clubRecords246','farmRecords283','result266'])recordPaint296($(id));};


// v298: lossless compressed IndexedDB saves, backward-compatible reads.
const write298=write271;write271=async function(raw){return write298(await encode298(raw));};
const read298=read271;read271=async function(){let value=await read298();try{return await decode298(value);}catch(e){return "UNREADABLE_SAVE";}};
// Prefer asynchronous storage when available, avoiding repeated synchronous localStorage writes.
persist271=persistStorage307;

const tick2910=autoTick156;autoTick156=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===5){offNext();return;}return tick2910();};

const score2917=draftScore;draftScore=function(t,p){let v=score2917(t,p);if(s.offStage!==3||!s.draft||!s.draft.pool.includes(p)|| (t===s.teams[s.club]&&auto156===null))return v;let n=t.players.filter(q=>q.pos==='投').length;return v+(p.pos==='投'?Math.max(0,28-n)*5-Math.max(0,n-32)*5:0);};
const career2917=career264;career264=function(reason){career2917(reason);if(!s?.teams)return;let ids=new Set((s.draft?.log32||[]).filter(e=>e.result==='指名').map(e=>e.id));for(let t of s.teams)for(let p of t.players){let c=s.career264[p.id];if(c&&!c.entryAbility2917&&ids.has(p.id))c.entryAbility2917=[...p.a];}};

// v2918: atomic previous-save retention and validated recovery.
write271=writeStorage307;
read271=readStorage307;
document.addEventListener('pagehide',()=>{if(auto156!==null)stop156();});

// v2919: preserve valid fallback after recovery and retry transient writes.
let recovered2919=false;
const read2919=read271;
read271=async function(){recovered2919=false;let raw=await read2919();if(raw&&raw!=='UNREADABLE_SAVE'){let current=await new Promise((resolve,reject)=>{let r=db271.transaction('world','readonly').objectStore('world').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});try{recovered2919=!valid(JSON.parse(await decode298(current)));}catch(e){recovered2919=true;}}return raw;};
write271=async function(raw){let value=await encode298(raw);for(let attempt=0;attempt<3;attempt++){try{await new Promise((resolve,reject)=>{let tx=db271.transaction('world','readwrite'),store=tx.objectStore('world'),r=store.get('current');let cause=null;r.onsuccess=()=>{try{if(!recovered2919&&r.result!=null)store.put(r.result,'previous');store.put(value,'current');}catch(e){cause=e;try{tx.abort();}catch(_){reject(e);}}};tx.oncomplete=()=>resolve();tx.onerror=e=>{if(!cause)cause=e.target?.error||tx.error;};tx.onabort=()=>reject(cause||tx.error||Error('保存失敗'));});recovered2919=false;return;}catch(e){if(attempt===2||e.name==='QuotaExceededError')throw e;await new Promise(r=>setTimeout(r,150*(attempt+1)));}}};
// v2920: throttle expensive full renders during automatic regular-season play.
const fullRender2920=render;
let lastRender2920=0, deferredRender2920=false;
render=function(){
 const now=Date.now();
 if(auto156!==null && s.day>0 && s.day<seasonLength493(s.teams) && now-lastRender2920<650){
  deferredRender2920=true;
  const el=$('status');if(el)el.textContent=`${s.year}年 / ${s.day} / ${seasonLength493(s.teams)} 試合日 · ${s.teams[s.club].name}`;
  return;
 }
 fullRender2920();lastRender2920=Date.now();deferredRender2920=false;
};
const stop2920=stop156;
stop156=function(){stop2920();if(deferredRender2920){deferredRender2920=false;queueMicrotask(()=>{if(auto156===null)render();});}};
function move2922(id){if(edit272?.dirty){alert('編成の変更を保存または取消してから登録を変更してください');return;}farmSwap(id);}
const draw2922=draw272;draw272=function(){draw2922();let e=$('lineup'),t=s.teams[s.club];if(!e)return;let n=t.players.filter(p=>p.pos!=='投'),a=n.filter(p=>!p.farm).length;let h=document.createElement('p');h.textContent=`野手：一軍 ${a}人 / 二軍 ${n.length-a}人 / 所属 ${n.length}人`;e.prepend(h);};
const render2922=render;render=function(){render2922();let e=$('rotation'),t=s.teams[s.club];if(!e)return;e.querySelector('.count2922')?.remove();let n=t.players.filter(p=>p.pos==='投'),a=n.filter(p=>!p.farm).length;let h=document.createElement('div');h.className='count2922';h.textContent=`投手：一軍 ${a}人 / 二軍 ${n.length-a}人 / 所属 ${n.length}人`;e.prepend(h);};

// v2923: own-team injury transactions are separate from manual registration.
function injuryRoster2923(t,automatic){
 if(!automatic)return;
 t.return260??={};
 for(const p of t.players){
  if(p.injury>10&&!p.farm){
   p.farm=true;
   const pool=t.players.filter(q=>q!==p&&q.farm&&!q.injury&&!q.manualDown292&&(q.pos==='投')===(p.pos==='投')&&(!q.foreign236||foreignCount243(t)<4));
   pool.sort((a,b)=>Number(fit258(b,p.pos))-Number(fit258(a,p.pos))||score260(b)-score260(a));
   const q=pool[0];if(q&&t.players.filter(x=>!x.farm).length<31)q.farm=false;
   t.return260[p.id]=q&&!q.farm?q.id:null;
   event234(p,t,`故障で二軍へ（残り${p.injury}日）`,'injury');
  }
 }
 for(const p of t.players){
  if(p.injury||p.manualDown292||!Object.hasOwn(t.return260,p.id))continue;
  if(!p.farm){delete t.return260[p.id];continue;}
  const q=t.players.find(x=>x.id===t.return260[p.id]&&!x.farm&&!x.manualDown292);
  if(p.foreign236&&foreignCount243(t)>=4&&!q?.foreign236)continue;
  if(t.players.filter(x=>!x.farm).length>=31&&!q)continue;
  if(q&&t.players.filter(x=>!x.farm).length>=31)q.farm=true;p.farm=false;delete t.return260[p.id];
 }
}
const farm2923=farmDay;farmDay=function(){farm2923();if(auto156!==null)roster2941(s.teams[s.club]);s.teams.forEach(cap281);};
// Prefer eligible, higher-ability replacements, keeping healthy fixed starters.
const choose2923=choose258;choose258=function(t,base,opp,roster){
 if(t!==s.teams[s.club])return choose2923(t,base,opp,roster);
 const ids=wanted258(t,opp),slots=plan258(t,opp),pool=roster.filter(p=>p.pos!=='投'&&!p.farm&&!p.injury);
 if(pool.length<9)return choose2923(t,base,opp,roster);
 const line=Array(9).fill(null),used=new Set(),c=config238(t);
 for(let i=0;i<9;i++){const p=pool.find(q=>q.id===ids[i]);if(p&&!used.has(p.id)&&(c.mode==='manual'||ids===c.left||c.fixed.includes(p.id))){line[i]=p;used.add(p.id);}}
 for(let i=0;i<9;i++)if(!line[i]){const p=pool.filter(q=>!used.has(q.id)).sort((a,b)=>Number(fit258(b,slots[i]))-Number(fit258(a,slots[i]))||score260(b)-score260(a))[0];line[i]=p;used.add(p.id);}
 return line;
};
// Keep the pitcher total outside the regenerated rotation content.
const render2923=render;render=function(){render2923();const e=$('rotation'),t=s.teams[s.club];if(!e)return;let h=$('pitchCount2923');if(!h){h=document.createElement('p');h.id='pitchCount2923';e.before(h);}const ps=t.players.filter(p=>p.pos==='投'),first=ps.filter(p=>!p.farm);h.textContent=`投手 一軍合計 ${first.length}人（健康 ${first.filter(p=>!p.injury).length}人） / 二軍 ${ps.length-first.length}人 / 所属 ${ps.length}人`;
 for(const b of e.querySelectorAll('button[onclick^="detail("]')){const p=ps.find(q=>q.id===+b.getAttribute('onclick').match(/\d+/)?.[0]);if(p&&p.injury&&!b.textContent.includes('故障'))b.textContent+=` 故障 残り${p.injury}日`;}
 e.querySelector('.injured2923')?.remove();const box=document.createElement('div');box.className='injured2923';const injured=ps.filter(p=>p.injury);if(injured.length){box.innerHTML='<h3>故障中の投手</h3>'+injured.map(p=>`<div>${escape252(p.name)} ${p.age}歳 ${p.farm?'二軍':'一軍控え'} <strong>故障 残り${p.injury}日</strong> ${p.farm?'':`<button onclick="farmSwap(${p.id})">降格</button>`}</div>`).join('');e.append(box);}
};


// v2924: complete pitcher registration controls and counts.
const render2924=render;
render=function(){render2924();const e=$('rotation'),t=s.teams[s.club];if(!e||!t)return;
 const ps=t.players.filter(p=>p.pos==='投'),first=ps.filter(p=>!p.farm),total=t.players.filter(p=>!p.farm).length;
 $('pitchCount2923')?.remove();e.querySelector('.count2922')?.remove();e.querySelector('.count2924')?.remove();
 const h=document.createElement('div');h.className='count2924';h.style.cssText='padding:8px;font-weight:bold;border:1px solid #888;border-radius:6px';h.textContent=`一軍全体 ${total}/31人（野手 ${total-first.length}人・投手 ${first.length}人）｜投手 一軍 ${first.length}人 / 二軍 ${ps.length-first.length}人 / 所属 ${ps.length}人`;e.prepend(h);
 for(const b of e.querySelectorAll('button[onclick^="detail("]')){const p=ps.find(q=>q.id===+b.getAttribute('onclick').match(/\d+/)?.[0]);if(!p)continue;if(!b.textContent.includes('歳'))b.textContent+=' '+p.age+'歳';if(!p.farm&&b.closest('#bullpen284')){const row=b.parentElement;if(!row.querySelector('.down2924')){const d=document.createElement('button');d.className='down2924';d.textContent='降格';d.onclick=()=>move2922(p.id);b.after(d);}}}
 for(const x of e.querySelectorAll('select.pitpick')){for(const o of Array.from(x.options||[])){const p=ps.find(q=>q.id===+o.value);if(p&&!o.textContent.includes('歳'))o.textContent+=' '+p.age+'歳';}}
};


// v2927: supplementary rookie selection for automated clubs below five signings.
const finish2927=finish32;
finish32=function(){
 const d=s.draft;
 for(let i of d.order32){
  if(i===s.club&&auto156===null)continue;
  const t=s.teams[i];let n=d.log32.filter(e=>e.team===i&&e.result==='指名').length;
  while(n<5&&t.players.length<draftCap2952(i)){
   const p=d.pool.filter(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i)&&!s.teams.some(u=>u.players.some(q=>q.id===p.id))).sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];
   if(!p)break;
   d.used.push(p.id);p.farm=true;p.proEntry=s.year+1;t.players.push(p);n++;
   d.log32.push({round:Math.min(10,Math.max(1,d.round)),team:i,name:p.name,pos:p.pos,id:p.id,mark:p.mark||'',result:'指名',supplement2927:true});
   d.news.push(t.name+'：'+p.name+' 追加指名（入団合意）');
  }
  if(n<5)d.news.push(t.name+'：新人'+n+'人（登録枠・候補不足）');
 }
 finish2927();career264('新人ドラフト');
};


// v2929: prepare legal emergency registrations before an automatic game.
function prepare2929(t){
 for(const [pitch,min] of [[true,6],[false,9]]){
  const same=p=>(p.pos==='投')===pitch;
  while(t.players.filter(p=>same(p)&&!p.farm&&!p.injury).length<min){
   const q=t.players.filter(p=>same(p)&&p.farm&&!p.injury&&!p.manualDown292&&(!p.foreign236||foreignCount243(t)<4)).sort((a,b)=>score260(b)-score260(a))[0];
   if(!q)throw Error('自動進行停止：健康な'+(pitch?'投手':'野手')+'が不足（手動降格選手は除外）');
   if(t.players.filter(p=>!p.farm).length>=31){
    const down=t.players.filter(p=>same(p)&&!p.farm&&p.injury>10).sort((a,b)=>b.injury-a.injury)[0];
    if(!down)throw Error('自動進行停止：一軍31人のため代理選手を登録できません');
    down.farm=true;t.return260??={};t.return260[down.id]=q.id;
   }
   q.farm=false;
  }
 }
}
const advance2929=advance;
advance=function(n){if(n>0&&auto156!==null){prepare2929(s.teams[s.club]);}return advance2929(n);};
// Throttle the entire render chain, including later roster panels.
const render2929=render;
render=function(){if(auto156!==null&&s.day>0&&s.day<seasonLength493(s.teams)&&Date.now()-lastRender2920<650){deferredRender2920=true;const e=$('status');if(e)e.textContent=`${s.year}年 / ${s.day} / ${seasonLength493(s.teams)} 試合日 · ${s.teams[s.club].name}`;return;}return render2929();};


// v2931: expanded domestic names and ID-aware position colors.
for(const n of `佐藤 鈴木 高橋 田中 伊藤 渡辺 山田 中村 加藤 吉田 山口 松本 井上 木村 林 清水 山崎 森 池田 橋本 阿部 石川 前田 藤田 後藤 岡田 長谷川 村上 近藤 石井 坂本 遠藤 青木 藤井 西村 福田 太田 三浦 藤原 岡本 松田 中川 中野 原 小野 田村 竹内 金子 和田 中山 石田 上田 森田 原田 柴田 酒井 工藤 横山 宮崎 宮本 内田 高木 安藤 島田 谷口 大野 丸山 今井 河野 藤本 武田 杉山 増田 小島 平野 菅原 久保 松井 千葉 岩崎 桜井 木下 野口 松尾 菊地 佐野 大塚 杉本 新井 古川 浜田 市川 水野 小松 島崎 大西 川口 北村 吉川 高田 西田 五十嵐 川崎 本田 東 辻 山内 安田 中田 平田 川上 飯田 樋口 土屋 関 吉村 岩田 永井 服部 福島 秋山 矢野 田口 森本 馬場 松岡 辻本 北畠 奥村 植田 三宅 妹尾 真鍋 十河 古賀 江藤 甲斐 日高 比嘉 仲村渠 喜屋武 具志堅 島袋 知念 金城 新垣 上原 宮城 大城 玉城 平良 宮里 仲宗根 伊波 屋良 与那嶺 照屋 安里 赤嶺 嘉数 我那覇 譜久村 瑞慶覧 渡嘉敷 仲間 又吉 名嘉 伊礼 砂川 下地 池間 友利 仲里 国吉 山入端 津波古 諸見里 当間 上江洲 神里 屋比久 葛西 小比類巻 根岸 小暮 鷲塚 堀田 塩谷 蝦名 一戸 二戸 三戸 四戸 八戸 田名部 種市 苫米地 舘 花田 成田 奈良岡 船木 長内 福士 鳴海 小笠原 小田島 及川 千田 菊池 熊谷 阿久津 大槻 遊佐 佐々木 小山 横田 芳賀 結城 相馬 齋藤 大友 今野 庄司 安達 保科 須藤 須田 星野 栗原 斎木 深谷 磯部 駒井 鳥居 榊原 伴 加納 鵜飼 可児 丹羽 日比野 各務 武藤 纐纈 土岐 小木曽 市橋 早瀬 鷲見 塚本 牧野 大橋 近江 北川 西川 堀江 中井 乾 秦 角谷 寺田 藤岡 上野 岡村 岡崎 宇野 久米 藤澤 多田 藤沢 片岡 浜口 矢田 三好 越智 河合 宇都宮 曽我部 白石 大賀 国分 石丸 徳永 松浦 井口 溝口 香川 大黒 児玉 黒木 田代 財津 末吉 有馬 川畑 脇田 稲盛 東郷 税所 肥後 上別府 西郷 鶴田 牟田 鬼塚 江口 蒲池 草野 宗 立石 永田 大隈 百武 鍋島 馬渡 犬塚 野田 田尻 椎葉 米良 興梠 首藤 穴井 御手洗 河津 橋口 瀬戸 出口 浦田 中尾 浜崎 岩永 本多 鶴岡 笹川 風間 小柳 笠原 丸田 長井 諸橋 小熊 羽田 矢島 宮下 百瀬 丸子 降旗 赤羽 唐沢 両角 上條 塩原 小穴 窪田 深沢 望月 雨宮 保坂 小俣 古屋 名取 依田 輿石 進藤 瀧本 神保 越田 能登 谷内 砂田 堀内`.split(' '))if(!surn.includes(n))surn.push(n);
for(const n of `悠真 陽翔 湊 樹 朝陽 蒼空 碧 新 律 朔 伊織 凪 柊 瑛太 瑛斗 瑛人 颯 颯真 颯介 颯斗 晴翔 晴人 晴也 晴紀 晴樹 晴斗 晴真 陽太 陽斗 陽真 陽向 陽生 陽希 陽仁 陽輝 悠人 悠介 悠希 悠輝 悠生 悠太 悠翔 悠吾 悠馬 悠也 悠樹 悠成 悠貴 悠平 悠仁 大翔 大和 大地 大樹 大雅 大智 大河 大悟 大成 大晴 大志 大貴 大介 大輔 大祐 大夢 大吾 大毅 健 健介 健吾 健人 健斗 健一 健二 健司 健志 健也 健生 健輔 健悟 健佑 翔太 翔平 翔吾 翔真 翔也 翔斗 翔馬 翔一 翔輝 翔人 翔希 拓也 拓真 拓斗 拓人 拓実 拓哉 拓磨 拓馬 拓郎 拓司 拓輝 拓巳 直人 直哉 直也 直斗 直輝 直紀 直之 直孝 直史 一真 一輝 一成 一馬 一希 一平 一也 一郎 一誠 一斗 一颯 和真 和樹 和希 和輝 和人 和斗 和馬 和成 和宏 和彦 和幸 和志 誠也 誠一 誠司 誠人 誠太 誠吾 修司 修一 修二 修斗 修也 修吾 修太 修介 隆太 隆也 隆一 隆平 隆介 隆之 隆輝 隆成 隆弘 亮太 亮介 亮平 亮輔 亮吾 亮也 涼 涼太 涼介 涼平 涼真 涼也 涼人 涼斗 涼輝 遼 遼太 遼平 遼介 遼真 遼也 遼馬 遼人 航太 航平 航輔 航大 航希 航介 航也 航汰 陸斗 陸人 陸也 陸翔 陸真 陸玖 蒼太 蒼真 蒼介 蒼人 蒼生 蒼士 駿太 駿介 駿平 駿也 駿斗 駿輔 隼 隼太 隼斗 隼也 隼介 隼輔 隼平 龍 龍太 龍也 龍一 龍平 龍之介 竜也 竜太 竜平 竜一 達也 達哉 達樹 達希 達郎 達成 達紀 達人 達彦 智也 智樹 智紀 智哉 智之 智大 智弘 智久 智宏 智輝 智希 智史 智仁 智明 智広 祐介 祐樹 祐太 祐也 祐輔 祐希 祐斗 祐一 祐平 祐人 裕也 裕太 裕樹 裕介 裕貴 裕斗 裕一 裕平 裕紀 裕人 優 優太 優斗 優人 優樹 優希 優也 優輝 優真 優介 優成 優吾 佑樹 佑太 佑介 佑斗 佑真 佑輔 佑也 佑人 佑希 慎也 慎吾 慎太郎 慎一 慎平 慎之介 慎介 慎二 信也 信吾 信一 信介 信太郎 信之 信宏 信彦 浩二 浩一 浩介 浩平 浩太 浩樹 浩也 浩輔 浩司 浩之 康太 康平 康介 康輔 康弘 康之 康成 康也 康樹 康司 雅人 雅也 雅樹 雅彦 雅之 雅弘 雅史 雅紀 雅貴 雅斗 尚人 尚也 尚樹 尚輝 尚之 尚紀 尚吾 尚大 圭 圭太 圭介 圭吾 圭一 圭佑 圭祐 圭人 啓太 啓介 啓吾 啓一 啓輔 啓祐 啓人 啓斗 啓也 貴大 貴之 貴也 貴弘 貴史 貴裕 貴紀 貴樹 貴人 貴明 拓海 海斗 海翔 海人 海里 海音 海輝 海成 海晴 海都 奏 奏太 奏斗 奏人 奏真 奏汰 奏介 奏大 湊斗 湊人 湊太 湊介 湊翔 湊真 湊也 颯汰 颯大 颯人 颯翔 颯希 颯輝 颯生 颯吾 仁 仁志 仁也 仁太 仁斗 仁人 仁輝 仁成 旭 旭陽 旭人 旭斗 旭輝 旭太 光 光太 光輝 光希 光一 光平 光也 光人 光樹 光紀 光佑 光太郎 輝 輝人 輝也 輝一 輝斗 輝太 輝希 輝明 輝樹 輝彦 翼 翼斗 翼人 翼太 翼希 翼也 翼輝 碧斗 碧人 碧太 碧海 碧翔 碧生 碧真 碧也 碧輝 玲 玲央 玲也 玲斗 玲人 玲太 玲真 玲司 玲介 怜 怜央 怜斗 怜人 怜太 怜真 怜也 怜司 怜介 岳 岳人 岳斗 岳太 岳志 岳也 岳輝 岳史 岳大 宗太 宗介 宗一 宗平 宗也 宗樹 宗輝 宗志 宗人 宗佑 宗真 匠 匠真 匠人 匠也 匠海 匠吾 匠太 匠輝 匠平 匠介`.split(' '))if(!given.includes(n))given.push(n);
function uniqueName2931(){const used=new Set(historyLookup3025(s).names);const add=p=>{if(p?.name)used.add(p.name);};for(const t of s.teams)t.players.forEach(add);for(const list of [s.draft?.pool,s.freeAgents,s.retired,Object.values(s.career264||{})])(list||[]).forEach(add);return used;}
const oldProspect2931=prospect;let nameWorld2931=null, namesUsed2931=null;
prospect=function(pos){const p=oldProspect2931(pos);if(nameWorld2931!==s||!namesUsed2931){nameWorld2931=s;namesUsed2931=uniqueName2931();}let n=p.name;for(let i=0;namesUsed2931.has(n)&&i<1000;i++)n=surn[rand(surn.length)]+' '+given[rand(given.length)];if(namesUsed2931.has(n)){outer:for(const a of surn)for(const b of given)if(!namesUsed2931.has(a+' '+b)){n=a+' '+b;break outer;}}p.name=n;namesUsed2931.add(n);return p;};
const palette2931=palette273;palette273=function(p){if(p.pos==='投'&&!p.a&&!p.roleApt248)return ['#e88c9a'];let a=palette2931(p);return a.length?a:p.pos==='投'?['#e88c9a']:[];};
function paintAll2931(root=document){const ids=new Map(),names=new Map();function add(p,id=p?.id){if(!p?.name||!p.pos)return;const key=id==null?'unknown:'+p.name:String(id);if(!ids.has(key))ids.set(key,p);let m=names.get(p.name);if(!m)names.set(p.name,m=new Map());if(!m.has(key))m.set(key,ids.get(key));}for(const t of s.teams)t.players.forEach(p=>add(p));for(const list of [s.draft?.pool,s.freeAgents,s.retired])for(const p of list||[])add(p);for(const p of historicalPlayers2960())add(p);for(const [id,p] of Object.entries(s.career264||{}))add(p,id);for(const el of root.querySelectorAll('button,td,h3')){if(el.children.length)continue;const id=el.getAttribute('onclick')?.match(/(?:recordDetail|detail|profileFrom242)\((\d+)\)/);const m=names.get(el.textContent.trim());const p=id?ids.get(id[1]):m?.size===1?[...m.values()][0]:null;if(p)paint273(el,p);}}
color264=paintAll2931;recordPaint296=paintAll2931;
const render2931=render;render=function(){const r=render2931();if(auto156===null||!deferredRender2920)paintAll2931();return r;};

// v2932: ID-based selection colors and unified pitcher ability presentation.
const ability2932=ability281;
ability281=function(p){return p.pos==='投'?abilityView221(p):ability2932(p);};
function paintSelect2932(el,p){if(!p)return;paint273(el,p);el.style.setProperty('background-color',palette273(p)[0]||'#fff','important');el.style.maxWidth='100%';}
function colors2932(root=document){
 const {byId,byName}=colorIdentity4211();
 const lookup=n=>{const a=byName.get(n);return a?.size===1?byId.get([...a][0]):null;};
 for(const el of root.querySelectorAll('button,td,b,strong,h3,span')){
  if(el.children.length)continue;
  const id=el.getAttribute('onclick')?.match(/(?:recordDetail|detail|profileFrom242)\((\d+)\)/)?.[1];
  const n=el.textContent.trim().replace(/^✓\s*/,'').replace(/\s+(?:\d+歳.*|[投捕一二三遊左中右外](?:\s.*)?|一軍|二軍|年度別成績.*)$/,'');
  const p=id?byId.get(id):lookup(n);if(p){el.classList.remove('name264','pitch264','catch264','in264','out264');paint273(el,p);}
 }
 for(const sel of root.querySelectorAll('select')){
  const h=sel.getAttribute('onchange')||'';
  const input=sel.closest('.row156')?.querySelector('.pitpick');
  if(!input&&!/lineup156|replace251/.test(h)&&!sel.matches('.pitpick,.batpick'))continue;
  for(const o of sel.options){const p=byId.get(o.value);if(p){o.style.backgroundColor=palette273(p)[0]||'#fff';o.style.color='#202020';}}
  paintSelect2932(sel,byId.get(sel.value));
 }
}
const colorBase2932=color264;color264=function(root=document){colorBase2932(root);colors2932(root);};
const recordBase2932=recordPaint296;recordPaint296=function(root=document){recordBase2932(root);colors2932(root);};
function rotationView2932(){const e=$('rotation'),t=s.teams[s.club];if(!e||!t)return;
 for(const input of e.querySelectorAll('.pitpick')){const row=input.parentElement,p=t.players.find(q=>q.id===+input.value);if(!p)continue;
  const sel=row.querySelector('select');if(sel){paintSelect2932(sel,p);for(const o of sel.options){const q=t.players.find(x=>x.id===+o.value);if(q){o.style.backgroundColor=palette273(q)[0]||'#fff';o.textContent=q.name+' '+q.age+'歳';}}}
  const duplicate=[...row.children].filter(x=>x.tagName==='DIV'&&x.style.whiteSpace==='nowrap');
  if(duplicate.length){const last=duplicate.at(-1);const original=[...row.children].find(x=>x.tagName==='DIV'&&x!==last&&x.textContent.includes('球速'));if(original){last.remove();}else{last.style.whiteSpace='normal';last.style.overflowX='visible';}}
 }
 for(const div of e.querySelectorAll('#bullpen284 div'))if(div.style.whiteSpace==='nowrap'){div.style.whiteSpace='normal';div.style.overflowX='visible';}
}
const render2932=render;render=function(){const r=render2932();if(auto156===null||!deferredRender2920){rotationView2932();colors2932();}return r;};

// v2933: display-only improvements, plus free-agent eligibility.
function aptView2933(p){const a=p.roleApt248||apt248(p);return '<div class="apt2933" style="white-space:normal;margin:4px 0">適性：'+[['starter','先発'],['relief','中継ぎ'],['closer','抑え']].map(([k,n])=>n+' '+(a[k]>0?rankBadge(a[k]):'なし')).join('　')+'</div>';}
function name2933(p){const el=document.createElement('span');el.textContent=p.name;paint273(el,p);return el;}
function freeAllowed2933(p,t){return p&&p.releasedYear===s.year&&p.lastTeam293!==t.name;}
const signFree2933=signFree;signFree=function(id){if(!freeAllowed2933((s.freeAgents||[]).find(p=>p.id===id),s.teams[s.club]))return alert('今年の自球団戦力外選手または期限切れの選手は獲得できません');return signFree2933(id);};
const sign2392933=sign239;sign239=function(id){if(!freeAllowed2933((s.freeAgents||[]).find(p=>p.id===id),s.teams[s.club]))return alert('今年の自球団戦力外選手または期限切れの選手は獲得できません');return sign2392933(id);};
const tradeLists2933=tradeLists268;tradeLists268=function(){tradeLists2933();for(const key of ['give','take']){const e=$(key+'268');if(!e)continue;const t=s.teams[key==='give'?s.club:+$('tradeClub268').value];for(const label of e.querySelectorAll('label')){const input=label.querySelector('input'),p=t?.players.find(q=>q.id===+input?.value);if(!p)continue;label.replaceChildren(input,document.createTextNode(' '),name2933(p),document.createTextNode(` ${p.pos} ${p.age}歳 ${p.salary}万円`));const a=document.createElement('div');a.innerHTML=abilityView221(p)+(p.pos==='投'?aptView2933(p):'');label.append(a);label.style.cssText='display:block;padding:6px;border-bottom:1px solid #ddd';}}};
function views2933(){const t=s.teams[s.club],e=$('rotation');if(e){for(const x of e.querySelectorAll('.apt2933'))x.remove();for(const input of e.querySelectorAll('.pitpick')){const p=t.players.find(q=>q.id===+input.value);if(p)input.parentElement.insertAdjacentHTML('beforeend',aptView2933(p));}for(const b of e.querySelectorAll('button[onclick^="detail("]')){const p=t.players.find(q=>q.id===+b.getAttribute('onclick').match(/\d+/)?.[0]);if(p?.pos==='投'&&!b.parentElement.querySelector('.apt2933'))b.parentElement.insertAdjacentHTML('beforeend',aptView2933(p));}}
for(const b of document.querySelectorAll('button[onclick^="signFree("],button[onclick^="sign239("]')){const p=(s.freeAgents||[]).find(q=>q.id===+b.getAttribute('onclick').match(/\d+/)?.[0]);if(!p)continue;const row=b.parentElement;if(row.querySelector('.free2933'))continue;const info=document.createElement('div');info.className='free2933';info.append(name2933(p),document.createTextNode(` ${p.pos} ${p.age}歳・${p.salary}万円・自由契約年度：${p.releasedYear}年・最終所属：${p.lastTeam293||'不明'}`));const a=document.createElement('div');a.innerHTML=abilityView221(p)+(p.pos==='投'?aptView2933(p):'');info.append(a);row.replaceChildren(info,b);if(!freeAllowed2933(p,t)){b.disabled=true;b.textContent='獲得対象外';}}
for(const x of document.querySelectorAll('.count295'))x.style.position='static';}
const render2933=render;render=function(){const r=render2933();if(auto156===null||!deferredRender2920)views2933();return r;};

// v2934: shared player-name markup, including compound labels and market lists.
function nameHTML2934(p){return `<span data-player2934="${Number(p.id)}" data-pos4197="${escape252(p.pos||'')}">${escape252(p.name)}</span>`;}
const labelBase2934=label154;label154=function(p){return nameHTML2934(p)+labelBase2934(p).slice(p.name.length);};
function paintNames2934(root=document){
 const {byId:ids,byName:names}=colorIdentity4211();
 for(const el of root.querySelectorAll('[data-player2934]')){const p=ids.get(el.dataset.player2934);if(p)paint273(el,p);if(!el.classList.contains('name273')&&el.dataset.pos4197){const k=el.dataset.pos4197,c=k==='投'?'#f7cbd2':k==='捕'?'#9ec8f2':['一','二','三','遊'].includes(k)?'#f5df91':['外','左','中','右'].includes(k)?'#b9e2b0':null;if(c){el.classList.add('name273');el.style.background=c;el.style.color='#202020';}}}
 const unique=[...names].filter(([n,a])=>a.size===1).map(([n,a])=>[n,ids.get([...a][0])]).sort((a,b)=>b[0].length-a[0].length);
 if(!unique.length)return;
 const map=new Map(unique), key=JSON.stringify(unique.map(([n])=>n));
 const re=nameRegex2960?.key===key?nameRegex2960.re:(nameRegex2960={key,re:new RegExp(unique.map(([n])=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g')}).re;
 const walker=document.createTreeWalker(root===document?document.body:root,NodeFilter.SHOW_TEXT);const nodes=[];
 while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement;if(!e||!n.nodeValue.trim()||e.closest('script,style,textarea,input,select,option,.name273,.name264,[data-player2934],.apt2933'))continue;if(!e.closest('summary,td,button,label,p,li,b,strong,h3,h4,small,.row156,#offBody32,#marketPanel'))continue;nodes.push(n);}
 if(textMatch2961.re!==re){textMatch2961={re,cache:new Map()};}
 for(const n of nodes){const str=n.nodeValue;let matches=textMatch2961.cache.get(str);if(!matches){matches=[];re.lastIndex=0;let m;while((m=re.exec(str)))matches.push([m.index,m[0]]);if(textMatch2961.cache.size>=12000)textMatch2961.cache.clear();if(str.length<=512)textMatch2961.cache.set(str,matches);}let last=0,frag=null;for(const [index,name] of matches){const p=map.get(name);if(!p)continue;if(!frag)frag=document.createDocumentFragment();frag.append(document.createTextNode(str.slice(last,index)));const span=document.createElement('span');span.textContent=name;paint273(span,p);frag.append(span);last=index+name.length;}if(frag){frag.append(document.createTextNode(str.slice(last)));n.replaceWith(frag);}}
}
const render2934=render;render=function(){const r=render2934();if(auto156===null||!deferredRender2920)paintNames2934();return r;};

// v2935: repaint independently refreshed news and move history.
const newsBase2935=news246;
news246=function(){newsBase2935();const e=$('topics224');if(e)paintNames2934(e);};
const topicsBase2935=topics224;
topics224=function(){topicsBase2935();const e=$('topics224');if(e)paintNames2934(e);};
const movesBase2935=moves224;
moves224=function(){movesBase2935();const e=$('moves224');if(e)paintNames2934(e);};


// v2936: individual awards in the player statistics tab.
function awardsProfile2936(id){
 const all=awardList225(), rows=all.filter(a=>a.id===id).sort((a,b)=>b.year-a.year), counts={};
 for(const a of rows)counts[a.n]=(counts[a.n]||0)+1;
 return '<section class="awards2936"><h3>タイトル・表彰履歴</h3>'+ (rows.length?'<h4>通算獲得数</h4>'+Object.entries(counts).map(([n,c])=>'<p>'+escape252(n)+' '+c+'回</p>').join('')+'<h4>年度別受賞履歴</h4>'+rows.map(a=>'<p>'+a.year+'年 '+escape252(a.n)+' '+escape252(String(a.value??''))+'</p>').join(''):'<p>受賞記録なし</p>')+'</section>';
}
const detail2936=detail;
detail=function(id){detail2936(id);const e=$('playerDetail');if(e&&profile241.id===id&&profile241.tab==='stats'&&!profile241.farm){e.querySelector('.awards2936')?.remove();const career=e.querySelector('.career264');if(career)career.insertAdjacentHTML('beforebegin',awardsProfile2936(id));else e.insertAdjacentHTML('beforeend',awardsProfile2936(id));}};
profileFrom242=detail;
const record2936=recordDetail;
recordDetail=function(id){record2936(id);const e=$('recordDetail');if(!e)return;for(const h of [...e.querySelectorAll('h3')]){if(!['タイトル履歴','年度別表彰・受賞回数','タイトル通算獲得数'].includes(h.textContent.trim()))continue;let n=h.nextElementSibling;while(n&&n.tagName==='P'){const next=n.nextElementSibling;n.remove();n=next;}h.remove();}if(s.teams.some(t=>t.players.some(p=>p.id===id)))e.insertAdjacentHTML('beforeend',`<button onclick="profile241={id:${id},tab:'stats',farm:false};detail(${id})">選手詳細・タイトル履歴</button>`);else e.insertAdjacentHTML('beforeend',awardsProfile2936(id));};


// v2939: render every award's name by player ID, including past years and field cards.
// Historical records may only retain the main position; use richer current data only
// when the recorded position matches, otherwise show the recorded position's color.
function awardName2939(a,p){
 if(!p)p=awardYears225().find(y=>y.year===a.year)?.teams.flatMap(t=>t.players).find(q=>q.id===a.id);
 if(!p)return escape252(a.name);
 const current=s.teams.flatMap(t=>t.players).find(q=>q.id===a.id&&q.pos===p.pos);
 const colors=palette273(current||p);
 const background=colors.length===1?colors[0]:colors.length>1?'linear-gradient(90deg,'+colors.map((c,i)=>c+' '+100*i/colors.length+'%, '+c+' '+100*(i+1)/colors.length+'%').join(',')+')':'transparent';
 return `<span class="name273 awardname2939" style="background:${background};color:#202020">${escape252(a.name)}</span>`;
}

// v2940: display the existing development peak, without changing growth formulas.
function growthProfile423(p){const d=p.dev;if(!d||!Number.isFinite(d.peak))return null;if(!d.profile423){const u=((Math.imul(Number(p.id)||1,2654435761)>>>0)%1000)/1000;d.profile423=d.peak<=27?(u<.25?'超早熟型':'早熟型'):d.peak<=30?(u<.18?'持続型':u<.36?'波型':'普通型'):(u<.22?'大器晩成型':'晩成型');}return d.profile423;}
function growthType2940(p){return growthProfile423(p)||'未判明';}
function growthFactor423(p,age){switch(growthProfile423(p)){case '超早熟型':return age<23?1.22:age<27?.85:.65;case '早熟型':return age<25?1.10:.92;case '持続型':return age<25?.88:1.05;case '波型':return 1+.25*Math.sin((age-18)*2.1+(Number(p.id)||0)%7);case '大器晩成型':return age<25?.65:age<29?.95:1.15;case '晩成型':return age<25?.85:1.03;default:return 1;}}
// 4.2.4: deterministic individual plateau, preserving saved peak, cap and raw abilities.
function growthCurve424(p,age){
 const d=p.dev,type=growthProfile423(p),u=((Math.imul((Number(p.id)||1)^0x51ed270b,1597334677)>>>0)%1000)/999;
 const profiles={'超早熟型':[.5,1.15,1.12],'早熟型':[1,1.05,1.05],'普通型':[1.5,1,1],'持続型':[3,.85,.85],'波型':[1.5,1,1],'晩成型':[.8,.88,1.12],'大器晩成型':[.3,.82,1.22]};
 const [hold,scale,wear]=profiles[type]||profiles['普通型'];
 const plateau=hold+u*1.5,delta=age-d.peak;
 const gain=(delta<0?.012+Math.min(7,-delta)*.003: .012*Math.max(0,1-delta/(plateau+1)))*scale*growthFactor423(p,age)*Math.max(0,Math.min(1,(39-age)/5));
 const physical=(Math.max(0,delta-plateau)*.009+Math.max(0,age-31)*.0035+Math.max(0,age-37)*.004)*wear;
 const technical=(Math.max(0,delta-plateau-1.5)*.0055+Math.max(0,age-34)*.0025+Math.max(0,age-39)*.003)*wear;
 return {gain,physical,technical};
}

const detail2940=detail;detail=function(id){detail2940(id);const e=$('playerDetail'),p=s.teams.flatMap(t=>t.players).find(q=>q.id===id);if(!e||!p||profile241.tab!=='ability')return;e.querySelector('.growth2940')?.remove();const h=e.querySelector('h3');if(h){const d=document.createElement('p');d.className='growth2940';d.textContent='成長タイプ：'+growthType2940(p);h.after(d);}};profileFrom242=detail;


// v2941: stable assignments and injury transactions.
function locks2941(t){return t.locks2941??=[];}
function protected2941(t,p){return fixed260(t,p)||locks2941(t).includes(p.id);}
function roster2941(t){
 const count=()=>t.players.filter(p=>!p.farm).length;
 const eligible=p=>p.farm&&!p.injury&&!p.manualDown292&&(!p.foreign236||foreignCount243(t)<4);
 const choose=p=>t.players.filter(q=>eligible(q)&&(q.pos==='投')===(p.pos==='投')).sort((a,b)=>Number(fit258(b,p.pos))-Number(fit258(a,p.pos))||score260(b)-score260(a))[0]||t.players.filter(eligible).sort((a,b)=>score260(b)-score260(a))[0];
 t.return260??={};
 for(const p of t.players.filter(p=>!p.farm&&p.injury>10)){p.farm=true;const q=choose(p);if(q&&count()<31)q.farm=false;t.return260[p.id]=q?.id??null;}
 for(const [id,r] of Object.entries(t.return260)){
  const p=t.players.find(q=>q.id===+id);if(!p||p.manualDown292){delete t.return260[id];continue;}
  if(p.injury)continue;if(!p.farm){delete t.return260[id];continue;}
  const candidates=t.players.filter(q=>!q.farm&&!protected2941(t,q)&&(!p.foreign236||foreignCount243(t)<4||q.foreign236));
  const q=candidates.find(q=>q.id===r)||candidates.filter(q=>(q.pos==='投')===(p.pos==='投')).sort((a,b)=>score260(a)-score260(b))[0];
  if(count()>=31||p.foreign236&&foreignCount243(t)>=4){if(!q)continue;q.farm=true;}
  p.farm=false;delete t.return260[id];
 }
 while(count()<31){const q=t.players.filter(eligible).sort((a,b)=>score260(b)-score260(a))[0];if(!q)break;q.farm=false;}
}
const starters2941=starters249;starters249=function(t){if(t!==s.teams[s.club])return starters2941(t);const pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),ids=t.rotation||[],locked=locks2941(t),reserved=new Set(ids),used=new Set();let slots=Array.from({length:6},(_,i)=>pool.find(p=>p.id===ids[i]));for(const p of slots)if(p)used.add(p.id);for(let i=0;i<6;i++)if(!slots[i]){const p=pool.filter(p=>!used.has(p.id)&&!reserved.has(p.id)&&!locked.includes(p.id)).sort((a,b)=>aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0]||pool.find(p=>!used.has(p.id)&&!reserved.has(p.id));if(p){slots[i]=p;used.add(p.id);}}return slots.filter(Boolean);};
const role2941=role284;role284=function(t,p){if(t===s.teams[s.club]){for(const [id,r] of Object.entries(t.return260||{})){if(r===p.id&&locks2941(t).includes(+id)){const original=t.players.find(q=>q.id===+id);if(original&&t.bullpen284?.[id])return t.bullpen284[id];}}}return role2941(t,p);};
function toggle2941(id,on){if(auto156!==null||live)return;const t=s.teams[s.club];t.locks2941=locks2941(t).filter(x=>x!==id);if(on)t.locks2941.push(id);save();}
function saw2941(p){const ratios=[(p.g||0)/25,(p.w||0)/15,(p.cg275||0)/10,(p.pk||0)/150,(metricValue(p,'wp')||0)/.6,(p.outs||0)/600,2.5/Math.max(.01,metricValue(p,'era')??99)];const count=ratios.filter(x=>x>=1).length,near=ratios.filter(x=>x>=.8).length;if(count<3||count<5&&near<6)return null;return {count,score:ratios.reduce((a,x)=>a+Math.min(1.3,x),0)+count*.12};}


// v2942: visible inline controls and a single own-team roster transaction.
function protected2942(t,p){return !p.manualDown292&&(fixed260(t,p)||locks2941(t).includes(p.id));}
roster2941=function(t){
 const count=()=>t.players.filter(p=>!p.farm).length;
 const eligible=p=>p.farm&&!p.injury&&!p.manualDown292&&(!p.foreign236||foreignCount243(t)<4);
 const same=(a,b)=>(a.pos==='投')===(b.pos==='投');
 const best=(p)=>t.players.filter(q=>eligible(q)&&same(p,q)).sort((a,b)=>Number(fit258(b,p.pos))-Number(fit258(a,p.pos))||score260(b)-score260(a))[0];
 t.return260??={};
 for(const p of t.players.filter(p=>!p.farm&&p.injury>10)){p.farm=true;const q=best(p);if(q&&count()<31)q.farm=false;t.return260[p.id]=q?.id??null;}
 for(const [id,r] of Object.entries(t.return260)){
  const p=t.players.find(q=>q.id===+id);if(!p||p.manualDown292||!p.farm){delete t.return260[id];continue;}if(p.injury)continue;
  const candidates=t.players.filter(q=>!q.farm&&!protected2942(t,q)&&same(p,q)&&(!p.foreign236||foreignCount243(t)<4||q.foreign236));
  const q=candidates.find(q=>q.id===r)||candidates.sort((a,b)=>score260(a)-score260(b))[0];
  if(count()>=31||p.foreign236&&foreignCount243(t)>=4){if(!q)continue;q.farm=true;}
  p.farm=false;delete t.return260[id];
 }
 while(count()<31){const q=t.players.filter(eligible).sort((a,b)=>score260(b)-score260(a))[0];if(!q)break;q.farm=false;}
 if(s.day%7===0){const assigned=new Set(Object.values(t.return260));for(const pos of ['捕','一','二','三','遊','左','中','右','外','投']){const down=t.players.filter(p=>!p.farm&&!p.injury&&p.pos===pos&&!protected2942(t,p)&&!assigned.has(p.id)&&!(t.rotation||[]).includes(p.id)).sort((a,b)=>score260(a)-score260(b))[0];const up=t.players.filter(p=>eligible(p)&&p.pos===pos).sort((a,b)=>score260(b)-score260(a))[0];if(down&&up&&score260(up)>=score260(down)+8){down.farm=true;up.farm=false;}}}
};
const advance2942=advance;advance=function(n){if(n>0&&auto156!==null)roster2941(s.teams[s.club]);return advance2942(n);};
function lockUI2942(){const e=$('rotation'),t=s?.teams?.[s.club];if(!e||!t)return;
 for(const x of e.querySelectorAll('.lock2942'))x.remove();
 const add=(row,id)=>{const p=t.players.find(q=>q.id===id);if(!p||p.pos!=='投'||row.querySelector('.lock2942'))return;const label=document.createElement('label');label.className='lock2942';label.style.cssText='display:inline-flex;align-items:center;gap:6px;padding:6px;margin:3px;border:1px solid #8798a5;border-radius:6px';const input=document.createElement('input');input.type='checkbox';input.checked=locks2941(t).includes(id);input.disabled=auto156!==null;input.addEventListener('change',()=>toggle2941(id,input.checked));label.append(input,document.createTextNode('起用固定'));row.append(label);};
 for(const x of e.querySelectorAll('.pitpick'))add(x.parentElement,+x.value);
 for(const x of e.querySelectorAll('#bullpen284 button[onclick^="detail("]'))add(x.parentElement,+x.getAttribute('onclick').match(/\d+/)?.[0]);
 const panel=document.createElement('div');panel.className='lock2942';panel.innerHTML='<h3>投手固定設定（先発・中継ぎ・抑え）</h3><p>故障時のみ代理起用。固定解除はチェックを外す。</p>';for(const p of t.players.filter(p=>p.pos==='投'&&(!p.farm||locks2941(t).includes(p.id)))){const row=document.createElement('div');row.textContent=p.name+' '+((t.rotation||[]).includes(p.id)?'先発':labels284[role284(t,p)]||'中継ぎ')+' ';add(row,p.id);panel.append(row);}e.prepend(panel);
}
const render2942=render;render=function(){const r=render2942();if(auto156===null||!deferredRender2920)lockUI2942();return r;};
const tab2942=tab;tab=function(i){const r=tab2942(i);lockUI2942();return r;};


// v2943: persist the displayed rotation when locking or assigning relief.
function captureRotation2943(t){
 const ids=[...document.querySelectorAll('#rotation .pitpick')].map(x=>Number(x.value));
 if(ids.length===6&&new Set(ids).size===6&&ids.every(id=>t.players.some(p=>p.id===id&&p.pos==='投')))t.rotation=ids;
 else if(!t.rotation?.length)t.rotation=starters249(t).map(p=>p.id);
}
const toggleBase2943=toggle2941;
toggle2941=function(id,on){if(live||auto156!==null)return;const t=s.teams[s.club];if(on)captureRotation2943(t);toggleBase2943(id,on);lockUI2942();};
const assignBase2943=assign284;
assign284=function(id,r){if(live||auto156!==null)return;const t=s.teams[s.club];captureRotation2943(t);const locked=locks2941(t);if(t.rotation.includes(id)||locked.includes(id)&&role284(t,t.players.find(p=>p.id===id))!==r||['seven','setup','closer'].includes(r)&&Object.entries(t.bullpen284||{}).some(([k,v])=>+k!==id&&v===r&&locked.includes(+k))){alert('固定選手の役割を変更する場合は、先に固定を解除し、先発とリリーフの編成を確認してください。');render();return;}return assignBase2943(id,r);};
const starterBase2943=starters249;
starters249=function(t){if(t!==s.teams[s.club]||!t.rotation?.length)return starterBase2943(t);const pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),ids=t.rotation,used=new Set(),reserved=new Set(ids),locked=locks2941(t);const slots=Array.from({length:6},(_,i)=>pool.find(p=>p.id===ids[i]));for(const p of slots)if(p)used.add(p.id);for(let i=0;i<6;i++)if(!slots[i]){const p=pool.filter(p=>!used.has(p.id)&&!reserved.has(p.id)&&!locked.includes(p.id)).sort((a,b)=>Number(!!t.bullpen284?.[a.id])-Number(!!t.bullpen284?.[b.id])||aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0];if(p){slots[i]=p;used.add(p.id);}}return slots.filter(Boolean);};


// v2944: a single live pitching configuration; no DOM capture during relief edits.
function rotationIDs2944(t){return (t.rotation||[]).filter(id=>t.players.some(p=>p.id===id&&p.pos==='投'));}
function initPitch2944(t){if(!t.rotation?.length)t.rotation=starters249(t).map(p=>p.id);t.bullpen284??={};}
function changeStarter2944(i,id){const t=s.teams[s.club];if(live||auto156!==null)return;initPitch2944(t);const old=t.rotation[i],p=t.players.find(p=>p.id===id);if(!p||p.farm||p.injury||p.pos!=='投'||(old!==id&&locks2941(t).includes(old))||(old!==id&&locks2941(t).includes(id))){alert('固定を解除してから変更してください');render();return;}const j=t.rotation.indexOf(id);if(j>=0&&j!==i)t.rotation[j]=old;t.rotation[i]=id;delete t.bullpen284[id];save();render();}
toggle2941=function(id,on){if(live||auto156!==null)return;const t=s.teams[s.club];initPitch2944(t);t.locks2941=locks2941(t).filter(x=>x!==id);if(on)t.locks2941.push(id);save();render();};
assign284=function(id,r){if(live||auto156!==null)return;const t=s.teams[s.club];initPitch2944(t);const p=t.players.find(q=>q.id===id);if(!p||p.farm||p.pos!=='投'||!Object.hasOwn(labels284,r))return;if(rotationIDs2944(t).includes(id)||(locks2941(t).includes(id)&&role284(t,p)!==r)||(['seven','setup','closer'].includes(r)&&Object.entries(t.bullpen284).some(([k,v])=>+k!==id&&v===r&&locks2941(t).includes(+k)))){alert('固定を解除し、先発とリリーフの編成を確認してください');render();return;}if(['seven','setup','closer'].includes(r))for(const k of Object.keys(t.bullpen284))if(t.bullpen284[k]===r)delete t.bullpen284[k];t.bullpen284[id]=r;save();render();};
const fixedBase2944=fixed260;fixed260=function(t,p){return fixedBase2944(t,p)||(t===s.teams[s.club]&&locks2941(t).includes(p.id));};
const farmBase2944=farmDay;farmDay=function(){const t=s.teams[s.club],rot=t.rotation?.slice(),roles={...t.bullpen284},locks=locks2941(t).slice();farmBase2944();if(rot)t.rotation=rot;t.locks2941=locks;for(const id of locks){const p=t.players.find(q=>q.id===id);if(!p)continue;if(roles[id]!=null)(t.bullpen284??={})[id]=roles[id];if(!p.injury&&p.farm&&!p.manualDown292&&auto156!==null){const q=t.players.filter(q=>!q.farm&&!protected2942(t,q)&&!rotationIDs2944(t).includes(q.id)&&(q.pos==='投')===(p.pos==='投')&&(!p.foreign236||foreignCount243(t)<4||q.foreign236)).sort((a,b)=>score260(a)-score260(b))[0];if(t.players.filter(q=>!q.farm).length<31&&(!p.foreign236||foreignCount243(t)<4))p.farm=false;else if(q){q.farm=true;p.farm=false;}}}if(auto156!==null)roster2941(t);};
function bindPitch2944(){const e=$('rotation'),t=s?.teams?.[s.club];if(!e||!t)return;const inputs=[...e.querySelectorAll('.pitpick')];if(!t.rotation?.length&&inputs.length===6){const ids=inputs.map(x=>+x.value);if(ids.every(Boolean)&&new Set(ids).size===6)t.rotation=ids;}inputs.forEach((x,i)=>{x.onchange=()=>changeStarter2944(i,+x.value);});const b=e.querySelector('#bullpen284');if(b)for(const row of b.querySelectorAll('button[onclick^="detail("]')){const id=+row.getAttribute('onclick').match(/\d+/)?.[0];if(rotationIDs2944(t).includes(id))row.parentElement.hidden=true;}if(!e.querySelector('.pitchNote2944')){const n=document.createElement('p');n.className='pitchNote2944';n.textContent='投手設定は変更ごとに自動保存されます。途中の保存操作は不要です。';e.prepend(n);}}
const renderBase2944=render;render=function(){const r=renderBase2944();bindPitch2944();return r;};
const tabBase2944=tab;tab=function(i){const r=tabBase2944(i);bindPitch2944();return r;};


// v2945: fill opening and automatic vacancies without touching assignments.
function fill2945(t,opening=false){
 if(!t)return 0;
 const count=()=>t.players.filter(p=>!p.farm).length;
 // Explicit manual vacancies are respected at opening and during manual play.
 const target=opening?Math.max(0,31-t.players.filter(p=>p.farm&&p.manualDown292).length):31;
 let added=0;
 while(count()<target){
  const pool=t.players.filter(p=>p.farm&&!p.injury&&!p.manualDown292&&(!p.foreign236||foreignCount243(t)<4));
  const pitchers=t.players.filter(p=>!p.farm&&p.pos==='投').length;
  pool.sort((a,b)=>Number((b.pos==='投')===(pitchers<13))-Number((a.pos==='投')===(pitchers<13))||score260(b)-score260(a));
  if(!pool.length)break;pool[0].farm=false;added++;
 }
 return added;
}
function openingFill2945(){let n=0;for(const t of s.teams)n+=fill2945(t,true);return n;}
const initBase2945=init;init=function(){initBase2945();if(s.day===0&&openingFill2945()){save();render();}};
const openingBase2945=opening255;opening255=function(){openingBase2945();if(openingFill2945())save();};
const resetBase2945=resetGame;resetGame=function(){const old=s;resetBase2945();if(s!==old){ensureFarm();if(openingFill2945()){save();render();}}};
const advanceBase2945=advance;advance=function(n){if(n>0&&auto156!==null&&s.day<seasonLength493(s.teams))fill2945(s.teams[s.club]);return advanceBase2945(n);};
const farmBase2945=farmDay;farmDay=function(){farmBase2945();if(auto156!==null)fill2945(s.teams[s.club]);};

// v2946: preserve locked relief even when rebuilding a rotation.
const startersBase2946=starters249;
starters249=function(t){if(t!==s.teams[s.club])return startersBase2946(t);const locked=new Set(locks2941(t)),ids=t.rotation||[],pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),relief=p=>locked.has(p.id)&&(!ids.includes(p.id)||!!t.bullpen284?.[p.id]);const used=new Set();const slots=Array.from({length:6},(_,i)=>pool.find(p=>p.id===ids[i]&&!relief(p)));for(const p of slots)if(p)used.add(p.id);for(let i=0;i<6;i++)if(!slots[i]){const p=pool.filter(p=>!used.has(p.id)&&!ids.includes(p.id)&&!relief(p)&&!locked.has(p.id)).sort((a,b)=>Number(!!t.bullpen284?.[a.id])-Number(!!t.bullpen284?.[b.id])||aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0];if(p){slots[i]=p;used.add(p.id);}}return slots.filter(Boolean);};
const openingBase2946=opening255;opening255=function(){const t=s.teams[s.club],rot=t.rotation?.slice();openingBase2946();if(rot?.length){t.rotation=rot;const actual=starters249(t);const used=new Set(rot.filter(id=>id!=null));for(let i=0;i<6;i++)if(t.rotation[i]==null){const p=actual.find(p=>!used.has(p.id));if(p){t.rotation[i]=p.id;used.add(p.id);}}}save();};


// v2947: report injury transitions without altering injury probability or roster rules.
const farmBase2947=farmDay;
farmDay=function(){const before=new Map(s.teams.flatMap(t=>t.players.map(p=>[p.id,p.injury||0])));farmBase2947();let stop=false;for(const t of s.teams)for(const p of t.players){const old=before.get(p.id)||0,now=p.injury||0;if(!old&&now){event234(p,t,`故障（復帰目安 ${now}試合日・${p.farm?'二軍':'一軍登録'}）`,'injury');if(t===s.teams[s.club]&&settings234().injury)stop=true;}else if(old&&!now)event234(p,t,`故障から復帰（${p.farm?'二軍':'一軍登録'}）`,'injury');}if(stop&&auto156!==null){stop156();autoError156='自球団の故障発生で停止';}};
let injuryYear2947='',injuryTeam2947='own';
function injuryRows2947(){const rows=[];for(const [id,c] of Object.entries(s.career264||{}))for(const e of c.events||[]){const m=/^第(\d+)試合日：(故障（復帰目安 (\d+)試合日）|故障から復帰)$/.exec(e.reason||'');if(m)rows.push({id:+id,name:c.name,team:e.team,year:e.year,day:+m[1],days:m[3]?+m[3]:0});}return rows;}
function injuryView2947(){const el=$('injuryHistory2947');if(!el)return;const all=injuryRows2947(),years=[...new Set([s.year,...all.map(x=>x.year)])].sort((a,b)=>b-a);if(!years.includes(+injuryYear2947))injuryYear2947=String(s.year);const rows=all.filter(x=>x.year===+injuryYear2947&&(injuryTeam2947==='all'||x.team===(injuryTeam2947==='own'?s.teams[s.club].name:injuryTeam2947))).sort((a,b)=>b.day-a.day);const hits=rows.filter(x=>x.days),counts=new Map();for(const x of hits)counts.set(x.id,(counts.get(x.id)||0)+1);const e=escape252;el.innerHTML=`<label>年度 <select onchange="injuryYear2947=this.value;injuryView2947()">${years.map(y=>`<option ${y===+injuryYear2947?'selected':''}>${y}</option>`).join('')}</select></label> <label>球団 <select onchange="injuryTeam2947=this.value;injuryView2947()">${[['own','自球団'],['all','全球団'],...s.teams.map(t=>[t.name,t.name])].map(([v,n])=>`<option value="${e(v)}" ${v===injuryTeam2947?'selected':''}>${e(n)}</option>`).join('')}</select></label><p>故障 ${hits.length}件・${counts.size}人／復帰 ${rows.length-hits.length}件</p><small>保存済みの球歴に基づく集計。未記録の過去の故障は含みません。</small><div class="scroll"><table><tr><th>試合日</th><th>選手</th><th>球団</th><th>内容</th><th>年度故障回数</th></tr>${rows.map(x=>`<tr><td>${x.day}</td><td>${e(x.name)}</td><td>${e(x.team||'')}</td><td>${x.days?'故障・目安 '+x.days+'日':'復帰'}</td><td>${counts.get(x.id)||0}</td></tr>`).join('')}</table></div>`;}
const renderFarmBase2947=renderFarm;renderFarm=function(){renderFarmBase2947();const el=$('farmPanel');if(!el)return;el.insertAdjacentHTML('beforeend','<details ontoggle="if(this.open)injuryView2947()"><summary>年度別故障・復帰履歴</summary><div id="injuryHistory2947"></div></details>');};

// v2948: stable six-slot presentation, including vacant slots.
function slots2948(t){const pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),ids=t.rotation||[],locked=new Set(locks2941(t)),used=new Set();const slots=Array.from({length:6},(_,i)=>{const p=pool.find(p=>p.id===ids[i]&&!used.has(p.id)&&!(locked.has(p.id)&&t.bullpen284?.[p.id]));if(p)used.add(p.id);return p||null;});for(let i=0;i<6;i++)if(!slots[i]){const p=pool.filter(p=>!used.has(p.id)&&!ids.includes(p.id)&&!locked.has(p.id)).sort((a,b)=>Number(!!t.bullpen284?.[a.id])-Number(!!t.bullpen284?.[b.id])||aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0];if(p){slots[i]=p;used.add(p.id);}}return slots;}
function rotationView2948(){const e=$('rotation'),t=s?.teams?.[s.club];if(!e||!t)return;const b=e.querySelector('#bullpen284');if(!b)return;const slots=slots2948(t),inputs=[...e.querySelectorAll('.pitpick')];if(inputs.length===6&&inputs.every((x,i)=>+x.value===(slots[i]?.id||0)))return;for(const x of inputs)x.parentElement.remove();const pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury);const ids=t.rotation||[];const locked=locks2941(t);for(let i=0;i<6;i++){const p=slots[i],reserved=t.players.find(q=>q.id===ids[i]&&locked.includes(q.id));const row=document.createElement('div');row.className='row156';row.style.cssText='padding:8px;border-bottom:1px solid #ddd';row.innerHTML=`<b>${i+1}枠 </b><select class="pitpick" aria-label="先発${i+1}枠"><option value="" ${p?'':'selected'}>未設定</option>${pool.filter(q=>q===p||!locked.includes(q.id)).map(q=>`<option value="${q.id}" ${q===p?'selected':''}>${escape252(q.name)} ${q.age}歳</option>`).join('')}</select>${p?`<div>${ability281(p)}</div><button onclick="downPit281(${p.id})">降格</button>${aptView2933(p)}`:'<p>起用可能な先発候補を設定してください。</p>'}${reserved&&reserved!==p?`<small>固定選手：${escape252(reserved.name)}（一時代替）</small>`:''}`;const sel=row.querySelector('select');sel.disabled=!!reserved||auto156!==null;sel.onchange=()=>{if(!sel.value){render();return;}changeStarter2944(i,+sel.value);};e.insertBefore(row,b);}lockUI2942();color264(e);}
const bindBase2948=bindPitch2944;bindPitch2944=function(){bindBase2948();rotationView2948();};
const changeBase2948=changeStarter2944;changeStarter2944=function(i,id){const t=s.teams[s.club];if(live||auto156!==null)return;const p=t.players.find(q=>q.id===id),locked=locks2941(t),old=t.rotation?.[i];if(!p||p.farm||p.injury||p.pos!=='投'||locked.includes(id)&&old!==id||locked.includes(old)&&old!==id){render();return;}const ids=Array.from({length:6},(_,j)=>t.rotation?.[j]??slots2948(t)[j]?.id??null);const j=ids.indexOf(id);if(j>=0&&j!==i)ids[j]=ids[i];ids[i]=id;t.rotation=ids;delete t.bullpen284?.[id];save();render();};
const playersBase2948=renderPlayers;renderPlayers=function(){playersBase2948();const table=$('players')?.querySelector('table'),t=s.teams[+$('viewClub').value];if(!table||!t)return;const byId=new Map(t.players.map(p=>[p.id,p]));for(const row of table.rows){if(row.cells.length<2||row.querySelector('.pro2948'))continue;const head=row.cells[0].tagName==='TH',cell=document.createElement(head?'th':'td');cell.className='pro2948';cell.style.whiteSpace='nowrap';const id=+row.querySelector('button')?.getAttribute('onclick')?.match(/\d+/)?.[0],p=byId.get(id);cell.textContent=head?'プロ年数':p?`${pro154(p)}年目`:'—';row.cells[1].after(cell);}};

// v2949: one slot resolver for display and match selection; temporary substitutes never overwrite locks.
slots2948=function(t){const ids=t.rotation||[],locked=new Set(locks2941(t)),pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury),used=new Set();const slots=Array.from({length:6},(_,i)=>{const p=pool.find(p=>p.id===ids[i]&&!used.has(p.id)&&!(locked.has(p.id)&&t.bullpen284?.[p.id]));if(p)used.add(p.id);return p||null;});for(let i=0;i<6;i++)if(!slots[i]){const candidates=pool.filter(p=>!used.has(p.id)&&!locked.has(p.id)&&!ids.includes(p.id));const p=candidates.find(p=>p.id===t.temp2949?.[i])||candidates.sort((a,b)=>Number(!!t.bullpen284?.[a.id])-Number(!!t.bullpen284?.[b.id])||aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0];if(p){slots[i]=p;used.add(p.id);}}return slots;};
const starterBase2949=starters249;starters249=function(t){return t===s.teams[s.club]?slots2948(t).filter(Boolean):starterBase2949(t);};
function fillRotation2949(t){for(let i=0;i<6&&slots2948(t).some(p=>!p);i++){const ids=t.rotation||[],locks=locks2941(t);const q=t.players.filter(p=>p.pos==='投'&&p.farm&&!p.injury&&!p.manualDown292&&(!locks.includes(p.id)||ids.includes(p.id)&&!t.bullpen284?.[p.id])&&(!p.foreign236||foreignCount243(t)<4)).sort((a,b)=>aptitude21(b).starter-aptitude21(a).starter||score260(b)-score260(a))[0];if(!q)break;if(t.players.filter(p=>!p.farm).length>=31){const used=new Set(slots2948(t).filter(Boolean).map(p=>p.id));const down=t.players.filter(p=>!p.farm&&p.pos==='投'&&!used.has(p.id)&&!ids.includes(p.id)&&!protected2942(t,p)&&!Object.values(t.return260||{}).includes(p.id)).sort((a,b)=>score260(a)-score260(b))[0];if(!down)break;down.farm=true;}q.farm=false;}}
const advanceBase2949=advance;advance=function(n){if(n>0&&auto156!==null)fillRotation2949(s.teams[s.club]);return advanceBase2949(n);};
const farmBase2949=farmDay;farmDay=function(){farmBase2949();if(auto156!==null)fillRotation2949(s.teams[s.club]);};
const changeBase2949=changeStarter2944;changeStarter2944=function(i,id){const t=s.teams[s.club],old=t.rotation?.[i],p=t.players.find(p=>p.id===id);if(live||auto156!==null)return;if(locks2941(t).includes(old)&&slots2948(t)[i]?.id!==old){if(!p||p.farm||p.injury||p.pos!=='投'||locks2941(t).includes(id)||(t.rotation||[]).includes(id)||slots2948(t).some((q,j)=>j!==i&&q?.id===id))return; (t.temp2949??={})[i]=id;save();render();return;}return changeBase2949(i,id);};
const viewBase2949=rotationView2948;rotationView2948=function(){viewBase2949();const t=s?.teams?.[s.club],e=$('rotation');if(!t||!e)return;const slots=slots2948(t),locks=locks2941(t);[...e.querySelectorAll('.pitpick')].forEach((sel,i)=>{const old=t.rotation?.[i];if(!locks.includes(old)||slots[i]?.id===old)return;const pool=t.players.filter(p=>p.pos==='投'&&!p.farm&&!p.injury&&!locks.includes(p.id)&&!(t.rotation||[]).includes(p.id)&&!slots.some((q,j)=>j!==i&&q?.id===p.id));sel.innerHTML='<option value="">代理投手を選択</option>'+pool.map(p=>`<option value="${p.id}" ${slots[i]?.id===p.id?'selected':''}>${escape252(p.name)} ${p.age}歳</option>`).join('');sel.disabled=auto156!==null||!pool.length;sel.onchange=()=>{if(sel.value)changeStarter2944(i,+sel.value);};});};


// v2950: display the effective batting order without overwriting saved reservations.
function effective2950(t){
 const slots=plan258(t,null);
 try {return choose258(t,[],null,matchRoster255(t)).map((p,i)=>({id:p.id,pos:slots[i]}));}
 catch(e){return null;}
}
begin272=function(){
 begin278();
 const rows=effective2950(s.teams[s.club]);
 if(rows)edit272.rows=rows;
};
const drawBase2950=draw272;
draw272=function(){
 if(edit272&&!edit272.dirty){const rows=effective2950(s.teams[s.club]);if(rows)edit272.rows=rows;}
 return drawBase2950();
};
const advanceBase2950=advance;
advance=function(n){
 if(n>0&&s.day<seasonLength493(s.teams)&&!live){
  const t=s.teams[s.club];
  if(auto156!==null)prepare2929(t);
  if(!effective2950(t)){
   stop156();autoError156='健康な試合登録野手9人を確保できないため停止しました';
   alert(autoError156);return;
  }
 }
 return advanceBase2950(n);
};


// v2952: alternating league priority, reserve AI recruitment slots and repair opening rotation.
function draftOrder2952(){const leagues=leagueIndices(s.teams).map(l=>s.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).reverse().map(x=>x.i));const first=(s.year+1)%leagues.length;return Array.from({length:Math.max(...leagues.map(a=>a.length))},(_,k)=>leagues.map((_,j)=>leagues[(first+j)%leagues.length][k]).filter(i=>i!==undefined)).flat();}
function draftCap2952(i){return i===s.club&&auto156===null?70:67;}
const openingBase2952=opening255;
opening255=function(){openingBase2952();const t=s.teams[s.club];fillRotation2949(t);const actual=slots2948(t),ids=new Set(t.players.map(p=>p.id));t.rotation=Array.from({length:6},(_,i)=>{const old=t.rotation?.[i];return ids.has(old)&&locks2941(t).includes(old)?old:actual[i]?.id??null;});save();};
// Fill AI shortfalls only after FA, using available released players, not generated players.
const yearBase2952=nextYear;
nextYear=function(){if(s.day===seasonLength493(s.teams)&&s.offStage===6){for(const [i,t] of s.teams.entries()){if(i===s.club&&auto156===null)continue;while(t.players.length<66){const p=(s.freeAgents||[]).filter(p=>p.releasedYear===s.year&&p.lastTeam293!==t.name&&!p.injury&&!s.teams.some(u=>u.players.some(q=>q.id===p.id))&&t.econ.cash>p.salary).sort((a,b)=>need2953(t,b)-need2953(t,a))[0];if(!p)break;p.farm=true;p.contract=1;p.renewed=s.year;t.players.push(p);s.freeAgents=s.freeAgents.filter(q=>q.id!==p.id);marketLog(t.name+'：'+p.name+' 自由契約から獲得');}}}return yearBase2952();};


// v2953: recruitment based on positional depth and sustainable payroll.
function forecast476(t){const e=t.econ,capacity=t.stadium440?.capacity||32000,crowd=Math.min(capacity,Math.max(3000,9000+e.pop*260+((t.w+t.l?pct(t):.5)-.5)*9000));const revenue=(crowd*.34+1400)*seasonLength493(s.teams)/2;const payroll=t.players.reduce((n,p)=>n+(Number(p.salary)||0),0);const costs=payroll+staffPayroll445(t)+facilityMaintenance287(e)+230000+stadiumMaintenance442(t.stadium440)+Math.max(0,e.cash-600000)*.04;return {revenue,costs,payroll,net:revenue-costs};}
function budget2953(t,extra){const e=t.econ;if(!e||!Number.isFinite(extra)||extra<0)return false;const f=forecast476(t);return e.cash>=extra+50000&&e.cash+f.net-extra>=50000;}
function need2953(t,p,estimated=false){const val=q=>estimated&&q===p?indices221(q).reduce((n,i)=>n+(q.est?.[i]??q.a[i]),0)/indices221(q).length:score260(q);const peers=t.players.filter(q=>q!==p&&q.pos===p.pos).sort((a,b)=>val(b)-val(a));const depth=p.pos==='投'?12:2;const ref=peers[Math.min(depth-1,peers.length-1)];return val(p)-(ref?val(ref):40)+Math.max(0,depth-peers.length)*2+(t.players.length<66?5:0)+(p.age<28?2:0);}
autoFA21=function(){const d=state277(),t=s.teams[s.club];let slots=Math.max(0,70-t.players.length),reserved=0;for(const f of s.faPool||[]){const q=d.entries[f.id],p=s.teams[f.team].players.find(p=>p.id===f.id);if(q?.status277!=='open'||!p)continue;delete q.own;if(f.team===s.club&&need2953(t,p)>0&&budget2953(t,p.salary*.15))q.own={i:s.club,salary:Math.ceil(p.salary*1.15),years:2};}const rows=(s.faPool||[]).filter(f=>f.team!==s.club&&d.entries[f.id]?.status277==='open').map(f=>({f,p:s.teams[f.team].players.find(p=>p.id===f.id)})).filter(x=>x.p).sort((a,b)=>need2953(t,b.p)-need2953(t,a.p));const counts={A:0,B:0,C:0};for(const {f,p} of rows){const q=d.entries[f.id],r=q.rank,salary=Math.ceil(p.salary*1.4);if(!slots||need2953(t,p)<=2||counts[r]>=Math.min(limit277(d,s.club,r),r==='C'?2:2)||!budget2953(t,reserved+salary*1.8))continue;q.own={i:s.club,salary,years:p.age<32?3:2};counts[r]++;slots--;reserved+=salary*1.8;}};
function autoForeign2953(){const o=overseas236();for(const t of s.teams.slice().sort((a,b)=>pct(a)-pct(b))){if(t===s.teams[s.club]&&auto156===null)continue;if(t.players.length>=70||t.players.filter(p=>p.foreign236).length>=5)continue;const p=o.pool.filter(p=>budget2953(t,p.salary+500)&&need2953(t,p,true)>5).sort((a,b)=>need2953(t,b,true)-need2953(t,a,true))[0];if(p)acquire236(t,p);}}
autoFree21=function(){const t=s.teams[s.club];while(t.players.length<70){const p=(s.freeAgents||[]).filter(p=>p.releasedYear===s.year&&p.lastTeam293!==t.name&&!p.injury&&budget2953(t,p.salary)&&need2953(t,p)>(t.players.length<66?0:7)).sort((a,b)=>need2953(t,b)-need2953(t,a))[0];if(!p)break;const old=window.confirm;try{window.confirm=()=>true;const n=t.players.length;signFree(p.id);if(t.players.length===n)break;}finally{window.confirm=old;}}};

// v2954: lazy annual recruitment history, preserve legacy records.
let movesYear2954=null;
function transferRows2954(){const rows=[],seen=new Set();const add=(id,name,pos,year,from,to,kind)=>{const key=JSON.stringify([id,year,from,to,kind]);if(seen.has(key))return;seen.add(key);rows.push({id,name,pos,year,from,to,kind});};const book=s.career264||{};for(const [id,c] of Object.entries(book))for(const e of c.events||[]){let kind=e.reason==='FA'?'FA':e.reason==='自由契約'?'自由契約':e.reason==='海外補強'?'新外国人':e.reason==='トレード'?'トレード':e.reason==='現役ドラフト'?'現役ドラフト':null;if(kind&&e.team&&e.from!==e.team)add(+id,c.name,c.pos,e.year,e.from||null,e.team,kind);else if(!e.team&&e.from)add(+id,c.name,c.pos,e.year,e.from,null,'退団');}for(const h of [...(s.draftHistory32||[]),...(s.draft?.log32?[{year:s.year,entries:s.draft.log32}]:[])])for(const e of h.entries||[]){if(e.result!=='指名')continue;const c=book[e.id];const entry=c?.events?.find(x=>x.reason==='ドラフト入団');const team=entry?.team|| (typeof e.team==='number'?s.teams[e.team]?.name:e.team);if(team)add(e.id,c?.name||e.name||'選手',c?.pos||e.pos||'',h.year,null,team,'ドラフト');}for(const e of s.foreignHistory236||[])add(e.id,e.name,book[e.id]?.pos||'',e.year,null,e.team,'新外国人');return rows;}
function drawMoves2954(){const el=$('moves224');if(!el)return;const own=s.teams[s.club].name,rows=transferRows2954().filter(r=>r.from===own||r.to===own),legacy=[...(s.moves224||[]),...(s.day===seasonLength493(s.teams)&&s.marketSnapshot?[rosterDiff224()]:[])],years=[...new Set([s.year,...rows.map(r=>r.year),...legacy.map(r=>r.year)])].sort((a,b)=>b-a);const year=years.includes(+movesYear2954)?+movesYear2954:s.year;const list=rows.filter(r=>r.year===year),esc=escape252;const name=r=>name4197(r.id,r.name,r.pos)+(r.pos?'（'+esc(r.pos)+'）':'');let html='<label>年度 <select onchange="movesYear2954=+this.value;drawMoves2954()">'+years.map(y=>`<option ${y===year?'selected':''}>${y}</option>`).join('')+'</select></label>';for(const kind of ['FA','自由契約','新外国人','ドラフト','トレード','現役ドラフト']){const a=list.filter(r=>r.to===own&&r.kind===kind);html+=`<h4>${kind}（${a.length}人）</h4>`+(a.map(r=>`<p>${name(r)}${r.from?' ← '+esc(r.from):''}</p>`).join('')||'<small>記録なし</small>');}const out=list.filter(r=>r.from===own&&r.to!==own);html+='<h4>放出・退団</h4>'+(out.map(r=>`<p>${name(r)} ${esc(r.kind)}${r.to?' → '+esc(r.to):''}</p>`).join('')||'<small>記録なし</small>');const old=legacy.filter(y=>y.year===year).flatMap(y=>y.teams.filter(t=>t.name===own));const unknown=(key,dir)=>[...new Set(old.flatMap(t=>t[key]||[]))].filter(n=>!list.some(r=>r[dir]===own&&(r.name===n||r.name+'（'+r.pos+'）'===n)));const a=unknown('add','to'),b=unknown('out','from');if(a.length||b.length)html+='<h4>旧記録・分類不明</h4><p>加入：'+legacyNames4198(a)+'</p><p>退団：'+legacyNames4198(b)+'</p>';el.innerHTML=html;paintNames2934(el);}
moves224=function(){const el=$('moves224');if(!el)return;const d=el.closest('details');if(!d)return;d.ontoggle=()=>{if(d.open)drawMoves2954();};if(d.open)drawMoves2954();};
const marketBase2954=renderMarket;renderMarket=function(){marketBase2954();const el=$('marketPanel');if(!el)return;const d=[...el.querySelectorAll('details')].find(x=>x.querySelector('summary')?.textContent==='移籍履歴');if(!d)return;d.innerHTML='<summary>他球団の移籍履歴</summary><div></div>';d.ontoggle=()=>{if(!d.open)return;const own=s.teams[s.club].name;const rows=transferRows2954().filter(r=>r.to&&r.from!==own&&r.to!==own&&r.kind!=='ドラフト').sort((a,b)=>b.year-a.year);const body=d.lastElementChild;body.innerHTML=rows.map(r=>`<p>${r.year}年 ${escape252(r.kind)}：${escape252(r.name)} ${r.from?escape252(r.from)+' → ':''}${escape252(r.to)}</p>`).join('')||'記録なし';paintNames2934(body);};};


// v2955: cache immutable archived draft entries, keep current draft live.
let draftCache2955=null;
function draftIndex2955(){
 const h=s.draftHistory32||[], last=h[h.length-1];
 if(!draftCache2955||draftCache2955.world!==s||draftCache2955.history!==h||draftCache2955.length!==h.length||draftCache2955.last!==last||draftCache2955.lastLength!==last?.entries?.length){
  const index=new Map();for(const z of h)for(const e of z.entries||[])if(e.result==='指名'&&!index.has(e.id))index.set(e.id,{...e,year:z.year});
  draftCache2955={world:s,history:h,length:h.length,last,lastLength:last?.entries?.length,index};
 }
 const current=new Map();for(const e of s.draft?.log32||[])if(e.result==='指名'&&!current.has(e.id))current.set(e.id,{...e,year:s.year});
 return {get:id=>draftCache2955.index.get(id)||current.get(id)};
}
exportSave=exportStorage307;
const init2955=init;init=function(){init2955();const input=$('restore');input.accept='.json,application/json';input.onchange=()=>restoreStorage307(input);};

// v2956: highest winning percentage and cached completed-season awards.
titles225.push(['p','wp','最高勝率']);
const awardBase2956=awardList225;
let awardCache2956=null;
awardList225=function(){
 const h=s.history||[], last=h[h.length-1], snap=s.day===seasonLength493(s.teams)?s.marketSnapshot:null;
 // Before the final roster snapshot, current-season results may still change.
 if(s.day===seasonLength493(s.teams)&&!snap)return awardBase2956();
 const c=awardCache2956;
 if(c&&c.world===s&&c.history===h&&c.length===h.length&&c.last===last&&c.snap===snap&&c.year===s.year)return c.rows.slice();
 const rows=awardBase2956();awardCache2956={world:s,history:h,length:h.length,last,snap,year:s.year,rows};return rows.slice();
};
// Measure synchronous hot paths without retaining historical samples.
const perf2956={};
function timed2956(name,fn){return function(...args){const start=performance.now();try{return fn.apply(this,args);}finally{const ms=performance.now()-start;const x=perf2956[name]??={n:0,total:0,max:0};x.n++;x.total+=ms;x.max=Math.max(x.max,ms);}};}
// Full day timing is recorded by the outer wrapper below.
career264=timed2956('球歴更新',career264);
persist271=timed2956('保存準備',persist271);
render=timed2956('画面描画',render);
nextYear=timed2956('年度更新',nextYear);
const init2956=init;init=function(){init2956();const host=$('settings276');if(!host)return;const d=document.createElement('details');d.innerHTML='<summary>処理速度診断</summary><button type="button">計測結果を表示</button><pre style="white-space:pre-wrap"></pre>';host.append(d);d.querySelector('button').onclick=()=>{d.querySelector('pre').textContent=Object.entries(perf2956).map(([k,v])=>`${k}: ${v.n}回 / 平均 ${(v.total/v.n).toFixed(1)}ms / 最大 ${v.max.toFixed(1)}ms`).join('\n')||'まだ計測されていません';};};


// v2959: restore known working render path; retain diagnostic reset and error stack.
let lastError2959='';
const init2959=init;init=function(){init2959();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='計測をリセット';b.onclick=()=>{for(const k of Object.keys(perf2956))delete perf2956[k];d.querySelector('pre').textContent='計測をリセットしました。';};d.querySelector('button').after(b);const err=document.createElement('button');err.type='button';err.textContent='停止エラー詳細';const out=document.createElement('pre');out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';err.onclick=()=>{out.textContent=lastError2959||'この起動中の停止エラー記録はありません。';};d.append(err,out);};

let nameRegex2960=null;

// v2960: cache historical identity rows, preserving original traversal precedence.
let historyIdentity2960=null;
function historicalPlayers2960(){
 const h=s.history||[],last=h[h.length-1],c=historyIdentity2960;
 if(c&&c.world===s&&c.h===h&&c.n===h.length&&c.last===last)return c.rows;
 const rows=[],seen=new Set();for(const y of h)for(const t of y.teams||[])for(const p of t.players||[]){
 if(!p?.name||!p.pos)continue;const key=JSON.stringify([p.id??null,p.name]);if(seen.has(key))continue;seen.add(key);rows.push(p);
 }historyIdentity2960={world:s,h,n:h.length,last,rows};return rows;
}
paintAll2931=timed2956('色分け・基本',paintAll2931);
colors2932=timed2956('色分け・詳細',colors2932);
paintNames2934=timed2956('色分け・文章',paintNames2934);


// v2961: bounded text-match cache; preserve current player color lookup and save semantics.
let textMatch2961={re:null,cache:new Map()};
const serialize2961=timed2956('保存・JSON変換',world=>db271?prepareAnnual4227(world,world===s&&!autoScope41113):serialize2964(world));
renderPlayers=timed2956('描画・選手一覧',renderPlayers);
renderMarket=timed2956('描画・補強',renderMarket);
refreshRecords=timed2956('描画・記録',refreshRecords);
// v2962: defer expensive record-only DOM generation while its tab is closed.
const recordRefresh2962=refreshRecords;
let recordDirty2962=true;
refreshRecords=function(){
 if(currentTab!==5){recordDirty2962=true;return;}
 const result=recordRefresh2962();recordDirty2962=false;return result;
};
const tabBase2962=tab;
tab=function(i){
 const result=tabBase2962(i);
 if(i===5&&recordDirty2962){
  refreshRecords();
  const root=$('recordTable')?.closest('section');
  if(root){paintAll2931(root);colors2932(root);paintNames2934(root);}
 }
 return result;
};

renderFarm=timed2956('描画・二軍',renderFarm);
renderEconomy=timed2956('描画・経営',renderEconomy);

// v2963: coalesce synchronous save requests within one automatic regular-season day.
// Keep career updates and roster normalization at their original call sites.
const persistBase2963=persist271;
let batch2963=false,pending2963=false;
persist271=function(){if(batch2963&&!blocked271&&!saveFailed291){pending2963=true;return;}return persistBase2963();};
const advanceBase2963=advance;
const annualPerf2963=new Map();
advance=function(n){
 const year=s.year, before=s.day, start=performance.now();
 const batch=auto156!==null&&n===1&&before<seasonLength493(s.teams)-1&&!live&&!blocked271&&!saveFailed291&&!batch2963;
 if(batch){batch2963=true;pending2963=false;}
 try{return advanceBase2963(n);}
 finally{
  if(batch){batch2963=false;const pending=pending2963;pending2963=false;if(pending){if(maxWindow353)maxDirty353=true;else persistBase2963();}}
  if(s.year===year&&s.day>before){const v=annualPerf2963.get(year)||{n:0,total:0,max:0};const ms=performance.now()-start;v.n++;v.total+=ms;v.max=Math.max(v.max,ms);annualPerf2963.set(year,v);const k='試合日進行（保存・描画含む）',a=perf2956[k]??={n:0,total:0,max:0};a.n++;a.total+=ms;a.max=Math.max(a.max,ms);}
 }
};
const init2963=init;
init=function(){init2963();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='年度別速度を表示';out.style.whiteSpace='pre-wrap';b.onclick=()=>{out.textContent=[...annualPerf2963].map(([y,v])=>`${y}年：${v.n}回 / 平均 ${(v.total/v.n).toFixed(1)}ms / 最大 ${v.max.toFixed(1)}ms`).join('\n')||'まだ計測されていません';};d.append(b,out);
 const reset=[...d.querySelectorAll('button')].find(x=>x.textContent==='計測をリセット');if(reset)reset.addEventListener('click',()=>{annualPerf2963.clear();out.textContent='';});
};

// v2964: reuse serialized completed-season snapshots only during automatic regular-season days.
// Preserve the existing JSON format, storage transaction and full backup format.
let archive2964=null;
function serialize2964(world){
 const h=world.history;
 if(!batch2963 && !archiveWindow2964){archive2964=null;return JSON.stringify(world);}
 if(!Array.isArray(h))return JSON.stringify(world);
 const c=archive2964;
 if(!c||c.world!==world||c.h!==h||c.year!==world.year||c.n!==h.length||c.last!==h[h.length-1]){
  archive2964={world,h,year:world.year,n:h.length,last:h[h.length-1],raw:JSON.stringify(h)};
 }
 const parts=[];
 for(const key of Object.keys(world)){
  const raw=key==='history'?archive2964.raw:JSON.stringify(world[key]);
  if(raw!==undefined)parts.push(JSON.stringify(key)+':'+raw);
 }
 return '{'+parts.join(',')+'}';
}
let archiveWindow2964=false;
const advance2964=advance;
advance=function(n){
 const eligible=auto156!==null&&n===1&&s.day<seasonLength493(s.teams)-1&&!live&&!blocked271&&!saveFailed291;
 if(!eligible)archive2964=null;
 archiveWindow2964=eligible;
 try{return advance2964(n);}finally{archiveWindow2964=false;}
};
const stop2964=stop156;
stop156=function(){archive2964=null;archiveWindow2964=false;return stop2964();};

// v308: opt-in archive size diagnostic, without changing save behavior.
const init308=init;
init=function(){init308();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='過去年度データ容量を表示';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{const r=archiveReport308(s),kb=n=>(n/1024).toFixed(1)+' KB';out.textContent=['現役・当年度等：'+kb(r.currentBytes),'分離候補：'+kb(r.archiveBytes),...r.fields.map(f=>f.key+'：'+f.count+'件 / '+kb(f.bytes))].join('\n');}catch(e){out.textContent='容量計測に失敗しました';}};d.append(b,out);
};

// v309: shadow writes are opt-in and never replace the legacy save.
async function testShadow309(){
 if(live||auto156!==null||saveBusy291||saveJob291){alert('進行・保存が完了してから実行してください。');return;}
 if(!db271){alert('IndexedDBが利用できません。');return;}
 const raw=JSON.stringify(s),db=db271;
 try{await shadowArchive309(raw,db);shadowStatus309='独立保存成功（従来セーブは変更なし）';}catch(e){shadowStatus309='独立保存失敗（従来セーブは変更なし）';}
 alert(shadowStatus309);
}
const init309=init;
init=function(){init309();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='独立保存を試す（診断）';b.onclick=testShadow309;d.append(b);};
const init3010=init;
init=function(){init3010();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button');b.type='button';b.textContent='独立保存の復元・一致確認（診断）';
 b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291){alert('進行・保存が完了してから実行してください。');return;}if(!db271){alert('IndexedDBが利用できません。');return;}b.disabled=true;try{const result=await verifyShadow3010(db271);alert(result==='match'?'復元・完全一致成功（従来セーブは変更なし）':result==='missing'?'比較用データがありません。独立保存を試す（診断）を先に実行してください。':'復元データ不一致（従来セーブは変更なし）');}catch(e){alert('復元診断失敗（従来セーブは変更なし）');}finally{b.disabled=false;}};d.append(b);
};
// v3011: legacy remains authoritative; shadow failure never invalidates it.
const legacyWrite3011=write271;
write271=function(raw){return writeWithAutoArchive3011(raw,db271,legacyWrite3011);};
const init3011=init;
init=function(){init3011();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button');b.type='button';b.textContent='独立自動保存の一致確認（診断）';
 b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291){alert('進行・保存が完了してから実行してください。');return;}if(!db271){alert('IndexedDBが利用できません。');return;}b.disabled=true;try{const result=await verifyAutoArchive3011(db271);alert(result==='match'?'独立自動保存・完全一致成功（従来セーブ維持）':result==='missing'?'独立自動保存がありません。1試合日進めて保存してください。':'独立自動保存不一致（従来セーブ維持）\n'+autoArchiveStatus3011);}catch(e){alert('独立自動保存の診断失敗（従来セーブ維持）');}finally{b.disabled=false;}};d.append(b);
};
// v3012: startup source is reported separately from subsequent save status.
let bootSource3012='未確認';
async function start3012(){
 let raw=null,other=null,shadow=null,had=false;
 try{raw=localStorage.getItem(saveKey41126());had=raw!==null;}catch(e){}
 try{db271=await open271();other=await read271();had=had||other!=null;
  try{shadow=await readAutoArchive3012(db271,valid);}catch(e){}
 }catch(e){}
 const parse=v=>{try{const x=JSON.parse(v);return valid(x)?x:null;}catch(e){return null;}};
 const choices=[{world:shadow,source:'独立保存から自動復元成功（従来セーブ一致）'},{world:parse(raw),source:'従来の端末セーブから復元'},{world:parse(other),source:'従来のIndexedDBセーブから復元'}].filter(x=>x.world).sort((a,b)=>(b.world.savedAt271||0)-(a.world.savedAt271||0));
 loaded271=choices[0]?.world||null;bootSource3012=choices[0]?.source||(had?'復元不可（上書き停止）':'新規開始');
 stamp271=loaded271?.savedAt271||0;blocked271=had&&!loaded271;
 if(blocked271)alert('旧セーブを読み込めませんでした。元データを上書きせず、バックアップ復元または新規開始を選択してください。');
 if(loaded271?.offStage===5)loaded271.offStage=6;init();tab(0);
}
const init3012=init;
init=function(){init3012();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='起動時の復元結果（診断）';b.onclick=()=>alert(bootSource3012);d.append(b);};
// v3013: standalone verification first; legacy remains a safety copy during this release.
let standaloneStatus3013='未実行';
const write3012=write271;
write271=async function(raw){await write3012(raw);try{await saveStandalone3013(raw,db271);standaloneStatus3013='独立単体保存成功';}catch(e){standaloneStatus3013='独立単体保存失敗（従来保存維持）';}};
async function start3013(){
 let raw=null,other=null,shadow=null,standalone=null,had=false,uncertain=false;
 const parse=v=>{try{const x=JSON.parse(v);return {world:valid(x)?x:null,stamp:Number(x?.savedAt271)||0};}catch(e){return {world:null,stamp:0};}};
 let local={world:null,stamp:0},legacy={world:null,stamp:0};
 try{raw=localStorage.getItem(saveKey41126());had=raw!==null;}catch(e){uncertain=true;}
 try{db271=await open271();
 const results=await Promise.allSettled([readLegacyBoot3030(db271,valid),readStandalone3013(db271,valid)]);
 if(results[0].status==='fulfilled'){legacy=results[0].value;had=had||legacy.found;recovered2919=legacy.recovered;}else{uncertain=true;}
 if(results[1].status==='fulfilled'){standalone=results[1].value;had=had||!!standalone;}else{had=true;}
 local=parse(raw);
 const legacyStamp=Math.max(local.world?local.stamp:0,legacy.world?legacy.stamp:0);
 if(!standalone||standalone.savedAt271<legacyStamp){try{shadow=await readAutoArchive3012(db271,valid);}catch(e){}}
 }catch(e){uncertain=true;}
 if(!db271){local=parse(raw);legacy=parse(other);}
 raw=null;other=null;
 const choices=bootChoices41125(standalone,shadow,local.world,legacy.world,valid);
 loaded271=choices[0]?.world||null;bootSource3012=choices[0]?.source||((had||uncertain)?'復元不可（上書き停止）':'新規開始');stamp271=loaded271?.savedAt271||0;blocked271=(had||uncertain)&&!loaded271;
 if(blocked271)alert('旧セーブを読み込めませんでした。元データを上書きせず、バックアップ復元または新規開始を選択してください。');
 if(loaded271?.offStage===5)loaded271.offStage=6;init();loaded271=null;if(!document.querySelector('main').hidden)tab(0);
}
const init3013=init;
init=function(){init3013();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='独立単体復元（診断）';b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291){alert('進行・保存が完了してから実行してください。');return;}if(!db271){alert('IndexedDBが利用できません。');return;}b.disabled=true;try{const x=await readStandalone3013(db271,valid);alert(x?'独立単体復元成功（整合性確認済み）\n'+x.year+'年 / '+x.day+'試合日':'単体保存がありません。1試合日進めてください。');}catch(e){alert('独立単体復元失敗（従来セーブ維持）\n'+standaloneStatus3013);}finally{b.disabled=false;}};d.append(b);};
// v3014: primary writes replace the triple-write chain. Legacy is emergency fallback.
let primaryStatus3014='未実行';
write271=async function(raw){
 try{await savePrimary3014(raw,db271);primaryStatus3014='独立メイン保存成功（従来セーブ維持）';}
 catch(e){try{await legacyWrite3011(raw);primaryStatus3014='独立保存失敗・従来保存へ退避';}catch(f){primaryStatus3014='保存失敗';throw f;}}
};
readStandalone3013=readPrimary3014;
const init3014=init;
init=function(){init3014();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='メイン保存結果（診断）';b.onclick=()=>alert(primaryStatus3014);d.append(b);};
// v3015: primary delta snapshots, with legacy emergency fallback.
readStandalone3013=readAnnual3016;
write271=async function(raw){
 const a=beginSave42151(raw),trace={stage:'年度別保存'};
 try{await saveAnnual3016(raw,db271,valid,trace);Object.assign(a,trace);primaryStatus3014='独立メイン保存成功（従来セーブ維持）';finishSave42151(a,'成功');}
 catch(e){Object.assign(a,trace);a.attempts.push({stage:trace.stage,error:error42151(e)});deltaStatus3015='差分保存失敗';
  // Do not overwrite a newer save or fall back after a format/integrity failure.
  if(e?.name==='SaveConflictError'||trace.stage==='JSON展開・形式確認'){primaryStatus3014='保存失敗';finishSave42151(a,'失敗');throw e;}
  try{a.stage='従来形式への退避';await legacyWrite3011(fullRaw4227(raw));primaryStatus3014='独立保存失敗・従来保存へ退避';finishSave42151(a,'退避成功');}
  catch(f){a.attempts.push({stage:a.stage,error:error42151(f)});primaryStatus3014='保存失敗';finishSave42151(a,'失敗');throw f;}
 }
};
const init3015=init;
init=function(){init3015();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='年度別保存結果（診断）';b.onclick=()=>alert(deltaStatus3015);d.append(b);};
const init3016=init;
init=function(){init3016();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='年度別個別読み込み（診断）';b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291||!db271){alert('進行・保存完了後に実行してください。');return;}b.disabled=true;try{const stamp=stamp271;const info=await currentDirectory3029(db271,stamp);const options=info.years.join('、')+(info.hasUnknown?'、年度不明':'');if(!options){alert('過去年度記録がありません。');return;}const answer=prompt('読み込む年度を入力してください。\n保存済み年度：'+options, String(info.years.at(-1)??'年度不明'));if(answer===null)return;const year=answer.trim()==='年度不明'?null:Number(answer);if(!(info.years.includes(year)||(year===null&&info.hasUnknown))){alert('保存済み年度を選択してください。');return;}const result=await annualSelection3017(db271,year,stamp,['history']);alert('年度別個別読み込み成功（整合性確認済み）\n'+(year??'年度不明')+'：'+result.count+'件／全'+result.total+'件\n取得した記録データ：'+result.reads+'件\n他年度の記録は読み込んでいません。');}catch(e){alert('個別読み込み診断失敗：'+e.message);}finally{b.disabled=false;}};d.append(b);};
// v3018: retain complete live world and backup compatibility.
readStandalone3013=readAnnualFast3018;
const init3018=init;
init=function(){init3018();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button');b.type='button';b.textContent='起動時優先復元（診断）';b.onclick=()=>alert(bootArchive3018);d.append(b);};
// v3019: actual read-only archive browser, without replacing the synchronous live history.
const init3019=init;
init=function(){init3019();const panel=$('annualBrowse3019'),select=$('annualYear3019'),button=$('annualOpen3019'),out=$('annualResult3019');if(!panel||!select||!button||!out)return;
 let request=0,source=null;
 const ready=()=>db271&&!blocked271&&!live&&auto156===null&&!saveBusy291&&!saveJob291;
 const message=t=>{out.textContent=t;};
 async function list(){const token=++request;source=null;select.replaceChildren();button.disabled=true;if(!ready()){message('進行・保存完了後に開き直してください。');return;}const world=s,stamp=stamp271;try{const info=await currentDirectory3029(db271,stamp);if(token!==request||!panel.open||s!==world||stamp271!==stamp)return;for(const year of info.years){const option=document.createElement('option');option.value=String(year);option.textContent=year+'年度';select.append(option);}source={world,stamp};message(info.years.length?`年度を選択してください（管理情報 ${info.count}件・詳細取得0件）。`:'保存済み年度がありません。');button.disabled=!info.years.length;}catch(e){if(token===request)message('年度一覧取得失敗：'+e.message);}}
 panel.addEventListener('toggle',()=>{if(panel.open)list();else{request++;source=null;out.replaceChildren();select.replaceChildren();button.disabled=true;}});
 select.addEventListener('change',()=>{request++;message('年度記録を取得してください。');button.disabled=false;});
 button.onclick=async()=>{if(!ready()||!source||source.world!==s||source.stamp!==stamp271){await list();return;}const token=++request,world=s,stamp=stamp271,year=Number(select.value);button.disabled=true;message('読み込み中…');try{const result=await annualSelection3017(db271,year,stamp,['history']);if(token!==request||!panel.open||world!==s||stamp!==stamp271)return;out.replaceChildren();const status=document.createElement('p');status.textContent=`${year}年度 一軍成績のみ取得成功（${result.count}件／全${result.total}件・整合性確認済み）`;out.append(status);const rows=result.selected.history||[];for(const row of rows){if(!Array.isArray(row.teams))continue;const table=document.createElement('table');const add=(values,head=false)=>{const tr=table.insertRow();for(const value of values){const td=document.createElement(head?'th':'td');td.textContent=String(value??'—');tr.append(td);}};add(['球団','勝','敗','引分','選手数'],true);for(const t of row.teams)add([t.name,t.w,t.l,t.d??t.t??t.draw,Array.isArray(t.players)?t.players.length:null]);out.append(table);}if(!rows.length){const p=document.createElement('p');p.textContent='この年度の一軍成績は未保存です。';out.append(p);}}catch(e){if(token===request)message('年度取得失敗：'+e.message);}finally{if(token===request&&panel.open)button.disabled=false;}};
};
// v3025: shared derived lookup for completed seasons; never serialized.
let historyCache3025=null,draftCache3025=null;
function historyLookup3025(world){
 const h=world.history||[],last=h[h.length-1],c=historyCache3025;
 if(c&&c.world===world&&c.h===h&&c.n===h.length&&c.last===last&&c.year===world.year)return c;
 const first=new Map(),totals=new Map(),names=new Set();
 for(const y of h)for(const t of y.teams||[])for(const p of t.players||[]){
  if(!first.has(p.id))first.set(p.id,y.year);
  if(p.name)names.add(p.name);
  const a=totals.get(p.id)||{};for(const k of ['w','pk','h','hr'])a[k]=(a[k]||0)+(p[k]||0);totals.set(p.id,a);
 }
 return historyCache3025={world,h,n:h.length,last,year:world.year,first,totals,names};
}
function draftYears3025(world){
 const h=world.draftHistory32||[],last=h[h.length-1],c=draftCache3025;
 if(c&&c.world===world&&c.h===h&&c.n===h.length&&c.last===last&&c.year===world.year)return c.years;
 const years=new Map();for(const y of h)for(const e of y.entries||[])if(e.result==='指名'&&!years.has(e.id))years.set(e.id,y.year);
 draftCache3025={world,h,n:h.length,last,year:world.year,years};return years;
}
// v3027: cache completed-season career aggregates; always recompute live season.
let careerCache3027=null;
function accumulateCareer3027(years,league,kind,map,extras){
 for(const z of years)z.teams.forEach((t,i)=>{for(const p of t.players){
  if((league!=='all'&&teamLeague493(t,i)!==+league)||((p.pos==='投')!==(kind==='p')))continue;
  if(p.statYear275!=null){let a=extras.get(p.id);if(!a){a=Object.fromEntries(newKeys275.map(k=>[k,0]));extras.set(p.id,a);}for(const k of newKeys275)a[k]+=p[k]||0;}
  let a=map.get(p.id);if(!a){a={id:p.id,name:p.name,pos:p.pos,team:t.name,days:0,year:z.year};map.set(p.id,a);}a.days+=z.days??seasonLength493(z.teams);a.team=t.name;for(const k of statKeys)a[k]=(a[k]||0)+(p[k]||0);
 }});
}
const recordRows3027=recordRows;
recordRows=function(y,l,k){
 if(y!=='career')return recordRows3027(y,l,k);
 const h=s.history,last=h[h.length-1],c=careerCache3027;
 if(!c||c.world!==s||c.h!==h||c.n!==h.length||c.last!==last||c.year!==s.year)careerCache3027={world:s,h,n:h.length,last,year:s.year,groups:new Map()};
 const key=JSON.stringify([l,k]);let g=careerCache3027.groups.get(key);
 if(!g){g={map:new Map(),extras:new Map()};accumulateCareer3027(h,l,k,g.map,g.extras);if(careerCache3027.groups.size>=4)careerCache3027.groups.delete(careerCache3027.groups.keys().next().value);careerCache3027.groups.set(key,g);}
 const clone=m=>new Map(Array.from(m,([id,a])=>[id,{...a}]));const map=clone(g.map),extras=clone(g.extras);
 if(!h.some(z=>z.year===s.year))accumulateCareer3027([recordCurrent4219(s)],l,k,map,extras);
 for(const r of map.values()){const a=extras.get(r.id);if(a){r.statYear275=1;r.partial275=true;for(const key of newKeys275)r[key]=a[key];}}
 return [...map.values()];
};
// v3030: startup-only legacy reader; decode and parse each candidate at most once.
async function readLegacyBoot3030(db,validate){
 let found=false;
 for(const key of ['current','previous']){
  const value=await getArchiveRecord3015(db,key);
  if(value==null)continue;
  found=true;
  try{const world=JSON.parse(await decode298(value));if(validate(world))return {world,stamp:Number(world.savedAt271)||0,found,recovered:key==='previous'};}catch(e){}
 }
 return {world:null,stamp:0,found,recovered:false};
}
// v3.1.0: incremental interleague standings, including watched games.
function interRecord310(world,day,h,a,result){
 if(teamLeague493(world.teams[h],h)===teamLeague493(world.teams[a],a))return;
 const all=world.interleague310??={};
 const y=all[world.year]??={teams:world.teams.map(()=>({w:0,l:0,d:0})),days:[]};
 const key=day+':'+Math.min(h,a)+':'+Math.max(h,a);
 if(y.days.includes(key))return;
 y.days.push(key);const x=y.teams[h],z=y.teams[a];
 if(result.hr===result.ar){x.d++;z.d++;}else if(result.hr>result.ar){x.w++;z.l++;}else{x.l++;z.w++;}
}
const interSteps310=gameSteps;
gameSteps=function*(h,a){const r=yield* interSteps310(h,a);interRecord310(s,s.day,h,a,r);return r;};
function interExpected310(world){return world.schedule.slice(0,world.day).reduce((n,round)=>n+round.filter(([h,a])=>teamLeague493(world.teams[h],h)!==teamLeague493(world.teams[a],a)).length,0);}
function interView310(){
 const el=$('interleague310');if(!el||!s)return;
 const all=s.interleague310||{}, years=[...new Set([s.year,...Object.keys(all).map(Number)])].sort((a,b)=>b-a);
 const old=Number(el.querySelector('select')?.value)||s.year,year=years.includes(old)?old:s.year,y=all[year];
 const expected=year===s.year?interExpected310(s):interSchedule491(null,leagueConfig).games;
 const rows=(y?.teams||s.teams.map(()=>({w:0,l:0,d:0}))).map((t,i)=>({...t,i})).sort((a,b)=>pct(b)-pct(a)||b.w-a.w||a.i-b.i);
 const count=y?.days.length||0;
 el.innerHTML=`<label>年度 <select onchange="interView310()">${years.map(v=>`<option ${v===year?'selected':''}>${v}</option>`).join('')}</select></label><p><small>${count<expected?'途中導入のため一部記録なし。':count===0?'交流戦開始前。':'導入後の交流戦記録。'} 集計 ${count} / ${expected} 試合（全球団）</small></p><div class="scroll"><table><tr><th>順位</th><th>球団</th><th>試合</th><th>勝</th><th>敗</th><th>分</th><th>勝率</th></tr>${rows.map((t,i)=>`<tr class="${t.i===s.club?'own':''}"><td>${count?i+1:'—'}</td><td>${escape252(s.teams[t.i].name)}</td><td>${t.w+t.l+t.d}</td><td>${t.w}</td><td>${t.l}</td><td>${t.d}</td><td>${t.w+t.l?rate(t.w,t.w+t.l):'—'}</td></tr>`).join('')}</table></div>`;
}
const interRender310=render;render=function(){const r=interRender310();if(currentTab===2)interView310();return r;};
const interTab310=tab;tab=function(i){const r=interTab310(i);if(i===2)interView310();return r;};

// v3.1.1: aggregate completed interleague box scores only.
const batting311=[['g','試合'],['pa','打席'],['ab','打数'],['avg','打率'],['h','安打'],['hr','本塁打'],['rbi','打点'],['sb','盗塁'],['obp','出塁率'],['slg','長打率'],['ops','OPS']];
const pitching311=[['g','登板'],['ip','投球回'],['era','防御率'],['w','勝'],['l','敗'],['pk','奪三振'],['sv','セーブ'],['hd','ホールド'],['whip','WHIP']];
function interPlayersRecord311(world,day,h,a,result){
 if(teamLeague493(world.teams[h],h)===teamLeague493(world.teams[a],a)||!Array.isArray(result.box266)||result.box266.length!==2)return;
 const y=(world.interPlayers311??={})[world.year]??={days:[],players:{}};
 const key=day+':'+Math.min(h,a)+':'+Math.max(h,a);if(y.days.includes(key))return;
 for(const [i,rows] of result.box266.entries())for(const p of rows){
  const team=i===0?h:a, id=String(p.id)+':'+(p.pos==='投'?'P':'B');
  const q=y.players[id]??={id:p.id,name:p.name,pos:p.pos,team};q.team=team;q.name=p.name;q.pos=p.pos;
  for(const k of statKeys)q[k]=(q[k]||0)+(Number(p[k])||0);
 }
 y.days.push(key);
}
const steps311=gameSteps;gameSteps=function*(h,a){const r=yield* steps311(h,a);interPlayersRecord311(s,s.day,h,a,r);return r;};
function interValue311(p,k){return k==='ip'?p.outs||0:metricValue(p,k);}
function interFormat311(p,k){const v=interValue311(p,k);if(v==null)return '—';if(k==='ip')return Math.floor(v/3)+'.'+v%3;if(['avg','obp','slg','ops'].includes(k))return v.toFixed(3);if(['era','whip'].includes(k))return v.toFixed(2);return String(v);}
let interYear311=null,interType311='B',interSort311='hr',interAsc311=false;
function interPlayersView311(){
 const el=$('interPlayers311');if(!el||!s)return;
 const all=s.interPlayers311||{},years=[...new Set([s.year,...Object.keys(s.interleague310||{}).map(Number),...Object.keys(all).map(Number)])].sort((a,b)=>b-a);
 const year=years.includes(interYear311)?interYear311:s.year,y=all[year],cols=interType311==='P'?pitching311:batting311;
 if(!cols.some(([k])=>k===interSort311)){interSort311=interType311==='P'?'era':'hr';interAsc311=interType311==='P';}
 const rows=Object.values(y?.players||{}).filter(p=>(p.pos==='投'?'P':'B')===interType311).sort((a,b)=>{const x=interValue311(a,interSort311),z=interValue311(b,interSort311);return x==null?z==null?0:1:z==null?-1:(interAsc311?x-z:z-x)||a.id-b.id;});
 const count=y?.days.length||0,expected=s.interleague310?.[year]?.days.length||0;
 el.innerHTML=`<label>年度 <select onchange="interYear311=Number(this.value);interPlayersView311()">${years.map(v=>`<option ${v===year?'selected':''}>${v}</option>`).join('')}</select></label> <label>区分 <select onchange="interType311=this.value;interPlayersView311()"><option value="B" ${interType311==='B'?'selected':''}>野手</option><option value="P" ${interType311==='P'?'selected':''}>投手</option></select></label><p><small>個人成績集計 ${count} 試合（全球団）${count<expected?'・導入前の記録は未集計':''}。率部門は規定未到達も表示。</small></p>${rows.length?`<div class="scroll"><table><tr><th>選手</th><th>球団</th>${cols.map(([k,n])=>`<th><button onclick="interSort311=== '${k}'?interAsc311=!interAsc311:(interSort311='${k}',interAsc311=${['era','whip'].includes(k)});interPlayersView311()">${n}${interSort311===k?(interAsc311?'▲':'▼'):''}</button></th>`).join('')}</tr>${rows.map(p=>`<tr class="${p.team===s.club?'own':''}"><td>${escape252(p.name)}</td><td>${escape252(s.teams[p.team]?.name||'—')}</td>${cols.map(([k])=>`<td>${interFormat311(p,k)}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p>交流戦の個人成績はまだありません。</p>'}`;
}
const view311=interView310;interView310=function(){view311();interPlayersView311();};

// v3.1.2: finalize only complete interleague records, never award partial seasons.
function interFinalize312(world,year){
 const standings=world.interleague310?.[year],players=world.interPlayers311?.[year];
 const expected=world.schedule.reduce((n,r)=>n+r.filter(([h,a])=>teamLeague493(world.teams[h],h)!==teamLeague493(world.teams[a],a)).length,0);
 if(!standings||standings.days.length!==expected||standings.teams.length!==world.teams.length||!standings.teams.every(t=>t.w+t.l+t.d===expected*2/world.teams.length))return;
 const awards=world.interAwards312??={};if(awards[year])return awards[year];
 const ranked=standings.teams.map((t,i)=>({...t,i})).sort((a,b)=>pct(b)-pct(a)||b.w-a.w||a.i-b.i);
 const best=ranked[0],champions=ranked.filter(t=>pct(t)===pct(best)&&t.w===best.w).map(t=>({...t,name:world.teams[t.i].name}));
 let mvp=null;
 if(players&&new Set(players.days).size===expected&&standings.days.every(k=>players.days.includes(k))){
  const candidates=Object.values(players.players).filter(p=>p.pos==='投'?(p.outs||0)>=18||(p.sv||0)>=3||(p.hd||0)>=4:(p.pa||0)>=36).map(p=>{
   const n=k=>Number(p[k])||0;const score=p.pos==='投'?n('outs')*.45-n('er')*2+n('pk')*.35+n('w')*3+n('sv')*2.5+n('hd')*1.5:(n('h')*.7+n('hr')*2+n('rbi')*.8+n('bb')*.4+n('sb')*.7+(interValue311(p,'ops')||0)*12);
   return {p,score:score*(champions.some(t=>t.i===p.team)?1.05:1)};
  }).sort((a,b)=>b.score-a.score||String(a.p.id).localeCompare(String(b.p.id)));
  if(candidates.length){const p=candidates[0].p;mvp={...p,teamName:world.teams[p.team]?.name||'—'};}
 }
 return awards[year]={champions,mvp};
}
const steps312=gameSteps;gameSteps=function*(h,a){const r=yield* steps312(h,a);if(teamLeague493(s.teams[h],h)!==teamLeague493(s.teams[a],a))interFinalize312(s,s.year);return r;};
let awardYear312=null;
function interAwardsView312(){
 const el=$('interAwards312');if(!el||!s)return;
 const all=s.interAwards312||{},years=[...new Set([s.year,...Object.keys(all).map(Number)])].sort((a,b)=>b-a),year=years.includes(awardYear312)?awardYear312:s.year,a=all[year];
 const p=a?.mvp,cols=p?.pos==='投'?pitching311:batting311;
 el.innerHTML=`<label>年度 <select onchange="awardYear312=Number(this.value);interAwardsView312()">${years.map(y=>`<option ${y===year?'selected':''}>${y}</option>`).join('')}</select></label>${a?`<h3>交流戦優勝</h3>${a.champions.map(t=>`<p>${escape252(t.name)}　${t.w}勝 ${t.l}敗 ${t.d}分　勝率 ${rate(t.w,t.w+t.l)}</p>`).join('')}<h3>交流戦MVP</h3>${p?`<p>${escape252(p.name)}（${escape252(p.teamName)}・${escape252(p.pos)}）</p><div class="scroll"><table><tr>${cols.map(([k,n])=>`<th>${n}</th>`).join('')}</tr><tr>${cols.map(([k])=>`<td>${interFormat311(p,k)}</td>`).join('')}</tr></table></div>`:'<p>個人成績不足・対象選手なしのため未選出</p>'}`:'<p>交流戦未終了、または導入前のため記録なし。</p>'}<h3>歴代交流戦記録</h3><div class="scroll"><table><tr><th>年度</th><th>優勝球団</th><th>MVP</th></tr>${years.filter(y=>all[y]).map(y=>`<tr><td><button onclick="awardYear312=${y};interAwardsView312()">${y}</button></td><td>${all[y].champions.map(t=>escape252(t.name)).join(' / ')}</td><td>${escape252(all[y].mvp?.name||'—')}</td></tr>`).join('')}</table></div>`;
}
const view312=interView310;interView310=function(){view312();interAwardsView312();};

// v3.1.3: compact annual matchup aggregates, independent of game logs.
function matchupRecord313(world,day,h,a,r){
 if(teamLeague493(world.teams[h],h)===teamLeague493(world.teams[a],a))return;
 const year=(world.matchups313??={})[world.year]??={pairs:{},days:[],names:world.teams.map(t=>t.name),leagues:world.teams.map((t,i)=>teamLeague493(t,i))};
 const i=Math.min(h,a),j=Math.max(h,a),key=i+':'+j,game=day+':'+key;
 if(year.days.includes(game))return;
 const x=h===i?r.hr:r.ar,z=h===i?r.ar:r.hr;
 if(!Number.isFinite(x)||!Number.isFinite(z))return;
 const p=year.pairs[key]??={w:0,l:0,d:0,rf:0,ra:0};
 p[x>z?'w':x<z?'l':'d']++;p.rf+=x;p.ra+=z;year.days.push(game);
}
const steps313=gameSteps;gameSteps=function*(h,a){const r=yield* steps313(h,a);matchupRecord313(s,s.day,h,a,r);return r;};
function matchupAdd313(target,p,reverse=false){target.w+=reverse?p.l:p.w;target.l+=reverse?p.w:p.l;target.d+=p.d;target.rf+=reverse?p.ra:p.rf;target.ra+=reverse?p.rf:p.ra;}
function matchupRows313(records,club){
 const leagues=new Map(),teams=new Map();
 const add=(map,key,name,p,reverse)=>{if(!map.has(key))map.set(key,{name,w:0,l:0,d:0,rf:0,ra:0});matchupAdd313(map.get(key),p,reverse);};
 for(const y of records)for(const [key,p] of Object.entries(y.pairs)){
  const [i,j]=key.split(':').map(Number),a=y.leagues[i],b=y.leagues[j];
  if(a!==b){const lo=Math.min(a,b),hi=Math.max(a,b);add(leagues,lo+':'+hi,leagueLabel(lo)+'リーグ 対 '+leagueLabel(hi)+'リーグ',p,a!==lo);}
  if(i===club||j===club){const other=i===club?j:i;add(teams,other,y.names[other],p,j===club);}
 }
 return {leagues:[...leagues.values()],teams:[...teams.values()].sort((a,b)=>pct(b)-pct(a)||b.w-a.w)};
}
let matchupYear313='current',matchupClub313=null;
function matchupView313(){
 const el=$('matchups313');if(!el||!s)return;
 const all=s.matchups313||{},years=[...new Set([s.year,...Object.keys(all).map(Number)])].sort((a,b)=>b-a);
 const selected=matchupYear313==='career'?years:[matchupYear313==='current'?s.year:Number(matchupYear313)];
 const records=selected.map(y=>all[y]).filter(Boolean),club=matchupClub313??s.club,rows=matchupRows313(records,club);
 const count=records.reduce((n,y)=>n+y.days.length,0),expected=selected.reduce((n,y)=>n+(s.interleague310?.[y]?.days.length||0),0);
 const table=rs=>rs.length?`<div class="scroll"><table><tr><th>対戦</th><th>試合</th><th>勝</th><th>敗</th><th>分</th><th>勝率</th><th>得点</th><th>失点</th><th>得失点差</th></tr>${rs.map(p=>`<tr><td>${escape252(p.name)}</td><td>${p.w+p.l+p.d}</td><td>${p.w}</td><td>${p.l}</td><td>${p.d}</td><td>${p.w+p.l?rate(p.w,p.w+p.l):'—'}</td><td>${p.rf}</td><td>${p.ra}</td><td>${p.rf-p.ra}</td></tr>`).join('')}</table></div>`:'<p>対戦記録なし</p>';
 el.innerHTML=`<label>年度 <select onchange="matchupYear313=this.value;matchupView313()"><option value="current" ${matchupYear313==='current'?'selected':''}>今季</option><option value="career" ${matchupYear313==='career'?'selected':''}>通算</option>${years.map(y=>`<option ${String(y)===matchupYear313?'selected':''}>${y}</option>`).join('')}</select></label><p><small>Ver.3.1.3導入後のみ集計：${count} 試合（全球団）${count<expected?'・過去の未集計試合あり':''}。リーグ間は左側リーグ基準。</small></p><h3>リーグ間対戦</h3>${table(rows.leagues)}<h3>球団別対戦</h3><label>球団 <select onchange="matchupClub313=Number(this.value);matchupView313()">${s.teams.map((t,i)=>`<option value="${i}" ${i===club?'selected':''}>${escape252(t.name)}${i===s.club?'（自球団）':''}</option>`).join('')}</select></label>${table(rows.teams)}`;
}
const view313=interView310;interView310=function(){view313();if($('matchups313')?.parentElement.open)matchupView313();};

// v3.1.4: matrix derived from existing annual matchup aggregates.
let matrixMode314='wl';
function matrixPairs314(records){
 const pairs=new Map();
 for(const y of records)for(const [key,p] of Object.entries(y.pairs||{})){
  if(!pairs.has(key))pairs.set(key,{w:0,l:0,d:0,rf:0,ra:0});
  matchupAdd313(pairs.get(key),p);
 }
 return pairs;
}
function matrixCell314(p,reverse,mode){
 if(!p)return {label:'—',tone:'empty'};
 const w=reverse?p.l:p.w,l=reverse?p.w:p.l,d=p.d,diff=reverse?p.ra-p.rf:p.rf-p.ra;
 return {label:mode==='pct'?(w+l?rate(w,w+l):'—'):mode==='diff'?(diff>0?'+':'')+diff:`${w}-${l}${d?' ('+d+'分)':''}`,tone:w>l?'win':w<l?'loss':'even'};
}
function matrixView314(){
 const host=$('matchups313');if(!host||!s)return;
 const all=s.matchups313||{},records=matchupYear313==='career'?Object.values(all):[all[matchupYear313==='current'?s.year:Number(matchupYear313)]].filter(Boolean);
 const pairs=matrixPairs314(records),teams=matrixTeams4119(records,matchupYear313).sort((a,b)=>a.league-b.league||a.i-b.i);
 const heading=t=>`<th class="${t.i===s.club?'matrix-own':''}" scope="col" style="border-top:4px solid ${color279(t,t.i)}" title="${escape252(t.name)}">${escape252(t.name)}</th>`;
 const rows=teams.map(t=>`<tr><th scope="row" style="border-left:5px solid ${color279(t,t.i)}" class="${t.i===s.club?'matrix-own':''}">${escape252(t.name)}</th>${teams.map(u=>{
  const i=t.i,j=u.i,key=Math.min(i,j)+':'+Math.max(i,j),p=pairs.get(key),c=i===j?{label:'×',tone:'empty'}:matrixCell314(p,i>j,matrixMode314);
  return `<td class="matrix-${c.tone} ${i===s.club||j===s.club?'matrix-own-cell':''}">${c.label}</td>`;
 }).join('')}</tr>`).join('');
 const section=document.createElement('section');section.id='matrix314';section.innerHTML=`<h3>交流戦対戦成績一覧</h3><label>表示 <select onchange="matrixMode314=this.value;matchupView313()">${[['wl','勝敗'],['pct','勝率'],['diff','得失点差']].map(([k,n])=>`<option value="${k}" ${matrixMode314===k?'selected':''}>${n}</option>`).join('')}</select></label><p><small>縦の球団から見た成績。緑：勝ち越し／赤：負け越し／—：記録なし。勝敗の括弧内は引分数。年度は上の選択と連動。</small></p><div class="matrix-scroll314" tabindex="0" aria-label="交流戦対戦成績一覧"><table class="matrix-table314"><thead><tr><th>球団</th>${teams.map(heading).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
 const old=$('matrix314');if(old)old.remove();const h=host.querySelectorAll('h3')[1];if(h)host.insertBefore(section,h);else host.append(section);
}
const matchupBase314=matchupView313;matchupView313=function(){const old=$('matrix314')?.querySelector('.matrix-scroll314'),x=old?.scrollLeft||0,y=old?.scrollTop||0;matchupBase314();matrixView314();const next=$('matrix314')?.querySelector('.matrix-scroll314');if(next){next.scrollLeft=x;next.scrollTop=y;}};

// v3.1.5: separate league aggregates, preserving interleague records.
function leagueRecord315(world,day,h,a,r){
 if(teamLeague493(world.teams[h],h)!==teamLeague493(world.teams[a],a))return;
 const year=(world.leagueMatchups315??={})[world.year]??={pairs:{},days:[],names:world.teams.map(t=>t.name),leagues:world.teams.map((t,i)=>teamLeague493(t,i))};
 const i=Math.min(h,a),j=Math.max(h,a),key=i+':'+j,game=day+':'+key;
 if(year.days.includes(game))return;
 const x=h===i?r.hr:r.ar,z=h===i?r.ar:r.hr;
 if(!Number.isFinite(x)||!Number.isFinite(z))return;
 const p=year.pairs[key]??={w:0,l:0,d:0,rf:0,ra:0};
 p[x>z?'w':x<z?'l':'d']++;p.rf+=x;p.ra+=z;year.days.push(game);
}
const steps315=gameSteps;gameSteps=function*(h,a){const r=yield* steps315(h,a);leagueRecord315(s,s.day,h,a,r);return r;};
let leagueYear315='current',leagueMode315='wl',leagueChoice315=null;
function leagueView315(){
 const host=$('leagueMatchups315');if(!host||!s)return;
 const all=s.leagueMatchups315||{},years=[...new Set([s.year,...Object.keys(all).map(Number)])].sort((a,b)=>b-a);
 const records=leagueYear315==='career'?Object.values(all):[all[leagueYear315==='current'?s.year:Number(leagueYear315)]].filter(Boolean);
 const members=matrixTeams4119(records,leagueYear315);const leagues=leagueIndices(members);
 const preferred=teamLeague493(s.teams[s.club],s.club),chosen=leagues.includes(leagueChoice315)?leagueChoice315:leagues.includes(preferred)?preferred:leagues[0];
 const teams=members.filter(t=>t.league===chosen);
 const pairs=matrixPairs314(records),old=host.querySelector('.matrix-scroll314'),x=old?.scrollLeft||0,y=old?.scrollTop||0;
 const heading=t=>`<th scope="col" style="border-top:4px solid ${color279(t,t.i)}" class="${t.i===s.club?'matrix-own':''}">${escape252(t.name)}</th>`;
 const rows=teams.map(t=>`<tr><th scope="row" style="border-left:5px solid ${color279(t,t.i)}" class="${t.i===s.club?'matrix-own':''}">${escape252(t.name)}</th>${teams.map(u=>{const i=t.i,j=u.i,p=pairs.get(Math.min(i,j)+':'+Math.max(i,j)),c=i===j?{label:'×',tone:'empty'}:matrixCell314(p,i>j,leagueMode315);return `<td class="matrix-${c.tone} ${i===s.club||j===s.club?'matrix-own-cell':''}">${c.label}</td>`;}).join('')}</tr>`).join('');
 const count=[...pairs.entries()].filter(([k])=>k.split(':').map(Number).every(i=>teams.some(t=>t.i===i))).reduce((n,[k,p])=>n+p.w+p.l+p.d,0);
 host.innerHTML=`<label>リーグ <select onchange="leagueChoice315=Number(this.value);leagueView315()">${leagues.map(l=>`<option value="${l}" ${l===chosen?'selected':''}>${escape252(leagueLabel(l))}リーグ</option>`).join('')}</select></label><label>年度 <select onchange="leagueYear315=this.value;leagueView315()"><option value="current" ${leagueYear315==='current'?'selected':''}>今季</option><option value="career" ${leagueYear315==='career'?'selected':''}>通算</option>${years.map(y=>`<option ${String(y)===leagueYear315?'selected':''}>${y}</option>`).join('')}</select></label><label>表示 <select onchange="leagueMode315=this.value;leagueView315()">${[['wl','勝敗'],['pct','勝率'],['diff','得失点差']].map(([k,n])=>`<option value="${k}" ${leagueMode315===k?'selected':''}>${n}</option>`).join('')}</select></label><p><small>Ver.3.1.5導入後のリーグ内 ${count} 試合を集計。縦の球団基準。緑：勝ち越し／赤：負け越し／—：記録なし。</small></p><div class="matrix-scroll314" tabindex="0" aria-label="リーグ戦対戦成績一覧"><table class="matrix-table314"><thead><tr><th>球団</th>${teams.map(heading).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
 const next=host.querySelector('.matrix-scroll314');if(next){next.scrollLeft=x;next.scrollTop=y;}
}
const view315=interView310;interView310=function(){view315();if($('leagueMatchups315')?.parentElement.open)leagueView315();};
// v320: conservative magic based on remaining fixtures and final winning percentage.
function magic320(world){
 const n=world.teams.length, rem=Array(n).fill(0), direct=Array.from({length:n},()=>Array(n).fill(0));
 for(const round of world.schedule.slice(world.day))for(const [a,b] of round){rem[a]++;rem[b]++;direct[a][b]++;direct[b][a]++;}
 const teams=world.teams, out={};
 // Match the standings order, including the deterministic club-index tie break.
 // Cross multiplication avoids rounding ties in projected win percentages.
 const beats=(w,l,v,k,i,j)=>{const diff=w*Math.max(1,v+k)-v*Math.max(1,w+l);return diff>0||(diff===0&&(w>v||(w===v&&i<j)));};
 for(let i=0;i<n;i++){
  const a=teams[i], rivals=teams.map((b,j)=>({b,j})).filter(({j})=>j!==i&&teamLeague493(teams[j],j)===teamLeague493(teams[i],i));
  const clinched=rivals.every(({b,j})=>beats(a.w,a.l+rem[i],b.w+rem[j],b.l,i,j));
  if(clinched){out[i]={magic:0,self:true};continue;}
  const self=rivals.every(({b,j})=>beats(a.w+rem[i],a.l,b.w+rem[j]-direct[i][j],b.l+direct[i][j],i,j));
  const otherSelf=rivals.some(({b,j})=>!beats(a.w+rem[i]-direct[i][j],a.l+direct[i][j],b.w+rem[j],b.l,i,j));
  let m=null;
  if(self&&!otherSelf){m=0;for(const {b,j} of rivals){let worst=0;for(let x=0;x<=rem[i];x++){let lo=0,hi=rem[j]+1;while(lo<hi){const y=(lo+hi)>>1;if(beats(a.w+x,a.l+rem[i]-x,b.w+rem[j]-y,b.l+y,i,j))hi=y;else lo=y+1;}if(lo>0)worst=Math.max(worst,x+Math.min(lo-1,rem[j])+1);}m=Math.max(m,worst);}if(m>rem[i])m=null;}
  out[i]={magic:m,self};
 }
 return {out,rem};
}
// 4.21.5: display/notice threshold only; retain the raw clinching calculation.
function visibleMagic4215(m){return Number.isInteger(m)&&m>=0&&m<30?m:null;}
function visibleMagicEvents4215(events){
 const lit=new Set();
 return events.filter(e=>{
  const m=e.text?.match(/^優勝マジック M(\d+)/);
  if(m){const shown=visibleMagic4215(Number(m[1]))!==null;if(shown)lit.add(e.team);else lit.delete(e.team);return shown;}
  if(e.text==='優勝マジック消滅'){const shown=lit.has(e.team);lit.delete(e.team);return shown;}
  if(e.text==='リーグ優勝決定！'||e.text==='地区優勝決定！')lit.delete(e.team);
  return true;
 });
}
function magicState4220(world,out,previous){
 const state=previous?.year===world.year?previous:{year:world.year,values:{},events:[]};
 const events=[...(state.events||[])];
 for(const [i,v] of Object.entries(out)){const old=visibleMagic4215(state.values?.[i]?.magic),now=visibleMagic4215(v.magic);if(old===now)continue;const text=now===0?(districtTrialWorld4236(world)?'地区優勝決定！':'リーグ優勝決定！'):now===null?'優勝マジック消滅':`優勝マジック M${now} 点灯`;if(now===0||now===null||old===null)events.push({day:world.day,team:world.teams[i].name,text,club:Number(i),league:teamLeague493(world.teams[i],Number(i))});}
 return {year:world.year,values:out,events};
}
function updateMagic320(){s.magic320=magicState4220(s,magic320(s).out,s.magic320);}
const economy320=economyDay;economyDay=function(){economy320();updateMagic320();};
const render320=render;render=function(){render320();if(!s||districtTrialWorld4236(s))return;const {out,rem}=magic320(s);const host=$('standings');if(!host)return;host.querySelectorAll('table').forEach((table,l)=>{const ranked=rankTeams4119(s.teams,l);const header=table.rows[0];if(!header)return;header.insertAdjacentHTML('beforeend','<th>残</th>');ranked.forEach(({i},j)=>{const row=table.rows[j+1];if(!row)return;const m=visibleMagic4215(out[i].magic),c=row.cells[6-1];if(m!==null&&c){const gap=j?c.textContent+' / ':'';c.innerHTML=escape252(gap)+`<strong class="magic320">${m===0?'優勝':'M'+m}</strong>`;}row.insertAdjacentHTML('beforeend',`<td>${rem[i]}</td>`);});});const events=s.magic320?.year===s.year?visibleMagicEvents4215(s.magic320.events||[]):[];if(events.length)host.insertAdjacentHTML('beforeend',`<details open><summary>優勝争いの通知</summary>${events.slice(-12).reverse().map(e=>`<p>第${e.day}試合日 ${escape252(e.team)}：${escape252(e.text)}</p>`).join('')}</details>`);};


// v3.3.0: postseason state is independent of regular-season records.
function csInit330(world){
 if(districtTrialWorld4236(world))return {year:world.year,names:world.teams.map(t=>t.name),series:[],players:{},done:false};
 if(world.cs330?.[world.year])return world.cs330[world.year];
 const leagues=[...new Set(world.teams.map((t,i)=>teamLeague493(t,i)))].sort((a,b)=>a-b);
 if(leagues.length===3)return (world.cs330??={})[world.year]={year:world.year,names:world.teams.map(t=>t.name),series:[],players:{},done:false,playoff4222:playoffPlan4222(world.teams)};
 const series=leagues.map(l=>{const seeds=world.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);return {league:l,seeds,stage:1,w:[0,0],games:[],winner:null};});
 return (world.cs330??={})[world.year]={year:world.year,names:world.teams.map(t=>t.name),series,players:{},done:false};
}
function csApply330(c,q,r){
 const ids=q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first];
 const stage=q.stage;q.games.push({stage,h:r.h,a:r.a,hr:r.hr,ar:r.ar,innings:r.innings,logs:r.logs,pitchOrder4121:r.pitchOrder4121,box266:r.box266});
 if(r.hr!==r.ar)q.w[ids.indexOf(r.hr>r.ar?r.h:r.a)]++;
 for(const [i,rows] of (r.box266||[]).entries())for(const p of rows){const team=i===0?r.h:r.a,key=team+':'+p.id,v=c.players[key]??={name:p.name,pos:p.pos,team};for(const k of statKeys)v[k]=(v[k]||0)+(p[k]||0);}
 const limit=stage===1?3:6,target=stage===1?2:4,played=q.games.filter(g=>g.stage===stage).length;
 if(Math.max(...q.w)>=target||played>=limit||q.w[0]>=q.w[1]+limit-played||q.w[1]>q.w[0]+limit-played){const winner=ids[q.w[1]>q.w[0]?1:0];if(stage===1){q.first=winner;q.firstWins=q.w.slice();q.stage=2;q.w=[1,0];}else{q.winner=winner;q.stage=3;}}
 c.done=c.series.every(x=>x.stage===3);
}
function csSim330(c,q){
 const ids=q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first];
 const original=s;let r;
 try{ s=JSON.parse(JSON.stringify({...original,history:[],cs330:{},results266:[],interleague310:{},interPlayers311:{},matchups313:{},leagueMatchups315:{}}));s.day=q.games.length;for(const t of s.teams)for(const p of t.players)p.fatigue=Math.max(0,(p.fatigue||0)-20);r=game(ids[0],ids[1]); }finally{s=original;}
 csApply330(c,q,r);return q.games.at(-1);
}
function csAdvance330(all=false){if(live||s.day!==seasonLength493(s.teams)||s.offStage)return;const c=csInit330(s);do{for(const q of c.series)if(q.stage!==3)csSim330(c,q);}while(all&&!c.done);save();render();}
let csYear330='current';
function csView330(){const host=$('cs330');if(!host||!s)return;const all=s.cs330||{},c=all[csYear330==='current'?s.year:csYear330];const name=i=>escape252(c.names[i]||'不明');host.innerHTML=`<label>年度 <select onchange="csYear330=this.value;csView330()"><option value="current">今季</option>${Object.keys(all).sort((a,b)=>b-a).map(y=>`<option ${csYear330===y?'selected':''}>${y}</option>`).join('')}</select></label>`;if(!c){host.innerHTML+='<p>レギュラーシーズン終了後に開催。</p>';return;}if(c.playoff4222){host.innerHTML+=playoffHTML4222(c);return;}host.innerHTML+=c.series.map(q=>`<h3>${escape252(leagueLabel(q.league))}リーグ CS</h3><p>1位 ${name(q.seeds[0])} ／ 2位 ${name(q.seeds[1])} ／ 3位 ${name(q.seeds[2])}</p><p>1st ${q.first==null?q.w.join(' - '):q.firstWins.join(' - ')+'：'+name(q.first)+' 突破'}</p>${q.stage>=2?`<p>Final ${name(q.seeds[0])} ${q.w.join(' - ')} ${name(q.first)}（1勝優位込み）</p>`:''}${q.winner!=null?`<p><b>CS突破：${name(q.winner)}</b></p>`:''}<div class="scroll"><table><tr><th>ステージ</th><th>ホーム</th><th>得点</th><th>ビジター</th></tr>${q.games.map(g=>`<tr><td>${g.stage===1?'1st':'Final'}</td><td>${name(g.h)}</td><td><button onclick="csDetail332(${c.year},${q.league},${q.games.indexOf(g)})">${g.hr} - ${g.ar}</button></td><td>${name(g.a)}</td></tr>`).join('')}</table></div>`).join('');const rows=Object.values(c.players);host.innerHTML+=`<details><summary>CS専用個人成績</summary><div class="scroll"><table><tr><th>選手</th><th>球団</th><th>打率</th><th>HR</th><th>打点</th><th>防御率</th><th>奪三振</th></tr>${rows.sort((a,b)=>(b.hr||0)-(a.hr||0)||(b.pk||0)-(a.pk||0)).map(p=>`<tr><td>${escape252(p.name)}</td><td>${name(p.team)}</td><td>${p.pos==='投'?'—':rate(p.h,p.ab)}</td><td>${p.hr||0}</td><td>${p.rbi||0}</td><td>${p.outs?(27*p.er/p.outs).toFixed(2):'—'}</td><td>${p.pk||0}</td></tr>`).join('')}</table></div></details>`;}
const off330=offStart;offStart=function(){if(s.day===seasonLength493(s.teams)&&!s.offStage&&!postDone340(s)){csAdvance330(true);return;}return off330();};
const offView330=renderOffseason;renderOffseason=function(){offView330();if(s.day!==seasonLength493(s.teams)||s.offStage)return;const c=csInit330(s);if(c.done)return;const host=open32?$('offBody32'):$('offseason');if(host)host.innerHTML=c.playoff4222?playoffHomeHTML4222(c):'<h3>クライマックスシリーズ</h3><p>レギュラーシーズン終了。CSを開催します。</p><button class="primary" onclick="csAdvance330()">CS 1試合日</button><button onclick="csAdvance330(true)">CS終了まで</button><button onclick="tab(2)">CS結果を見る</button>';};
const render330=render;render=function(){render330();csView330();};

// v331: home postseason controls and bounded automatic progression.
function csStage331(){
 if(districtTrialWorld4236(s))return;
 if(live||auto156!==null||s.day!==seasonLength493(s.teams)||s.offStage)return;
 const c=csInit330(s);if(c.playoff4222){playoffAdvance4222(c,true);return;}const stages=c.series.map(q=>q.stage);
 for(let n=0;n<6&&!c.done;n++){
  for(let i=0;i<c.series.length;i++){const q=c.series[i];if(q.stage!==3&&q.stage===stages[i])csSim330(c,q);}
  if(c.series.every((q,i)=>q.stage===3||q.stage!==stages[i]))break;
 }
 save();render();
}
const csAdvanceBase331=csAdvance330;
csAdvance330=function(all=false){if(open32){open32=false;stop32();}return csAdvanceBase331(all);};
const advance331=advance;
advance=function(n){if(s.day===seasonLength493(s.teams)&&!s.offStage&&!postDone340(s)){if(auto156===null&&!live)csAdvance330(n>1);return;}return advance331(n);};
const render331=render;
render=function(){
 const r=render331();if(!s||districtTrialWorld4236(s))return r;
 const busy=auto156!==null, post=s.day===seasonLength493(s.teams)&&!s.offStage, c=post?csInit330(s):null, active=post&&!c.done;
 const panel=$('autoPanel156');if(panel){const b=panel.querySelector('button[onclick="start222(\'season\')"]');if(b)b.textContent='ポストシーズンまで';const next=document.createElement('button');next.textContent='オフシーズンまで';next.disabled=busy||!!s.offStage||(post&&postDone340(s))||!!live;next.onclick=()=>start222('postoff');if(b)b.after(next);}
 const host=$('postHome331');if(host){host.hidden=!post;host.innerHTML=post?`<h3>${c.done?'ポストシーズン終了':'クライマックスシリーズ'}</h3>${c.series.map(q=>{const ids=q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first];return `<p>${escape252(leagueLabel(q.league))}：${q.stage===3?'突破 '+escape252(c.names[q.winner]):(q.stage===1?'1st ':'Final ')+escape252(c.names[ids[0]])+' '+q.w.join(' - ')+' '+escape252(c.names[ids[1]])}</p>`;}).join('')}${active?`<button onclick="csAdvance330()" ${busy?'disabled':''}>CS 1試合日</button><button onclick="csStage331()" ${busy?'disabled':''}>現在のステージ終了まで</button><button onclick="start222('postoff')" ${busy?'disabled':''}>オフシーズンまでオート</button>`:`<button onclick="openOff32()">オフシーズンへ</button>`}<button onclick="tab(2)">CS詳細</button>`:'';}
 if(host&&active&&c.playoff4222)host.innerHTML=playoffHomeHTML4222(c);
 const controls=$('regularControls331');if(controls)controls.hidden=!!post||!!s.offStage;
 return r;
};
// v332: postseason replay from the actual simulated game, without touching regular stats.
let csReplay332=null;
function csDetail332(year,league,index,watch=false){
 const c=s.cs330?.[year],g=c?.series.find(q=>q.league===league)?.games[index];if(!g)return;
 csReplay332={c,g,n:watch?0:(g.logs||[]).length};tab(1);csPaint332();
}
function csPaint332(){
 const host=$('csReplay332');if(!host||!csReplay332)return;
 const {c,g,n}=csReplay332,e=escape252,logs=g.logs||[],done=n>=logs.length,shown=logs.slice(0,n),score=done?[g.ar,g.hr]:(shown.at(-1)?.runs||[0,0]);
 const name=i=>e(c.names[i]||'不明');
 const table=(h,rows)=>'<div class="scroll"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
 let html=`<h3>${c.year}年 ${csReplay332.label||('CS '+(g.stage===1?'1st':'Final'))} 試合詳細</h3><button onclick="csReplay332=null;$('csReplay332').innerHTML=''">閉じる</button><p><b>${name(g.a)} ${score[0]} - ${score[1]} ${name(g.h)}</b></p>`;
 if(!g.logs){host.innerHTML=html+'<p>旧バージョンの試合は得点のみ保存されています。</p>';return;}
 if(!done)html+='<button onclick="csReplay332.n++;csPaint332()">次の打席・プレー</button><button onclick="csReplay332.n=csReplay332.g.logs.length;csPaint332()">最後まで見る</button>';
 if(done){const innings=g.innings||[];html+=table(['球団',...innings.map((_,i)=>i+1),'計'],[[name(g.a),...innings.map(x=>x[0]),g.ar],[name(g.h),...innings.map(x=>x[1]),g.hr]]);for(const [i,rows] of (g.box266||[]).entries()){html+='<h4>'+name(i?g.a:g.h)+'</h4>'+table(['野手','打数','安打','HR','打点','盗塁'],rows.filter(p=>p.pos!=='投').map(p=>[e(p.name),p.ab||0,p.h||0,p.hr||0,p.rbi||0,p.sb||0]))+table(['投手','投球回','奪三振','自責点','勝敗S'],pitchRows4121(rows,g,i).map(p=>[e(p.name),Math.floor((p.outs||0)/3)+'.'+(p.outs||0)%3,p.pk||0,p.er||0,p.w?'勝':p.l?'敗':p.sv?'S':'—']));}}
 html+='<h4>プレー経過</h4>'+shown.map(x=>`<div style="padding:4px;border-bottom:1px solid #475569;color:${['安打','二塁打','本塁打'].includes(x.event)?'#4ade80':['三振','凡退','併殺打'].includes(x.event)?'#f87171':'inherit'}">${x.inn}回${x.side?'裏':'表'} ${e(x.b||'')} ${e(x.event||'')} ${x.sc?'（'+x.sc+'得点）':''}</div>`).join('');host.innerHTML=html;
}
function csWatch332(){if(districtTrialWorld4236(s))return;if(live||auto156!==null||s.day!==seasonLength493(s.teams)||s.offStage)return;const c=csInit330(s),q=c.series.find(q=>q.stage!==3&&(q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first]).includes(s.club));if(!q)return;for(const z of c.series)if(z.stage!==3)csSim330(c,z);save();render();csDetail332(c.year,q.league,q.games.length-1,true);}
const render332=render;render=function(){const r=render332();if(!s)return r;const c=s.cs330?.[s.year],host=$('postHome331');if(host&&s.day===seasonLength493(s.teams)&&!s.offStage&&c&&!c.done&&c.series.some(q=>q.stage!==3&&(q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first]).includes(s.club))){const b=document.createElement('button');b.textContent='自球団CSを観戦';b.disabled=auto156!==null||!!live;b.onclick=csWatch332;host.append(b);}csPaint332();return r;};
// v340: Japan Series, independent postseason results.
function postDone340(w){return !!w.cs330?.[w.year]?.done && !!w.cs330[w.year].japan340?.done;}
function japanInit340(c){
 if(!c.done)return null;
 if(c.playoff4222){const p=c.playoff4222;if(!p.series.every(q=>q.done&&q.ids.includes(q.winner)))return null;
  const ids=p.series.map(q=>q.winner).sort((a,b)=>p.seeds.indexOf(a)-p.seeds.indexOf(b));if(new Set(ids).size!==2)return null;
  return c.japan340??={ids,w:[0,0],games:[],players:{},done:false,winner:null,homeSeed4222:0};
 }
 if(c.series.length!==2)return null;return c.japan340??={ids:c.series.map(q=>q.winner),w:[0,0],games:[],players:{},done:false,winner:null};
}
function japanApply340(j,r){j.games.push({h:r.h,a:r.a,hr:r.hr,ar:r.ar,innings:r.innings,logs:r.logs,pitchOrder4121:r.pitchOrder4121,box266:r.box266});if(r.hr!==r.ar)j.w[j.ids.indexOf(r.hr>r.ar?r.h:r.a)]++;for(const [i,rows] of (r.box266||[]).entries())for(const p of rows){const team=i?r.a:r.h,key=team+':'+p.id,v=j.players[key]??={name:p.name,pos:p.pos,team};for(const k of statKeys)v[k]=(v[k]||0)+(p[k]||0);}if(Math.max(...j.w)>=4){j.done=true;j.winner=j.ids[j.w[1]>j.w[0]?1:0];}}
function japanSim340(c,j){const n=j.games.length,first=j.homeSeed4222===0?0:c.year%2,home=n<2||n>=5?first:1-first;const original=s;let r;try{s=JSON.parse(JSON.stringify({...original,history:[],cs330:{},results266:[],interleague310:{},interPlayers311:{},matchups313:{},leagueMatchups315:{}}));s.day=n;r=game(j.ids[home],j.ids[1-home]);}finally{s=original;}japanApply340(j,r);}
const csBase340=csAdvance330;csAdvance330=function(all=false){if(live||s.day!==seasonLength493(s.teams)||s.offStage)return;const c=csInit330(s);if(!c.done){if(c.playoff4222){if(open32){open32=false;stop32();}playoffAdvance4222(c,all);if(!all||!c.done)return;}else{csBase340(all);if(!all)return;}}const j=japanInit340(c);if(!j||j.done)return;let n=0;do{japanSim340(c,j);}while(all&&!j.done&&++n<20);save();render();};
let japanYear340='current';
function japanView340(){const host=$('japan340');if(!host||!s)return;const all=s.cs330||{},c=all[japanYear340==='current'?s.year:japanYear340],j=c?.japan340;host.innerHTML=`<label>年度 <select onchange="japanYear340=this.value;japanView340()"><option value="current">今季</option>${Object.keys(all).sort((a,b)=>b-a).map(y=>`<option ${japanYear340===y?'selected':''}>${y}</option>`).join('')}</select></label>`;if(!j){host.innerHTML+=c?.playoff4222?'<p>プレーオフ準決勝終了後に開催。</p>':'<p>CS終了後に開催（旧年度の未開催記録は対象外）。</p>';return;}const name=i=>escape252(c.names[i]);host.innerHTML+=`<p><b>${name(j.ids[0])} ${j.w.join(' - ')} ${name(j.ids[1])}</b></p>${j.done?'<h3>日本一：'+name(j.winner)+'</h3>':''}<div class="scroll"><table><tr><th>試合</th><th>ホーム</th><th>得点</th><th>ビジター</th></tr>${j.games.map((g,i)=>`<tr><td>第${i+1}戦</td><td>${name(g.h)}</td><td><button onclick="japanDetail341(${c.year},${i})">${g.hr} - ${g.ar}</button></td><td>${name(g.a)}</td></tr>`).join('')}</table></div>`;}
const render340=render;render=function(){const r=render340();if(!s)return r;const c=s.cs330?.[s.year];if(s.day===seasonLength493(s.teams)&&!s.offStage&&c?.done){const j=japanInit340(c),host=$('postHome331');if(j&&host){host.innerHTML=`<h3>${j.done?'日本一決定':'日本シリーズ'}</h3><p>${escape252(c.names[j.ids[0]])} ${j.w.join(' - ')} ${escape252(c.names[j.ids[1]])}</p>${j.done?`<p>日本一：${escape252(c.names[j.winner])}</p><button onclick="openOff32()">オフシーズンへ</button>`:`<button onclick="csAdvance330()" ${auto156!==null?'disabled':''}>日本シリーズ 1試合</button><button onclick="start222('postoff')" ${auto156!==null?'disabled':''}>オフシーズンまでオート</button>`}<button onclick="tab(2)">日本シリーズ詳細</button>`;}}japanView340();return r;};
const offView340=renderOffseason;renderOffseason=function(){offView340();if(s.day===seasonLength493(s.teams)&&!s.offStage&&s.cs330?.[s.year]?.done&&!postDone340(s)){const host=open32?$('offBody32'):$('offseason');if(host)host.innerHTML='<h3>日本シリーズ</h3><button onclick="csAdvance330()">1試合進行</button><button onclick="csAdvance330(true)">シリーズ終了まで</button>';}};
// v341: Japan Series replay and independent player statistics.
function japanDetail341(year,index,watch=false){const c=s.cs330?.[year],g=c?.japan340?.games[index];if(!g)return;csReplay332={c,g,n:watch?0:(g.logs||[]).length,label:'日本シリーズ 第'+(index+1)+'戦'};tab(1);csPaint332();}
function japanWatch341(){if(districtTrialWorld4236(s))return;if(live||auto156!==null||s.day!==seasonLength493(s.teams)||s.offStage)return;const c=s.cs330?.[s.year],j=c?.japan340;if(!j||j.done||!j.ids.includes(s.club))return;japanSim340(c,j);save();render();japanDetail341(c.year,j.games.length-1,true);}
let japanMode341='bat',japanSort341='hr';
function japanStats341(){const host=$('japanStats341'),c=s.cs330?.[japanYear340==='current'?s.year:japanYear340],j=c?.japan340;if(!host||!j)return;const bat=japanMode341==='bat',num=(p,k)=>Number(p[k])||0,div=(a,b)=>b?a/b:null,fmt=(v,n=3)=>v===null?'—':v.toFixed(n),avg=p=>div(num(p,'h'),num(p,'ab')),ob=p=>div(num(p,'h')+num(p,'bb')+num(p,'hbp'),num(p,'ab')+num(p,'bb')+num(p,'hbp')+num(p,'sf')),sl=p=>div(num(p,'tb'),num(p,'ab')),ops=p=>ob(p)===null||sl(p)===null?null:ob(p)+sl(p),era=p=>div(27*num(p,'er'),num(p,'outs'));
 const cols=bat?[['g','試合'],['pa','打席'],['ab','打数'],['h','安打'],['avg','打率',avg],['hr','HR'],['rbi','打点'],['sb','盗塁'],['ob','出塁率',ob],['sl','長打率',sl],['ops','OPS',ops]]:[['g','登板'],['w','勝'],['l','敗'],['sv','S'],['hd','H'],['outs','投球回'],['era','防御率',era],['pk','奪三振'],['pbb','与四球'],['er','自責点']];
 const col=cols.find(x=>x[0]===japanSort341)||cols[bat?5:6],value=p=>col[2]?col[2](p):num(p,col[0]);const rows=Object.values(j.players||{}).filter(p=>bat?p.pos!=='投':p.pos==='投').sort((a,b)=>{const x=value(a),y=value(b);return x===null?(y===null?0:1):y===null?-1:col[0]==='era'?x-y:y-x;});
 host.innerHTML=`<h3>日本シリーズ専用個人成績</h3><button onclick="japanMode341='bat';japanSort341='hr';japanStats341()" ${bat?'disabled':''}>野手</button><button onclick="japanMode341='pit';japanSort341='era';japanStats341()" ${!bat?'disabled':''}>投手</button><label>並び順 <select onchange="japanSort341=this.value;japanStats341()">${cols.map(x=>`<option value="${x[0]}" ${col[0]===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label><div class="scroll"><table><tr><th>選手</th><th>球団</th>${cols.map(x=>'<th>'+x[1]+'</th>').join('')}</tr>${rows.map(p=>`<tr class="${p.team===s.club?'own':''}"><td>${escape252(p.name)}</td><td>${escape252(c.names[p.team]||'不明')}</td>${cols.map(([k,label,f])=>'<td>'+(f?fmt(f(p),k==='era'?2:3):k==='outs'?Math.floor(num(p,k)/3)+'.'+num(p,k)%3:num(p,k))+'</td>').join('')}</tr>`).join('')}</table></div>`;}
const japanViewBase341=japanView340;japanView340=function(){japanViewBase341();const host=$('japan340'),c=s.cs330?.[japanYear340==='current'?s.year:japanYear340];if(host&&c?.japan340){host.insertAdjacentHTML('beforeend','<div id="japanStats341"></div>');japanStats341();}};
const render341=render;render=function(){const r=render341();const j=s?.cs330?.[s.year]?.japan340,host=$('postHome331');if(host&&s.day===seasonLength493(s.teams)&&!s.offStage&&j&&!j.done&&j.ids.includes(s.club)){const b=document.createElement('button');b.textContent='日本シリーズを観戦';b.disabled=!!live||auto156!==null;b.onclick=japanWatch341;host.append(b);}return r;};
// v342: immutable MVP snapshots and championship history from completed series.
function japanMvp342(j){
 if(!j?.done)return null;if(j.mvp342)return j.mvp342;
 const n=(p,k)=>Number(p[k])||0;
 const candidates=Object.entries(j.players||{}).filter(([k,p])=>p.team===j.winner&&(p.pos==='投'?n(p,'outs')>0:n(p,'pa')>0)).map(([key,p])=>({key,p,score:p.pos==='投'?n(p,'outs')*.65+n(p,'pk')*.6+n(p,'w')*5+n(p,'sv')*4+n(p,'hd')*2-n(p,'er')*2-n(p,'pbb')*.4:n(p,'h')+n(p,'tb')*.65+n(p,'rbi')*1.5+n(p,'bb')*.6+n(p,'sb')*.7}));
 candidates.sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key));const best=candidates[0];if(!best)return null;return j.mvp342={...best.p,key:best.key,score:best.score};
}
const japanApplyBase342=japanApply340;japanApply340=function(j,r){japanApplyBase342(j,r);if(j.done)japanMvp342(j);};
function japanHistory342(world){
 const years=Object.values(world.cs330||{}).filter(c=>c.japan340?.done).sort((a,b)=>a.year-b.year), teams=new Map();let prev=null,streak=0;
 for(const c of years){const j=c.japan340;for(const id of j.ids){if(!teams.has(id))teams.set(id,{id,name:c.names[id],appear:0,wins:0,best:0});const t=teams.get(id);t.name=c.names[id];t.appear++;if(id===j.winner)t.wins++;}streak=prev&&prev.year===c.year-1&&prev.japan340.winner===j.winner?streak+1:1;const t=teams.get(j.winner);t.best=Math.max(t.best,streak);prev=c;}
 return {years,teams:[...teams.values()].sort((a,b)=>b.wins-a.wins||b.appear-a.appear||a.id-b.id)};
}
function japanMvpText342(p){if(!p)return '記録なし';const n=k=>Number(p[k])||0;return p.pos==='投'?`${n('w')}勝 ${n('sv')}S ${n('pk')}奪三振 防御率 ${n('outs')?(27*n('er')/n('outs')).toFixed(2):'—'}`:`打率 ${n('ab')?(n('h')/n('ab')).toFixed(3):'—'} HR ${n('hr')} 打点 ${n('rbi')}`;}
function japanHistoryView342(){const host=$('japanHistory342');if(!host||!s)return;const {years,teams}=japanHistory342(s),e=escape252;const table=(headers,rows)=>'<div class="scroll"><table><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';host.innerHTML=years.length?'<h3>歴代日本一・MVP</h3>'+table(['年度','日本一','準優勝','勝敗','MVP','受賞成績'],years.slice().reverse().map(c=>{const j=c.japan340,p=japanMvp342(j),i=j.ids.indexOf(j.winner);return [c.year,e(c.names[j.winner]),e(c.names[j.ids[1-i]]),j.w[i]+' - '+j.w[1-i],p?e(p.name):'記録なし',e(japanMvpText342(p))];}))+'<h3>球団別日本シリーズ記録</h3>'+table(['球団','日本一','出場','最多連覇'],teams.map(t=>[e(s.teams[t.id]?.name||t.name),t.wins,t.appear,t.best])):'<p>終了済みの日本シリーズ記録はありません。</p>';}
const japanViewBase342=japanView340;japanView340=function(){japanViewBase342();const c=s?.cs330?.[japanYear340==='current'?s.year:japanYear340],j=c?.japan340,host=$('japan340');if(host&&j?.done){const p=japanMvp342(j);host.insertAdjacentHTML('beforeend','<h3>日本シリーズMVP</h3><p>'+escape252(p?.name||'記録なし')+' '+escape252(japanMvpText342(p))+'</p>');}if($('japanHistoryPanel342')?.open)japanHistoryView342();};
const render342=render;render=function(){const r=render342();const c=s?.cs330?.[s.year],j=c?.japan340,host=$('postHome331');if(host&&s.day===seasonLength493(s.teams)&&!s.offStage&&j?.done){const p=japanMvp342(j);host.insertAdjacentHTML('beforeend','<h3>'+ (j.winner===s.club?'日本一おめでとう！':'日本シリーズMVP')+'</h3><p>MVP：'+escape252(p?.name||'記録なし')+' '+escape252(japanMvpText342(p))+'</p>');}return r;};

// v350: read-only historical record room, using saved regular-season snapshots.
const recordMetrics350={b:[['h','安打'],['hr','本塁打'],['rbi','打点'],['sb','盗塁'],['avg','打率'],['obp','出塁率'],['slg','長打率'],['ops','OPS'],['g','出場試合']],p:[['w','勝利'],['pk','奪三振'],['sv','セーブ'],['hd','ホールド'],['era','防御率'],['wp','勝率'],['outs','投球回'],['g','登板']]};
function recordData350(world,kind,period){const years=recordSeasons4219(world);const map=new Map(),rows=[];for(const y of years){const annual=new Map();for(const [i,t] of y.teams.entries())for(const p of t.players){if((p.pos==='投')!==(kind==='p'))continue;let r=annual.get(p.id);if(!r){r={id:p.id,name:p.name,pos:p.pos,team:t.name,teamId:i,year:y.year,days:y.days??seasonLength493(y.teams)};annual.set(p.id,r);}for(const k of statKeys)r[k]=(r[k]||0)+(Number(p[k])||0);}for(const r of annual.values()){if(period==='year'){if((y.days??seasonLength493(y.teams))===seasonLength493(y.teams))rows.push(r);continue;}let a=map.get(r.id);if(!a){a={...r};map.set(r.id,a);}else{for(const k of statKeys)a[k]+=r[k];a.team=r.team;a.teamId=r.teamId;a.year=r.year;a.days+=r.days;}}}return period==='year'?rows:[...map.values()];}
function rank350(rows,k,career){return rows.filter(p=>p.g>0&&qualified(p,k,career)&&Number.isFinite(metricValue(p,k))).sort((a,b)=>(k==='era'?1:-1)*(metricValue(a,k)-metricValue(b,k))||a.year-b.year||a.id-b.id);}
let room350={period:'career',kind:'b',metric:'hr'};
function roomSet350(key,value){room350[key]=value;if(key==='kind')room350.metric=value==='b'?'hr':'w';recordRoom350();}
function recordRoom350(){const el=$('recordRoom350');if(!el||!s)return;const {period,kind,metric:k}=room350,career=period==='career',rows=rank350(recordData350(s,kind,period),k,career),active=new Map(s.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i]))),ret=new Set((s.retired||[]).map(p=>p.id)),free=new Set((s.freeAgents||[]).map(p=>p.id));const opts=(key,items)=>`<select onchange="roomSet350('${key}',this.value)">${items.map(([v,n])=>`<option value="${v}" ${room350[key]===v?'selected':''}>${n}</option>`).join('')}</select>`;const val=p=>k==='outs'?Math.floor(p.outs/3)+'.'+p.outs%3:fmtMetric(metricValue(p,k),k);el.innerHTML=opts('period',[['career','通算記録'],['year','単年最高記録']])+opts('kind',[['b','野手'],['p','投手']])+opts('metric',recordMetrics350[kind])+`<p><small>保存済み一軍公式戦のみ。通算は今季を含む。単年は終了年度のみ。率部門は既存規定（通算2000打席・1000投球回・50勝）。</small></p><div class="scroll"><table><tr><th>順位</th><th>選手</th><th>球団（記録時）</th><th>記録</th><th>${career?'状態':'年度'}</th></tr>${rows.slice(0,30).map((p,i)=>`<tr class="${(career?(active.get(p.id)??p.teamId):p.teamId)===s.club?'own':''}"><td>${i&&metricValue(p,k)===metricValue(rows[i-1],k)?'同':i+1}</td><td><button onclick="recordDetail(${Number(p.id)})">${escape252(p.name)}</button></td><td>${escape252(p.team)}</td><td>${val(p)}</td><td>${career?(active.has(p.id)?'現役':ret.has(p.id)?'引退':free.has(p.id)?'自由契約':'所属なし'):p.year}</td></tr>`).join('')}</table></div><small>対象 ${rows.length}件・上位30件</small>`;}
const records350=renderRecords;renderRecords=function(){records350();if($('recordRoomPanel350')?.open)recordRoom350();};
// v351: persistent stop control, outside all render-owned panels.
function syncStop351(){const e=$('stopDock351');if(!e)return;e.hidden=auto156===null;document.body.classList.toggle('autoRunning351',auto156!==null);}
const stopBase351=stop156;stop156=function(){stopBase351();syncStop351();};
const startBase351=start156;start156=function(){try{return startBase351();}finally{syncStop351();}};
$('stopButton351').addEventListener('click',()=>{stop156();render();});
// Apply existing position palette after the new views have actually rendered.
function recordColors351(id){const root=$(id);if(!root||!s)return;const own=s.teams[s.club]?.name;const aliases=new Set([own,...Object.values(s.cs330||{}).map(c=>c.names?.[s.club])].filter(Boolean));const players=new Map();for(const t of s.teams)for(const p of t.players)players.set(p.name,p);for(const p of s.retired||[])if(!players.has(p.name))players.set(p.name,p);for(const p of s.freeAgents||[])if(!players.has(p.name))players.set(p.name,p);for(const p of Object.values(s.career264||{}))if(p.name&&!players.has(p.name))players.set(p.name,p);const historical=[];if(id==='cs330'||id==='japan340'||id==='japanHistory342')for(const c of Object.values(s.cs330||{})){historical.push(...Object.values(c.players||{}),...Object.values(c.japan340?.players||{}));}if(id==='interPlayers311'||id==='interAwards312')for(const a of Object.values(s.interPlayers311||{}))historical.push(...Object.values(a.players||{}));for(const p of historical)if(p.name&&!players.has(p.name))players.set(p.name,p);
 for(const el of root.querySelectorAll('td,button,p,b,h3')){if(el.children.length)continue;const t=el.textContent.trim(),p=players.get(t)||players.get(t.split('（')[0]);if(p){if(!el.classList.contains('name273')){if(['左','中','右','DH'].includes(p.pos)&&!palette273(p).length)paint273(el,{...p,pos:'外'});else paint273(el,p);}}if(aliases.has(t)){el.classList.add('clubOwn351');if(el.tagName==='TD'&&!['cs330','japan340','japanHistory342'].includes(id))el.closest('tr')?.classList.add('own');}if((el.tagName==='P'||el.tagName==='H3'||el.tagName==='B')&&/^(日本一：|CS突破：|優勝：)/.test(t))el.classList.add('gold351');}
 for(const table of root.querySelectorAll('table')){const headers=[...table.rows[0]?.cells||[]].map(c=>c.textContent.trim());for(const row of [...table.rows].slice(1)){for(const [i,cell] of [...row.cells].entries()){const h=headers[i]||'';if((h==='順位'||h==='順位・選手')&&/^1(?:位|\s|$)/.test(cell.textContent.trim()))cell.classList.add('gold351');if(['日本一','優勝球団','MVP'].includes(h)&&!/^\d+$/.test(cell.textContent.trim())&&cell.textContent.trim()!=='—')cell.classList.add('gold351');if(h==='状態'){const t=cell.textContent.trim();cell.classList.add(t==='現役'?'active351':t==='引退'?'retired351':'neutral351');}}const hi=headers.indexOf('ホーム'),ai=headers.indexOf('ビジター'),si=headers.indexOf('得点');if(hi>=0&&ai>=0&&si>=0){const m=row.cells[si]?.textContent.match(/(\d+)\s*-\s*(\d+)/);if(m&&+m[1]!==+m[2]){row.cells[+m[1]>+m[2]?hi:ai]?.classList.add('win351');row.cells[+m[1]>+m[2]?ai:hi]?.classList.add('loss351');}}}}
}
const roomBase351=recordRoom350;recordRoom350=function(){roomBase351();recordColors351('recordRoom350');};
const csColorBase351=csView330;csView330=function(){csColorBase351();recordColors351('cs330');};
const japanColorBase351=japanView340;japanView340=function(){japanColorBase351();recordColors351('japan340');};
const statsColorBase351=japanStats341;japanStats341=function(){statsColorBase351();recordColors351('japanStats341');};
const historyColorBase351=japanHistoryView342;japanHistoryView342=function(){historyColorBase351();recordColors351('japanHistory342');};
const interColorBase351=interView310;interView310=function(){interColorBase351();recordColors351('interleague310');};
const interPColorBase351=interPlayersView311;interPlayersView311=function(){interPColorBase351();recordColors351('interPlayers311');};
const interAColorBase351=interAwardsView312;interAwardsView312=function(){interAColorBase351();recordColors351('interAwards312');};
const renderBase351=render;render=function(){try{return renderBase351();}finally{syncStop351();}};
// v352: persistent, non-blocking milestone and counting-record news.
const milestone352={h:[500,1000,1500,2000,2500,3000],hr:[100,200,300,400,500,600,700],rbi:[500,1000,1500,2000],sb:[100,200,300,400,500],w:[50,100,150,200,250,300],pk:[500,1000,1500,2000,2500,3000],sv:[100,200,250,300,400],hd:[100,200,300,400]};
const labels352={h:'安打',hr:'本塁打',rbi:'打点',sb:'盗塁',w:'勝利',pk:'奪三振',sv:'セーブ',hd:'ホールド'};
let pastCache352=null;
function past352(w){const h=w.history||[],c=pastCache352;if(c&&c.w===w&&c.h===h&&c.n===h.length&&c.last===h.at(-1)&&c.year===w.year)return c;const totals=new Map(),best={};for(const y of h){if(y.year>=w.year)continue;const annual=new Map();for(const t of y.teams||[])for(const p of t.players||[]){const a=annual.get(p.id)||{};for(const k of Object.keys(labels352))a[k]=(a[k]||0)+(Number(p[k])||0);annual.set(p.id,a);}for(const [id,a] of annual){const t=totals.get(id)||{};for(const k of Object.keys(labels352)){t[k]=(t[k]||0)+a[k];best[k]=Math.max(best[k]||0,a[k]);}totals.set(id,t);}}return pastCache352={w,h,n:h.length,last:h.at(-1),year:w.year,totals,best};}
function snapshot352(w){const past=past352(w),rows=new Map(),leaders={};for(const [id,a] of past.totals)for(const k of Object.keys(labels352)){const key='career:'+k;leaders[key]=Math.max(leaders[key]||0,a[k]);}for(const k of Object.keys(labels352))leaders['year:'+k]=past.best[k]||0;for(const [team,t] of w.teams.entries())for(const p of t.players){const a=past.totals.get(p.id)||{},v={};for(const k of Object.keys(labels352)){v[k]=Number(p[k])||0;v['c'+k]=(a[k]||0)+v[k];leaders['year:'+k]=Math.max(leaders['year:'+k],v[k]);leaders['career:'+k]=Math.max(leaders['career:'+k]||0,v['c'+k]);}rows.set(p.id,{id:p.id,name:p.name,pos:p.pos,team,teamName:t.name,v});}return {rows,leaders};}
function events352(before,after){const out=[];for(const p of after.rows.values()){const old=before.rows.get(p.id);if(!old)continue;for(const k of Object.keys(labels352)){for(const n of milestone352[k])if(old.v['c'+k]<n&&p.v['c'+k]>=n)out.push({...p,type:'milestone',metric:k,value:n});for(const period of ['year','career']){const key=period+':'+k,v=p.v[(period==='career'?'c':'')+k],prior=before.leaders[key]||0;if(prior>0&&v>prior&&v===after.leaders[key])out.push({...p,type:period,metric:k,value:v,previous:prior});}}}return out;}
const developBase352=developDay;developDay=function(){const w=s; // game statistics are already updated; previous day baseline is captured at game entry.
 developBase352();if(baseline352&&baseline352.w===w&&baseline352.year===w.year&&baseline352.day<w.day){const now=snapshot352(w);for(const {v,...e} of events352(baseline352.snap,now)){(w.news352??=[]).push({...e,year:w.year,day:w.day});}baseline352={w,year:w.year,day:w.day,snap:now};}};
let baseline352=null;
const gameBase352=game;game=function(...args){if(s.day<seasonLength493(s.teams)&&(!baseline352||baseline352.w!==s||baseline352.year!==s.year||baseline352.day!==s.day))baseline352={w:s,year:s.year,day:s.day,snap:snapshot352(s)};return gameBase352(...args);};
const watchBase352=watchStart;watchStart=function(...args){if(s.day<seasonLength493(s.teams)&&!live)baseline352={w:s,year:s.year,day:s.day,snap:snapshot352(s)};return watchBase352(...args);};
let newsFilter352='own',newsType352='all';
function newsView352(){const el=$('news352');if(!el||!s)return;const all=(s.news352||[]).filter(e=>(newsFilter352==='all'||e.team===s.club)&&(newsType352==='all'||e.type===newsType352));el.innerHTML=`<label>球団 <select onchange="newsFilter352=this.value;newsView352()"><option value="own" ${newsFilter352==='own'?'selected':''}>自球団</option><option value="all" ${newsFilter352==='all'?'selected':''}>全球団</option></select></label><label>種類 <select onchange="newsType352=this.value;newsView352()">${[['all','すべて'],['milestone','節目達成'],['career','通算記録更新'],['year','単年記録更新']].map(([v,n])=>`<option value="${v}" ${newsType352===v?'selected':''}>${n}</option>`).join('')}</select></label><p>該当 ${all.length}件（最新100件表示）</p>`+all.slice(-100).reverse().map(e=>`<p class="newsItem352 ${e.team===s.club?'newsOwn352':''}"><small>${e.year}年 第${e.day}試合日</small><br><b>${e.type==='milestone'?'大記録達成':e.type==='career'?'歴代通算記録更新':'単年歴代記録更新'}</b>　<button onclick="openPlayer224(${Number(e.id)})">${escape252(e.name)}</button> ${escape252(e.teamName)}<br>${labels352[e.metric]} ${e.value.toLocaleString('ja-JP')}${e.previous!=null?'（従来 '+e.previous.toLocaleString('ja-JP')+'）':''}</p>`).join('');recordColors351('news352');}
const renderBase352=render;render=function(){const r=renderBase352();if($('newsPanel352')?.open)newsView352();const el=$('newsLatest352'),last=latestOwnNews4209(s);if(el)el.textContent=last?`${last.year}年 第${last.day}試合日：${last.name} ${labels352[last.metric]} ${last.value} ${last.type==='milestone'?'達成':'歴代記録更新'}`:'大記録ニュースはまだありません';return r;};
// v353: bounded maximum-speed batches, preserving daily simulation and stop checks.
function maxBatch353(){
 const draw=render, persist=persistBase2963, original=persist271;
 let dirty=false, count=0;const start=performance.now();
 // The existing daily coalescer calls persistBase2963 directly; intercept its
 // underlying save path via the batch-aware hook at its flush site instead.
 maxWindow353=true;maxDirty353=false;
 render=()=>{};
 try{do{const day=s.day;advance(1);count++;if(s.day===day)break;}while(auto156!==null&&!saveFailed291&&!blocked271&&s.day<seasonLength493(s.teams)&&count<10&&performance.now()-start<45);}
 finally{render=draw;maxWindow353=false;dirty=maxDirty353;maxDirty353=false;if(dirty)persist271();draw();}
}
let maxWindow353=false,maxDirty353=false;
// v354: club-specific records, read only and rendered on demand.
function clubData354(world,club,kind,period){const years=recordSeasons4219(world);const map=new Map(),rows=[];for(const y of years){const t=y.teams?.[club];if(!t)continue;for(const p of t.players||[]){if((p.pos==='投')!==(kind==='p')||!(p.g>0))continue;const r={id:p.id,name:p.name,pos:p.pos,team:t.name,teamId:club,year:y.year,days:y.days??seasonLength493(y.teams),first:y.year};for(const k of statKeys)r[k]=Number(p[k])||0;if(period==='year'){if((y.days??seasonLength493(y.teams))===seasonLength493(y.teams))rows.push(r);continue;}const a=map.get(p.id);if(!a)map.set(p.id,r);else{for(const k of statKeys)a[k]+=r[k];a.year=Math.max(a.year,r.year);a.first=Math.min(a.first,r.first);a.days+=r.days;}}}return period==='year'?rows:[...map.values()];}
let clubRoom354={club:null,kind:'b',period:'career',metric:'hr'};
function clubSet354(k,v){clubRoom354[k]=k==='club'?Number(v):v;if(k==='kind')clubRoom354.metric=v==='b'?'hr':'w';clubView354();}
function clubView354(){const el=$('clubRoom354');if(!el||!s)return;const q=clubRoom354,club=q.club??s.club,career=q.period==='career',k=q.metric;const rows=rank350(clubData354(s,club,q.kind,q.period),k,career),active=new Map(s.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i]))),ret=new Set((s.retired||[]).map(p=>p.id));const select=(key,items,value)=>`<select onchange="clubSet354('${key}',this.value)">${items.map(([v,n])=>`<option value="${v}" ${String(v)===String(value)?'selected':''}>${escape252(n)}</option>`).join('')}</select>`;el.innerHTML=select('club',s.teams.map((t,i)=>[i,t.name]),club)+select('period',[['career','球団通算'],['year','球団単年']],q.period)+select('kind',[['b','野手'],['p','投手']],q.kind)+select('metric',recordMetrics350[q.kind],k)+`<p><small>保存済み年度の所属球団別成績。通算は今季を含み、単年は終了年度のみ。年度途中の移籍は旧データでは分割できません。率部門は既存規定。</small></p><div class="scroll"><table><tr><th>順位</th><th>選手</th><th>記録</th><th>${career?'記録期間':'年度'}</th><th>状態</th></tr>${rows.slice(0,30).map((p,i)=>`<tr class="${club===s.club?'own':''}"><td>${i&&metricValue(p,k)===metricValue(rows[i-1],k)?'同':i+1}</td><td><button onclick="recordDetail(${Number(p.id)})">${escape252(p.name)}</button></td><td>${k==='outs'?Math.floor(p.outs/3)+'.'+p.outs%3:fmtMetric(metricValue(p,k),k)}</td><td>${career?p.first+'–'+p.year:p.year}</td><td>${active.has(p.id)?(active.get(p.id)===club?'現役':'他球団'):ret.has(p.id)?'引退':'所属なし'}</td></tr>`).join('')}</table></div><small>対象 ${rows.length}件・上位30件</small>`;recordColors351('clubRoom354');}
const records354=renderRecords;renderRecords=function(){records354();if($('clubPanel354')?.open)clubView354();};
// v360: historical club records, calculated only when requested.
function clubHistory360(world){
 const years=new Map((world.history||[]).map(y=>[Number(y.year),y]));
 if(world.day>=seasonLength493(world.teams)&&!years.has(world.year))years.set(world.year,{year:world.year,teams:world.marketSnapshot||world.teams});
 const rows=[];for(const [year,y] of [...years].sort((a,b)=>a[0]-b[0])){const limit=seasonLength493(y.teams);if((y.days??limit)<limit)continue;const groups=new Map();for(const [id,t] of (y.teams||[]).entries()){if(!t||!(t.w+t.l+(t.d||0)>=limit))continue;const r={id,year,name:t.name,w:t.w,l:t.l,d:t.d||0,rf:t.rf,ra:t.ra,hr:Array.isArray(t.players)?t.players.reduce((a,p)=>a+(Number(p.hr)||0),0):null,pct:pct(t)};const l=teamLeague493(t,id);if(!groups.has(l))groups.set(l,[]);groups.get(l).push(r);}for(const g of groups.values()){g.sort((a,b)=>b.pct-a.pct||b.w-a.w||a.id-b.id);g.forEach((r,i)=>{r.rank=i+1;r.last=i===g.length-1&&g.length===y.teams.filter((t,i)=>teamLeague493(t,i)===teamLeague493(y.teams[r.id],r.id)).length;r.complete=g.length===y.teams.filter((t,i)=>teamLeague493(t,i)===teamLeague493(y.teams[r.id],r.id)).length;rows.push(r);});}}
 const teams=world.teams.map((t,id)=>({id,name:t.name,w:0,l:0,d:0,years:0,titles:0,best:0,worst:0,streak:0,lastStreak:0,pct:0}));for(const t of teams){let prev=null,a=0,b=0;for(const r of rows.filter(r=>r.id===t.id)){t.w+=r.w;t.l+=r.l;t.d+=r.d;t.years++;if(r.complete){t.best=t.best?Math.min(t.best,r.rank):r.rank;t.worst=Math.max(t.worst,r.rank);if(r.rank===1)t.titles++;}a=r.complete&&r.rank===1?(prev===r.year-1?a+1:1):0;b=r.last?(prev===r.year-1?b+1:1):0;t.streak=Math.max(t.streak,a);t.lastStreak=Math.max(t.lastStreak,b);prev=r.year;}t.pct=pct(t);}return {rows,teams};}
let clubChoice360=null,clubMetric360='w';
function clubView360(){const host=$('clubHistory360');if(!host||!s)return;const {rows,teams}=clubHistory360(s),id=clubChoice360??s.club,e=escape252,fmt=v=>v==null?'—':v,rate360=r=>r.w+r.l?r.pct.toFixed(3):'—',table=(heads,rs)=>'<div class="scroll"><table><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rs.map(r=>'<tr class="'+(r.id===s.club?'own':'')+'">'+r.cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>',metrics=[['w','最多勝'],['pct','最高勝率'],['rf','最多得点'],['hr','最多本塁打'],['ra','最少失点']];const ranked=rows.filter(r=>Number.isFinite(r[clubMetric360])).sort((a,b)=>clubMetric360==='ra'?a.ra-b.ra:b[clubMetric360]-a[clubMetric360]);host.innerHTML='<p><small>終了済みレギュラーシーズンのみ。順位は保存済み勝率・勝数順で再計算。同率同勝数は球団ID順。旧年度の欠損は対象外。</small></p><h3>球団通算成績</h3>'+table(['球団','年度数','勝','敗','分','勝率','優勝','最多連覇','連続最下位','最高順位','最低順位'],teams.slice().sort((a,b)=>b.w-a.w).map(t=>({id:t.id,cells:[e(t.name),t.years,t.w,t.l,t.d,rate360(t),t.titles,t.streak,t.lastStreak,t.best||'—',t.worst||'—']})))+'<h3>単年歴代記録</h3><select onchange="clubMetric360=this.value;clubView360()">'+metrics.map(([k,n])=>`<option value="${k}" ${k===clubMetric360?'selected':''}>${n}</option>`).join('')+'</select>'+table(['順位','年度','球団','記録'],ranked.slice(0,30).map((r,i)=>({id:r.id,cells:[i===0?'<span style="color:#d4af37;font-weight:bold">1</span>':i+1,r.year,e(r.name),clubMetric360==='pct'?rate360(r):fmt(r[clubMetric360])]})))+'<h3>球団別年度成績</h3><select onchange="clubChoice360=Number(this.value);clubView360()">'+teams.map(t=>`<option value="${t.id}" ${t.id===id?'selected':''}>${e(t.name)}</option>`).join('')+'</select>'+table(['年度','順位','勝','敗','分','勝率','得点','失点','HR'],rows.filter(r=>r.id===id).reverse().map(r=>({id:r.id,cells:[r.year,r.complete?(r.rank===1?'<span style="color:#d4af37;font-weight:bold">優勝</span>':r.rank):'—',r.w,r.l,r.d,rate360(r),fmt(r.rf),fmt(r.ra),fmt(r.hr)]})));}
const records360=renderRecords;renderRecords=function(){records360();if($('clubHistoryPanel360')?.open)clubView360();};
// v361: club history dashboard, derived from saved seasons only.
const clubViewBase361=clubView360;
function clubTimeline361(world,id){return clubHistory360(world).rows.filter(r=>r.id===id).map(r=>{const c=world.cs330?.[r.year],j=c?.japan340,q=c?.series?.find(q=>q.seeds?.includes(id)),semi=c?.playoff4222?.series.find(q=>q.ids.includes(id));return {...r,post:j?.done&&j.ids.includes(id)?(j.winner===id?'日本一':'日本シリーズ準優勝'):semi?.done?(semi.winner===id?'日本シリーズ進出':'プレーオフ敗退'):semi?'プレーオフ出場':q?.winner===id?'CS突破':q?.done||c?.done&&q?'CS敗退':q?'CS出場':'—'};});}
clubView360=function(){clubViewBase361();const host=$('clubHistory360');if(!host||!s)return;const id=clubChoice360??s.club,rows=clubTimeline361(s,id),e=escape252;if(!rows.length)return;const known=rows.filter(r=>r.complete),recent=known.slice(-30),width=Math.max(320,recent.length*29+55),rankCount=rankScale4219(s),height=55+rankCount*25,x=i=>40+i*(width-55)/Math.max(1,recent.length-1),y=r=>15+(r-1)*25;let line='',prev=null;for(const [i,r] of recent.entries()){line+=(prev!==null&&r.year===prev+1?' L':' M')+x(i)+' '+y(r.rank);prev=r.year;}const chart=`<div class="scroll"><svg role="img" aria-label="年度別順位推移" viewBox="0 0 ${width} ${height}" style="width:${width}px;max-width:none;height:${height}px;color:inherit">${Array.from({length:rankCount},(_,i)=>`<line x1="35" x2="${width-10}" y1="${y(i+1)}" y2="${y(i+1)}" stroke="currentColor" opacity=".15"/><text x="3" y="${y(i+1)+4}" fill="currentColor" font-size="11">${i+1}位</text>`).join('')}<path d="${line}" fill="none" stroke="#60a5fa" stroke-width="2"/>${recent.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r.rank)}" r="4" fill="${r.rank===1?'#d4af37':'#60a5fa'}"><title>${r.year}年 ${r.rank}位</title></circle>${i%Math.max(1,Math.ceil(recent.length/8))===0||i===recent.length-1?`<text x="${x(i)}" y="${height-11}" fill="currentColor" text-anchor="middle" font-size="10">${r.year}</text>`:''}`).join('')}</svg></div>`;const wins=rows.filter(r=>r.post==='日本一').length,appear=rows.filter(r=>r.post==='日本一'||r.post==='日本シリーズ準優勝').length;const best=rows.reduce((a,b)=>a.w>=b.w?a:b),worst=rows.reduce((a,b)=>a.w<=b.w?a:b);host.insertAdjacentHTML('beforeend',`<h3>${e(s.teams[id].name)} 球団史</h3><p>日本一 <b style="color:#d4af37">${wins}回</b> ／ 日本シリーズ出場 ${appear}回 ／ 記録年度 ${rows.length}年</p><h4>順位推移（直近30記録年度）</h4>${chart}<p>最多勝利：${best.year}年 ${best.w}勝 ／ 最少勝利：${worst.year}年 ${worst.w}勝</p><h4>年度別ポストシーズン結果</h4><div class="scroll"><table><tr><th>年度</th><th>リーグ順位</th><th>勝率</th><th>ポストシーズン</th></tr>${rows.slice().reverse().map(r=>`<tr class="${id===s.club?'own':''}"><td>${r.year}</td><td>${r.complete?r.rank:'—'}</td><td>${r.pct.toFixed(3)}</td><td style="${r.post==='日本一'?'color:#d4af37;font-weight:bold':r.post==='日本シリーズ準優勝'?'color:#93c5fd':''}">${r.post}</td></tr>`).join('')}</table></div><small>— は未出場または保存記録なし。順位は既存の再計算方式。</small>`);};
// v370: club contribution, derived on demand from archived regular seasons.
function contribution370(world,club){
 const years=new Map((world.history||[]).map(y=>[Number(y.year),y]));if(!years.has(world.year))years.set(world.year,{year:world.year,teams:world.marketSnapshot||world.teams,days:world.day});
 const titles=new Map(clubHistory360(world).rows.filter(r=>r.id===club&&r.complete).map(r=>[r.year,r.rank===1]));const map=new Map();
 for(const [year,y] of years){const t=y.teams?.[club];if(!t)continue;for(const p of t.players||[]){let a=map.get(p.id);if(!a){a={id:p.id,name:p.name,pos:p.pos,years:0,first:year,last:year,g:0,h:0,hr:0,rbi:0,sb:0,w:0,sv:0,hd:0,pk:0,outs:0,main:0,titles:0,japan:0};map.set(p.id,a);}a.first=Math.min(a.first,year);a.last=Math.max(a.last,year);if(year!==world.year||(y.days??world.day)>=seasonLength493(y.teams))a.years++;for(const k of ['g','h','hr','rbi','sb','w','sv','hd','pk','outs'])a[k]+=Math.max(0,Number(p[k])||0);const main=p.pos==='投'?((p.outs||0)>=240||(p.g||0)>=35):(p.g||0)>=80;if(main)a.main++;if(main&&titles.get(year))a.titles++;const j=world.cs330?.[year]?.japan340;if(main&&j?.done&&j.winner===club)a.japan++;}}
 return [...map.values()].map(a=>{const performance=a.pos==='投'?a.w*1.2+a.sv*.6+a.hd*.4+a.pk*.025+a.outs*.008:a.h*.07+a.hr*.25+a.rbi*.035+a.sb*.12;const score=Math.round(a.years*5+a.main*5+a.titles*5+a.japan*8+performance);return {...a,score,rank:score>=750?'S':score>=400?'A':score>=180?'B':score>=70?'C':'D'};}).sort((a,b)=>b.score-a.score||a.id-b.id);
}
let contributionClub370=null,contributionFilter370='all';
function contributionView370(){const el=$('contribution370');if(!el||!s)return;const club=contributionClub370??s.club,active=new Map(s.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i]))),ret=new Set((s.retired||[]).map(p=>p.id)),status=p=>active.has(p.id)?active.get(p.id)===club?'現役':'他球団':ret.has(p.id)?'引退':'所属なし',rows=contribution370(s,club).filter(p=>contributionFilter370==='all'||status(p)===contributionFilter370),colors={S:'#d4af37',A:'#ef9696',B:'#edc68c',C:'#a5c9e8',D:'#a9c9a2'};el.innerHTML=`<select onchange="contributionClub370=Number(this.value);contributionView370()">${s.teams.map((t,i)=>`<option value="${i}" ${i===club?'selected':''}>${escape252(t.name)}</option>`).join('')}</select><select onchange="contributionFilter370=this.value;contributionView370()">${['all','現役','他球団','引退','所属なし'].map(v=>`<option value="${v}" ${v===contributionFilter370?'selected':''}>${v==='all'?'全選手':v}</option>`).join('')}</select><p><small>保存済み年度の在籍・成績・主力年数・優勝貢献から算出する暫定評価。年度途中の移籍は分割できない場合があります。今季の成績も反映。新基準：S 750以上、A 400以上、B 180以上、C 70以上。</small></p><div class="scroll"><table><tr><th>選手</th><th>評価</th><th>点</th><th>在籍年度数</th><th>主力年数</th><th>優勝貢献</th><th>日本一貢献</th><th>状態</th></tr>${rows.slice(0,100).map(p=>`<tr class="${club===s.club?'own':''}"><td><button onclick="recordDetail(${Number(p.id)})">${escape252(p.name)}</button></td><td><b style="color:${colors[p.rank]}">${p.rank}</b></td><td>${p.score}</td><td>${p.years}</td><td>${p.main}</td><td>${p.titles}</td><td>${p.japan}</td><td>${status(p)}</td></tr>`).join('')}</table></div><small>対象 ${rows.length}人・上位100人。引退試合はB以上、球団殿堂はSが対象。</small>`;recordColors351('contribution370');}
const records370=renderRecords;renderRecords=function(){records370();if($('contributionPanel370')?.open)contributionView370();};
// v371: optional retirement exhibition, isolated from official records.
function farewellDone4131(id){return (s.farewell456||[]).some(z=>z.id===id)||(s.farewell371||[]).some(z=>z.id===id);}
function farewellEligible371(id){return !farewellDone4131(id)&&s.offStage===1&&s.draft?.slots.some(x=>x.team===s.club&&x.id===id)&&['引退了承','説得不成立・引退'].includes(s.retireDecisions?.[id]);}
function farewell371(id){
 if(!farewellEligible371(id)||auto156!==null||live)return;
 const original=s,club=s.club,p=s.teams[club].players.find(p=>p.id===id),c=contribution370(s,club).find(p=>p.id===id);
 if(!p||!c||!['S','A','B'].includes(c.rank)||(s.farewell371||[]).some(x=>x.year===s.year&&x.id===id))return;
 if(!confirm(p.name+'の引退記念試合を開催しますか？（公式記録対象外）'))return;
 const opp=s.teams.findIndex((t,i)=>i!==club&&teamLeague493(t,i)===teamLeague493(s.teams[club],club));if(opp<0)return;
 let r;try{
 s=JSON.parse(JSON.stringify({...original,history:[],cs330:{},results266:[],interleague310:{},interPlayers311:{},matchups313:{},leagueMatchups315:{}}));s.day=0;
 const t=s.teams[club],q=t.players.find(p=>p.id===id);q.farm=false;q.injury=0;q.fatigue=0;t.bench255=(t.bench255||[]).filter(x=>x!==id);
 if(q.pos==='投'){t.rotation=[id,...(t.rotation||[]).filter(x=>x!==id)].slice(0,6);}else{const pool=t.players.filter(p=>p.pos!=='投'&&!p.farm&&!p.injury&&p.id!==id);t.order=[id,...pool.slice(0,8).map(p=>p.id)];const cfg=config238(t);cfg.mode='manual';cfg.left=[];cfg.fixed=[id];}
 r=game(club,opp);
 }catch(e){console.error(e);}finally{s=original;}
 const box=r?.box266?.[0]?.find(p=>p.id===id);if(!box||!(box.pa||box.outs||box.g)){alert('引退選手を出場させられませんでした。開催は記録されていません。');return;}
 (s.farewell371??=[]).push({year:s.year,id,name:p.name,club,team:s.teams[club].name,opponent:s.teams[opp].name,rank:c.rank,score:c.score,years:c.years,hr:r.hr,ar:r.ar,stat:box});save();render();alert(p.name+'選手、長年のご活躍ありがとうございました！');
}
function farewellText371(x){const b=x.stat||{};return `<b>${name4197(x.id,x.name,b.pos)}</b> ${x.year}年 ／ 貢献度 ${x.rank}（${x.score}pt）／ 在籍 ${x.years}年<br>${escape252(x.team)} ${x.hr} - ${x.ar} ${escape252(x.opponent)}<br>${b.pos==='投'?`${Math.floor((b.outs||0)/3)}.${(b.outs||0)%3}回・${b.pk||0}奪三振`:`${b.ab||0}打数 ${b.h||0}安打 ${b.hr||0}本塁打`}<br><small>長年のご活躍ありがとうございました！</small>`;}
const off371=renderOffseason;renderOffseason=function(){off371();if(s.day!==seasonLength493(s.teams)||s.offStage!==1||!open32)return;const host=$('offBody32');if(!host)return;const slots=s.draft?.slots.filter(x=>x.team===s.club)||[];if(!slots.length)return;const rows=new Map(contribution370(s,s.club).map(p=>[p.id,p]));host.insertAdjacentHTML('beforeend',`<h3>引退記念試合・セレモニー</h3><small>貢献度B以上・引退了承後に任意開催。公式戦成績・収支には反映しません。</small>${slots.map(x=>{const c=rows.get(x.id),p=s.teams[s.club].players.find(p=>p.id===x.id),done=(s.farewell371||[]).find(z=>z.year===s.year&&z.id===x.id);if(!p||!c||!['S','A','B'].includes(c.rank))return '';return `<p>${done?farewellText371(done):`${escape252(p.name)} 貢献度 ${c.rank}（${c.score}pt） ${farewellEligible371(p.id)?`<button onclick="farewell371(${p.id})">引退試合を開催</button>`:'引退確定後に開催可能'}`}</p>`;}).join('')}`);};
function farewellHistory371(){const el=$('farewellHistory371');if(!el)return;el.innerHTML=(s.farewell371||[]).slice().reverse().map(x=>`<p>${farewellText371(x)}</p>`).join('')||'<p>開催記録なし</p>';}
const records371=renderRecords;renderRecords=function(){records371();if($('farewellPanel371')?.open)farewellHistory371();};
// v372: optional club hall of fame, persistent induction snapshots.
let hallClub372=null;
function hallCandidates372(club){const retired=new Map((s.retired||[]).map(p=>[p.id,p]));const active=new Set(s.teams.flatMap(t=>t.players.map(p=>p.id)));const inducted=new Set((s.hall372||[]).filter(p=>p.club===club).map(p=>p.id));return contribution370(s,club).filter(p=>p.rank==='S'&&retired.has(p.id)&&!active.has(p.id)&&!inducted.has(p.id)).map(p=>({...p,retiredYear:retired.get(p.id).year}));}
function induct372(id){if(auto156!==null||live)return;const club=s.club,p=hallCandidates372(club).find(p=>p.id===id);if(!p||!confirm(p.name+'選手を球団殿堂入りにしますか？'))return;(s.hall372??=[]).push({...p,club,inductedYear:s.year});save();hallView372();}
function hallView372(){const el=$('hall372');if(!el||!s)return;const club=hallClub372??s.club,rows=(s.hall372||[]).filter(p=>p.club===club).slice().reverse(),candidates=hallCandidates372(club),e=escape252;const table=(items,inducted)=>items.length?`<div class="scroll"><table><tr><th>選手</th><th>貢献度</th><th>在籍</th><th>引退年</th><th>${inducted?'殿堂入り年':'選考'}</th></tr>${items.map(p=>`<tr class="${club===s.club?'own':''}"><td><button onclick="recordDetail(${Number(p.id)})">${e(p.name)}</button></td><td class="gold351">${e(p.rank)} ${p.score}pt</td><td>${p.years}年</td><td>${p.retiredYear??'—'}</td><td>${inducted?p.inductedYear:club===s.club?`<button onclick="induct372(${Number(p.id)})">殿堂入り</button>`:'候補'}</td></tr>`).join('')}</table></div>`:'<p>該当選手なし</p>';el.innerHTML=`<select onchange="hallClub372=Number(this.value);hallView372()">${s.teams.map((t,i)=>`<option value="${i}" ${i===club?'selected':''}>${e(t.name)}</option>`).join('')}</select><p><small>引退済み・球団貢献度Sが暫定条件。自球団のみ任意選考。殿堂入り時の評価を保存します。</small></p><h3 class="gold351">球団殿堂入り ${rows.length}人</h3>${table(rows,true)}<h3>殿堂入り候補</h3>${table(candidates,false)}`;recordColors351('hall372');}
const records372=renderRecords;renderRecords=function(){records372();if($('hallPanel372')?.open)hallView372();};
// v373: permanent retired numbers, strict career and club eligibility.
let numberClub373=null;
function eliteReasons455(c){return (c.pos==='投'?[['w',300,'勝'],['pk',3500,'奪三振'],['sv',400,'セーブ'],['hd',400,'ホールド']]:[['h',3000,'安打'],['hr',600,'本塁打']]).filter(([k,n])=>(c[k]||0)>=n).map(([k,n,l])=>n+l);}
function candidates373(club){const retired=new Map((s.retired||[]).map(p=>[p.id,p])),active=new Set(s.teams.flatMap(t=>t.players.map(p=>p.id))),done=s.numbers373||[],career=new Map([...recordData350(s,'b','career'),...recordData350(s,'p','career')].map(p=>[p.id,p]));return contribution370(s,club).flatMap(p=>{const r=retired.get(p.id),c=career.get(p.id);if(!r||!c||active.has(p.id)||p.rank!=='S'||p.years<15||done.some(x=>x.club===club&&x.id===p.id))return [];const reasons=eliteReasons455(c);if(!reasons.length)return [];const keys=p.pos==='投'?['w','pk','sv','hd']:['h','hr'];const share=Math.max(...keys.filter(k=>({w:300,pk:3500,sv:400,hd:400,h:3000,hr:600}[k])<=(c[k]||0)).map(k=>(p[k]||0)/c[k]));if(share<.6)return [];const hist=(r.numberHistory16||[]).filter(x=>x.team===s.teams[club].name);const number=r.team===club?r.number16:hist.at(-1)?.number;return [{...p,number,retiredYear:r.year,career:c,reasons,share}];});}
function retireNumber373(id){if(auto156!==null||live)return;const club=s.club,p=candidates373(club).find(x=>x.id===id);if(!p)return;const n=p.number;if(!Number.isInteger(n)||n<0||n>99)return alert('当時の背番号記録がありません');if((s.numbers373||[]).some(x=>x.club===club&&x.number===n)||s.teams[club].players.some(x=>x.number16===n))return alert('既に使用中の番号です。現役選手の背番号を変更してください。');if(!confirm(p.name+'選手の背番号 '+n+' を永久欠番にしますか？'))return;(s.numbers373??=[]).push({id:p.id,name:p.name,pos:p.pos,club,number:n,year:s.year,score:p.score,years:p.years,main:p.main,titles:p.titles,japan:p.japan,reasons:p.reasons,share:p.share,clubStats:Object.fromEntries(['h','hr','w','pk','sv','hd'].map(k=>[k,p[k]||0]))});save();render();numberView373();}
function numberView373(){const el=$('number373');if(!el||!s)return;const club=numberClub373??s.club,e=escape252,rows=(s.numbers373||[]).filter(x=>x.club===club),cand=candidates373(club);el.innerHTML=`<select onchange="numberClub373=Number(this.value);numberView373()">${s.teams.map((t,i)=>`<option value="${i}" ${i===club?'selected':''}>${e(t.name)}</option>`).join('')}</select><p><small>暫定条件：引退・貢献度S・在籍15年以上・通算3000安打/600本塁打/300勝/3500奪三振/400セーブ/400ホールドのいずれか（野手・投手別）、達成した記録のうち1項目以上を当球団で60%以上記録。</small></p><h3>永久欠番 ${rows.length}人</h3>${rows.map(p=>`<p class="gold351"><b>#${p.number}</b> <button onclick="recordDetail(${Number(p.id)})">${e(p.name)}</button> ${p.year}年認定 ${p.reasons?`／ ${e(p.reasons.join("・"))} ／ 在籍${p.years}年 ／ 優勝貢献${p.titles}回・日本一${p.japan}回`:"／ 旧認定記録"}</p>`).join('')||'<p>認定なし</p>'}<h3>候補</h3>${cand.map(p=>`<p><button onclick="recordDetail(${Number(p.id)})">${e(p.name)}</button> ${p.years}年 ${p.score}pt ／ ${e(p.reasons.join("・"))} ／ 球団内割合 ${Math.round(p.share*100)}% ／ 主力${p.main}年・優勝${p.titles}回・日本一${p.japan}回 ／ ${p.pos==='投'?`${p.w}勝 ${p.pk}奪三振 ${p.sv}S ${p.hd}H`:`${p.h}安打 ${p.hr}本塁打`} ／ 背番号 ${p.number??'不明'} ${club===s.club&&Number.isInteger(p.number)?`<button onclick="retireNumber373(${Number(p.id)})">永久欠番に認定</button>`:''}</p>`).join('')||'<p>候補なし</p>'}`;recordColors351('number373');}
const records373=renderRecords;renderRecords=function(){records373();if($('numberPanel373')?.open)numberView373();};
// v380: read-only own-club recruitment analysis, evaluated on demand.
function needsRows380(t){
 const ps=t.players, avg=(p,keys)=>keys.reduce((a,k)=>a+(Number(p.a?.[k])||0),0)/keys.length;
 const groups=[...['捕','一','二','三','遊','外'].map(k=>({k,label:k==='外'?'外野':k,target:k==='外'?6:2,young:k==='外'?2:1,match:p=>p.pos===k||(k==='外'&&['左','中','右'].includes(p.pos)),score:p=>avg(p,[0,1,5,6,7])})),...['starter','relief','closer'].map((k,i)=>({k,label:['先発','中継ぎ','抑え'][i],target:[6,5,1][i],young:[2,2,1][i],match:p=>{if(p.pos!=='投')return false;const a=p.roleApt248||aptitude21(p);return ['starter','relief','closer'].sort((x,y)=>(a[y]||0)-(a[x]||0))[0]===k;},score:p=>Math.round(avg(p,[1,2,3,4])*.7+((p.roleApt248||aptitude21(p))[k]||0)*.3)}))];
 return groups.map(g=>{const pool=ps.filter(g.match),ready=pool.filter(p=>!p.farm&&!p.injury),young=pool.filter(p=>p.age<=24),sorted=pool.slice().sort((a,b)=>g.score(b)-g.score(a)),best=sorted[0],quality=best?Math.round(g.score(best)):0,need=Math.max(0,g.target-pool.length)*18+Math.max(0,g.young-young.length)*12+Math.max(0,65-quality)+Math.max(0,Math.ceil(g.target/2)-ready.length)*8;return {...g,pool,ready,young,best,quality,need};}).sort((a,b)=>b.need-a.need);
}
function needsView380(){const el=$('needs380');if(!el||!s)return;const t=s.teams[s.club],rows=needsRows380(t),e=escape252;el.innerHTML=`<p><b>${e(t.name)} 戦力分析</b> <button onclick="needsView380()">更新</button></p><small>主守備位置・投手の最高適性で分類。24歳以下を若手とし、人数・一軍の健康な選手・若手不足・最高能力から補強優先度を算出する参考評価です。</small><div class="scroll"><table><tr><th>守備・役割</th><th>優先度</th><th>人数/目安</th><th>一軍健康</th><th>若手</th><th>最高評価</th><th>最高評価選手</th></tr>${rows.map(r=>`<tr><td>${r.label}</td><td style="color:${r.need>=40?'#e88c9a':r.need>=20?'#d4af37':'#79b58b'}">${r.need>=40?'高':r.need>=20?'中':'低'} (${r.need})</td><td>${r.pool.length}/${r.target}</td><td>${r.ready.length}</td><td>${r.young.length}</td><td>${r.best?rankBadge(r.quality):'—'}</td><td>${r.best?e(r.best.name)+' '+r.best.age+'歳':'—'}</td></tr>`).join('')}</table></div><h3>補強優先候補</h3><p>${rows.filter(r=>r.need>=20).slice(0,3).map(r=>r.label).join('・')||'大きな不足なし'}</p>`;}
// v381: draft shortlist and sorting based only on disclosed estimates.
let draftSort381='original',draftOnly381=false;
function draftEstimate381(p){const a=p.est||[];const visible=a.filter((v,i)=>Number.isFinite(v)&&(!p.mark||p.reveal?.includes(i)));return visible.length?visible.reduce((x,y)=>x+y,0)/visible.length:-1;}
function draftList381(id){const d=s.draft;d.shortlist381??=[];const find=()=>[...document.querySelectorAll('button')].find(b=>b.getAttribute('onclick')===`draftList381(${id})`&&b.getClientRects().length);const b=find(),sc=b?.closest('.scroll'),left=sc?.scrollLeft||0,top=sc?.scrollTop||0,y=window.scrollY,x=window.scrollX,offset=b?.getBoundingClientRect().top;if(d.shortlist381.includes(id))d.shortlist381=d.shortlist381.filter(x=>x!==id);else d.shortlist381.push(id);save();render();requestAnimationFrame(()=>{const n=find(),c=n?.closest('.scroll')||document.querySelector('#offBody32 .draftscroll153');if(c){c.scrollLeft=left;c.scrollTop=top;}window.scrollTo(x,y);if(n&&offset!=null)window.scrollBy(0,n.getBoundingClientRect().top-offset);});}
function draftControls381(){const root=$('offBody32');if(!root)return;const d=s.draft;if(!d)return;for(const body of root.querySelectorAll('.draftscroll153 tbody')){const rows=[...body.querySelectorAll('tr[data-draft-pos]')];const data=r=>d.pool.find(p=>p.id===Number(r.querySelector('button[onclick^="investigateDraft("]')?.getAttribute('onclick').match(/\d+/)?.[0]));const needs=needsRows380(s.teams[s.club]);const priority=p=>Math.max(0,...needs.filter(g=>p.pos==='投'?['starter','relief','closer'].includes(g.k):g.k===p.pos||g.k==='外'&&['左','中','右'].includes(p.pos)).map(g=>g.need));const score=p=>draftSort381==='age'?-p.age:draftSort381==='need'?priority(p):draftEstimate381(p);if(draftSort381!=='original')rows.sort((a,b)=>score(data(b))-score(data(a)));else rows.sort((a,b)=>d.pool.indexOf(data(a))-d.pool.indexOf(data(b)));for(const r of rows){const p=data(r);if(!p)continue;body.append(r);if(draftOnly381&&!d.shortlist381?.includes(p.id))r.hidden=true;}}}
const filterBase381=filterDraft263;filterDraft263=function(v){filterBase381(v);draftControls381();};
function changeDraft381(k,v){if(k==='sort')draftSort381=v;else draftOnly381=v;filterDraft263(draftPos263);}
const draftBase381=draftView32;draftView32=function(el){draftBase381(el);const scroll=el.querySelector('.draftscroll153');if(!scroll)return;const d=s.draft,needs=needsRows380(s.teams[s.club]);const controls=document.createElement('div');controls.innerHTML=`<p>補強優先：${needs.filter(g=>g.need>=20).slice(0,3).map(g=>g.label).join('・')||'大きな不足なし'}</p><label>並び順 <select onchange="changeDraft381('sort',this.value)">${[['original','標準'],['estimate','公開推定能力'],['age','若い順'],['need','補強優先']].map(([k,n])=>`<option value="${k}" ${draftSort381===k?'selected':''}>${n}</option>`).join('')}</select></label> <label><input type="checkbox" ${draftOnly381?'checked':''} onchange="changeDraft381('only',this.checked)">候補リストのみ</label><small>推定評価は公開項目のみの平均。将来性の確定評価ではありません。</small>`;scroll.before(controls);for(const r of scroll.querySelectorAll('tr[data-draft-pos]')){const b=r.querySelector('button[onclick^="investigateDraft("]'),id=Number(b?.getAttribute('onclick').match(/\d+/)?.[0]),p=d.pool.find(q=>q.id===id);if(!p)continue;const marked=d.shortlist381?.includes(id),v=draftEstimate381(p);r.cells[0].insertAdjacentHTML('beforeend',`<br><small>公開推定 ${v<0?'不明':Math.round(v)}</small>`);r.cells[r.cells.length-1].insertAdjacentHTML('beforeend',`<button onclick="draftList381(${id})">${marked?'★登録済':'☆候補登録'}</button>`); }queueMicrotask(()=>filterDraft263(draftPos263));};
// v382: FA market filters and comparison, without changing negotiation rules.
let faFilter382={pos:'all',rank:'all',scope:'all',sort:'original'};
function faView382(){const root=$('fa277');if(!root||s.faDone===s.year)return;const d=state277(),filt=faFilter382,needs=needsRows380(s.teams[s.club]);const rows=[...root.children].filter(el=>el.tagName==='DETAILS'&&el.querySelector('button[onclick^="faBid("]'));const data=el=>{const id=Number(el.querySelector('button[onclick^="faBid("]').getAttribute('onclick').match(/\d+/)[0]);const f=s.faPool.find(x=>x.id===id),p=f&&s.teams[f.team].players.find(x=>x.id===id);return {el,f,p,q:d.entries[id]};};const items=rows.map(data).filter(x=>x.p);const need=x=>Math.max(0,...needs.filter(g=>x.p.pos==='投'?['starter','relief','closer'].includes(g.k):g.k===x.p.pos||(g.k==='外'&&['左','中','右'].includes(x.p.pos))).map(g=>g.need));const opt=(k,vals)=>`<select aria-label="${k}" onchange="faFilter382['${k}']=this.value;faView382()">${vals.map(([v,l])=>`<option value="${v}" ${filt[k]===v?'selected':''}>${l}</option>`).join('')}</select>`;let controls=root.querySelector('#faControls382');if(!controls){controls=document.createElement('div');controls.id='faControls382';root.insertBefore(controls,rows[0]||root.lastElementChild);}controls.innerHTML=`<p>FA候補検索</p>${opt('pos',[['all','全守備位置'],...['投','捕','一','二','三','遊','外'].map(v=>[v,v])])}${opt('rank',[['all','全ランク'],...['A','B','C'].map(v=>[v,v])])}${opt('scope',[['all','全候補'],['own','残留交渉'],['other','他球団'],['bid','提示済み']])}${opt('sort',[['original','標準'],['age','年齢順'],['salary','年俸順'],['need','補強優先順']])}<p id="faCount382"></p>`;let count=0;for(const x of items){const {el,p,f,q}=x;const visible=(filt.pos==='all'||p.pos===filt.pos||(filt.pos==='外'&&['左','中','右'].includes(p.pos)))&&(filt.rank==='all'||q.rank===filt.rank)&&(filt.scope==='all'||filt.scope==='own'&&f.team===s.club||filt.scope==='other'&&f.team!==s.club||filt.scope==='bid'&&q.own);el.hidden=!visible;if(visible)count++;const summary=el.querySelector('summary');if(!summary.querySelector('.faName382')){const name=document.createElement('span');name.className='faName382';name.textContent=p.name;paint273(name,p);summary.replaceChildren(document.createTextNode(q.rank+' '),name,document.createTextNode(' '+s.teams[f.team].name+(f.team===s.club?'（自球団）':'')));}if(!el.querySelector('.faCompare382')){const info=document.createElement('p');info.className='faCompare382';const peers=s.teams[s.club].players.filter(z=>z.pos===p.pos&&z.id!==p.id).sort((a,b)=>score260(b)-score260(a)).slice(0,3);info.textContent='自球団の同守備位置：'+(peers.map(z=>z.name+' '+z.age+'歳 '+stat154(z)).join(' ／ ')||'なし');el.append(info);}}items.sort((a,b)=>filt.sort==='age'?a.p.age-b.p.age:filt.sort==='salary'?b.p.salary-a.p.salary:filt.sort==='need'?need(b)-need(a):s.faPool.indexOf(a.f)-s.faPool.indexOf(b.f));const end=root.lastElementChild;for(const x of items)root.insertBefore(x.el,end);$('faCount382').textContent=count+' / '+items.length+' 人';}
const render382=render;render=function(){render382();if(open32&&marketOpen())faView382();};
// v383: filter trade lists without dropping checked players.
const tradeFilter383={give:{pos:'all',sort:'original'},take:{pos:'all',sort:'original'}};
function tradeFilterApply383(key){
 const root=$(key+'268');if(!root)return;const f=tradeFilter383[key],t=s.teams[key==='give'?s.club:+$('tradeClub268').value];if(!t)return;
 const needs=needsRows380(s.teams[s.club]);const need=p=>Math.max(0,...needs.filter(g=>p.pos==='投'?['starter','relief','closer'].includes(g.k):g.k===p.pos).map(g=>g.need));
 const rows=[...root.querySelectorAll('label')].map(el=>({el,input:el.querySelector('input'),p:t.players.find(p=>p.id===+el.querySelector('input').value)})).filter(x=>x.p);
 rows.sort((a,b)=>f.sort==='age'?a.p.age-b.p.age:f.sort==='salary'?b.p.salary-a.p.salary:f.sort==='need'?need(b.p)-need(a.p):t.players.indexOf(a.p)-t.players.indexOf(b.p));
 let visible=0;for(const x of rows){const show=x.input.checked||f.pos==='all'||x.p.pos===f.pos; x.el.style.display=show?'block':'none';if(show)visible++;root.append(x.el);if(!x.el.querySelector('.tradeStat383')){const stat=document.createElement('small');stat.className='tradeStat383';stat.textContent=stat154(x.p);x.el.append(stat);}}
 const count=$('tradeCount383'+key);if(count)count.textContent=visible+' / '+rows.length+' 人（選択 '+rows.filter(x=>x.input.checked).length+'人）';
}
function tradeCompare383(){const el=$('tradeCompare383');if(!el)return;const parts=[];for(const key of ['give','take']){const t=s.teams[key==='give'?s.club:+$('tradeClub268').value];const rows=[...$(key+'268').querySelectorAll('input:checked')].map(x=>t.players.find(p=>p.id===+x.value)).filter(Boolean);parts.push((key==='give'?'放出':'獲得')+'：'+(rows.map(p=>p.name+' '+p.pos+' '+p.age+'歳').join(' / ')||'なし')+' ／ 年俸計 '+rows.reduce((a,p)=>a+p.salary,0).toLocaleString()+'万円');}el.replaceChildren(...parts.map(x=>{const p=document.createElement('p');p.textContent=x;return p;}));paintNames2934(el);}
const tradeListsBase383=tradeLists268;tradeLists268=function(){const give=$('give268');const ids=new Set(give?[...give.querySelectorAll('input:checked')].map(x=>x.value):[]);tradeListsBase383();if(give)for(const x of give.querySelectorAll('input'))x.checked=ids.has(x.value);for(const k of ['give','take'])tradeFilterApply383(k);tradePreview269();tradeCompare383();};
const marketBase383=renderMarket;renderMarket=function(){marketBase383();if(!$('cash268'))return;for(const k of ['give','take']){const root=$(k+'268'),f=tradeFilter383[k];const opt=(key,values)=>'<select aria-label="'+key+'" onchange="tradeFilter383[\''+k+'\'][\''+key+'\']=this.value;tradeFilterApply383(\''+k+'\')">'+values.map(([v,l])=>'<option value="'+v+'" '+(f[key]===v?'selected':'')+'>'+l+'</option>').join('')+'</select>';root.insertAdjacentHTML('beforebegin',opt('pos',[['all','全守備位置'],...['投','捕','一','二','三','遊','外'].map(x=>[x,x])])+opt('sort',[['original','標準'],['age','年齢順'],['salary','年俸順'],['need','自球団補強優先順']])+'<small id="tradeCount383'+k+'"></small>');root.addEventListener('change',()=>{tradeFilterApply383(k);tradeCompare383();});tradeFilterApply383(k);} $('cash268').insertAdjacentHTML('beforebegin','<div id="tradeCompare383"></div>');tradeCompare383();};
// v384: free-agent search on existing acquisition rows; no change to eligibility.
const freeFilter384={pos:'all',sort:'original',eligible:false};
function freeView384(){
 const t=s.teams[s.club],needs=needsRows380(t),pool=s.freeAgents||[];
 const groups=new Map();
 for(const b of document.querySelectorAll('#marketPanel button[onclick^="signFree("],#marketPanel button[onclick^="sign239("],#offBody32 button[onclick^="signFree("]')){
  const p=pool.find(q=>q.id===Number(b.getAttribute('onclick').match(/\d+/)?.[0]));const row=b.parentElement;if(!p||!row.querySelector('.free2933'))continue;const root=row.parentElement;if(!groups.has(root))groups.set(root,[]);groups.get(root).push({p,row});
 }
 const need=p=>Math.max(0,...needs.filter(g=>g.match(p)).map(g=>g.need));
 for(const [root,items] of groups){
  let controls=[...root.children].find(x=>x.classList.contains('freeControls384'));if(!controls){controls=document.createElement('div');controls.className='freeControls384';root.insertBefore(controls,items[0].row);}
  const f=freeFilter384,opt=(k,vals)=>`<select onchange="freeFilter384.${k}=this.value;freeView384()">${vals.map(([v,l])=>`<option value="${v}" ${f[k]===v?'selected':''}>${l}</option>`).join('')}</select>`;
  controls.innerHTML='<h4>自由契約選手検索</h4>'+opt('pos',[['all','全守備位置'],...['投','捕','一','二','三','遊','外'].map(v=>[v,v])])+opt('sort',[['original','標準'],['age','若い順'],['salary','年俸低い順'],['ability','能力順'],['need','補強優先順']])+`<label><input type="checkbox" ${f.eligible?'checked':''} onchange="freeFilter384.eligible=this.checked;freeView384()">獲得可能選手のみ</label><p class="freeCount384"></p>`;
  const end=document.createComment('free384');items[items.length-1].row.after(end);items.sort((a,b)=>f.sort==='age'?a.p.age-b.p.age:f.sort==='salary'?a.p.salary-b.p.salary:f.sort==='ability'?score260(b.p)-score260(a.p):f.sort==='need'?need(b.p)-need(a.p):pool.indexOf(a.p)-pool.indexOf(b.p));let count=0;
  for(const {p,row} of items){const visible=(f.pos==='all'||p.pos===f.pos||f.pos==='外'&&['左','中','右'].includes(p.pos))&&(!f.eligible||freeAllowed2933(p,t));row.hidden=!visible;if(visible)count++;root.insertBefore(row,end);let info=row.querySelector('.freeCompare384');if(!info){info=document.createElement('div');info.className='freeCompare384';row.insertBefore(info,row.querySelector('button'));}const peers=t.players.filter(q=>q.pos===p.pos).sort((a,b)=>score260(b)-score260(a)).slice(0,3);info.textContent='今季：'+stat154(p)+' ／ 補強優先度 '+need(p)+' ／ 自球団同守備位置：'+(peers.map(q=>q.name+' '+q.age+'歳 '+rank(score260(q))).join('、')||'なし');}
  end.remove();controls.querySelector('.freeCount384').textContent=count+' / '+items.length+' 人';
 }
}
const render384=render;render=function(){const r=render384();if(auto156===null||!deferredRender2920)freeView384();return r;};
// v385: CPU roster planning, using disclosed draft estimates only.
function cpuGroup385(p){return ['左','中','右','外'].includes(p.pos)?'外':p.pos;}
function cpuNeed385(t,p){const k=cpuGroup385(p),peers=t.players.filter(q=>q!==p&&cpuGroup385(q)===k),target=k==='投'?28:k==='外'?9:5,young=peers.filter(q=>q.age<=24).length,old=peers.filter(q=>q.age>=32).length;return Math.min(18,Math.max(0,target-peers.length)*2)+Math.min(8,Math.max(0,Math.ceil(target/3)-young)*2)+Math.min(6,old*1.2);}
function cpuAge385(t,p){const rebuilding=pct(t)<.43&&t.w+t.l>=45;return rebuilding?Math.max(0,27-p.age)*1.1-Math.max(0,p.age-30)*1.4:Math.max(0,30-p.age)*.25-Math.max(0,p.age-34)*1.5;}
const draftBase385=draftScore;draftScore=function(t,p){if(!s||t===s.teams[s.club]||s.offStage!==3||!s.draft?.pool.includes(p))return draftBase385(t,p);const estimate=draftEstimate381(p);return (estimate<0?50:estimate)+cpuNeed385(t,p)+cpuAge385(t,p);};
const needBase385=need2953;need2953=function(t,p,estimated=false){const base=needBase385(t,p,estimated);if(t===s.teams[s.club])return base;return base+cpuNeed385(t,p)*.55+cpuAge385(t,p)-5;};

let growthFilter390={pos:'all',age:'all',sort:'gain'};
function growthView390(){
 const el=$('growth390');if(!el||!s)return;const f=growthFilter390,t=s.teams[s.club],esc=escape252;
 const rows=t.players.filter(p=>(f.pos==='all'||p.pos===f.pos)&&(f.age==='all'||(f.age==='young'?p.age<=24:p.age>=32))).map(p=>{const hist=p.extra?.history||[],prev=hist.filter(x=>x.year<s.year).at(-1),keys=indices221(p).filter(i=>!(p.pos==='投'&&i===0)),diff=prev?.a?keys.filter(i=>Number.isFinite(prev.a[i])).map(i=>({i,d:p.a[i]-prev.a[i]})):[];return {p,prev,diff,gain:diff.length?diff.reduce((a,x)=>a+x.d,0)/diff.length:null};});
 rows.sort((a,b)=>f.sort==='age'?a.p.age-b.p.age:f.sort==='pos'?a.p.pos.localeCompare(b.p.pos,'ja'):(b.gain??-999)-(a.gain??-999));
 const select=(k,opts)=>`<select onchange="growthFilter390.${k}=this.value;growthView390()">${opts.map(([v,l])=>`<option value="${v}" ${f[k]===v?'selected':''}>${l}</option>`).join('')}</select>`;
 el.innerHTML=`<p><button onclick="growthView390()">更新</button> ${select('pos',[['all','全守備位置'],...Array.from(new Set(t.players.map(p=>p.pos))).map(x=>[esc(x),esc(x)])])} ${select('age',[['all','全年齢'],['young','24歳以下'],['old','32歳以上']])} ${select('sort',[['gain','成長順'],['age','年齢順'],['pos','守備位置順']])}</p><small>直近の保存済み年度末能力との比較。投手の球速は平均差から除外。比較記録がない選手は未記録。</small><div class="scroll"><table><tr><th>選手</th><th>年齢</th><th>守備</th><th>所属</th><th>成長タイプ</th><th>平均変化</th><th>能力変化</th></tr>${rows.map(({p,prev,diff,gain})=>`<tr><td>${esc(p.name)}</td><td>${p.age}</td><td>${esc(p.pos)}</td><td>${p.farm?'二軍':'一軍'}</td><td>${growthType2940(p)}</td><td style="color:${gain>0?'#79b58b':gain<0?'#e88c9a':'inherit'}">${gain===null?'未記録':(gain>0?'+':'')+gain.toFixed(1)}</td><td>${diff.filter(x=>x.d!==0).map(x=>esc(abilityLabels(p)[x.i])+' '+(x.d>0?'+':'')+x.d).join(' / ')|| (diff.length?'変化なし':'—')}</td></tr>`).join('')}</table></div>`;
}


let trainingFilter391={pos:'all',farm:'all',sort:'age'};
function trainingSet391(id,v){if(live)return;const p=s.teams[s.club].players.find(q=>q.id===id);if(!p||!['auto',...indices221(p).map(String)].includes(v))return;p.training=v;if(p.pos==='投'&&v!=='4'&&p.extra)p.extra.target=null;save();trainingView391();}
function trainingPitch391(id,k){if(live)return;const p=s.teams[s.club].players.find(q=>q.id===id&&q.pos==='投');if(!p||!p.extra||!Object.hasOwn(pitchDays221,k))return;p.training='4';if(p.extra.target!==k)p.extra.progress=0;p.extra.target=k;save();trainingView391();}
function trainingView391(){const el=$('training391');if(!el||!s)return;const f=trainingFilter391,esc=escape252,ps=s.teams[s.club].players;const rows=ps.filter(p=>(f.pos==='all'||p.pos===f.pos)&&(f.farm==='all'||!!p.farm===(f.farm==='farm'))).sort((a,b)=>f.sort==='pos'?a.pos.localeCompare(b.pos,'ja')||a.age-b.age:f.sort==='old'?b.age-a.age:a.age-b.age);const select=(k,opts)=>`<select onchange="trainingFilter391.${k}=this.value;trainingView391()">${opts.map(([v,l])=>`<option value="${esc(v)}" ${f[k]===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;el.innerHTML=`<p>${select('pos',[['all','全守備位置'],...Array.from(new Set(ps.map(p=>p.pos))).map(x=>[x,x])])} ${select('farm',[['all','全所属'],['first','一軍'],['farm','二軍']])} ${select('sort',[['age','若い順'],['old','年齢の高い順'],['pos','守備位置順']])} <button onclick="trainingView391()">更新</button></p><small>変更は即時保存。既存の育成処理を使用します。自動運営によって指示が変更される場合があります。</small><div class="scroll"><table><tr><th>選手</th><th>年齢</th><th>守備</th><th>所属</th><th>練習指示</th><th>球種・進捗</th><th>全能力値</th></tr>${rows.map(p=>`<tr><td><span data-name410="${p.id}">${esc(p.name)}</span></td><td>${p.age}</td><td>${esc(p.pos)}</td><td>${p.farm?'二軍':'一軍'}${p.injury?'・故障':''}</td><td><select onchange="trainingSet391(${p.id},this.value)" ${live?'disabled':''}>${[['auto','自動'],...indices221(p).map(i=>[String(i),abilityLabels(p)[i]])].map(([v,l])=>`<option value="${v}" ${(p.training||'auto')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></td><td>${p.pos==='投'&&p.training==='4'?`<select onchange="trainingPitch391(${p.id},this.value)" ${live?'disabled':''}><option value="">球種選択</option>${Object.keys(pitchDays221).map(k=>`<option value="${esc(k)}" ${p.extra?.target===k?'selected':''}>${esc(k)}${p.extra?.pitches?.[k]?'（強化）':'（習得）'}</option>`).join('')}</select> ${p.extra?.target?Number(p.extra.progress||0)+'日':''}`:'—'}</td><td>${abilities410(p)}</td></tr>`).join('')}</table></div>`;paintNames410(el,ps);}

// v392: roster development comparison using existing registration rules.
let farmFilter392={level:'farm',pos:'all',sort:'gain'};
function farmGain392(p){const prev=(p.extra?.history||[]).filter(x=>x.year<s.year).at(-1);const keys=indices221(p).filter(i=>!(p.pos==='投'&&i===0)&&Number.isFinite(prev?.a?.[i]));return keys.length?keys.reduce((a,i)=>a+p.a[i]-prev.a[i],0)/keys.length:null;}
function farmMove392(id){if(live||auto156!==null||edit272?.dirty)return alert('進行を停止し、編成変更を保存または取消してください');move2922(id);farmView392();}
function farmView392(){const el=$('farm392');if(!el||!s)return;const t=s.teams[s.club],f=farmFilter392,e=escape252,first=t.players.filter(p=>!p.farm).length;const rows=t.players.filter(p=>(f.level==='all'||!!p.farm===(f.level==='farm'))&&(f.pos==='all'||p.pos===f.pos)).map(p=>({p,g:farmGain392(p)}));rows.sort((a,b)=>f.sort==='age'?a.p.age-b.p.age:f.sort==='ability'?score260(b.p)-score260(a.p):f.sort==='games'?(b.p.farmStat?.g||0)-(a.p.farmStat?.g||0):(b.g??-999)-(a.g??-999));const sel=(k,opts)=>`<select onchange="farmFilter392.${k}=this.value;farmView392()">${opts.map(([v,l])=>`<option value="${e(v)}" ${f[k]===v?'selected':''}>${e(l)}</option>`).join('')}</select>`;el.innerHTML=`<p>一軍 ${first}/31人 ／ 二軍 ${t.players.length-first}人 ／ 一軍空き ${Math.max(0,31-first)}人</p><p>${sel('level',[['farm','二軍'],['first','一軍'],['all','全所属']])} ${sel('pos',[['all','全守備位置'],...Array.from(new Set(t.players.map(p=>p.pos))).map(x=>[x,x])])} ${sel('sort',[['gain','成長順'],['age','若い順'],['ability','総合能力順'],['games','二軍出場数順']])} <button onclick="farmView392()">更新</button></p><small>一軍・二軍の今季成績を並べて比較。成長は直近年度末との差（投手球速を除く）。登録変更は既存の昇降格ルールを使用します。</small><div class="scroll"><table><tr><th>選手</th><th>年齢</th><th>守備</th><th>所属</th><th>成長</th><th>総合能力</th><th>全能力値</th><th>一軍成績</th><th>二軍成績</th><th>操作</th></tr>${rows.map(({p,g})=>`<tr><td><button data-player392="${p.id}" onclick="detail(${p.id})">${e(p.name)}</button></td><td>${p.age}</td><td>${e(p.pos)}</td><td>${p.farm?'二軍':'一軍'}${p.injury?'・故障':''}</td><td style="color:${g>0?'#79b58b':g<0?'#e88c9a':'inherit'}">${g===null?'未記録':(g>0?'+':'')+g.toFixed(1)}</td><td>${rankBadge(Math.round(score260(p)))}</td><td>${abilities410(p)}</td><td>${e(stat154(p,false))}</td><td>${e(stat154(p,true))}</td><td><button onclick="farmMove392(${p.id})" ${live||auto156!==null||p.farm&&(p.injury||first>=31||p.foreign236&&foreignCount243(t)>=4)?'disabled':''}>${p.farm?'昇格':'降格'}</button></td></tr>`).join('')}</table></div>`;for(const b of el.querySelectorAll('[data-player392]')){const p=t.players.find(p=>p.id===Number(b.dataset.player392));if(p)paint273(b,p);}}


// v393: retrospective growth analysis for current roster, read-only.
let year393=null, group393='all';
function annualGrowth393(){
 const el=$('annualGrowth393');if(!el||!s)return;const e=escape252,ps=s.teams[s.club].players;
 const years=[...new Set([s.year,...ps.flatMap(p=>(p.extra?.history||[]).map(h=>h.year))])].filter(Number.isFinite).sort((a,b)=>b-a);
 if(!years.includes(year393))year393=s.year;
 const rows=[];
 for(const p of ps){if(group393==='p'&&p.pos!=='投'||group393==='b'&&p.pos==='投')continue;
 const h=p.extra?.history||[],a=year393===s.year?p.a:h.find(x=>x.year===year393)?.a,b=h.find(x=>x.year===year393-1)?.a;
 if(!a||!b)continue;const keys=indices221(p).filter(i=>!(p.pos==='投'&&i===0)&&Number.isFinite(a[i])&&Number.isFinite(b[i]));if(!keys.length)continue;
 rows.push({p,g:keys.reduce((n,i)=>n+a[i]-b[i],0)/keys.length});}
 rows.sort((a,b)=>b.g-a.g);const fmt=x=>(x>0?'+':'')+x.toFixed(2),mean=rs=>rs.length?fmt(rs.reduce((n,r)=>n+r.g,0)/rs.length):'—';
 const groups=[['投手',rows.filter(r=>r.p.pos==='投')],['野手',rows.filter(r=>r.p.pos!=='投')]];
 el.innerHTML=`<p><select onchange="year393=Number(this.value);annualGrowth393()">${years.map(y=>`<option value="${y}" ${y===year393?'selected':''}>${y}年度${y===s.year?'（進行中）':''}</option>`).join('')}</select> <select onchange="group393=this.value;annualGrowth393()">${[['all','全選手'],['p','投手'],['b','野手']].map(([v,l])=>`<option value="${v}" ${group393===v?'selected':''}>${l}</option>`).join('')}</select> <button onclick="annualGrowth393()">更新</button></p><small>現在の所属選手のみ対象。選択年度末（今季は現在）と前年末の比較。移籍前の成長も含むため球団の育成効果そのものではありません。球速を除く主要能力の平均差。</small><p>比較可能 ${rows.length}人 ／ 成長 ${rows.filter(r=>r.g>0).length}人 ／ 維持 ${rows.filter(r=>r.g===0).length}人 ／ 低下 ${rows.filter(r=>r.g<0).length}人 ／ 平均 ${mean(rows)}</p><p>${groups.map(([l,r])=>l+' '+r.length+'人：平均 '+mean(r)).join(' ／ ')}</p><div class="scroll"><table><tr><th>順位</th><th>選手</th><th>現在年齢</th><th>守備</th><th>平均変化</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td><button data-growth393="${r.p.id}" onclick="detail(${r.p.id})">${e(r.p.name)}</button></td><td>${r.p.age}</td><td>${e(r.p.pos)}</td><td style="color:${r.g>0?'#79b58b':r.g<0?'#e88c9a':'inherit'}">${fmt(r.g)}</td></tr>`).join('')}</table></div>${rows.length?'':'<p>連続する年度末の能力記録がありません。</p>'}`;
 for(const b of el.querySelectorAll('[data-growth393]')){const p=ps.find(p=>p.id===Number(b.dataset.growth393));if(p)paint273(b,p);}
}

function financeView400(){
 const el=$('finance400');if(!el||!s)return;ensureEconomy();const t=s.teams[s.club],e=t.econ,fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円',net=e.income-e.cost,prev=e.history[e.history.length-1],pay=t.players.reduce((a,p)=>a+(Number(p.salary)||0),0),max=Math.max(1,e.income,e.cost),bar=(n,c)=>`<div style="height:10px;background:#77889933;border-radius:4px;overflow:hidden"><div style="height:100%;width:${Math.max(0,n/max*100)}%;background:${c}"></div></div>`;
 el.innerHTML=`<h3>${escape252(t.name)} ${s.year}年度</h3><button onclick="financeView400()">更新</button>${financeStatus4217(t)}<div class="scroll"><table><tr><th>保有資金</th><td><b style="color:${e.cash<0?'#e88c9a':'inherit'}">${fmt(e.cash)}</b></td></tr><tr><th>今季収入</th><td>${fmt(e.income)}${bar(e.income,'#399b79')}</td></tr><tr><th>今季支出</th><td>${fmt(e.cost)}${bar(e.cost,'#d66b70')}</td></tr><tr><th>今季収支</th><td style="color:${net<0?'#e88c9a':'#79b58b'}">${net>0?'+':''}${fmt(net)}</td></tr><tr><th>年間選手年俸</th><td>${fmt(pay)}</td></tr><tr><th>年間施設維持費</th><td>${fmt(facilityMaintenance287(e))}</td></tr><tr><th>主催試合</th><td>${e.home}試合</td></tr><tr><th>平均観客</th><td>${e.home?Math.round(e.attendance/e.home).toLocaleString()+'人':'—'}</td></tr><tr><th>球団人気</th><td>${Math.round(e.pop)}/100</td></tr><tr><th>年末自動投資</th><td>${e.auto?'ON':'OFF'}</td></tr><tr><th>前年末残高との差</th><td>${prev?fmt(e.cash-prev.cash):'未記録'}</td></tr></table></div><small>収入・支出は今季実績、年俸・施設維持費は現在の年間換算額です。二重に加算しません。${e.startDay?'今季は途中からの集計です。':''}表示は開いた時点の値です。</small>`;
}


let paySort401='salary',payFilter401='all';
function payroll401(){
 const el=$('payroll401');if(!el||!s)return;const t=s.teams[s.club],ps=t.players,e=escape252,sal=p=>Number(p.salary)||0,sum=xs=>xs.reduce((a,p)=>a+sal(p),0),total=sum(ps),fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円',pct=n=>total?(n/total*100).toFixed(1)+'%':'—',groups=[['投手',ps.filter(p=>p.pos==='投')],['野手',ps.filter(p=>p.pos!=='投')],['一軍',ps.filter(p=>!p.farm)],['二軍',ps.filter(p=>p.farm)],['24歳以下',ps.filter(p=>p.age<=24)],['25〜31歳',ps.filter(p=>p.age>=25&&p.age<=31)],['32歳以上',ps.filter(p=>p.age>=32)],['複数年残存',ps.filter(p=>p.contract>1)]];
 const top=ps.slice().sort((a,b)=>sal(b)-sal(a)).slice(0,5),rows=ps.filter(p=>payFilter401==='all'||(payFilter401==='first'?!p.farm:payFilter401==='farm'?p.farm:payFilter401==='multi'?p.contract>1:p.pos===payFilter401)).sort((a,b)=>paySort401==='age'?a.age-b.age:paySort401==='low'?sal(a)-sal(b):paySort401==='pos'?a.pos.localeCompare(b.pos,'ja')||sal(b)-sal(a):paySort401==='contract'?(b.contract||1)-(a.contract||1):sal(b)-sal(a));
 const opts=(items,v)=>items.map(([k,l])=>`<option value="${e(k)}" ${k===v?'selected':''}>${e(l)}</option>`).join('');
 el.innerHTML=`<h3>${e(t.name)} 年俸管理</h3><button onclick="payroll401()">更新</button><p>年間選手年俸 <b>${fmt(total)}</b> ／ ${ps.length}人 ／ 平均 ${ps.length?fmt(total/ps.length):'—'}</p><p>上位5人の年俸合計 ${fmt(sum(top))}（${pct(sum(top))}）</p><div class="scroll"><table><tr><th>区分</th><th>人数</th><th>年俸合計</th><th>割合</th></tr>${groups.map(([l,x])=>`<tr><td>${l}</td><td>${x.length}</td><td>${fmt(sum(x))}</td><td>${pct(sum(x))}</td></tr>`).join('')}</table></div><small>区分は重複します。選手の現在の年間契約額であり、実際の支払済額やスタッフ人件費ではありません。</small><h3>選手別年俸</h3><select onchange="payFilter401=this.value;payroll401()">${opts([['all','全選手'],['first','一軍'],['farm','二軍'],['multi','複数年残存'],...Array.from(new Set(ps.map(p=>p.pos))).map(k=>[k,k])],payFilter401)}</select> <select onchange="paySort401=this.value;payroll401()">${opts([['salary','年俸高い順'],['low','年俸低い順'],['age','年齢順'],['pos','守備位置順'],['contract','契約残年数順']],paySort401)}</select><p>${rows.length}人 ／ ${fmt(sum(rows))}</p><div class="scroll"><table><tr><th>選手</th><th>年齢</th><th>守備</th><th>所属</th><th>年俸</th><th>残契約</th><th>更改</th></tr>${rows.map(p=>`<tr><td><button data-pay401="${p.id}" onclick="detail(${p.id})">${e(p.name)}</button></td><td>${p.age}</td><td>${e(p.pos)}</td><td>${p.farm?'二軍':'一軍'}</td><td>${fmt(sal(p))}</td><td>${p.contract||1}年</td><td>${p.renewed===s.year?'済':'—'}</td></tr>`).join('')}</table></div>`;
 for(const b of el.querySelectorAll('[data-pay401]')){const p=ps.find(p=>String(p.id)===b.dataset.pay401);if(p)paint273(b,p);}
}


let attendanceSort402='crowd';
function attendance402(){
 const el=$('attendance402');if(!el||!s)return;ensureEconomy();const t=s.teams[s.club],e=t.econ,avg=x=>x.home?x.attendance/x.home:null,num=x=>x==null?'—':Math.round(x).toLocaleString('ja-JP'),diff=x=>x==null?'—':(x>0?'+':'')+num(x),prev=e.history.at(-1),cur=avg(e),old=prev?avg(prev):null;
 const rows=s.teams.map((t,i)=>({t,i,a:avg(t.econ)})).sort((a,b)=>attendanceSort402==='pop'?b.t.econ.pop-a.t.econ.pop:attendanceSort402==='total'?b.t.econ.attendance-a.t.econ.attendance:(b.a??-1)-(a.a??-1));
 const bar=(n,max)=>`<div style="height:7px;background:#77889933;border-radius:4px;overflow:hidden"><div style="height:100%;width:${Math.max(0,Math.min(100,n/max*100))}%;background:#399b79"></div></div>`;
 el.innerHTML=`<h3>${escape252(t.name)} ${s.year}年度</h3><button onclick="attendance402()">更新</button><p>球団人気 <b>${num(e.pop)}/100</b>${bar(e.pop,100)}</p><p>主催 ${e.home}試合 ／ 総観客 ${num(e.attendance)}人 ／ 平均 ${num(cur)}人</p><p>平均観客の前年との差 ${diff(cur===null||old===null?null:cur-old)}人</p><small>人気は既存の勝率連動モデル。観客は主催試合の集計値です。観客需要は人気・勝率などで変動し、実収容人数が上限です。</small>${stadiumStats442(t)}<h3>全球団比較</h3><select onchange="attendanceSort402=this.value;attendance402()">${[['crowd','平均観客順'],['total','総観客順'],['pop','人気順']].map(([v,l])=>`<option value="${v}" ${attendanceSort402===v?'selected':''}>${l}</option>`).join('')}</select><div class="scroll"><table><tr><th>順</th><th>球団</th><th>人気</th><th>主催</th><th>平均観客</th><th>総観客</th></tr>${rows.map((r,i)=>`<tr style="${r.i===s.club?'background:#399b7933;font-weight:bold':''}"><td>${i+1}</td><td>${escape252(r.t.name)}</td><td>${num(r.t.econ.pop)}</td><td>${r.t.econ.home}</td><td>${num(r.a)}</td><td>${num(r.t.econ.attendance)}</td></tr>`).join('')}</table></div><h3>年度別観客動員</h3><div class="scroll"><table><tr><th>年度</th><th>主催</th><th>総観客</th><th>平均観客</th></tr>${[{...e,year:s.year},...e.history.slice().reverse()].map((x,i)=>`<tr><td>${x.year}${i===0?'（今季）':''}${x.startDay?'※':''}</td><td>${x.home}</td><td>${num(x.attendance)}</td><td>${num(avg(x))}${avg(x)===null?'':bar(avg(x),Math.max(65000,avg(x)))}</td></tr>`).join('')}</table></div><small>※途中からの集計。過去の人気は保存されていないため表示しません。</small>`;
}

// v403: facility overview and existing investment controls.
const facilityDesc403={firstBat:'一軍野手の成長支援',firstPit:'一軍投手の成長支援',farmBat:'二軍野手の成長支援',farmPit:'二軍投手の成長支援',rehab:'故障回復支援',analysis:'効果は今後追加予定'};
function facilityUpgrade403(k){if(live||auto156!==null)return alert('試合進行を停止してください');ensureEconomy();const e=s.teams[s.club].econ,v=e.facilities287[k];if(!Object.hasOwn(facilityNames287,k)||v>=5||!canSpend4217(s.teams[s.club],facilityPrice287(v),1800))return alert('運営資金の確保が必要、または上限です');if(!confirm(facilityNames287[k]+'をLv.'+(v+1)+'へ強化しますか？ 費用 '+facilityPrice287(v).toLocaleString()+'万円'))return;econAction(k);facilityView403();}
function facilityView403(){const el=$('facility403');if(!el||!s)return;ensureEconomy();const t=s.teams[s.club],e=t.econ,fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円',keys=Object.keys(facilityNames287),total=keys.reduce((a,k)=>a+e.facilities287[k],0);el.innerHTML=`<h3>${escape252(t.name)} 施設管理</h3><p>保有資金 ${fmt(e.cash)} ／ 年間維持費 ${fmt(facilityMaintenance287(e))}</p>${financeStatus4217(t)}<p>施設合計 ${total}/${keys.length*5} ／ 年末自動投資 ${e.auto?'ON':'OFF'} <button onclick="facilityView403()">更新</button></p><div class="scroll"><table><tr><th>施設・効果</th><th>レベル</th><th>年間維持費</th><th>次の強化費</th><th>操作</th></tr>${keys.map(k=>{const v=e.facilities287[k],price=facilityPrice287(v);return `<tr><td>${facilityNames287[k]}<br><small>${facilityDesc403[k]}</small></td><td>Lv.${v}/5<br><small>摩耗 ${v>1?wearPercent4217(e,k)+'%':'—'}</small><div style="display:flex;gap:3px">${Array.from({length:5},(_,i)=>`<span style="width:12px;height:8px;background:${i<v?'#399b79':'#77889944'}"></span>`).join('')}</div></td><td>${fmt(v*1800)}</td><td>${v>=5?'上限':fmt(price)}${v<5?'<br><small>維持費 +1,800万円/年</small>':''}</td><td><button onclick="facilityUpgrade403('${k}')" ${v>=5||!canSpend4217(t,price,1800)||live||auto156!==null?'disabled':''}>強化</button></td></tr>`}).join('')}</table></div><h3>全球団施設比較</h3><div class="scroll"><table><tr><th>球団</th>${keys.map(k=>`<th>${facilityNames287[k]}</th>`).join('')}<th>合計</th></tr>${s.teams.map((u,i)=>({u,i,sum:keys.reduce((a,k)=>a+u.econ.facilities287[k],0)})).sort((a,b)=>b.sum-a.sum).map(({u,i,sum})=>`<tr class="${i===s.club?'own':''}"><td>${escape252(u.name)}</td>${keys.map(k=>`<td>${u.econ.facilities287[k]}</td>`).join('')}<td>${sum}</td></tr>`).join('')}</table></div><small>練習・分析施設は使用日、リハビリは故障者がいる日に劣化します。摩耗100%で1段階低下（最低Lv.1）。強化で摩耗をリセット。年末の自動強化は補助を除く今季黒字の70%以内、最大3回。</small>`;}

const roles404=['manager','coach','scout'];
let staffSort404='coach';
function staffAction404(k,action){if(live||auto156!==null)return alert('試合進行を停止してください');ensure16();const a=s.teams[s.club].staff16;if(action==='auto'){a.auto=!a.auto;save();render();}else{if(!['coach','scout'].includes(k)||a[k].years>0)return;if(action==='replace'){staffOpen443(k);return;}if(action==='renew'){renew16(k);}}staffView404();}
function staffView404(){const el=$('staff404');if(!el||!s)return;ensure16();const t=s.teams[s.club],a=t.staff16,e=escape252,fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円',busy=live||auto156!==null;const rows=s.teams.map((u,i)=>({u,i})).sort((x,y)=>y.u.staff16[staffSort404].skill-x.u.staff16[staffSort404].skill);el.innerHTML=`<h3>首脳陣管理</h3><p>スタッフ自動更新 ${a.auto?'ON':'OFF'} <button onclick="staffAction404('','auto')" ${busy?'disabled':''}>切替</button> <button onclick="staffView404()">更新</button></p><div class="scroll"><table><tr><th>役職・氏名</th><th>年齢</th><th>能力</th><th>残契約</th><th>年俸</th><th>操作</th></tr>${roles404.map(k=>{const p=a[k];return `<tr><td>${e(p.role)}<br>${e(p.name)}<br><small>${staffSpecialty444(p)}</small></td><td>${p.age}<br><small>在籍${p.tenure445??p.history?.length??0}年</small></td><td>${p.skill}/100<div style="width:65px;height:8px;background:#77889944"><div style="height:8px;width:${p.skill}%;background:#399b79"></div></div></td><td>${p.years?p.years+'年':'満了'}</td><td>${fmt(p.salary)}</td><td>${k==='manager'?'自動管理':p.years?'契約中':`<button onclick="staffAction404('${k}','renew')" ${busy?'disabled':''}>更新</button><button onclick="staffAction404('${k}','replace')" ${busy?'disabled':''}>交代</button>`}</td></tr>`}).join('')}</table></div><p>年間スタッフ人件費 ${fmt(staffPayroll445(t))}</p><small>監督・コーチ・スカウトの個人年俸を日割り計上。監督は自動管理。交代は契約満了時のみ。</small>${staffMarketHTML443(t,busy)}<h3>全球団スタッフ比較</h3><select onchange="staffSort404=this.value;staffView404()">${roles404.map((k,i)=>`<option value="${k}" ${staffSort404===k?'selected':''}>${['監督','コーチ','スカウト'][i]}能力順</option>`).join('')}</select><div class="scroll"><table><tr><th>球団</th>${roles404.map(k=>`<th>${e(a[k].role)}</th>`).join('')}</tr>${rows.map(({u,i})=>`<tr class="${i===s.club?'own':''}"><td>${e(u.name)}</td>${roles404.map(k=>`<td>${u.staff16[k].skill}</td>`).join('')}</tr>`).join('')}</table></div><h3>退任スタッフ履歴</h3><div class="scroll"><table><tr><th>退任年</th><th>役職</th><th>氏名</th><th>退任時能力</th></tr>${a.history.slice().reverse().map(p=>`<tr><td>${p.end}</td><td>${e(p.role)}</td><td>${e(p.name)}</td><td>${p.skill}</td></tr>`).join('')}</table></div>${a.history.length?'':'<p>退任記録なし</p>'}`;}

let financeRange405='10';
function financeRows405(e,year){return [...e.history.filter(x=>x.year<year).map(x=>({...x,current:false})),{year,income:e.income,cost:e.cost,cash:e.cash,home:e.home,attendance:e.attendance,startDay:e.startDay,finance4217:e.finance4217,current:true}].sort((a,b)=>b.year-a.year);}
function annualFinance405(){const el=$('annual405');if(!el||!s)return;ensureEconomy();const t=s.teams[s.club],all=financeRows405(t.econ,s.year),rows=financeRange405==='all'?all:all.slice(0,Number(financeRange405)),closed=rows.filter(x=>!x.current&&!x.startDay),net=x=>x.income-x.cost,fmt=x=>Number.isFinite(x)?Math.round(x).toLocaleString('ja-JP'):'—',signed=x=>(x>0?'+':'')+fmt(x),max=Math.max(1,...rows.map(x=>Math.abs(net(x)))),cashMax=Math.max(1,...rows.map(x=>Math.abs(x.cash))),bar=(v,m)=>`<div style="height:8px;background:#77889933;display:flex;border-radius:3px;overflow:hidden"><div style="width:${Math.min(100,Math.abs(v)/m*100)}%;background:${v<0?'#d66b70':'#399b79'}"></div></div>`;el.innerHTML=`<h3>${escape252(t.name)} 年度別経営分析</h3><select onchange="financeRange405=this.value;annualFinance405()">${[['5','直近5年度'],['10','直近10年度'],['20','直近20年度'],['all','全年度']].map(([v,l])=>`<option value="${v}" ${financeRange405===v?'selected':''}>${l}</option>`).join('')}</select> <button onclick="annualFinance405()">更新</button><p>完了・通年集計 ${closed.length}年度 ／ 黒字 ${closed.filter(x=>net(x)>0).length} ／ 赤字 ${closed.filter(x=>net(x)<0).length} ／ 収支ゼロ ${closed.filter(x=>net(x)===0).length}</p><p>累計収支 ${closed.length?signed(closed.reduce((a,x)=>a+net(x),0)):'—'}万円 ／ 年平均収支 ${closed.length?signed(closed.reduce((a,x)=>a+net(x),0)/closed.length):'—'}万円</p><div class="scroll"><table><tr><th>年度</th><th>収入</th><th>支出</th><th>収支</th><th>残高</th><th>運営補助</th><th>平均観客</th></tr>${rows.map(x=>`<tr><td>${x.year}${x.current?'（今季）':''}${x.startDay?'※':''}</td><td>${fmt(x.income)}</td><td>${fmt(x.cost)}</td><td style="color:${net(x)<0?'#e88c9a':net(x)>0?'#79b58b':'inherit'}">${signed(net(x))}${bar(net(x),max)}</td><td>${fmt(x.cash)}${bar(x.cash,cashMax)}</td><td>${x.finance4217?fmt(x.finance4217.support)+(x.finance4217.fromDay?'※':''):'—'}</td><td>${fmt(x.home?x.attendance/x.home:null)}</td></tr>`).join('')}</table></div><small>金額単位：万円。※途中集計。今季と途中集計年度は累計・平均・黒字赤字年度数から除外。残高は年度末（今季は現在）。運営補助の※は新機能導入後のみ。過年度の補助欄 — は未記録。収支には設備投資も含みます。収支と残高差は一致しない場合があります。</small>`;}
function abilities410(p){return `<div class="abilities410">${indices221(p).map(i=>{const label=abilityLabels(p)[i],v=p.a?.[i];return `<span><small>${escape252(label)}</small> ${Number.isFinite(v)?value221(p,i,v):'—'}</span>`;}).join('')}${p.pos==='投'?pitchList412(p):''}</div>`;}
function paintNames410(el,ps){const byId=new Map(ps.map(p=>[String(p.id),p]));for(const n of el.querySelectorAll('[data-name410]')){const p=byId.get(n.dataset.name410);if(p)paint273(n,p);}}


let contractFilter411={pos:'all',status:'all',sort:'original'};
function contractStatus411(p,year){return p.renewed===year?'done':p.contract>1?'multi':'pending';}
function contractRows411(ps,f,year){const rows=ps.filter(p=>(f.pos==='all'||p.pos===f.pos)&&(f.status==='all'||contractStatus411(p,year)===f.status));const cmp={young:(a,b)=>a.age-b.age,old:(a,b)=>b.age-a.age,salary:(a,b)=>b.salary-a.salary,low:(a,b)=>a.salary-b.salary,target:(a,b)=>salaryTarget(b)-salaryTarget(a),pos:(a,b)=>a.pos.localeCompare(b.pos,'ja'),games:(a,b)=>(b.g||0)-(a.g||0)}[f.sort];return cmp?rows.sort(cmp):rows;}
const contractBase411=contract154;
contract154=function(){const ps=s.teams[s.club].players.filter(p=>!s.draft.slots.some(x=>x.id===p.id)),f=contractFilter411,rows=contractRows411(ps,f,s.year),el=document.createElement('div');el.innerHTML=contractBase411();const ds=Array.from(el.querySelectorAll(':scope > details')),map=new Map(ps.map((p,i)=>[p.id,ds[i]]));if(ds.length!==ps.length)return el.innerHTML;ds.forEach(d=>d.remove());const panel=document.createElement('div');const sel=(k,opts)=>`<select onchange="contractFilter411.${k}=this.value;refreshContract411()">${opts.map(([v,l])=>`<option value="${escape252(v)}" ${f[k]===v?'selected':''}>${escape252(l)}</option>`).join('')}</select>`;panel.innerHTML=`<p>${sel('pos',[['all','全守備位置'],...Array.from(new Set(ps.map(p=>p.pos))).map(x=>[x,x])])} ${sel('status',[['all','全契約状態'],['pending','未更改'],['done','更改済'],['multi','複数年契約中']])} ${sel('sort',[['original','元の順番'],['young','年齢の若い順'],['old','年齢の高い順'],['salary','年俸の高い順'],['low','年俸の低い順'],['target','希望年俸の高い順'],['pos','守備位置順'],['games','一軍出場数順']])}</p><p>表示 ${rows.length}/${ps.length}人 ／ 未更改 ${ps.filter(p=>contractStatus411(p,s.year)==='pending').length}人 ／ 更改済 ${ps.filter(p=>contractStatus411(p,s.year)==='done').length}人 ／ 複数年契約中 ${ps.filter(p=>contractStatus411(p,s.year)==='multi').length}人</p><small>絞り込みは表示のみ。契約終了・次へは非表示の未更改選手も従来通り自動更改します。</small>`;el.append(panel);for(const p of rows){const d=map.get(p.id),q=d.querySelector('summary');if(q){const text=q.textContent;if(text.startsWith(p.name)){const n=document.createElement('span');n.textContent=p.name;paint273(n,p);q.textContent=text.slice(p.name.length);q.prepend(n);}}el.append(d);}if(!rows.length){const msg=document.createElement('p');msg.textContent='該当選手なし';el.append(msg);}return el.innerHTML;};
function refreshContract411(){if(!s||s.day!==seasonLength493(s.teams)||s.offStage!==2)return;const el=$('offBody32');if(el)el.innerHTML=contract154();}


function pitchList412(p){const entries=Object.entries(p.extra?.pitches||{}).filter(([k,v])=>v>0);return `<div class="pitch412">${entries.length?entries.map(([k,v])=>escape252(k===original237?(p.originalName237||k):k)+' '+rankBadge(v)).join(' / '):'所持球種なし'}</div>`;}
let rosterSort412='default',rosterPos412='all',rosterSearch412='',lastKind412=null;
const rosterBase412=renderPlayers;
renderPlayers=function(){const kind=$('kind').value;if(lastKind412!==null&&lastKind412!==kind){rosterPos412='all';const sel=document.querySelector('.roster412 select[aria-label=守備位置]');if(sel)sel.value='all';}lastKind412=kind;rosterBase412();const el=$('players'),table=el?.querySelector('table'),t=s.teams[+$('viewClub').value];if(!table||!t)return;const byId=new Map(t.players.map(p=>[p.id,p]));const rows=[...table.rows].slice(1).map(r=>({r,p:byId.get(+r.querySelector('button')?.getAttribute('onclick')?.match(/\d+/)?.[0])})).filter(x=>x.p);const cmp={young:(a,b)=>a.age-b.age,old:(a,b)=>b.age-a.age,pos:(a,b)=>a.pos.localeCompare(b.pos,'ja'),salary:(a,b)=>b.salary-a.salary,games:(a,b)=>(b.g||0)-(a.g||0)}[rosterSort412];if(cmp)rows.sort((a,b)=>cmp(a.p,b.p));for(const {r,p} of rows){r.hidden=(rosterPos412!=='all'&&p.pos!==rosterPos412)||!p.name.includes(rosterSearch412);if(cmp)r.parentNode.append(r);const n=r.querySelector('button');if(n)paint273(n,p);if(t===s.teams[s.club]&&p.pos==='投'&&playerView231==='ability'){const c=r.cells[9];if(c)c.insertAdjacentHTML('beforeend',pitchList412(p));}}const count=$('rosterCount412');if(count)count.textContent=rows.filter(x=>!x.r.hidden).length+' / '+rows.length+'人';};


// 4.2.0: seasonal camp planning, independent of existing training calculations.
let campSeason420='spring',campGroup420='all';
const campLabels420={auto:'お任せ',bat:'打撃',field:'守備・走力',pitch:'投球',control:'制球',rest:'調整・休養'};
function campWindow420(k){return !live&&auto156===null&&!campDone421(k)&&(k==='spring'?s.day===0:s.day===seasonLength493(s.teams)&&!s.offStage&&postDone340(s));}
function campPlan420(k,create=false){const t=s.teams[s.club];if(create){t.camp420??={};t.camp420[s.year]??={};t.camp420[s.year][k]??={};}return t.camp420?.[s.year]?.[k]||{};}
function campOptions420(p){return p.pos==='投'?['auto','pitch','control','rest']:['auto','bat','field','rest',...fieldPositions.filter(k=>k!==p.pos).map(k=>'pos:'+k)];}
function campSet420(id,v){if(!campWindow420(campSeason420))return;const p=s.teams[s.club].players.find(p=>p.id===id);if(!p||!campOptions420(p).includes(v))return;const plan=campPlan420(campSeason420,true);if(v==='auto')delete plan[id];else plan[id]=v;save();camp420();}
function camp420(){const el=$('offCamp4199')||$('camp420');if(!el||!s)return;const ps=s.teams[s.club].players,plan=campPlan420(campSeason420),open=campWindow420(campSeason420);const rows=ps.filter(p=>campGroup420==='all'||(campGroup420==='pitch'?p.pos==='投':campGroup420==='field'?p.pos!=='投':campGroup420==='farm'?!!p.farm:!p.farm));const opts=(values,current)=>values.map(([v,l])=>`<option value="${v}" ${v===current?'selected':''}>${l}</option>`).join('');el.innerHTML=`<h3>${s.year}年 キャンプ計画</h3><p><select aria-label="キャンプ時期" onchange="campSeason420=this.value;camp420()">${opts([['spring','春季キャンプ'],['autumn','秋季キャンプ']],campSeason420)}</select> <select aria-label="所属・守備" onchange="campGroup420=this.value;camp420()">${opts([['all','全選手'],['first','一軍'],['farm','二軍'],['pitch','投手'],['field','野手']],campGroup420)}</select></p><p>${open?'計画編集可能':'閲覧のみ（春季は開幕前、秋季は143試合終了後に編集可能）'} ／ 個別指定 ${ps.filter(p=>plan[p.id]&&plan[p.id]!=='auto').length}/${ps.length}人</p><small>守備習得を選ぶと通常キャンプ練習の代わりに適性が上昇します。通常練習・休養・守備習得は一つだけ選択できます。</small><div class="scroll"><table><tr><th>選手</th><th>年齢</th><th>所属</th><th>能力・球種</th><th>キャンプ方針</th><th>結果</th></tr>${rows.map(p=>`<tr><td><span data-camp420="${p.id}">${escape252(p.name)}</span> ${escape252(p.pos)}</td><td>${p.age}</td><td>${p.farm?'二軍':'一軍'}${p.injury?'・故障':''}</td><td>${abilities410(p)}</td><td><select aria-label="キャンプ方針" onchange="campSet420(${p.id},this.value)" ${open?'':'disabled'}>${opts(campOptions420(p).map(k=>[k,campLabels420[k]||('守備習得 '+k.slice(4))]),plan[p.id]||'auto')}</select></td><td>${escape252(s.teams[s.club].campResult422?.[s.year]?.[campSeason420]?.[p.id]||'—')}</td></tr>`).join('')}</table></div>`;const byId=new Map(ps.map(p=>[p.id,p]));for(const n of el.querySelectorAll('[data-camp420]')){const p=byId.get(+n.dataset.camp420);if(p)paint273(n,p);}}
const renderCamp420=render;render=function(){const r=renderCamp420();if($('camp420')?.parentElement?.open)camp420();return r;};

// 4.2.1: mandatory camp confirmation and position training.
function campDone421(k){return !!s.teams[s.club].campDone421?.[s.year]?.[k];}
function campApply421(k){
 if(campDone421(k))return;ensureExtra();ensureGrowth();ensureEconomy();sync221();const t=s.teams[s.club],plan=campPlan420(k),result={};
 for(const p of t.players){const v=plan[p.id]||'auto',d=p.dev,changes=[];if(p.injury){result[p.id]='故障のため休養';continue;}
 if(v.startsWith('pos:')){const pos=v.slice(4);if(p.pos!=='投'&&fieldPositions.includes(pos)&&pos!==p.pos){const old=p.extra.apt[pos]||0;const gain=pos==='捕'?5:pos==='遊'?8:pos==='二'?10:12;p.extra.apt[pos]=Math.min(100,old+gain);p.extra.target=null;p.extra.progress=0;result[p.id]=pos+'適性 +'+(p.extra.apt[pos]-old);}continue;}
 if(v==='rest'){const old=p.fatigue||0;p.fatigue=Math.max(0,old-25);result[p.id]='休養・疲労 '+(p.fatigue-old);continue;}
 const pit=p.pos==='投',factor=Math.max(.25,Math.min(1.2,1-(p.age-24)*.045))*(d.rate||1)*(1+((t.econ.coach||50)-50)*.004+(facilityLevel287(t,p)-1)*.07);let targets=pit?(v==='control'?[2]:v==='pitch'?[0,1,3,4]:[0,1,2,3,4]):(v==='bat'?[0,1]:v==='field'?[3,5,6,7]:[0,1,3,5,6,7]);
 if(v==='auto')targets=[targets.reduce((a,b)=>p.a[a]<=p.a[b]?a:b)];
 const gain=Math.min(2.5,Math.max(0,Math.min(1,growthCurve424(p,p.age).gain/.012)*factor*(v==='auto'?.85:1.5)/Math.sqrt(targets.length)));
 for(const i of targets){if(pit&&i===4){const keys=Object.keys(p.extra.pitches||{}).filter(x=>p.extra.pitches[x]>0&&p.extra.pitches[x]<100);if(keys.length){const key=keys.reduce((a,b)=>p.extra.pitches[a]<=p.extra.pitches[b]?a:b);const old=p.extra.pitches[key];p.extra.pitches[key]=Math.min(100,old+Math.round(gain*coachFactor444(t,p,i)));if(p.extra.pitches[key]>old)changes.push((key===original237?p.originalName237||key:key)+' +'+(p.extra.pitches[key]-old));}continue;}
 const old=p.a[i],raw=d.raw[i]??old;d.raw[i]=Math.max(raw,Math.min(d.cap[i]??100,raw+gain*coachFactor444(t,p,i)));p.a[i]=Math.round(d.raw[i]);p.est[i]=clamp(p.a[i]+(d.offset[i]||0),1,100);if(p.a[i]>old)changes.push(abilityLabels(p)[i]+' +'+(p.a[i]-old));}
 result[p.id]=changes.join(' / ')||'表示能力変化なし';
 }sync221();t.campResult422??={};(t.campResult422[s.year]??={})[k]=result;t.campDone421??={};(t.campDone421[s.year]??={})[k]=true;save();
}
function campConfirm421(){if(!campWindow420(campSeason420))return;if(!confirm('キャンプを実施しますか？ 未指定選手はお任せになります。'))return;if(!lockClub())return;campApply421(campSeason420);if(campSeason420==='autumn'&&!s.offStage&&postDone340(s)){open32=true;offStart();return;}render();camp420();}
function campPrompt421(k){if(campDone421(k))return true;if(auto156!==null){campApply421(k);return true;}campSeason420=k;tab(0);const e=$('camp420');if(e){for(let n=e.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;camp420();e.scrollIntoView({block:'start'});}alert('先に'+(k==='spring'?'春季':'秋季')+'キャンプを実施してください');return false;}
const campView421=camp420;camp420=function(){campView421();const e=$('offCamp4199')||$('camp420');if(!e||!s)return;e.insertAdjacentHTML('afterbegin',campDone421(campSeason420)?'<p>キャンプ実施済み</p>':campWindow420(campSeason420)?'<button class="primary" onclick="campConfirm421()">キャンプ実施・確定</button>':'');};
const advance421=advance;advance=function(n){if(n>0&&s.day===0&&!live&&!campPrompt421('spring'))return;return advance421(n);};
const watch421=watchStart;watchStart=function(){if(s.day===0&&!live&&!campPrompt421('spring'))return;return watch421();};
const off421=offStart;offStart=function(){if(s.day===seasonLength493(s.teams)&&!s.offStage&&postDone340(s)&&!campPrompt421('autumn'))return;return off421();};
const extra421=extraDay;extraDay=function(){for(const t of s.teams)for(const p of t.players)if(p.pos!=='投'&&p.extra?.target){p.extra.target=null;p.extra.progress=0;}return extra421();};
const train421=extraTrain;extraTrain=function(id,v){const p=s.teams[s.club].players.find(x=>x.id===id);if(p&&p.pos!=='投'&&v){alert('守備位置習得はキャンプで指定してください');detail(id);return;}return train421(id,v);};
const convert421=convertPosition;convertPosition=function(id,v){if(!campWindow420('spring')&&!campWindow420('autumn'))return alert('主守備位置変更はキャンプ期間中のみ可能です');return convert421(id,v);};
// 4.3.0: annual scouting pool, game-day based concurrent research.
function scoutSkill430(){const t=s.teams[s.club];return clamp(t.staff16?.scout?.skill||t.econ?.scout||50,1,100);}
function scoutPool430(){
 if(s.scout430?.year===s.year)return s.scout430;
 ensureEconomy();const pool=[],generation=rand(3)-1,skill=scoutSkill430();
 for(const pos of ['捕','一','二','三','遊','左','中','右','外','投'])for(let j=0;j<marketCounts494(s.teams.length)[pos==='投'?'pitch':'position'];j++){
  const q=prospect(pos);const shift=q.age===18?-3:q.age===22?1:4;q.a=q.a.map(v=>clamp(v+shift,1,100));q.source=q.age===18?'高校':q.age===22?'大学':rand(2)?'社会人':'独立リーグ';q.a=q.a.map(v=>clamp(v+generation*3,1,100));pool.push(q);
 }
 for(const old of s.draftCarry||[]){const q=JSON.parse(JSON.stringify(old));if(q.advanced432!==s.year){if(q.age>=29)continue;advanceProspect432(q,s.year);}if((q.eligible432||0)>s.year)continue;delete q.investigated;pool.push(q);}
 for(const q of pool){if(!q.mark&&!q.markReady430){const r=Math.random();q.mark=r<.015?'★':r<.07?'●':'';if(q.mark){const delta=(Math.random()<.5?1:-1)*(q.mark==='★'?22:12);q.a=q.a.map(v=>clamp(v+delta,1,100));q.reveal=[...q.a.keys()].sort(()=>Math.random()-.5).slice(0,2+rand(2));}}q.markReady430=true;q.est=q.a.map(v=>clamp(v+Math.round(normal()*(24-skill*.18)),1,100));}
 return s.scout430={year:s.year,generation,pool,jobs:{}};
}
// 4.3.1: stable staged estimates; preserve existing completed jobs and targets.
function scoutStage431(job,day){const ratio=clamp((day-job.start)/Math.max(1,job.days),0,1);return ratio>=1?4:Math.floor(ratio*4);}
function scoutUpdate430(q,o){const job=o.jobs[q.id];if(!job||job.done)return;const stage=scoutStage431(job,s.day);if(!job.initial431)job.initial431=q.est.slice();if(stage<1||stage===(job.stage431||0))return;const weight=[0,.30,.60,.85,1][stage];q.est=job.result.map((v,i)=>clamp(Math.round(job.initial431[i]*(1-weight)+v*weight),1,100));job.stage431=stage;if(stage===4){q.investigated=s.year;job.done=true;}}
function scoutStart430(id){if(live||auto156!==null||s.day>=seasonLength493(s.teams)||s.draft)return;if(!lockClub())return;const o=scoutPool430(),q=o.pool.find(p=>p.id===id);if(!q||q.mark||o.jobs[id]||q.privateClub155!=null&&q.privateClub155!==s.club)return;const skill=scoutEffective444(q.pos,q.source),days=Math.round(32-skill*.20),spread=Math.max(3,12-skill*.09);o.jobs[id]={start:s.day,days,initial431:q.est.slice(),stage431:0,result:q.a.map(v=>clamp(v+Math.round(normal()*spread),1,100))};save();scoutViewPreserve4122(id);}
function scoutReport431(q,j){if(q.mark)return '限定情報';if(!j)return '初期評価・誤差大';if(j.done)return '最終評価・誤差あり';return ['調査開始','一次評価','中間評価','詳細評価'][scoutStage431(j,s.day)]||'詳細評価';}
function scoutDelta431(q,j){if(!j?.initial431||q.mark)return '';const changes=indices221(q).map(i=>({i,d:q.est[i]-j.initial431[i]})).filter(x=>Math.abs(x.d)>=3).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,2);return changes.map(x=>escape252(abilityLabels(q)[x.i])+' '+(x.d>0?'↑':'↓')).join(' / ');}
let scoutFilter430='all';
let scoutStatus4123='all';
function scoutStatusMatch4123(q,j){return scoutStatus4123==='all'||(scoutStatus4123==='unstarted'&&!q.mark&&!j)||(scoutStatus4123==='active'&&!q.mark&&j&&!j.done)||(scoutStatus4123==='done'&&!q.mark&&j?.done)||(scoutStatus4123==='unavailable'&&!!q.mark);}
function scoutView430(){const el=$('scout430');if(!el||!s)return;if(s.draft){el.innerHTML='<p>今季の調査結果は新人ドラフトに引き継がれました。</p>';return;}const fresh=s.scout430?.year!==s.year,o=scoutPool430();if(fresh)save();const open=!live&&auto156===null&&s.day<seasonLength493(s.teams);let rows=o.pool.filter(q=>(q.privateClub155==null||q.privateClub155===s.club)&&(scoutFilter430==='all'||scoutFilter430==='野手'&&q.pos!=='投'||q.pos===scoutFilter430||scoutFilter430==='外'&&['左','中','右'].includes(q.pos))&&filter433(q));for(const q of rows)scoutUpdate430(q,o);rows=sort434(rows,scoutSort434);if(scoutWatch434)rows=rows.filter(q=>s.watch432?.[q.id]);const total4123=rows.length;rows=rows.filter(q=>scoutStatusMatch4123(q,o.jobs[q.id]));el.innerHTML=`<p>${s.year}年 新人候補・スカウト能力 ${scoutSkill430()} / 調査は試合日経過で進行（回数制限なし・同時調査可）</p><p>★・●は調査不可。25・50・75・100%で推定能力更新。完了後も誤差があります。ドラフト開始後は追加調査できません。</p><label>守備位置 <select onchange="scoutFilter430=this.value;scoutView430()">${['all','野手','投','捕','一','二','三','遊','左','中','右','外'].map(k=>`<option value="${k}" ${k===scoutFilter430?'selected':''}>${k==='all'?'全員':k==='投'?'投手':k}</option>`).join('')}</select></label><label>並び順 ${sortSelect434('scoutSort434','scoutView430()')}</label> <label><input type="checkbox" ${scoutWatch434?'checked':''} onchange="scoutWatch434=this.checked;scoutView430()">注目のみ</label> <label>調査状況 <select onchange="scoutStatus4123=this.value;scoutView430()">${Object.entries({all:"全員",unstarted:"未調査",active:"調査中",done:"調査完了",unavailable:"調査不可"}).map(([k,v])=>`<option value="${k}" ${k===scoutStatus4123?"selected":""}>${v}</option>`).join("")}</select></label><p>表示 ${rows.length} / ${total4123} 人${rows.length?"":" ／ 該当選手なし"}</p><div class="scroll scout434"><table><thead><tr><th>選手・調査</th><th>推定能力</th></tr></thead><tbody>${rows.map(q=>{const j=o.jobs[q.id];return `<tr data-scout-id="${q.id}"><td><span class="candidate434 ${posClass434(q)}">${escape252(q.mark||'')}${escape252(q.name)}</span><small>${q.age}歳 ${q.pos} ${escape252(q.source||'')}<br>${escape252(q.region433||'')} ${candidateLabel432(q)} ${q.privateClub155===s.club?'独自発掘':''}</small><div class="actions434"><button aria-label="注目選手登録・解除" onclick="watch432(${q.id})">${s.watch432?.[q.id]?'★':'☆'}</button><button onclick="history432(${q.id})">履歴</button></div>${q.mark?'調査不可':j?(j.done?'調査完了':Math.min(100,Math.floor((s.day-j.start)/j.days*100))+'%'):`<button ${open?'':'disabled'} onclick="scoutStart430(${q.id})">調査開始</button>`}</td><td>${abilities434(q)}<small>${scoutReport431(q,j)} ${scoutDelta431(q,j)}</small></td></tr>`;}).join('')}</tbody></table></div>`;}
const developScout430=developDay;developDay=function(){const r=developScout430();if(s.scout430?.year===s.year)for(const q of s.scout430.pool)scoutUpdate430(q,s.scout430);return r;};
const renderScout430=render;render=function(){const r=renderScout430();if($('scout430')?.parentElement?.open)scoutView430();return r;};
investigateDraft=function(){return;};


// 4.3.2: persistent prospect identity, bounded carry pool and observed estimates only.
function candidateLabel432(q){return q.first432&&q.first432<s.year?'候補歴'+(s.year-q.first432+1)+'年':'';}
function snapshot432(q,year,job){return {year,age:q.age,source:q.source||'',pos:q.pos,est:indices221(q).map(i=>[abilityLabels(q)[i],q.mark&&!q.reveal?.includes(i)?null:q.est?.[i]??null]),stage:job?.done?'調査完了':job?'調査途中':'初期評価'};}
function saveScoutHistory432(o){for(const q of o.pool){q.first432??=o.year;q.history432??=[];if(q.privateClub155!=null&&q.privateClub155!==s.club)continue;const snap=snapshot432(q,o.year,o.jobs[q.id]);q.history432=q.history432.filter(h=>h.year!==o.year);q.history432.push(snap);}}
function advanceProspect432(q,year){q.age++;q.advanced432=year;const shift=rand(10)-3;q.a=q.a.map(v=>clamp(v+shift+rand(5)-2,1,100));if(q.source==='高校'&&q.age>=19){q.source=['大学','社会人','独立リーグ'][rand(3)];q.eligible432=year+(q.source==='大学'?3:q.source==='社会人'?2:0);}else if(q.source==='大学'&&q.age>=23){q.source=rand(2)?'社会人':'独立リーグ';q.eligible432=year+(q.source==='社会人'?1:0);}delete q.investigated;}
function carry432(d,used,year){const map=new Map((s.draftCarry||[]).filter(q=>(q.eligible432||0)>year).map(q=>[q.id,q]));for(const q of d.pool){q.first432??=year;map.set(q.id,q);}const keep=[];for(const q of map.values()){const watched=s.watch432?.[q.id];const team=s.teams.find(t=>t.players.some(p=>p.id===q.id));let status;if(used.has(q.id)||team)status=team?'指名・'+team.name:'指名済み';else if(q.age>=29||Math.random()<.08)status='候補から離脱';else{advanceProspect432(q,year+1);keep.push(q);status=(q.eligible432||0)>year+1?'進路変更・再候補待ち':'翌年候補';}if(watched)Object.assign(watched,{name:q.name,age:q.age,source:q.source,status,history:q.history432||watched.history||[]});}keep.sort((a,b)=>Number(!!s.watch432?.[b.id])-Number(!!s.watch432?.[a.id])||Number(b.privateClub155!=null)-Number(a.privateClub155!=null));for(const q of keep.slice(60))if(s.watch432?.[q.id])s.watch432[q.id].status='候補から離脱（追跡枠）';return keep.slice(0,60);}
function watch432(id){if(live||auto156!==null)return;const o=s.scout430,q=o?.pool.find(p=>p.id===id);if(!q||!lockClub())return;s.watch432??={};if(s.watch432[id])delete s.watch432[id];else s.watch432[id]={name:q.name,age:q.age,source:q.source,status:'候補',history:q.history432||[]};save();scoutView430();}
function history432(id){const o=s.scout430,q=o?.pool.find(p=>p.id===id),w=s.watch432?.[id];if(!q&&!w)return;const rows=[...(q?.history432||w?.history||[])];if(q)rows.push(snapshot432(q,s.year,o.jobs[id]));const el=$('history432');if(!el)return;el.innerHTML='<h4>'+escape252(q?.name||w.name)+' 評価履歴</h4>'+rows.map(h=>'<p>'+h.year+'年 '+h.age+'歳 '+escape252(h.source)+' '+escape252(h.stage)+'<br>'+h.est.map(([k,v])=>escape252(k)+' '+(v==null?'？':escape252(String(v)))).join(' / ')+'</p>').join('');}
const scoutView432base=scoutView430;scoutView430=function(){scoutView432base();const el=$('scout430');if(!el||!s)return;const pool=s.scout430?.year===s.year?s.scout430.pool:[];el.insertAdjacentHTML('afterbegin','<details><summary>注目選手リスト</summary>'+Object.entries(s.watch432||{}).map(([id,w])=>{const q=pool.find(p=>p.id===+id);return '<p>'+escape252(w.name)+' '+escape252(q?'再候補・調査可能':w.status||'候補')+' '+escape252(q?.source||w.source||'')+' <button onclick="history432('+Number(id)+')">評価履歴</button></p>';}).join('')+'</details><div id="history432"></div>');};


// 4.3.3: one discovery assignment at a time; individual evaluation remains independent.
const regions433=['北海道','東北','関東','中部','近畿','中国','四国','九州・沖縄'];
const sources433=['高校','大学','社会人','独立リーグ'];
const positions433=['投','捕','一','二','三','遊','左','中','右'];
let filters433={kind:'all',region:'all',source:'all'};
function filter433(q){return (filters433.kind==='all'||(filters433.kind==='private'?q.privateClub155===s.club:q.privateClub155==null))&&(filters433.region==='all'||q.region433===filters433.region)&&(filters433.source==='all'||q.source===filters433.source);}
function region433(q){if(!q.region433)q.region433=regions433[Math.abs(Number(q.id)||0)%regions433.length];}
const poolBase433=scoutPool430;scoutPool430=function(){const o=poolBase433();for(const q of o.pool)region433(q);return o;};
function dispatch433(){if(live||auto156!==null||s.day>=seasonLength493(s.teams)||s.draft||!lockClub())return;const o=scoutPool430();if(o.discovery433?.job)return;const pos=$('dispatchPos433').value,region=$('dispatchRegion433').value,source=$('dispatchSource433').value;const skill=scoutEffective444(pos,source),days=Math.round(34-skill*.20);if(s.day+days>(districtTrialWorld4236(s)?162:143))return alert('今季中に調査を完了できません');const d=o.discovery433??={count:0,log:[]};d.job={pos,region,source,start:s.day,days,skill};save();scoutView430();}
function tick433(o){const d=o?.discovery433,j=d?.job;if(!j||s.day<j.start+j.days)return;let q=null;if(Math.random()<.45+j.skill*.0045){const ps=j.pos==='all'?positions433:j.pos==='野手'?positions433.slice(1):j.pos==='外'?['左','中','右']:[j.pos];q=prospect(ps[rand(ps.length)]);q.source=j.source==='all'?sources433[rand(sources433.length)]:j.source;q.age=q.source==='高校'?18:q.source==='大学'?22:q.source==='社会人'?23+rand(5):19+rand(9);q.region433=j.region==='all'?regions433[rand(regions433.length)]:j.region;q.privateClub155=s.club;q.first432=s.year;q.markReady430=true;q.est=q.a.map(v=>clamp(v+Math.round(normal()*(24-j.skill*.18)),1,100));o.pool.push(q);d.count++;}d.log.push({day:s.day,name:q?.name||'発掘なし',pos:q?.pos||j.pos,region:q?.region433||j.region,source:q?.source||j.source});delete d.job;}
const developBase433=developDay;developDay=function(){const r=developBase433();if(s.scout430?.year===s.year)tick433(s.scout430);return r;};
function select433(id,values,selected='all',handler=''){return `<select id="${id}" ${handler?`onchange="${handler}"`:''}>${values.map(([k,v])=>`<option value="${k}" ${selected===k?'selected':''}>${v}</option>`).join('')}</select>`;}
const viewBase433=scoutView430;scoutView430=function(){viewBase433();const el=$('scout430');if(!el||!s||s.draft)return;const o=scoutPool430(),d=o.discovery433,j=d?.job,open=!live&&auto156===null&&s.day<seasonLength493(s.teams);const all=a=>[['all','全体'],...a.map(x=>[x,x])];el.insertAdjacentHTML('afterbegin',`<h3>独自発掘・スカウト派遣</h3><p>共通候補 ${o.pool.filter(q=>q.privateClub155==null).length}人 / 自球団独自候補 ${o.pool.filter(q=>q.privateClub155===s.club).length}人</p>${j?`<p>派遣中：${escape252(j.pos)} / ${escape252(j.region)} / ${escape252(j.source)}　${Math.min(100,Math.floor((s.day-j.start)/j.days*100))}%</p>`:`<label>対象 ${select433('dispatchPos433',all(['野手',...positions433,'外']))}</label> <label>地域 ${select433('dispatchRegion433',all(regions433))}</label> <label>所属 ${select433('dispatchSource433',all(sources433))}</label> <button ${open?'':'disabled'} onclick="dispatch433()">派遣開始</button>`}<p><small>同時派遣1件・個別調査は並行可能。発掘できない場合もあります。</small></p><details><summary>今季の発掘履歴</summary>${(d?.log||[]).map(x=>`<p>${x.day}試合日：${escape252(x.name)} ${escape252(x.pos)} ${escape252(x.region)} ${escape252(x.source)}</p>`).join('')||'なし'}</details><h3>候補一覧の絞り込み</h3>${select433('kind433',[['all','全候補'],['common','共通候補'],['private','独自発掘']],filters433.kind,'filters433.kind=this.value;scoutView430()')} ${select433('region433',all(regions433),filters433.region,'filters433.region=this.value;scoutView430()')} ${select433('source433',all(sources433),filters433.source,'filters433.source=this.value;scoutView430()')}`);};


// 4.3.4: compact scouting and draft views; only disclosed estimates are rendered.
let scoutSort434='original',scoutWatch434=false,draftSource434='all',draftWatch434=false;
function posClass434(q){return q.pos==='投'?'pitch264':q.pos==='捕'?'catch264':['左','中','右','外'].includes(q.pos)?'out264':'in264';}
function abilities434(q){return '<div class="abilities434">'+indices221(q).map(i=>'<span><small>'+escape252(abilityLabels(q)[i])+'</small>'+((q.mark&&!q.star245&&!q.reveal?.includes(i))||!Number.isFinite(q.est?.[i])?'？':value221(q,i,q.est[i]))+'</span>').join('')+'</div>';}
function sort434(rows,key){return rows.slice().sort((a,b)=>key==='age'?a.age-b.age:key==='estimate'?draftEstimate381(b)-draftEstimate381(a):key==='source'?String(a.source||'').localeCompare(String(b.source||''),'ja'):0);}
function sortSelect434(key,action){const v=key==='scoutSort434'?scoutSort434:draftSort381;return '<select onchange="'+key+'=this.value;'+action+'">'+[['original','標準'],['estimate','公開推定能力'],['age','若い順'],['source','所属順']].map(([k,n])=>'<option value="'+k+'" '+(v===k?'selected':'')+'>'+n+'</option>').join('')+'</select>';}
const controlsBase434=draftControls381;draftControls381=function(){controlsBase434();const root=$('offBody32'),d=s.draft;if(!root||!d)return;for(const body of root.querySelectorAll('.draftscroll153 tbody')){const rows=[...body.querySelectorAll('tr[data-draft-pos]')];const get=r=>d.pool.find(p=>p.id===Number(r.querySelector('button[onclick^="investigateDraft("]')?.getAttribute('onclick').match(/\d+/)?.[0]));if(draftSort381==='source')rows.sort((a,b)=>String(get(a)?.source||'').localeCompare(String(get(b)?.source||''),'ja'));for(const r of rows){const p=get(r);if(!p)continue;if(draftSort381==='source')body.append(r);if((draftSource434!=='all'&&p.source!==draftSource434)||(draftWatch434&&!s.watch432?.[p.id]))r.hidden=true;}}};
const draftBase434=draftView32;draftView32=function(el){draftBase434(el);const scroll=el.querySelector('.draftscroll153'),d=s.draft;if(!scroll||!d)return;scroll.classList.add('draft434');const controls=document.createElement('div');controls.innerHTML='<label>所属 '+select433('draftSource434',[['all','全所属'],...sources433.map(x=>[x,x])],draftSource434,'draftSource434=this.value;filterDraft263(draftPos263)')+'</label> <label><input type="checkbox" '+(draftWatch434?'checked':'')+' onchange="draftWatch434=this.checked;filterDraft263(draftPos263)">注目のみ</label><div id="draftHistory434"></div>';scroll.before(controls);const sort=el.querySelector('select[onchange^="changeDraft381"]');if(sort){sort.add(new Option('所属順','source'));sort.value=draftSort381;}for(const table of scroll.querySelectorAll('table')){for(const r of table.querySelectorAll('tr[data-draft-pos]')){const b=r.querySelector('button[onclick^="investigateDraft("]'),id=Number(b?.getAttribute('onclick').match(/\d+/)?.[0]),p=d.pool.find(q=>q.id===id);if(!p)continue;const last=r.cells[r.cells.length-1],first=r.cells[0];first.innerHTML='<span class="candidate434 '+posClass434(p)+'">'+escape252(p.mark||'')+escape252(p.name)+'</span><small>'+p.age+'歳 '+p.pos+' '+escape252(p.source||'')+'<br>'+escape252(p.region433||'')+' '+(p.privateClub155===s.club?'独自発掘':'')+' '+(s.watch432?.[id]?'★注目':'')+'</small>';first.append(...Array.from(last.children));first.insertAdjacentHTML('beforeend','<button onclick="draftHistory434('+id+')">履歴</button>');while(r.cells.length>1)r.deleteCell(1);r.insertCell().innerHTML=abilities434(p);}const head=table.querySelector('thead');if(head)head.innerHTML='<tr><th>選手・操作</th><th>推定能力</th></tr>';}};
function draftHistory434(id){const p=s.draft?.pool.find(q=>q.id===id),el=$('draftHistory434');if(!p||!el)return;const rows=p.history432||s.watch432?.[id]?.history||[];el.innerHTML='<h4>'+escape252(p.name)+' 評価履歴</h4>'+ (rows.map(h=>'<p>'+h.year+'年 '+escape252(h.stage||'')+' '+h.est.map(([k,v])=>escape252(k)+' '+(v==null?'？':escape252(String(v)))).join(' / ')+'</p>').join('')||'過去の評価なし')+'<button onclick="this.parentElement.innerHTML=\'\'">閉じる</button>';}

// 4.4.0: stadium metadata, lazily initialized for existing saves.
const stadiumProfiles440=[[98,122,4.0,32000],[100,122,3.5,38000],[95,118,5.0,30000],[101,125,3.0,42000],[97,120,4.5,35000],[99,123,3.8,36000]];
function stadiumEnsure440(){s.teams.forEach((t,i)=>{if(!t.stadium440){const a=stadiumProfiles440[i%6];t.stadium440={name:t.name+'球場',wing:a[0],center:a[1],fence:a[2],capacity:a[3]};}});}
function stadiumType440(a){return a.wing<=96||a.center<=118?'コンパクト':a.wing>=101||a.center>=125?'広い':a.fence>=4.5?'高いフェンス':'標準';}
function stadiumEdit440(){if(live||auto156!==null)return;stadiumEnsure440();const name=$('stadiumName440').value.trim(),wing=Number($('stadiumWing440').value),center=Number($('stadiumCenter440').value),fence=Number($('stadiumFence440').value),capacity=Number($('stadiumCapacity440').value);if(!name||name.length>40||!Number.isInteger(wing)||wing<90||wing>110||!Number.isInteger(center)||center<115||center>135||!Number.isFinite(fence)||fence<2||fence>8||!Number.isInteger(capacity)||capacity<10000||capacity>65000)return alert('入力範囲を確認してください');const t=s.teams[s.club],next={name,wing,center,fence,capacity},cost=stadiumCost442(t.stadium440,next);ensureEconomy();if(cost&&s.day!==0&&s.day!==seasonLength493(s.teams))return alert("球場改修は開幕前またはシーズン終了後に行えます");if(!canSpend4217(t,cost,Math.max(0,stadiumMaintenance442(next)-stadiumMaintenance442(t.stadium440))))return alert("運営資金の確保が必要です");if(cost&&!confirm(`改修費 ${cost.toLocaleString()}万円を支払いますか？`))return;if(cost)spend4217(t.econ,cost);t.stadium440=next;save();stadiumView440();}
function stadiumView440(){const el=$('stadium440');if(!el||!s)return;stadiumEnsure440();const a=s.teams[s.club].stadium440,e=escape252;el.innerHTML=`<p><b>${e(a.name)}</b> ／ ${stadiumType440(a)}</p><p>両翼 ${a.wing}m・中堅 ${a.center}m・フェンス ${a.fence}m・収容 ${a.capacity.toLocaleString()}人</p><details><summary>自球団の球場改修</summary><label>球場名 <input id="stadiumName440" maxlength="40" value="${e(a.name)}"></label><p><label>両翼(m) <input id="stadiumWing440" type="number" min="90" max="110" value="${a.wing}"></label> <label>中堅(m) <input id="stadiumCenter440" type="number" min="115" max="135" value="${a.center}"></label></p><p><label>フェンス(m) <input id="stadiumFence440" type="number" min="2" max="8" step="0.1" value="${a.fence}"></label> <label>収容人数 <input id="stadiumCapacity440" type="number" min="10000" max="65000" value="${a.capacity}"></label></p><button onclick="stadiumEdit440()">改修費を確認・保存</button><small>改修は開幕前・シーズン終了後のみ。名称変更は無料。</small></details>${stadiumStats442(s.teams[s.club])}<h4>全球団の球場比較</h4><div class="stadiumGrid440">${s.teams.map((t,i)=>{const b=t.stadium440;return `<div class="${i===s.club?'own':''}"><b>${e(t.name)} ／ ${e(b.name)}</b><br>両翼 ${b.wing}m・中堅 ${b.center}m<br>フェンス ${b.fence}m・収容 ${b.capacity.toLocaleString()}人<br><small>${stadiumType440(b)} ／ ${stadiumFactorText441(b)}</small></div>`;}).join('')}</div><small>球場補正はホーム・ビジター双方に適用。本塁打・二塁打・三塁打の発生率に反映。収容人数は観客数の上限。改修費と年間球場維持費を経営に反映します。</small>`;}
// 4.4.1: bounded park factors, calculated once per game; capacity is not a batting factor.
function stadiumProfile441(i){const a=stadiumProfiles440[i%stadiumProfiles440.length];return {wing:a[0],center:a[1],fence:a[2]};}
function stadiumFactors441(a){const w=Number.isFinite(a?.wing)?a.wing:98,c=Number.isFinite(a?.center)?a.center:122,f=Number.isFinite(a?.fence)?a.fence:4;const space=(w-98)*.55+(c-122)*.45;return {hr:clamp(1-space*.018-(f-4)*.045,.72,1.28),double:clamp(1+space*.012,.85,1.15),triple:clamp(1+space*.035,.65,1.40)};}
function stadiumFactorText441(a){const p=stadiumFactors441(a);return 'HR '+Math.round(p.hr*100)+'%・二塁打 '+Math.round(p.double*100)+'%・三塁打 '+Math.round(p.triple*100)+'%';}
// 4.4.2: stadium economics; historical occupancy only for measured games.
function crowd442(pop,win,noise,capacity){return Math.min(capacity,Math.round(Math.max(3000,9000+pop*260+(win-.5)*9000+noise*6000)));}
function stadiumMaintenance442(a){return Math.round((a?.capacity||32000)*.35);}
function stadiumCost442(a,b){return Math.round(Math.max(0,b.capacity-a.capacity)*2+Math.max(0,a.capacity-b.capacity)*.5+Math.abs(a.wing-b.wing)*1200+Math.abs(a.center-b.center)*1200+Math.abs(a.fence-b.fence)*5000);}
function stadiumStats442(t){const a=t.stadium440||{capacity:32000},p=t.econ?.park442;return `<p>年間球場維持費 ${stadiumMaintenance442(a).toLocaleString()}万円（日割り支出）</p><p>球場稼働率 ${p?.seats?(p.crowd/p.seats*100).toFixed(1)+'%':'—'} ／ 満員 ${p?.games?p.full+' / '+p.games+'試合':'—'}</p><small>稼働率・満員は導入後の主催試合のみ集計。</small>`;}

// 4.4.3: stable annual staff market, additive save fields.
function staffPool443(t,k,year){
 const market=t.staffMarket443;
 if(!market||market.year!==year)t.staffMarket443={year,coach:null,scout:null};
 const m=t.staffMarket443;
 if(!Array.isArray(m[k]))m[k]=Array.from({length:5},(_,i)=>({...staff16(t,t.staff16[k].role,25+rand(66)),marketId443:i}));
 return m[k];
}
function staffMarketHTML443(t,busy){
 const e=escape252, a=t.staff16, m=t.staffMarket443;
 return `<h3>スタッフ候補者市場</h3><small>候補は年度ごとに固定。契約満了時のみ採用可能。契約年数は採用時に選択できます。</small>${['coach','scout'].map(k=>{const p=a[k],pool=m?.year===s.year?m[k]:null;return `<h4>${e(p.role)}</h4><p>現職 ${e(p.name)} ／ ${staffSpecialty444(p)} ／ ${p.age}歳 ／ 能力 ${p.skill} ／ 年俸 ${p.salary}万円 ／ 残り${p.years}年</p>${pool?`<div class="staffGrid443">${pool.map(q=>`<div><b>${e(q.name)}</b> ${q.age}歳<br>得意：${staffSpecialty444(q)}<br>能力 ${q.skill}（現職比 ${q.skill-p.skill>=0?'+':''}${q.skill-p.skill}）<br>年俸 ${q.salary.toLocaleString()}万円 ／ 契約1〜3年<br><button onclick="staffHire443('${k}',${q.marketId443})" ${busy||p.years>0?'disabled':''}>採用</button></div>`).join('')||'今年度の候補なし'}</div>`:`<button onclick="staffOpen443('${k}')" ${busy?'disabled':''}>候補者を確認</button>`}`}).join('')}`;
}
function staffOpen443(k){if(!s||live||auto156!==null||!['coach','scout'].includes(k))return;ensure16();const t=s.teams[s.club];staffPool443(t,k,s.year);save();const el=$('staff404');if(el){for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;staffView404();el.scrollIntoView({block:'start'});}}
function staffHire443(k,id){if(!s||live||auto156!==null||!['coach','scout'].includes(k))return;ensure16();const t=s.teams[s.club],a=t.staff16,m=t.staffMarket443;if(a[k].years>0||m?.year!==s.year||!Array.isArray(m[k]))return;const q=m[k].find(p=>p.marketId443===id);if(!q)return;const n=staffTerm445();if(!n||!confirm(q.name+' と '+n+'年契約を結びますか？'))return;a.history.push({...a[k],end:s.year});const {marketId443,...p}=q;p.years=n;p.tenure445=0;a[k]=p;t.econ[k]=p.skill;m[k]=m[k].filter(x=>x!==q);save();render();staffView404();}
// 4.4.4: staff specialties, neutral migration for existing staff.
function staffNewSpecialty444(role){const a=role==='コーチ'?['バランス型','打撃育成','パワー育成','守備・走力育成','投手育成','若手育成','ベテラン能力維持']:role==='スカウト'?['バランス型','高校','大学','社会人','独立リーグ','投手発掘','野手発掘']:['バランス型'];return a[rand(a.length)];}
function staffSpecialty444(p){return p?.specialty444||'バランス型';}
function coachFactor444(t,p,i){const k=staffSpecialty444(t.staff16?.coach),pit=p.pos==='投';return (k==='打撃育成'&&!pit&&[0,1].includes(i)||k==='パワー育成'&&!pit&&i===1||k==='守備・走力育成'&&!pit&&[3,5,6,7].includes(i)||k==='投手育成'&&pit||k==='若手育成'&&p.age<=23)?1.18:1;}
function coachLoss444(t,p){return staffSpecialty444(t.staff16?.coach)==='ベテラン能力維持'&&p.age>=32?.9:1;}
function scoutEffective444(pos,source){const k=staffSpecialty444(s.teams[s.club].staff16?.scout);const match=k===source&&['高校','大学','社会人','独立リーグ'].includes(source)||k==='投手発掘'&&pos==='投'||k==='野手発掘'&&pos!=='投'&&pos!=='all';return clamp(scoutSkill430()+(match?10:0),1,100);}
function staffPayroll445(t){const a=t.staff16;return a?['manager','coach','scout'].reduce((sum,k)=>sum+(Number.isFinite(a[k]?.salary)?a[k].salary:500+(a[k]?.skill||50)*20),0):1500+(500+(t.econ.coach||50)*20)+(500+(t.econ.scout||50)*20);}
function staffTerm445(){const v=prompt('契約年数を入力（1〜3年）','3');if(v===null)return 0;const n=Number(v);if(!Number.isInteger(n)||n<1||n>3){alert('1〜3年を指定してください');return 0;}return n;}
function staffAuto445(t,k,p){if(k==='manager')return staff16(t,p.role,35+rand(41));const pool=staffPool443(t,k,s.year);const score=q=>q.skill-(t.econ.cash<100000?q.salary/100:0);const q=pool.slice().sort((a,b)=>score(b)-score(a))[0];if(!q)return staff16(t,p.role,35+rand(41));const {marketId443,...next}=q;t.staffMarket443[k]=pool.filter(x=>x!==q);return {...next,tenure445:0};}
// 4.5.0: annual retirement intentions; existing offseason decisions remain authoritative.
function retirementState450(){if(s.retirement450?.year!==s.year)s.retirement450={year:s.year,checked:false,entries:[]};return s.retirement450;}
function retirementAnnounced450(team,id){return s.retirement450?.year===s.year&&s.retirement450.entries.some(x=>x.team===team&&x.id===id&&x.decision451!=='現役続行');}
function retirementChecked450(team,id){return s.retirement450?.year===s.year&&s.retirement450.checked&&s.retirement450.eligible?.includes(id);}
function retirementTick450(){if(s.day<110||s.day>=seasonLength493(s.teams))return;const r=retirementState450();if(r.checked)return;r.checked=true;r.eligible=[];for(let i=0;i<s.teams.length;i++){const t=s.teams[i],counts={};for(const p of t.players)counts[p.pos]=(counts[p.pos]||0)+1;let n=0;for(const p of t.players.slice().sort((a,b)=>b.age-a.age)){if(p.age<32)continue;r.eligible.push(p.id);const ix=indices221(p),avg=ix.reduce((a,k)=>a+p.a[k],0)/ix.length;const chance=clamp((p.age-32)*.065+(45-avg)*.012,.01,.95);if(n<5&&counts[p.pos]>(p.pos==='投'?5:1)&&Math.random()<chance){r.entries.push({team:i,id:p.id,day:s.day,name:p.name,age:p.age,pos:p.pos});counts[p.pos]--;n++;}}}}
const retirementDevelop450=developDay;developDay=function(){const v=retirementDevelop450();retirementTick450();return v;};
function retirementView450(){const el=$('retirement450');if(!el||!s)return;const t=s.teams[s.club],r=s.retirement450?.year===s.year?s.retirement450:null;const slots=s.draft?.slots||[];const rows=new Map((r?.entries||[]).filter(x=>x.team===s.club).map(x=>[x.id,x]));for(const x of slots.filter(x=>x.team===s.club)){const p=t.players.find(p=>p.id===x.id);if(p&&!rows.has(p.id))rows.set(p.id,{...p,day:143});}el.innerHTML='<p>引退表明 '+rows.size+'人（今季）</p>'+([...rows.values()].map(x=>{const p=t.players.find(p=>p.id===x.id);const status=x.decision451||s.retireDecisions?.[x.id]||(s.draft&&!slots.some(z=>z.id===x.id)?'引退対象外':!p?'退団・引退':'引退希望');return '<p><b data-player2934="'+Number(x.id)+'">'+escape252(x.name)+'</b> '+x.age+'歳 '+escape252(x.pos)+' ／ '+(x.day===143?'シーズン終了後':x.day+'試合日')+' ／ '+status+'</p>';}).join('')||'<small>現在、引退表明はありません。</small>')+'<small>引退相談・現役続行説得はオフシーズンで行います。</small>';}
const retirementRender450=renderOffseason;renderOffseason=function(){retirementRender450();retirementView450();};

// v451: season retirement decisions and scheduled farewell reminders.
function retirementOwn451(){return s.retirement450?.year===s.year?s.retirement450.entries.filter(x=>x.team===s.club):[];}
function retirementDates451(){return s.schedule.map((g,i)=>({day:i+1,pair:g.find(x=>x.includes(s.club))})).filter(x=>x.day>s.day&&(testSize4133||x.day>=125)&&x.pair);}
function retirementDecision451(id,keep){if(live||auto156!==null||s.day>=seasonLength493(s.teams))return;const x=retirementOwn451().find(x=>x.id===id),p=s.teams[s.club].players.find(p=>p.id===id);if(!x||!p||x.decision451)return;if(!confirm(keep?'現役続行を説得しますか？':'引退を了承しますか？'))return;x.decision451=keep?(Math.random()<Math.max(.15,.75-(p.age-32)*.055)?'現役続行':'説得不成立・引退'):'引退了承';if(x.decision451==='現役続行')delete x.farewell451;save();render();}
function retirementPlan451(id,day){if(live||auto156!==null||s.day>=seasonLength493(s.teams))return;const x=retirementOwn451().find(x=>x.id===id);if(!x||farewellDone4131(x.id)||x.decision451==='現役続行'||!s.teams[s.club].players.some(p=>p.id===id))return;if(day===0){delete x.farewell451;}else{if(!retirementDates451().some(d=>d.day===day))return;x.farewell451={day,notified:false};}save();render();}
function retirementStop451(message){if(auto156!==null)stop156();autoError156=message;}
const dev451=developDay;developDay=function(){const checked=s.retirement450?.year===s.year&&s.retirement450.checked;const r=dev451();const own=retirementOwn451();if(!checked&&own.length&&auto156!==null)retirementStop451('自球団選手が引退を表明しました');for(const x of own){const f=x.farewell451;if(f&&f.day===s.day){f.passed=true;f.notified=true;}}return r;};
const adv451=advance;advance=function(n){if(n>0&&s.day<seasonLength493(s.teams)&&!live){const own=retirementOwn451(),due=own.filter(x=>x.farewell451?.day===s.day+1&&!x.farewell451.notified);if(due.length&&auto156!==null){due.forEach(x=>x.farewell451.notified=true);retirementStop451('引退試合予定日：'+due.map(x=>x.name).join('、'));save();render();return;}if(n>1){const next=own.filter(x=>x.farewell451&&!x.farewell451.notified&&x.farewell451.day>s.day).map(x=>x.farewell451.day);if(next.length)n=Math.min(n,Math.max(1,Math.min(...next)-s.day-1));if(s.day<110)n=Math.min(n,110-s.day);}}return adv451(n);};
const view451=retirementView450;retirementView450=function(){view451();const el=$('retirement450');if(!el||!s)return;const busy=live||auto156!==null,dates=retirementDates451();for(const x of retirementOwn451()){const f=x.farewell451,active=s.teams[s.club].players.some(p=>p.id===x.id);const box=document.createElement('div');box.className='row156';box.innerHTML=`<b data-player2934="${Number(x.id)}">${escape252(x.name)}</b> ／ ${escape252(x.decision451||'判断保留')} ${f?'／ 引退試合予定 第'+f.day+'試合日'+(f.passed?'（経過・起用記録なし）':''):''}`;if(!busy&&active&&s.day<seasonLength493(s.teams)){if(!x.decision451)box.insertAdjacentHTML('beforeend',`<button onclick="retirementDecision451(${x.id},false)">引退了承</button><button onclick="retirementDecision451(${x.id},true)">慰留</button>`);if(farewellDone4131(x.id))box.insertAdjacentHTML('beforeend','<b>／ 引退試合開催済み</b>');if(!farewellDone4131(x.id)&&x.decision451!=='現役続行'&&dates.length){box.insertAdjacentHTML('beforeend',`<label class="farewellDate4173"><span>開催日</span> <select id="farewell451_${x.id}">${dates.map(d=>`<option value="${d.day}" ${f?.day===d.day?'selected':''}>第${d.day}試合日 ${d.pair[0]===s.club?'本拠地':'敵地'} 対${escape252(s.teams[d.pair.find(i=>i!==s.club)].name)}</option>`).join('')}</select></label><button onclick="retirementPlan451(${x.id},Number($('farewell451_${x.id}').value))">予定設定</button>`);}if(f&&!f.passed&&!farewellDone4131(x.id))box.insertAdjacentHTML('beforeend',`<button onclick="retirementPlan451(${x.id},0)">予定取消</button>`);}el.append(box);}if(retirementOwn451().length)el.insertAdjacentHTML('beforeend','<small>予定日は通常の公式戦です。下の専用起用を保存すると、健康な二軍選手も当日だけ試合メンバーに追加されます。当日の試合枠では同種の控えと交代し、通常登録は維持します。</small>');};

function farewellPlans452(t){if(t!==s.teams[s.club])return [];return retirementOwn451().filter(x=>!farewellDone4131(x.id)&&x.farewell451?.day===s.day+1&&x.decision451!=='現役続行').map(x=>({p:t.players.find(p=>p.id===x.id&&!p.injury),...x.farewell451.usage452})).map(f=>({...f,inning:f.mode==="closer"?9:f.inning,pos:f.mode==="defense"&&(!f.pos||f.pos==="DH")?f.p?.pos:f.pos})).filter(f=>f.p&&f.mode);}
function saveFarewell452(id){if(live||auto156!==null)return;let x=retirementOwn451().find(x=>x.id===id),f=x?.farewell451;if(!f||farewellDone4131(id)||f.day<=s.day)return;f.usage452={mode:$('fm452_'+id).value,order:Number($('fo452_'+id)?.value||1),pos:$('fp452_'+id)?.value||'',inning:Number($('fi452_'+id)?.value||9)};save();render();}
const view452=retirementView450;retirementView450=function(){view452();let el=$('retirement450');if(!el||!s)return;for(let x of retirementOwn451()){let f=x.farewell451,p=s.teams[s.club].players.find(p=>p.id===x.id);if(!f||!p||farewellDone4131(x.id)||f.day<=s.day)continue;let u=f.usage452||{}, modes=p.pos==='投'?[['one','先発・打者1人'],['inning','先発・1回'],['normal','通常先発'],['relief','中継ぎ・打者1人'],['reliefnormal','通常中継ぎ'],['closer','9回登板希望']]:[['starter','スタメン'],['first','第1打席後交代'],['pinch','代打'],['runner','代走'],['defense','守備交代']];let opts=(a,v)=>a.map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('');let box=document.createElement('div');box.className='row156';box.innerHTML=`<b>${escape252(p.name)} 引退試合起用</b><select id="fm452_${x.id}">${opts(modes,u.mode)}</select>${p.pos==='投'?'':`<label>打順<select id="fo452_${x.id}">${opts(Array.from({length:9},(_,i)=>[String(i+1),String(i+1)]),String(u.order||1))}</select></label><label>守備<select id="fp452_${x.id}">${opts([...positions22,'DH'].map(k=>[k,k]),u.pos||p.pos)}</select></label>`}<label>希望回<select id="fi452_${x.id}">${opts(Array.from({length:9},(_,i)=>[String(i+1),String(i+1)]),String(u.inning||9))}</select></label><button onclick="saveFarewell452(${x.id})">起用保存</button><small>${u.mode?'保存済み':'未設定'}${p.farm?'／二軍・特別登録対象':''}／健康な選手のみ対象・二軍選手は当日特別登録（控えと交代、候補なしの場合は追加）</small>`;el.append(box);const mode=box.querySelector("#fm452_"+x.id),order=box.querySelector("#fo452_"+x.id),pos=box.querySelector("#fp452_"+x.id);const update=()=>{if(order)order.parentElement.hidden=["runner","defense","pinch"].includes(mode.value);if(pos){pos.parentElement.hidden=["runner","pinch"].includes(mode.value);const dh=Array.from(pos.options).find(o=>o.value==="DH");if(dh){dh.disabled=mode.value==="defense";if(dh.disabled&&pos.value==="DH")pos.value=p.pos;}}};mode.addEventListener("change",update);update();}};

// 4.5.3: retired player coaching offers, persistent per-player decisions.
function coachCandidates453(){return (s.retired||[]).filter(p=>p.team===s.club&&p.year>=s.year-1&&p.age<70&&!s.coachOffers453?.[p.id]);}
function coachProfile453(p){const a=p.ability2917||[],avg=a.length?a.reduce((x,y)=>x+y,0)/a.length:50;const skill=clamp(Math.round(35+avg*.45+Math.min(10,Math.max(0,p.age-30))+(rand(15)-7)),25,90);let specialty=p.pos==='投'?'投手育成':(a[1]||0)>=75?'パワー育成':(a[0]||0)>=70?'打撃育成':'バランス型';return {name:p.name,role:'コーチ',age:p.age,skill,cap:Math.min(95,skill+10),salary:500+skill*20,years:1,tenure445:0,history:[],specialty444:specialty,playerId453:p.id,retiredYear453:p.year};}
function coachOffer453(id){if(live||auto156!==null)return;ensure16();const t=s.teams[s.club],p=coachCandidates453().find(x=>x.id===id);if(!p||t.staff16.coach.years>0)return alert('現コーチの契約満了時に打診できます');const n=staffTerm445();if(!n)return;const q=coachProfile453(p);if(!confirm(q.name+'：能力 '+q.skill+'／'+q.specialty444+'／年俸 '+q.salary+'万円、'+n+'年契約を打診しますか？'))return;s.coachOffers453??={};const accepted=Math.random()<.8;s.coachOffers453[id]={year:s.year,club:s.club,accepted,profile:{...q,years:n}};if(accepted){t.staff16.history.push({...t.staff16.coach,end:s.year});t.staff16.coach={...q,years:n};t.econ.coach=q.skill;}save();render();coachView453();alert(accepted?'コーチ就任を承諾しました':'コーチ就任を辞退しました');}
function coachView453(){const el=$('coach453');if(!el||!s)return;ensure16();const t=s.teams[s.club],busy=live||auto156!==null||t.staff16.coach.years>0;const rows=coachCandidates453();const hist=Object.values(s.coachOffers453||{}).filter(x=>x.club===s.club).slice().reverse();el.innerHTML='<p>現コーチ：'+escape252(t.staff16.coach.name)+' ／ 残り'+t.staff16.coach.years+'年</p><small>今季・前年の自球団引退選手。契約満了時のみ打診できます。</small>'+ (rows.map(p=>`<p>${escape252(p.name)} ${p.age}歳 ${escape252(p.pos)} ／ ${p.year}年引退 <button ${busy?'disabled':''} onclick="coachOffer453(${p.id})">就任打診</button></p>`).join('')||'<p>対象選手なし</p>')+'<h4>就任打診履歴</h4>'+(hist.map(x=>`<p>${x.year}年 ${escape252(x.profile.name)} ／ ${x.accepted?'承諾':'辞退'} ／ ${escape252(x.profile.specialty444)} ／ 能力 ${x.profile.skill}</p>`).join('')||'<small>履歴なし</small>');}
const coachRender453=staffView404;staffView404=function(){coachRender453();coachView453();};


// 4.5.4: league-wide hall of fame, independent of club honours.
function hallReasons454(p){const rules=p.pos==='投'?[['w',200,'勝'],['pk',2500,'奪三振'],['sv',350,'セーブ'],['hd',400,'ホールド']]:[['h',2000,'安打'],['hr',400,'本塁打']];return rules.filter(([k,n])=>(p[k]||0)>=n).map(([k,n,label])=>n+label+'達成');}
function hallSync454(){if(!s)return false;const retired=(s.retired||[]).filter(p=>p.year<s.year),done=new Set((s.hall454||[]).map(p=>p.id)),active=new Set(s.teams.flatMap(t=>t.players.map(p=>p.id)));const pending=retired.filter(p=>!done.has(p.id)&&!active.has(p.id));if(!pending.length)return false;const career=new Map([...recordData350(s,'b','career'),...recordData350(s,'p','career')].map(p=>[p.id,p]));let changed=false;for(const r of pending){const p=career.get(r.id);if(!p)continue;const reasons=hallReasons454(p);if(!reasons.length)continue;(s.hall454??=[]).push({id:r.id,name:r.name,pos:r.pos,team:r.team,retiredYear:r.year,inductedYear:s.year,reasons,stats:Object.fromEntries(['h','hr','w','pk','sv','hd'].map(k=>[k,p[k]||0]))});done.add(r.id);changed=true;}return changed;}
function hallView454(){const el=$('hall454');if(!el||!s)return;if(!live&&auto156===null&&hallSync454())save();const rows=(s.hall454||[]).slice().sort((a,b)=>b.inductedYear-a.inductedYear||a.id-b.id),e=escape252;el.innerHTML='<p>球界全体の殿堂入り：'+rows.length+'人。球団殿堂とは別制度。引退翌年以降に通算基準で自動選出。</p><small>野手：2000安打・400本塁打。投手：200勝・2500奪三振・350セーブ・400ホールドのいずれか。</small>'+ (rows.length?'<div class="scroll"><table><tr><th>選手</th><th>最終所属</th><th>引退年</th><th>選出年</th><th>選出理由</th></tr>'+rows.map(p=>`<tr class="${p.team===s.club?'own':''}"><td><button onclick="recordDetail(${Number(p.id)})">${e(p.name)}</button></td><td>${e(s.teams[p.team]?.name||'—')}</td><td>${p.retiredYear}</td><td>${p.inductedYear}</td><td class="gold351">${e(p.reasons.join('／'))}</td></tr>`).join('')+'</table></div>':'<p>該当選手なし</p>');}
const next454=nextYear;nextYear=function(){const year=s.year;const result=next454();if(s.year!==year&&hallSync454())save();return result;};
const records454=renderRecords;renderRecords=function(){records454();if($('hallPanel454')?.open)hallView454();};
const detail454=recordDetail;recordDetail=function(id){detail454(id);const p=(s.hall454||[]).find(x=>x.id===id),el=$('recordDetail');if(p&&el){el.querySelector('.hallBadge454')?.remove();el.insertAdjacentHTML('afterbegin',`<p class="gold351 hallBadge454">球界殿堂入り ${p.inductedYear}年 ／ ${escape252(p.reasons.join('・'))}</p>`);}};

const detail455=recordDetail;recordDetail=function(id){detail455(id);const el=$('recordDetail');if(!el)return;el.querySelector('.numberBadge455')?.remove();const rows=(s.numbers373||[]).filter(p=>p.id===id);if(rows.length)el.insertAdjacentHTML('afterbegin',`<p class="gold351 numberBadge455">永久欠番 ${rows.map(p=>escape252(s.teams[p.club]?.name||'—')+' #'+p.number+'（'+p.year+'年）').join(' ／ ')}</p>`);};

// 4.5.6: compact farewell records and retired career review.
const lifeSteps456=gameSteps;gameSteps=function*(h,a){const plans=(h===s.club||a===s.club)?retirementOwn451().filter(x=>!farewellDone4131(x.id)&&x.farewell451?.day===s.day+1&&x.decision451!=='現役続行'):[];const r=yield* lifeSteps456(h,a);if(plans.length){const rows=r.box266?.[h===s.club?0:1]||[];for(const x of plans){const b=rows.find(p=>p.id===x.id);if(!b||!r.farewell452?.some(f=>f.id===x.id&&f.appeared))continue;const list=s.farewell456??=[];if(!list.some(z=>z.year===s.year&&z.day===s.day+1&&z.id===x.id))list.push({id:x.id,year:s.year,day:s.day+1,team:s.teams[s.club].name,opponent:s.teams[h===s.club?a:h].name,hr:r.hr,ar:r.ar,home:s.club===h,stat:{...b},usage:x.farewell451.usage452?.mode||null});}}return r;};
function lifePeak456(arrays,i){const v=arrays.map(a=>a?.[i]).filter(Number.isFinite);return v.length?Math.max(...v):null;}
function lifeHTML456(p){const e=escape252,c=s.career264?.[p.id]||{},entry=c.entryAbility2917,final=p.ability2917,history=(p.abilityHistory456||[]).map(x=>x.a),samples=[entry,...history,final].filter(Array.isArray),fmt=(i,v)=>Number.isFinite(v)?value221(p,i,v):'不明';const awards=awardList225().filter(x=>x.id===p.id),counts={};for(const a of awards)counts[a.n]=(counts[a.n]||0)+1;const games=(s.farewell456||[]).filter(x=>x.id===p.id),ex=(s.farewell371||[]).filter(x=>x.id===p.id);return `<details open class="life456"><summary>選手人生の振り返り</summary><h3>${e(p.name)} 選手、お疲れさまでした</h3><p>${p.year}年引退・${p.age}歳 ／ 入団 ${c.entry??'不明'}年 ／ ドラフト ${c.round?c.round+'位':'不明'}</p><h4>能力の変遷</h4><small>最高値は保存された能力記録内の最大値。未保存の能力は不明。</small><div class="scroll"><table><tr><th>能力</th><th>入団時</th><th>記録内最高</th><th>引退時</th></tr>${indices221(p).map(i=>`<tr><td>${e(abilityLabels(p)[i])}</td><td>${fmt(i,entry?.[i])}</td><td>${fmt(i,lifePeak456(samples,i))}</td><td>${fmt(i,final?.[i])}</td></tr>`).join('')}</table></div><h4>タイトル・受賞歴</h4><p>${Object.entries(counts).map(([k,v])=>e(k)+' '+v+'回').join(' ／ ')||'保存記録なし'}</p><h4>引退試合</h4>${games.map(x=>{const b=x.stat;return `<p>${x.year}年 第${x.day}試合日・公式戦<br>${e(x.team)} ${x.home?x.hr:x.ar} - ${x.home?x.ar:x.hr} ${e(x.opponent)}<br>${b.pos==='投'?`${Math.floor((b.outs||0)/3)}.${(b.outs||0)%3}回 ${b.pk||0}奪三振`:`${b.ab||0}打数 ${b.h||0}安打 ${b.hr||0}本塁打`}</p>`;}).join('')}${ex.map(x=>'<p>記念試合（非公式）<br>'+farewellText371(x)+'</p>').join('')}${!games.length&&!ex.length?'<p>保存記録なし</p>':''}<small>年度別・通算成績、球歴、殿堂・永久欠番は既存の選手記録を参照。</small></details>`;}
const lifeDetail456=recordDetail;recordDetail=function(id){lifeDetail456(id);const p=(s.retired||[]).find(x=>x.id===id),el=$('recordDetail');if(!p||!el)return;el.querySelector('.life456')?.remove();el.insertAdjacentHTML('afterbegin',lifeHTML456(p));};
function lifeView456(){const el=$('life456');if(!el||!s)return;const q=($('lifeQuery456')?.value||'').trim(),rows=(s.retired||[]).filter(p=>!q||p.name.includes(q)||String(p.year)===q).slice().sort((a,b)=>b.year-a.year||a.id-b.id);el.innerHTML='<p>該当 '+rows.length+'人（最新100人まで表示）</p>'+rows.slice(0,100).map(p=>`<p><button onclick="recordDetail(${p.id});$('recordDetail').scrollIntoView({block:'start'})">${escape252(p.name)}</button> ${p.year}年引退・${p.age}歳・${escape252(p.pos)}</p>`).join('');}


// Audio preferences are device-local, independent of franchise saves.
const audioKey460='pennant.audio.preferences.v1';
function audioNormalize460(v){const o={};for(const k of ['voice','effects','crowd']){o[k]=v?.[k]===true;const n=v?.[k+'Volume'];o[k+'Volume']=typeof n==='number'&&Number.isFinite(n)?Math.max(0,Math.min(100,n)):60;}return o;}
let audioPrefs460=audioNormalize460(null),audioContext460=null,audioNodes460=[],audioUtterance460=null;
try{audioPrefs460=audioNormalize460(JSON.parse(localStorage.getItem(audioKey460)||'null'));}catch(e){}
function audioSet460(k,v){if(!Object.prototype.hasOwnProperty.call(audioPrefs460,k))return;audioPrefs460=audioNormalize460({...audioPrefs460,[k]:v});let ok=true;try{localStorage.setItem(audioKey460,JSON.stringify(audioPrefs460));}catch(e){ok=false;}if(k==='voice'||k==='effects'||k==='crowd')audioStop460();const el=$('audioStatus460');if(el)el.textContent=ok?'設定を保存しました':'端末への保存に失敗しました（今回のみ有効）';const out=$('audioValue460'+k);if(out)out.textContent=audioPrefs460[k]+'%';}
function audioStop460(){if(audioUtterance460&&window.speechSynthesis)window.speechSynthesis.cancel();audioUtterance460=null;for(const n of audioNodes460){try{n.stop();}catch(e){}}audioNodes460=[];}
async function audioTest460(k){const el=$('audioStatus460');const msg=t=>{if(el)el.textContent=t;};audioStop460();if(!audioPrefs460[k]){msg('先に該当する音声をONにしてください');return;}if(!audioPrefs460[k+'Volume']){msg('音量が0%です');return;}try{if(k==='voice'){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw Error('読み上げ非対応');const u=new SpeechSynthesisUtterance('プレイボール。まもなく試合開始です。');u.lang='ja-JP';u.rate=audioRate465;u.volume=audioPrefs460.voiceVolume/100;audioUtterance460=u;u.onend=()=>{if(audioUtterance460===u)audioUtterance460=null;};u.onerror=()=>{if(audioUtterance460===u){audioUtterance460=null;msg('読み上げに失敗しました');}};window.speechSynthesis.speak(u);msg('実況テストを再生');return;}const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('音声非対応');audioContext460 ||= new C();const c=audioContext460;await c.resume();if(!audioPrefs460[k])return;const dur=k==='crowd'?1.2:.16,b=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++){const t=i/d.length;d[i]=(Math.random()*2-1)*(k==='crowd'?Math.sin(Math.PI*t):Math.exp(-t*12));}const src=c.createBufferSource(),g=c.createGain(),filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=k==='crowd'?650:2500;g.gain.value=audioPrefs460[k+'Volume']/100*.25;src.buffer=b;src.connect(filter);filter.connect(g);g.connect(c.destination);audioNodes460.push(src);src.onended=()=>{audioNodes460=audioNodes460.filter(n=>n!==src);src.disconnect();filter.disconnect();g.disconnect();};src.start();msg('サンプル音を再生');}catch(e){msg('再生できません：'+e.message);}}
function audioView460(){const el=$('audio460');if(!el)return;el.innerHTML='<p><small>端末ごとの設定。実況は観戦の手動・通常速度で再生。高速・一括進行では無音。効果音・歓声は試聴のみ。</small></p>'+[['voice','音声実況'],['effects','効果音'],['crowd','球場歓声']].map(([k,n])=>`<p><label><input type="checkbox" ${audioPrefs460[k]?'checked':''} onchange="audioSet460('${k}',this.checked)">${n}</label> <button type="button" onclick="audioTest460('${k}')">試聴</button><br><label>音量 <input type="range" min="0" max="100" step="5" value="${audioPrefs460[k+'Volume']}" oninput="audioSet460('${k}Volume',Number(this.value))"> <span id="audioValue460${k}Volume">${audioPrefs460[k+'Volume']}%</span></label></p>`).join('')+'<button type="button" onclick="audioStop460()">再生停止</button><p id="audioStatus460" role="status"></p>';}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audioStop460();});


// 4.6.1: commentary is driven only by visible watch actions, never simulation.
let voiceMode461='manual',voiceMute461=0;
function speak461(text){if(!text||voiceMute461||voiceMode461==='fast'||document.hidden||!audioPrefs460.voice||!audioPrefs460.voiceVolume||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;try{if(audioUtterance460)window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.volume=audioPrefs460.voiceVolume/100;u.rate=audioRate465;audioUtterance460=u;u.onend=u.onerror=()=>{if(audioUtterance460===u)audioUtterance460=null;};window.speechSynthesis.speak(u);}catch(e){audioUtterance460=null;}}
function watchLogs461(){return live?live.frame?.logs||[]:replay?replay.g.logs.slice(0,replay.i):[];}
function playText461(x){if(!x)return '';const ev=x.event==='本塁打'?'ホームラン':x.event;return (x.batOrder461?x.batOrder461+'番、':'')+(x.b||'')+'、'+ev+'。'+(x.sc?x.sc+'点入りました。':'')+(x.outs>=3?' スリーアウト。'+x.inn+'回'+(x.side?'裏':'表')+'終了。':'');}
function resultText461(g){return g?'試合終了。'+(g.postNames4216?.[g.a]??names[g.a])+'、'+g.ar+'対'+g.hr+'、'+(g.postNames4216?.[g.h]??names[g.h])+'。':'';}
const watchStart461=watchStart;watchStart=function(...a){const old=live;const r=watchStart461(...a);if(!old&&live){voiceMode461='manual';speak461('プレイボール。'+s.teams[live.pair[1]].name+'対'+s.teams[live.pair[0]].name+'。'+(live.frame?.batter?'先頭打者、'+live.frame.batter+'。':''));}return r;};
const replayStart461=replayStart;replayStart=function(...a){const r=replayStart461(...a);if(replay){voiceMode461='manual';speak461('再観戦を開始します。プレイボール。');}return r;};
const stepBase461=stepWatch;stepWatch=function(...a){const active=live||replay;if(!active)return stepBase461(...a);const before=watchLogs461().length,oldReplay=replay?.g,wasFast=voiceMode461==='fast';const r=stepBase461(...a);if(wasFast)return r;if(live||replay){const rows=watchLogs461().slice(before);if(rows.length)speak461([...rows.map(playText461),...(replay?.post4216&&replay.i===replay.g.logs.length?[resultText461(replay.g)]:[])].join(' '));}else{const g=oldReplay||s.last?.find(g=>g.h===s.club||g.a===s.club);const rows=g?.logs?.slice(before)||[];speak461([...rows.map(playText461),resultText461(g)].join(' '));}return r;};
const stopBase461=stopWatch;stopWatch=function(){stopBase461();audioStop460();voiceMode461='manual';};
const autoBase461=autoWatch;autoWatch=function(ms){autoBase461(ms);voiceMode461=ms<500?'fast':'normal';if(voiceMode461==='normal'&&audioPrefs460.voice&&audioPrefs460.voiceVolume){clearInterval(timer);timer=setInterval(()=>{if(!document.hidden&&!audioUtterance460)stepWatch();},900);}};
const skipBase461=skipWatch;skipWatch=function(...a){voiceMute461++;audioStop460();try{return skipBase461(...a);}finally{voiceMute461--;}};
const inningBase461=inningWatch;inningWatch=function(...a){voiceMute461++;audioStop460();try{return inningBase461(...a);}finally{voiceMute461--;}};
const tabBase461=tab;tab=function(i){if(i!==1&&replay)stopWatch();return tabBase461(i);};


// 4.6.2: short synthesized stadium sounds, only for visible watch actions.
let soundEpoch462=0;
const stopSoundBase462=audioStop460;audioStop460=function(){soundEpoch462++;return stopSoundBase462();};
function unlock462(){if(!audioPrefs460.effects&&!audioPrefs460.crowd)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;audioContext460 ||= new C();audioContext460.resume().catch(()=>{});}catch(e){}}
function sound462(kind,delay=0){const group=['cheer','big','ambience'].includes(kind)?'crowd':'effects';if(!audioPrefs460[group]||!audioPrefs460[group+'Volume']||document.hidden||voiceMute461||voiceMode461==='fast')return;const c=audioContext460;if(!c||c.state!=='running')return;try{const spec={bat:[.09,3500,.48],catch:[.13,900,.35],strike:[.12,1500,.27],cheer:[.75,1100,.24],big:[1.45,1500,.33],ambience:[.65,500,.09]}[kind];const [dur,hz,amp]=spec,b=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),d=b.getChannelData(0);let low=0;for(let i=0;i<d.length;i++){const t=i/d.length,n=Math.random()*2-1;low=.94*low+.06*n;d[i]=group==='crowd'?(n*.25+low*2)*Math.sin(Math.PI*t)*(.8+.2*Math.sin(t*37)):n*Math.exp(-t*9)+(kind==='bat'?.25*Math.sin(i/c.sampleRate*1250*2*Math.PI)*Math.exp(-t*20):0);}const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=b;f.type='lowpass';f.frequency.value=hz;g.gain.value=amp*audioPrefs460[group+'Volume']/100;src.connect(f);f.connect(g);g.connect(c.destination);audioNodes460.push(src);src.onended=()=>{audioNodes460=audioNodes460.filter(n=>n!==src);src.disconnect();f.disconnect();g.disconnect();};src.start(c.currentTime+delay);}catch(e){}}
function playSounds462(rows){for(const x of rows.slice(-3)){const ev=String(x.event||'');if(/三振/.test(ev)){sound462('catch');sound462('strike',.12);}else if(/四球|死球|盗塁/.test(ev)){sound462('catch');}else if(ev){sound462('bat');if(!/本塁打/.test(ev))sound462('catch',.19);}if(/本塁打/.test(ev))sound462('big',.12);else if(x.sc||/安打|二塁打|三塁打|盗塁成功/.test(ev))sound462('cheer',.15);}}
const startSound462=watchStart;watchStart=function(...a){unlock462();const old=live,r=startSound462(...a);if(!old&&live)sound462('ambience');return r;};
const replaySound462=replayStart;replayStart=function(...a){unlock462();const r=replaySound462(...a);if(replay)sound462('ambience');return r;};
const stepSound462=stepWatch;stepWatch=function(...a){if(!live&&!replay)return stepSound462(...a);const before=watchLogs461().length,oldReplay=replay?.g,fast=voiceMode461==='fast'||voiceMute461; if(!fast)unlock462();const r=stepSound462(...a);if(!fast){const g=oldReplay||s.last?.find(g=>g.h===s.club||g.a===s.club);const rows=(live||replay)?watchLogs461().slice(before):g?.logs?.slice(before)||[];playSounds462(rows);}return r;};
const autoSound462=autoWatch;autoWatch=function(ms){if(ms>=500)unlock462();return autoSound462(ms);};
const viewSound462=audioView460;audioView460=function(){viewSound462();const el=$('audio460');if(el)el.innerHTML=el.innerHTML.replace('効果音・歓声は試聴のみ。','効果音・歓声も手動・通常観戦に連動します。簡易合成音を使用。');};

// 4.6.3: context-aware commentary, derived from existing chronological logs.
function contextText463(x,prev){
 if(!x)return '';const ev=String(x.event||''),name=x.b||'',same=prev&&prev.inn===x.inn&&prev.side===x.side;
 if(ev==='投手交代')return '投手交代。'+name+'に代わり、'+x.p+'がマウンドに上がります。';
 if(ev.includes('代打'))return '代打、'+name+'。';
 if(ev.includes('交代'))return '選手交代、'+name+'。';
 const bases=same?(prev.bases||[]):[],outs=same?(prev.outs||0):0,side=x.side?1:0;
 const score=Array.isArray(x.runs)?x.runs:null,after=score?score[side]-score[1-side]:null,before=after===null?null:after-(x.sc||0);
 const hit=/安打|二塁打|三塁打|本塁打/.test(ev),pick=a=>a[Math.floor(Math.random()*a.length)];
 let text=(x.batOrder461?x.batOrder461+'番、':'')+name+'、'+(ev==='本塁打'?'ホームラン':ev)+'。';
 if(bases.filter(Boolean).length===3)text='満塁、'+outs+'アウト。'+text;
 else if(bases[1]||bases[2])text=outs+'アウト、得点圏にランナー。'+text;
 else if(!same&&hit&&ev!=='本塁打')text+=pick(['先頭打者が出塁しました。','イニングの先頭からヒットです。']);
 else if(x.inn>=7&&before!==null&&Math.abs(before)<=1&&(!same||!Array.isArray(prev.runs)||Math.abs(prev.runs[side]-prev.runs[1-side])>1))text='終盤の接戦です。'+text;
 if(x.sc){text+=x.sc+'点入りました。';if(before!==null&&before<0&&after>0)text+='逆転です！';else if(before===0&&after>0)text+='勝ち越しました！';else if(before!==null&&before<0&&after===0)text+='同点に追いつきました！';else if(hit&&ev!=='本塁打')text+=pick(['貴重なタイムリーです。','ランナーがホームに帰りました。']);}
 if(x.outs>=3)text+='スリーアウト。'+x.inn+'回'+(x.side?'裏':'表')+'終了。';
 return text;
}
// Resolve preceding play by object identity; final-step logs are available in last/replay.
let previousLogs463=[];const stepContext463=stepWatch;stepWatch=function(...a){previousLogs463=watchLogs461().slice();try{return stepContext463(...a);}finally{previousLogs463=[];}};
playText461=function(x,index,rows){const all=watchLogs461();let i=all.indexOf(x),prev=i>0?all[i-1]:null;if(i<0){const g=s.last?.find(g=>g.h===s.club||g.a===s.club);const logs=g?.logs||[];i=logs.indexOf(x);if(i>0)prev=logs[i-1];}if(!prev&&index>0)prev=rows[index-1];if(!prev&&index===0&&previousLogs463.length)prev=previousLogs463[previousLogs463.length-1];return contextText463(x,prev);};

// 4.6.5: special calls from recorded plays and complete box scores.
const playSpecialBase464=playText461;
playText461=function(x,index,rows){let text=playSpecialBase464(x,index,rows);if(!x)return text;const ev=x.event||'',score=x.runs,side=x.side?1:0;
 if(ev==='本塁打'){const label=x.sc===4?'満塁ホームラン':'ホームラン';text=text.replace('ホームラン。',(x.hrNo>0?'第'+x.hrNo+'号、':'')+label+'！');}
 if(side===1&&x.inn>=9&&x.sc>0&&Array.isArray(score)&&score[1]>score[0]&&score[1]-x.sc<=score[0])text+='サヨナラ！ 試合を決めました！';
 return text;
};
const resultSpecialBase464=resultText461;
resultText461=function(g){let text=resultSpecialBase464(g);if(!g||!Array.isArray(g.box266)||g.box266.length!==2)return text;const boxes=g.box266;
 for(let i=0;i<2;i++){const own=i?g.ar:g.hr,opp=i?g.hr:g.ar,team=names[i?g.a:g.h],bat=boxes[i].filter(p=>p.pos!=='投'),other=boxes[1-i].filter(p=>p.pos!=='投'),pitch=boxes[i].filter(p=>p.pos==='投'&&p.outs>0);for(const p of bat)if(p.h>=3)text+=p.name+'、'+p.h+'安打、猛打賞です。';
 if(own>opp&&opp===0){const hits=other.reduce((n,p)=>n+(p.h||0),0),outs=pitch.reduce((n,p)=>n+p.outs,0);text+=team+'、完封勝利！';if(hits===0&&outs>=27&&pitch.length===1){const p=pitch[0],logs=g.logs||[],op=logs.filter(x=>x.side===(i?1:0));const reached=op.some(x=>x.bases?.some(Boolean)||/四球|死球|失策|振り逃げ/.test(x.event||''));const pa=other.reduce((n,p)=>n+(p.pa||0),0);text+=p.name+'、'+(!reached&&pa===outs?'完全試合':'ノーヒットノーラン')+'達成！';}}
 }
 for(const p of g.farewell452||[])if(p.appeared)text+=p.name+'選手、引退試合。長年のご活躍、お疲れさまでした。';return text;
};

// 4.6.5: playback lifecycle, watchdog and configurable speech rate.
let audioRate465=1.05, voiceWatchdog465=null;
try{const r=Number(localStorage.getItem('pennant.audio.rate'));if(r>=.75&&r<=1.5)audioRate465=r;}catch(e){}
function rateSet465(v){audioRate465=Math.max(.75,Math.min(1.5,Number(v)||1.05));try{localStorage.setItem('pennant.audio.rate',String(audioRate465));}catch(e){}audioStop460();const el=$('rateValue465');if(el)el.textContent=audioRate465.toFixed(2)+'倍';}
const stop465=audioStop460;audioStop460=function(){clearTimeout(voiceWatchdog465);voiceWatchdog465=null;return stop465();};
const speak465=speak461;speak461=function(text){clearTimeout(voiceWatchdog465);speak465(text);const u=audioUtterance460;if(u)voiceWatchdog465=setTimeout(()=>{if(audioUtterance460===u)audioStop460();},Math.max(12000,Math.min(45000,text.length*350/audioRate465+4000)));};
const auto465=autoWatch;autoWatch=function(ms){audioStop460();return auto465(ms);};
const tab465=tab;tab=function(i){if(i!==1){stopWatch();audioStop460();}return tab465(i);};
const advance465=advance;advance=function(...a){audioStop460();return advance465(...a);};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopWatch();});
window.addEventListener('pagehide',()=>{stopWatch();audioStop460();});
const set465=audioSet460;audioSet460=function(k,v){set465(k,v);if(k.endsWith('Volume')&&Number(v)===0)audioStop460();};
const view465=audioView460;audioView460=function(){view465();const el=$('audio460');if(el)el.insertAdjacentHTML('beforeend',`<p><label>実況速度 <input type="range" min="0.75" max="1.5" step="0.05" value="${audioRate465}" oninput="rateSet465(this.value)"> <span id="rateValue465">${audioRate465.toFixed(2)}倍</span></label></p><small>画面移動・バックグラウンド移行で観戦自動再生を停止します。</small>`);};
// 4.7.0: read-only regular season balance diagnostics, calculated on demand.
function balanceAggregate470(teams){
 const b={},p={};let games=0,runs=0;const bat=[],pit=[];
 for(const t of teams){games+=(+t.w||0)+(+t.l||0)+(+t.d||0);runs+=+t.rf||0;for(const q of t.players||[]){const a=q.pos==='投'?p:b;(q.pos==='投'?pit:bat).push(q);for(const k of statKeys)a[k]=(a[k]||0)+(+q[k]||0);}}
 return {b,p,games,runs,bat,pit};
}
function balanceView470(){const el=$('balance470');if(!el||!s)return;
 const years=[...s.history.filter(y=>y.year!==s.year),{year:s.year,teams:s.marketSnapshot||s.teams,days:s.day}].sort((a,b)=>b.year-a.year);
 const yr=+$('balanceYear470')?.value||s.year,y=years.find(q=>q.year===yr)||years[0],choices=leagueChoices4219([y]),selected=$('balanceLeague470')?.value||'all',lg=choices.some(([k])=>k===selected)?selected:'all';
 const teams=lg==='all'?y.teams:y.teams.filter((t,i)=>teamLeague493(t,i)===+lg),a=balanceAggregate470(teams),{b,p,games}=a;
 const f=(n,d,k=2)=>d?(n/d).toFixed(k):'—',n=v=>Number(v)||0;
 const row=(name,val)=>`<tr><td>${name}</td><td>${val}</td></tr>`,table=rows=>'<div class="scroll"><table><tr><th>項目</th><th>実測値</th></tr>'+rows.map(r=>row(...r)).join('')+'</table></div>';
 const stats=[['球団試合数（両球団を別計上）',games],['平均打率',f(n(b.h),n(b.ab),3)],['出塁率',f(n(b.h)+n(b.bb)+n(b.hbp),n(b.ab)+n(b.bb)+n(b.hbp)+n(b.sf),3)],['長打率',f(n(b.tb),n(b.ab),3)],['防御率',f(n(p.er)*27,n(p.outs))],['1球団1試合平均得点',f(a.runs,games)],['平均安打',f(n(b.h),games)],['平均本塁打',f(n(b.hr),games)],['平均四死球',f(n(b.bb)+n(b.hbp),games)],['平均三振',f(n(b.k),games)],['平均盗塁',f(n(b.sb),games)],['盗塁成功率',f(n(b.sb)*100,n(b.sb)+n(b.cs),1)+'%'],['平均失策',f(n(b.e)+n(p.e),games)],['完投数',n(p.cg275)],['完封数',n(p.sho275)],['1球団1試合平均登板人数',f(n(p.g),games)]];
 const days=y.days??seasonLength493(y.teams),qualifiedBat=a.bat.filter(q=>q.pa>=Math.ceil(days*3.1)&&q.pa>0),qualifiedPit=a.pit.filter(q=>q.outs>=days*3&&q.outs>0);
 const dist=(arr,key,bounds)=>bounds.map(([label,lo,hi])=>[label,arr.filter(q=>{const v=metricValue(q,key);return v!==null&&v>=lo&&v<hi;}).length]);
 const hist=years.map(z=>{const t=lg==='all'?z.teams:z.teams.filter((t,i)=>teamLeague493(t,i)===+lg),x=balanceAggregate470(t);return `<tr><td>${z.year}${(z.days??seasonLength493(z.teams))<seasonLength493(z.teams)?'途中':''}</td><td>${f(n(x.b.h),n(x.b.ab),3)}</td><td>${f(n(x.p.er)*27,n(x.p.outs))}</td><td>${f(x.runs,x.games)}</td><td>${f(n(x.b.hr),x.games)}</td></tr>`;}).join('');
 el.innerHTML=`<p>一軍レギュラーシーズンの保存成績を集計。試合計算・セーブは変更しません。</p><select id="balanceYear470" onchange="balanceView470()">${years.map(z=>`<option value="${z.year}" ${z===y?'selected':''}>${z.year}年</option>`).join('')}</select> <select id="balanceLeague470" onchange="balanceView470()">${choices.map(([k,n])=>`<option value="${k}" ${lg===k?'selected':''}>${n}</option>`).join('')}</select><button onclick="balanceView470()">再集計</button><p>${days}/${seasonLength493(y.teams)}日・${teams.length}球団</p>${table(stats)}<h3>規定打席到達者の打率分布（${qualifiedBat.length}人・所属別）</h3>${table(dist(qualifiedBat,'avg',[['.250未満',0,.25],['.250〜.299',.25,.3],['.300〜.349',.3,.35],['.350以上',.35,Infinity]]))}<h3>規定投球回到達者の防御率分布（${qualifiedPit.length}人・所属別）</h3>${table(dist(qualifiedPit,'era',[['2.00未満',0,2],['2点台',2,3],['3点台',3,4],['4.00以上',4,Infinity]]))}<h3>年度別推移</h3><div class="scroll"><table><tr><th>年度</th><th>打率</th><th>防御率</th><th>平均得点</th><th>平均HR</th></tr>${hist}</table></div><small>移籍選手の分布は所属別記録。古い保存データにない項目は0として集計される場合があります。</small>`;
}

// 4.7.5: CPU recruitment prioritizes roster depth and age without artificial standings bonuses.
function rebuild475(t){return t.w+t.l>=45&&pct(t)<.46;}
function depth475(t,p){const peers=t.players.filter(q=>q!==p&&cpuGroup385(q)===cpuGroup385(p));const target=p.pos==='投'?28:cpuGroup385(p)==='外'?9:5;const ready=peers.filter(q=>!q.farm&&!q.injury).length;const first=p.pos==='投'?12:cpuGroup385(p)==='外'?4:2;return Math.min(12,Math.max(0,target-peers.length)*2)+Math.min(8,Math.max(0,first-ready)*2);}
const ageBase475=cpuAge385;cpuAge385=function(t,p){return ageBase475(t,p)+(rebuild475(t)?Math.max(0,25-p.age)*.65-Math.max(0,p.age-32)*.5:0);};
const draftBase475=draftScore;draftScore=function(t,p){if(!s||t===s.teams[s.club]||s.offStage!==3||!s.draft?.pool.includes(p))return draftBase475(t,p);const vals=indices221(p).filter(i=>Number.isFinite(p.est?.[i])&&(!p.mark||p.reveal?.includes(i))).map(i=>p.est[i]);const estimate=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:50;const youth=rebuild475(t)?Math.max(0,24-p.age)*.8:0;return estimate+cpuNeed385(t,p)*.65+depth475(t,p)+cpuAge385(t,p)+youth;};
const needBase475=need2953;need2953=function(t,p,estimated=false){const v=needBase475(t,p,estimated);if(t===s.teams[s.club])return v;return v+depth475(t,p)*.45-(p.injury?8:0);};

// 4.7.6: show forecast, not a hard cap for manual management.
const financeBase476=annualFinance405;annualFinance405=function(){financeBase476();const el=$('annual405');if(!el||!s)return;const t=s.teams[s.club],f=forecast476(t),fmt=n=>Math.round(n).toLocaleString('ja-JP')+'万円';el.insertAdjacentHTML('afterbegin',`<p><b>年間収支見込み（現在の戦力・人気）</b><br>収入 ${fmt(f.revenue)} ／ 支出 ${fmt(f.costs)} ／ 収支 ${fmt(f.net)}<br>選手年俸 ${fmt(f.payroll)} ／ 大規模資金管理費（年換算） ${fmt(Math.max(0,t.econ.cash-600000)*.04)}</p><small>概算。移籍・施設投資・観客変動等は未反映。自動補強は5億円の予備資金を目安とします。</small>`);};
// 4.7.7: compact annual diagnostics; no per-game history added.
function sample477(){const teams=s.teams,ps=teams.flatMap(t=>t.players),mean=(a)=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;const ability=p=>mean(indices221(p).map(i=>p.a[i]).filter(Number.isFinite));const rates=teams.map(t=>pct(t));return {year:s.year,day:s.day,age:mean(ps.map(p=>p.age)),bat:mean(ps.filter(p=>p.pos!=='投').map(ability).filter(Number.isFinite)),pit:mean(ps.filter(p=>p.pos==='投').map(ability).filter(Number.isFinite)),young:ps.filter(p=>p.age<=23).length,old:ps.filter(p=>p.age>=35).length,high:ps.filter(p=>ability(p)>=80).length,spread:Math.max(...rates)-Math.min(...rates),cash:mean(teams.map(t=>t.econ?.cash).filter(Number.isFinite)),pay:mean(teams.map(t=>t.players.reduce((n,p)=>n+(+p.salary||0),0))),injured:ps.filter(p=>p.injury).length};}
const snap477=snapshotMarket;snapshotMarket=function(){if(s.day===seasonLength493(s.teams)&&!s.marketSnapshot){s.balanceAnnual477??={};s.balanceAnnual477[s.year]??=sample477();}return snap477();};
function longView477(){const el=$('long477');if(!el||!s)return;const rows={...(s.balanceAnnual477||{})};if(!rows[s.year]&&!s.marketSnapshot)rows[s.year]=sample477();const fmt=(v,d=1)=>Number.isFinite(v)?v.toFixed(d):'—';const money=v=>Number.isFinite(v)?(v/10000).toFixed(2):'—';el.innerHTML='<p>年度末・補強前の全保有選手と球団資金を集計。導入以前の能力・資金は復元しません。途中年度は参考値です。</p><div class="scroll"><table><tr><th>年度</th><th>平均年齢</th><th>野手能力</th><th>投手能力</th><th>23歳以下</th><th>35歳以上</th><th>平均能力80以上</th><th>勝率差</th><th>平均資金(億円)</th><th>平均総年俸(億円)</th><th>故障中</th></tr>'+Object.values(rows).sort((a,b)=>b.year-a.year).map(r=>`<tr><td>${r.year}${r.day<143?'途中':''}</td><td>${fmt(r.age)}</td><td>${fmt(r.bat)}</td><td>${fmt(r.pit)}</td><td>${r.young}</td><td>${r.old}</td><td>${r.high}</td><td>${fmt(r.spread,3)}</td><td>${money(r.cash)}</td><td>${money(r.pay)}</td><td>${r.injured}</td></tr>`).join('')+'</table></div><small>能力は表示対象能力の選手別平均。故障中は集計時点の人数で年間発生数ではありません。</small>';}
// 4.8.0: reuse identical magic calculations and measure actual asynchronous save latency.
let magicCache480=null;
const magicBase480=magic320;
magic320=function(world){
 const key=JSON.stringify([world.year,world.day,world.teams.map((t,i)=>[t.w,t.l,teamLeague493(t,i),t.district4235?.district])]);
 const c=magicCache480;
 if(c&&c.world===world&&c.schedule===world.schedule&&c.key===key){perf480.magicHits++;return c.result;}
 const result=districtTrialWorld4236(world)?districtMagic4233(world,districtRecordLayout4235(world.teams)):magicBase480(world);perf480.magicMisses++;magicCache480={world,schedule:world.schedule,key,result};return result;
};
const perf480={magicHits:0,magicMisses:0,writes:0,failed:0,total:0,max:0,bytes:0};
const writeBase480=write271;
write271=async function(raw){const start=performance.now();try{return await writeBase480(raw);}catch(e){perf480.failed++;throw e;}finally{const ms=performance.now()-start;perf480.writes++;perf480.total+=ms;perf480.max=Math.max(perf480.max,ms);perf480.bytes=raw.length;}};
const init480=init;
init=function(){init480();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='保存実時間・重複計算診断';out.style.whiteSpace='pre-wrap';
 b.onclick=()=>{const p=perf480;out.textContent=[`${s.year}年 / ${s.day}試合日`,`保存実時間：${p.writes}回 / 平均 ${p.writes?(p.total/p.writes).toFixed(1):'—'}ms / 最大 ${p.max.toFixed(1)}ms`,`保存失敗：${p.failed}回（退避成功は含まない）`,`直近JSON文字数：${p.bytes.toLocaleString()}`,`マジック計算：実行 ${p.magicMisses}回 / 再利用 ${p.magicHits}回`,`年度データハッシュ：計算 ${annualPerf481.misses}回 / 再利用 ${annualPerf481.hits}回`,`年度読込：${annualIO482.reads}件 / ${annualIO482.batches}取引 / 再利用 ${annualIO482.reused}件`,`保存待ち：${saveBusy291||saveJob291?'あり':'なし'}`].join('\n');};d.append(b,out);
 const reset=[...d.querySelectorAll('button')].find(x=>x.textContent==='計測をリセット');reset?.addEventListener('click',()=>{for(const k of Object.keys(perf480))perf480[k]=0;magicCache480=null;for(const k of Object.keys(annualIO482))annualIO482[k]=0;annualHash481.clear();annualPerf481.hits=annualPerf481.misses=annualPerf481.chars=0;out.textContent='';});
};
// 4.8.3: cache completed-season aggregates; live statistics are always rebuilt.
let recordsCache483=null;
const recordPerf483={hits:0,misses:0};
const recordBase483=recordData350,clubBase483=clubData354;
function cachedRecords483(w,club,kind,period){
 const h=w.history||[],base=club===null?recordBase483:clubBase483;
 const run=x=>club===null?base(x,kind,period):base(x,club,kind,period);
 // An archived current season takes precedence in the original implementation.
 if(h.some(y=>y.year===w.year))return run(w);
 let c=recordsCache483;
 if(!c||c.world!==w||c.history!==h||c.length!==h.length||c.last!==h.at(-1)||c.year!==w.year){c=recordsCache483={world:w,history:h,length:h.length,last:h.at(-1),year:w.year,entries:new Map()};}
 const key=JSON.stringify([club,kind,period]);let past=c.entries.get(key);
 if(past){recordPerf483.hits++;}else{
  recordPerf483.misses++;past=run({...w,history:h,teams:[],marketSnapshot:null});
  // Bound the number of retained aggregate sets, not the saved history.
  if(c.entries.size>=8)c.entries.delete(c.entries.keys().next().value);
  c.entries.set(key,past);
 }
 const now=run({...w,history:[]});
 if(period==='year')return [...past.map(r=>({...r})),...now];
 const map=new Map(past.map(r=>[r.id,{...r}]));
 for(const r of now){const a=map.get(r.id);if(!a){map.set(r.id,r);continue;}
  for(const k of statKeys)a[k]+=r[k];a.days+=r.days;
  if(club===null){a.team=r.team;a.teamId=r.teamId;a.year=r.year;}
  else{a.year=Math.max(a.year,r.year);a.first=Math.min(a.first,r.first);}
 }
 return [...map.values()];
}
recordData350=function(w,kind,period){return cachedRecords483(w,null,kind,period);};
clubData354=function(w,club,kind,period){return cachedRecords483(w,club,kind,period);};
const init483=init;
init=function(){init483();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='歴代記録集計診断';b.onclick=()=>{out.textContent=`過去集計：計算 ${recordPerf483.misses}回 / 再利用 ${recordPerf483.hits}回 / 保持 ${recordsCache483?.entries.size||0}件`;};d.append(b,out);};
// 4.8.4: defer view-only rendering until its section is visible.
const drawPerf484={skipped:0,drawn:0,opened:0};
let drawing484=0;
const pendingViews484=new Set();
function hiddenView484(id){const el=$(id),section=el?.closest('main>section');return !!section?.hidden;}
function deferView484(id,base){return function(...args){
 if(drawing484&&hiddenView484(id)){pendingViews484.add(id);drawPerf484.skipped++;return;}
 const result=base.apply(this,args);pendingViews484.delete(id);drawPerf484.drawn++;return result;
};}
renderPlayers=deferView484('players',renderPlayers);
csView330=deferView484('cs330',csView330);
const renderBase484=render;
render=function(){drawing484++;try{return renderBase484();}finally{drawing484--;}};
const tabBase484=tab;
tab=function(i){const result=tabBase484(i);if(!s)return result;
 for(const [id,draw] of [['players',renderPlayers],['cs330',csView330]]){
  if(!pendingViews484.has(id)||hiddenView484(id))continue;
  draw();const root=$(id);if(root){paintAll2931(root);colors2932(root);paintNames2934(root);}drawPerf484.opened++;
 }return result;
};
const init484=init;
init=function(){init484();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='画面描画診断';b.onclick=()=>{out.textContent=`非表示描画省略：${drawPerf484.skipped}回\n描画実行：${drawPerf484.drawn}回\n画面切替時の更新：${drawPerf484.opened}回`;};d.append(b,out);
 const reset=[...d.querySelectorAll('button')].find(x=>x.textContent==='計測をリセット');reset?.addEventListener('click',()=>{for(const k of Object.keys(drawPerf484))drawPerf484[k]=0;out.textContent='';});
};
// 4.8.5: skip the entire render wrapper chain during throttled auto days.
const autoDraw485={skipped:0,full:0};
const renderBase485=render;
render=function(){
 if(s&&auto156!==null&&!live&&!saveFailed291&&!blocked271&&s.day>0&&s.day<seasonLength493(s.teams)&&Date.now()-lastRender2920<650){
  deferredRender2920=true;autoDraw485.skipped++;
  const el=$('status');if(el)el.textContent=`${s.year}年 / ${s.day} / ${seasonLength493(s.teams)} 試合日 · ${s.teams[s.club].name}`;
  syncStop351();return;
 }
 autoDraw485.full++;return renderBase485();
};
const init485=init;
init=function(){init485();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='オート描画診断';b.onclick=()=>{out.textContent=`全描画省略：${autoDraw485.skipped}回\n全描画要求：${autoDraw485.full}回`;};d.append(b,out);
 const reset=[...d.querySelectorAll('button')].find(x=>x.textContent==='計測をリセット');reset?.addEventListener('click',()=>{autoDraw485.skipped=autoDraw485.full=0;out.textContent='';});
};
// 4.8.6: release obsolete derived caches after a successful year transition.
const memory486={transitions:0,released:0,total:0,max:0};
function release486(){
 let n=0;
 if(magicCache480&&(magicCache480.world!==s||magicCache480.schedule!==s.schedule)){magicCache480=null;n++;}
 if(recordsCache483&&(recordsCache483.world!==s||recordsCache483.year!==s.year)){recordsCache483=null;n++;}
 if(careerCache3027&&(careerCache3027.world!==s||careerCache3027.year!==s.year)){careerCache3027=null;n++;}
 if(pastCache352&&(pastCache352.w!==s||pastCache352.year!==s.year)){pastCache352=null;n++;}
 if(awardCache2956&&(awardCache2956.world!==s||awardCache2956.year!==s.year)){awardCache2956=null;n++;}
 n+=textMatch2961.cache.size; textMatch2961={re:null,cache:new Map()};nameRegex2960=null;
 return n;
}
const nextBase486=nextYear;
nextYear=function(){const year=s?.year,start=performance.now();try{return nextBase486();}finally{if(s&&s.year!==year){memory486.transitions++;memory486.released+=release486();const ms=performance.now()-start;memory486.total+=ms;memory486.max=Math.max(memory486.max,ms);}}};
const init486=init;
init=function(){init486();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='年度更新・一時データ診断';b.onclick=()=>{out.textContent=`年度更新：${memory486.transitions}回 / 平均 ${memory486.transitions?(memory486.total/memory486.transitions).toFixed(1):'—'}ms / 最大 ${memory486.max.toFixed(1)}ms\n解放した一時キャッシュ項目：${memory486.released}件\n通算集計保持：${careerCache3027?.groups.size||0} / 4種類\n実メモリ使用量ではありません。`;};d.append(b,out);const reset=[...d.querySelectorAll('button')].find(x=>x.textContent==='計測をリセット');reset?.addEventListener('click',()=>{for(const k of Object.keys(memory486))memory486[k]=0;out.textContent='';});};
// 4.8.7: read-only long-run report and backup round-trip check.
function report487(w){
 const r=archiveReport308(w), rows=[`${w.year}年 / ${w.day}試合日`, `球団 ${w.teams.length} / 現役選手 ${w.teams.reduce((n,t)=>n+t.players.length,0)}人`, `保存済み年度 ${(w.history||[]).length}件`, `現役等 ${(r.currentBytes/1024).toFixed(1)} KB / 過去年度 ${(r.archiveBytes/1024).toFixed(1)} KB`, `保存失敗 ${perf480.failed}回 / 保存待ち ${saveBusy291||saveJob291?'あり':'なし'}`, '年度別進行時間（1回の進行呼出し単位）'];
 for(const [y,v] of annualPerf2963)if(v.n)rows.push(`${y}年：${v.n}回 / 平均 ${(v.total/v.n).toFixed(1)}ms / 最大 ${v.max.toFixed(1)}ms`);
 return rows.join('\n');
}
async function roundTrip487(w){
 const raw=JSON.stringify(w), encoded=await encode298(raw), decoded=await decode298(encoded);
 if(decoded!==raw)throw Error('圧縮復元内容が不一致');
 const copy=JSON.parse(decoded);if(!valid(copy))throw Error('復元形式が不正');
 const joined=joinArchive308(splitArchive308(copy));
 if(Object.keys(copy).length!==Object.keys(joined).length||Object.keys(copy).some(k=>JSON.stringify(copy[k])!==JSON.stringify(joined[k])))throw Error('年度分離復元内容が不一致');
 return `JSON・圧縮・年度分離復元：一致 / ${(new Blob([raw]).size/1024).toFixed(1)} KB\n端末保存からの再起動復元は別途確認してください。`;
}
const init487=init;
init=function(){init487();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;
 const b=document.createElement('button'),test=document.createElement('button'),out=document.createElement('pre');b.type=test.type='button';b.textContent='長期進行総合診断';test.textContent='バックアップ形式の復元検証';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';
 b.onclick=()=>{if(live||auto156!==null){out.textContent='進行を停止してから計測してください。';return;}try{out.textContent=report487(s);}catch(e){out.textContent='診断失敗：'+e.message;}};
 test.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存完了後に実行してください。';return;}test.disabled=true;out.textContent='検証中…';try{out.textContent=await roundTrip487(s);}catch(e){out.textContent='検証失敗：'+e.message;}finally{test.disabled=false;}};d.append(b,test,out);
};
// 4.9.0: non-mutating expansion schedule audit.
const init490=init;
init=function(){init490();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='球団拡張基盤診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[6,8,10,12].map(n=>{const a=auditSchedule490(expansionConfig490(n));return `${a.clubs}球団：${a.days}試合日 / 全${a.games}試合 / 日程正常`;}).join('\n')+'\n現在の球団・セーブは変更しません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
const init491=init;
init=function(){init491();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='可変日程・交流戦診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[6,8,10,12].map(n=>{const c=expansionConfig490(n),r=schedule491(c),a=auditSchedule490(c,r),v=interSchedule491(r,c),h=homeAudit491(r,a.clubs);return `${a.clubs}球団：年間${a.days} / リーグ内${a.days-v.days} / 交流戦${v.days}試合日（全${v.games}試合）\nホーム${h.min}～${h.max}試合 / 最大ホーム・ビジター差${h.gap}`;}).join('\n')+'\n拡張用の暫定日程。現在のセーブは変更しません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.2: isolated expansion roster planning; never modifies the active world.
const expansionCandidates492=[['北雪ブレイズ','旭川',0],['仙央イーグルス','仙台',0],['瀬戸内マリナーズ','高松',1],['南島サンズ','那覇',1],['越後スノーズ','新潟',0],['信州アルプス','長野',0],['肥後バイソンズ','熊本',1],['長崎ウェーブス','長崎',1],['常陸スパークス','水戸',0],['上州サンダーズ','前橋',0],['紀州パイレーツ','和歌山',1],['薩摩ボルツ','鹿児島',1]];
// Shared initial club template. Existing expansion modes retain the same random draws.
function expansionClub4238(name,city,league,year,allocate){
 const positions=['捕','一','二','三','遊','左','中','右','外'];
  const players=Array.from({length:60},(_,i)=>{const pos=i<36?positions[i%9]:'投',a=Array.from({length:pos==='投'?7:8},()=>ability(-5));return {id:allocate(),name:surn[rand(surn.length)]+' '+given[rand(given.length)],age:18+rand(17),pos,a,est:a.slice(),farm:i<36?i>=18:i>=49,salary:Math.max(500,Math.round((500+rand(1200))/50)*50),contract:1,service:0,...Object.fromEntries(statKeys.map(k=>[k,0]))};});
  const t={name,city,league,players,w:0,l:0,d:0,rf:0,ra:0,farmReady:true,econ:{cash:250000,pop:40,coach:50,scout:50,facility:1,auto:true,year,income:0,cost:0,attendance:0,home:0,history:[],startDay:0},stadium440:{name:(city||name)+'球場',wing:98,center:122,fence:4,capacity:30000}};
  t.staff16={auto:true,history:[],manager:staff16(t,'監督',50),coach:staff16(t,'コーチ',50),scout:staff16(t,'スカウト',50)};return t;
}
function expansionPlan492(w,target){
 if(![16,20,24].includes(target)||w.teams.length!==12)throw Error('12球団からの拡張診断専用');
 const used=new Set(w.teams.flatMap(t=>t.players.map(p=>p.id)));let next=Math.max(w.nextId||0,...used)+1;
 const positions=['捕','一','二','三','遊','左','中','右','外'];
 const teams=expansionCandidates492.slice(0,target-12).map(([name,city,league])=>expansionClub4238(name,city,league,w.year+1,()=>next++));
 for(const t of teams){if(t.players.length!==60||t.players.filter(p=>!p.farm).length!==31||positions.some(pos=>!t.players.some(p=>p.pos===pos&&!p.farm))||t.players.filter(p=>p.pos==='投'&&!p.farm).length!==13)throw Error('編成不一致');for(const p of t.players){if(used.has(p.id))throw Error('選手ID重複');used.add(p.id);}}
 if(teams.filter(t=>t.league===0).length!==teams.filter(t=>t.league===1).length)throw Error('リーグ球団数不一致');return teams;
}
const init492=init;
init=function(){init492();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='新規球団・選手編成診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[16,20,24].map(n=>{const ts=expansionPlan492(s,n);return `${n}球団案：新規${ts.length}球団 / 選手${ts.length*60}人 / ID・編成正常\n`+ts.map(t=>`${t.league===0?'東':'西'} ${t.name}（${t.city}） 一軍31 / 二軍29`).join('\n');}).join('\n\n')+'\n仮編成のみ。現在のセーブは変更しません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.3: season-specific league membership and read-only record audit.
function teamLeague493(t,i){return Number.isInteger(t?.league)?t.league:(i>=12&&i<24?expansionCandidates492[i-12][2]:leagueOf(i));}
function seasonLength493(teams){
 // Historical arrays retain their own membership. Existing 2-league lengths stay unchanged.
 if(teams?.length===24&&teams.some(t=>t?.league===2))return leagueLayout4218(teams).cfg.seasonGames;
 return [12,16,20,24].includes(teams?.length)?expansionConfig490(teams.length/2).seasonGames:143;
}
function recordAudit493(w,target){
 const added=expansionPlan492(w,target),teams=[...w.teams,...added];
 const groups=leagueIndices().map(l=>teams.map((t,id)=>({t,id})).filter(x=>teamLeague493(x.t,x.id)===l));
 if(groups.some(g=>g.length!==target/2))throw Error('順位表球団数不一致');
 const cfg=expansionConfig490(target/2), rounds=schedule491(cfg), ordered=groups.flat();
 const matrix=Array.from({length:target},()=>Array(target).fill(0));
 for(const round of rounds)for(const [a,b] of round){matrix[a][b]++;matrix[b][a]++;}
 if(matrix.some(row=>row.reduce((a,b)=>a+b,0)!==cfg.seasonGames))throw Error('対戦表不一致');
 const ids=new Set(ordered.flatMap(x=>x.t.players.map(p=>p.id)));
 if(ids.size!==teams.reduce((n,t)=>n+t.players.length,0))throw Error('選手ID重複');
 const old=clubHistory360(w), after=clubHistory360({...w,teams,day:0});
 const historical=clubHistory360({...w,day:0});
 if(JSON.stringify(historical.rows)!==JSON.stringify(after.rows))throw Error('過去順位不一致');
 const titles=groups.map(g=>g.flatMap(x=>x.t.players).filter(p=>p.pos!=='投').length);
 return `${target}球団：順位表 東${groups[0].length} / 西${groups[1].length}、対戦表 ${target}×${target} 正常\n野手集計対象 東${titles[0]} / 西${titles[1]}人、過去年度順位 ${historical.rows.length}件 一致`;
}
const init493=init;
init=function(){init493();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='拡張順位・歴代記録診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[16,20,24].map(n=>recordAudit493(s,n)).join('\n\n')+'\n仮編成診断のみ。現在のセーブは変更しません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.4: market sizing and isolated expansion audit.
function marketCounts494(n){return {position:Math.ceil(n*1.5),pitch:n*6,foreign:n*2};}
function marketAudit494(w,n){const teams=[...w.teams,...expansionPlan492(w,n)],c=marketCounts494(n),groups=leagueIndices().map(l=>teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(a.t)-pct(b.t)||a.i-b.i));const order=Array.from({length:n/2},(_,k)=>groups.map(g=>g[k]?.i)).flat();if(order.length!==n||new Set(order).size!==n||order.some(i=>!Number.isInteger(i)))throw Error('指名順不一致');return `${n}球団：新人基本候補 ${c.position*9+c.pitch}人（投手${c.pitch}人） / 外国人候補 ${c.foreign}人\n指名順 ${order.length}球団・重複なし`;}
const init494=init;
init=function(){init494();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='拡張ドラフト・補強市場診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[16,20,24].map(n=>marketAudit494(s,n)).join('\n\n')+'\n候補数・仮指名順の診断のみ。現在のセーブは変更しません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.5: isolated postseason seeding and district planning.
function postseasonPlan495(teams,districtMode=false){
 const groups=[0,1].map(l=>teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l));
 const rank=(a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i;
 return groups.map(g=>{
  if(!districtMode)return {districts:[],seeds:g.slice().sort(rank).slice(0,3).map(x=>x.i)};
  if(g.length!==18)throw Error('地区制は18球団/リーグの仮案専用');
  const districts=Array.from({length:3},(_,i)=>g.slice(i*6,i*6+6).sort(rank));
  const champions=districts.map(d=>d[0]).sort(rank), winners=new Set(champions.map(x=>x.i));
  const wild=g.filter(x=>!winners.has(x.i)).sort(rank).slice(0,3);
  return {districts:districts.map(d=>d.map(x=>x.i)),seeds:[...champions,...wild].map(x=>x.i)};
 });
}
function postseasonAudit495(w){
 const rows=[12,16,20,24,36].map(n=>{
  const teams=n===12?w.teams:n===36?Array.from({length:36},(_,i)=>({league:Math.floor(i/18),w:40+i%18,l:60-i%18,d:0})): [...w.teams,...expansionPlan492(w,n)];
  const plans=postseasonPlan495(teams,n===36), ids=plans.flatMap(p=>p.seeds);
  if(ids.length!==(n===36?12:6)||new Set(ids).size!==ids.length||plans.some((p,l)=>p.seeds.some(i=>teamLeague493(teams[i],i)!==l)))throw Error('出場枠不一致');
  if(n===36&&plans.some(p=>p.districts.length!==3||p.districts.some(d=>d.length!==6)||new Set(p.districts.flat()).size!==18||p.districts.some(d=>!p.seeds.includes(d[0]))))throw Error('地区編成不一致');
  return `${n}球団：${n===36?'各リーグ3地区×6球団 / 地区優勝3・WC3':'各リーグ上位3球団'} / 出場${ids.length}球団・重複なし`;
 });return rows.join('\n\n')+'\n36球団は架空順位による仮案。現在のセーブは変更しません。';
}
const init495=init;
init=function(){init495();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='ポストシーズン・地区制診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=postseasonAudit495(s);}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.6: non-committing expansion migration rehearsal; stable existing indices.
function expansionMigration496(w,target){
 const before=JSON.stringify(w), copy=JSON.parse(before), year=copy.year+1;
 const oldCount=copy.teams.length, historical=JSON.stringify(copy.history||[]);
 const reserved=new Set([...copy.teams.flatMap(t=>t.players||[]),...(copy.retired||[]),...(copy.history||[]).flatMap(y=>(y.teams||[]).flatMap(t=>t?.players||[]))].map(p=>p.id));
 let next=Math.max(0,Number(copy.nextId)||0);for(const id of reserved)if(Number.isFinite(id))next=Math.max(next,id+1);
 const added=expansionPlan492({...copy,nextId:next},target);
 for(const t of added){t.foundedYear=year;for(const p of t.players){if(reserved.has(p.id))throw Error('過去選手ID重複');reserved.add(p.id);next=Math.max(next,p.id+1);}}
 const teams=[...copy.teams,...added], cfg=expansionConfig490(target/2), rounds=schedule491(cfg);auditSchedule490(cfg,rounds);
 const order=[0,1].flatMap(l=>teams.map((t,i)=>i).filter(i=>teamLeague493(teams[i],i)===l));
 if(order.length!==target||new Set(order).size!==target)throw Error('球団対応不一致');
 const mapped=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));
 for(const r of mapped)if(new Set(r.flat()).size!==target)throw Error('日程対応不一致');
 const plan={year,target,teams,nextId:next,schedule:mapped,history:copy.history,club:copy.club};
 const restored=JSON.parse(JSON.stringify(plan));
 if(JSON.stringify(restored.teams.slice(0,oldCount))!==JSON.stringify(w.teams)||JSON.stringify(restored.history||[])!==historical||restored.club!==w.club||JSON.stringify(w)!==before)throw Error('既存データ不一致');
 return {year,target,added:added.length,players:added.length*60,days:mapped.length,history:(copy.history||[]).length};
}
const init496=init;
init=function(){init496();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='球団拡張・既存セーブ移行診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=[16,20,24].map(n=>{const r=expansionMigration496(s,n);return `${r.year}年 / ${n}球団案：新規${r.added}球団・${r.players}人 / 年間${r.days}試合日\n既存球団・選手・過去${r.history}年度・操作球団 一致 / 日程対応正常`;}).join('\n\n')+'\n仮移行・JSON往復のみ。実際の保存・年度更新・球団追加は行いません。';}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.9.7: combined read-only expansion audit, with independent failure reporting.
function expansionAudit497(w){
 const before=JSON.stringify(w), lines=[];let passed=0,total=0;
 function check(label,fn){total++;try{const detail=fn();passed++;lines.push('正常：'+label+(detail?' / '+detail:''));}catch(e){lines.push('要確認：'+label+' / '+e.message);}}
 for(const n of [12,16,20,24]){
  lines.push('\n'+n+'球団');
  check('日程・ホーム配分',()=>{const cfg=expansionConfig490(n/2),r=schedule491(cfg);auditSchedule490(cfg,r);const h=homeAudit491(r,n);if(n!==12&&h.gap>1)throw Error('ホーム差');return r.length+'試合日・最大差'+h.gap;});
  if(n!==12){
   check('選手編成',()=>expansionPlan492(w,n).length*60+'人追加');
   check('順位・歴代記録',()=>{recordAudit493(w,n);return '一致';});
   check('補強市場・指名順',()=>{marketAudit494(w,n);return '重複なし';});
   check('仮移行・JSON復元',()=>{const r=expansionMigration496(w,n);return '過去'+r.history+'年度一致';});
  }
 }
 check('ポストシーズン12～36球団',()=>{postseasonAudit495(w);return '出場枠正常（36は架空順位）';});
 check('元データ保持',()=>{if(JSON.stringify(w)!==before)throw Error('元データ変化');return '一致';});
 return '総合診断 '+passed+'/'+total+'項目正常\n'+lines.join('\n')+'\n\n仮編成・仮移行のみ。実試合・年度更新・端末保存は未検証。36球団は地区制診断のみ。';
}
const init497=init;
init=function(){init497();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='拡張リーグ総合診断';out.style.whiteSpace='pre-wrap';b.onclick=()=>{try{out.textContent=expansionAudit497(s);}catch(e){out.textContent='診断失敗：'+e.message;}};d.append(b,out);};
// 4.10.0: isolated real match-engine trial, never persisted.
function trial4100(w){
 const original=s, before=JSON.stringify(w), copy=JSON.parse(before);
 const added=expansionPlan492(copy,16);copy.teams.push(...added);copy.nextId=Math.max(copy.nextId||0,...copy.teams.flatMap(t=>t.players.map(p=>p.id+1)));copy.day=0;copy.club=-1;copy.retirement450=null;
 const order=[0,1].flatMap(l=>copy.teams.map((t,i)=>i).filter(i=>teamLeague493(copy.teams[i],i)===l));
 const cfg=expansionConfig490(8), rounds=schedule491(cfg);auditSchedule490(cfg,rounds);copy.schedule=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));
 const lines=[];let count=0;try{s=copy;delete copy.newRoster245;farm245();ensureExtra();ensureGrowth();sync221();for(const t of copy.teams){t.w=t.l=t.d=t.rf=t.ra=0;for(const p of t.players){p.injury=0;p.fatigue=0;}}
 for(let day=0;day<3;day++){copy.day=day;for(const [h,a] of copy.schedule[day]){const it=steps265(h,a);let r=it.next();while(!r.done)r=it.next();const g=r.value;if(!Number.isFinite(g.hr)||!Number.isFinite(g.ar))throw Error('得点異常');count++;lines.push(copy.teams[h].name+' '+g.hr+'－'+g.ar+' '+copy.teams[a].name);}}
 if(copy.teams.some(t=>t.w+t.l+t.d!==3)||copy.teams.reduce((n,t)=>n+t.rf-t.ra,0)!==0)throw Error('勝敗・得失点不一致');
 }finally{s=original;}
 if(JSON.stringify(w)!==before)throw Error('元データ変化');return '16球団・3試合日 / '+count+'試合正常\n全16球団3試合・得失点一致・元データ一致\n\n'+lines.join('\n')+'\n\n試合エンジン単体の試験。保存・育成・年度更新は行いません。';
}
const init4100=init;init=function(){init4100();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・実試合試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存完了後に実行してください。';return;}try{out.textContent=trial4100(s);}catch(e){out.textContent='試験失敗：'+e.message;}};d.append(b,out);};
// 4.10.1: full season rehearsal on an isolated copy, without persistence.
function trial4101(w, detailed=false,target=16){
 const original=s,before=JSON.stringify(w),copy=JSON.parse(before),oldBaseline=baseline352;
 const added=copy.teams.length===target?[]:expansionPlan492(copy,target);copy.teams.push(...added);copy.nextId=Math.max(copy.nextId||0,...copy.teams.flatMap(t=>t.players.map(p=>p.id+1)));copy.day=0;copy.retirement450=null;copy.last=[];delete copy.farm17;delete copy.newRoster245;
 const order=[0,1].flatMap(l=>copy.teams.map((t,i)=>i).filter(i=>teamLeague493(copy.teams[i],i)===l));
 const cfg=expansionConfig490(target/2),rounds=schedule491(cfg);auditSchedule490(cfg,rounds);copy.schedule=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));
 const matches=[];let count=0,injuries=0,changed=0;const started=performance.now();
 try{s=copy;farm245();ensureExtra();ensureGrowth();sync221();
 for(const t of copy.teams){t.w=t.l=t.d=t.rf=t.ra=0;for(const p of t.players){for(const k of statKeys)p[k]=0;p.injury=0;p.fatigue=0;p.form=0;p.load=0;p.dev.lastG=0;p.farmStat=Object.fromEntries(statKeys.map(k=>[k,0]));}}
 const initial=new Map(copy.teams.flatMap(t=>t.players.map(p=>[p.id,p.a.join(',')])));
 while(copy.day<copy.schedule.length){
 for(const t of copy.teams)for(const p of t.players){p.fatigue=Math.max(0,(p.fatigue||0)-12);p.form=clamp((p.form||0)+rand(5)-2,-8,8);}
 copy.last=copy.schedule[copy.day].map(([h,a])=>{const it=steps265(h,a);let r=it.next();while(!r.done)r=it.next();if(!Number.isFinite(r.value.hr)||!Number.isFinite(r.value.ar))throw Error('得点異常');count++;if(detailed)matches.push({h,a,hr:r.value.hr,ar:r.value.ar});return r.value;});
 copy.day++;farmDay();developDay();injuries+=copy.teams.reduce((n,t)=>n+t.players.filter(p=>p.injury>0).length,0);
 if(copy.teams.some(t=>t.w+t.l+t.d!==copy.day))throw Error('試合数不一致：'+copy.day);
 }
 changed=copy.teams.reduce((n,t)=>n+t.players.filter(p=>initial.get(p.id)!==p.a.join(',')).length,0);
 if(count!==cfg.seasonGames*target/2||copy.day!==cfg.seasonGames||copy.teams.reduce((n,t)=>n+t.rf-t.ra,0)!==0||copy.teams.reduce((n,t)=>n+t.w-t.l,0)!==0)throw Error('年間集計不一致');
 }finally{s=original;baseline352=oldBaseline;}
 if(JSON.stringify(w)!==before)throw Error('元データ変化');
 if(detailed==='bundle')return {copy,matches};
 if(detailed==='world')return copy;
 if(detailed)return report4102(copy,matches);
 return '16球団・年間143試合日 / '+count+'試合正常\n全16球団143試合・勝敗・得失点一致\n能力変化 '+changed+'人 / 故障者延べ '+injuries+'人日\n元データ一致 / '+((performance.now()-started)/1000).toFixed(1)+'秒\n\n'+copy.teams.map(t=>t.name+' '+t.w+'勝 '+t.l+'敗 '+t.d+'分').join('\n')+'\n\n仮シーズンのみ。経営・交流戦集計・年度更新・保存は対象外。';
}
const init4101=init;init=function(){init4101();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・年間進行試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存完了後に実行してください。';return;}b.disabled=true;out.textContent='年間試験中…';setTimeout(()=>{try{out.textContent=trial4101(s);}catch(e){out.textContent='試験失敗：'+e.message;}finally{b.disabled=false;}},30);};d.append(b,out);};

// 4.10.2: season standings, individual leaders and cross-league reconciliation.
function report4102(w,matches){
 const n=w.teams.length,league=i=>teamLeague493(w.teams[i],i), rows=()=>Array.from({length:n},()=>({w:0,l:0,d:0})),all=rows(),inter=rows(),matrix=Array.from({length:n},()=>Array(n).fill(0));let cross=0;
 for(const {h,a,hr,ar} of matches){matrix[h][a]++;matrix[a][h]++;const sets=[all];if(league(h)!==league(a)){sets.push(inter);cross++;}for(const r of sets){r[h][hr>ar?'w':hr<ar?'l':'d']++;r[a][ar>hr?'w':ar<hr?'l':'d']++;}}
 if(matches.length!==1144||cross!==192||inter.some(t=>t.w+t.l+t.d!==24)||all.some((t,i)=>['w','l','d'].some(k=>t[k]!==w.teams[i][k]))||matrix.some((r,i)=>r.some((v,j)=>v!==(i===j?0:league(i)===league(j)?17:3))))throw Error('対戦集計不一致');
 const rank=(a,b)=>pct(b)-pct(a)||b.w-a.w||a.i-b.i, format=x=>pct(x).toFixed(3),lines=['16球団・年間成績集計正常','交流戦192試合 / 各球団24試合 / 対戦表16×16正常'];
 for(const l of [0,1]){const teams=w.teams.map((t,i)=>({...t,i})).filter(t=>league(t.i)===l).sort(rank);if(teams.length!==8)throw Error('リーグ球団数');const top=teams[0];lines.push('\n'+(l?'西':'東')+'リーグ順位');teams.forEach((t,i)=>lines.push(`${i+1} ${t.name} ${t.w}勝${t.l}敗${t.d}分 ${format(t)} / 差${((top.w-t.w+t.l-top.l)/2).toFixed(1)}`));
 const players=teams.flatMap(t=>t.players.map(p=>({p,t})));for(const [label,filter,value,asc] of [['首位打者',p=>p.pa>=444&&p.ab>0,p=>p.h/p.ab,false],['本塁打王',p=>p.ab>0,p=>p.hr,false],['打点王',p=>p.ab>0,p=>p.rbi,false],['最優秀防御率',p=>p.outs>=429,p=>27*p.er/p.outs,true],['最多勝',p=>p.outs>0,p=>p.w,false],['最多奪三振',p=>p.outs>0,p=>p.pk,false]]){const a=players.filter(x=>filter(x.p)).sort((a,b)=>(asc?1:-1)*(value(a.p)-value(b.p)));const best=a[0];lines.push(label+'：'+(best?a.filter(x=>value(x.p)===value(best.p)).map(x=>x.p.name+'（'+x.t.name+'）').join('・')+' '+(label==='首位打者'?value(best.p).toFixed(3):label==='最優秀防御率'?value(best.p).toFixed(2):value(best.p)):'該当なし'));}}
 lines.push('\n交流戦順位');inter.map((t,i)=>({...t,i})).sort(rank).forEach((t,i)=>lines.push(`${i+1} ${w.teams[t.i].name} ${t.w}勝${t.l}敗${t.d}分 ${format(t)}`));return lines.join('\n')+'\n\n元データ一致確認済み。仮シーズン集計のみ。';
}
const init4102=init;init=function(){init4102();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・年間成績集計試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存完了後に実行してください。';return;}try{out.textContent=trial4101(s,true);}catch(e){out.textContent='試験失敗：'+e.message;}};d.append(b,out);};
// 4.10.3: isolated offseason rehearsal; no UI or persistence calls.
function trial4103(w,target=16,season=null,returnWorld=false){
 const before=JSON.stringify(w),original=s,copy=season?JSON.parse(JSON.stringify(season)):trial4101(w,'world',target),year=copy.year,oldHistory=JSON.stringify(copy.history||[]),club=copy.club;
 const snapshot={year,teams:copy.teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>({id:p.id,name:p.name,age:p.age,pos:p.pos,...Object.fromEntries(statKeys.map(k=>[k,p[k]||0]))}))}))};
 const ages=new Map(copy.teams.flatMap(t=>t.players.map(p=>[p.id,p.age]))), retired=[], picks=[], renewed=new Set(),multi=new Map();
 try{s=copy;ensureYear();ensureMarket();
 const reserved=[...ages.keys(),...(copy.retired||[]).map(p=>p.id),...(copy.history||[]).flatMap(y=>(y.teams||[]).flatMap(t=>(t.players||[]).map(p=>p.id))),...(copy.draftCarry||[]).map(p=>p.id),...(copy.freeAgents||[]).map(p=>p.id)].filter(Number.isFinite);copy.nextId=Math.max(copy.nextId||0,...reserved.map(id=>id+1));
 for(const [i,t] of copy.teams.entries()){
  const leaving=[];for(const p of t.players.slice().sort((a,b)=>b.age-a.age)){if(p.age<32||leaving.length>=5)continue;const avg=indices221(p).reduce((n,j)=>n+p.a[j],0)/indices221(p).length;const chance=clamp((p.age-32)*.065+(45-avg)*.012,.01,.95);if(Math.random()<chance&&t.players.filter(q=>q.pos===p.pos&&!leaving.includes(q)).length>(p.pos==='投'?12:2))leaving.push(p);}
  for(const p of leaving){const r={id:p.id,name:p.name,age:p.age,pos:p.pos,team:i,year,ability2917:p.a.slice()};retired.push(r);copy.retired.push(r);}t.players=t.players.filter(p=>!leaving.includes(p));
  for(const p of t.players){if(p.contract>1)multi.set(p.id,p.contract-1);renewed.add(p.id);}
 }
 settleMarket();for(const t of copy.teams)for(const p of t.players){if(multi.has(p.id)&&p.renewed!==year&&p.contract!==multi.get(p.id))throw Error('複数年契約不一致');if(!Number.isFinite(p.salary)||p.salary<500)throw Error('年俸異常');}
 delete copy.scout430;const pool=scoutPool430().pool.filter(p=>p.privateClub155==null&&!reserved.includes(p.id));const order=draftOrder2952();if(order.length!==target||new Set(order).size!==target)throw Error('指名順異常');const used=new Set();
 for(let round=0;round<10;round++){for(const i of (round%2?order.slice().reverse():order)){const t=copy.teams[i];if(t.players.length>=67)continue;const q=pool.filter(p=>!used.has(p.id)).sort((a,b)=>draftScore(t,b)-draftScore(t,a))[0];if(!q)continue;used.add(q.id);q.farm=true;q.salary=500;q.contract=1;q.service=0;t.players.push(q);picks.push({team:i,id:q.id,name:q.name});}}
 copy.history.push(snapshot);copy.year++;copy.day=0;copy.last=[];delete copy.draft;delete copy.scout430;delete copy.offStage;delete copy.marketSnapshot;delete copy.newRoster245;delete copy.farm17;
 for(const t of copy.teams){for(const k of ['w','l','d','rf','ra'])t[k]=0;delete t.order;delete t.rotation;for(const p of t.players){if(ages.has(p.id))p.age++;for(const k of statKeys)p[k]=0;p.fatigue=p.form=p.injury=p.load=0;p.farmStat={g:0,ab:0,h:0,hr:0,outs:0,er:0,k:0};if(p.dev){p.dev.lastG=0;p.dev.base=p.a.slice();}}}
 const cfg=expansionConfig490(target/2),rounds=schedule491(cfg);auditSchedule490(cfg,rounds);const ids=[0,1].flatMap(l=>copy.teams.map((t,i)=>i).filter(i=>teamLeague493(copy.teams[i],i)===l));copy.schedule=rounds.map(r=>r.map(([a,b])=>[ids[a],ids[b]]));
 const active=copy.teams.flatMap(t=>t.players),activeIds=new Set(active.map(p=>p.id));if(activeIds.size!==active.length||retired.some(p=>activeIds.has(p.id))||picks.some(p=>!activeIds.has(p.id))||active.some(p=>ages.has(p.id)&&p.age!==ages.get(p.id)+1)||copy.teams.some(t=>t.players.length>70)||copy.schedule.some(r=>new Set(r.flat()).size!==target)||JSON.stringify(copy.history.slice(0,-1))!==oldHistory||copy.club!==club)throw Error('年度更新不一致');
 const restored=JSON.parse(JSON.stringify(copy));if(JSON.stringify(restored.history.at(-1))!==JSON.stringify(snapshot))throw Error('年度記録復元不一致');
 }finally{s=original;}
 if(JSON.stringify(w)!==before)throw Error('元データ変化');
 if(returnWorld){copy.trialOff4115={retired,picks,renewed:renewed.size};return copy;}
 return `${target}球団・年度更新試験正常 / ${year}年→${copy.year}年\n引退 ${retired.length}人 / 新人指名 ${picks.length}人 / 契約処理 ${renewed.size}人\n選手ID・加齢・年度記録・元データ一致\n翌年度${copy.schedule.length}試合日・日程正常\n\n`+copy.teams.map((t,i)=>`${t.name}：引退${retired.filter(p=>p.team===i).length} / 指名${picks.filter(p=>p.team===i).length} / 所属${t.players.length}人`).join('\n')+'\n\n仮年度更新のみ。FA・現役ドラフト・経営・端末保存・通常オフ画面は対象外。';
}
const init4103=init;init=function(){init4103();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・年度更新試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存終了後に実行してください。';return;}try{out.textContent=trial4103(s);}catch(e){out.textContent='試験失敗：'+e.message;}};d.append(b,out);};
// 4.10.4: isolated postseason rehearsal using existing series rules.
function trial4104(w, returnWorld=false,target=16,season=null){
 const original=s,before=JSON.stringify(w),copy=season?JSON.parse(JSON.stringify(season)):trial4101(w,'world',target),regular=JSON.stringify(copy.teams),baseline=baseline352;
 const c={year:copy.year,names:copy.teams.map(t=>t.name),series:[0,1].map(l=>({league:l,seeds:copy.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i),stage:1,w:[0,0],games:[],winner:null})),players:{},done:false};
 if(new Set(c.series.flatMap(q=>q.seeds)).size!==6)throw Error('出場枠異常');
 function match(h,a,n){const tmp=JSON.parse(regular);copy.teams=tmp;copy.day=n;const prior=tmp.map(t=>new Map(t.players.map(p=>[p.id,Object.fromEntries(statKeys.map(k=>[k,p[k]||0]))])));const it=steps265(h,a);let r=it.next();while(!r.done)r=it.next();const g=r.value;if(!Number.isFinite(g.hr)||!Number.isFinite(g.ar))throw Error('得点異常');g.box266=[h,a].map(i=>tmp[i].players.map(p=>({id:p.id,name:p.name,pos:p.pos,...Object.fromEntries(statKeys.map(k=>[k,(p[k]||0)-(prior[i].get(p.id)?.[k]||0)]))})).filter(p=>p.g||p.pa||p.outs));if(g.box266.some(rows=>!rows.length))throw Error('試合別個人成績なし');return g;}
 let j;try{s=copy;for(const q of c.series){while(q.stage!==3&&q.games.length<9){const ids=q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first];csApply330(c,q,match(ids[0],ids[1],q.games.length));}if(q.stage!==3||!q.seeds.includes(q.winner))throw Error('CS終了異常');}j=japanInit340(c);while(!j.done&&j.games.length<30){const n=j.games.length,first=c.year%2,home=n<2||n>=5?first:1-first;japanApply340(j,match(j.ids[home],j.ids[1-home],n));}if(!j.done||Math.max(...j.w)!==4||!j.ids.includes(j.winner))throw Error('日本シリーズ終了異常');copy.teams=JSON.parse(regular);copy.day=copy.schedule.length;const restored=JSON.parse(JSON.stringify(c));if(JSON.stringify(restored)!==JSON.stringify(c))throw Error('JSON復元不一致');for(const [label,record,games] of [['CS',c.players,c.series.flatMap(q=>q.games)],['日本シリーズ',j.players,j.games]]){if(!Object.keys(record).length)throw Error(label+'個人成績なし');for(const k of statKeys){const expected=games.reduce((n,g)=>n+g.box266.flat().reduce((v,p)=>v+(p[k]||0),0),0);const actual=Object.values(record).reduce((n,p)=>n+(p[k]||0),0);if(expected!==actual)throw Error(label+'成績集計不一致：'+k);}}}finally{s=original;baseline352=baseline;}
 if(JSON.stringify(w)!==before)throw Error('元データ変化');
 if(returnWorld){copy.expansionPost4105={cs:c,japan:j};return copy;}
 const name=i=>c.names[i],line=g=>name(g.h)+' '+g.hr+'－'+g.ar+' '+name(g.a),lines=['16球団・ポストシーズン試験正常','出場6球団・日本一決定・元データ一致'];for(const q of c.series){lines.push('\n'+(q.league?'西':'東')+'リーグ：'+q.seeds.map(name).join(' / '));for(const stage of [1,2]){lines.push(stage===1?'ファーストステージ':'ファイナルステージ（1位に1勝）');lines.push(...q.games.filter(g=>g.stage===stage).map(line));}lines.push('CS優勝：'+name(q.winner));}lines.push('\n日本シリーズ',...j.games.map(line),'日本一：'+name(j.winner),'シリーズ勝数：'+j.w.join('－'),'個人成績記録：CS '+Object.keys(c.players).length+'件 / 日本シリーズ '+Object.keys(j.players).length+'件','JSON復元一致。仮試験のみ・通常画面と端末保存は対象外。');return lines.join('\n');
}
const init4104=init;init=function(){init4104();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・ポストシーズン試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存終了後に実行してください。';return;}try{out.textContent=trial4104(s);}catch(e){out.textContent='試験失敗：'+e.message;}};d.append(b,out);};
// 4.10.5: isolated backup round trip, never overwrite the active save.
async function trial4105(w){
 const before=JSON.stringify(w),copy=trial4104(w,true),raw=JSON.stringify(copy);
 if(copy.teams.length!==16||copy.schedule.length!==143||copy.club!==w.club)throw Error('拡張形式異常');
 const ids=copy.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length)throw Error('選手ID重複');
 const parts=splitArchive308(copy), encoded=await Promise.all([raw,JSON.stringify(parts.current),JSON.stringify(parts.archives)].map(encode298));
 const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('pennant-expansion-test-4105',1);r.onupgradeneeded=()=>r.result.createObjectStore('test');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 let restored;try{
 await new Promise((resolve,reject)=>{const t=db.transaction('test','readwrite');encoded.forEach((v,i)=>t.objectStore('test').put(v,i));t.oncomplete=resolve;t.onabort=t.onerror=()=>reject(t.error);});
 const values=await new Promise((resolve,reject)=>{const t=db.transaction('test','readonly'),r=encoded.map((_,i)=>t.objectStore('test').get(i));t.oncomplete=()=>resolve(r.map(x=>x.result));t.onabort=t.onerror=()=>reject(t.error);});
 const decoded=await Promise.all(values.map(decode298));if(decoded[0]!==raw)throw Error('端末保存復元不一致');restored=joinArchive308({format:1,current:JSON.parse(decoded[1]),archives:JSON.parse(decoded[2])});if(!equalArchive3010(copy,restored))throw Error('年度分離不一致');
 }finally{db.close();indexedDB.deleteDatabase('pennant-expansion-test-4105');}
 if(JSON.stringify(w)!==before||s!==w)throw Error('元データ変化');if(!valid(JSON.parse(before)))throw Error('既存12球団形式異常');
 return `16球団・拡張保存復元試験正常\n独立IndexedDB・JSON・年度分離復元一致\n球団16 / 選手${ids.length}人 / 過去${(copy.history||[]).length}年度\nCS・日本シリーズ記録一致\n既存12球団形式正常・元データ一致\n保存容量 ${(new Blob([raw]).size/1024).toFixed(1)} KB\n仮保存のみ。通常セーブへの移行・再起動復元は対象外。`;
}
const init4105=init;init=function(){init4105();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent='16球団・拡張保存復元試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291){out.textContent='進行・保存終了後に実行してください。';return;}b.disabled=true;try{out.textContent=await trial4105(s);}catch(e){out.textContent='試験失敗：'+e.message;}finally{b.disabled=false;}};d.append(b,out);};
// 4.10.6: isolated larger league season, offseason, postseason and archive checks.
async function trial4106(w,target){
 const before=JSON.stringify(w),cfg=expansionConfig490(target/2),{copy,matches}=trial4101(w,'bundle',target),n=target;
 const matrix=Array.from({length:n},()=>Array(n).fill(0));let cross=0;const league=i=>teamLeague493(copy.teams[i],i);
 for(const g of matches){matrix[g.h][g.a]++;matrix[g.a][g.h]++;if(league(g.h)!==league(g.a))cross++;}
 if(matrix.some((r,i)=>r.some((v,j)=>v!==(i===j?0:league(i)===league(j)?cfg.leagueGamesPerOpponent:cfg.interleagueGamesPerOpponent))))throw Error('対戦集計不一致');
 const off=trial4103(w,target),post=trial4104(w,true,target),raw=JSON.stringify(post),parts=splitArchive308(post);
 const restored=joinArchive308({format:1,current:JSON.parse(await decode298(await encode298(JSON.stringify(parts.current)))),archives:JSON.parse(await decode298(await encode298(JSON.stringify(parts.archives))))});
 if(!equalArchive3010(post,restored)||JSON.stringify(w)!==before||s!==w)throw Error('復元・元データ不一致');
 return `${n}球団・拡張総合仮試験正常\n年間${cfg.seasonGames}試合日 / ${matches.length}試合 / 交流戦${cross}試合\n各球団${cfg.interleagueGamesPerOpponent*n/2}交流戦 / 対戦表${n}×${n}正常\n${off.split('\n').slice(0,4).join('\n')}\nCS・日本シリーズ正常 / 日本一：${post.teams[post.expansionPost4105.japan.winner].name}\n圧縮・年度分離復元一致 / ${(new Blob([raw]).size/1024).toFixed(1)} KB\n元データ一致。各試験は独立した仮シーズン。端末保存・通常画面は対象外。`;
}
const init4106=init;init=function(){init4106();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;for(const n of [20,24]){const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent=n+'球団・拡張総合仮試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291)return; b.disabled=true;out.textContent='試験中…';try{out.textContent=await trial4106(s,n);}catch(e){out.textContent='試験失敗：'+e.message;}finally{b.disabled=false;}};d.append(b,out);}};
// 4.10.7: connected two-season rehearsal on an isolated copy.
async function trial4107(w,n){
 const before=JSON.stringify(w),seed=JSON.parse(before),added=expansionPlan492(seed,n);
 // Provisional expansion roster: raise weak new players toward established roster averages.
 const avg=(p)=>indices221(p).reduce((a,i)=>a+p.a[i],0)/indices221(p).length;
 for(const t of added)for(const p of t.players){const peers=seed.teams.flatMap(t=>t.players).filter(q=>q.pos===p.pos&&!!q.farm===!!p.farm);const mean=peers.length?peers.reduce((a,q)=>a+avg(q),0)/peers.length:50;const delta=Math.max(0,Math.min(18,Math.round(mean-5-avg(p))));p.a=p.a.map((v,i)=>indices221(p).includes(i)?clamp(v+delta,1,99):v);p.est=p.a.slice();}
 seed.teams.push(...added);seed.nextId=Math.max(seed.nextId||0,...seed.teams.flatMap(t=>t.players.map(p=>p.id+1)));
 let world=seed;const lines=[];for(let k=0;k<2;k++){
 const {copy,matches}=trial4101(world,'bundle',n);const post=trial4104(world,true,n,copy);const next=trial4103(world,n,copy,true);next.expansionPost4105=post.expansionPost4105;
 const ids=next.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||next.year!==world.year+1||next.history.length!==world.history.length+1)throw Error('連続年度不一致');
 const parts=splitArchive308(next),restored=joinArchive308({format:1,current:JSON.parse(await decode298(await encode298(JSON.stringify(parts.current)))),archives:JSON.parse(await decode298(await encode298(JSON.stringify(parts.archives))))});if(!equalArchive3010(next,restored))throw Error('連続年度復元不一致');
 lines.push(`${copy.year}年：${matches.length}試合 / 日本一 ${post.teams[post.expansionPost4105.japan.winner].name} / 翌年${next.year}年 / 選手${ids.length}人 / 復元一致`,...copy.teams.slice(12).map(t=>`${t.name} ${t.w}勝${t.l}敗${t.d}分`));world=restored;
 }if(s!==w||JSON.stringify(w)!==before)throw Error('元データ変化');return `${n}球団・2年連続仮試験正常\n`+lines.join('\n')+'\n元データ一致。新球団能力補正は暫定。通常オフ・端末保存は対象外。';
}
const init4107=init;init=function(){init4107();const d=[...($('settings276')?.querySelectorAll('details')||[])].find(x=>x.querySelector('summary')?.textContent==='処理速度診断');if(!d)return;for(const n of [16,20,24]){const b=document.createElement('button'),out=document.createElement('pre');b.type='button';b.textContent=n+'球団・2年連続仮試験';out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';b.onclick=async()=>{if(live||auto156!==null||saveBusy291||saveJob291)return;b.disabled=true;out.textContent='試験中…';try{out.textContent=await trial4107(s,n);}catch(e){out.textContent='試験失敗：'+e.message;}finally{b.disabled=false;}};d.append(b,out);}};

// 4.11.0: read-only expansion preview in the regular settings, not a live migration.
function preview4110(w,target){
 const before=JSON.stringify(w), added=expansionPlan492(w,target), teams=[...w.teams,...added], cfg=expansionConfig490(target/2), rounds=schedule491(cfg);
 auditSchedule490(cfg,rounds);const order=[0,1].flatMap(l=>teams.map((t,i)=>i).filter(i=>teamLeague493(teams[i],i)===l));
 if(order.length!==target||new Set(order).size!==target)throw Error('球団対応異常');
 const mapped=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));
 const counts=teams.map(()=>[0,0,0]);for(const r of mapped){if(new Set(r.flat()).size!==target)throw Error('日程重複');for(const [a,b] of r){counts[a][0]++;counts[b][1]++;if(teamLeague493(teams[a],a)!==teamLeague493(teams[b],b)){counts[a][2]++;counts[b][2]++;}}}
 if(counts.some(c=>c[0]+c[1]!==cfg.seasonGames||c[2]!==cfg.interleagueGamesPerOpponent*target/2)||JSON.stringify(w)!==before)throw Error('日程・元データ不一致');
 return {teams,counts,cfg,order,mapped,year:w.year+1,club:w.club};
}
function showPreview4110(){const out=$('previewResult4110');if(!out)return;try{if(live||auto156!==null||saveBusy291||saveJob291)throw Error('進行・保存終了後に実行してください');const n=Number($('previewSize4110').value),r=preview4110(s,n);out.replaceChildren();const add=(tag,text,parent=out)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};add('h3',`${r.year}年 拡張プレビュー：${n}球団`);add('p',`年間${r.cfg.seasonGames}試合 / 全${r.mapped.length*n/2}試合 / 新規${n-12}球団・${(n-12)*60}人`);for(const l of [0,1]){add('h4',l?'西リーグ':'東リーグ');const wrap=add('div','');wrap.className='scroll';const table=add('table','',wrap);const head=add('tr','',table);for(const h of ['球団','区分','所属','主催','遠征','交流戦'])add('th',h,head);for(const i of r.order.filter(i=>teamLeague493(r.teams[i],i)===l)){const t=r.teams[i],tr=add('tr','',table);for(const v of [t.name,i===r.club?'操作球団':i>=12?'新規':'既存',t.players.length,...r.counts[i]])add('td',String(v),tr);}}add('h4','開幕試合日（仮）');for(const [h,a] of r.mapped[0])add('div',`${r.teams[h].name} vs ${r.teams[a].name}`);add('p','日程・元データ一致。閲覧専用：球団追加・保存・試合進行は行いません。');}catch(e){out.textContent='プレビュー失敗：'+e.message;}}
// 4.11.1: isolated expansion save schema; live loader remains legacy-only.
function validExpansion4111(x){
 if(x?.version!==1||x.expansionSave4111?.format!==1||![16,20,24].includes(x.teams?.length))return false;
 const n=x.teams.length, m=expansionConfig490(n/2).seasonGames;
 if(x.expansionSave4111.teamCount!==n||!Number.isInteger(x.year)||!Number.isInteger(x.club)||x.club<0||x.club>=n||!Number.isInteger(x.day)||x.day<0||x.day>m||x.schedule?.length!==m)return false;
 if(x.teams.some((t,i)=>!t||![0,1].includes(t.league)||!Array.isArray(t.players)||t.players.length<14||t.players.length>70||t.players.some(p=>!p||!Number.isSafeInteger(p.id)||!Array.isArray(p.a))))return false;
 if(x.teams.filter(t=>t.league===0).length!==n/2)return false;
 const ids=x.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||!Number.isSafeInteger(x.nextId)||ids.some(id=>id>=x.nextId))return false;
 return x.schedule.every(r=>Array.isArray(r)&&r.length===n/2&&r.every(g=>Array.isArray(g)&&g.length===2&&g.every(i=>Number.isInteger(i)&&i>=0&&i<n))&&new Set(r.flat()).size===n);
}
async function expansionSaveTrial4111(w){
 const before=JSON.stringify(w), lines=[];if(!valid(w))throw Error('既存形式異常');
 for(const n of [16,20,24]){
 const copy=JSON.parse(before),r=preview4110(copy,n);copy.teams=r.teams;copy.teams.forEach((t,i)=>t.league=teamLeague493(t,i));copy.schedule=r.mapped;copy.day=0;copy.last=[];copy.year=r.year;copy.nextId=Math.max(copy.nextId||0,...copy.teams.flatMap(t=>t.players.map(p=>p.id+1)));copy.expansionSave4111={format:1,teamCount:n};
 if(!validExpansion4111(copy)||valid(copy))throw Error(n+'球団形式判定異常');
 const parts=splitArchive308(copy), restored=joinArchive308({format:1,current:JSON.parse(await decode298(await encode298(JSON.stringify(parts.current)))),archives:JSON.parse(await decode298(await encode298(JSON.stringify(parts.archives))))});
 if(!validExpansion4111(restored)||!equalArchive3010(copy,restored)||!equalArchive3010(w.history,restored.history))throw Error(n+'球団復元不一致');
 const bad=JSON.parse(JSON.stringify(restored));bad.schedule[0][0][0]=n;if(validExpansion4111(bad))throw Error('不正日程を許可');bad.schedule=restored.schedule;bad.teams[0].players[0].id=bad.teams[1].players[0].id;if(validExpansion4111(bad))throw Error('重複IDを許可');
 lines.push(`${n}球団：形式・圧縮・年度分離復元一致 / 不正日程・重複ID拒否 / 過去${(copy.history||[]).length}年度保持`);
 }
 if(s!==w||JSON.stringify(w)!==before||!valid(JSON.parse(before)))throw Error('元データ変化');return '拡張セーブ互換性試験正常\n'+lines.join('\n\n')+'\n既存12球団形式・元データ一致。メモリ内試験のみ。通常保存・起動は未解禁。';
}
async function showSaveTrial4111(){const b=$('saveTrial4111'),out=$('saveResult4111');if(live||auto156!==null||saveBusy291||saveJob291)return;b.disabled=true;try{out.textContent=await expansionSaveTrial4111(s);}catch(e){out.textContent='試験失敗：'+e.message;}finally{b.disabled=false;}}
// 4.11.2: new-world selection and isolated opening setup; no live save writes.
function freshWorld4112(n,club=0){
 if(![12,16,20,24].includes(n)||!Number.isInteger(club)||club<0||club>=n)throw Error('球団選択異常');
 const priorNames=names.slice();let w;try{names.splice(0,names.length,...leagueConfig.teamNames);w=create();}finally{names.splice(0,names.length,...priorNames);}w.year=2027;w.history=[];w.retired=[];w.offNews=[];
 const templates=expansionPlan492(w,24);let id=1;
 w.teams=w.teams.map((t,i)=>({...t,league:leagueOf(i),players:templates[i].players.map(p=>({...p,id:id++})),farmReady:true}));
 for(const t of templates.slice(0,n-12)){t.players.forEach(p=>p.id=id++);t.econ.year=w.year;w.teams.push(t);}
 delete w.newRoster245;w.nextId=id;w.club=club;w.clubLocked=false;
 if(n!==12){const cfg=expansionConfig490(n/2),rounds=schedule491(cfg);auditSchedule490(cfg,rounds);const order=[0,1].flatMap(l=>w.teams.map((t,i)=>i).filter(i=>tLeague4112(w.teams[i])===l));w.schedule=rounds.map(r=>r.map(([h,a])=>[order[h],order[a]]));w.expansionSave4111={format:1,teamCount:n};}
 if(!(n===12?legacyValid41126(w):validExpansion4111(w)))throw Error('新規形式異常');
 return w;
}
function tLeague4112(t){return t.league;}
function selectFresh4112(){const n=Number($('freshSize4112').value),el=$('freshClub4112');el.replaceChildren();[...leagueConfig.teamNames,...expansionCandidates492.slice(0,n-12).map(t=>t[0])].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;el.append(o);});$('freshResult4112').textContent='';}
function showFresh4112(){const out=$('freshResult4112');try{if(live||auto156!==null||saveBusy291||saveJob291)throw Error('進行・保存終了後に実行してください');const before=JSON.stringify(s),n=Number($('freshSize4112').value),w=freshWorld4112(n,Number($('freshClub4112').value));const restored=JSON.parse(JSON.stringify(w));if(!(n===12?legacyValid41126(restored):validExpansion4111(restored))||JSON.stringify(s)!==before)throw Error('復元・元データ異常');out.textContent=`新規開始準備試験正常：${n}球団\n${w.year}年 / 担当：${w.teams[w.club].name}\n選手${w.teams.reduce((a,t)=>a+t.players.length,0)}人 / 年間${w.schedule.length}試合日\n東西各${n/2}球団 / JSON復元・元データ一致\n仮生成のみ。通常起動・保存は未解禁。`;}catch(e){out.textContent='試験失敗：'+e.message;}}
let play4113=null,timer4113=null;
function idle4113(){return !live&&auto156===null&&!saveBusy291&&!saveJob291;}
function withTrial4113(w,fn){const original=s,base=baseline352;try{s=w;return fn();}finally{s=original;baseline352=base;}}
function startTrial4113(){try{if(!idle4113())throw Error('通常進行・保存終了後に実行');stopTrial4113();const w=freshWorld4112(Number($('freshSize4112').value),Number($('freshClub4112').value));withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();});play4113=w;$('play4113').hidden=false;drawTrial4113();}catch(e){$('freshResult4112').textContent='試験開始失敗：'+e.message;}}
function drawTrial4113(){const w=play4113,t=w.teams[w.club];$('playResult4113').textContent=[`${w.year}年 / ${w.teams.length}球団 / ${w.day} / ${w.schedule.length}試合日`,`${t.name}：${t.w}勝${t.l}敗${t.d}分`,...w.last.map(g=>`${w.teams[g.h].name} ${g.hr}－${g.ar} ${w.teams[g.a].name}`),w.teams.every(t=>t.w+t.l+t.d===w.day)&&w.teams.reduce((n,t)=>n+t.rf-t.ra,0)===0&&w.teams.reduce((n,t)=>n+t.w-t.l,0)===0?'試合数・勝敗・得失点一致':'集計異常',w.day===w.schedule.length?'レギュラーシーズン終了（試験）':'','独立試験・通常保存なし'].join('\n');}
function stepTrial4113(n){if(!play4113)return false;try{if(!idle4113())throw Error('通常進行・保存中');const w=play4113;withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();for(let i=0;i<n&&w.day<w.schedule.length;i++){for(const t of w.teams)for(const p of t.players){p.fatigue=Math.max(0,(p.fatigue||0)-12);p.form=clamp((p.form||0)+rand(5)-2,-8,8);}w.last=w.schedule[w.day].map(([h,a])=>{const it=steps265(h,a);let r=it.next();while(!r.done)r=it.next();if(!Number.isFinite(r.value.hr)||!Number.isFinite(r.value.ar))throw Error('得点異常');matchupRecord313(w,w.day,h,a,r.value);leagueRecord315(w,w.day,h,a,r.value);interRecord310(w,w.day,h,a,r.value);return {...r.value,h,a};});w.day++;farmDay();developDay();if(w.teams.some(t=>t.w+t.l+t.d!==w.day))throw Error('試合数不一致');}});drawTrial4113();return w.day<w.schedule.length;}catch(e){stopTrial4113();$('playResult4113').textContent='試験停止：'+e.message;play4113=null;return false;}}
function stopTrial4113(){if(timer4113!==null)clearTimeout(timer4113);timer4113=null;}
function autoTrial4113(){stopTrial4113();const tick=()=>{timer4113=null;if(stepTrial4113(1))timer4113=setTimeout(tick,60);};tick();}
function closeTrial4113(){stopTrial4113();play4113=null;$('play4113').hidden=true;}
// 4.11.4: read-only standings and records from the active isolated world.
function trialMetrics4114(){const el=$('trialMetric4114');el.replaceChildren();for(const [k,n] of metrics[$('trialKind4114').value]){const o=document.createElement('option');o.value=k;o.textContent=n;el.append(o);}}
function drawRecords4114(){const w=play4113,out=$('trialTables4114');if(!w||!out)return;out.replaceChildren();if(!$('trialMetric4114').options.length)trialMetrics4114();const add=(tag,text,parent=out)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;};
 const table=(headers,rows)=>{const wrap=add('div','');wrap.className='scroll';const t=add('table','',wrap),head=add('tr','',t);headers.forEach(v=>add('th',v,head));for(const r of rows){const tr=add('tr','',t);if(r.own)tr.style.background='#e1efff';r.cells.forEach(v=>add('td',String(v),tr));}};
 const teams=w.teams.map((t,i)=>({...t,i})),rank=(a,b)=>pct(b)-pct(a)||b.w-a.w||a.i-b.i;
 for(const l of [0,1]){const a=teams.filter(t=>teamLeague493(t,t.i)===l).sort(rank),top=a[0];add('h3',l?'西リーグ':'東リーグ');table(['順位','球団','勝','敗','分','勝率','差','得点','失点'],a.map((t,i)=>({own:t.i===w.club,cells:[i+1,t.name,t.w,t.l,t.d,pct(t).toFixed(3),i?((top.w-t.w+t.l-top.l)/2).toFixed(1):'—',t.rf,t.ra]})));}
 const players=teams.flatMap(t=>t.players.map(p=>({...p,team:t.name,ti:t.i,days:w.day,league:teamLeague493(t,t.i)})));
 const league=$('trialLeague4114').value,kind=$('trialKind4114').value,k=$('trialMetric4114').value;
 const pool=(l,b)=>players.filter(p=>(l==='all'||p.league===Number(l))&&((p.pos==='投')===(b==='p')));
 const rows=(l,b,key,q)=>sortedRows(pool(l,b),key,q).filter(p=>Number.isFinite(metricValue(p,key)));
 add('h3','個人成績（上位30人）');const a=rows(league,kind,k,$('trialQual4114').checked).slice(0,30);table(['順位','選手','球団','成績'],a.map((p,i)=>({own:p.ti===w.club,cells:[i+1,p.name,p.team,fmtMetric(metricValue(p,k),k)]})));if(!a.length)add('p','該当選手なし');
 for(const l of [0,1]){add('h3',(l?'西':'東')+'リーグ '+(w.day===w.schedule.length?'シーズンタイトル':'タイトル争い（暫定）'));const result=[];for(const [b,key,label] of titles225){const a=rows(l,b,key,true);if(!a.length)continue;const v=metricValue(a[0],key);for(const p of a.filter(p=>metricValue(p,key)===v))result.push({own:p.ti===w.club,cells:[label,p.name,p.team,fmtMetric(v,key)]});}table(['部門','選手','球団','成績'],result);if(!result.length)add('p','該当選手なし');}
 add('p','試験世界の当年度一軍成績のみ。通常セーブ・歴代記録には反映しません。');}
const drawBase4114=drawTrial4113;drawTrial4113=function(){drawBase4114();if($('trialRecords4114')?.open)drawRecords4114();};
// 4.11.5: connected isolated offseason, using existing rehearsal helpers.
function offseason4115(){const out=$('offResult4115');try{stopTrial4113();const w=play4113;if(!w||!idle4113()||w.day!==w.schedule.length||w.teams.length===12)throw Error('16・20・24球団の試験シーズンを完走してください');const original=s,before=JSON.stringify(s),n=w.teams.length,year=w.year;
const post=trial4104(w,true,n,w),champ=post.teams[post.expansionPost4105.japan.winner].name;
const next=trial4103(w,n,post,true),report=next.trialOff4115;delete next.trialOff4115;
const fa=[],active=[];withTrial4113(next,()=>{ensureMarket();const moved=new Set();for(const [i,t] of next.teams.entries()){for(const p of t.players.slice()){if(moved.has(p.id)||p.service<7||p.contract>1||Math.random()>=.13)continue;const choices=next.teams.flatMap((u,j)=>j===i?[]:u.players.filter(q=>q.pos===p.pos&&!moved.has(q.id)&&q.service<7&&q.farm).map(q=>({u,j,q})));if(!choices.length)continue;const {u,j,q}=choices[rand(choices.length)];t.players[t.players.indexOf(p)]=q;u.players[u.players.indexOf(q)]=p;p.salary=Math.ceil(p.salary*1.25);moved.add(p.id);moved.add(q.id);fa.push(`${p.name} → ${u.name}（補償 ${q.name}）`);}}
const picks=next.teams.map(t=>t.players.filter(p=>activeEligible(t,p)&&!moved.has(p.id)).sort((a,b)=>b.age-a.age)[0]);if(picks.every(Boolean)){for(let i=0;i<n;i++){const t=next.teams[i],p=picks[(i+1)%n];t.players[t.players.indexOf(picks[i])]=p;active.push(`${p.name} → ${t.name}`);}}});
next.trialPostHistory4115=[...(w.trialPostHistory4115||[]),{year,post:post.expansionPost4105}];delete next.expansionPost4105;next.trialMarketHistory4115=[...(w.trialMarketHistory4115||[]),{year,fa,active}];
if(!validExpansion4111(next)||!validExpansion4111(JSON.parse(JSON.stringify(next)))||s!==original||JSON.stringify(s)!==before||next.year!==year+1)throw Error('年度更新・復元異常');
withTrial4113(next,()=>{farm245();ensureExtra();ensureGrowth();});play4113=next;drawTrial4113();out.textContent=[`${year}年 → ${next.year}年 オフシーズン試験正常`,`日本一：${champ}`,`引退 ${report.retired.length}人 / 契約処理 ${report.renewed}人 / 新人指名 ${report.picks.length}人`,`FA移籍 ${fa.length}件 / 現役ドラフト ${active.length}件`,...next.teams.map((t,i)=>`${t.name}：引退${report.retired.filter(p=>p.team===i).length} / 指名${report.picks.filter(p=>p.team===i).length} / 所属${t.players.length}人`),...fa,...active,'翌年度日程・選手ID・JSON形式・元データ一致','自動処理の独立試験。FA・現役ドラフトは暫定方式。通常オフ画面・端末保存なし。'].join('\n');}catch(e){out.textContent='試験失敗：'+e.message;}}
// 4.11.6: migrate an isolated copy at the opening boundary; never write live saves.
function migrate4116(w,n){
 if(w.day!==0||w.teams.some(t=>t.w+t.l+t.d!==0))throw Error('開幕前（0試合日）のデータが必要です');
 const before=JSON.stringify(w),copy=JSON.parse(before),oldCount=copy.teams.length;
 if(![12,16,20].includes(oldCount)||![16,20,24].includes(n)||n<=oldCount)throw Error('拡張先は現在より多い球団数を選択してください');
 const reserved=[...copy.teams.flatMap(t=>t.players),...(copy.retired||[]),...(copy.freeAgents||[]),...(copy.draftCarry||[]),...(copy.history||[]).flatMap(y=>(y.teams||[]).flatMap(t=>t.players||[]))].map(p=>p.id).filter(Number.isSafeInteger);
 const base={...copy,teams:copy.teams.slice(0,12),nextId:Math.max(copy.nextId||0,...reserved.map(i=>i+1))};
 const added=expansionPlan492(base,n).slice(oldCount-12);for(const t of added)t.econ.year=copy.year;
 copy.teams.forEach((t,i)=>t.league=teamLeague493(t,i));copy.teams.push(...added);
 copy.nextId=Math.max(base.nextId,...added.flatMap(t=>t.players.map(p=>p.id+1)));
 const cfg=expansionConfig490(n/2),rounds=schedule491(cfg);auditSchedule490(cfg,rounds);const order=[0,1].flatMap(l=>copy.teams.map((t,i)=>i).filter(i=>copy.teams[i].league===l));copy.schedule=rounds.map(r=>r.map(([a,b])=>[order[a],order[b]]));copy.expansionSave4111={format:1,teamCount:n};copy.last=[];
 if(!validExpansion4111(copy)||JSON.stringify(copy.history)!==JSON.stringify(w.history)||copy.club!==w.club||copy.year!==w.year||JSON.stringify(w)!==before)throw Error('拡張整合性異常');
 for(let i=0;i<oldCount;i++){const expected={...w.teams[i],league:teamLeague493(w.teams[i],i)};if(!equalArchive3010(expected,copy.teams[i]))throw Error('既存球団変化');}
 if(added.some(t=>t.players.some(p=>reserved.includes(p.id))))throw Error('過去選手ID重複');return copy;
}
function showMigration4116(){const out=$('migrationResult4116');try{if(!idle4113()||timer4113!==null)throw Error('進行・保存終了後に実行してください');const w=s,before=JSON.stringify(w),n=Number($('previewSize4110').value),copy=migrate4116(w,n);if(!validExpansion4111(JSON.parse(JSON.stringify(copy)))||s!==w||JSON.stringify(w)!==before)throw Error('復元・元データ異常');stopTrial4113();play4113=copy;$('play4113').hidden=false;drawTrial4113();out.textContent=`既存ペナント拡張試験正常：${w.teams.length}→${n}球団\n${copy.year}年 / 担当：${copy.teams[copy.club].name}\n既存選手${w.teams.reduce((a,t)=>a+t.players.length,0)}人・過去${(w.history||[]).length}年度保持\n新規${n-w.teams.length}球団・${(n-w.teams.length)*60}人 / 年間${copy.schedule.length}試合日\n既存球団・選手ID・歴史・JSON・元データ一致\n独立試験プレイに移行。通常保存なし。`; }catch(e){out.textContent='拡張試験停止：'+e.message;}}
// 4.11.7: isolated persistent checkpoint, never uses the live save database.
let checkpointBusy4117=false;
async function checkpoint4117(load){
 const out=$('checkpointResult4117');if(checkpointBusy4117)return;checkpointBusy4117=true;let db;
 try{if(!idle4113()||timer4113!==null)throw Error('進行を停止してください');
 const original=s,before=JSON.stringify(s),world=play4113;
 if(!load&&(!world||!validExpansion4111(world)))throw Error('16・20・24球団の試験を開始してください');
 db=await new Promise((resolve,reject)=>{const r=indexedDB.open('baseball-expansion-rehearsal-4117',1);r.onupgradeneeded=()=>r.result.createObjectStore('checkpoint');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});
 const read=()=>new Promise((resolve,reject)=>{const r=db.transaction('checkpoint','readonly').objectStore('checkpoint').get('trial');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 if(!load){const parts=splitArchive308(world),payload=await encode298(JSON.stringify(parts));await new Promise((resolve,reject)=>{const tx=db.transaction('checkpoint','readwrite');tx.objectStore('checkpoint').put(payload,'trial');tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('保存失敗'));});}
 const raw=await read();if(raw==null)throw Error('試験保存がありません');const restored=joinArchive308(JSON.parse(await decode298(raw)));
 if(!validExpansion4111(restored)||restored.teams.some(t=>t.w+t.l+t.d!==restored.day)||(!load&&!equalArchive3010(world,restored)))throw Error('復元整合性異常');
 if(s!==original||JSON.stringify(s)!==before||play4113!==world||!idle4113()||timer4113!==null)throw Error('処理中に進行状態が変化しました');
 if(load){withTrial4113(restored,()=>{farm245();ensureExtra();ensureGrowth();});play4113=restored;$('play4113').hidden=false;drawTrial4113();}
 out.textContent=`試験データ${load?'復元':'保存・読戻し'}正常\n${restored.year}年 / ${restored.teams.length}球団 / ${restored.day} / ${restored.schedule.length}試合日\n過去${(restored.history||[]).length}年度 / 選手${restored.teams.reduce((a,t)=>a+t.players.length,0)}人\n日程・選手ID・試合数・元データ一致\n独立DB使用。通常セーブ変更なし。`;
 }catch(e){out.textContent='試験停止：'+e.message;}finally{if(db)db.close();checkpointBusy4117=false;}
}
// 4.11.8: normal record aggregation compatibility, checked on a detached trial world.
function auditNormal4118(){const out=$('normalAudit4118');try{if(!idle4113()||timer4113!==null||checkpointBusy4117)throw Error('進行を停止してください');if(!play4113)throw Error('試験データを復元してください');const original=s,before=JSON.stringify(s),trialBefore=JSON.stringify(play4113),w=JSON.parse(trialBefore),cache=careerCache3027;const lines=[];try{withTrial4113(w,()=>{for(const z of seasons()){for(const l of [0,1])for(const kind of ['b','p']){const expected=z.teams.flatMap((t,i)=>teamLeague493(t,i)===l?t.players.filter(p=>(p.pos==='投')===(kind==='p')):[]);const rows=recordRows(String(z.year),String(l),kind);if(rows.length!==expected.length||rows.some((r,i)=>r.id!==expected[i].id||r.days!==(z.days??seasonLength493(z.teams))))throw Error(z.year+'年 リーグ・規定試合数不一致');}lines.push(z.year+'年：東西・野手投手・規定試合数一致');}for(const l of ['all','0','1'])for(const kind of ['b','p']){const expected=new Map();for(const z of seasons())for(const [i,t] of z.teams.entries())if(l==='all'||teamLeague493(t,i)===+l)for(const p of t.players)if((p.pos==='投')===(kind==='p')){const a=expected.get(p.id)||{days:0,g:0};a.days+=z.days??seasonLength493(z.teams);a.g+=p.g||0;expected.set(p.id,a);}const rows=recordRows('career',l,kind);if(rows.length!==expected.size||rows.some(r=>!expected.has(r.id)||r.days!==expected.get(r.id).days||r.g!==expected.get(r.id).g))throw Error('通算集計不一致');}lines.push('通算：全体・東西・野手投手一致');});}finally{careerCache3027=cache;}if(s!==original||JSON.stringify(s)!==before||JSON.stringify(play4113)!==trialBefore)throw Error('元データ変化');out.textContent='通常記録集計互換試験正常\n'+lines.join('\n')+'\n通常セーブ・試験データ変更なし。通常起動・保存・試合画面は未解禁。';}catch(e){out.textContent='互換試験停止：'+e.message;}}
// 4.11.9: standings and matchup membership by season, not array slices.
function rankTeams4119(teams,l){return teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i);}
function matrixTeams4119(records,selection){const year=selection==='current'?s.year:Number(selection);const source=selection==='career'?s.teams:(year===s.year?s.teams:s.history.find(z=>z.year===year)?.teams);if(source)return source.map((t,i)=>({i,name:t.name,color279:t.color279,league:teamLeague493(t,i)}));const r=records.at(-1);return (r?.names||[]).map((name,i)=>({i,name,league:r.leagues[i]}));}
function auditStand4119(){const out=$('standAudit4119');try{if(!idle4113()||timer4113!==null||checkpointBusy4117||!play4113)throw Error('試験データを復元し進行を停止してください');const original=s,before=JSON.stringify(s),trialBefore=JSON.stringify(play4113),w=JSON.parse(trialBefore),lines=[];withTrial4113(w,()=>{for(const z of seasons()){const groups=[0,1].map(l=>rankTeams4119(z.teams,l));if(groups.some(g=>g.length!==z.teams.length/2)||new Set(groups.flat().map(x=>x.i)).size!==z.teams.length)throw Error('順位表球団数異常');for(const g of groups)for(let j=1;j<g.length;j++)if(pct(g[j-1].t)<pct(g[j].t))throw Error('順位異常');const members=matrixTeams4119([],String(z.year));if(members.length!==z.teams.length||members.some(x=>x.league!==teamLeague493(z.teams[x.i],x.i)))throw Error('年度対戦表異常');lines.push(z.year+'年：東西各'+groups[0].length+'球団・順位・対戦表所属一致');}const m=magic320(w);if(m.rem.some((n,i)=>n+w.teams[i].w+w.teams[i].l+w.teams[i].d!==w.schedule.length))throw Error('残試合異常');lines.push('残試合・マジック計算正常');const sample=JSON.parse(JSON.stringify(w));sample.matchups313={};sample.leagueMatchups315={};sample.interleague310={};for(const [h,a] of sample.schedule.flat()){matchupRecord313(sample,0,h,a,{hr:3,ar:1});leagueRecord315(sample,0,h,a,{hr:3,ar:1});}for(const [key,record] of [['交流戦',sample.matchups313[sample.year]],['リーグ戦',sample.leagueMatchups315[sample.year]]]){if(!record)throw Error(key+'記録なし');for(const [pair,p] of matrixPairs314([record])){const [i,j]=pair.split(':').map(Number);if((teamLeague493(sample.teams[i],i)===teamLeague493(sample.teams[j],j))!==(key==='リーグ戦')||matrixCell314(p,false,'diff').label!==((p.rf-p.ra>0?'+':'')+(p.rf-p.ra)))throw Error(key+'対戦集計異常');}lines.push(key+'：対戦分類・得失点差一致（仮結果）');}});if(s!==original||JSON.stringify(s)!==before||JSON.stringify(play4113)!==trialBefore)throw Error('元データ変化');out.textContent='通常順位・対戦表互換試験正常\n'+lines.join('\n')+'\n元データ変更なし。過去の未集計対戦は復元しません。';}catch(e){out.textContent='互換試験停止：'+e.message;}}
// 4.11.10: shared normal regular-day engine, isolated compatibility audit.
function regularDay41110(){
 if(s.day>=s.schedule.length)return false;
 if(milestoneBeforeDay4215())return false;
 prepareDay41111();
 s.last=s.schedule[s.day].map(([h,a])=>game(h,a));s.day++;economyDay();farmDay();developDay();return true;
}
function auditPlay41110(){const out=$('playAudit41110');try{
 if(!idle4113()||timer4113!==null||checkpointBusy4117||!play4113)throw Error('試験データを復元し進行を停止してください');
 const original=s,before=JSON.stringify(s),trialBefore=JSON.stringify(play4113),w=JSON.parse(trialBefore),lines=[];
 if(w.schedule.length-w.day<8)throw Error('残り8試合日以上の試験データが必要です');
 withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();
 for(const count of [1,7]){const start=w.day;for(let i=0;i<count;i++){
 const old=w.teams.map(t=>({g:t.w+t.l+t.d,rf:t.rf,ra:t.ra}));const round=w.schedule[w.day];
 if(!regularDay41110()||w.last.length!==w.teams.length/2)throw Error('試合進行異常');
 for(const [j,[h,a]] of round.entries()){const g=w.last[j];if(g.h!==h||g.a!==a||!Number.isFinite(g.hr)||!Number.isFinite(g.ar)||w.teams[h].rf-old[h].rf!==g.hr||w.teams[a].rf-old[a].rf!==g.ar||w.teams[h].ra-old[h].ra!==g.ar||w.teams[a].ra-old[a].ra!==g.hr)throw Error('試合結果不一致');}
 if(w.teams.some((t,j)=>t.w+t.l+t.d!==old[j].g+1)||w.teams.reduce((n,t)=>n+t.w-t.l,0)!==0)throw Error('勝敗集計異常');
 }lines.push(`${count}試合日：${start}→${w.day} / 全${w.teams.length}球団・勝敗・得失点一致`);}
 if(!validExpansion4111(w))throw Error('進行後形式異常');});
 if(s!==original||JSON.stringify(s)!==before||JSON.stringify(play4113)!==trialBefore)throw Error('元データ変化');
 out.textContent='通常試合進行互換試験正常\n'+lines.join('\n')+'\n通常試合エンジン・経営・育成処理を実行。元データ変更なし。\n自動進行タイマー・観戦UI・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}}
// 4.11.11: shared observation completion and isolated asynchronous boundary audit.
function prepareDay41111(){s.teams.forEach(t=>t.players.forEach(p=>{p.fatigue=Math.max(0,(p.fatigue||0)-12);p.form=clamp((p.form||0)+rand(5)-2,-8,8)}));}
function finishWatchedDay41111(pair,g){s.last=s.schedule[s.day].map(([h,a])=>h===pair[0]&&a===pair[1]?g:game(h,a));s.day++;economyDay();farmDay();developDay();}
let auditBusy41111=false;
async function auditAuto41111(){const out=$('autoAudit41111');if(auditBusy41111)return;auditBusy41111=true;try{
 if(!idle4113()||timer4113!==null||checkpointBusy4117||!play4113)throw Error('試験データを復元し進行を停止してください');
 const original=s,before=JSON.stringify(s),trial=play4113,raw=JSON.stringify(trial),w=JSON.parse(raw),lines=[];
 if(w.schedule.length-w.day<4)throw Error('残り4試合日以上必要');
 const check=()=>{if(s!==original||JSON.stringify(s)!==before||play4113!==trial||JSON.stringify(trial)!==raw||!idle4113()||timer4113!==null)throw Error('元データまたは進行状態変化');};
 const dayCheck=()=>{if(w.last.length!==w.teams.length/2||w.teams.some(t=>t.w+t.l+t.d!==w.day)||w.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||w.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error('試合集計異常');};
 withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();prepareDay41111();const pair=w.schedule[w.day].find(g=>g.includes(w.club)),it=gameSteps(...pair);let r=it.next(),frames=0;while(!r.done){if(!r.value||!Array.isArray(r.value.runs)||++frames>3000)throw Error('観戦フレーム異常');r=it.next();}finishWatchedDay41111(pair,r.value);dayCheck();lines.push('観戦エンジン：'+frames+'フレーム / 全球団集計一致');});
 const start=w.day;for(let i=0;i<3;i++){await new Promise(resolve=>setTimeout(resolve,60));check();withTrial4113(w,()=>{if(!regularDay41110())throw Error('自動進行異常');dayCheck();});}lines.push('非同期進行：'+start+'→'+w.day+' / 3試合日一致');
 let fired=false;const token=setTimeout(()=>{fired=true;},30);clearTimeout(token);await new Promise(resolve=>setTimeout(resolve,60));if(fired)throw Error('停止異常');lines.push('タイマー取消正常');check();if(!validExpansion4111(w))throw Error('進行後形式異常');
 out.textContent='通常観戦・非同期進行互換試験正常\n'+lines.join('\n')+'\n元データ変更なし。通常オート制御・観戦画面操作・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{auditBusy41111=false;}}
// 4.11.12: exercise actual watch controls and auto start/stop on a detached world.
function auditControls41112(){const out=$('controlsAudit41112');try{
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||deferredRender2920)throw Error('試験データを復元し進行を停止してください');
 const original=s,raw=JSON.stringify(s),trial=play4113,trialRaw=JSON.stringify(trial),w=JSON.parse(trialRaw),lines=[];
 if(w.schedule.length-w.day<3)throw Error('残り3試合日以上必要');
 const oldRender=render,oldSave=save,oldTab=currentTab,oldResults=$('results').innerHTML,oldClass=document.body.className,oldPrefs={...audioPrefs460},oldMode=voiceMode461,oldVisual=lastVisual247,oldError=autoError156,oldAutoMode=mode222;
 const controls=[...document.querySelectorAll('#mainControls41931 button, #guide4190 button, #club,#restore,#tabs button')].map(e=>[e,e.disabled]);
 let saves=0;
 try{render=()=>{};save=()=>{saves++;};Object.assign(audioPrefs460,{voice:false,effects:false,crowd:false});
 withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;
 if(w.day===0)regularDay41110();const day=w.day;
 watchStart();if(!live||currentTab!==1||!$('results').querySelector('.score'))throw Error('観戦画面開始異常');
 const button=(label)=>{const b=[...$('results').querySelectorAll('button')].find(x=>x.textContent.trim()===label);if(!b)throw Error('観戦ボタンなし：'+label);return b;};
 button('次のプレー').click();if(!live)throw Error('観戦送り異常');
 button('高速').click();if(timer===null)throw Error('観戦タイマー開始異常');button('一時停止').click();if(timer!==null)throw Error('観戦タイマー停止異常');
 button('結果へ').click();if(live||w.day!==day+1||w.last.length!==w.teams.length/2||w.teams.some(t=>t.w+t.l+t.d!==w.day))throw Error('観戦終了集計異常');
 lines.push('通常観戦：開始・次のプレー・高速・一時停止・結果へ正常');
 mode222='season';start156();if(auto156===null||$('stopDock351').hidden)throw Error('通常オート開始異常');$('stopButton351').click();if(auto156!==null||!$('stopDock351').hidden)throw Error('通常オート停止異常');
 lines.push('通常オート：開始・停止ボタン正常（即時停止）');
 if(!validExpansion4111(w)||saves<1)throw Error('保存呼出または形式異常');});
 }finally{stopWatch();if(auto156!==null)stop156();live=null;replay=null;render=oldRender;save=oldSave;Object.assign(audioPrefs460,oldPrefs);voiceMode461=oldMode;lastVisual247=oldVisual;autoError156=oldError;mode222=oldAutoMode;tab(oldTab);$('results').innerHTML=oldResults;document.body.className=oldClass;for(const [e,d] of controls)e.disabled=d;}
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==trialRaw)throw Error('元データ変化');
 out.textContent='通常オート・観戦操作互換試験正常\n'+lines.join('\n')+'\n保存呼出確認（書込なし）。元データ変更なし。\n通常オートの実時間連続進行・通常保存・音声は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}}
// 4.11.13: real normal-auto timer, scoped to a detached world on each callback.
let autoScope41113=null, busy41113=false;
async function auditTimed41113(){
 const out=$('timedAudit41113');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||deferredRender2920||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;
 const original=s, raw=JSON.stringify(s), trial=play4113, trialRaw=JSON.stringify(trial), w=JSON.parse(trialRaw);
 const oldMode=mode222,oldError=autoError156,oldClass=document.body.className,oldLastError=lastError2959;
 const main=document.querySelector('main'),oldInert=main.inert, oldDock=$('stopDock351').hidden;
 const oldRender=render,oldSave=save,oldPersist=persist271;let saves=0, failure=null, days=[];
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{
 if(w.schedule.length-w.day<5)throw Error('残り5試合日以上必要');
 main.inert=true;out.textContent='実時間オート試験中…（数秒）';
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;if(w.day===0)regularDay41110();settings234().speed='normal';});
 const start=w.day;mode222='season';
 autoScope41113=fn=>{try{scoped(fn);if(autoError156)throw Error(autoError156);if(w.day!==start+days.length+1)throw Error('進行日数異常');if(w.last.length!==w.teams.length/2||w.teams.some(t=>t.w+t.l+t.d!==w.day)||w.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||w.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error('全球団集計異常');days.push(w.day);if(days.length===3)stop156();}catch(e){failure=e;stop156();}};
 scoped(()=>start156());if(auto156===null)throw Error('開始異常');
 const deadline=performance.now()+30000;while(auto156!==null&&performance.now()<deadline)await pause(50);
 if(failure)throw failure;if(days.length!==3||auto156!==null)throw Error('連続進行未完了または手動停止');
 await pause(750);if(w.day!==start+3||auto156!==null||saves<3)throw Error('停止後進行または保存呼出異常');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==trialRaw||!validExpansion4111(w))throw Error('元データまたは形式異常');
 out.textContent=`通常オート実時間連続進行試験正常\n通常タイマー：${start}→${w.day} / 3試合日\n全${w.teams.length}球団・勝敗・得失点一致\n停止後750ms進行なし / 保存呼出${saves}回（書込なし）\n元データ変更なし。通常保存・音声・シーズン境界は未検証。`;
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{if(auto156!==null)stop156();autoScope41113=null;mode222=oldMode;autoError156=oldError;lastError2959=oldLastError;main.inert=oldInert;document.body.className=oldClass;$('stopDock351').hidden=oldDock;busy41113=false;}
}
async function auditBoundary41114(){
 const out=$('boundaryAudit41114');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||deferredRender2920||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;
 const original=s, raw=JSON.stringify(s), trial=play4113, trialRaw=JSON.stringify(trial), w=JSON.parse(trialRaw);
 const oldMode=mode222,oldError=autoError156,oldClass=document.body.className,oldLastError=lastError2959;
 const main=document.querySelector('main'),oldInert=main.inert, oldDock=$('stopDock351').hidden;
 const oldRender=render,oldSave=save,oldPersist=persist271;let saves=0, failure=null, days=[];
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{
 if(w.schedule.length-w.day<2)throw Error('残り2試合日以上必要');
 main.inert=true;out.textContent='最終2試合日まで準備進行中…（時間がかかる場合があります）';
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;while(w.day<w.schedule.length-2){if(!regularDay41110())throw Error("準備進行異常");}settings234().speed='normal';});
 const start=w.day, end=w.schedule.length, stage=w.offStage, year=w.year;mode222='season';
 autoScope41113=fn=>{try{scoped(fn);if(autoError156)throw Error(autoError156);if(days.length===2){if(w.day!==end||auto156!==null||w.offStage!==stage||w.year!==year)throw Error('自然停止異常');return;}if(w.day!==start+days.length+1)throw Error('進行日数異常');if(w.last.length!==w.teams.length/2||w.teams.some(t=>t.w+t.l+t.d!==w.day)||w.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||w.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error('全球団集計異常');days.push(w.day);}catch(e){failure=e;stop156();}};
 scoped(()=>start156());if(auto156===null)throw Error('開始異常');
 const deadline=performance.now()+30000;while(auto156!==null&&performance.now()<deadline)await pause(50);
 if(failure)throw failure;if(days.length!==2||auto156!==null)throw Error('連続進行未完了または手動停止');
 await pause(750);if(w.day!==end||auto156!==null||saves!==2)throw Error('停止後進行または保存呼出異常');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==trialRaw||!validExpansion4111(w))throw Error('元データまたは形式異常');
 out.textContent=`通常シーズン境界・自動停止互換試験正常\n通常タイマー：${start}→${w.day} / 最終2試合日・自然停止\n全${w.teams.length}球団・勝敗・得失点一致\n停止後750ms進行なし / 保存呼出${saves}回（書込なし）\n元データ変更なし。通常保存・音声・ポストシーズン進行は未検証。`;
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{if(auto156!==null)stop156();autoScope41113=null;mode222=oldMode;autoError156=oldError;lastError2959=oldLastError;main.inert=oldInert;document.body.className=oldClass;$('stopDock351').hidden=oldDock;busy41113=false;}
}
async function auditPost41115(){
 const out=$('postAudit41115');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 if(!validExpansion4111(w))throw Error('形式異常');out.textContent='通常ポストシーズン・オフ開始互換試験正常\nCS：東西上位3球団一致・突破確定\n日本一：'+w.teams[j.winner].name+' / '+j.w.join('－')+'\n通常成績保持 / 秋季キャンプ・引退段階開始\n新人候補 '+w.draft.pool.length+'人 / 保存呼出 '+saves+'回（書込なし）';});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。契約・指名・翌年度更新・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}
async function auditContract41116(){
 const out=$('contractAudit41116');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 const own=w.teams[w.club], slots=w.draft.slots.slice(), ownSlots=slots.filter(x=>x.team===w.club);let accepted=0;
 for(const x of ownSlots){if(!w.retireDecisions[x.id])retireChoice(x.id,false);if(w.retireDecisions[x.id]==='引退了承')accepted++;}
 const expected=slots.filter(x=>w.retireDecisions[x.id]!=='現役続行');offNext();if(w.offStage!==2||JSON.stringify(w.draft.slots)!==JSON.stringify(expected))throw Error('引退判定異常');
 const eligible=own.players.filter(p=>!expected.some(x=>x.id===p.id)&&p.contract<=1&&p.renewed!==w.year);const p=eligible[0];if(!p)throw Error('更改対象なし');
 const oldPrompt=window.prompt,oldAlert=window.alert;let alerts=[],answers=[];const before=JSON.stringify(p);try{window.prompt=()=>answers.shift()??null;window.alert=m=>alerts.push(m);answers=['1','2'];renew154(p.id);if(!alerts.length||JSON.stringify(p)!==before)throw Error('契約拒否異常');alerts=[];const offer=Math.ceil(salaryTarget(p)*2);answers=[String(offer),'2'];renew154(p.id);if(alerts.length||p.salary!==offer||p.contract!==2||p.renewed!==w.year||p.manualRenew254!==w.year)throw Error('契約成立異常');}finally{window.prompt=oldPrompt;window.alert=oldAlert;}
 const protectedPlayers=own.players.filter(q=>q.contract>1).map(q=>[q.id,q.salary,q.contract]);offNext();if(w.offStage!==3)throw Error('ドラフト段階移行異常');if(protectedPlayers.some(([id,salary,contract])=>!own.players.some(q=>q.id===id&&q.salary===salary&&q.contract===contract)))throw Error('複数年契約変化');
 if(!validExpansion4111(w))throw Error('形式異常');out.textContent=`通常引退・契約更改互換試験正常\n全球団引退予定 ${expected.length}人 / 自球団了承 ${accepted}人\n契約拒否・再交渉・2年契約成立\n複数年契約保持 ${protectedPlayers.length}人 / ドラフト段階移行\n保存呼出 ${saves}回（書込なし）`;});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。引退選手の実際の除籍・CPU自動更改・指名・翌年度更新・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}
async function auditDraft41117(){
 const out=$('draftAudit41117');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 const own=w.teams[w.club], slots=w.draft.slots.slice(), ownSlots=slots.filter(x=>x.team===w.club);let accepted=0;
 for(const x of ownSlots){if(!w.retireDecisions[x.id])retireChoice(x.id,false);if(w.retireDecisions[x.id]==='引退了承')accepted++;}
 const expected=slots.filter(x=>w.retireDecisions[x.id]!=='現役続行');offNext();if(w.offStage!==2||JSON.stringify(w.draft.slots)!==JSON.stringify(expected))throw Error('引退判定異常');
 offNext();if(w.offStage!==3)throw Error('ドラフト段階移行異常');
 setup32();const d=w.draft,order=d.order32.slice();if(order.length!==w.teams.length||new Set(order).size!==w.teams.length||order.some(i=>!w.teams[i]))throw Error('指名順異常');
 if(expected.some(x=>w.teams[x.team].players.some(p=>p.id===x.id)))throw Error('引退選手除籍異常');
 const beforeIds=new Set(w.teams.flatMap(t=>t.players.map(p=>p.id))), poolIds=new Set(d.pool.map(p=>p.id));let steps=0,draws=0;
 while(w.offStage===3&&steps++<w.teams.length*15){if(d.lottery233?.wait245){resolve245();draws++;continue;}const i=d.lottery233?.repick254?w.club:current32();let id;if(i===w.club){id=d.pool.find(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i))?.id??-1;}const ok=step32(id);if(!ok&&!d.lottery233?.wait245)throw Error('指名進行停止：'+i);}
 if(w.offStage!==4)throw Error('ドラフト未完了');const picks=d.log32.filter(e=>e.result==='指名'),ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||new Set(picks.map(e=>e.id)).size!==picks.length)throw Error('選手ID重複');
 for(const e of picks){const p=w.teams[e.team].players.find(p=>p.id===e.id);if(!p||!poolIds.has(e.id)||beforeIds.has(e.id)||p.proEntry!==w.year+1)throw Error('新人所属・入団年異常：'+e.id);}
 if(!picks.length||w.teams.some(t=>t.players.length>70)||!w.draftHistory32?.some(h=>h.year===w.year)||!validExpansion4111(w))throw Error('指名結果・履歴異常');
 out.textContent=`通常新人ドラフト互換試験正常\n指名順：全${order.length}球団・重複なし\n引退選手除籍 ${expected.length}人\n新人入団 ${picks.length}人 / 抽選処理 ${draws}回\n選手ID・所属・入団年・指名履歴正常\nFA段階移行 / 保存呼出 ${saves}回（書込なし）`;});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。CPU自動更改・FA・現役ドラフト・翌年度更新・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}
async function auditMarket41118(){
 const out=$('marketAudit41118');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 const own=w.teams[w.club], slots=w.draft.slots.slice(), ownSlots=slots.filter(x=>x.team===w.club);let accepted=0;
 for(const x of ownSlots){if(!w.retireDecisions[x.id])retireChoice(x.id,false);if(w.retireDecisions[x.id]==='引退了承')accepted++;}
 const expected=slots.filter(x=>w.retireDecisions[x.id]!=='現役続行');offNext();if(w.offStage!==2||JSON.stringify(w.draft.slots)!==JSON.stringify(expected))throw Error('引退判定異常');
 offNext();if(w.offStage!==3)throw Error('ドラフト段階移行異常');
 setup32();const d=w.draft,order=d.order32.slice();if(order.length!==w.teams.length||new Set(order).size!==w.teams.length||order.some(i=>!w.teams[i]))throw Error('指名順異常');
 if(expected.some(x=>w.teams[x.team].players.some(p=>p.id===x.id)))throw Error('引退選手除籍異常');
 const beforeIds=new Set(w.teams.flatMap(t=>t.players.map(p=>p.id))), poolIds=new Set(d.pool.map(p=>p.id));let steps=0,draws=0;
 while(w.offStage===3&&steps++<w.teams.length*15){if(d.lottery233?.wait245){resolve245();draws++;continue;}const i=d.lottery233?.repick254?w.club:current32();let id;if(i===w.club){id=d.pool.find(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i))?.id??-1;}const ok=step32(id);if(!ok&&!d.lottery233?.wait245)throw Error('指名進行停止：'+i);}
 if(w.offStage!==4)throw Error('ドラフト未完了');const picks=d.log32.filter(e=>e.result==='指名'),ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||new Set(picks.map(e=>e.id)).size!==picks.length)throw Error('選手ID重複');
 for(const e of picks){const p=w.teams[e.team].players.find(p=>p.id===e.id);if(!p||!poolIds.has(e.id)||beforeIds.has(e.id)||p.proEntry!==w.year+1)throw Error('新人所属・入団年異常：'+e.id);}
 if(!picks.length||w.teams.some(t=>t.players.length>70)||!w.draftHistory32?.some(h=>h.year===w.year)||!validExpansion4111(w))throw Error('指名結果・履歴異常');
 const oldPrompt=window.prompt,oldConfirm=window.confirm,oldAlert=window.alert;let alerts=[],answers=[];
 try{window.prompt=()=>answers.shift()??null;window.confirm=()=>true;window.alert=m=>alerts.push(m);
 faPrepare();if(w.faYear!==w.year)throw Error('FA市場開始異常');const market=state277();const declared=w.faPool.length;
 const candidate=w.faPool.find(f=>f.team!==w.club&&w.teams[w.club].players.length<70&&market.entries[f.id]?.status277==='open');let offered=0;
 if(candidate){const p=w.teams[candidate.team].players.find(p=>p.id===candidate.id);answers=[String(Math.min(50000,Math.ceil(p.salary*1.5))),'3'];faBid(p.id);if(market.entries[p.id].own?.years!==3)throw Error('FA条件提示異常');offered=1;}
 const owners=new Map(w.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i])));for(let i=0;i<2&&w.faDone!==w.year;i++)faFinish();if(w.faDone!==w.year||market.results277.length!==2||Object.values(market.entries).some(q=>q.status277==='open'))throw Error('FA市場終了異常');
 const moved=w.teams.flatMap((t,i)=>t.players.filter(p=>owners.has(p.id)&&owners.get(p.id)!==i));if(moved.some(p=>p.renewed!==w.year||p.contract<1))throw Error('FA移籍契約異常');
 const ownTeam=w.teams[w.club];const free=(w.freeAgents||[]).find(p=>freeAllowed2933(p,ownTeam)&&ownTeam.players.length<70);let signed=0;
 if(free){signFree(free.id);if(!ownTeam.players.some(p=>p.id===free.id&&p.contract===1&&p.renewed===w.year)||w.freeAgents.some(p=>p.id===free.id))throw Error('自由契約獲得異常');signed=1;}
 const activeIds=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(activeIds).size!==activeIds.length||(w.freeAgents||[]).some(p=>activeIds.includes(p.id))||!validExpansion4111(w))throw Error('市場終了後の選手形式異常');
 offNext();if(w.offStage!==6)throw Error('補強段階終了異常：'+w.offStage);
 out.textContent=`通常FA・自由契約互換試験正常\nFA宣言 ${declared}人 / 条件提示 ${offered}件\nFA交渉2回・市場終了 / 移籍 ${moved.length}人\n自由契約獲得 ${signed}件\n選手ID・契約・所属重複なし / 次段階 ${w.offStage}\n保存呼出 ${saves}回（書込なし）\n0件の操作は未確認。`;
 }finally{window.prompt=oldPrompt;window.confirm=oldConfirm;window.alert=oldAlert;}});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。CPU自動更改・現役ドラフト・翌年度更新・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}
async function auditActive41119(){
 const out=$('activeAudit41119');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 const own=w.teams[w.club], slots=w.draft.slots.slice(), ownSlots=slots.filter(x=>x.team===w.club);let accepted=0;
 for(const x of ownSlots){if(!w.retireDecisions[x.id])retireChoice(x.id,false);if(w.retireDecisions[x.id]==='引退了承')accepted++;}
 const expected=slots.filter(x=>w.retireDecisions[x.id]!=='現役続行');offNext();if(w.offStage!==2||JSON.stringify(w.draft.slots)!==JSON.stringify(expected))throw Error('引退判定異常');
 offNext();if(w.offStage!==3)throw Error('ドラフト段階移行異常');
 setup32();const d=w.draft,order=d.order32.slice();if(order.length!==w.teams.length||new Set(order).size!==w.teams.length||order.some(i=>!w.teams[i]))throw Error('指名順異常');
 if(expected.some(x=>w.teams[x.team].players.some(p=>p.id===x.id)))throw Error('引退選手除籍異常');
 const beforeIds=new Set(w.teams.flatMap(t=>t.players.map(p=>p.id))), poolIds=new Set(d.pool.map(p=>p.id));let steps=0,draws=0;
 while(w.offStage===3&&steps++<w.teams.length*15){if(d.lottery233?.wait245){resolve245();draws++;continue;}const i=d.lottery233?.repick254?w.club:current32();let id;if(i===w.club){id=d.pool.find(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i))?.id??-1;}const ok=step32(id);if(!ok&&!d.lottery233?.wait245)throw Error('指名進行停止：'+i);}
 if(w.offStage!==4)throw Error('ドラフト未完了');const picks=d.log32.filter(e=>e.result==='指名'),ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||new Set(picks.map(e=>e.id)).size!==picks.length)throw Error('選手ID重複');
 for(const e of picks){const p=w.teams[e.team].players.find(p=>p.id===e.id);if(!p||!poolIds.has(e.id)||beforeIds.has(e.id)||p.proEntry!==w.year+1)throw Error('新人所属・入団年異常：'+e.id);}
 if(!picks.length||w.teams.some(t=>t.players.length>70)||!w.draftHistory32?.some(h=>h.year===w.year)||!validExpansion4111(w))throw Error('指名結果・履歴異常');
 const oldPrompt=window.prompt,oldConfirm=window.confirm,oldAlert=window.alert;let alerts=[],answers=[];
 try{window.prompt=()=>answers.shift()??null;window.confirm=()=>true;window.alert=m=>alerts.push(m);
 faPrepare();if(w.faYear!==w.year)throw Error('FA市場開始異常');const market=state277();const declared=w.faPool.length;
 const candidate=w.faPool.find(f=>f.team!==w.club&&w.teams[w.club].players.length<70&&market.entries[f.id]?.status277==='open');let offered=0;
 if(candidate){const p=w.teams[candidate.team].players.find(p=>p.id===candidate.id);answers=[String(Math.min(50000,Math.ceil(p.salary*1.5))),'3'];faBid(p.id);if(market.entries[p.id].own?.years!==3)throw Error('FA条件提示異常');offered=1;}
 const owners=new Map(w.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i])));for(let i=0;i<2&&w.faDone!==w.year;i++)faFinish();if(w.faDone!==w.year||market.results277.length!==2||Object.values(market.entries).some(q=>q.status277==='open'))throw Error('FA市場終了異常');
 const moved=w.teams.flatMap((t,i)=>t.players.filter(p=>owners.has(p.id)&&owners.get(p.id)!==i));if(moved.some(p=>p.renewed!==w.year||p.contract<1))throw Error('FA移籍契約異常');
 const ownTeam=w.teams[w.club];const free=(w.freeAgents||[]).find(p=>freeAllowed2933(p,ownTeam)&&ownTeam.players.length<70);let signed=0;
 if(free){signFree(free.id);if(!ownTeam.players.some(p=>p.id===free.id&&p.contract===1&&p.renewed===w.year)||w.freeAgents.some(p=>p.id===free.id))throw Error('自由契約獲得異常');signed=1;}
 const activeIds=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(activeIds).size!==activeIds.length||(w.freeAgents||[]).some(p=>activeIds.includes(p.id))||!validExpansion4111(w))throw Error('市場終了後の選手形式異常');
 offNext();if(w.offStage!==6)throw Error('補強段階終了異常：'+w.offStage);
 const roster=JSON.stringify(w.teams.map(t=>t.players)),history=JSON.stringify(w.draft.a33??null),activeYear=w.activeYear;
 // Current normal mode intentionally skips the retired legacy active-draft stage.
 w.offStage=5;offNext();if(w.offStage!==6||JSON.stringify(w.teams.map(t=>t.players))!==roster||JSON.stringify(w.draft.a33??null)!==history||w.activeYear!==activeYear)throw Error('旧現役ドラフト段階の移行異常');
 // A legacy save with completed moves must retain those records on transition.
 const prior=w.draft.a33;const sample={phase:'done',moves:[{from:0,to:1,id:w.teams[1].players[0].id,name:w.teams[1].players[0].name}]};w.draft.a33=sample;w.activeYear=w.year;w.offStage=5;const legacy=JSON.stringify(sample);offNext();if(w.offStage!==6||JSON.stringify(w.draft.a33)!==legacy||w.activeYear!==w.year||JSON.stringify(w.teams.map(t=>t.players))!==roster)throw Error('旧完了履歴保持異常');if(prior===undefined)delete w.draft.a33;else w.draft.a33=prior;if(activeYear===undefined)delete w.activeYear;else w.activeYear=activeYear;
 if(!validExpansion4111(w))throw Error('形式異常');
 out.textContent=`通常現役ドラフト関連互換試験正常\n全${w.teams.length}球団 / 通常補強終了→来季準備（段階6）\n旧段階5→6移行正常 / 選手所属・契約変更なし\n旧完了履歴保持（仮履歴）正常\n保存呼出 ${saves}回（書込なし）\n現行通常版では現役ドラフトは無効。実際の指名・移籍は未検証。`;
 }finally{window.prompt=oldPrompt;window.confirm=oldConfirm;window.alert=oldAlert;}});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。CPU自動更改・翌年度更新・通常保存は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}
async function auditYear41120(){
 const out=$('yearAudit41120');if(busy41113)return;
 if(!idle4113()||timer4113!==null||checkpointBusy4117||auditBusy41111||!play4113||replay||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 busy41113=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert,oldRender=render,oldSave=save,oldPersist=persist271;let saves=0;
 function scoped(fn){return withTrial4113(w,()=>{render=()=>{};save=()=>{saves++;};persist271=()=>{throw Error('試験中の保存書込を遮断');};try{return fn();}finally{render=oldRender;save=oldSave;persist271=oldPersist;}});}
 try{main.inert=true;if(w.offStage)throw Error('レギュラーシーズンの試験データが必要');
 scoped(()=>{farm245();ensureExtra();ensureGrowth();sync221();w.clubLocked=true;});
 while(w.day<w.schedule.length){scoped(()=>{for(let i=0;i<7&&w.day<w.schedule.length;i++)if(!regularDay41110())throw Error('準備進行異常');});out.textContent='準備進行：'+w.day+'/'+w.schedule.length;await new Promise(r=>setTimeout(r,0));}
 const stats=JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])]));
 scoped(()=>{const c=csInit330(w);for(const l of [0,1]){const expected=w.teams.map((t,i)=>({t,i})).filter(x=>teamLeague493(x.t,x.i)===l).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).slice(0,3).map(x=>x.i);if(JSON.stringify(c.series.find(q=>q.league===l)?.seeds)!==JSON.stringify(expected))throw Error('CS出場球団不一致：リーグ'+l+' / 期待 '+expected.join(',')+' / 実際 '+(c.series.find(q=>q.league===l)?.seeds||[]).join(','));}
 for(let i=0;i<5&&!postDone340(w);i++)csAdvance330(true);if(!postDone340(w))throw Error('日本シリーズ未完了');const j=c.japan340;if(j.ids.some((id,i)=>id!==c.series[i].winner)||!j.ids.includes(j.winner)||Math.max(...j.w)!==4)throw Error('日本シリーズ集計異常');
 if(stats!==JSON.stringify(w.teams.map(t=>[t.w,t.l,t.d,t.rf,t.ra,t.players.map(p=>[p.id,...statKeys.map(k=>p[k])])])))throw Error('通常成績変化');
 campApply421('autumn');offStart();if(w.offStage!==1||!w.draft||!w.marketSnapshot||!campDone421('autumn'))throw Error('オフ開始異常');
 const own=w.teams[w.club], slots=w.draft.slots.slice(), ownSlots=slots.filter(x=>x.team===w.club);let accepted=0;
 for(const x of ownSlots){if(!w.retireDecisions[x.id])retireChoice(x.id,false);if(w.retireDecisions[x.id]==='引退了承')accepted++;}
 const expected=slots.filter(x=>w.retireDecisions[x.id]!=='現役続行');offNext();if(w.offStage!==2||JSON.stringify(w.draft.slots)!==JSON.stringify(expected))throw Error('引退判定異常');
 offNext();if(w.offStage!==3)throw Error('ドラフト段階移行異常');
 setup32();const d=w.draft,order=d.order32.slice();if(order.length!==w.teams.length||new Set(order).size!==w.teams.length||order.some(i=>!w.teams[i]))throw Error('指名順異常');
 if(expected.some(x=>w.teams[x.team].players.some(p=>p.id===x.id)))throw Error('引退選手除籍異常');
 const beforeIds=new Set(w.teams.flatMap(t=>t.players.map(p=>p.id))), poolIds=new Set(d.pool.map(p=>p.id));let steps=0,draws=0;
 while(w.offStage===3&&steps++<w.teams.length*15){if(d.lottery233?.wait245){resolve245();draws++;continue;}const i=d.lottery233?.repick254?w.club:current32();let id;if(i===w.club){id=d.pool.find(p=>!d.used.includes(p.id)&&(p.privateClub155==null||p.privateClub155===i))?.id??-1;}const ok=step32(id);if(!ok&&!d.lottery233?.wait245)throw Error('指名進行停止：'+i);}
 if(w.offStage!==4)throw Error('ドラフト未完了');const picks=d.log32.filter(e=>e.result==='指名'),ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||new Set(picks.map(e=>e.id)).size!==picks.length)throw Error('選手ID重複');
 for(const e of picks){const p=w.teams[e.team].players.find(p=>p.id===e.id);if(!p||!poolIds.has(e.id)||beforeIds.has(e.id)||p.proEntry!==w.year+1)throw Error('新人所属・入団年異常：'+e.id);}
 if(!picks.length||w.teams.some(t=>t.players.length>70)||!w.draftHistory32?.some(h=>h.year===w.year)||!validExpansion4111(w))throw Error('指名結果・履歴異常');
 const oldPrompt=window.prompt,oldConfirm=window.confirm,oldAlert=window.alert;let alerts=[],answers=[];
 try{window.prompt=()=>answers.shift()??null;window.confirm=()=>true;window.alert=m=>alerts.push(m);
 faPrepare();if(w.faYear!==w.year)throw Error('FA市場開始異常');const market=state277();const declared=w.faPool.length;
 const candidate=w.faPool.find(f=>f.team!==w.club&&w.teams[w.club].players.length<70&&market.entries[f.id]?.status277==='open');let offered=0;
 if(candidate){const p=w.teams[candidate.team].players.find(p=>p.id===candidate.id);answers=[String(Math.min(50000,Math.ceil(p.salary*1.5))),'3'];faBid(p.id);if(market.entries[p.id].own?.years!==3)throw Error('FA条件提示異常');offered=1;}
 const owners=new Map(w.teams.flatMap((t,i)=>t.players.map(p=>[p.id,i])));for(let i=0;i<2&&w.faDone!==w.year;i++)faFinish();if(w.faDone!==w.year||market.results277.length!==2||Object.values(market.entries).some(q=>q.status277==='open'))throw Error('FA市場終了異常');
 const moved=w.teams.flatMap((t,i)=>t.players.filter(p=>owners.has(p.id)&&owners.get(p.id)!==i));if(moved.some(p=>p.renewed!==w.year||p.contract<1))throw Error('FA移籍契約異常');
 const ownTeam=w.teams[w.club];const free=(w.freeAgents||[]).find(p=>freeAllowed2933(p,ownTeam)&&ownTeam.players.length<70);let signed=0;
 if(free){signFree(free.id);if(!ownTeam.players.some(p=>p.id===free.id&&p.contract===1&&p.renewed===w.year)||w.freeAgents.some(p=>p.id===free.id))throw Error('自由契約獲得異常');signed=1;}
 const activeIds=w.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(activeIds).size!==activeIds.length||(w.freeAgents||[]).some(p=>activeIds.includes(p.id))||!validExpansion4111(w))throw Error('市場終了後の選手形式異常');
 offNext();if(w.offStage!==6)throw Error('補強段階終了異常：'+w.offStage);
 const year=w.year,club=w.club,n=w.teams.length,prior=JSON.stringify(w.history),snapshot=JSON.stringify(w.marketSnapshot),names=JSON.stringify(w.teams.map(t=>t.name));
 const oldPlayers=new Map(w.teams.flatMap(t=>t.players.map(p=>[p.id,p.age]))),rookies=new Set(d.used||[]);const oldSchedule=schedule;
 // Normal year transition must generate a schedule matching the current league membership.
 try{nextYear();}finally{schedule=oldSchedule;}
 if(w.year!==year+1||w.day!==0||w.offStage||w.club!==club||JSON.stringify(w.teams.map(t=>t.name))!==names)throw Error('翌年度基本情報異常');
 if(!validExpansion4111(w))throw Error('翌年度日程・選手形式異常');
 if(JSON.stringify(w.history.slice(0,-1))!==prior||w.history.at(-1)?.year!==year||JSON.stringify(w.history.at(-1)?.teams)!==snapshot)throw Error('年度履歴異常');
 for(const t of w.teams){if([t.w,t.l,t.d,t.rf,t.ra].some(v=>v!==0))throw Error('球団成績初期化異常');for(const p of t.players){if(statKeys.some(k=>p[k]!==0))throw Error('個人成績初期化異常');if(oldPlayers.has(p.id)&&p.age!==oldPlayers.get(p.id)+(rookies.has(p.id)?0:1))throw Error('年齢更新異常');}}
 out.textContent=`通常翌年度更新互換試験正常\n${year}→${w.year}年 / 全${n}球団 / ${w.schedule.length}試合日\n年度履歴保持・担当球団保持\n選手ID・年齢・球団個人成績初期化正常\n保存呼出 ${saves}回（書込なし）`;
 }finally{window.prompt=oldPrompt;window.confirm=oldConfirm;window.alert=oldAlert;}});
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent+='\n元データ変更なし。通常保存・翌年開幕試合は未検証。';
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{main.inert=inert;busy41113=false;}
}

// startup deferred to end
// 4.11.21: real annual storage roundtrip in a dedicated database, never the live DB.
async function auditStorage41121(){
 const out=$('storageAudit41121');if(busy41113||checkpointBusy4117)return;
 if(!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)){out.textContent='拡張試験データを復元し進行を停止してください';return;}
 busy41113=true;checkpointBusy4117=true;const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),main=document.querySelector('main'),inert=main.inert;const recovered=recoveredPrimary3014,status=deltaStatus3015;let db;
 try{main.inert=true;out.textContent='年度別保存試験中…';
 db=await new Promise((resolve,reject)=>{const r=indexedDB.open('baseball-normal-storage-audit-41121',1);r.onupgradeneeded=()=>r.result.createObjectStore('world');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});
 await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite');tx.objectStore('world').clear();tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error||Error('初期化失敗'));});
 const w=JSON.parse(traw);w.savedAt271=Date.now();recoveredPrimary3014=false;
 await saveAnnual3016(JSON.stringify(w),db,validExpansion4111);
 const first=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(w,first))throw Error('初回保存不一致');
 const previous=JSON.parse(JSON.stringify(w));w.savedAt271++;
 await saveAnnual3016(JSON.stringify(w),db,validExpansion4111);
 const second=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(w,second))throw Error('再保存不一致');
 const prevRecord=await getArchiveRecord3015(db,'standalone3014-previous');if(!equalArchive3010(previous,await unpackAnnual3016(prevRecord,db,validExpansion4111)))throw Error('前回保存不一致');
 const backup=JSON.parse(await new Blob([JSON.stringify(second)],{type:'application/json'}).text());if(!validExpansion4111(backup)||!equalArchive3010(second,backup))throw Error('JSON不一致');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');
 out.textContent=`通常年度別保存互換試験正常\n${w.year}年 / 全${w.teams.length}球団 / 過去${(w.history||[]).length}年度\n年度別DB実書込・読戻し一致 / 再保存一致\n前回保存保持 / JSONバックアップ形式一致\n独立DB使用・元データ変更なし。通常起動・実ファイル復元・通常自動保存は未解禁。`;
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{if(db)db.close();recoveredPrimary3014=recovered;deltaStatus3015=status;main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}

// 4.11.22: exercise the real autosave queue against an isolated annual DB.
async function auditAutoSave41122(){
 const out=$('autoSaveAudit41122');if(busy41113||checkpointBusy4117)return;
 if(!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)||blocked271||saveFailed291){out.textContent='試験データを復元し進行を停止してください';return;}
 const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert;
 if(w.offStage||w.schedule.length-w.day<3){out.textContent='残り3試合日以上の試験データが必要です';return;}
 const old={write:write271,stamp:stamp271,failed:saveFailed291,recovered:recoveredPrimary3014,delta:deltaStatus3015,status:status271,fail:fail291,db:db271,archive:archive2964};let db,err=null,writes=0,requests=0;
 const open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('baseball-normal-autosave-audit-41122',1);r.onupgradeneeded=()=>r.result.createObjectStore('world');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});
 const wait=async()=>{while(saveBusy291||saveJob291)await new Promise(r=>setTimeout(r,25));if(err||saveFailed291)throw Error(err||'自動保存失敗');};
 function request(){withTrial4113(w,()=>{const previous=db271;db271=db;try{persistStorage307();requests++;}finally{db271=previous;}});}
 function step(){withTrial4113(w,()=>{if(!regularDay41110())throw Error('試合進行異常');});}
 busy41113=true;checkpointBusy4117=true;
 try{main.inert=true;out.textContent='自動保存試験中…';db=await open();await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite');tx.objectStore('world').clear();tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error||Error('DB初期化失敗'));});
 recoveredPrimary3014=false;status271=()=>{};fail291=m=>{saveFailed291=true;err=m;};write271=async raw=>{await saveAnnual3016(raw,db,validExpansion4111);writes++;};
 withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();});const start=w.day;
 step();request();await wait();const first=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(w,first))throw Error('初回自動保存不一致');
 step();request();step();request();await wait();const expected=JSON.parse(JSON.stringify(w));if(writes!==3||requests!==3)throw Error('保存キュー処理回数異常');
 db.close();db=null;db=await open();const restored=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(expected,restored)||restored.day!==start+3)throw Error('DB再接続復元不一致');
 const prev=await unpackAnnual3016(await getArchiveRecord3015(db,'standalone3014-previous'),db,validExpansion4111);if(prev.day!==start+2||prev.savedAt271>=restored.savedAt271)throw Error('前回保存異常');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');
 out.textContent=`通常自動保存・復元互換試験正常\n${w.year}年 / 全${w.teams.length}球団 / ${start}→${w.day}試合日\n自動保存要求 ${requests}回 / 実書込 ${writes}回 / キュー完了\nDB再接続・最新データ完全一致 / 前回保存保持\n過去${(w.history||[]).length}年度・選手ID・成績保持\n独立DB使用・元データ変更なし。通常起動・Safari終了後復元・実ファイル復元は未検証。`;
 }catch(e){out.textContent='互換試験停止：'+e.message;}finally{while(saveBusy291)await new Promise(r=>setTimeout(r,25));if(db)db.close();write271=old.write;stamp271=old.stamp;saveFailed291=old.failed;recoveredPrimary3014=old.recovered;deltaStatus3015=old.delta;status271=old.status;fail291=old.fail;db271=old.db;archive2964=old.archive;main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}
// 4.11.23: actual file roundtrip; normal backup parser shared, live restore remains locked.
function exportAudit41123(){const out=$('backupAudit41123');if(busy41113||checkpointBusy4117||!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)){out.textContent='試験データを復元し進行を停止してください';return;}try{const blob=backupBlob41123(play4113),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`pennant-trial-${play4113.year}-${play4113.day}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);out.textContent='試験バックアップ作成要求完了。保存したJSONを試験バックアップ復元で選択してください。';}catch(e){out.textContent='試験停止：'+e.message;}}
async function importAudit41123(input){const file=input.files?.[0];input.value='';if(!file)return;const out=$('backupAudit41123');if(busy41113||checkpointBusy4117||!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)){out.textContent='元の試験データを復元し進行を停止してください';return;}const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),main=document.querySelector('main'),inert=main.inert;let db;const recovered=recoveredPrimary3014,status=deltaStatus3015;busy41113=true;checkpointBusy4117=true;try{main.inert=true;const x=await parseBackup41123(file,validExpansion4111);if(!equalArchive3010(x,trial))throw Error('選択ファイルと現在の試験データが不一致');let rejected=0;for(const kind of ['json','schedule','id']){let bad=JSON.parse(traw);if(kind==='schedule')bad.schedule[0][0][0]=bad.teams.length;if(kind==='id')bad.teams[0].players[0].id=bad.teams[1].players[0].id;try{await parseBackup41123(kind==='json'?new Blob(['{']):backupBlob41123(bad),validExpansion4111);}catch(e){rejected++;}}if(rejected!==3)throw Error('不正ファイル拒否異常');db=await new Promise((resolve,reject)=>{const r=indexedDB.open('baseball-backup-audit-41123',1);r.onupgradeneeded=()=>r.result.createObjectStore('world');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});recoveredPrimary3014=false;const snapshot=JSON.parse(JSON.stringify(x));snapshot.savedAt271=Date.now();await saveAnnual3016(JSON.stringify(snapshot),db,validExpansion4111);const restored=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(snapshot,restored))throw Error('復元DB不一致');if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');out.textContent=`通常バックアップ・復元互換試験正常\n${x.year}年 / 全${x.teams.length}球団 / ${x.day}試合日\n実JSONファイル・元試験データ完全一致\n独立DB書込・読戻し一致（保存日時は試験用コピーに付与） / 過去${(x.history||[]).length}年度保持\n不正JSON・日程・重複ID拒否 ${rejected}/3\n通常セーブ・試験データ変更なし。通常起動・通常復元は未解禁。`;}catch(e){out.textContent='互換試験停止：'+e.message;}finally{if(db)db.close();recoveredPrimary3014=recovered;deltaStatus3015=status;main.inert=inert;busy41113=false;checkpointBusy4117=false;}}

// 4.11.24.1: separate source and restore audit databases.

async function auditIntegrated41124(){
 const out=$('integratedAudit41124');if(busy41113||checkpointBusy4117)return;
 if(!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)||saveFailed291||blocked271){out.textContent='試験データを復元し進行を停止してください';return;}
 const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),w=JSON.parse(traw),main=document.querySelector('main'),inert=main.inert;
 if(w.offStage||w.schedule.length-w.day<2){out.textContent='残り2試合日以上の試験データが必要です';return;}
 const recovered=recoveredPrimary3014,status=deltaStatus3015;let db,stage='初期化';const sourceName='baseball-integrated-source-411242',restoreName='baseball-integrated-restore-411242';
 const open=name=>new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('world'))r.result.createObjectStore('world');};r.onsuccess=()=>{if(!r.result.objectStoreNames.contains('world')){r.result.close();reject(Error('worldストアなし'));return;}resolve(r.result);};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});
 const clear=()=>new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite');tx.objectStore('world').clear();tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error||Error('DB初期化失敗'));});
 const step=x=>withTrial4113(x,()=>{farm245();ensureExtra();ensureGrowth();sync221();if(!regularDay41110())throw Error('試合進行異常');});
 busy41113=true;checkpointBusy4117=true;
 try{main.inert=true;out.textContent='保存関連総合試験中…';stage='初回DB準備';db=await open(sourceName);await clear();recoveredPrimary3014=false;
 stage='初回試合・保存';const start=w.day;step(w);w.savedAt271=Date.now();await saveAnnual3016(JSON.stringify(w),db,validExpansion4111);
 stage='初回DB再接続';db.close();db=null;db=await open(sourceName);const first=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(w,first))throw Error('初回保存・再接続不一致');
 stage='JSONバックアップ解析';const imported=await parseBackup41123(backupBlob41123(first),validExpansion4111);if(!equalArchive3010(first,imported))throw Error('バックアップ不一致');
 stage='復元専用DB準備';db.close();db=null;db=await open(restoreName);await clear();recoveredPrimary3014=false;stage='復元書込・読戻し';await saveAnnual3016(JSON.stringify(imported),db,validExpansion4111);const restored=await readAnnual3016(db,validExpansion4111);if(!equalArchive3010(imported,restored))throw Error('復元不一致');
 stage='復元後試合・再保存';step(restored);restored.savedAt271=Math.max(Date.now(),imported.savedAt271+1);await saveAnnual3016(JSON.stringify(restored),db,validExpansion4111);
 stage='復元DB再接続';db.close();db=null;db=await open(restoreName);stage='最新保存読戻し';const last=await readAnnual3016(db,validExpansion4111);stage='前回保存管理情報取得';const prevRecord=await getArchiveRecord3015(db,'standalone3014-previous');if(!prevRecord)throw Error('前回保存なし');stage='前回保存展開・検証';const prev=await unpackAnnual3016(prevRecord,db,validExpansion4111);
 if(!equalArchive3010(last,restored)||!equalArchive3010(prev,imported)||last.day!==start+2||!equalArchive3010(last.history,trial.history))throw Error('再開後保存・履歴不一致');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');
 out.textContent=`通常保存関連総合試験正常\n${last.year}年 / 全${last.teams.length}球団 / ${start}→${last.day}試合日\n初回保存・DB再接続・JSONバックアップ・復元一致\n復元後試合進行・再保存・前回保存一致\n過去${last.history.length}年度保持 / 元データ変更なし\n初回保存・復元専用の独立DB使用。通常起動・Safari終了後復元・通常保存は未解禁。`;
 }catch(e){out.textContent='互換試験停止：'+stage+' / '+(e.name||'Error')+' / '+e.message;}finally{if(db)db.close();recoveredPrimary3014=recovered;deltaStatus3015=status;main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}

// 4.11.25: share boot candidate selection, without unlocking expanded live saves.
function bootChoices41125(primary,shadow,local,legacy,validator){
 return [{world:primary,source:'独立単体保存から自動復元成功'},{world:shadow,source:'独立保存から自動復元成功（従来セーブ一致）'},{world:local,source:'従来の端末セーブから復元'},{world:legacy,source:'従来のIndexedDBセーブから復元'}].filter(x=>x.world&&validator(x.world)).sort((a,b)=>(b.world.savedAt271||0)-(a.world.savedAt271||0));
}
async function auditBoot41125(){
 const out=$('bootAudit41125');if(busy41113||checkpointBusy4117)return;
 if(!idle4113()||timer4113!==null||!play4113||!validExpansion4111(play4113)){out.textContent='試験データを復元し進行を停止してください';return;}
 const original=s,raw=JSON.stringify(s),trial=play4113,traw=JSON.stringify(trial),main=document.querySelector('main'),inert=main.inert,rec=recoveredPrimary3014,status=deltaStatus3015;let db;
 const open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('baseball-boot-audit-41125',1);r.onupgradeneeded=()=>r.result.createObjectStore('world');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('DB blocked'));});
 busy41113=true;checkpointBusy4117=true;
 try{main.inert=true;out.textContent='通常起動準備試験中…';db=await open();await new Promise((resolve,reject)=>{const tx=db.transaction('world','readwrite');tx.objectStore('world').clear();tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error);});
 const w=JSON.parse(traw);w.savedAt271=Date.now();recoveredPrimary3014=false;await saveAnnual3016(JSON.stringify(w),db,validExpansion4111);db.close();db=null;db=await open();
 const primary=await readStandalone3013(db,validExpansion4111);if(!equalArchive3010(primary,w))throw Error('起動読戻し不一致');
 const older=JSON.parse(JSON.stringify(w));older.savedAt271--;const bad=JSON.parse(JSON.stringify(w));bad.schedule[0][0][0]=w.teams.length;bad.savedAt271++;
 const choose=(...a)=>bootChoices41125(...a,validExpansion4111)[0]?.world;
 if(choose(primary,null,older,bad)!==primary||choose(null,null,older,bad)!==older||choose(bad,null,null,null)!==undefined)throw Error('起動候補選択異常');
 if(valid(primary)||bootChoices41125(primary,null,null,null,valid).length)throw Error('通常起動制限異常');
 if(valid(original)&&bootChoices41125(null,null,original,null,valid)[0]?.world!==original)throw Error('既存形式選択異常');
 if(s!==original||JSON.stringify(s)!==raw||play4113!==trial||JSON.stringify(trial)!==traw)throw Error('元データ変化');
 out.textContent=`通常起動準備互換試験正常\n${w.year}年 / 全${w.teams.length}球団 / ${w.day}試合日\n独立DB再接続・起動読込関数一致\n最新候補優先・旧候補退避・不正候補拒否正常\n過去${(w.history||[]).length}年度保持 / 通常起動制限維持\n元データ変更なし。実際の通常起動・Safari終了後復元・通常保存は未解禁。`;
 }catch(e){out.textContent='互換試験停止：'+(e.name||'Error')+' / '+e.message;}finally{if(db)db.close();recoveredPrimary3014=rec;deltaStatus3015=status;main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}

// 4.11.26: actual page startup in a separate opt-in save namespace.
const testParams4133=new URLSearchParams(location.search);
const threeMode4224=testParams4133.get('dev')==='1'&&testParams4133.get('three')==='1'&&!testParams4133.has('test')&&!testParams4133.has('recovery')&&!testParams4133.has('expanded');
const districtTrial4236=threeMode4224&&testParams4133.get('district')==='1';
const testSize4133=testParams4133.get('dev')==='1'&&['12','16','20','24'].includes(testParams4133.get('test'))?Number(testParams4133.get('test')):0;
const expandedParam41128=testParams4133.get('expanded');
const expandedSize41128=(threeMode4224?24:0)||testSize4133||({ '1':24,'16':16,'20':20,'24':24 })[expandedParam41128]||0;
const expandedBoot41126=!!expandedSize41128;
const recoveryId42071=/^[a-f0-9]{32}$/.test(testParams4133.get('recovery')||'')?testParams4133.get('recovery'):'';
function expandedDB41128(n=expandedSize41128){if(districtTrial4236)return "baseball-district4236-independent";if(recoveryId42071&&testSize4133)return testDB4133(n)+'-recovery-'+recoveryId42071;if(testSize4133)return testDB4133(n);return 'baseball-pennant-expanded41126'+(n===24?'':'-'+n);}
function slotValid41128(w,n=expandedSize41128){if(districtTrial4236)return n===24&&validDistrictTrial4236(w);if(threeMode4224)return n===24&&validLiveThree4224(w);return (n===12?legacyValid41126(w):validExpansion4111(w))&&w.teams.length===n&&(!testSize4133||w.testWorld4133===n);}
function saveKey41126(){if(districtTrial4236)return "baseball-district4236";if(threeMode4224)return "baseball-three4224";if(recoveryId42071&&testSize4133)return 'baseball-recovery-'+testSize4133+'-'+recoveryId42071;if(testSize4133)return 'baseball-test4133-'+testSize4133;return expandedBoot41126?'baseball-v01-expanded41126'+(expandedSize41128===24?'':'-'+expandedSize41128):'baseball-v01';}
const legacyValid41126=valid;
valid=function(w){if(districtTrial4236)return validDistrictTrial4236(w);if(threeMode4224)return validLiveThree4224(w);return testSize4133?slotValid41128(w):!w?.testWorld4133&&(expandedBoot41126?slotValid41128(w):legacyValid41126(w));};
function expandedURL41126(on,n=expandedSize41128||24){const u=new URL(location.href);u.searchParams.set('v','42310');u.searchParams.delete('three');u.searchParams.delete('district');u.searchParams.delete('recovery');u.searchParams.delete('test');u.searchParams.delete('returnSize');if(on)u.searchParams.set('expanded',n===24?'1':String(n));else u.searchParams.delete('expanded');return u.href;}
async function enterExpanded41126(seed){const out=$('expandedStatus41126');if(!idle4113()||checkpointBusy4117||busy41113||timer4113!==null)return;let db;try{if(seed){if(play4113?.teams?.length===24)throw Error('旧24球団の新規通常枠作成は終了しました');if(!validExpansion4111(play4113))throw Error('試験データを復元してください');if(!confirm('独立通常プレイ用データを作成します。既存の通常セーブは変更しません。'))return;checkpointBusy4117=true;const w=JSON.parse(JSON.stringify(play4113));w.savedAt271=Date.now();db=await openNamed41126(expandedDB41128(w.teams.length));const old=await readAnnualFast3018(db,validExpansion4111);if(old)throw Error('独立通常プレイ保存が既にあります。再開を選択してください');await saveAnnual3016(JSON.stringify(w),db,validExpansion4111);const read=await readAnnualFast3018(db,validExpansion4111);if(!equalArchive3010(w,read))throw Error('初回保存不一致');}location.href=expandedURL41126(true,seed?play4113.teams.length:expandedSize41128||24);}catch(e){out.textContent='起動準備停止：'+e.message;}finally{if(db)db.close();checkpointBusy4117=false;}}
const oldInit41126=init;
init=function(){if(expandedBoot41126&&!valid(loaded271)){document.querySelector('main').hidden=true;const panel=document.createElement('section');const h=document.createElement('h2');h.textContent='保存枠を開けませんでした';const msg=document.createElement('p');msg.textContent=expandedSize41128+'球団の保存を読み込めませんでした。未作成、別ブラウザの保存領域、または読込エラーの可能性があります。この画面から既存保存を上書きすることはありません。';panel.append(h,msg);for(const [label,action] of [['再読み込み',()=>location.reload()],['12球団版・新規開始／セーブ切替へ',()=>location.href=expandedURL41126(false)],['16球団の保存を開く',()=>location.href=expandedURL41126(true,16)],['20球団の保存を開く',()=>location.href=expandedURL41126(true,20)],['24球団の保存を開く',()=>location.href=expandedURL41126(true,24)]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;panel.append(b);}document.body.append(panel);return;}oldInit41126();if(expandedBoot41126){$('expandedStatus41126').textContent=`独立通常起動成功：${s.year}年 / ${s.teams.length}球団 / ${s.day}試合日 / 過去${(s.history||[]).length}年度 / ${bootSource3012}`;const banner=document.createElement('p');banner.textContent='独立通常プレイ（既存セーブと分離）';$('status').before(banner);for(const id of ['club','viewClub']){const el=$(id);el.replaceChildren(...s.teams.map((t,i)=>new Option(t.name,i)));el.value=s.club;}const reset=[...$('settings276').querySelectorAll('button')].find(b=>b.textContent==='新規開始');if(reset)reset.disabled=true;}};
const oldPersist41126=persist271;persist271=function(){if(expandedBoot41126&&(!db271||!slotValid41128(s))){failSave42151('保存枠の確認',Error(!db271?'IndexedDBが利用できません':'保存枠とデータ形式が一致しません'));fail291('独立保存停止：DBまたは形式異常');return;}return oldPersist41126();};
// 4.11.27: read-only verification of actual expanded live save.
const init41127=init;
init=function(){init41127();if(expandedBoot41126&&s&&validExpansion4111(s))$('liveAuditPanel41127').hidden=false;};
async function auditLive41127(){
 const out=$('liveAudit41127');if(!expandedBoot41126||!idle4113()||busy41113||checkpointBusy4117||timer4113!==null||!db271||saveFailed291||blocked271){out.textContent='独立通常プレイで進行・保存完了後に実行してください';return;}
 const main=document.querySelector('main'),inert=main.inert,world=s,raw=JSON.stringify(s);let db;busy41113=true;checkpointBusy4117=true;
 try{main.inert=true;out.textContent='実保存を読取確認中…';if(db271.name!==expandedDB41128())throw Error('独立DB名不一致');if(!validExpansion4111(world))throw Error('現在データ形式異常');
 db=await openNamed41126(db271.name);const record=await getArchiveRecord3015(db,'standalone3013');if(!record)throw Error('最新年度別保存なし');const saved=await unpackAnnual3016(record,db,validExpansion4111);
 const project=w=>({year:w.year,day:w.day,club:w.club,offStage:w.offStage||0,schedule:w.schedule,history:w.history,teams:w.teams.map(t=>({name:t.name,league:t.league,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>({id:p.id,age:p.age,stats:statKeys.map(k=>p[k])}))}))});
 if(!equalArchive3010(project(world),project(saved)))throw Error('現在画面と最新保存の年度・成績・選手・履歴不一致。保存後に再確認してください');
 const n=world.teams.length;for(const t of world.teams){if(t.w+t.l+t.d!==world.day)throw Error('球団試合数不一致：'+t.name);}
 if(world.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||world.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error('全球団勝敗・得失点不一致');
 const backup=await parseBackup41123(backupBlob41123(saved),validExpansion4111);if(!equalArchive3010(saved,backup))throw Error('バックアップ形式不一致');
 if(s!==world||JSON.stringify(s)!==raw)throw Error('現在データ変化');
 out.textContent=`独立通常プレイ総合確認正常\n${world.year}年 / 全${n}球団 / ${world.day}試合日\n東西各${n/2}球団 / 全球団勝敗・得失点一致\n実保存DB再接続・年度・選手ID・成績一致\n過去${(world.history||[]).length}年度保持 / JSON形式一致\n読取のみ・元データ変更なし。Safari終了後の再開・画面操作・複数年進行は手動確認。`;
 }catch(e){out.textContent='総合確認停止：'+(e.name||'Error')+' / '+e.message;}finally{if(db)db.close();main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}
async function openSize41128(createNew){
 const out=$('sizeStatus41128'),n=Number($('size41128').value),club=Number($('sizeClub41128').value);
 if(!idle4113()||busy41113||checkpointBusy4117||timer4113!==null||saveFailed291||blocked271){out.textContent='進行・保存終了後に実行してください';return;}
 if(createNew&&n===24){out.textContent='旧24球団は再開専用です。新規開始は12・16・20球団から選択してください。';return;}
 if(n===12){if(!createNew)location.href=expandedURL41126(false);else out.textContent='12球団は従来通常版の新規開始を使用してください';return;}
 if(![16,20,24].includes(n))return;
 let db;checkpointBusy4117=true;const main=document.querySelector('main'),inert=main.inert;main.inert=true;
 try{db=await openNamed41126(expandedDB41128(n));const check=w=>slotValid41128(w,n);const old=await readAnnualFast3018(db,check);
 if(createNew){if(old)throw Error('保存済みです。再開を選択してください');const existing=await getArchiveRecord3015(db,'standalone3013');if(existing)throw Error('既存保存を保護するため新規作成停止');if(!confirm(n+'球団の独立新規データを作成しますか？'))return;
 const w=freshWorld4112(n,club);withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();});w.clubLocked=true;w.savedAt271=Date.now();await saveAnnual3016(JSON.stringify(w),db,check);const read=await readAnnualFast3018(db,check);if(!equalArchive3010(w,read))throw Error('初回保存不一致');
 }else if(!old)throw Error('この球団数の保存がありません');
 location.href=expandedURL41126(true,n);
 }catch(e){out.textContent='起動停止：'+e.message;}finally{if(db)db.close();checkpointBusy4117=false;main.inert=inert;}
}
function selectSize41128(){const n=Number($('size41128').value),el=$('sizeClub41128'),old=el.value;el.replaceChildren(...[...leagueConfig.teamNames,...expansionCandidates492.slice(0,n-12).map(t=>t[0])].map((name,i)=>new Option(name,i)));if(old!==''&&Number(old)<n)el.value=old;const cfg=expansionConfig490(n/2);$('sizeInfo41134').textContent=`東西各${n/2}球団 / 年間${cfg.seasonGames}試合 / ${n===12?'従来保存枠':'独立保存枠'}。${n===12?'新規開始は従来版で確認して実行します。':'既存保存の上書きは行いません。'}`;$('sizeStatus41128').textContent='';}
function newSize41134(){const n=Number($('size41128').value);if(n!==12)return openSize41128(true);if(!idle4113()||busy41113||checkpointBusy4117||timer4113!==null)return;if(expandedBoot41126){$('sizeStatus41128').textContent='12球団の保存枠へ移動後、従来版の新規開始を選択してください。';if(confirm('12球団の従来版へ移動しますか？ 保存は削除しません。'))location.href=expandedURL41126(false);return;}$('sizeStatus41128').textContent='従来版の「現在の保存枠を初期化（注意）」から操作してください。既存保存の削除確認があります。';}

// Read-only multi-season audit of the actual independent save slot.
async function auditYears41130(){
 const out=$('yearsAudit41130');
 if(!expandedBoot41126||!idle4113()||busy41113||checkpointBusy4117||timer4113!==null||!db271||saveFailed291||blocked271){out.textContent='進行・保存終了後に実行してください';return;}
 const main=document.querySelector('main'),inert=main.inert,world=s,raw=JSON.stringify(s),n=expandedSize41128;let db;
 busy41113=true;checkpointBusy4117=true;main.inert=true;
 try{
 out.textContent='年度履歴・実保存を確認中…';
 if(!slotValid41128(world,n)||db271.name!==expandedDB41128(n))throw Error('球団数・保存先異常');
 db=await openNamed41126(db271.name);
 const check=w=>slotValid41128(w,n), candidates=[], notes=[];
 for(const key of ['standalone3013','standalone3014-previous','current','previous']){
  try{const r=await getArchiveRecord3015(db,key);if(r==null){notes.push(key+'：なし');continue;}
   const w=key.startsWith('standalone')?await unpackAnnual3016(r,db,check):JSON.parse(await decode298(r));
   if(!check(w))throw Error('形式異常');candidates.push({key,w});notes.push(key+'：'+w.year+'年 / '+w.day+'日 / '+w.savedAt271);
  }catch(e){notes.push(key+'：'+e.name+' '+e.message);}
 }
 candidates.sort((a,b)=>b.w.savedAt271-a.w.savedAt271);const chosen=candidates[0],saved=chosen?.w;
 if(!saved)throw Error('保存なし\n'+notes.join('\n'));
 const projection=w=>({year:w.year,day:w.day,club:w.club,history:w.history,schedule:w.schedule,teams:w.teams.map(t=>({name:t.name,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>[p.id,p.age,...statKeys.map(k=>p[k])])}))});
 const a=JSON.parse(JSON.stringify(projection(world))),b=JSON.parse(JSON.stringify(projection(saved)));
 const diff=(x,y,path='')=>{if(equalArchive3010(x,y))return '';if(x==null||y==null||typeof x!=='object'||typeof y!=='object')return path+'：画面 '+String(x)+' / 保存 '+String(y);for(const k of new Set([...Object.keys(x),...Object.keys(y)])){const d=diff(x[k],y[k],path+'.'+k);if(d)return d;}return path+'：構造不一致';};
 const mismatch=diff(a,b);if(mismatch||saved.savedAt271!==world.savedAt271)throw Error('実保存と画面不一致\n画面 '+world.year+'年 / '+world.day+'日 / '+world.savedAt271+'\n'+(mismatch||'保存日時不一致')+'\n'+notes.join('\n')+'\n保存状態：'+primaryStatus3014+' / '+deltaStatus3015);
 if(chosen.key!=='standalone3013')throw Error('最新年度別保存は未確認（退避・予備保存一致）\n'+notes.join('\n')+'\n保存状態：'+primaryStatus3014+' / '+deltaStatus3015);
 const lines=[],years=new Set();let full=0,legacy=0,prev=null;
 function checkTeams(teams,days,label){const ids=teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length)throw Error(label+' 選手ID重複');if(teams.some(t=>t.w+t.l+t.d!==days)||teams.reduce((a,t)=>a+t.w-t.l,0)!==0||teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error(label+' 試合数・勝敗・得失点異常');}
 for(const h of world.history||[]){if(!Number.isInteger(h.year)||h.year>=world.year||years.has(h.year)||(prev!==null&&h.year!==prev+1))throw Error('年度履歴順序異常');years.add(h.year);prev=h.year;if(h.teams?.length!==n){legacy++;lines.push(h.year+'年：旧球団構成 '+(h.teams?.length||0)+'球団（保持確認のみ）');continue;}checkTeams(h.teams,seasonLength493(h.teams),h.year+'年');full++;lines.push(h.year+'年：'+n+'球団 / '+seasonLength493(h.teams)+'試合 / 集計正常');}
 if(prev!==null&&prev!==world.year-1)throw Error('直前年履歴なし');
 checkTeams(world.teams,world.day,world.year+'年');
 if(s!==world||JSON.stringify(s)!==raw)throw Error('元データ変化');
 out.textContent=['複数年進行・履歴確認正常',world.year+'年 / '+n+'球団 / '+world.day+'試合日',...lines,'現年度集計・選手ID・日程・実保存一致','同球団数の完了年度 '+full+'年 / 旧構成 '+legacy+'年',full>=2&&world.day>0?'同球団数2年度以上・翌年試合進行確認':'複数年検証継続：同球団数2年度終了後、翌年1試合日進めて再確認','読取のみ・元データ変更なし。年齢推移・個別移籍・他保存枠は未検証。'].join('\n');
 }catch(e){out.textContent='複数年確認停止：'+(e.name||'Error')+' / '+e.message;}finally{if(db)db.close();main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}
// 4.11.33: read-only expansion balance report.
function expansionBalance41133(teams){
 const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
 const ability=p=>{const a=indices221(p).map(i=>p.a?.[i]);return a.every(Number.isFinite)?mean(a):null;};
 return teams.map((t,i)=>{const ps=t.players,first=ps.filter(p=>!p.farm),bat=first.filter(p=>p.pos!=='投'),pit=first.filter(p=>p.pos==='投');return {name:t.name,added:i>=12,n:ps.length,first:first.length,batN:bat.length,pitN:pit.length,age:mean(ps.map(p=>p.age).filter(Number.isFinite)),young:ps.filter(p=>p.age<=23).length,bat:mean(bat.map(ability).filter(Number.isFinite)),pit:mean(pit.map(ability).filter(Number.isFinite)),invalid:ps.filter(p=>ability(p)===null||!Number.isFinite(p.age)).length,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra};});
}
function balanceAudit41133(){const out=$('balanceAudit41133');try{if(!expandedBoot41126||!idle4113()||busy41113||checkpointBusy4117||!slotValid41128(s))throw Error('独立通常プレイで進行・保存終了後に実行してください');const rows=expansionBalance41133(s.teams),fmt=v=>Number.isFinite(v)?v.toFixed(1):'—';const avg=(rs,k)=>{const a=rs.map(r=>r[k]).filter(Number.isFinite);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null;};const group=(label,rs)=>{const w=rs.reduce((a,r)=>a+r.w,0),l=rs.reduce((a,r)=>a+r.l,0),g=rs.reduce((a,r)=>a+r.w+r.l+r.d,0);return `${label} ${rs.length}球団：平均選手${fmt(avg(rs,'n'))}人 / 年齢${fmt(avg(rs,'age'))}歳 / 23歳以下${fmt(avg(rs,'young'))}人\n一軍野手能力 ${fmt(avg(rs,'bat'))} / 投手能力 ${fmt(avg(rs,'pit'))} / 勝率 ${w+l?(w/(w+l)).toFixed(3):'—'} / 1試合得失点差 ${g?fmt(rs.reduce((a,r)=>a+r.rf-r.ra,0)/g):'—'}`;};const old=rows.filter(r=>!r.added),added=rows.filter(r=>r.added);const warnings=rows.filter(r=>r.invalid||r.batN<9||r.pitN<6);out.textContent=[`拡張球団・戦力バランス診断 ${s.year}年 / ${s.teams.length}球団 / ${s.day}試合日`,group('既存12球団',old),group('追加球団',added),'一軍平均能力差（追加−既存）：野手 '+fmt(avg(added,'bat')-avg(old,'bat'))+' / 投手 '+fmt(avg(added,'pit')-avg(old,'pit')),'編成・能力要確認 '+warnings.length+'球団','球団別：全選手 / 一軍野手・投手 / 平均年齢 / 一軍野手・投手能力 / 勝敗分',...rows.map(r=>`${r.added?'追加':'既存'} ${r.name}：${r.n}人 / ${r.batN}・${r.pitN} / ${fmt(r.age)}歳 / ${fmt(r.bat)}・${fmt(r.pit)} / ${r.w}勝${r.l}敗${r.d}分${r.invalid?' ※能力・年齢欠損':''}`),'能力は有効項目の単純平均（戦力の目安）。勝率は全対戦。少数試合では評価不可。読取のみ・能力や保存は変更しません。'].join('\n');}catch(e){out.textContent='診断停止：'+e.message;}}

const init41134=init;
init=function(){init41134();if(!s||document.querySelector('main').hidden)return;$('size41128').value=String(expandedSize41128||12);selectSize41128();$('sizeClub41128').value=String(s.club);};
// 4.11.35: presentation-only developer mode; same save routing.
const devMode41135=new URL(location.href).searchParams.get('dev')==='1';
document.documentElement.classList.toggle('public41135',!devMode41135);
const init41135=init;
init=function(){init41135();const host=$('settings276');if(!host)return;for(const d of host.querySelectorAll('details')){if(d.querySelector('summary')?.textContent==='処理速度診断')d.classList.add('dev41135');}const label=$('mode41135');if(label)label.textContent=devMode41135?'開発モード（診断機能表示）':'通常プレイ';};
// 4.11.37: read-only final audit of the active slot and generated schedules.
function finalSchedule41137(teams,rounds){
 const n=teams.length,cfg=expansionConfig490(n/2),order=[0,1].flatMap(l=>teams.map((t,i)=>i).filter(i=>teamLeague493(teams[i],i)===l));
 if(order.length!==n||order.slice(0,n/2).some(i=>teamLeague493(teams[i],i)!==0)||order.slice(n/2).some(i=>teamLeague493(teams[i],i)!==1))throw Error('リーグ所属異常');
 const mapped=rounds.map(r=>r.map(g=>g.map(i=>order.indexOf(i))));const a=auditSchedule490(cfg,mapped),h=homeAudit491(mapped,n);if(n!==12&&h.gap>1)throw Error('ホーム・ビジター差異常');return a;
}
async function finalAudit41137(){
 const out=$('finalAudit41137');if(!devMode41135||!expandedBoot41126||!idle4113()||busy41113||checkpointBusy4117||timer4113!==null||!db271||saveFailed291||blocked271){out.textContent='開発版の独立通常プレイで進行・保存終了後に実行してください';return;}
 const main=document.querySelector('main'),inert=main.inert,world=s,raw=JSON.stringify(s),n=expandedSize41128;let db;const lines=[];busy41113=true;checkpointBusy4117=true;main.inert=true;
 try{out.textContent='最終総合検証中…';
 for(const size of [12,16,20,24]){const cfg=expansionConfig490(size/2),r=schedule491(cfg),a=auditSchedule490(cfg,r),h=homeAudit491(r,size);if(h.gap>1)throw Error(size+'球団ホーム差異常');lines.push(size+'球団：年間'+a.days+'試合 / 日程正常 / 新規日程ホーム差最大'+h.gap);}
 if(!slotValid41128(world,n)||db271.name!==expandedDB41128(n))throw Error('現在保存枠異常');finalSchedule41137(world.teams,world.schedule);
 if(world.teams.some(t=>t.w+t.l+t.d!==world.day)||world.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||world.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error('現在成績集計異常');
 db=await openNamed41126(db271.name);const record=await getArchiveRecord3015(db,'standalone3013');if(!record)throw Error('最新年度別保存なし');const saved=await unpackAnnual3016(record,db,w=>slotValid41128(w,n));
 const project=w=>({year:w.year,day:w.day,club:w.club,savedAt271:w.savedAt271,schedule:w.schedule,history:w.history,teams:w.teams.map(t=>({name:t.name,league:t.league,w:t.w,l:t.l,d:t.d,rf:t.rf,ra:t.ra,players:t.players.map(p=>[p.id,p.age,...statKeys.map(k=>p[k])])}))});
 if(!equalArchive3010(JSON.parse(JSON.stringify(project(world))),JSON.parse(JSON.stringify(project(saved)))))throw Error('実保存と画面不一致');
 const backup=await parseBackup41123(backupBlob41123(saved),w=>slotValid41128(w,n));if(!equalArchive3010(saved,backup))throw Error('JSON復元不一致');
 let full=0,prev=null;for(const h of world.history||[]){if(!Number.isInteger(h.year)||h.year>=world.year||(prev!==null&&h.year!==prev+1))throw Error('年度履歴順序異常');prev=h.year;if(h.teams?.length!==n)continue;const ids=h.teams.flatMap(t=>t.players.map(p=>p.id));if(new Set(ids).size!==ids.length||h.teams.some(t=>t.w+t.l+t.d!==world.schedule.length)||h.teams.reduce((a,t)=>a+t.w-t.l,0)!==0||h.teams.reduce((a,t)=>a+t.rf-t.ra,0)!==0)throw Error(h.year+'年履歴集計異常');full++;}if(prev!==null&&prev!==world.year-1)throw Error('直前年履歴なし');
 if(s!==world||JSON.stringify(s)!==raw)throw Error('元データ変化');
 out.textContent=['リーグ拡張・最終総合検証正常',...lines,world.year+'年 / '+n+'球団 / '+world.day+'試合日','現年度日程・成績・選手ID・実保存一致','JSON復元一致 / 過去'+(world.history||[]).length+'年度保持','同構成完了年度 '+full+'年',full>=2&&world.day>0?'複数年条件達成':'複数年条件未達（2年度完了・翌年進行が必要）','読取のみ・元データ変更なし。別保存枠の実保存、Safari再起動、個別移籍・年齢推移は別途確認。'].join('\n');
 }catch(e){out.textContent='最終総合検証停止：'+(e.name||'Error')+' / '+e.message;}finally{if(db)db.close();main.inert=inert;busy41113=false;checkpointBusy4117=false;}
}
// 4.12.0: read-only next regular-season starter forecast.
function nextStarter4120(w,t,day){const rot=starters249(t);return rot.length?rot[day%rot.length]:null;}
function starterView4120(){const el=$('nextStarter4120');if(!el||!s?.teams?.[s.club])return;const t=s.teams[s.club],day=s.day,pair=s.schedule?.[day]?.find(g=>g.includes(s.club));if(!pair){el.textContent='次回先発予定：レギュラーシーズン終了';return;}if(live){el.textContent='試合進行中：終了後に次回予定を更新します';return;}const opp=s.teams[pair.find(i=>i!==s.club)],p=nextStarter4120(s,t,day),f=farewellPlans452(t).find(x=>x.p.pos==='投'&&['one','inning','normal'].includes(x.mode)),q=f?.p||p;const last=q?.lastAppearance4120,rest=last?.year===s.year&&last.day<=day?'中'+(day-last.day)+'試合日': '登板間隔未記録';el.innerHTML='<h3>次回先発予定</h3><p>'+s.year+'年 第'+(day+1)+'試合日 ／ '+(pair[0]===s.club?'ホーム':'ビジター')+' ／ 対 '+escape252(opp.name)+'</p><p>'+(q?'<button onclick="detail('+q.id+')">'+escape252(q.name)+'</button> ／ '+rest:'先発候補なし')+(f?' ／ 引退試合予定':'')+'</p><small>現時点のローテーションによる予定。故障・起用変更等で変動します。間隔は暦日ではなく試合日基準です。</small>';}
const render4120=render;render=function(){const r=render4120();starterView4120();return r;};
function pitchRows4121(box,g,def){const rows=box.filter(p=>p.pos==='投'),ids=g.pitchOrder4121?.[def]||[...new Set((g.logs||[]).filter(x=>x.side===def&&x.pid!=null).map(x=>x.pid))];const rank=new Map(ids.map((id,i)=>[String(id),i]));return rows.slice().sort((a,b)=>(rank.get(String(a.id))??Infinity)-(rank.get(String(b.id))??Infinity));}
// 4.12.2: preserve the investigated row and both scroll axes across list rebuild.
function scoutViewPreserve4122(id){
 const root=$('scout430'),before=root?.querySelector('.scout434');
 const find=el=>el?.querySelector('tr[data-scout-id="'+Number(id)+'"]');
 const row=find(before),offset=row&&before?row.getBoundingClientRect().top-before.getBoundingClientRect().top:null;
 const left=before?.scrollLeft||0,top=before?.scrollTop||0,x=window.scrollX,y=window.scrollY;
 const outerTop=before?.getBoundingClientRect().top;
 scoutView430();
 const after=root?.querySelector('.scout434');if(!after)return;
 after.scrollLeft=left;after.scrollTop=top;
 const next=find(after);if(next&&offset!==null)after.scrollTop+=next.getBoundingClientRect().top-after.getBoundingClientRect().top-offset;
 window.scrollTo(x,y);if(outerTop!=null)window.scrollBy(0,after.getBoundingClientRect().top-outerTop);
}
// 4.12.4: explicit navigation starts at the selected panel, not the previous page offset.
// Internal/automatic tab changes retain their existing behavior.
function userTab4124(i){
 tab(i);
 if(currentTab!==i)return;
 const nav=$('tabs'),panel=$(tabPanelIds41931[i]);
 if(!nav||!panel||panel.hidden)return;
 // A repeated tap on the active tab also returns to its heading.
 const navStyle=getComputedStyle(nav),sticky=navStyle.position==='sticky'||navStyle.position==='fixed';
 const inset=sticky?(parseFloat(navStyle.top)||0)+nav.getBoundingClientRect().height+8:nav.getBoundingClientRect().height+8;
 const target=Math.max(0,window.scrollY+panel.getBoundingClientRect().top-inset);
 window.scrollTo({top:target,left:0,behavior:'instant'});
}
// 4.12.5: read-only checks; never simulate games or rebuild scout data.
function auditUX4125(){
 const out=$('uxAudit4125');if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){out.textContent='開発版で進行・保存終了後に実行してください';return;}
 const lines=[],raw=JSON.stringify(s);let failed=0;const check=(label,fn)=>{try{if(!fn())throw Error('不一致');lines.push(label+'：正常');}catch(e){failed++;lines.push(label+'：要確認 '+e.message);}};
 check('年間試合数・日程',()=>s.schedule.length===seasonLength493(s.teams));
 check('次回先発予定の表示先・対戦相手',()=>{const t=s.teams[s.club],pair=s.schedule[s.day]?.find(g=>g.includes(s.club));return !!$('nextStarter4120')&&!!t&&(!pair||!!s.teams[pair.find(i=>i!==s.club)]);});
 check('投手登板順（記録・旧ログの試験）',()=>{const box=[{id:3,pos:'投'},{id:1,pos:'投'},{id:2,pos:'投'},{id:4,pos:'捕'}];const expected='1,2,3';return pitchRows4121(box,{pitchOrder4121:[[1,2,3]]},0).map(p=>p.id).join(',')===expected&&pitchRows4121(box,{logs:[{side:0,pid:1},{side:0,pid:2},{side:0,pid:1},{side:0,pid:3}]},0).map(p=>p.id).join(',')===expected;});
 check('調査状況フィルター（試験データ）',()=>{const old=scoutStatus4123;try{const cases=[[{},null],[{},{done:false}],[{},{done:true}],[{mark:'★'},null]];return ['all','unstarted','active','done','unavailable'].every((k,i)=>{scoutStatus4123=k;return cases.every(([q,j],n)=>!!scoutStatusMatch4123(q,j)===(i===0||i===n+1));});}finally{scoutStatus4123=old;}});
 check('調査一覧・スクロール維持処理',()=>!!$('scout430')&&typeof scoutViewPreserve4122==='function');
 check('メインタブ6項目・操作先',()=>{const bs=[...document.querySelectorAll('#tabs button')],ps=tabPanelIds41931.map(id=>$(id));return bs.length===6&&new Set(ps).size===6&&bs.every((b,i)=>b.getAttribute('onclick')==='userTab4124('+i+')'&&!!ps[i]);});
 check('元データ変更なし',()=>JSON.stringify(s)===raw);
 out.textContent=[failed?'操作性総合確認：要確認 '+failed+'項目':'操作性総合確認：内部検査正常',s.year+'年 / '+s.teams.length+'球団 / '+s.day+'試合日',...lines,'読取のみ・保存処理なし。実際のスクロール、先発一致、実保存・再起動は手動または既存診断で確認。'].join('\n');
}
// 4.13.3: isolated developer-only playable test slots.
function testDB4133(n){return 'baseball-dev-test4133-'+n;}
function testURL4133(n){const u=new URL(location.href);u.searchParams.set('v','42310');u.searchParams.delete('three');u.searchParams.delete('district');u.searchParams.set('dev','1');u.searchParams.delete('recovery');u.searchParams.set('test',String(n));u.searchParams.set('returnSize',testSize4133?(testParams4133.get('returnSize')||'12'):String(expandedSize41128||12));u.searchParams.delete('expanded');return u.href;}
function returnTest4133(){if(!idle4113())return alert('進行・保存終了後に戻ってください');const n=Number(testParams4133.get('returnSize'))||12;location.href=expandedURL41126(n!==12,n);}
function testClubs4133(){const n=Number($('testSize4133').value);$('testClub4133').replaceChildren(...[...leagueConfig.teamNames,...expansionCandidates492.slice(0,n-12).map(t=>t[0])].map((name,i)=>new Option(name,i)));}
async function launchTest4133(fresh){if(!devMode41135||!idle4113()||checkpointBusy4117||busy41113||timer4113!==null)return;const n=Number($('testSize4133').value),club=Number($('testClub4133').value),out=$('testStatus4133');if(![12,16,20,24].includes(n))return;if(fresh&&n===24){out.textContent='旧24球団の検証枠は再開専用です。';return;}let db;const main=document.querySelector('main');checkpointBusy4117=true;main.inert=true;try{if(fresh&&!confirm(n+'球団の検証専用枠だけを新規作成します。通常セーブは変更しません。'))return;db=await openNamed41126(testDB4133(n));const check=w=>w?.testWorld4133===n&&w.teams?.length===n&&(n===12?legacyValid41126(w):validExpansion4111(w));if(fresh){const w=freshWorld4112(n,club);withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();});w.clubLocked=true;w.testWorld4133=n;w.savedAt271=Date.now();if(!check(w))throw Error('検証世界形式異常');await saveAnnual3016(JSON.stringify(w),db,check);const read=await readAnnualFast3018(db,check);if(!equalArchive3010(w,read))throw Error('初回保存不一致');}else if(!await readAnnualFast3018(db,check))throw Error('検証保存なし');location.href=testURL4133(n);}catch(e){out.textContent='検証開始停止：'+e.message;}finally{if(db)db.close();checkpointBusy4117=false;main.inert=false;}}
function testPlayers4133(){if(!testSize4133||!s?.testWorld4133)return;const el=$('testPlayer4133'),old=el.value;el.replaceChildren(...s.teams[s.club].players.filter(p=>!p.injury&&!farewellDone4131(p.id)).map(p=>new Option(p.name+' / '+p.pos+' / '+(p.farm?'二軍':'一軍'),p.id)));if([...el.options].some(o=>o.value===old))el.value=old;}
function seedFarewell4133(){if(!devMode41135||!testSize4133||s?.testWorld4133!==testSize4133||!idle4113()||blocked271||saveFailed291)return;const p=s.teams[s.club].players.find(p=>p.id===Number($('testPlayer4133').value)&&!p.injury);const date=retirementDates451()[0];if(!p||!date||farewellDone4131(p.id))return alert('対象選手または次回公式戦がありません');const r=retirementState450();let x=r.entries.find(x=>x.id===p.id);if(!x){x={team:s.club,id:p.id,day:s.day,name:p.name,age:p.age,pos:p.pos};r.entries.push(x);}x.decision451='引退了承';x.farewell451={day:date.day,notified:false};save();render();$('testStatus4133').textContent=p.name+'：第'+date.day+'試合日に引退試合設定。ホームで起用を保存してください。';}
const init4133=init;init=function(){init4133();if(document.querySelector('main').hidden)return;if(devMode41135){$('testSize4133').value=String(testSize4133||expandedSize41128||12);testClubs4133();}if(testSize4133){$('testActive4133').hidden=false;$('mode41135').textContent='検証専用モード（通常セーブと分離）';const banner=document.createElement('h3');banner.textContent='検証専用 '+testSize4133+'球団 ／ 通常セーブとは別';$('status').before(banner);$('sizePanel41134').hidden=true;$('liveAuditPanel41127').hidden=true;for(const el of document.querySelectorAll('#settings276 .dev41135'))if(el.id!=='testPanel4133'&&el.id!=='balancePanel4204'&&el.id!=='perfPanel4206')el.hidden=true;testPlayers4133();}};
// 4.13.4: farewell labels, without changing game simulation or save slots.
function farewellLabel4134(text){return '<div class="farewell4134">'+escape252(text)+'</div>';}
function farewellPlanned4134(day){return retirementOwn451().filter(x=>x.farewell451?.day===day&&x.decision451!=='現役続行'&&!farewellDone4131(x.id)).map(x=>s.teams[s.club].players.find(p=>p.id===x.id)).filter(Boolean);}
function farewellResult4134(g){if(!g)return '';const rows=(g.box266||[]).flat();const list=g.farewell452||[];return list.map(f=>{const b=rows.find(p=>p.id===f.id);return f.name+'（'+(b&&(b.g||b.pa||b.outs)?'出場記録あり':'出場記録なし')+'）';}).join('、');}
const starter4134=starterView4120;starterView4120=function(){starter4134();const el=$('nextStarter4120');if(!el||live)return;const plans=retirementOwn451().filter(x=>x.farewell451?.day>s.day&&x.decision451!=='現役続行'&&!farewellDone4131(x.id)).sort((a,b)=>a.farewell451.day-b.farewell451.day);for(const x of plans){const p=s.teams[s.club].players.find(p=>p.id===x.id);if(p)el.insertAdjacentHTML('beforeend',farewellLabel4134('引退試合予定 第'+x.farewell451.day+'試合日：'+p.name));}};
const draw4134=drawWatch;drawWatch=function(){draw4134();const el=$('results')?.querySelector('.score');if(!el)return;const label=live?farewellPlanned4134(s.day+1).map(p=>p.name).join('、'):farewellResult4134(replay?.g);if(label)el.insertAdjacentHTML('afterbegin',farewellLabel4134('引退試合：'+label));};
const result4134=result266;result266=function(){result4134();const el=$('result266'),games=s.results266||[],g=games[resultIndex266]||games.at(-1);const label=farewellResult4134(g);if(el&&label)el.insertAdjacentHTML('afterbegin',farewellLabel4134('引退試合：'+label));if(el)for(const opt of el.querySelectorAll('select option')){if(farewellResult4134(games[Number(opt.value)]))opt.textContent+=' ／ 引退試合';}};
// 4.13.6: read-only farewell consistency audit.
function auditFarewell4136(){
 const out=$('farewellAudit4136');if(!devMode41135||!s||!idle4113()){out.textContent='進行終了後に開発版で実行してください';return;}
 const lines=[],raw=JSON.stringify(s),history=s.farewell456||[],games=s.results266||[];let failures=0;
 const check=(name,ok)=>{lines.push(name+'：'+(ok?'正常':'要確認'));if(!ok)failures++;};
 check('公式引退試合の重複なし',new Set(history.map(x=>x.id)).size===history.length);
 check('公式引退試合の出場記録',history.every(x=>x.stat&&(x.stat.g||x.stat.pa||x.stat.outs)));
 check('開催済み判定',history.every(x=>farewellDone4131(x.id)));
 check('検証枠の分離',!testSize4133||(s.testWorld4133===testSize4133&&db271?.name===expandedDB41128(testSize4133)));
 const recent=games.filter(g=>g.farewell452?.length);let appeared=0,missed=0;
 for(const g of recent)for(const f of g.farewell452){if(f.appeared){appeared++;const b=(g.box266||[]).flat().find(p=>p.id===f.id);check(f.name+' / '+f.mode+' 出場記録',!!(b&&(b.g||b.pa||b.outs)));}else missed++;}
 check('元データ変更なし',JSON.stringify(s)===raw);
 out.textContent=[failures?'引退試合内部検査：要確認 '+failures+'件':'引退試合内部検査：正常',...lines,'公式開催履歴 '+history.length+'件 / 直近試合の指定起用成功 '+appeared+'件 / 未成功 '+missed+'件',!history.length?'開催実績なし：実試合検証が必要':'実際の交代・登録復元・再起動は別途確認','読取のみ・保存変更なし'].join('\n');
}
// 4.14.0: read-only milestone watch, reusing the existing historical totals cache.
let milestoneScope4140='own', milestoneRange4140=20, milestonePeriod4140='career';
function milestoneRows4140(w,scope,period,range){
 const past=past352(w), rows=[], current=w.marketSnapshot||w.teams;
 const finished=(w.history||[]).find(y=>y.year===w.year);
 const source=finished?.teams||current, annual=new Map();
 for(const t of source)for(const p of t.players||[]){let a=annual.get(p.id);if(!a){a={};annual.set(p.id,a);}for(const k of Object.keys(labels352))a[k]=(a[k]||0)+(Number(p[k])||0);}
 for(const [team,t] of w.teams.entries()){if(scope==='own'&&team!==w.club)continue;for(const p of t.players){
 const keys=p.pos==='投'?['w','pk','sv','hd']:['h','hr','rbi','sb'];
 for(const k of keys){const now=annual.get(p.id)?.[k]||0, value=period==='career'?now+(past.totals.get(p.id)?.[k]||0):now;
 const target=period==='career'?milestone352[k].find(n=>n>value):(past.best[k]>0?past.best[k]+1:undefined);
 if(target==null||target-value>range)continue;
 rows.push({id:p.id,name:p.name,team:t.name,teamId:team,k,value,target,left:target-value,farm:!!p.farm});
 }}}
 return rows.sort((a,b)=>a.left-b.left||a.teamId-b.teamId||a.id-b.id);
}
function milestoneView4140(){const el=$('milestone4140');if(!el||!s)return;
 const rows=milestoneRows4140(s,milestoneScope4140,milestonePeriod4140,milestoneRange4140), e=escape252;
 const opts=(items,v)=>items.map(([k,n])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${n}</option>`).join('');
 el.innerHTML=`<label>球団 <select onchange="milestoneScope4140=this.value;milestoneView4140()">${opts([['own','自球団'],['all','全球団']],milestoneScope4140)}</select></label> <label>記録 <select onchange="milestonePeriod4140=this.value;milestoneView4140()">${opts([['career','通算の節目'],['year','過去年度最高の更新']],milestonePeriod4140)}</select></label> <label>残り <select onchange="milestoneRange4140=Number(this.value);milestoneView4140()">${opts([1,5,10,20,50,100].map(n=>[n,n+'以内']),milestoneRange4140)}</select></label><p><small>保存済み一軍公式戦成績から集計。現役選手のみ。二軍所属も対象。単年は過去終了年度の最高値を1上回る目標です。自動停止条件を登録できます（試合日単位で自動停止）。</small></p><p>該当 ${rows.length}件${rows.length>100?'（先頭100件）':''}</p>`+(rows.length?`<div class="scroll"><table><tr><th>選手</th><th>球団</th><th>記録</th><th>現在</th><th>目標</th><th>残り</th><th>停止設定</th></tr>${rows.slice(0,100).map(r=>`<tr class="${r.teamId===s.club?'own':''}"><td><button onclick="openPlayer224(${Number(r.id)})">${name4197(r.id,r.name,r.pos)}</button>${r.farm?' 二軍':''}</td><td>${e(r.team)}</td><td>${labels352[r.k]}</td><td>${r.value}</td><td>${r.target}</td><td><b class="${r.left<=5?'milestoneNear4140':''}">あと${r.left}</b></td><td><button onclick="addMilestone4142(${Number(r.id)},'${r.k}',${r.target},'${milestonePeriod4140}')">登録</button></td></tr>`).join('')}</table></div>`:'<p>条件に該当する選手はいません。</p>');
}
const render4140=render;render=function(){const r=render4140();if($('milestonePanel4140')?.open)milestoneView4140();return r;};
// 4.14.1: synthetic milestone fixture, restricted to isolated developer saves.
function milestoneTestAllowed4141(){return !!(devMode41135&&testSize4133&&s?.testWorld4133===testSize4133&&db271?.name===expandedDB41128(testSize4133)&&idle4113()&&!blocked271&&!saveFailed291&&!busy41113&&!checkpointBusy4117&&s.day<s.schedule.length&&!s.marketSnapshot);}
function milestoneTestOptions4141(){const el=$('milestonePlayer4141');if(!el||!testSize4133||!s?.testWorld4133)return;const old=el.value;el.replaceChildren(...s.teams[s.club].players.filter(p=>!p.injury).map(p=>new Option(p.name+' / '+p.pos+' / '+(p.farm?'二軍':'一軍'),p.id)));if([...el.options].some(o=>o.value===old))el.value=old;milestoneTestMetrics4141();}
function milestoneTestMetrics4141(){const p=s?.teams?.[s.club]?.players.find(p=>p.id===Number($('milestonePlayer4141').value));const el=$('milestoneMetric4141'),old=el.value;el.replaceChildren(...(p?(p.pos==='投'?['w','pk','sv','hd']:['h','hr','rbi','sb']):[]).map(k=>new Option(labels352[k],k)));if([...el.options].some(o=>o.value===old))el.value=old;milestoneTestTargets4141();}
function milestoneTestTargets4141(){const el=$('milestoneTarget4141'),old=el.value,k=$('milestoneMetric4141').value;el.replaceChildren(...(milestone352[k]||[]).map(n=>new Option(n,n)));if([...el.options].some(o=>o.value===old))el.value=old;}
function seedMilestone4141(){const out=$('milestoneStatus4141');if(!milestoneTestAllowed4141()){out.textContent='検証専用枠の公式戦期間中、進行・保存終了後のみ設定できます。';return;}const p=s.teams[s.club].players.find(p=>p.id===Number($('milestonePlayer4141').value)&&!p.injury),k=$('milestoneMetric4141').value,target=Number($('milestoneTarget4141').value),left=Number($('milestoneLeft4141').value);if(!p||!(p.pos==='投'?['w','pk','sv','hd']:['h','hr','rbi','sb']).includes(k)||!milestone352[k].includes(target)||![1,2,5,10].includes(left))return;const past=past352(s).totals.get(p.id)?.[k]||0;const other=s.teams.flatMap(t=>t.players).filter(q=>q!==p&&q.id===p.id).reduce((a,q)=>a+(Number(q[k])||0),0);const next=target-left-past-other;if(next<0){out.textContent='過去成績が設定値を超えています。別の目標を選択してください。';return;}if(!confirm('検証専用枠の'+p.name+'の今季'+labels352[k]+'を '+next+' に変更します。試合数等は変更しません。通常セーブには影響しません。'))return;p[k]=next;baseline352=null;s.milestoneFixture4141={id:p.id,k,target,left,year:s.year,day:s.day};save();render();out.textContent=p.name+' / 通算'+labels352[k]+' '+(target-left)+' / 目標 '+target+' / あと'+left+'。人工成績のため検証枠専用。ホームの大記録一覧で確認してください。';}
const init4141=init;init=function(){init4141();if(testSize4133&&s?.testWorld4133===testSize4133&&$('milestoneTest4141')){$('milestoneTest4141').hidden=false;milestoneTestOptions4141();}};
// 4.14.2: persisted per-player milestone stop rules; no simulation hook yet.
function milestoneRules4142(){return Array.isArray(s?.milestoneRules4142)?s.milestoneRules4142:[];}
function milestoneEditAllowed4142(){return !!(s&&idle4113()&&!blocked271&&!saveFailed291&&!busy41113&&!checkpointBusy4117);}
function addMilestone4142(id,k,target,period){if(!milestoneEditAllowed4142())return alert('進行・保存終了後に設定してください');const r=milestoneRows4140(s,'all',period,100).find(x=>x.id===id&&x.k===k&&x.target===target);if(!r)return alert('対象記録が見つかりません');const rules=milestoneRules4142();if(rules.some(x=>x.id===id&&x.k===k&&x.target===target&&x.period===period&&(period==='career'||x.year===s.year)))return alert('登録済みです');if(rules.length>=100)return alert('登録上限100件です');s.milestoneRules4142=[...rules,{id,k,target,period,year:s.year,left:Math.min(5,r.left),enabled:true}];save();milestoneRuleView4142();}
function editMilestone4142(i,key,value){if(!milestoneEditAllowed4142()){milestoneRuleView4142();return alert('進行・保存終了後に設定してください');}const rules=milestoneRules4142(),r=rules[i];if(!r)return;if(key==='delete')rules.splice(i,1);else if(key==='left'&&[1,2,5,10,20,50,100].includes(value))r.left=value;else if(key==='enabled')r.enabled=!!value;else return;save();milestoneRuleView4142();}
function milestoneRuleView4142(){const el=$('milestoneRules4142');if(!el||!s)return;const rules=milestoneRules4142(),players=new Map(s.teams.flatMap(t=>t.players.map(p=>[p.id,{p,t}])));el.innerHTML='<h3>大記録・自動停止条件</h3><small>一覧の登録ボタンから追加。条件を保存し、試合日単位で自動停止します。先発予定投手は登板前、野手・救援投手は実際の出場後に確認します。同じ試合日の接近停止は再開で通過し、達成停止は別に判定します。単年条件は登録年度のみ対象。</small><p>登録 '+rules.length+' / 100件</p>'+rules.map((r,i)=>{const x=players.get(r.id);return `<div style="padding:8px 0;border-bottom:1px solid #dbe2e8"><b>${(x?nameHTML2934(x.p):'現役対象外')} ／ ${escape252(x?.t.name||'—')}</b><p>${r.period==='career'?'通算':r.year+'年'} ${escape252(labels352[r.k]||r.k)} ${r.target} ／ 残り <select onchange="editMilestone4142(${i},'left',Number(this.value))">${[1,2,5,10,20,50,100].map(n=>`<option ${n===r.left?'selected':''}>${n}</option>`).join('')}</select> 以内</p><label><input type="checkbox" ${r.enabled?'checked':''} onchange="editMilestone4142(${i},'enabled',this.checked)">有効</label> <button onclick="editMilestone4142(${i},'delete')">解除</button></div>`;}).join('');}
const milestoneRules4202=milestoneRuleView4142;milestoneRuleView4142=function(){const r=milestoneRules4202();const el=$('milestoneRules4142');if(el&&s)paintNames2934(el);return r;};
const milestoneView4142Base=milestoneView4140;milestoneView4140=function(){milestoneView4142Base();milestoneRuleView4142();};
// 4.14.3: check registered milestones at automatic regular-day boundaries.
function milestoneHits4143(w){
 const rules=(w.milestoneRules4142||[]).filter(r=>r.enabled&&(r.period==='career'||r.period==='year'&&r.year===w.year)&&Object.hasOwn(labels352,r.k)&&Number.isFinite(r.target)&&r.left>0);
 if(!rules.length)return [];
 const ids=new Set(rules.map(r=>r.id)), active=new Map(), annual=new Map();
 for(const t of w.teams)for(const p of t.players)if(ids.has(p.id))active.set(p.id,{p,t});
 const source=(w.history||[]).find(y=>y.year===w.year)?.teams||w.marketSnapshot||w.teams;
 for(const t of source)for(const p of t.players||[])if(ids.has(p.id)){const a=annual.get(p.id)||{};for(const k of Object.keys(labels352))a[k]=(a[k]||0)+(Number(p[k])||0);annual.set(p.id,a);}
 const past=past352(w);
 return rules.flatMap(r=>{const x=active.get(r.id);if(!x)return [];const value=(annual.get(r.id)?.[r.k]||0)+(r.period==='career'?(past.totals.get(r.id)?.[r.k]||0):0);return [{r,name:x.p.name,value,left:r.target-value,p:x.p,t:x.t}];});
}
function milestoneStop4143(hits,draw=true){
 stop156();autoError156='大記録で自動停止：'+hits.map(x=>x.name+' '+labels352[x.r.k]+' '+x.r.target+(x.left>0?' あと'+x.left:' 達成')).join(' ／ ');
 if(draw)render();
}
const advance4143=advance;
// One session-local acknowledgement per rule and trial/season/game day.
let milestoneDay4215=null, milestoneAuto4215=null;
function milestoneSeen4215(w){
 if(!milestoneDay4215||milestoneDay4215.world!==w||milestoneDay4215.year!==w.year||milestoneDay4215.day!==w.day)
  milestoneDay4215={world:w,year:w.year,day:w.day,seen:new Set()};
 return milestoneDay4215.seen;
}
function milestoneKey4215(r){return JSON.stringify([r.id,r.k,r.target,r.period,r.period==='year'?r.year:null]);}
function near4215(x){return x.left>0&&x.left<=x.r.left;}
// Run after automatic roster preparation, before any official game or daily fatigue update.
function milestoneBeforeDay4215(){
 const ctx=milestoneAuto4215;
 if(!ctx||ctx.world!==s||ctx.year!==s.year||ctx.day!==s.day||auto156===null||!autoMilestone4214('near'))return false;
 const selected=new Map();
 const scheduled=new Set((s.schedule[s.day]||[]).flat());
 const hits=milestoneHits4143(s).filter(x=>{
  if(!near4215(x)||x.p.pos!=='投'||x.p.farm||x.p.injury||ctx.seen.has(milestoneKey4215(x.r)))return false;
  if(!selected.has(x.t)){
   const i=s.teams.indexOf(x.t);
   if(!scheduled.has(i))selected.set(x.t,null);
   else {
    const farewell=farewellPlans452(x.t).find(f=>f.p.pos==='投'&&['one','inning','normal'].includes(f.mode));
    // For AI, preview the same roster preparation and fatigue reduction on an isolated copy.
    let q;
    if(x.t===s.teams[s.club])q=nextStarter4120(s,x.t,s.day);
    else {
     const preview=JSON.parse(JSON.stringify(x.t));
     for(const p of preview.players)p.fatigue=Math.max(0,(p.fatigue||0)-12);
     matchRoster255(preview,true);
     q=nextStarter4120(s,preview,s.day);
    }
    selected.set(x.t,(farewell?.p||q)?.id??null);
   }
  }
  return selected.get(x.t)===x.r.id;
 });
 if(!hits.length)return false;
 for(const x of hits)ctx.seen.add(milestoneKey4215(x.r));
 milestoneStop4143(hits,false);
 return true;
}
function milestoneAppeared4215(w){
 const ids=new Set();
 for(const g of w.last||[])for(const side of g.box266||[])for(const p of side||[])if(p.g>0||p.pa>0||p.outs>0)ids.add(p.id);
 return ids;
}
advance=function(n){
 if(!(n>0&&auto156!==null&&!live&&s.day<seasonLength493(s.teams)))return advance4143(n);
 if(!autoMilestone4214('near')&&!autoMilestone4214('achieved'))return advance4143(n);
 const before=milestoneHits4143(s).filter(x=>x.left>0);
 if(!before.length)return advance4143(n);
 const world=s,day=s.day,year=s.year,seen=milestoneSeen4215(s),prev=milestoneAuto4215;
 milestoneAuto4215={world,day,year,seen};
 let result;
 try{result=advance4143(1);}finally{milestoneAuto4215=prev;}
 if(s===world&&s.year===year&&s.day===day+1){
  const appeared=milestoneAppeared4215(s),oldRules=new Map(before.map(x=>[milestoneKey4215(x.r),x]));
  const hit=milestoneHits4143(s).filter(x=>{
   const key=milestoneKey4215(x.r),old=oldRules.get(key);
   if(!old||!appeared.has(x.r.id))return false;
   if(x.left<=0)return autoMilestone4214('achieved');
   return autoMilestone4214('near')&&near4215(x)&&!seen.has(key);
  });
  if(hit.length){for(const x of hit)if(x.left>0)seen.add(milestoneKey4215(x.r));milestoneStop4143(hit);}
 }
 return result;
};
const render4143=render;
render=function(){const result=render4143();const el=$('autoPanel156');if(el&&autoError156.startsWith('大記録で自動停止：')){const msg=document.createElement('p');msg.className='farewell4134';msg.textContent=autoError156+'。オート再開・観戦・手動進行ができます。';el.append(msg);const d=$('progress279');if(d)d.open=true;}return result;};
// 4.14.4: pause live observation before an eligible play, after substitutions.
let watchMilestones4144=[], watchPause4144=null, watchBatch4144=false;
function watchNear4144(){
 if(!live)return [];const f=live.frame;
 return watchMilestones4144.flatMap(x=>{const r=x.r,p=x.p,left=r.target-(x.offset+(Number(p[r.k])||0));
 const relevant=r.k==='sb'?f.runnerIds?.[0]===p.id&&!f.bases[1]:r.k==='pk'?f.pitcherId===p.id:['h','hr','rbi'].includes(r.k)&&f.batterId===p.id;
 return relevant&&left>0&&left<=r.left?[{name:p.name,r,left}]:[];});
}
const startWatch4144=watchStart;watchStart=function(){if(live)return;watchPause4144=null;const hits=milestoneHits4143(s),players=new Map(s.teams.flatMap(t=>t.players.map(p=>[p.id,p])));watchMilestones4144=hits.flatMap(x=>{const p=players.get(x.r.id);return p?[{r:x.r,p,offset:x.value-(Number(p[x.r.k])||0)}]:[];});return startWatch4144();};
function pauseWatch4144(){const hits=watchNear4144();if(!hits.length)return false;stopWatch();watchPause4144=live.frame;return true;}
const drawWatch4144=drawWatch;drawWatch=function(){if(live&&(timer!==null||watchBatch4144))pauseWatch4144();drawWatch4144();if(!live)return;const hits=watchNear4144(),el=$('results')?.querySelector('.score');if(hits.length&&el)el.insertAdjacentHTML('afterend',farewellLabel4134('大記録'+(watchPause4144===live.frame?'で観戦停止':'接近')+'：'+hits.map(x=>x.name+' '+labels352[x.r.k]+' '+x.r.target+' あと'+x.left).join(' ／ ')+'。次のプレーで進行できます。'));};
const autoWatch4144=autoWatch;autoWatch=function(ms){if(live&&watchNear4144().length){pauseWatch4144();drawWatch();return;}return autoWatch4144(ms);};
function batchWatch4144(half){if(!live)return;stopWatch();const f=live.frame;watchBatch4144=true;try{while(live&&(!half||live.frame.inn===f.inn&&live.frame.side===f.side)){if(pauseWatch4144()){drawWatch();break;}stepWatch();if(live&&watchPause4144===live.frame)break;}}finally{watchBatch4144=false;}}
const skipWatch4144=skipWatch;skipWatch=function(){if(live&&watchMilestones4144.length)return batchWatch4144(false);return skipWatch4144();};
const inningWatch4144=inningWatch;inningWatch=function(){if(live&&watchMilestones4144.length)return batchWatch4144(true);return inningWatch4144();};

// 4.14.5: achievement notices for watched regular games; no synthetic stat changes.
let achievementLive4145=null;
function achievementText4145(e){return e.name+' '+(e.period==='year'?'単年歴代記録':'通算')+labels352[e.k]+' '+e.target+' 達成！';}
function achievementSetup4145(pair){
 const past=past352(s), rows=[];
 for(const i of pair)for(const p of s.teams[i].players){for(const k of (p.pos==='投'?['w','pk','sv','hd']:['h','hr','rbi','sb'])){
 const v=Number(p[k])||0, offset=past.totals.get(p.id)?.[k]||0;
 rows.push({p,k,period:'career',offset,prev:v+offset,targets:milestone352[k].filter(n=>n>v+offset)});
 const best=past.best[k]||0;if(best>0&&v<=best)rows.push({p,k,period:'year',offset:0,prev:v,targets:[best+1]});
 }}return {rows,events:[],frame:null,latest:[]};
}
function achievementScan4145(ctx,frame){
 const fresh=[];for(const x of ctx.rows){const v=x.offset+(Number(x.p[x.k])||0);for(const target of x.targets)if(x.prev<target&&v>=target){const e={id:x.p.id,name:x.p.name,k:x.k,period:x.period,target,inn:frame?.inn??null,side:frame?.side??null};fresh.push(e);ctx.events.push(e);}x.prev=v;}
 return fresh;
}
const steps4145=gameSteps;gameSteps=function*(h,a){
 if(!achievementLive4145||achievementLive4145.pair[0]!==h||achievementLive4145.pair[1]!==a)return yield* steps4145(h,a);
 const ctx=achievementLive4145,it=steps4145(h,a);let r=it.next();while(!r.done){const f=r.value;const fresh=achievementScan4145(ctx,ctx.frame||f);ctx.latest=fresh;ctx.frame=f;if(fresh.length&&f.logs?.length)f.logs.at(-1).achievement4145=fresh;const cmd=yield f;r=it.next(cmd);}
 const fresh=achievementScan4145(ctx,ctx.frame);ctx.latest=fresh;r.value.achievement4145=ctx.events.slice();if(fresh.length&&r.value.logs?.length){const last=r.value.logs.at(-1);last.achievement4145=[...(last.achievement4145||[]),...fresh];}
 const stored=(s.results266||[]).at(-1);if(stored&&stored.year===s.year&&stored.day===s.day+1&&stored.h===h&&stored.a===a)stored.achievement4145=r.value.achievement4145;
 return r.value;
};
const start4145=watchStart;watchStart=function(){if(live)return;const pair=s.schedule[s.day]?.find(g=>g.includes(s.club));achievementLive4145=pair?Object.assign(achievementSetup4145(pair),{pair}):null;const r=start4145();if(!live)achievementLive4145=null;return r;};
const draw4145=drawWatch;drawWatch=function(){draw4145();const el=$('results')?.querySelector('.score');const events=live?achievementLive4145?.latest:replay?.g.logs?.[replay.i-1]?.achievement4145;if(el&&events?.length){el.insertAdjacentHTML('afterend',farewellLabel4134('★ 大記録達成！ '+events.map(achievementText4145).join(' ／ ')));if(live){stopWatch();watchPause4144=live.frame;}}};
const finish4145=finishWatch;finishWatch=function(g){achievementLive4145=null;return finish4145(g);};
const cancel4145=cancelWatch;cancelWatch=function(){const r=cancel4145();if(!live)achievementLive4145=null;return r;};
const result4145=result266;result266=function(){result4145();const games=s.results266||[],g=games[resultIndex266]||games.at(-1),el=$('result266');if(!g||!el)return;const events=g.achievement4145||[];if(events.length)el.insertAdjacentHTML('afterbegin',farewellLabel4134('★ 大記録達成：'+events.map(achievementText4145).join(' ／ ')));};

const skip4145=skipWatch;skipWatch=function(){if(live&&achievementLive4145)return batchWatch4144(false);return skip4145();};
const inning4145=inningWatch;inningWatch=function(){if(live&&achievementLive4145)return batchWatch4144(true);return inning4145();};

// 4.14.6: read-only milestone audit; synthetic boundary tests use detached objects.
function auditMilestone4146(){
 const out=$('milestoneAudit4146');if(!out)return;
 if(!devMode41135||!testSize4133||!s||!idle4113()){out.textContent='検証専用枠で進行終了後に実行してください。';return;}
 const raw=JSON.stringify(s),lines=[];let bad=0;
 const check=(label,ok)=>{lines.push(label+'：'+(ok?'正常':'要確認'));if(!ok)bad++;};
 try{
 const rules=milestoneRules4142(),keys=rules.map(r=>[r.id,r.k,r.target,r.period,r.period==='year'?r.year:0].join(':'));
 check('検証枠の分離',s.testWorld4133===testSize4133&&db271?.name===expandedDB41128(testSize4133));
 check('停止条件の上限・重複',rules.length<=100&&new Set(keys).size===keys.length);
 check('停止条件の形式',rules.every(r=>Object.hasOwn(labels352,r.k)&&['career','year'].includes(r.period)&&Number.isFinite(r.target)&&r.target>0&&[1,2,5,10,20,50,100].includes(r.left)&&typeof r.enabled==='boolean'));
 const hits=milestoneHits4143(s);check('残り数の整合性',hits.every(x=>Number.isFinite(x.value)&&x.left===x.r.target-x.value));
 const p={id:-1,name:'検査用',h:1999},ctx={rows:[{p,k:'h',period:'career',offset:0,prev:1999,targets:[2000]}],events:[]};
 check('達成前は通知なし',achievementScan4145(ctx,{inn:1,side:0}).length===0);p.h=2000;
 check('達成時に通知',achievementScan4145(ctx,{inn:1,side:0}).length===1&&ctx.events[0].target===2000);
 check('同一達成の再通知なし',achievementScan4145(ctx,{inn:1,side:0}).length===0&&ctx.events.length===1);
 let count=0,logs=0;for(const g of s.results266||[]){const es=g.achievement4145||[];count+=es.length;const valid=e=>e&&Object.hasOwn(labels352,e.k)&&['career','year'].includes(e.period)&&Number.isFinite(e.target)&&e.target>0;const key=e=>[e.id,e.k,e.period,e.target].join(':');if(es.length){check('第'+g.day+'試合日 達成履歴の形式・重複',es.every(valid)&&new Set(es.map(key)).size===es.length);const le=(g.logs||[]).flatMap(l=>l.achievement4145||[]);logs+=le.length;check('第'+g.day+'試合日 再観戦記録との対応',le.every(e=>valid(e)&&es.some(x=>key(x)===key(e))));}}
 lines.push('登録 '+rules.length+'件 / 有効な現役対象 '+hits.length+'件','保存済み達成 '+count+'件 / 再観戦通知 '+logs+'件');if(!count)lines.push('保存済み達成なし：実試合で達成後、試合終了まで進めて再検査してください。');
 }catch(e){bad++;lines.push('検査エラー：'+e.message);}
 check('元データ変更なし',JSON.stringify(s)===raw);
 out.textContent=[bad?'大記録内部検査：要確認 '+bad+'件':'大記録内部検査：正常',...lines,'実際の自動停止・再観戦表示・再起動後の復元は別途確認','読取のみ・保存変更なし'].join('\n');
}

// Boot is deferred until all version-specific declarations are initialized.

// 4.15.0: live pitcher identity and actual completed batting matchups, not estimated pitches.
const draw4150=drawWatch;
drawWatch=function(){
 const result=draw4150();
 const scores=$('results')?.querySelectorAll('.score');
 const anchor=scores?.[1]||scores?.[0];
 if(!anchor)return result;
 const f=live?.frame, last=replay?.g.logs?.[replay.i-1];
 const name=f?.pitcher||last?.p;
 if(!name)return result;
 const panel=document.createElement('p');panel.className='watchPitcher4150';
 panel.textContent=f?'現在の投手：'+name+' ／ 対戦打者 '+(f.pitcherFaced4150??0)+'人': '直前のプレーの投手：'+name;
 anchor.append(panel);return result;
};

// 4.15.3: show substitution events newly reached in the live frame or replay.
function substitutionText4153(x){const ev=x.event||'';if(ev==='投手交代')return (x.farewellPitch4154?'引退試合・':'')+'投手交代：'+x.b+' → '+x.p;if(/代打|代走|守備交代|引退試合・交代/.test(ev))return ev+(x.position4154?'（'+x.position4154+'）':'')+'：'+(x.replaced4153?x.replaced4153+' → ':'')+x.b;return '';}
const draw4153=drawWatch;let subFrame4153=null,subCount4153=0,subLogs4153=null,subMessages4153=[];
drawWatch=function(){const result=draw4153();const f=live?.frame,logs=f?.logs||replay?.g.logs,frame=f||replay?.g.logs?.[replay.i-1];if(!logs||!frame)return result;const end=live?logs.length:replay.i;if(logs!==subLogs4153||end<subCount4153){subCount4153=0;subLogs4153=logs;subFrame4153=null;}if(frame!==subFrame4153){subMessages4153=logs.slice(live?subCount4153:Math.max(0,end-1),end).map(substitutionText4153).filter(Boolean);subCount4153=end;subFrame4153=frame;}const anchor=$('results')?.querySelectorAll('.score');const el=anchor?.[1]||anchor?.[0];if(el&&subMessages4153.length){const p=document.createElement('p');p.className='farewell4134';p.textContent=subMessages4153.join(' ／ ');el.insertAdjacentElement('afterend',p);}return result;};

// 4.15.5: current-game deltas, only for watched games; no extra saved logs.
const todayKeys4155=['ab','h','hr','rbi','bb','hbp','k','sb','outs','ph','pk','pbb','phbp','er'];
function todayDelta4155(p,base){const old=base.get(p.id);if(!old)return null;return Object.fromEntries(todayKeys4155.map(k=>[k,(Number(p[k])||0)-old[k]]));}
function todayBatText4155(x){return `本日：${x.ab}打数 ${x.h}安打 ${x.hr}本塁打 ${x.rbi}打点 ／ ${x.bb+x.hbp}四死球 ${x.k}三振 ${x.sb}盗塁`;}
function todayPitchText4155(x){return `本日：${Math.floor(x.outs/3)}${x.outs%3?' '+x.outs%3+'/3':''}回 ${x.ph}被安打 ${x.pk}奪三振 ／ ${x.pbb+x.phbp}与四死球 ${x.er}自責点`;}
const draw4155=drawWatch;drawWatch=function(){const result=draw4155();const f=live?.frame;if(!f)return result;const panel=$('results')?.querySelector('.watchPitcher4150');if(!panel)return result;for(const [data,format,before] of [[f.todayBat4155,todayBatText4155,true],[f.todayPitch4155,todayPitchText4155,false]]){if(!data)continue;const el=document.createElement('div');el.className='watchToday4155';el.textContent=format(data);if(before)panel.before(el);else panel.append(el);}return result;};

// 4.15.6: presentation only; preserve all watch actions and saved data.
const draw4156=drawWatch;drawWatch=function(){const result=draw4156();const root=$('results'),panel=root?.querySelector('.watchSituation4156');if(!panel)return result;const field=panel.parentElement.querySelector('svg[aria-label^="走者"]')?.parentElement;if(field)field.classList.add('watchField4156');const notices=Array.from(root.querySelectorAll('.farewell4134'));if(notices.length){const group=document.createElement('div');group.className='watchNotices4156';panel.after(group);for(const notice of notices)group.append(notice);}return result;};

// 4.16.0: highlight existing achievement events without changing simulation or saves.
let celebrationKey4160=null;
function celebrationTitle4160(e){return (e.period==='year'?'単年歴代記録更新':'通算記録達成');}
const draw4160=drawWatch;
drawWatch=function(){const result=draw4160();const root=$('results');const panel=root?.querySelector('.watchSituation4156');if(!panel)return result;
 const events=live?achievementLive4145?.latest:replay?.g.logs?.[replay.i-1]?.achievement4145;
 if(!events?.length){celebrationKey4160=null;return result;}
 const key=live?live.frame:replay.g.logs[replay.i-1];
 const card=document.createElement('div');card.className='celebration4160'+(key!==celebrationKey4160?' celebrationNew4160':'');card.setAttribute('role','status');
 for(const e of events){const item=document.createElement('div');item.className='celebrationItem4160';for(const [cls,txt] of [['celebrationLabel4160',celebrationTitle4160(e)],['celebrationName4160',e.name],['celebrationRecord4160',(labels352[e.k]||e.k)+' '+Number(e.target).toLocaleString('ja-JP')],['celebrationLabel4160','達成おめでとう！']]){const el=document.createElement('div');el.className=cls;el.textContent=txt;item.append(el);}card.append(item);}
 const group=root.querySelector('.watchNotices4156');(group||panel).after(card);celebrationKey4160=key;return result;
};

// 4.16.1: farewell appearance and confirmed departure presentation.
let farewellFrame4161=null;
function farewellScenes4161(f,logs,end,plans,replaying){
 const out=[];const last=logs[end-1];
 for(const p of plans){
 const batting=p.pos!=='投';
 const matches=x=>batting?x.bid===p.id:x.pid===p.id;
 const plays=logs.slice(0,end).filter(matches);
 const departure=last&&(batting?last.event==='引退試合・交代'&&last.replaced4153===p.name:last.event==='投手交代'&&last.b===p.name&&last.farewellPitch4154);
 const finalReplay=replaying&&last&&matches(last)&&!logs.slice(end).some(matches);
 if(departure||finalReplay)out.push({name:p.name,label:batting?'最後の打席を終えて':'最後の登板を終えて',detail:plays.at(-1)?.event||'現役生活に拍手を'});
 else if(!replaying&&f&&(batting?f.batterId===p.id:f.pitcherId===p.id))out.push({name:p.name,label:batting?'引退試合・打席':'引退試合・登板',detail:'最後の勇姿を見届けよう'});
 }
 return out;
}
const draw4161=drawWatch;
drawWatch=function(){const result=draw4161();const root=$('results'),panel=root?.querySelector('.watchSituation4156');if(!panel)return result;
 const f=live?.frame,logs=f?.logs||replay?.g.logs||[],end=live?logs.length:replay?.i||0;
 const plans=live?farewellPlanned4134(s.day+1): (replay?.g.farewell452||[]).filter(x=>x.appeared).map(x=>({...x,pos:['one','inning','normal','relief','reliefnormal','closer'].includes(x.mode)?'投':'野'}));
 const scenes=farewellScenes4161(f,logs,end,plans,!live);if(!scenes.length){farewellFrame4161=null;return result;}
 const key=f||logs[end-1],card=document.createElement('div');card.className='celebration4160 farewellScene4161'+(key!==farewellFrame4161?' celebrationNew4160':'');card.setAttribute('role','status');
 for(const scene of scenes){const item=document.createElement('div');item.className='celebrationItem4160';for(const [cls,txt] of [['celebrationLabel4160',scene.label],['celebrationName4160',scene.name+' 選手'],['celebrationRecord4160',scene.detail],['celebrationLabel4160','長年のご活躍、お疲れさまでした']]){const el=document.createElement('div');el.className=cls;el.textContent=txt;item.append(el);}card.append(item);}
 const anchor=root.querySelector('.celebration4160')||root.querySelector('.watchNotices4156')||panel;anchor.after(card);farewellFrame4161=key;return result;
};

// 4.16.2: derive walk-off scenes from the actual scoring play, including extra innings.
function walkoff4162(logs,end){
 let x=logs?.[end-1];if(x?.event==='引退試合・交代')x=logs[end-2];if(!x||x.side!==1||x.inn<9||!Array.isArray(x.runs)||!(x.sc>0)||!(x.runs[1]>x.runs[0])||x.runs[1]-x.sc>x.runs[0])return null;
 return x;
}
function walkoffCard4162(g,x){
 const card=document.createElement('div');card.className='celebration4160 walkoff4162 celebrationNew4160';card.setAttribute('role','status');
 const label=x.event==='本塁打'?'サヨナラ本塁打！':/安打|塁打/.test(x.event)?'サヨナラタイムリー！':'サヨナラ勝利！';
 for(const [cls,txt] of [['celebrationLabel4160',x.inn+'回裏・試合終了'],['celebrationRecord4160',label],['celebrationName4160',s.teams[g.h].name+' 勝利'],['celebrationLabel4160',x.b+' ／ '+x.event],['celebrationName4160',s.teams[g.a].name+' '+x.runs[0]+' − '+x.runs[1]+' '+s.teams[g.h].name]]){const el=document.createElement('div');el.className=cls;el.textContent=txt;card.append(el);}return card;
}
// Result rendering owns the walk-off card; do not prepend a second card on finish.
const draw4162=drawWatch;drawWatch=function(){const r=draw4162();if(replay){const x=walkoff4162(replay.g.logs,replay.i);const root=$('results');if(x&&root){const anchor=root.querySelector('.watchSituation4156');if(anchor)anchor.after(walkoffCard4162(replay.g,x));else root.prepend(walkoffCard4162(replay.g,x));stopWatch();}}return r;};
const result4162=result266;result266=function(){const r=result4162();const games=s.results266||[],g=games[resultIndex266]||games.at(-1)||s.last.find(x=>x.h===s.club||x.a===s.club);const x=walkoff4162(g?.logs,g?.logs?.length);if(x)$('result266')?.prepend(walkoffCard4162(g,x));return r;};

// 4.16.3: use existing official clinch events, scoped to the selected game day.
function leagueScenes4163(world,g){
 if(!g||g.postNames4216||!world.magic320||world.magic320.year!==g.year)return [];
 return (world.magic320.events||[]).filter(e=>e.day===g.day&&e.text==='リーグ優勝決定！').filter((e,i,a)=>a.findIndex(x=>x.team===e.team)===i);
}
function leagueCard4163(world,g,events){
 const card=document.createElement('div');card.className='celebration4160 leagueScene4163';card.setAttribute('role','status');
 for(const e of events){const i=world.teams.findIndex(t=>t.name===e.team);const item=document.createElement('div');item.className='celebrationItem4160';
 for(const [cls,txt] of [['celebrationLabel4160',g.year+'年 第'+g.day+'試合日'],['celebrationRecord4160','リーグ優勝決定！'],['celebrationName4160',e.team],['celebrationLabel4160',i===world.club?'優勝おめでとう！':'リーグ制覇']]){const el=document.createElement('div');el.className=cls;el.textContent=txt;item.append(el);}card.append(item);}return card;
}
const result4163=result266;result266=function(){const r=result4163();const root=$('result266'),games=s.results266||[],g=games[resultIndex266]||games.at(-1);if(!root)return r;root.querySelectorAll('.leagueScene4163').forEach(x=>x.remove());const events=leagueScenes4163(s,g);if(events.length)root.prepend(leagueCard4163(s,g,events));return r;};
const draw4163=drawWatch;drawWatch=function(){const r=draw4163();if(!live&&replay&&replay.i===replay.g.logs.length){const events=leagueScenes4163(s,replay.g),root=$('results');if(events.length&&root&&!root.querySelector('.leagueScene4163')){const anchor=root.querySelector('.walkoff4162')||root.querySelector('.watchSituation4156');const card=leagueCard4163(s,replay.g,events);if(anchor)anchor.after(card);else root.prepend(card);stopWatch();}}return r;};

// 4.16.4: championship presentation from completed official Japan Series records.
function japanScene4164(c,g=null,n=null){
 const j=c?.japan340;if(!j?.done||!Array.isArray(j.ids)||!Array.isArray(j.w)||!j.games?.length)return null;
 const i=j.ids.indexOf(j.winner),last=j.games.at(-1);if(i<0||j.w[i]!==4||j.w[1-i]>=4)return null;
 if((last.hr>last.ar?last.h:last.ar>last.hr?last.a:null)!==j.winner)return null;
 if(g&&(g!==last||n<(g.logs||[]).length))return null;
 return {year:c.year,name:c.names[j.winner],opponent:c.names[j.ids[1-i]],wins:j.w[i],losses:j.w[1-i],game:j.games.length,mvp:j.mvp342?.name||''};
}
function japanCard4164(scene){const card=document.createElement('div');card.className='celebration4160 japanScene4164';card.setAttribute('role','status');for(const [cls,txt] of [['celebrationLabel4160',scene.year+'年 日本シリーズ 第'+scene.game+'戦'],['celebrationRecord4160','日本一決定！'],['celebrationName4160',scene.name],['celebrationLabel4160',scene.opponent+' に '+scene.wins+'勝 '+scene.losses+'敗'],['celebrationName4160',scene.mvp?'シリーズMVP：'+scene.mvp:''],['celebrationLabel4160','日本シリーズ制覇！']]){if(!txt)continue;const el=document.createElement('div');el.className=cls;el.textContent=txt;card.append(el);}return card;}
function placeJapan4164(host,scene){if(!host)return;host.querySelectorAll('.japanScene4164').forEach(el=>el.remove());if(scene)host.prepend(japanCard4164(scene));}
const paint4164=csPaint332;csPaint332=function(){const r=paint4164();const q=csReplay332;if(q)placeJapan4164($('csReplay332'),japanScene4164(q.c,q.g,q.n));return r;};
const view4164=japanView340;japanView340=function(){const r=view4164();placeJapan4164($('japan340'),japanScene4164(s?.cs330?.[japanYear340==='current'?s.year:japanYear340]));return r;};
const render4164=render;render=function(){const r=render4164();if(s)placeJapan4164($('postHome331'),s.day===seasonLength493(s.teams)&&!s.offStage?japanScene4164(s.cs330?.[s.year]):null);return r;};

// 4.16.5: session-only focused live watching, using the existing play engine.
let focus4165=null, focusEpoch4165=0, focusActive4165=false;
function focusDelay4165(f,id){return f&&(String(f.batterId)===id||String(f.pitcherId)===id)?1500:150;}
const stop4165=stopWatch;stopWatch=function(){focusEpoch4165++;focusActive4165=false;clearTimeout(timer);const r=stop4165();const b=document.querySelector(".focus4165 button");if(b){b.textContent="注目観戦を開始";b.disabled=!focus4165?.id;}return r;};
function focusStart4165(){
 stopWatch();if(!live||!focus4165||focus4165.game!==live)return;
 if(watchNear4144().length){pauseWatch4144();drawWatch();return;}
 focusActive4165=true;const epoch=focusEpoch4165;
 function queue(){if(epoch!==focusEpoch4165||!live||!focusActive4165)return;const ms=focusDelay4165(live.frame,focus4165.id);timer=setTimeout(()=>{if(epoch!==focusEpoch4165||!live||document.hidden){stopWatch();return;}if(watchNear4144().length){pauseWatch4144();drawWatch();return;}if(audioUtterance460){queue();return;}voiceMode461=ms===150?'fast':'normal';speed257=ms;stepWatch();queue();},ms);}
 unlock462();drawWatch();queue();
}
const draw4165=drawWatch;drawWatch=function(){const r=draw4165();if(!live){focus4165=null;return r;}const root=$('results'),controls=root?.querySelector('.watchControls4156');if(!controls)return r;
 if(focus4165?.game!==live)focus4165={game:live,id:''};
 const panel=document.createElement('div');panel.className='focus4165';const label=document.createElement('label');label.textContent='注目選手（自球団）';const select=document.createElement('select');select.setAttribute('aria-label','注目選手');select.add(new Option('選手を選択',''));
 for(const p of s.teams[s.club].players)select.add(new Option(p.name+' ／ '+p.pos,String(p.id)));
 select.value=focus4165.id;select.onchange=()=>{stopWatch();focus4165.id=select.value;drawWatch();};label.append(select);panel.append(label);
 const button=document.createElement('button');button.textContent=focusActive4165?'注目観戦中':'注目観戦を開始';button.disabled=!focus4165.id||focusActive4165;button.onclick=focusStart4165;panel.append(button);
 const info=document.createElement('small');info.textContent=focusActive4165?(focusDelay4165(live.frame,focus4165.id)===1500?'注目選手の出番：ゆっくり進行':'その他の選手：高速進行'):'対象の打席・登板は1.5秒、その他は0.15秒／プレー。';panel.append(info);controls.before(panel);return r;};

// 4.16.6: read-only synthetic checks of special-scene predicates and cards.
function auditScenes4166(){
 const out=$('sceneAudit4166');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='検証専用セーブで実行してください。';return;}
 const rows=[];function check(name,fn){try{rows.push([name,!!fn()]);}catch(e){rows.push([name,false]);}}
 const before=JSON.stringify(s);
 const x={side:1,inn:10,runs:[6,7],sc:1,event:'犠牲フライ',b:'検証選手'};
 check('延長サヨナラ判定',()=>walkoff4162([x],1)===x);
 check('同点・序盤・表の誤判定防止',()=>[{...x,runs:[6,6]},{...x,inn:8},{...x,side:0},{...x,sc:0}].every(y=>!walkoff4162([y],1)));
 check('サヨナラカード生成',()=>walkoffCard4162({a:0,h:1},x).querySelectorAll('.celebrationRecord4160').length===1);
 const g={year:2027,day:140},e={day:140,text:'リーグ優勝決定！',team:'検証球団'},w={magic320:{year:2027,events:[e,e]},teams:[{name:e.team}],club:0};
 check('リーグ優勝・同日重複防止',()=>leagueScenes4163(w,g).length===1);
 check('リーグ優勝・別日別年除外',()=>!leagueScenes4163(w,{...g,day:139}).length&&!leagueScenes4163(w,{...g,year:2028}).length);
 check('リーグ優勝カード生成',()=>leagueCard4163(w,g,[e]).textContent.includes('リーグ優勝決定！'));
 const last={h:0,a:1,hr:3,ar:2,logs:[x]},c={year:2027,names:['検証A','検証B'],japan340:{done:true,ids:[0,1],w:[4,2],winner:0,games:[last]}};
 check('日本一・4勝確定',()=>japanScene4164(c,last,1)?.wins===4);
 check('日本一・試合途中と未確定の除外',()=>!japanScene4164(c,last,0)&&!japanScene4164({...c,japan340:{...c.japan340,done:false}}));
 check('日本一カード重複防止',()=>{const host=document.createElement('div');const scene=japanScene4164(c);placeJapan4164(host,scene);placeJapan4164(host,scene);return host.querySelectorAll('.japanScene4164').length===1;});
 const p={id:123,name:'検証選手',pos:'中'};
 check('引退選手の打席演出',()=>farewellScenes4161({batterId:123},[],0,[p],false).length===1&&!farewellScenes4161({batterId:124},[],0,[p],false).length);
 check('引退選手の登板演出',()=>farewellScenes4161({pitcherId:123},[],0,[{...p,pos:'投'}],false).length===1);
 check('注目観戦・野手投手の速度差',()=>focusDelay4165({batterId:123},'123')===1500&&focusDelay4165({pitcherId:123},'123')===1500&&focusDelay4165({batterId:124,pitcherId:125},'123')===150);
 check('元データ変更なし',()=>before===JSON.stringify(s));
 out.textContent='特別演出内部検査：'+(rows.every(r=>r[1])?'正常':'要確認')+'\n'+rows.map(r=>r[0]+'：'+(r[1]?'正常':'要確認')).join('\n')+'\n大記録は下の専用検査で確認。\n実試合・再観戦・Safariの表示は別途確認。\n読取のみ・保存変更なし';
}

// 4.17.0: repaint late-rendered player labels using existing position palette.
const starter4170=starterView4120;starterView4120=function(){const r=starter4170();const el=$('nextStarter4120');if(el&&s)paintAll2931(el);return r;};
const retire4170=retirementView450;retirementView450=function(){const r=retire4170();const el=$('retirement450');if(el&&s)paintNames2934(el);return r;};
const result4170=result266;result266=function(){const r=result4170();const el=$('result266');if(el&&s)paintNames2934(el);return r;};

// 4.17.1: explicit retirement identity, including duplicate names.
const retire4171=retirementView450;retirementView450=function(){const r=retire4171();const el=$('retirement450');if(!el||!s)return r;const players=s.teams[s.club].players;const entries=retirementOwn451();for(const b of el.querySelectorAll('b')){if(b.querySelector('.name273')||b.classList.contains('name273'))continue;const name=b.textContent.trim();const matches=entries.filter(x=>x.name===name);if(matches.length!==1)continue;const p=players.find(p=>p.id===matches[0].id);if(p)paint273(b,p);}return r;};

// 4.17.2: scope live name coloring to the actual batting/fielding team.
function watchName4172(el,name,players,id){
 if(!el||!name)return;
 const matches=players.filter(p=>p.name===name),p=id!=null?players.find(p=>String(p.id)===String(id)&&p.name===name):matches.length===1?matches[0]:null;
 if(!p)return;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(walker.nextNode()){
 const n=walker.currentNode;if(n.parentElement.closest('.name273'))continue;const i=n.nodeValue.indexOf(name);if(i<0)continue;
 const span=document.createElement('span');span.textContent=name;paint273(span,p);const frag=document.createDocumentFragment();frag.append(n.nodeValue.slice(0,i),span,n.nodeValue.slice(i+name.length));n.replaceWith(frag);break;
 }
}
const draw4172=drawWatch;drawWatch=function(){const r=draw4172();if(!live&&!replay)return r;const root=$('results'),f=live?.frame||replay?.g?.logs?.[replay.i-1];if(!root||!f)return r;const pair=live?live.pair:[replay.g.h,replay.g.a];const bat=replay?.post4216?(replay.g.box266?.[f.side?0:1]||[]):s.teams[pair[f.side?0:1]]?.players||[],pit=replay?.post4216?(replay.g.box266?.[f.side?1:0]||[]):s.teams[pair[f.side?1:0]]?.players||[];
 watchName4172(root.querySelector('.watchBatter4151'),live?f.batter:f.b,bat,live?f.batterId:f.bid);
 watchName4172(root.querySelector('.watchNext4151'),f.nextBatter4151,bat,null);
 watchName4172(root.querySelector('.watchPitcher4150'),live?f.pitcher:f.p,pit,live?f.pitcherId:f.pid);
 return r;};

// 4.17.5: read-only design checks; synthetic DOM is detached after inspection.
function auditDesign4175(){
 const out=$('designAudit4175');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),rows=[];
 const check=(name,fn)=>{try{rows.push([name,!!fn()]);}catch(e){rows.push([name,false]);}};
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 check('捕手・内野・外野の基本色',()=>same(['捕','遊','外'].map(pos=>palette273({pos})[0]),['#9ec8f2','#f5df91','#b9e2b0']));
 check('複数守備位置・3色・同系色重複防止',()=>same(palette273({pos:'捕',extra:{apt:{一:1,二:1,外:1}}}),['#9ec8f2','#f5df91','#b9e2b0']));
 check('適性ゼロの色を除外',()=>palette273({pos:'遊',extra:{apt:{捕:0,外:0}}}).length===1);
 check('投手の先発・救援・兼任色',()=>same([palette273({pos:'投',roleApt248:{starter:1}}),palette273({pos:'投',roleApt248:{relief:1}}),palette273({pos:'投',roleApt248:{starter:1,closer:1}})],[['#e88c9a'],['#f7cbd2'],['#e88c9a','#f7cbd2']]));
 check('選手名の色付き要素生成',()=>{const el=document.createElement('span');paint273(el,{pos:'捕'});return el.classList.contains('name273')&&!!el.style.background&&!!el.style.color;});
 check('能力ランク S〜G',()=>same([90,80,70,60,50,40,20,0].map(rank),['S','A','B','C','D','E','F','G']));
 check('球速・未判明能力の表示',()=>value221({pos:'投'},0,80).includes('160 km/h')&&rankBadge(NaN).includes('abilityUnknown4171'));
 check('観戦時の同姓同名誤着色防止',()=>{const el=document.createElement('div');el.textContent='検証選手';const ps=[{id:1,name:'検証選手',pos:'捕'},{id:2,name:'検証選手',pos:'外'}];watchName4172(el,'検証選手',ps,null);if(el.querySelector('.name273'))return false;watchName4172(el,'検証選手',ps,2);return !!el.querySelector('.name273');});
 check('主要ナビゲーションの操作要素',()=>document.querySelectorAll('#tabs button').length>=6);
 check('元データ変更なし',()=>before===JSON.stringify(s));
 out.textContent='デザイン内部検査：'+(rows.every(r=>r[1])?'正常':'要確認')+'\n'+rows.map(r=>r[0]+'：'+(r[1]?'正常':'要確認')).join('\n')+'\n実際の余白・ボタン位置・Safariの表示は実機および第三者テストで確認。\n読取のみ・保存変更なし';
}

// 4.18.0: read-only regular-season batting baseline, weighted by actual opportunities.
function battingBaseline4180(teams){
 const {b,games,runs,bat}=balanceAggregate470(teams),n=k=>Number(b[k])||0,ratio=(a,d)=>d>0?a/d:null;
 const qualified=bat.filter(p=>{const t=teams.find(t=>t.players.includes(p));return p.pa>0&&p.pa>=Math.ceil(3.1*((+t.w||0)+(+t.l||0)+(+t.d||0)));});
 const avg=ratio(n('h'),n('ab')),obp=ratio(n('h')+n('bb')+n('hbp'),n('ab')+n('bb')+n('hbp')+n('sf')),slg=ratio(n('tb'),n('ab'));
 return {games,qualified,avg,obp,slg,ops:obp===null||slg===null?null:obp+slg,runs:ratio(runs,games),hits:ratio(n('h'),games),hr:ratio(n('hr'),games),walk:ratio(n('bb')+n('hbp'),games),k:ratio(n('k'),games),pa:n('pa'),bad:bat.filter(p=>p.h>p.ab||p.hr>p.h||p.tb<p.h||p.tb>4*p.h).length};
}
function auditBat4180(){
 const out=$('batAudit4180');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),teams=s.teams,fmt=(v,d=3)=>Number.isFinite(v)?v.toFixed(d):'—';
 const report=(label,ts)=>{const a=battingBaseline4180(ts),q=a.qualified;return [label+'：'+ts.length+'球団 / 延べ'+a.games+'球団試合 / '+a.pa+'打席',`打率 ${fmt(a.avg)} / 出塁率 ${fmt(a.obp)} / 長打率 ${fmt(a.slg)} / OPS ${fmt(a.ops)}`,`1球団1試合：得点 ${fmt(a.runs,2)} / 安打 ${fmt(a.hits,2)} / 本塁打 ${fmt(a.hr,2)} / 四死球 ${fmt(a.walk,2)} / 三振 ${fmt(a.k,2)}`,`規定打席到達 ${q.length}人 / 3割以上 ${q.filter(p=>p.ab>0&&p.h/p.ab>=.3).length}人 / 30本以上 ${q.filter(p=>p.hr>=30).length}人`, '基本成績の矛盾 '+a.bad+'件'];};
 const leaders=(key,rate)=>{const a=battingBaseline4180(teams);return (rate?a.qualified:teams.flatMap(t=>t.players.filter(p=>p.pos!=='投'&&p.pa>0))).filter(p=>metricValue(p,key)!==null).sort((x,y)=>metricValue(y,key)-metricValue(x,key)).slice(0,5).map(p=>p.name+' '+fmt(metricValue(p,key),rate?3:0)).join(' / ')||'—';};
 out.textContent=[`${s.year}年 第${s.day}試合日 / ${seasonLength493(teams)}試合予定`,...report('全球団',teams),...([...new Set(teams.map((t,i)=>teamLeague493(t,i)))].map(l=>report('リーグ '+(l+1),teams.filter((t,i)=>teamLeague493(t,i)===l))).flat()),'打率上位：'+leaders('avg',true),'本塁打上位：'+leaders('hr',false),'打点上位：'+leaders('rbi',false),s.day<100?'途中経過：100試合日以降の再検証を推奨。':'終盤の参考値：年度終了後の成績も確認。','元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'一軍の保存成績のみ。人工設定済みの検証枠は自然なバランス評価に使用しないでください。'].join('\n');
}

// 4.18.1: read-only pitching baseline.
function pitchingBaseline4181(teams){
 const {p,games,pit}=balanceAggregate470(teams),n=k=>Number(p[k])||0,ratio=(a,d)=>d>0?a/d:null;
 const q=teams.flatMap(t=>t.players.filter(x=>x.pos==='投'&&x.outs>0&&x.outs>=3*((+t.w||0)+(+t.l||0)+(+t.d||0))));
 const outs=n('outs');return {games,outs,q,pit,era:ratio(n('er')*27,outs),whip:ratio((n('ph')+n('pbb'))*3,outs),k9:ratio(n('pk')*27,outs),bb9:ratio(n('pbb')*27,outs),h9:ratio(n('ph')*27,outs),appear:ratio(n('g'),games),cg:n('cg275'),sho:n('sho275'),bad:pit.filter(x=>['outs','er','ph','pbb','pk','w','l','sv','hd'].some(k=>x[k]!=null&&(!Number.isFinite(Number(x[k]))||Number(x[k])<0))).length};
}
function auditPitch4181(){
 const out=$('pitchAudit4181');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),teams=s.teams,fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—';
 const report=(label,ts)=>{const a=pitchingBaseline4181(ts);return [`${label}：${ts.length}球団 / 延べ${a.games}球団試合`,`防御率 ${fmt(a.era)} / WHIP ${fmt(a.whip)}`,`9回平均：奪三振 ${fmt(a.k9)} / 与四球 ${fmt(a.bb9)} / 被安打 ${fmt(a.h9)}`,`1球団1試合平均登板人数 ${fmt(a.appear)} / 完投 ${a.cg} / 完封 ${a.sho}`,`規定投球回到達 ${a.q.length}人 / 防御率2点未満 ${a.q.filter(x=>metricValue(x,'era')<2).length}人 / 2点台 ${a.q.filter(x=>metricValue(x,'era')>=2&&metricValue(x,'era')<3).length}人`,`基本成績の異常 ${a.bad}件`];};
 const a=pitchingBaseline4181(teams),names=new Map(teams.flatMap(t=>t.players.map(p=>[p,t.name])));
 const leaders=(k,rate=false)=>[...(rate?a.q:a.pit.filter(p=>p.g>0))].filter(p=>metricValue(p,k)!==null).sort((x,y)=>(rate?1:-1)*(metricValue(x,k)-metricValue(y,k))).slice(0,5).map(p=>p.name+'（'+names.get(p)+'） '+fmt(metricValue(p,k),rate?2:0)).join(' / ')||'—';
 out.textContent=[`${s.year}年 第${s.day}試合日 / ${seasonLength493(teams)}試合予定`,...report('全球団',teams),...[...new Set(teams.map((t,i)=>teamLeague493(t,i)))].flatMap(l=>report('リーグ '+(l+1),teams.filter((t,i)=>teamLeague493(t,i)===l))),'防御率上位：'+leaders('era',true),'勝利上位：'+leaders('w'),'奪三振上位：'+leaders('pk'),'セーブ上位：'+leaders('sv'),'ホールド上位：'+leaders('hd'),'元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'一軍保存成績のみ。人工設定済みデータは自然なバランス評価に使用しないでください。'].join('\n');
}

// 4.18.2: read-only running and fielding baseline; exclude incomplete fielding records from rates.
function fieldBaseline4182(teams){
 const {b,p,games,bat,pit}=balanceAggregate470(teams),all=[...bat,...pit],n=(o,k)=>Number(o[k])||0,ratio=(a,d)=>d>0?a/d:null;
 const sb=n(b,'sb')+n(p,'sb'),cs=n(b,'cs')+n(p,'cs'),errors=n(b,'e')+n(p,'e');
 const complete=all.filter(x=>x.statYear275!=null&&!x.partial275),sum=(arr,k)=>arr.reduce((a,x)=>a+n(x,k),0),po=sum(complete,'po275'),as=sum(complete,'as275'),e=sum(complete,'e'),ca=sum(complete,'ca275'),cc=sum(complete,'cc275');
 return {games,sb,cs,errors,success:ratio(sb,sb+cs),sbGame:ratio(sb,games),attemptGame:ratio(sb+cs,games),errorGame:ratio(errors,games),fp:ratio(po+as,po+as+e),caught:ratio(cc,ca),ca,cc,po,as,complete:complete.length,total:all.length,partial:all.filter(x=>x.g>0&&(x.statYear275==null||x.partial275)).length,thirty:all.filter(x=>x.sb>=30).length,forty:all.filter(x=>x.sb>=40).length,bad:all.filter(x=>['sb','cs','e','po275','as275','ca275','cc275'].some(k=>x[k]!=null&&(!Number.isInteger(Number(x[k]))||Number(x[k])<0))||n(x,'cc275')>n(x,'ca275')).length};
}
function auditField4182(){
 const out=$('fieldAudit4182');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),teams=s.teams,fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—',pct=v=>v==null?'—':fmt(v*100,1)+'%';
 const report=(label,ts)=>{const a=fieldBaseline4182(ts);return [`${label}：${ts.length}球団 / 延べ${a.games}球団試合`,`盗塁 ${a.sb} / 盗塁死 ${a.cs} / 成功率 ${pct(a.success)}`,`1球団1試合：盗塁 ${fmt(a.sbGame)} / 企図 ${fmt(a.attemptGame)} / 失策 ${fmt(a.errorGame)}`,`30盗塁以上 ${a.thirty}人 / 40盗塁以上 ${a.forty}人`,`失策合計 ${a.errors} / 守備率 ${fmt(a.fp,3)} / 刺殺 ${a.po} / 補殺 ${a.as}`,`捕手盗塁阻止 ${a.cc}/${a.ca} / 阻止率 ${pct(a.caught)}`,`守備詳細の部分記録・未記録（出場者） ${a.partial}人 / 基本成績の異常 ${a.bad}件`];};
 const rows=teams.flatMap(t=>t.players.map(p=>({p,team:t.name}))),leaders=k=>rows.filter(x=>x.p[k]>0).sort((a,b)=>b.p[k]-a.p[k]).slice(0,5).map(x=>`${x.p.name}（${x.team}） ${x.p[k]}`).join(' / ')||'—';
 out.textContent=[`${s.year}年 第${s.day}試合日 / ${seasonLength493(teams)}試合予定`,...report('全球団',teams),...[...new Set(teams.map((t,i)=>teamLeague493(t,i)))].flatMap(l=>report('リーグ '+(l+1),teams.filter((t,i)=>teamLeague493(t,i)===l))),'盗塁上位：'+leaders('sb'),'失策上位：'+leaders('e'),'元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'守備率・阻止率は詳細記録が完全な選手のみの集計。刺殺・補殺はゲーム内記録に基づく参考値。人工設定済みデータは自然なバランス評価に使用しないでください。'].join('\n');
}

// 4.18.3: read-only age cohorts and matched prior-year ability comparisons.
function growthBaseline4183(teams,year){
 const rows=teams.flatMap(t=>t.players.map(p=>{
 const keys=indices221(p).filter(i=>!(p.pos==='投'&&i===0));
 const valid=keys.every(i=>Number.isFinite(p.a?.[i])&&p.a[i]>=0&&p.a[i]<=100);
 const prev=(p.extra?.history||[]).filter(h=>h.year===year-1&&Array.isArray(h.a)).at(-1);
 const comparable=valid&&prev&&keys.every(i=>Number.isFinite(prev.a[i])&&prev.a[i]>=0&&prev.a[i]<=100);
 const mean=valid?keys.reduce((a,i)=>a+p.a[i],0)/keys.length:null;
 const delta=comparable?keys.reduce((a,i)=>a+p.a[i]-prev.a[i],0)/keys.length:null;
 return {p,team:t.name,mean,delta,valid,keys};
 }));
 const summarize=rs=>{const v=rs.filter(r=>r.valid),c=rs.filter(r=>r.delta!==null),avg=(a,k)=>a.length?a.reduce((n,r)=>n+r[k],0)/a.length:null;return {count:rs.length,valid:v.length,comp:c.length,mean:avg(v,'mean'),delta:avg(c,'delta'),up:c.filter(r=>r.delta>0).length,down:c.filter(r=>r.delta<0).length,flat:c.filter(r=>r.delta===0).length,elite:v.filter(r=>r.keys.some(i=>r.p.a[i]>=90)).length,bad:rs.length-v.length};};
 return {rows,summarize};
}
function auditGrowth4183(){
 const out=$('growthAudit4183');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),{rows,summarize}=growthBaseline4183(s.teams,s.year),fmt=v=>Number.isFinite(v)?v.toFixed(2):'—';
 const report=(label,rs)=>{const a=summarize(rs);return [`${label}：${a.count}人 / 平均能力 ${fmt(a.mean)} / S能力保有 ${a.elite}人`,`前年末比較 ${a.comp}人 / 平均変化 ${fmt(a.delta)} / 上昇 ${a.up} / 低下 ${a.down} / 不変 ${a.flat} / 比較不可 ${a.count-a.comp}`,`能力値異常 ${a.bad}人`];};
 const groups=[['24歳以下',p=>p.age<=24],['25〜29歳',p=>p.age>=25&&p.age<=29],['30〜34歳',p=>p.age>=30&&p.age<=34],['35歳以上',p=>p.age>=35]];
 const leaders=dir=>rows.filter(r=>r.delta!==null&&r.delta*dir>0).sort((a,b)=>dir*(b.delta-a.delta)).slice(0,5).map(r=>`${r.p.name}（${r.team}・${r.p.age}歳） ${fmt(r.delta)}`).join(' / ')||'—';
 const types={};for(const r of rows){const k=r.p.dev?.profile423||'未記録';types[k]=(types[k]||0)+1;}
 out.textContent=[`${s.year}年 第${s.day}試合日 / ${s.teams.length}球団`,...report('全球団',rows),...['野手','投手'].flatMap(k=>{const rs=rows.filter(r=>(r.p.pos==='投')===(k==='投手'));return [...report(k,rs),...groups.flatMap(([l,f])=>report(k+' '+l,rs.filter(r=>f(r.p))))];}),'成長タイプ分布：'+Object.entries(types).map(([k,n])=>k+' '+n+'人').join(' / '),'成長上位：'+leaders(1),'衰退上位：'+leaders(-1),'元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'前年末から現在までの同一選手比較。球速は平均から除外。比較不能者は変化集計から除外。現役選手のみのため引退者を含む長期推移は別途検証。読取のみ・保存変更なし。'].join('\n');
}

// 4.18.4: read-only draft cohorts and current roster succession.
function draftBaseline4184(world){
 const rows=growthBaseline4183(world.teams,world.year).rows,active=new Map(rows.map(r=>[r.p.id,r])),seen=new Set(),cohorts=[];let duplicates=0,missing=0;
 for(const h of world.draftHistory32||[]){const entries=h.entries||[],signed=entries.filter(e=>e.result==='指名'),unique=[];for(const e of signed){if(e.id==null){missing++;continue;}if(seen.has(e.id)){duplicates++;continue;}seen.add(e.id);unique.push(e);}
 const survivors=unique.map(e=>active.get(e.id)).filter(Boolean);cohorts.push({year:h.year,signed:signed.length,declined:entries.filter(e=>e.result==='辞退').length,unique:unique.length,survivors,pitch:unique.filter(e=>e.pos==='投').length,first:unique.filter(e=>e.round===1).length});}
 return {rows,cohorts,duplicates,missing,seen};
}
function auditDraft4184(){
 const out=$('draftAudit4184');if(!out)return;
 if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),a=draftBaseline4184(s),fmt=v=>Number.isFinite(v)?v.toFixed(2):'—',mean=rs=>{const v=rs.filter(r=>r.mean!==null);return v.length?v.reduce((n,r)=>n+r.mean,0)/v.length:null;};
 const report=(label,rs)=>`${label}：${rs.length}人 / 24歳以下 ${rs.filter(r=>r.p.age<=24).length} / 25〜29歳 ${rs.filter(r=>r.p.age>=25&&r.p.age<=29).length} / 30〜34歳 ${rs.filter(r=>r.p.age>=30&&r.p.age<=34).length} / 35歳以上 ${rs.filter(r=>r.p.age>=35).length} / 一軍 ${rs.filter(r=>!r.p.farm).length}`;
 const lines=[`${s.year}年 第${s.day}試合日 / ${s.teams.length}球団`,report('全球団',a.rows),report('野手',a.rows.filter(r=>r.p.pos!=='投')),report('投手',a.rows.filter(r=>r.p.pos==='投'))];
 const sizes=s.teams.map(t=>t.players.length);lines.push(`保有選手数：最少 ${Math.min(...sizes)} / 最大 ${Math.max(...sizes)} / 平均 ${fmt(sizes.reduce((n,x)=>n+x,0)/sizes.length)}`,`ドラフト履歴 ${a.cohorts.length}年 / 現役の履歴確認済み指名選手 ${a.rows.filter(r=>a.seen.has(r.p.id)).length}人`);
 for(const c of a.cohorts.slice(-10)){const rs=c.survivors;lines.push(`${c.year}年ドラフト：指名 ${c.signed} / 辞退 ${c.declined} / 1巡目 ${c.first} / 投手 ${c.pitch}`,`現役在籍 ${rs.length}/${c.unique} / 一軍 ${rs.filter(r=>!r.p.farm).length} / 平均能力 ${fmt(mean(rs))} / 今季出場 ${rs.filter(r=>r.p.g>0).length}`);}
 const recent=a.rows.filter(r=>a.seen.has(r.p.id)&&r.mean!==null).sort((x,y)=>y.mean-x.mean).slice(0,5);lines.push('現役ドラフト出身能力上位：'+(recent.map(r=>`${r.p.name}（${r.team}・${r.p.age}歳） ${fmt(r.mean)}`).join(' / ')||'—'),`指名履歴の重複ID ${a.duplicates}件 / ID欠損 ${a.missing}件`,`現役選手ID重複 ${a.rows.length-new Set(a.rows.map(r=>r.p.id)).size}件`,'元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'保存済み指名履歴のみ。現役在籍は現在の球団所属を示し、退団・引退の区別や入団時能力は判定しません。直近10年を表示。読取のみ・保存変更なし。');out.textContent=lines.join('\n');
}

// 4.18.5: read-only financial baseline, current payroll and historical balances.
function financeBaseline4185(world){
 const valid=v=>typeof v==='number'&&Number.isFinite(v), rows=world.teams.map(t=>{const e=t.econ||{},ps=t.players||[],badSalary=ps.filter(p=>!valid(p.salary)||p.salary<0).length,pay=badSalary?null:ps.reduce((n,p)=>n+p.salary,0),ok=['cash','income','cost','attendance','home'].every(k=>valid(e[k]))&&['income','cost','attendance','home'].every(k=>e[k]>=0);return {t,e,ps,pay,badSalary,ok,net:ok?e.income-e.cost:null,staff:ok?staffPayroll445(t):null};});
 const years=new Map();for(const r of rows)for(const h of r.e.history||[]){if(!valid(h.year)||h.year>=world.year||h.startDay||!['income','cost','cash'].every(k=>valid(h[k])))continue;if(!years.has(h.year))years.set(h.year,new Map());years.get(h.year).set(r.t,h);}
 return {rows,years};
}
function auditFinance4185(){
 const out=$('financeAudit4185');if(!out)return;if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),{rows,years}=financeBaseline4185(s),fmt=v=>Number.isFinite(v)?Math.round(v).toLocaleString('ja-JP')+'万円':'—',sum=(rs,f)=>rs.reduce((n,r)=>n+f(r),0),mean=(rs,f)=>rs.length?sum(rs,f)/rs.length:null,good=rows.filter(r=>r.ok),paid=rows.filter(r=>r.pay!==null),range=(rs,f)=>rs.length?`${fmt(Math.min(...rs.map(f)))} / ${fmt(Math.max(...rs.map(f)))}`:'—';
 const lines=[`${s.year}年 第${s.day}試合日 / ${rows.length}球団（単位：万円）`,`経営集計可能 ${good.length}球団 / 年俸集計可能 ${paid.length}球団`,`保有資金 平均 ${fmt(mean(good,r=>r.e.cash))} / 最少・最大 ${range(good,r=>r.e.cash)}`,`資金マイナス ${good.filter(r=>r.e.cash<0).length}球団 / 5億円未満 ${good.filter(r=>r.e.cash<50000).length}球団`,`今季平均収入 ${fmt(mean(good,r=>r.e.income))} / 支出 ${fmt(mean(good,r=>r.e.cost))} / 収支 ${fmt(mean(good,r=>r.net))}`,`黒字 ${good.filter(r=>r.net>0).length} / 赤字 ${good.filter(r=>r.net<0).length} / 収支ゼロ ${good.filter(r=>r.net===0).length}球団`,`年間選手年俸 平均 ${fmt(mean(paid,r=>r.pay))} / 最少・最大 ${range(paid,r=>r.pay)}`,`年間スタッフ年俸 平均 ${fmt(mean(good,r=>r.staff))}`,`選手平均年俸 ${fmt(paid.length?sum(paid,r=>r.pay)/sum(paid,r=>r.ps.length):null)}`,`主催試合平均観客 ${sum(good,r=>r.e.home)?Math.round(sum(good,r=>r.e.attendance)/sum(good,r=>r.e.home)).toLocaleString():'—'}人`,`経営値異常・欠損 ${rows.length-good.length}球団 / 年俸異常・欠損 ${sum(rows,r=>r.badSalary)}人`];
 const rank=(rs,f,dir)=>rs.slice().sort((a,b)=>dir*(f(b)-f(a))).slice(0,5).map(r=>`${r.t.name} ${fmt(f(r))}`).join(' / ')||'—';lines.push('資金上位：'+rank(good,r=>r.e.cash,1),'資金下位：'+rank(good,r=>r.e.cash,-1),'収支下位：'+rank(good,r=>r.net,-1),'年俸総額上位：'+rank(paid,r=>r.pay,1));
 const players=paid.flatMap(r=>r.ps.map(p=>({p,t:r.t})));lines.push('個人年俸上位：'+(players.sort((a,b)=>b.p.salary-a.p.salary).slice(0,5).map(r=>`${r.p.name}（${r.t.name}） ${fmt(r.p.salary)}`).join(' / ')||'—'));
 for(const [year,map] of [...years].sort((a,b)=>a[0]-b[0]).slice(-10)){const hs=[...map.values()];lines.push(`${year}年度（通年記録 ${hs.length}球団）：平均収支 ${fmt(mean(hs,h=>h.income-h.cost))} / 平均残高 ${fmt(mean(hs,h=>h.cash))} / 赤字 ${hs.filter(h=>h.income<h.cost).length} / 資金マイナス ${hs.filter(h=>h.cash<0).length}球団`);}
 const newer=good.filter(r=>r.e.finance4217);lines.push('【運営保護・施設劣化（導入後のみ）】','補助対象 '+newer.filter(r=>r.e.finance4217.support>0).length+'球団 / 補助総額 '+fmt(sum(newer,r=>r.e.finance4217.support)),'導入時マイナス残高補填 '+fmt(sum(newer,r=>r.e.finance4217.legacyAdjustment)),'施設平均レベル '+(good.length?(sum(good,r=>Object.values(r.e.facilities287||{}).reduce((n,v)=>n+v,0))/(good.length*6)).toFixed(2):'—')+' / 劣化によるレベル低下 '+sum(newer,r=>r.e.finance4217.wearDrops)+'件','運営保護集計 '+newer.length+'球団（途中導入は導入日以降）');
 lines.push('元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'今季収支は途中経過。年俸は現在の年間契約額であり、支出に再加算しません。過年度は保存済み通年記録のみ、直近10年。5億円未満は参考区分で破綻判定ではありません。読取のみ・保存変更なし。');out.textContent=lines.join('\n');
}

// 4.18.6: read-only historical comparison; never advance or persist the world.
function longBaseline4186(world){
 const fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—',avg=a=>a.length?a.reduce((n,v)=>n+v,0)/a.length:null;
 const {years}=financeBaseline4185(world),hist=new Map();
 for(const h of world.history||[])if(Number.isInteger(h.year)&&h.year<world.year&&Array.isArray(h.teams)&&h.teams.length&&h.teams.every(t=>Array.isArray(t.players)))hist.set(h.year,h);
 const lines=[];for(const h of [...hist.values()].sort((a,b)=>a.year-b.year).slice(-30)){
 const b=battingBaseline4180(h.teams),p=pitchingBaseline4181(h.teams),f=fieldBaseline4182(h.teams),ps=h.teams.flatMap(t=>t.players),ages=ps.map(x=>x.age).filter(Number.isFinite),cash=[...(years.get(h.year)?.values()||[])];
 lines.push(`${h.year}年（保存済み年度 / ${h.teams.length}球団 / 延べ${b.games}球団試合）`,`打率 ${fmt(b.avg,3)} / OPS ${fmt(b.ops,3)} / 得点 ${fmt(b.runs)} / 本塁打 ${fmt(b.hr)} / 防御率 ${fmt(p.era)} / WHIP ${fmt(p.whip)}`,`盗塁/試合 ${fmt(f.sbGame)} / 失策/試合 ${fmt(f.errorGame)} / 選手記録 ${ps.length}人 / 平均年齢 ${fmt(avg(ages),1)}歳`,`経営通年記録 ${cash.length}球団 / 平均残高 ${fmt(avg(cash.map(x=>x.cash/10000)))}億円 / 赤字 ${cash.filter(x=>x.income<x.cost).length}球団`,`基本成績異常（打撃/投手/守備） ${b.bad}/${p.bad}/${f.bad}件`);
 }
 const teams=world.teams,b=battingBaseline4180(teams),p=pitchingBaseline4181(teams),f=fieldBaseline4182(teams),g=growthBaseline4183(teams,world.year),d=draftBaseline4184(world),e=financeBaseline4185(world),ps=g.rows.map(r=>r.p),ids=ps.map(x=>x.id),good=e.rows.filter(r=>r.ok),gs=g.summarize(g.rows);
 lines.push(`${world.year}年 第${world.day}試合日（途中 / ${teams.length}球団）`,`打率 ${fmt(b.avg,3)} / OPS ${fmt(b.ops,3)} / 得点 ${fmt(b.runs)} / 本塁打 ${fmt(b.hr)} / 防御率 ${fmt(p.era)} / WHIP ${fmt(p.whip)}`,`盗塁/試合 ${fmt(f.sbGame)} / 失策/試合 ${fmt(f.errorGame)}`,`現役 ${ps.length}人 / 平均年齢 ${fmt(avg(ps.map(x=>x.age).filter(Number.isFinite)),1)}歳 / 平均能力 ${fmt(gs.mean)} / 前年末比 ${fmt(gs.delta)} / S能力 ${gs.elite}人`,`ドラフト履歴 ${d.cohorts.length}年 / 現役指名選手 ${ps.filter(x=>d.seen.has(x.id)).length}人`,`平均資金 ${fmt(avg(good.map(r=>r.e.cash/10000)))}億円 / 今季平均収支 ${fmt(avg(good.map(r=>r.net/10000)))}億円 / 赤字 ${good.filter(r=>r.net<0).length}球団`,`基本成績異常（打撃/投手/守備） ${b.bad}/${p.bad}/${f.bad}件 / 能力異常 ${gs.bad}人`,`現役ID重複 ${ids.length-new Set(ids).size}件 / 欠損 ${ids.filter(x=>x==null).length}件 / 指名ID重複 ${d.duplicates}件 / 欠損 ${d.missing}件`,`経営異常・欠損 ${e.rows.length-good.length}球団 / 年俸異常 ${e.rows.reduce((n,r)=>n+r.badSalary,0)}人`);
 return [`保存済み年度 ${hist.size}年（直近30年表示）`,...lines];
}
function auditLong4186(){
 const out=$('longAudit4186');if(!out)return;if(!milestoneTestAllowed4141()){out.textContent='進行・保存を停止し、シーズン中の検証専用セーブで実行してください。';return;}
 const before=JSON.stringify(s),start=performance.now();try{const lines=longBaseline4186(s);const elapsed=performance.now()-start;out.textContent=[...lines,`集計処理 ${elapsed.toFixed(1)}ms（保存・試合進行時間ではありません）`,'元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認'),'保存済み年度の選手成績のみ。過年度の能力推移は未保存の場合比較不可。年度途中と通年、球団数の違いに注意。人工設定済みデータは自然なバランス評価に使用しないでください。読取のみ・保存変更なし。'].join('\n');}catch(e){out.textContent='集計失敗：'+String(e.message||e);}
}

// 4.19.0: read-only introductory guide; preferences are separate from game saves.
const guidePages4190=[
 ['球団を選ぼう','球団・セーブ設定から新規開始・セーブ切替を開き、12・16・20・24球団から選択します。保存済みの枠は再開を選びましょう。12球団の従来版と16・20・24球団の独立枠は別保存です。新規開始は再開ではありません。詳しくは球団・セーブ設定の説明を確認してください。'],
 ['まずは1試合日','ホームの「1試合日」で日程を進めます。「次の試合を観戦」では打席ごとの展開を楽しめます。慣れたら自動進行・速度設定を利用しましょう。詳しくはホーム上部の「試合進行・観戦の遊び方」を確認してください。'],
 ['選手と起用を確認','選手タブで能力や成績を確認し、起用タブで打順・守備・投手起用を調整できます。変更した場合は起用を保存してください。迷ったら自動起用も利用できます。詳しくは選手タブの「選手能力・育成・起用の遊び方」を確認してください。'],
 ['順位と記録を楽しもう','順位タブでチームの成績、記録タブで個人成績や歴代記録を確認できます。長く遊ぶほど選手の成長や世代交代が見えてきます。'],
 ['シーズン終了後','ポストシーズンを経て、オフシーズンでは引退・契約更改・ドラフト・補強などを進めます。画面の案内に沿って翌年へ進みましょう。 球団ホームの「球団経営」「オフシーズン・ドラフト」に詳しい遊び方があります。'],
 ['セーブを守ろう','球団・セーブ設定で保存やバックアップの機能を確認しましょう。ブラウザのデータ削除で保存が失われる場合があります。バックアップのJSONファイルは端末に保管しましょう。復元は上書き操作です。詳しくは球団・セーブ設定の説明を確認してください。']
];
let guideIndex4190=0;
function guideDraw4190(){const el=document.getElementById('guideContent4190');if(!el)return;const page=guidePages4190[guideIndex4190];el.replaceChildren();const count=document.createElement('small');count.textContent=`STEP ${guideIndex4190+1} / ${guidePages4190.length}`;const h=document.createElement('h3');h.textContent=page[0];const p=document.createElement('p');p.textContent=page[1];el.append(count,h,p);document.getElementById('guidePrev4190').disabled=guideIndex4190===0;document.getElementById('guideNext4190').textContent=guideIndex4190===guidePages4190.length-1?'完了':'次へ';}
function guideClose4190(){document.getElementById('guidePanel4190').open=false;guideIndex4190=0;guideDraw4190();}
function guideStep4190(n){if(n>0&&guideIndex4190===guidePages4190.length-1){guideClose4190();return;}guideIndex4190=Math.max(0,Math.min(guidePages4190.length-1,guideIndex4190+n));guideDraw4190();}
guideDraw4190();

// 4.19.7: keep the existing completion action at the top of the reinforcement page.
const render4197=render;render=function(){const r=render4197();if(s.offStage===4){const root=$('offBody32');if(root&&!$('offPage').hidden){const b=[...root.querySelectorAll('button')].find(b=>b.textContent.includes('補強終了'));if(b){const bar=document.createElement('div');bar.className='fixed1531 reinforce4197';bar.append(b);root.prepend(bar);}}}return r;};

function legacyNames4198(rows){return rows.map(n=>{const m=String(n).match(/^(.*?)\s*[（(]([投捕一二三遊外左中右])[）)]$/);return m?name4197(null,m[1],m[2])+'（'+escape252(m[2])+'）':escape252(n);}).join('、')||'なし';}
const render4198=render;render=function(){const r=render4198();const page=$('offPage'),root=$('offBody32');if(page&&root&&!page.hidden){const bars=[...root.querySelectorAll('.fixed1531,.draftbar153')];if(bars.length){const bar=bars.at(-1);bar.classList.add('offFixed4198');root.classList.add('offPad4198');}else root.classList.remove('offPad4198');}return r;};

// 4.19.9: dedicated autumn camp view, without changing the saved offseason stage.
let campPage4199=null;
const prompt4199=campPrompt421;campPrompt421=function(k){
 if(k!=='autumn'||campDone421(k)||auto156!==null)return prompt4199(k);
 campPage4199={world:s,year:s.year};campSeason420='autumn';open32=true;render();window.scrollTo(0,0);return false;
};
const render4199=render;render=function(){
 const r=render4199(),root=$('offBody32'),page=$('offPage');
 if(!root||!page||page.hidden||!open32)return r;
 if(campPage4199?.world===s&&campPage4199.year===s.year&&!s.offStage&&!campDone421('autumn')&&postDone340(s)){
  root.innerHTML='<h2>秋季キャンプ</h2><div id="offCamp4199"></div>';campSeason420='autumn';camp420();
  const host=$('offCamp4199'),select=host.querySelector('select[aria-label="キャンプ時期"]');if(select)select.disabled=true;
  const nav=$('offNav32');if(nav)nav.innerHTML='<h2>'+s.year+'年 オフシーズン</h2><p>✓ 年間表彰式　▶ 秋季キャンプ　・引退相談</p>';
  root.classList.add('offPad4198');
 }else if(s.offStage){campPage4199=null;}
 return r;
};
const campDraw4199=camp420;camp420=function(){campDraw4199();const host=$('offCamp4199');if(!host)return;const select=host.querySelector('select[aria-label="キャンプ時期"]');if(select)select.disabled=true;const b=host.querySelector('button[onclick="campConfirm421()"]');if(b){const bar=document.createElement('div');bar.className='fixed1531 offFixed4198';bar.append(b);host.append(bar);}};
const confirm4199=campConfirm421;campConfirm421=function(){const was=!!$('offCamp4199');const r=confirm4199();if(was&&s.offStage===1){campPage4199=null;window.scrollTo(0,0);}return r;};
const next4199=offNext;offNext=function(){const before=s.offStage;const r=next4199();if(s.offStage!==before)window.scrollTo(0,0);return r;};

// 4.20.0: prevent destructive reset while play or persistence is active.
const reset4200=resetGame;resetGame=function(){if(!idle4113()||busy41113||checkpointBusy4117||timer4113!==null){alert('試合・自動進行・保存が終了してから新規開始してください。');return;}if(!confirm('新規開始は現在の保存枠を上書きします。続きから遊ぶ場合はキャンセルしてください。バックアップは保存しましたか？'))return;return reset4200();};

// 4.20.3: independent record categories; UI state only.
let recordCat4203='league';
function recordCategory4203(key){if(!['league','history','retired'].includes(key))return;recordCat4203=key;for(const [k,id] of [['league','recordLeague4203'],['history','recordHistory4203'],['retired','recordRetired4203']])$(id).hidden=k!==key;for(const b of document.querySelectorAll('[data-record-cat]')){const on=b.dataset.recordCat===key;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));}$('recordDetail').innerHTML='';if(key==='league'&&recordDirty2962)refreshRecords();}
function recordColors4203(id){const el=$(id);if(!el||!s)return;paintAll2931(el);colors2932(el);paintNames2934(el);const own=s.teams[s.club]?.name;for(const row of el.querySelectorAll('tr')){if(row.classList.contains('own')||[...row.cells].some(c=>c.textContent.trim()===own))row.classList.add('recordOwn4203');}}
const records4203=renderRecords;renderRecords=function(){const r=records4203();recordColors4203('recordTable');recordColors4203('awardTable');recordColors4203('history171');return r;};
const detail4203=recordDetail;recordDetail=function(id){const r=detail4203(id);recordColors4203('recordDetail');if(currentTab===5&&recordCat4203!=='league')$('recordDetail').scrollIntoView({block:'start'});return r;};
const base4203_recordRoom350=recordRoom350;recordRoom350=function(...args){const r=base4203_recordRoom350.apply(this,args);recordColors4203('recordRoom350');return r;};
const base4203_clubView354=clubView354;clubView354=function(...args){const r=base4203_clubView354.apply(this,args);recordColors4203('clubRoom354');return r;};
const base4203_contributionView370=contributionView370;contributionView370=function(...args){const r=base4203_contributionView370.apply(this,args);recordColors4203('contribution370');return r;};
const base4203_farewellHistory371=farewellHistory371;farewellHistory371=function(...args){const r=base4203_farewellHistory371.apply(this,args);recordColors4203('farewellHistory371');return r;};
const base4203_lifeView456=lifeView456;lifeView456=function(...args){const r=base4203_lifeView456.apply(this,args);recordColors4203('life456');return r;};
const base4203_hallView454=hallView454;hallView454=function(...args){const r=base4203_hallView454.apply(this,args);recordColors4203('hall454');return r;};
const base4203_hallView372=hallView372;hallView372=function(...args){const r=base4203_hallView372.apply(this,args);recordColors4203('hall372');return r;};
const base4203_numberView373=numberView373;numberView373=function(...args){const r=base4203_numberView373.apply(this,args);recordColors4203('number373');return r;};
const base4203_milestoneView4140=milestoneView4140;milestoneView4140=function(...args){const r=base4203_milestoneView4140.apply(this,args);recordColors4203('milestone4140');return r;};
const base4203_milestoneRuleView4142=milestoneRuleView4142;milestoneRuleView4142=function(...args){const r=base4203_milestoneRuleView4142.apply(this,args);recordColors4203('milestoneRules4142');return r;};
const base4203_farmView286=farmView286;farmView286=function(...args){const r=base4203_farmView286.apply(this,args);recordColors4203('farmRecords283');return r;};
const base4203_japanHistoryView342=japanHistoryView342;japanHistoryView342=function(...args){const r=base4203_japanHistoryView342.apply(this,args);recordColors4203('japanHistory342');return r;};

// 4.20.4: read-only consolidated release balance report, available in dev mode.
function balanceReport4204(world){
 const fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—', avg=a=>a.length?a.reduce((n,x)=>n+x,0)/a.length:null;
 const teams=world.marketSnapshot||world.teams,b=battingBaseline4180(teams),p=pitchingBaseline4181(teams),f=fieldBaseline4182(teams);
 const wins=teams.map(t=>t.w+t.l?t.w/(t.w+t.l):null).filter(Number.isFinite);
 const top=(rows,k)=>rows.map(x=>Number(x[k])||0).sort((a,b)=>b-a).slice(0,5).join(' / ')||'—';
 const g=growthBaseline4183(world.teams,world.year),gs=g.summarize(g.rows),d=draftBaseline4184(world),e=financeBaseline4185(world),good=e.rows.filter(r=>r.ok),players=world.teams.flatMap(t=>t.players);
 const retired=(world.retired||[]).map(x=>x.age).filter(Number.isFinite);
 return [`Ver.4.22.3 β バランス検証`,`${world.year}年 第${world.day}試合日 / ${teams.length}球団 / 延べ${b.games}球団試合`,world.day<100?'途中経過：100試合日以降の再集計を推奨':'終盤の参考値',
 `打率 ${fmt(b.avg,3)} / 出塁率 ${fmt(b.obp,3)} / OPS ${fmt(b.ops,3)}`,`球団1試合平均 得点 ${fmt(b.runs)} / HR ${fmt(b.hr)} / 安打 ${fmt(b.hits)}`,`本塁打上位 ${top(balanceAggregate470(teams).bat,'hr')} / 打点上位 ${top(balanceAggregate470(teams).bat,'rbi')}`,`防御率 ${fmt(p.era)} / WHIP ${fmt(p.whip)} / K/9 ${fmt(p.k9)}`,`勝利上位 ${top(p.pit,'w')} / セーブ上位 ${top(p.pit,'sv')}`,`盗塁/試合 ${fmt(f.sbGame)} / 成功率 ${fmt(f.success===null?null:f.success*100,1)}% / 失策/試合 ${fmt(f.errorGame)}`,`盗塁上位 ${top(balanceAggregate470(teams).bat,'sb')}`,`球団勝率 最低 ${fmt(wins.length?Math.min(...wins):null,3)} / 最高 ${fmt(wins.length?Math.max(...wins):null,3)}`,`現役 ${players.length}人 / 平均能力 ${fmt(gs.mean)} / 前年比 ${fmt(gs.delta)} / 比較可能 ${gs.comp}人`, `現在故障中 ${players.filter(x=>x.injury>0).length}人 / 保存引退者年齢平均 ${fmt(avg(retired),1)}歳（${retired.length}人）`, `ドラフト履歴 ${d.cohorts.length}年 / 指名ID重複 ${d.duplicates} / 欠損 ${d.missing}`,`平均資金 ${fmt(avg(good.map(r=>r.e.cash/10000)))}億円 / 今季赤字 ${good.filter(r=>r.net<0).length}球団`, `成績異常 打撃 ${b.bad} / 投手 ${p.bad} / 守備 ${f.bad} / 能力 ${gs.bad}`, ...longBaseline4186(world), ...longDetail4205(world), '保存済み成績の集計。旧記録の欠損や移籍・退団により集計差があり得ます。故障は現在人数で年間発生率ではありません。'].join('\n');
}
function auditBalance4204(){const out=$('balanceReport4204');if(!out)return; $('balanceCopy4204').textContent='';if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117||timer4113!==null){out.value='進行・保存終了後に開発版で実行してください。';return;}try{const before=JSON.stringify(s);out.value=balanceReport4204(s)+'\n元データ変更なし：'+(before===JSON.stringify(s)?'正常':'要確認');}catch(e){out.value='集計失敗：'+String(e.message||e);}}
async function copyBalance4204(){const out=$('balanceReport4204'),msg=$('balanceCopy4204');if(!out.value){msg.textContent='先に一括集計してください。';return;}try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択した結果を手動でコピーしてください。';}}

// 4.20.5: additional read-only long-term diagnostics; no historical values invented.
function longDetail4205(world){
 const fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—', avg=a=>a.length?a.reduce((n,v)=>n+v,0)/a.length:null, valid=v=>typeof v==='number'&&Number.isFinite(v), money=a=>a.length?fmt(avg(a)/10000):'—', lines=['【長期追加診断】'];
 const g=growthBaseline4183(world.teams,world.year), d=draftBaseline4184(world), e=financeBaseline4185(world), paid=e.rows.filter(r=>r.pay!==null), salaries=paid.flatMap(r=>r.ps.map(p=>p.salary)), sizes=world.teams.map(t=>t.players.length);
 lines.push(`保有選手 最少 ${Math.min(...sizes)} / 最大 ${Math.max(...sizes)} / 平均 ${fmt(avg(sizes))}`,`現役平均年俸 ${fmt(avg(salaries),0)}万円 / 球団平均年俸総額 ${paid.length?money(paid.map(r=>r.pay)):'—'}億円 / 年俸集計 ${paid.length}球団`);
 for(const [label,lo,hi] of [['24歳以下',0,24],['25〜29歳',25,29],['30〜34歳',30,34],['35歳以上',35,Infinity]]){const a=g.summarize(g.rows.filter(r=>r.p.age>=lo&&r.p.age<=hi));lines.push(`${label} ${a.count}人 / 平均能力 ${fmt(a.mean)} / 前年比 ${fmt(a.delta)}（比較 ${a.comp}人） / S能力 ${a.elite}人`);}
 const hist=[...new Map((world.history||[]).filter(h=>Number.isInteger(h.year)&&h.year<world.year&&Array.isArray(h.teams)&&h.teams.length&&h.teams.every(t=>Array.isArray(t.players))).map(h=>[h.year,h])).values()].sort((a,b)=>a.year-b.year).slice(-30);
 const champs=new Map();let bad=0;for(const h of hist){const ps=h.teams.flatMap(t=>t.players),ret=(world.retired||[]).filter(p=>p.year===h.year&&valid(p.age)), cash=[...(e.years.get(h.year)?.values()||[])];const abilities=ps.filter(p=>Array.isArray(p.a)).map(p=>{const k=indices221(p).filter(i=>!(p.pos==='投'&&i===0));return k.every(i=>valid(p.a[i])&&p.a[i]>=0&&p.a[i]<=100)?avg(k.map(i=>p.a[i])):null;}).filter(valid), pay=ps.map(p=>p.salary).filter(v=>valid(v)&&v>=0);lines.push(`${h.year}年：能力 ${fmt(avg(abilities))}（${abilities.length}/${ps.length}人） / 年俸 ${fmt(avg(pay),0)}万円（${pay.length}/${ps.length}人） / 引退 ${ret.length}人・平均 ${fmt(avg(ret.map(p=>p.age)),1)}歳 / 平均収支 ${cash.length?money(cash.map(x=>x.income-x.cost)):'—'}億円（${cash.length}球団）`);
 for(const t of h.teams)for(const p of t.players)if(p.pos!=='投'&&(p.h>p.ab||p.hr>p.h||p.tb<p.h||p.tb>4*p.h)){bad++;if(bad<=30)lines.push(`旧打撃要確認 ${h.year}年 ${t.name} ${p.name} ID:${p.id} AB:${p.ab} H:${p.h} HR:${p.hr} TB:${p.tb}`);}
 const groups=new Map();h.teams.forEach((t,i)=>{const k=teamLeague493(t,i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(t);});for(const ts of groups.values()){const ranked=ts.filter(t=>t.w+t.l>0).map(t=>({t,r:t.w/(t.w+t.l)})).sort((a,b)=>b.r-a.r);if(!ranked.length)continue;for(const x of ranked.filter(x=>x.r===ranked[0].r))champs.set(x.t.name,(champs.get(x.t.name)||0)+1);}}
 lines.push('年度別リーグ最高勝率（同率全件・正式優勝とは別）：'+([...champs].sort((a,b)=>b[1]-a[1]).map(([n,c])=>n+' '+c+'回').join(' / ')||'—'),`旧打撃要確認 ${bad}件（詳細最大30件）`);
 for(const c of d.cohorts.slice(-30)){const entry=c.survivors.map(r=>{const a=world.career264?.[r.p.id]?.entryAbility2917;return Array.isArray(a)&&r.keys.every(i=>valid(a[i])&&a[i]>=0&&a[i]<=100)?avg(r.keys.map(i=>a[i])):null;}).filter(valid);lines.push(`${c.year}年指名 ${c.signed}人 / 現役 ${c.survivors.length}人 / 現役平均能力 ${fmt(avg(c.survivors.map(r=>r.mean).filter(valid)))} / 現役の入団時能力 ${fmt(avg(entry))}（${entry.length}人）`);}
 lines.push('過年度能力・年俸は年度記録に存在する値のみ。—は未保存・集計不能。入団時能力は現役残存者のみで生存者偏りあり。年間故障発生率は未集計。');return lines;
}

// 4.20.7: opt-in, session-only timing of outermost production paths.
let diag4206=null;
function metric4206(d,key,ms,n=1){const a=d.rows[key]??={calls:0,total:0,max:0,units:0};a.calls++;a.total+=ms;a.max=Math.max(a.max,ms);a.units+=n;}
function wrap4206(key,fn,days=false){return function(...args){const d=diag4206;if(!d||!s)return fn.apply(this,args);const w=s,y=w.year,b=w.day,t=performance.now();try{return fn.apply(this,args);}finally{if(diag4206===d&&s===w){const n=days?(s.year===y?Math.max(0,s.day-b):0):1;if(!days||n)metric4206(d,key,performance.now()-t,n);}}};}
advance=wrap4206('試合進行（保存準備・描画含む）',advance,true);
regularDay41110=wrap4206('公式戦1試合日（経営・二軍・育成含む）',regularDay41110,true);
economyDay=wrap4206('経営日次',economyDay);farmDay=wrap4206('二軍日次',farmDay);developDay=wrap4206('育成日次',developDay);
render=wrap4206('画面更新要求（省略含む）',render);persist271=wrap4206('保存準備要求',persist271);
const write4206=write271;write271=async function(raw){const d=diag4206,t=performance.now();try{return await write4206(raw);}catch(e){if(d&&diag4206===d)d.fail++;throw e;}finally{if(d&&diag4206===d){metric4206(d,'非同期保存（待ち時間含む）',performance.now()-t);d.chars=typeof raw==='string'||isPrepared4227(raw)?raw.length:0;}}};
function startPerf4206(){if(!devMode41135||!s||!idle4113())return;diag4206={rows:{},fail:0,chars:0,year:s.year,day:s.day,start:performance.now(),skipped:autoDraw485.skipped,full:autoDraw485.full,annualSkipped:annualPerf4207.skipped,annualChecked:annualPerf4207.checked,hashHits:annualPerf481.hits,hashMisses:annualPerf481.misses,hashHitChars:annualPerf481.hitChars,hashMissChars:annualPerf481.missChars,viewSkipped4213:viewPerf4213.skipped,viewOpened4213:viewPerf4213.opened,colorBuilt:colorPerf4211.built,colorReused:colorPerf4211.reused};$('perfReport4206').value='計測開始：'+s.year+'年 '+s.day+'試合日';$('perfMsg4206').textContent='通常の進行を行ってください。';}
function reportPerf4206(capacity){const out=$('perfReport4206'),d=diag4206;if(!devMode41135||!s||!idle4113()){out.value='進行・保存終了後に実行してください。';return;}if(!d){out.value='先に計測開始を押してください。';return;}const lines=['Ver.4.23.10 β 長期処理負荷診断',`${s.teams.length}球団 / ${d.year}年 ${d.day}日 → ${s.year}年 ${s.day}日`,`保存済み年度 ${(s.history||[]).length} / 経過 ${(performance.now()-d.start).toFixed(0)}ms（操作待ち含む）`];for(const [k,a] of Object.entries(d.rows))lines.push(`${k}：${a.calls}回 / 合計 ${a.total.toFixed(1)}ms / 平均 ${(a.total/a.calls).toFixed(1)}ms / 最大 ${a.max.toFixed(1)}ms${a.units!==a.calls?' / '+a.units+'試合日 / 日平均 '+(a.total/a.units).toFixed(1)+'ms':''}`);lines.push(`保存失敗 ${d.fail}回 / 直近保存JSON ${d.chars.toLocaleString()}文字`,`全描画省略 ${autoDraw485.skipped-d.skipped}回 / 全描画要求 ${autoDraw485.full-d.full}回`);lines.push(`年度記録の再読込省略 ${annualPerf4207.skipped-d.annualSkipped}件 / 照合対象 ${annualPerf4207.checked-d.annualChecked}件`);lines.push(`年度ハッシュ再利用 ${annualPerf481.hits-d.hashHits}件 / 新規計算 ${annualPerf481.misses-d.hashMisses}件`);lines.push(`年度ハッシュ再利用文字数 ${(annualPerf481.hitChars-d.hashHitChars).toLocaleString()} / 新規計算文字数 ${(annualPerf481.missChars-d.hashMissChars).toLocaleString()} / キャッシュ保持 ${(annualPerf481.chars).toLocaleString()}文字`);lines.push(`色分け索引作成 ${colorPerf4211.built-d.colorBuilt}回 / 再利用 ${colorPerf4211.reused-d.colorReused}回`);lines.push(`個別画面描画省略 ${viewPerf4213.skipped-d.viewSkipped4213}回 / 閲覧時更新 ${viewPerf4213.opened-d.viewOpened4213}回`);if(capacity){try{const t=performance.now();for(const h of s.history||[])lines.push(`${h.year}年 年度記録 ${(new Blob([JSON.stringify(h)]).size/1024).toFixed(1)} KiB`);lines.push(`容量集計 ${(performance.now()-t).toFixed(1)}ms（進行計測外）`);}catch(e){lines.push('容量集計失敗：'+e.message);}}lines.push('各処理は入れ子のため合算不可。温度・実メモリ・CPU使用率は未計測。セーブ内容の変更なし。');out.value=lines.join('\n');$('perfMsg4206').textContent='集計完了';}
async function copyPerf4206(){const out=$('perfReport4206');try{await navigator.clipboard.writeText(out.value);$('perfMsg4206').textContent='コピーしました。';}catch(e){out.focus();out.select();$('perfMsg4206').textContent='選択した内容をコピーしてください。';}}

// 4.20.7.1: restore test backups into a new, isolated recovery namespace.
function recoveryCheck42071(w){const n=w?.testWorld4133;return [12,16,20,24].includes(n)&&w.teams?.length===n&&(n===12?legacyValid41126(w):validExpansion4111(w));}
let recoveryBusy42071=false;
async function recoverTest42071(file,out){
 if(recoveryBusy42071||!idle4113()||checkpointBusy4117||busy41113)return;
 recoveryBusy42071=true;const main=document.querySelector('main');main.inert=true;let db,stage='JSON読込';const oldRecovered=recoveredPrimary3014;
 try{
  const w=await parseBackup41123(file,recoveryCheck42071);const n=w.testWorld4133;
  if(!confirm(`${w.year}年 ${w.day}試合日 / ${n}球団の検証バックアップを新しい復元専用枠に保存します。既存枠は上書きしません。`)){out.textContent='中止しました';return;}
  stage='復元専用DB作成';out.textContent=stage+'…';const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
  db=await openNamed41126(testDB4133(n)+'-recovery-'+id);
  if(await getArchiveRecord3015(db,'standalone3013')!=null)throw Error('復元枠が既に存在します');
  stage='年度別保存';out.textContent=stage+'…';recoveredPrimary3014=false;await saveAnnual3016(JSON.stringify(w),db,recoveryCheck42071);
  stage='保存後の全データ照合';out.textContent=stage+'…';const read=await readAnnualFast3018(db,recoveryCheck42071);if(!equalArchive3010(w,read))throw Error('バックアップと復元内容が不一致');
  const u=new URL(testURL4133(n));u.searchParams.set('recovery',id);out.textContent='照合成功。復元専用枠のURLを保存してください。';const a=document.createElement('a');a.href=u.href;a.textContent='復元した検証セーブを開く';out.append(document.createElement('br'),a); 
 }catch(e){out.textContent=`${stage}で停止：${e.name||'Error'} / ${e.message||e}。既存枠は変更していません。`;}finally{if(db)db.close();recoveredPrimary3014=oldRecovered;main.inert=false;recoveryBusy42071=false;}
}
const init42071=init;init=function(){init42071();const main=document.querySelector('main');const panel=document.createElement('section');panel.className='card';const h=document.createElement('h3');h.textContent='検証バックアップの安全復元';const p=document.createElement('p');p.textContent='検証専用JSONを新しい独立枠へ復元します。既存セーブは上書きしません。復元後のURLを保存してください。';const input=document.createElement('input');input.type='file';input.accept='.json,application/json';const out=document.createElement('p');out.setAttribute('role','status');input.onchange=async()=>{const f=input.files?.[0];input.value='';if(f){input.disabled=true;try{await recoverTest42071(f,out);}finally{input.disabled=false;}}};panel.append(h,p,input,out);if(main.hidden)document.body.append(panel);else $('settings276').append(panel);if(recoveryId42071&&testSize4133&&!main.hidden){const b=document.createElement('p');b.textContent='復元専用セーブ（元の検証枠と分離）';$('status').before(b);}};

function latestOwnNews4209(w){const rows=w?.news352||[];for(let i=rows.length-1;i>=0;i--){if(rows[i].team===w.club)return rows[i];}return undefined;}

// 4.21.1: share identical identity indexes only within a synchronous render.
let colorScope4211=null;
const colorPerf4211={built:0,reused:0};
function colorIdentity4211(){
 if(colorScope4211?.world===s&&colorScope4211.index){colorPerf4211.reused++;return colorScope4211.index;}
 const byId=new Map(),byName=new Map();
 function add(p,id=p?.id){if(!p?.name||!p.pos||id==null)return;const k=String(id);if(!byId.has(k))byId.set(k,p);if(!byName.has(p.name))byName.set(p.name,new Set());byName.get(p.name).add(k);}
 for(const t of s.teams)for(const p of t.players)add(p);
 for(const list of [s.draft?.pool,s.freeAgents,s.retired])for(const p of list||[])add(p);
 for(const p of historicalPlayers2960())add(p);
 for(const [id,p] of Object.entries(s.career264||{}))add(p,id);
 const index={byId,byName};colorPerf4211.built++;
 if(colorScope4211?.world===s)colorScope4211.index=index;return index;
}
const render4211=render;render=function(...args){const previous=colorScope4211;colorScope4211={world:s,index:null};try{return render4211.apply(this,args);}finally{colorScope4211=previous;}};

// 4.21.3: reuse identity index during direct record refreshes as well.
const records4212=renderRecords;renderRecords=function(...args){syncRecordLeague4219();if(colorScope4211?.world===s)return records4212.apply(this,args);const previous=colorScope4211;colorScope4211={world:s,index:null};try{return records4212.apply(this,args);}finally{colorScope4211=previous;}};

// 4.21.3: defer read-only views, never simulation or roster normalization.
const viewPerf4213={skipped:0,opened:0};
let viewDepth4213=0;
const pending4213=new Map();
function visible4213(id){const el=$(id);if(!el)return false;for(let p=el;p;p=p.parentElement){if(p.hidden)return false;if(p.tagName==='DETAILS'&&!p.open)return false;}return true;}
function defer4213(id,fn){return function(...args){if(viewDepth4213&&!visible4213(id)){pending4213.set(id,{fn,ctx:this,args});viewPerf4213.skipped++;return;}const r=fn.apply(this,args);pending4213.delete(id);return r;};}
renderAwards=defer4213('awardTable',renderAwards);
japanView340=defer4213('japan340',japanView340);
interPlayersView311=defer4213('interPlayers311',interPlayersView311);
interAwardsView312=defer4213('interAwards312',interAwardsView312);
recordRoom350=defer4213('recordRoom350',recordRoom350);
clubView354=defer4213('clubRoom354',clubView354);
clubView360=defer4213('clubHistory360',clubView360);
contributionView370=defer4213('contribution370',contributionView370);
farewellHistory371=defer4213('farewellHistory371',farewellHistory371);
hallView372=defer4213('hall372',hallView372);
numberView373=defer4213('number373',numberView373);
hallView454=defer4213('hall454',hallView454);
japanHistoryView342=defer4213('japanHistory342',japanHistoryView342);
function flush4213(){if(!s)return;for(const [id,p] of [...pending4213]){if(!visible4213(id)||!pending4213.has(id))continue;p.fn.apply(p.ctx,p.args);pending4213.delete(id);recordColors4203(id);viewPerf4213.opened++;}}
const render4213=render;render=function(...args){viewDepth4213++;try{return render4213.apply(this,args);}finally{viewDepth4213--;}};
const tab4213=tab;tab=function(...args){const r=tab4213.apply(this,args);if(!viewDepth4213)flush4213();return r;};
const category4213=recordCategory4203;recordCategory4203=function(...args){const r=category4213.apply(this,args);flush4213();return r;};
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open&&!viewDepth4213)flush4213();},true);

// 4.21.4: explicit complete-auto boundary stops. Existing safety stops remain independent.
const autoChoices4214=[['season','シーズン終了',true],['cs','CS・プレーオフ開始',true],['japan','日本シリーズ開始',true],['retire','引退選手の確認',true],['contract','契約更改',true],['draft','新人ドラフト',true],['market','FA・補強期間',true],['injury','自球団の故障',false],['near','登録した大記録達成間近',true],['achieved','登録した大記録達成',true],['champion',districtTrial4236?'自球団地区優勝':'自球団リーグ優勝',false],['newyear','新シーズン開始',false]];
let autoWorld4214=null, autoSeen4214=new Set(), autoStartYear4214=null;
function autoSettings4214(){return s.autoStops4214||Object.fromEntries(autoChoices4214.map(([k,n,v])=>[k,k==='injury'?!!settings234().injury:v]));}
function autoMilestone4214(k){return mode222!=='all'||!!autoSettings4214()[k];}
function autoResetWorld4214(){if(autoWorld4214!==s){autoWorld4214=s;autoSeen4214=new Set();autoStartYear4214=s.year;}}
function autoSet4214(k,v){if(!s||auto156!==null||live)return;const a={...autoSettings4214()};if(k==='all'||k==='none'||k==='default'){for(const [id,n,d] of autoChoices4214)a[id]=k==='all'||k==='default'&&d;}else if(autoChoices4214.some(x=>x[0]===k))a[k]=!!v;else return;s.autoStops4214=a;settings234().injury=a.injury;save();render();}
function autoBoundary4214(w,startYear){const c=w.cs330?.[w.year],end=w.day>=seasonLength493(w.teams),stage=w.offStage||0,keys=[];if(end&&!stage){keys.push('season');if(!c?.done&&!postStarted4222(c))keys.push('cs');if(c?.done&&!c.japan340?.done&&!c.japan340?.games?.length)keys.push('japan');}if(end&&stage===1)keys.push('retire');if(end&&stage===2)keys.push('contract');if(end&&stage===3)keys.push('draft');if(end&&stage===4)keys.push('market');if(w.day===0&&w.year!==startYear)keys.push('newyear');if(w.magic320?.year===w.year&&w.magic320.values?.[w.club]?.magic===0)keys.push('champion');return keys;}
function autoHits4220(world,settings,seen,startYear){return autoBoundary4214(world,startYear).filter(k=>settings[k]&&!seen.has(world.year+':'+k));}
function checkAuto4214(){if(mode222!=='all'||auto156===null||autoScope41113)return false;autoResetWorld4214();const hits=autoHits4220(s,autoSettings4214(),autoSeen4214,autoStartYear4214);if(!hits.length)return false;for(const k of hits)autoSeen4214.add(s.year+':'+k);stop156();autoError156='詳細停止：'+hits.map(k=>autoChoices4214.find(x=>x[0]===k)[1]).join(' ／ ');if(hits.some(k=>['retire','contract','draft','market'].includes(k)))open32=true;else{open32=false;tab(0);}render();return true;}
const start4214=start156;start156=function(...args){if(s&&auto156===null&&!autoScope41113){autoResetWorld4214();if(mode222==='all')settings234().injury=!!autoSettings4214().injury;}return start4214.apply(this,args);};
// Check clinching between individual days, including maximum-speed batches.
const advance4214=advance;advance=function(n){const r=advance4214(n);if(mode222==='all'&&auto156!==null&&s&&autoSettings4214().champion&&s.magic320?.year===s.year&&s.magic320.values?.[s.club]?.magic===0)checkAuto4214();return r;};
let autoPanelOpen4214=false;
const render4214=render;render=function(...args){const r=render4214.apply(this,args);const host=$('autoPanel156');if(!host||!s)return r;const a=autoSettings4214(),busy=auto156!==null||!!live;const d=document.createElement('details');d.open=autoPanelOpen4214;d.innerHTML='<summary>完全オート・詳細停止設定</summary><p><small>チェックしたイベントで停止。停止後は完全オートを再開できます。同じ年度の同じ区切りは再開時に通過します。大記録は登録済みルールに従います。</small></p>'+[['all','すべて停止'],['none','すべて自動'],['default','標準設定']].map(([k,n])=>`<button type="button" ${busy?'disabled':''} onclick="autoSet4214('${k}')">${n}</button>`).join('')+autoChoices4214.map(([k,n])=>`<div><label><input type="checkbox" ${a[k]?'checked':''} ${busy?'disabled':''} onchange="autoSet4214('${k}',this.checked)">${n}</label></div>`).join('')+'<small>故障設定は従来の故障停止と共通。推薦・保存エラーなど既存の安全停止は別設定です。</small>';d.addEventListener('toggle',()=>{if(d.isConnected)autoPanelOpen4214=d.open;});host.append(d);return r;};

// 4.21.5.1: visible even in recovery/test slots. No archive payload scan or deletion.
function saveReport42151(){
 const fmt=a=>{if(!a)return ['未記録（このバージョンのページ内のみ）'];return [
  (a.year??'—')+'年 '+(a.day??'—')+'試合日 / '+a.result,
  '最終処理：'+a.stage+' / JSON '+a.chars.toLocaleString()+'文字',
  ...(a.rows==null?[]:['年度記録 '+a.rows+'件 / 新規書込 '+(a.writes??'未確定')+'件 / 現在部分 '+a.currentChars.toLocaleString()+'文字']),
  ...a.attempts.map(x=>x.stage+'：'+x.error.name+' / '+x.error.message)
 ];};
 return ['Ver.4.22.3 β 保存状態・エラー診断',
  s? s.year+'年 '+s.day+'試合日 / '+s.teams.length+'球団 / 保存済み年度 '+(s.history||[]).length:'データ未読込',
  '保存状態：'+(saveFailed291?'失敗・停止':saveBusy291||saveJob291?'保存中':'待機')+' / IndexedDB '+(db271?'利用可':'利用不可'),
  'メイン保存結果：'+primaryStatus3014,'年度別保存結果：'+deltaStatus3015,
  '起動時復元：'+bootArchive3018,'保存失敗回数（今回） '+saveDiag42151.failures,
  '【直近保存】',...fmt(saveDiag42151.latest),
  '【直近エラー・退避履歴】',...fmt(saveDiag42151.lastFailure),
  '旧バージョンのエラー詳細は取得できません。'
 ].join('\n');
}
let saveReportBusy42151=false;
async function showSaveReport42151(){
 const out=$('saveReport42151');if(!out||saveReportBusy42151)return;
 saveReportBusy42151=true;out.value=saveReport42151()+'\n容量を確認中…';
 let capacity='ブラウザ容量：取得不可';
 try{if(navigator.storage?.estimate){const q=await navigator.storage.estimate();const mb=n=>Number.isFinite(n)?(n/1048576).toFixed(1)+' MiB':'不明';capacity='ブラウザ容量（サイト全体・概算）：使用 '+mb(q.usage)+' / 上限 '+mb(q.quota);if(Number.isFinite(q.usage)&&Number.isFinite(q.quota))capacity+=' / 残り '+mb(Math.max(0,q.quota-q.usage));}}catch(e){capacity+='（'+error42151(e).name+'）';}
 finally{out.value=saveReport42151()+'\n'+capacity+'\n診断は読取のみ。データの削除・試合進行なし。';saveReportBusy42151=false;}
}
async function retrySave42151(){
 const b=$('saveRetry42151'),out=$('saveReport42151');if(!b||!out||!s||!idle4113()||blocked271||busy41113||checkpointBusy4117||recoveryBusy42071)return;
 if(!confirm('現在のデータをバックアップ済みですか？ 試合やオフシーズンを進めず、保存だけを再試行します。'))return;
 b.disabled=true;const main=document.querySelector('main'),inert=main.inert;main.inert=true;const previous=autoError156;
 try{persist271();while(saveBusy291||saveJob291)await new Promise(r=>setTimeout(r,50));if(!saveFailed291&&saveDiag42151.latest?.result!=='処理中'&&autoError156===previous&&/保存/.test(previous)){autoError156='';const msg=$('autoPanel156')?.querySelector('small');if(msg&&msg.textContent===previous)msg.textContent='保存のみ再試行完了';}
 await showSaveReport42151();
 }catch(e){out.value=saveReport42151()+'\n再試行停止：'+error42151(e).name+' / '+error42151(e).message;}
 finally{main.inert=inert;b.disabled=false;}
}
async function copySaveReport42151(){const out=$('saveReport42151');if(!out)return;if(!out.value)await showSaveReport42151();try{await navigator.clipboard.writeText(out.value);$('saveReportStatus42151').textContent='コピーしました';}catch(e){out.focus();out.select();$('saveReportStatus42151').textContent='本文を選択してコピーしてください';}}

// 4.21.6: postseason results reuse the existing archive. No new game history is written.
let postView4216={world:null,kind:'regular',year:null,index:0};
function postState4216(){
 if(postView4216.world!==s)postView4216={world:s,kind:'regular',year:null,index:0};
 return postView4216;
}
function postRows4216(w,year,kind){
 const c=w?.cs330?.[year];if(!c)return [];
 if(kind==='playoff')return (c.playoff4222?.series||[]).flatMap(q=>q.games.map((g,i)=>({c,g,kind,league:q.index,index:i,label:'プレーオフ 準決勝 '+(q.index+1)+'組 第'+(i+1)+'戦'})));
 if(kind==='japan')return (c.japan340?.games||[]).map((g,i)=>({c,g,label:'日本シリーズ 第'+(i+1)+'戦',index:i,kind}));
 if(kind==='cs')return (c.series||[]).flatMap(q=>{const rounds={};return (q.games||[]).map((g,i)=>{const stage=g.stage,round=rounds[stage]=(rounds[stage]||0)+1;return {c,g,kind,league:q.league,stage,round,index:i,label:'クライマックスシリーズ '+leagueLabel(q.league)+'リーグ '+(stage===1?'1st':stage===2?'Final':'ステージ不明')+' 第'+round+'戦'};});});
 return [];
}
// Compact CS titles in the results list only; detailed names and archive data stay unchanged.
function postListLabel42161(row){
 if(row.kind==='playoff')return '<span class="csListLabel42161" title="'+escape252(row.label)+'"><span>プレーオフ</span><span>準決勝 '+(row.league+1)+'組 第'+(row.index+1)+'戦</span></span>';
 if(row.kind!=='cs')return escape252(row.label);
 const stage=row.stage===1?'1st':row.stage===2?'Final':'ステージ不明';
 const subtitle=leagueLabel(row.league)+'シリーズ '+stage+' 第'+row.round+'戦';
 return '<span class="csListLabel42161" title="'+escape252(row.label)+'"><span>クライマックス</span><span>'+escape252(subtitle)+'</span></span>';
}
function postName4216(c,i){return c?.names?.[i]??'球団名不明';}
function watchTeamName4216(i){return replay?.post4216?postName4216(replay.post4216.c,i):s.teams[i]?.name??'球団名不明';}
function postReplayable4216(g){return Array.isArray(g?.logs)&&g.logs.length>0&&g.logs.every(x=>x&&Number.isInteger(x.inn)&&[0,1].includes(x.side)&&Array.isArray(x.runs)&&x.runs.length===2&&Array.isArray(x.bases)&&x.bases.length===3);}
function postYears4216(w,kind){
 return Object.keys(w.cs330||{}).map(Number).filter(y=>Number.isInteger(y)&&postRows4216(w,y,kind).length).sort((a,b)=>b-a);
}
function postControls4216(v){
 const kinds=[['regular','公式戦'],['cs','クライマックスシリーズ'],...(Object.values(s?.cs330||{}).some(c=>c.playoff4222)?[['playoff','プレーオフ']]:[]),['japan','日本シリーズ']];
 return '<div class="postControls4216"><label>試合種別 <select aria-label="試合種別" onchange="postKind4216(this.value)">'+kinds.map(([k,n])=>'<option value="'+k+'" '+(v.kind===k?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>';
}
function postKind4216(kind){
 if(!s||live||replay||auto156!==null||!['regular','cs','playoff','japan'].includes(kind)||(kind==='playoff'&&!Object.values(s.cs330||{}).some(c=>c.playoff4222)))return;
 const v=postState4216();v.kind=kind;
 if(kind!=='regular'){const years=postYears4216(s,kind);v.year=years.includes(v.year)?v.year:(years[0]??s.year);v.index=0;}
 result266();
}
function postYear4216(year){if(live||replay||auto156!==null)return;const v=postState4216();if(!postYears4216(s,v.kind).includes(year))return;v.year=year;v.index=0;result266();}
function postGame4216(i){if(live||replay||auto156!==null)return;const v=postState4216();if(!Number.isInteger(i)||!postRows4216(s,v.year,v.kind)[i])return;v.index=i;result266();}
function postDetailHTML4216(row){
 const {c,g,label}=row,e=escape252,logs=Array.isArray(g.logs)?g.logs:[],innings=Array.isArray(g.innings)?g.innings:[],sides=[g.a,g.h],boxes=[g.box266?.[1],g.box266?.[0]];
 const cell=v=>v==null?'—':e(String(v));
 const table=(h,rows)=>'<div class="scroll"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
 const player=p=>p?.id!=null?nameHTML2934(p):e(p?.name??'不明');
 let html='<h3>'+e(String(c.year))+'年 '+e(label)+'</h3>'+table(['球団',...innings.map((_,i)=>i+1),'計'],sides.map((t,i)=>[e(postName4216(c,t)),...innings.map(x=>cell(x?.[i])),cell(i?g.hr:g.ar)]));
 if(postReplayable4216(g))html+='<button class="primary" onclick="postReplay4216()">この試合を再観戦</button>';
 else html+='<p><small>この試合の打席ログは未保存、または旧形式のため再観戦できません。</small></p>';
 if(!innings.length)html+='<p><small>イニング別得点は未保存です。</small></p>';
 const all=boxes.flatMap(b=>Array.isArray(b)?b:[]);
 for(const [k,n] of [['w','勝利投手'],['l','敗戦投手'],['sv','セーブ']]){const p=all.find(p=>p.pos==='投'&&p[k]>0);html+='<div class="resultMeta4173">'+n+'：'+(p?player(p):Array.isArray(boxes[0])&&Array.isArray(boxes[1])?'—':'未保存')+'</div>';}
 for(let i=0;i<2;i++){
  const name=e(postName4216(c,sides[i])),box=Array.isArray(boxes[i])?boxes[i]:null;
  const hrs=logs.filter(x=>x.side===i&&x.event==='本塁打');
  html+='<div class="resultMeta4173">本塁打（'+name+'）：'+(hrs.length?hrs.map(x=>{const p=box?.find(p=>p.id===x.bid);return p?player(p):e(x.b);}).join('、'):logs.length?'なし':'未保存')+'</div>';
  if(!box){html+='<p>'+name+'：個人成績は未保存です。</p>';continue;}
  const bat=box.filter(p=>p.pos!=='投'),pa=logs.filter(x=>x.side===i&&x.bid!=null);
  const ids=[...new Set([...pa.map(x=>x.bid),...bat.map(p=>p.id)])];
  html+='<h4>'+name+' 野手成績（試合内）</h4>'+table(['選手','打率','打数','安打','本塁打','打点','盗塁','四球','死球','三振'],ids.map(id=>{const p=bat.find(p=>p.id===id),x=pa.find(x=>x.bid===id);return [p?player(p):e(x?.b??'不明'),p?.ab>0&&Number.isFinite(p.h)?(p.h/p.ab).toFixed(3):'—',...['ab','h','hr','rbi','sb','bb','hbp','k'].map(k=>cell(p?.[k]))];}));
  html+='<h4>'+name+' 投手成績（試合内）</h4>'+table(['選手','投球回','被安打','被本塁打','奪三振','与四球','与死球','失点','自責点','防御率'],pitchRows4121(box,g,1-i).map(p=>{const a=logs.filter(x=>x.side===1-i&&x.pid===p.id);return [player(p)+(p.w?' 勝':p.l?' 敗':p.sv?' S':p.hd?' H':''),Number.isFinite(p.outs)?Math.floor(p.outs/3)+'.'+p.outs%3:'—',cell(p.ph),a.length?a.filter(x=>x.event==='本塁打').length:'—',cell(p.pk),cell(p.pbb),a.length?a.filter(x=>x.event==='死球').length:'—',a.length?a.reduce((v,x)=>v+(x.sc||0),0):'—',cell(p.er),p.outs>0&&Number.isFinite(p.er)?(27*p.er/p.outs).toFixed(2):'—'];}));
  if(pa.length){const n=Math.max(innings.length,...pa.map(x=>Number(x.inn)||0));html+='<details><summary>打席別結果（'+name+'）</summary>'+table(['選手',...Array.from({length:n},(_,j)=>(j+1)+'回')],ids.map(id=>{const a=pa.filter(x=>x.bid===id),p=bat.find(q=>q.id===id);return [p?player(p):e(a[0]?.b??'不明'),...Array.from({length:n},(_,j)=>a.filter(x=>x.inn===j+1).map(x=>e(x.event)).join(' / ')||'—')];}))+'</details>';}
 }
 return html;
}
const resultBase4216=result266;
result266=function(){
 const el=$('result266'),root=$('results');if(!el||!s)return;
 const v=postState4216();root?.classList.toggle('postView4216',v.kind!=='regular');
 if(v.kind==='regular'){resultBase4216();el.insertAdjacentHTML('afterbegin',postControls4216(v));return;}
 // Hidden historical tables are only built when the results tab is opened.
 if(currentTab!==1){el.innerHTML=postControls4216(v);return;}
 const years=postYears4216(s,v.kind);
 if(!years.includes(v.year))v.year=years[0]??s.year;
 const rows=postRows4216(s,v.year,v.kind);
 if(!rows[v.index])v.index=0;
 let html=postControls4216(v);
 if(!rows.length){el.innerHTML=html+'<p>保存された試合はありません。</p>';return;}
 html+='<label>年度 <select aria-label="年度" onchange="postYear4216(+this.value)">'+years.map(y=>'<option '+(v.year===y?'selected':'')+'>'+y+'</option>').join('')+'</select></label>';
 html+='<div class="scroll"><table><tr><th>試合</th><th>ビジター</th><th>得点</th><th>ホーム</th></tr>'+rows.map((row,i)=>{const {c,g,label}=row;return '<tr class="'+(g.h===s.club||g.a===s.club?'own':'')+'"><td>'+postListLabel42161(row)+'</td><td>'+escape252(postName4216(c,g.a))+'</td><td><button '+(v.index===i?'class="primary"':'')+' onclick="postGame4216('+i+')">'+g.ar+' − '+g.hr+'</button></td><td>'+escape252(postName4216(c,g.h))+'</td></tr>';}).join('')+'</table></div>';
 const row=rows[v.index];el.innerHTML=html+postDetailHTML4216(row);paintNames2934(el);
 const scene=row.kind==='japan'?japanScene4164(row.c,row.g,row.g.logs?.length||0):null;
 if(scene)el.append(japanCard4164(scene));
};
function postSelect4216(kind,year,league,index,watch){
 if(!s||live||auto156!==null)return;
 const rows=postRows4216(s,year,kind),i=rows.findIndex(r=>r.index===index&&(kind==='japan'||r.league===league));if(i<0)return;
 if(replay?.post4216)finishPostReplay4216();else if(replay){stopWatch();replay=null;render();}
 const v=postState4216();v.kind=kind;v.year=Number(year);v.index=i;csReplay332=null;
 const legacy=$('csReplay332');if(legacy)legacy.innerHTML='';
 tab(1);
 if(!$('result266'))render();
 if(watch)postReplay4216();
}
csDetail332=function(year,league,index,watch=false){postSelect4216('cs',year,league,index,watch);};
japanDetail341=function(year,index,watch=false){postSelect4216('japan',year,null,index,watch);};
function postReplay4216(){
 if(!s||live||replay||auto156!==null)return;
 const v=postState4216(),row=postRows4216(s,v.year,v.kind)[v.index],root=$('results');
 if(!root||!row||!postReplayable4216(row.g))return;
 stopWatch();const nodes=[...root.childNodes];root.classList.remove('postView4216');replay={g:{...row.g,postNames4216:row.c.names},i:0,post4216:row,nodes};
 unlock462();drawWatch();voiceMode461='manual';speak461(row.label+'。再観戦を開始します。プレイボール。');sound462('ambience');
}
function finishPostReplay4216(){
 const r=replay;if(!r?.post4216)return;
 stopWatch();replay=null;document.body.classList.remove('watch17');
 const root=$('results');if(root){root.replaceChildren(...r.nodes);root.classList.add('postView4216');}
}
const drawBase4216=drawWatch;
drawWatch=function(){
 const r=drawBase4216(),row=replay?.post4216;if(!row)return r;
 const root=$('results'),panel=root?.querySelector('.watchSituation4156');
 if(panel){const label=document.createElement('p');label.className='postWatchLabel4216';label.textContent=row.c.year+'年 '+row.label;panel.prepend(label);}
 if(replay.i>=replay.g.logs.length){stopWatch();const controls=root?.querySelector('.watchControls4156');if(controls){controls.innerHTML='<b>試合終了</b> <button class="primary" onclick="finishPostReplay4216()">試合結果詳細へ</button>';}
  const scene=row.kind==='japan'?japanScene4164(row.c,row.g,replay.i):null;if(scene&&controls)controls.after(japanCard4164(scene));
 }
 return r;
};
const stepBase4216=stepWatch;
stepWatch=function(...args){if(replay?.post4216&&replay.i>=replay.g.logs.length){finishPostReplay4216();return;}return stepBase4216.apply(this,args);};
const skipBase4216=skipWatch;
skipWatch=function(...args){if(replay?.post4216){finishPostReplay4216();return;}return skipBase4216.apply(this,args);};
const tabBase4216=tab;
tab=function(i){if(i!==1&&replay?.post4216)finishPostReplay4216();const r=tabBase4216(i);if(i===1&&s&&!live&&!replay&&postState4216().kind!=='regular')result266();return r;};
const renderBase4216=render;
render=function(...args){if(replay?.post4216)finishPostReplay4216();return renderBase4216.apply(this,args);};

// 4.21.7 — cash protection and facility wear. All amounts are in 万円.
// Support is explicit income, limited to essential operating losses; discretionary costs are never reimbursed.
function financeLedger4217(e){
 if(!e.finance4217||e.finance4217.year!==e.year)e.finance4217={year:e.year,fromDay:e.year===s.year?s.day:0,operatingIncome:0,operatingCost:0,support:0,legacyAdjustment:0,optionalCost:0,wearDrops:0};
 return e.finance4217;
}
function ensureFinance4217(e){
 e.wear4217??=Object.fromEntries(Object.keys(facilityNames287).map(k=>[k,0]));
 const f=financeLedger4217(e);
 // Previously saved negative balances are corrected once, without editing older records.
 if(Number.isFinite(e.cash)&&e.cash<0){const amount=-e.cash;e.cash=0;e.income+=amount;f.legacyAdjustment+=amount;}
}
function grantOperating4217(e,amount){if(amount>0){e.cash+=amount;e.income+=amount;financeLedger4217(e).support+=amount;}}
function payOperating4217(e,cost){
 const f=financeLedger4217(e);f.operatingCost+=cost;
 grantOperating4217(e,Math.max(0,cost-e.cash));
 e.cash-=cost;e.cost+=cost;
}
function settleOperating4217(e){const f=financeLedger4217(e);grantOperating4217(e,Math.max(0,f.operatingCost-f.operatingIncome-f.support));}
function reserve4217(t,extraAnnual=0){
 const f=forecast476(t),games=seasonLength493(s.teams);
 return Math.max(50000,Math.ceil((f.costs+extraAnnual)*30/games))+Math.max(0,Math.ceil(f.costs+extraAnnual-f.revenue));
}
function canSpend4217(t,price,extraAnnual=0){
 if(!t?.econ||!Number.isFinite(price)||price<0||!Number.isFinite(extraAnnual)||extraAnnual<0)return false;
 if(price===0&&extraAnnual===0)return true;
 return t.econ.cash>=price+reserve4217(t,extraAnnual);
}
function spend4217(e,price){if(!Number.isFinite(price)||price<0||!Number.isFinite(e.cash)||e.cash<price)throw Error('運営資金保護：支出条件異常');e.cash-=price;e.cost+=price;financeLedger4217(e).optionalCost+=price;}
// Wear per active regular-season day; no backdating for existing saves.
// Higher-level facilities require more frequent refurbishment.
function wearLimit4217(v,k){return (600-80*v)+(k==='analysis'?35:k==='rehab'?20:k==='farmBat'||k==='farmPit'?15:0);}
function wearPercent4217(e,k){const v=e.facilities287[k];return v<=1?0:Math.min(99,Math.floor((e.wear4217?.[k]||0)*100/wearLimit4217(v,k)));}
function wearDay4217(t){
 const e=t.econ;if(e.wearDay4217===s.year*1000+s.day)return;e.wearDay4217=s.year*1000+s.day;
 const used={firstBat:false,firstPit:false,farmBat:false,farmPit:false,rehab:false,analysis:true};
 for(const p of t.players){if(p.injury>0)used.rehab=true;else used[(p.farm?'farm':'first')+(p.pos==='投'?'Pit':'Bat')]=true;}
 for(const k of Object.keys(used)){let v=e.facilities287[k];if(v<=1){e.wear4217[k]=0;continue;}if(!used[k])continue;let n=(e.wear4217[k]||0)+1,limit=wearLimit4217(v,k);
  if(n>=limit){e.facilities287[k]=v-1;n=v===2?0:n-limit;financeLedger4217(e).wearDrops++;}e.wear4217[k]=n;
 }
}
function financeStatus4217(t){
 const e=t.econ,f=financeLedger4217(e),fmt=x=>Math.round(x).toLocaleString('ja-JP')+'万円',reserve=reserve4217(t),free=Math.max(0,e.cash-reserve);
 return '<div class="financeGuard4217"><b>運営確保資金 '+fmt(reserve)+'</b><br>投資余力 '+fmt(free)+' ／ 運営補助 '+fmt(f.support)+'<br>補助後運営収支 '+fmt(f.operatingIncome+f.support-f.operatingCost)+(f.legacyAdjustment?'<br>導入時の不足補填 '+fmt(f.legacyAdjustment):'')+(f.fromDay?'<br><small>新機能の集計は '+f.fromDay+' 試合日から</small>':'')+'<br><small>必要運営費を優先。補助は運営費の不足のみ。投資による単年赤字はあり得ます。</small></div>';
}

// 4.21.8: read-only league format foundation. Only minimal club metadata is copied.
function previewThree4218(world){
 const all=[...leagueConfig.teamNames,...expansionCandidates492.map(t=>t[0])];
 const teams=all.map((name,i)=>({name:world.teams[i]?.name||name,league:world.teams[i]?teamLeague493(world.teams[i],i):teamLeague493(null,i),index:i}));
 const {groups}=leagueLayout4218(teams);
 if(groups.length!==2||groups.some(g=>g.length!==12))throw Error('東西各12球団からの仮編成専用');
 // Keep IDs stable. Select four from each existing league for the third league.
 // This is a deterministic provisional assignment for testing, not a geographic decision.
 const moved=new Set(groups.flatMap(g=>g.slice(8)));
 return teams.map(t=>({...t,originalLeague:t.league,league:moved.has(t.index)?2:t.league}));
}
function leagueAudit4218(world){
 const before=world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i)]), lines=['Ver.4.22.3 β リーグ構成基盤診断',world.year+'年 / '+world.day+'試合日 / 現在 '+world.teams.length+'球団', '【既存形式・日程互換性】'];
 for(const n of [12,16,20,24]){
  const cfg=leagueFormat4218(2,n/2),r=schedule491(cfg),a=auditSchedule490(cfg,r),h=homeAudit491(r,n);
  if(h.gap>1)throw Error('既存形式のホーム配分異常');
  lines.push(n+'球団（2×'+n/2+'）：'+a.days+'試合日 / 全'+a.games+'試合 / 正常');
 }
 const actual=leagueLayout4218(world.teams);
 lines.push('現在の所属：'+actual.groups.map((g,i)=>leagueLabel(i)+g.length+'球団').join(' / '));
 if(world.schedule.length!==actual.cfg.seasonGames)throw Error('現在の日程長異常');
 // Validate current schedule membership/day counts without regenerating or modifying it.
 const inv=new Map(actual.order.map((id,i)=>[id,i]));
 auditSchedule490(actual.cfg,world.schedule.map(r=>r.map(([a,b])=>[inv.get(a),inv.get(b)])));
 lines.push('現在の日程：正常');
 const years=world.history||[];
 let prior=0;for(const y of years){const a=leagueLayout4218(y.teams);if(a.cfg.leagueCount===2)prior++;}
 lines.push('保存済み年度の所属判定：'+years.length+'年度 / 2リーグ '+prior+'年度');
 const teams=previewThree4218(world),layout=leagueLayout4218(teams),{cfg,mapped,counts,audit}=leagueSchedule4218(teams);
 lines.push('【3リーグ・24球団（仮案）】',cfg.seasonGames+'試合日 / 全'+audit.games+'試合 / 1日'+mapped[0].length+'試合','同リーグ戦 '+counts[0].domestic+'試合 / 交流戦 '+counts[0].inter+'試合','ホーム '+Math.min(...counts.map(c=>c.home))+'～'+Math.max(...counts.map(c=>c.home))+'試合 / 主催・遠征差 最大'+Math.max(...counts.map(c=>Math.abs(c.home-c.away)))+'試合','全対戦数・日別重複・球団ID対応・ホーム配分：正常');
 for(const [l,g] of layout.groups.entries()){
  lines.push(leagueLabel(l)+'リーグ（'+g.length+'球団）');
  for(const i of g)lines.push('  '+teams[i].name+(i===world.club?'（自球団）':'')+(teams[i].originalLeague!==l?' ※仮移動':''));
 }
 const revived=JSON.parse(JSON.stringify({teams,schedule:mapped}));
 if(JSON.stringify(leagueLayout4218(revived.teams).groups)!==JSON.stringify(layout.groups)||JSON.stringify(revived.schedule)!==JSON.stringify(mapped)||seasonLength493(revived.teams)!==cfg.seasonGames)throw Error('仮データ復元異常');
 if(JSON.stringify(before)!==JSON.stringify(world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i)])))throw Error('現在の所属変化');
 lines.push('仮編成のJSON往復：正常','現在の球団所属：変更なし','仮編成・日程の読取診断のみ。既存セーブ・過去成績・試合日・保存先は変更しません。','リーグ所属案・年間試合数は暫定。3リーグでの実プレイは未解禁。');
 return lines.join('\n');
}
function showLeague4218(){
 const out=$('leagueReport4218'),msg=$('leagueMsg4218');if(!out||!msg)return;
 if(!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に実行してください。';return;}
 try{out.value=leagueAudit4218(s);msg.textContent='診断完了（保存・変更なし）';}catch(e){out.value='診断停止：'+e.message;msg.textContent='結果を送信してください。';}
}
async function copyLeague4218(){
 const out=$('leagueReport4218'),msg=$('leagueMsg4218');if(!out.value)showLeague4218();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// 4.21.9: year-specific statistics and standings, with an isolated three-league audit.
// No change to live league configuration, schedule, or save format eligibility.
function recordCurrent4219(world){
 return {year:world.year,teams:world.day>=seasonLength493(world.teams)&&Array.isArray(world.marketSnapshot)?world.marketSnapshot:world.teams,days:world.day};
}
function recordSeasons4219(world){
 const years=(world.history||[]).slice();if(!years.some(y=>y.year===world.year))years.push(recordCurrent4219(world));return years;
}
function yearLeagueIds4219(years){
 return [...new Set(years.flatMap(y=>y.teams?.length?leagueIndices(y.teams):[]))].sort((a,b)=>a-b);
}
function awardLeagues4219(year){const y=awardYears225().find(y=>y.year===year);return y?leagueIndices(y.teams):[];}
function leagueChoices4219(years){
 const n=Math.max(0,...years.map(y=>y.teams?.length||0));
 return [['all',n?'全'+n+'球団':'全球団'],...yearLeagueIds4219(years).map(l=>[String(l),leagueLabel(l)+'リーグ'])];
}
function recordChoices4219(world,year){
 const all=recordSeasons4219(world);return leagueChoices4219(year==='career'?all:[all.find(y=>String(y.year)===String(year))||recordCurrent4219(world)]);
}
function syncRecordLeague4219(){
 const el=$('recordLeague');if(!el||!s)return;
 const opts=recordChoices4219(s,$('recordYear')?.value),old=el.value,key=JSON.stringify(opts);
 if(el.dataset.leagueOptions4219!==key){el.innerHTML=opts.map(([k,n])=>`<option value="${k}">${escape252(n)}</option>`).join('');el.dataset.leagueOptions4219=key;}
 el.value=opts.some(([k])=>k===old)?old:'all';
}
function farmMembers4219(world,f){
 if(!f?.teams)return [];
 const season=recordSeasons4219(world).find(y=>y.year===f.year);
 return f.teams.map((t,i)=>({...t,name:t.name||season?.teams[i]?.name||world.teams[i]?.name||names[i]||'球団'+(i+1),
  league:Number.isInteger(t.league)?t.league:teamLeague493(season?.teams[i],i)}));
}
function farmRows4219(world,z,league,kind){
 return farmMembers4219(world,z).flatMap(t=>league==='all'||t.league===+league?(t.players||[]).filter(p=>(p.pos==='投')===(kind==='pit')).map(p=>({...p,team:t.name})):[]);
}
function rankScale4219(world){
 return Math.max(6,...recordSeasons4219(world).flatMap(y=>leagueIndices(y.teams).map(l=>leagueMembers490(y.teams,l).length)));
}
function leagueFixture4219(world){
 const preview=previewThree4218(world),year=world.year+1;
 const make=(yr,three)=>preview.map(({name,league,originalLeague},i)=>{
  const days=three?144:145,w=60+i,positions=[...positions22,'外','投'];
  const players=positions.map((pos,j)=>{
   const p={...Object.fromEntries(statKeys.map(k=>[k,0])),id:10000+i*10+j,name:'検証選手'+(i+1)+'-'+(j+1),pos,g:pos==='投'?30:140,proEntry:yr,statYear275:yr};
   if(pos==='投')Object.assign(p,{w:12+i%9,l:6,pk:150+i,outs:600,er:60-i,pbb:40,ph:155,sv:1+i,hd:2+i,cg275:three?5:3,sho275:2,field22:{投:{ch:30,e:0}}});
   else Object.assign(p,{pa:550,ab:500,h:150+i,hr:20+i,rbi:80+i,sb:30+i,bb:50,tb:230+i*3,dh244:pos==='外'?100:0,po275:three?110:100,field22:{[pos]:{ch:200+i,e:2}}});
   p.farmStat=pos==='投'?{g:12,outs:120,er:12,k:42}:{g:25,ab:100,h:30+i,hr:2};
   return p;
  });
  return {name,league:three?league:originalLeague,w,l:days-w,d:0,rf:500+i,ra:520-i,players};
 });
 const old={year:year-1,days:145,teams:make(year-1,false)},teams=make(year,true);
 return {year,day:144,club:Math.min(world.club,23),teams,marketSnapshot:teams,history:[old],retired:[],draftHistory32:[],cs330:{},schedule:[]};
}
function leagueStatsAudit4219(world){
 const started=performance.now(),before=world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i)]),history=world.history||[];
 const result=['Ver.4.22.3 β 3リーグ順位・成績診断',world.year+'年 / '+world.day+'試合日 / 現在 '+world.teams.length+'球団','【既存記録の所属】'];
 const verify=(ok,label)=>{if(!ok)throw Error(label+'：異常');result.push(label+'：正常');};
 const sizes=new Map();for(const z of recordSeasons4219(world)){const groups=leagueIndices(z.teams).map(l=>rankTeams4119(z.teams,l));if(new Set(groups.flat().map(r=>r.i)).size!==z.teams.length)throw Error(z.year+'年の所属異常');const key=groups.length+'リーグ（各'+groups[0].length+'球団）';sizes.set(key,(sizes.get(key)||0)+1);}
 result.push('現在・過去年度の構成 '+[...sizes].map(([k,n])=>k+' '+n+'年度').join(' / '),'保存済み年度 '+history.length+'年度');
 const trial=leagueFixture4219(world),old=trial.history[0],now=recordCurrent4219(trial),years=[old,now];
 const checkHTML=(html,y,tag)=>{const ls=leagueIndices(y.teams);return (html.match(new RegExp('<'+tag+'>[^<]+リーグ</'+tag+'>','g'))||[]).length===ls.length&&ls.every(l=>html.includes('<'+tag+'>'+leagueLabel(l)+'リーグ</'+tag+'>'));};
 const beforeTrial=JSON.stringify(trial);const oldCareer=careerCache3027,oldAwards=awardCache2956,oldRecords=recordsCache483,oldPerf={...recordPerf483},original=s;
 result.push('【仮データ：東西12球団 → 東西中央8球団】');
 try{
  s=trial;
  verify(years.every(y=>{const groups=leagueIndices(y.teams).map(l=>rankTeams4119(y.teams,l));return groups.length===(y===old?2:3)&&groups.every(g=>g.length===(y===old?12:8)&&g.every((x,i)=>!i||pct(g[i-1].t)>=pct(x.t)))&&new Set(groups.flat().map(g=>g.i)).size===24;}),'一軍順位（全24球団・各リーグ・順位順）');
  for(const [kind,label] of [['rank','年度別順位表'],['bat','年度別リーグ野手成績'],['pit','年度別リーグ投手成績']]){
   verify(years.every(y=>{const h=leagueTable4219(trial,y.year,kind,'lead');return checkHTML(h,y,'h3')&&y.teams.every(t=>h.includes('<td>'+escape252(t.name)+'</td>'))&&(h.match(/<tr class=/g)||[]).length===24&&!/NaN|undefined/.test(h);}),label);
  }
  verify(recordChoices4219(trial,old.year).map(x=>x[0]).join()==='all,0,1'&&recordChoices4219(trial,now.year).map(x=>x[0]).join()==='all,0,1,2'&&recordChoices4219(trial,'career').map(x=>x[0]).join()==='all,0,1,2','年度・通算リーグ選択');
  for(const [kind,label] of [['b','野手'],['p','投手']]){
   verify(years.every(y=>['all',...leagueIndices(y.teams).map(String)].every(l=>{const expected=y.teams.flatMap((t,i)=>l==='all'||teamLeague493(t,i)===+l?t.players.filter(p=>(p.pos==='投')===(kind==='p')).map(p=>p.id):[]).sort((a,b)=>a-b);const r=recordRows(y.year,l,kind);return JSON.stringify(r.map(p=>p.id).sort((a,b)=>a-b))===JSON.stringify(expected)&&r.every(p=>p.days===y.days);})),'一軍個人成績・'+label+'（対象選手・年度日数）');
  }
  const moved=trial.teams.findIndex(t=>t.league===2),oldL=old.teams[moved].league,bat=trial.teams[moved].players[0],pit=trial.teams[moved].players.find(p=>p.pos==='投');
  const get=(l,k,id)=>recordRows('career',String(l),k).find(p=>p.id===id);
  verify(get(oldL,'b',bat.id)?.h===bat.h&&get(2,'b',bat.id)?.h===bat.h&&get('all','b',bat.id)?.h===bat.h*2&&get(oldL,'b',bat.id)?.po275===100&&get(2,'b',bat.id)?.po275===110&&get('all','b',bat.id)?.po275===210&&get(oldL,'p',pit.id)?.cg275===3&&get(2,'p',pit.id)?.cg275===5&&get('all','p',pit.id)?.cg275===8,'所属変更前後の通算（基本・追加成績の混入なし）');
  const awards=awardList225();
  verify(awards.length>0&&awards.every(a=>years.find(y=>y.year===a.year)?.teams.some(t=>t.league===a.l&&t.players.some(p=>p.id===a.id))),'タイトル・表彰の所属一致');
  verify(years.every(y=>leagueIndices(y.teams).every(l=>titles225.every(([k,m,n])=>{const best=sortedRows(recordRows(y.year,String(l),k),m,true)[0],winners=awards.filter(a=>a.year===y.year&&a.l===l&&a.n===n);return best&&winners.length>0&&winners.some(a=>a.id===best.id);}))), 'リーグ個人タイトル（全部門）');
  verify(years.every(y=>leagueIndices(y.teams).every(l=>{const a=awards.filter(a=>a.year===y.year&&a.l===l);return a.filter(a=>a.n==='ベストナイン').length===10&&a.filter(a=>a.n==='ゴールデングラブ賞').length===9&&a.some(a=>a.n==='MVP')&&a.some(a=>a.n==='新人王');})),'ベストナイン・守備賞・MVP・新人王');
  verify(years.every(y=>leagueIndices(y.teams).every(l=>awards.some(a=>a.year===y.year&&a.l===l&&a.n==='トリプルスリー')||leagueMembers490(y.teams,l).every(t=>t.players.every(p=>p.hr<30)))),'特別表彰の所属（トリプルスリー）');
  verify(years.every(y=>checkHTML(awardsBody244(awards,y.year,'全表彰'),y,'h2')),'年度別表彰の表示区分');
  verify(['b','p'].every(k=>{const r=recordData350(trial,k,'year');const c=recordData350(trial,k,'career');return r.length===24*(k==='b'?9:1)*2&&r.some(p=>p.year===now.year&&p.days===144)&&r.some(p=>p.year===old.year&&p.days===145)&&c.length===24*(k==='b'?9:1)&&c.every(p=>p.days===289)&&clubData354(trial,moved,k,'year').length===(k==='b'?18:2)&&clubData354(trial,moved,k,'career').every(p=>p.days===289);}), '歴代個人記録（全球団・球団別・単年・通算）');
  const club=clubHistory360(trial).rows;
  verify(years.every(y=>{const r=club.filter(x=>x.year===y.year);return r.length===24&&r.every(x=>x.complete&&x.rank>=1&&x.rank<=(y===old?12:8))&&r.filter(x=>x.rank===1).length===(y===old?2:3);})&&rankScale4219(trial)===12&&rankScale4219({...trial,history:[]})===8,'歴代球団順位・順位推移（12位／8位軸）');
  const legacyFarm={year:old.year,teams:old.teams.map(t=>({w:t.w,l:t.l,d:0}))},freshFarm={year:now.year,teams:now.teams.map(t=>({name:t.name,league:t.league,w:t.w,l:t.l,d:0}))};
  verify([legacyFarm,freshFarm].every((f,i)=>{const y=years[i],members=farmMembers4219(trial,f),h=farmStandings4219(trial,f);return members.every((t,j)=>t.name===y.teams[j].name&&t.league===y.teams[j].league)&&checkHTML(h,y,'h4')&&(h.match(/<tr><td>/g)||[]).length===24;}),'二軍順位（旧年度復元・新年度所属）');
  const oldFarm={year:old.year,teams:old.teams.map(t=>({name:t.name,players:t.players.map(p=>({id:p.id,name:p.name,pos:p.pos,...p.farmStat}))}))},newFarm=farmSnapshot286();
  verify([oldFarm,newFarm].every((z,i)=>leagueIndices(years[i].teams).every(l=>['bat','pit'].every(k=>{const rows=farmRows4219(trial,z,String(l),k),ids=years[i].teams.filter(t=>t.league===l).flatMap(t=>t.players.filter(p=>(p.pos==='投')===(k==='pit')).map(p=>p.id));return rows.length===ids.length&&rows.every(p=>ids.includes(p.id));}))), '二軍個人成績（野手・投手・年度別所属）');
  verify(JSON.stringify(trial)===beforeTrial,'仮データの参照・集計による変更なし');
 }finally{s=original;careerCache3027=oldCareer;awardCache2956=oldAwards;recordsCache483=oldRecords;Object.assign(recordPerf483,oldPerf);}
 verify(s===original&&JSON.stringify(before)===JSON.stringify(world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i)]))&&history===(world.history||history),'現役セーブ所属・年度参照の維持');
 result.push('診断処理 '+(performance.now()-started).toFixed(1)+'ms（小規模仮データ）','仮データによる集計・表生成の検証。実試合・保存・年度更新は実行しません。','優勝確定・マジックは専用診断へ。ポストシーズン・3リーグ実プレイは別段階。');
 return result.join('\n');
}
function showLeagueStats4219(){
 const out=$('leagueStatsReport4219'),msg=$('leagueStatsMsg4219');if(!out||!msg)return;
 if(!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に実行してください。';return;}
 try{out.value=leagueStatsAudit4219(s);msg.textContent='診断完了（保存・変更なし）';}catch(e){out.value='診断停止：'+e.message;msg.textContent='結果を送信してください。';}
}
async function copyLeagueStats4219(){
 const out=$('leagueStatsReport4219'),msg=$('leagueStatsMsg4219');if(!out.value)showLeagueStats4219();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// 4.22.0: read-only championship / magic tests for the provisional 3-league schedule.
function magicTrial4220(teams,schedule,year,profile=0){
 return {teams:teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),w:0,l:0,d:0})),schedule,year,day:0,club:0};
}
function magicTrialDay4220(w,profile,leaders){
 for(const [h,a] of w.schedule[w.day]){
  // Deterministic fictitious outcomes; the actual match engine and RNG are untouched.
  const r=(Math.imul(w.day+1,1664525)^Math.imul(h+11,1103515245)^Math.imul(a+7,1234567)^Math.imul(profile+1,2654435761))>>>0;
  const hs=(leaders.has(h)?(profile===0?65:8):0),as=(leaders.has(a)?(profile===0?65:8):0);
  const p=r%100;
  if(p>=44&&p<49){w.teams[h].d++;w.teams[a].d++;}
  else {const home=p<Math.max(5,Math.min(95,52+hs-as));w.teams[home?h:a].w++;w.teams[home?a:h].l++;}
 }
 w.day++;
}
function magicPairTrial4220(w,i,j,m){
 const a=w.teams[i],b=w.teams[j],games=w.schedule.slice(w.day).flat().filter(g=>g.includes(i)||g.includes(j));
 let outcomes=0,guaranteed=true,self=true,magicSafe=true;
 function visit(k,aw,al,bw,bl,wa,lb,allWin){
  if(k===games.length){
   outcomes++;const ap=aw/Math.max(1,aw+al),bp=bw/Math.max(1,bw+bl),ahead=ap>bp||(ap===bp&&(aw>bw||(aw===bw&&i<j)));
   if(!ahead){guaranteed=false;if(allWin)self=false;if(m!==null&&wa+lb>=m)magicSafe=false;}
   return;
  }
  const [h,v]=games[k];
  for(const winner of [h,v,-1]){
   const ai=h===i||v===i,bi=h===j||v===j,x=winner===i,y=winner===j,aloss=ai&&winner!==-1&&!x,bloss=bi&&winner!==-1&&!y;
   visit(k+1,aw+Number(x),al+Number(aloss),bw+Number(y),bl+Number(bloss),wa+Number(x),lb+Number(bloss),allWin&&(!ai||x));
  }
 }
 visit(0,a.w,a.l,b.w,b.l,0,0,true);return {guaranteed,self,magicSafe,outcomes};
}
function leagueMagicAudit4220(world){
 const start=performance.now(),lines=['Ver.4.22.3 β 3リーグ優勝・マジック診断',world.year+'年 / '+world.day+'試合日 / 現在 '+world.teams.length+'球団'];
 const teamsRef=world.teams,schRef=world.schedule,histRef=world.history,oldState=world.magic320,day=world.day,year=world.year,club=world.club;
 const before=JSON.stringify(world.teams.map((t,i)=>[t.name,teamLeague493(t,i),t.w,t.l,t.d]));
 const check=(ok,label)=>{lines.push(label+'：'+(ok?'正常':'要確認'));if(!ok)throw Error(label);};
 try{
  const current=magicBase480(world);
  check(current.rem.every((r,i)=>r+world.teams[i].w+world.teams[i].l+world.teams[i].d===world.schedule.length),'現役セーブの残試合数');
  check(leagueIndices(world.teams).every(l=>rankTeams4119(world.teams,l).filter(({i})=>current.out[i].magic===0).length<=1),'現役リーグごとの優勝判定');
  const provisional=previewThree4218(world),schedule=leagueSchedule4218(provisional).mapped;
  const leagues=leagueIndices(provisional),leaders=new Set(leagues.map(l=>provisional.findIndex(t=>t.league===l)));
  lines.push('【仮データ：24球団・東西中央各8球団／144試合日】');
  check(leagues.length===3&&leagues.every(l=>provisional.filter(t=>t.league===l).length===8),'3リーグ独立の判定対象');
  let remainingOK=true,uniqueOK=true,finalOK=true,monotoneOK=true,thresholdOK=true,exactOK=true,selfOK=true,boundOK=true,isolatedOK=true;
  let branches=0,early=0,visible=0,champions=0,checkpoints=0,draws=0;
  const finalRows=[];
  for(const profile of [0,1]){
   const w=magicTrial4220(provisional,schedule,year+1,profile),clinched=new Set();
   const samples=new Set([0,35,70,100,114,125,130,142,143,144]);
   while(true){
    if(samples.has(w.day)){
     const m=magicBase480(w);checkpoints++;
     remainingOK&&=m.rem.every((r,i)=>r+w.teams[i].w+w.teams[i].l+w.teams[i].d===schedule.length);
     for(const l of leagues){
      const ranked=rankTeams4119(w.teams,l),marked=ranked.filter(({i})=>m.out[i].magic!==null),won=marked.filter(({i})=>m.out[i].magic===0);
      uniqueOK&&=marked.length<=1&&won.length<=1&&marked.every(({i})=>m.out[i].self);
      for(const {i} of ranked){
       const v=m.out[i].magic,shown=visibleMagic4215(v);
       if(v>=30)early++;
       if(shown!==null&&shown>0)visible++;
       thresholdOK&&=(v===null||v>=30?shown===null:shown===v);
       monotoneOK&&=(!clinched.has(i)||v===0);
       if(v===0)clinched.add(i);
       if(w.day>=142){
        const pairs=ranked.filter(x=>x.i!==i).map(x=>magicPairTrial4220(w,i,x.i,v));
        branches+=pairs.reduce((n,p)=>n+p.outcomes,0);
        exactOK&&=(v===0)===pairs.every(p=>p.guaranteed);
        selfOK&&=m.out[i].self===pairs.every(p=>p.self);
        boundOK&&=pairs.every(p=>p.magicSafe);
       }
      }
      if(w.day===schedule.length){
       finalOK&&=won.length===1&&won[0].i===ranked[0].i;
       champions+=won.length;
       if(won[0])finalRows.push((profile===0?'独走型 ':'接戦型 ')+leagueLabel(l)+'リーグ'+' '+won[0].t.name+' '+won[0].t.w+'勝 '+won[0].t.l+'敗 '+won[0].t.d+'分');
      }
     }
     if(w.day===125){
      const changed={...w,teams:w.teams.map((t,i)=>teamLeague493(t,i)===0?{...t}:{...t,w:t.w+t.l,l:0})},other=magicBase480(changed);
      isolatedOK&&=rankTeams4119(w.teams,0).every(({i})=>JSON.stringify(m.out[i])===JSON.stringify(other.out[i]));
     }
    }
    if(w.day===schedule.length)break;
    magicTrialDay4220(w,profile,leaders);
   }
   draws+=w.teams.reduce((n,t)=>n+t.d,0)/2;
  }
  check(remainingOK,'残試合・勝敗・引き分けの整合性');
  check(uniqueOK,'同一リーグのマジック対象は最大1球団');
  check(isolatedOK,'他リーグの勝敗を変更しても優勝判定は独立');
  check(thresholdOK&&early>0&&visible>0&&visibleMagic4215(30)===null&&visibleMagic4215(29)===29,'M30以上非表示・M29以下点灯');
  check(monotoneOK,'確定後に優勝が取り消されない');
  check(exactOK&&branches>0,'残り2試合日・全勝敗分岐による優勝確定照合');
  check(selfOK,'自力優勝の全勝敗分岐照合');
  check(boundOK,'表示マジック到達時に逆転されない');
  check(finalOK&&champions===6,'最終順位と各3リーグ優勝球団の一致');
  // Exact ties and different draw counts retain the existing official standings tiebreak.
  const tie=magicTrial4220(provisional,[],year+1);
  tie.teams.forEach(t=>Object.assign(t,{w:70,l:70,d:4}));
  let m=magicBase480(tie);
  check(leagues.every(l=>{const r=rankTeams4119(tie.teams,l);return r.filter(x=>m.out[x.i].magic===0).length===1&&m.out[r[0].i].magic===0;}),'同勝率・同勝数の順位規則との一致');
  for(const l of leagues){const ids=rankTeams4119(tie.teams,l).map(x=>x.i);Object.assign(tie.teams[ids[1]],{w:72,l:72,d:0});}
  m=magicBase480(tie);
  check(leagues.every(l=>{const r=rankTeams4119(tie.teams,l);return r[0].t.w===72&&m.out[r[0].i].magic===0&&r.filter(x=>m.out[x.i].magic===0).length===1;}),'同勝率・勝数差／引き分け数差の順位規則');
  // Exercise the actual event transition and stop filters without invoking save or simulation.
  const ew={...tie,schedule,day:100,club:[...leaders][0]},id=ew.club,other=[...leaders][1];
  const out=(x,y=null)=>Object.fromEntries(ew.teams.map((t,i)=>[i,{magic:i===id?x:i===other?y:null,self:true}]));
  let state=magicState4220(ew,out(30),null);
  check(state.events.length===0,'M30で通知しない');
  ew.day++;state=magicState4220(ew,out(29),state);
  const lit=state.events.length===1&&state.events[0].text==='優勝マジック M29 点灯';
  ew.day++;state=magicState4220(ew,out(null),state);
  const off=state.events.length===2&&state.events[1].text==='優勝マジック消滅';
  ew.day++;state=magicState4220(ew,out(12),state);
  check(lit&&off&&state.events.length===3&&state.events[2].text==='優勝マジック M12 点灯','点灯・消滅・再点灯の通知');
  ew.day++;ew.magic320=magicState4220(ew,out(1,0),state);
  const seen=new Set(),settings={champion:true};
  check(!autoHits4220(ew,settings,seen,ew.year).includes('champion'),'他リーグ優勝では自球団オート停止しない');
  ew.day++;ew.magic320=magicState4220(ew,out(0,0),ew.magic320);
  check(ew.magic320.events.filter(e=>e.text==='リーグ優勝決定！').length===2&&ew.magic320.events.filter(e=>e.text==='リーグ優勝決定！').every(e=>e.league===teamLeague493(ew.teams[e.club],e.club)),'優勝通知の球団・リーグ識別');
  const repeated=magicState4220(ew,out(0,0),ew.magic320);
  check(repeated.events.length===ew.magic320.events.length,'同じ優勝の重複通知防止');
  check(autoHits4220(ew,settings,seen,ew.year).includes('champion')&&!autoHits4220(ew,{champion:false},seen,ew.year).includes('champion'),'完全オートの自球団優勝停止ON／OFF');
  seen.add(ew.year+':champion');
  check(!autoHits4220(ew,settings,seen,ew.year).includes('champion')&&magicState4220({...ew,year:ew.year+1},out(30),ew.magic320).events.length===0,'停止後の再開・翌年通知の初期化');
  check(world.teams===teamsRef&&world.schedule===schRef&&world.history===histRef&&world.magic320===oldState&&world.day===day&&world.year===year&&world.club===club&&JSON.stringify(world.teams.map((t,i)=>[t.name,teamLeague493(t,i),t.w,t.l,t.d]))===before,'現役セーブ・過年度記録の変更なし');
  lines.push('【仮計算の集計】','判定 '+checkpoints+'時点 / 引き分け '+draws+'試合 / 終盤分岐 '+branches+'件','M30以上 '+early+'件 / M1〜29 '+visible+'件 / 優勝 '+champions+'球団',...finalRows);
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms（仮の勝敗・終盤分岐）','日程と勝敗の仮計算のみ。実試合・保存・年度更新なし。','同率は勝数、さらに同数は従来の順位表と同じ球団順。','マジック値は安全側の計算（最短値とは限りません）。','ポストシーズンは専用診断へ。3リーグ実プレイは次段階以降。');
 return lines.join('\n');
}
function showLeagueMagic4220(){
 const out=$('leagueMagicReport4220'),msg=$('leagueMagicMsg4220');if(!out||!msg)return;
 if(!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に実行してください。';return;}
 try{out.value=leagueMagicAudit4220(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';}catch(e){out.value='診断停止：'+e.message;msg.textContent='結果を送信してください。';}
}
async function copyLeagueMagic4220(){
 const out=$('leagueMagicReport4220'),msg=$('leagueMagicMsg4220');if(!out.value)showLeagueMagic4220();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// v4.22.2: three league winners plus the best non-champion, no CS bye.
function playoffPlan4222(teams){
 const leagues=leagueIndices(teams);
 if(leagues.length!==3||teams.length!==24||leagues.some(l=>rankTeams4119(teams,l).length!==8))throw Error('3リーグ制は8球団×3のみ');
 const order=teams.map((t,i)=>({t,i})).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i).map(x=>x.i);
 const champs=leagues.map(l=>rankTeams4119(teams,l)[0].i);
 const champions=order.filter(id=>champs.includes(id)),wildcard=order.find(id=>!champs.includes(id)),seeds=[...champions,wildcard];
 return {champions,wildcard,seeds,leagueById:teams.map((t,i)=>teamLeague493(t,i)),series:[[seeds[0],seeds[3]],[seeds[1],seeds[2]]].map((ids,index)=>({index,ids,w:[0,0],games:[],done:false,winner:null}))};
}
function postStarted4222(c){return c?.playoff4222?c.playoff4222.series.some(q=>q.games.length):c?.series?.some(q=>q.games?.length||q.stage>1);}
function playoffHome4222(n){return n<2||n>=4?0:1;}
function playoffApply4222(c,q,r){
 const p=c.playoff4222;
 if(!p||!p.series.includes(q)||q.done||c.done||r.h===r.a||!q.ids.includes(r.h)||!q.ids.includes(r.a)||![r.hr,r.ar].every(x=>Number.isInteger(x)&&x>=0))return false;
 q.games.push({h:r.h,a:r.a,hr:r.hr,ar:r.ar,innings:r.innings,logs:r.logs,pitchOrder4121:r.pitchOrder4121,box266:r.box266});
 if(r.hr!==r.ar)q.w[q.ids.indexOf(r.hr>r.ar?r.h:r.a)]++;
 for(const [i,rows] of (r.box266||[]).entries())for(const b of rows){
  const team=i?r.a:r.h,key=team+':'+b.id,v=c.players[key]??={name:b.name,pos:b.pos,team};
  for(const k of statKeys)v[k]=(v[k]||0)+(b[k]||0);
 }
 if(Math.max(...q.w)>=3){q.done=true;q.winner=q.ids[q.w[1]>q.w[0]?1:0];}
 c.done=p.series.every(q=>q.done);return true;
}
function playoffSim4222(c,q){
 if(q.done)return;
 const n=q.games.length,home=playoffHome4222(n),original=s;let r;
 try{s=JSON.parse(JSON.stringify({...original,history:[],cs330:{},results266:[],interleague310:{},interPlayers311:{},matchups313:{},leagueMatchups315:{}}));s.day=n;r=game(q.ids[home],q.ids[1-home]);}finally{s=original;}
 if(!playoffApply4222(c,q,r))throw Error('プレーオフ試合結果の不整合');
}
function playoffRound4222(c){for(const q of c.playoff4222.series)if(!q.done)playoffSim4222(c,q);}
function playoffAdvance4222(c,all){for(let n=0;n<(all?20:1)&&!c.done;n++)playoffRound4222(c);save();render();}
function playoffDetail4222(year,index,gameIndex,watch=false){postSelect4216('playoff',year,index,gameIndex,watch);}
function playoffWatch4222(){
 if(districtTrialWorld4236(s))return;
 if(live||auto156!==null||s.day!==seasonLength493(s.teams)||s.offStage)return;
 const c=csInit330(s),q=c.playoff4222?.series.find(q=>!q.done&&q.ids.includes(s.club));if(!q)return;
 playoffRound4222(c);save();render();playoffDetail4222(c.year,q.index,q.games.length-1,true);
}
function playoffHomeHTML4222(c){
 const p=c.playoff4222,e=escape252,name=id=>e(c.names[id]||'不明'),disabled=auto156!==null||!!live?'disabled':'';
 return '<h3>プレーオフ準決勝（3勝先取）</h3>'+p.series.map(q=>'<p>'+name(q.ids[0])+' '+q.w.join(' - ')+' '+name(q.ids[1])+(q.done?' ／ 突破：'+name(q.winner):'')+'</p>').join('')+
 '<button onclick="csAdvance330()" '+disabled+'>1試合日</button><button onclick="csStage331()" '+disabled+'>準決勝終了まで</button><button onclick="start222(\'postoff\')" '+disabled+'>オフシーズンまでオート</button>'+
 (p.series.some(q=>!q.done&&q.ids.includes(s.club))?'<button onclick="playoffWatch4222()" '+disabled+'>自球団を観戦</button>':'')+'<button onclick="tab(2)">詳細</button>';
}
function playoffHTML4222(c){
 const p=c.playoff4222,e=escape252,name=i=>e(c.names[i]||'不明');
 const seeds=p.seeds.map((id,i)=>'<p>第'+(i+1)+'シード：'+name(id)+'（'+(i===3?'ワイルドカード':e(leagueLabel(p.leagueById[id]))+'リーグ優勝')+'）</p>').join('');
 const brackets=p.series.map(q=>'<h3>準決勝 '+(q.index+1)+'組（3勝先取）</h3><p>'+name(q.ids[0])+' '+q.w.join(' - ')+' '+name(q.ids[1])+(q.done?' ／ 突破：'+name(q.winner):'')+'</p><div class="scroll"><table><tr><th>試合</th><th>ビジター</th><th>得点</th><th>ホーム</th></tr>'+q.games.map((g,i)=>'<tr><td>第'+(i+1)+'戦</td><td>'+name(g.a)+'</td><td><button onclick="playoffDetail4222('+c.year+','+q.index+','+i+')">'+g.ar+' - '+g.hr+'</button></td><td>'+name(g.h)+'</td></tr>').join('')+'</table></div>').join('');
 const rows=Object.values(c.players).sort((a,b)=>(b.hr||0)-(a.hr||0)||(b.pk||0)-(a.pk||0));
 return '<h3>プレーオフ出場4球団</h3>'+seeds+brackets+'<details><summary>プレーオフ専用個人成績</summary><div class="scroll"><table><tr><th>選手</th><th>球団</th><th>打率</th><th>HR</th><th>打点</th><th>防御率</th><th>奪三振</th></tr>'+rows.map(b=>'<tr><td>'+e(b.name)+'</td><td>'+name(b.team)+'</td><td>'+(b.pos==='投'?'—':rate(b.h,b.ab))+'</td><td>'+(b.hr||0)+'</td><td>'+(b.rbi||0)+'</td><td>'+(b.outs?(27*b.er/b.outs).toFixed(2):'—')+'</td><td>'+(b.pk||0)+'</td></tr>').join('')+'</table></div></details>';
}
function postDummy4222(h,a,winner,seq=0){
 const hr=winner===h?4:winner===a?1:2,ar=winner===a?4:winner===h?1:2;
 const box=id=>[{id:1000+id*2,name:'仮野手'+id,pos:'捕',g:1,pa:4,ab:3,h:1,hr:1,rbi:1,tb:4,bb:1},{id:1001+id*2,name:'仮投手'+id,pos:'投',g:1,outs:27,pk:6,er:1,w:Number(winner===id),l:Number(winner!==null&&winner!==id)}];
 return {h,a,hr,ar,innings:[[ar,hr],...Array.from({length:8},()=>[0,0])],logs:[{inn:1,side:0,runs:[ar,0],bases:[false,false,false],event:'本塁打',bid:1000+a*2,pid:1001+h*2,b:'仮野手'+a,sc:ar},{inn:1,side:1,runs:[ar,hr],bases:[false,false,false],event:'本塁打',bid:1000+h*2,pid:1001+a*2,b:'仮野手'+h,sc:hr}],pitchOrder4121:[[],[]],box266:[box(h),box(a)]};
}
function postTrialCS4222(c,profile){
 for(const q of c.series){
  let n=0;while(q.stage!==3&&n<12){
   const ids=q.stage===1?q.seeds.slice(1):[q.seeds[0],q.first],games=q.games.filter(g=>g.stage===q.stage).length;
   const winner=profile===0?ids[0]:profile===1?ids[1]:games%2===0?null:ids[(games+q.league)%2];
   csApply330(c,q,postDummy4222(ids[0],ids[1],winner,n++));
  }
  if(q.stage!==3)throw Error('CS未完了');
 }
 return c;
}
function postTotals4222(games){
 const result={};
 for(const g of games)for(const [side,rows] of (g.box266||[]).entries())for(const p of rows){
  const id=side?g.a:g.h,key=id+':'+p.id,q=result[key]??={};
  for(const k of statKeys)q[k]=(q[k]||0)+(p[k]||0);
 }
 return result;
}
function postTotalsOK4222(games,players){
 const expected=postTotals4222(games),keys=Object.keys(expected);
 return keys.length===Object.keys(players).length&&keys.every(k=>statKeys.every(sk=>expected[k][sk]===(players[k]?.[sk]||0)));
}
function playoffAudit4222(world){
 const start=performance.now(),lines=['Ver.4.22.3 β 3リーグポストシーズン診断',world.year+'年 / '+world.day+'試合日 / 現在 '+world.teams.length+'球団'];
 const refs=[world.teams,world.history,world.schedule,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]));
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const old=Object.values(world.cs330||{}),oldTwo=old.filter(c=>c.series?.length===2),oldYears=postYears4216(world,'japan');
  check(oldTwo.every(c=>!c.playoff4222&&(!c.japan340||c.japan340.ids.length===2)),'既存2リーグ・過去CS／日本シリーズ構造');
  const two={year:world.year+1,teams:world.teams.map((t,i)=>({name:t.name,league:teamLeague493(t,i),w:t.w,l:t.l,d:t.d})),cs330:{}};
  if(leagueIndices(two.teams).length===2){
   const c=postTrialCS4222(csInit330(two),0),j=japanInit340(c);
   check(c.series.length===2&&!c.playoff4222&&j.ids.every((id,i)=>id===c.series[i].winner),'従来形式はCS後に直接日本シリーズ');
   for(let i=0;i<4;i++)japanApply340(j,postDummy4222(j.ids[0],j.ids[1],j.ids[0]));
   check(postDone340(two)&&j.winner===j.ids[0]&&japanHistory342(two).years.length===1,'従来形式の日本一・歴代記録');
  }
  lines.push('【仮データ：東西中央各8球団】','方式案：各リーグ優勝3球団＋優勝球団以外の最高勝率1球団（WC）／第1対第4・第2対第3／準決勝3勝先取・日本シリーズ4勝先取');
  const provisional=previewThree4218(world),schedule=leagueSchedule4218(provisional).mapped,base=magicTrial4220(provisional,schedule,world.year+1);
  const leaders=new Set(leagueIndices(provisional).map(l=>provisional.findIndex(t=>t.league===l)));
  while(base.day<schedule.length)magicTrialDay4220(base,1,leaders);
  const fixed=provisional.map(t=>({...t,w:60,l:84,d:0})),groups=leagueIndices(fixed).map(l=>rankTeams4119(fixed,l).map(x=>x.i));
  const set=(id,w,l=144-w,d=0)=>Object.assign(fixed[id],{w,l,d});
  set(groups[0][0],100);set(groups[0][1],99);set(groups[1][0],86);set(groups[2][0],83);
  const p=playoffPlan4222(fixed);
  check(p.seeds.join()===[groups[0][0],groups[1][0],groups[2][0],groups[0][1]].join()&&pct(fixed[p.wildcard])>pct(fixed[p.seeds[1]]),'WCが他リーグ優勝球団より高勝率でも第4シード');
  set(groups[0][1],80);set(groups[1][1],80);set(groups[2][1],79);
  check(playoffPlan4222(fixed).wildcard===Math.min(groups[0][1],groups[1][1]),'WC同勝率・同勝数は従来順位規則');
  set(groups[0][1],72,56,16);set(groups[1][1],81,63,0);
  check(pct(fixed[groups[0][1]])===pct(fixed[groups[1][1]])&&playoffPlan4222(fixed).wildcard===groups[1][1],'WC同勝率・引き分け差は勝数優先');
  let seedsOK=true,routeOK=true,seriesOK=true,homeOK=true,statsOK=true,recordsOK=true,stopOK=true,roundtripOK=true,historyOK=true,sceneOK=true,noChange=true;
  const outcomes=[];let total=0,draws=0;
  for(const profile of [0,1,2]){
   const w={...base,year:base.year+profile,teams:(profile===2?fixed:base.teams).map(t=>({...t})),cs330:{}},beforeTeams=JSON.stringify(w.teams);
   const c=csInit330(w),p=c.playoff4222;
   const champions=leagueIndices(w.teams).map(l=>rankTeams4119(w.teams,l)[0].i);
   const others=w.teams.map((t,i)=>({t,i})).filter(x=>!champions.includes(x.i)).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i);
   seedsOK&&=p.seeds.length===4&&new Set(p.seeds).size===4&&champions.every(x=>p.champions.includes(x))&&p.wildcard===others[0].i&&p.seeds[3]===p.wildcard&&p.series[0].ids.join()===[p.seeds[0],p.seeds[3]].join()&&p.series[1].ids.join()===[p.seeds[1],p.seeds[2]].join()&&p.champions.every((id,i)=>i===0||pct(w.teams[p.champions[i-1]])>=pct(w.teams[id]));
   routeOK&&=!c.done&&japanInit340(c)===null&&!postDone340(w);
   stopOK&&=autoBoundary4214(w,w.year).includes('cs')&&!autoBoundary4214(w,w.year).includes('japan');
   for(const q of p.series){
    const chosen=q.ids[profile===1||profile===2&&q.index===0?1:0],other=q.ids.find(id=>id!==chosen);
    const sequence=profile===0&&q.index===0?[chosen,chosen,chosen]:[other,chosen,null,other,chosen,chosen];
    for(let i=0;i<sequence.length;i++){
     const home=playoffHome4222(i);
     seriesOK&&=playoffApply4222(c,q,postDummy4222(q.ids[home],q.ids[1-home],sequence[i]))&&q.done===(i===sequence.length-1);
     stopOK&&=!autoBoundary4214(w,w.year).includes('cs');
     if(!c.done)routeOK&&=japanInit340(c)===null&&!postDone340(w);
    }
    const snapshot=JSON.stringify(c);seriesOK&&=q.winner===chosen&&Math.max(...q.w)===3&&q.games.length===sequence.length&&!playoffApply4222(c,q,postDummy4222(q.ids[0],q.ids[1],chosen))&&JSON.stringify(c)===snapshot;
    homeOK&&=q.games.every((g,i)=>g.h===q.ids[i<2||i>=4?0:1]);
   }
   const semiGames=p.series.flatMap(q=>q.games),savedStats=JSON.stringify(c.players),savedBracket=JSON.stringify(p);
   const j=japanInit340(c),finalists=p.series.map(q=>q.winner).sort((a,b)=>p.seeds.indexOf(a)-p.seeds.indexOf(b));
   routeOK&&=c.done&&j.ids.join()===finalists.join()&&j.homeSeed4222===0&&japanInit340(c)===j&&!postDone340(w);
   stopOK&&=autoBoundary4214(w,w.year).includes('japan');
   const winner=j.ids[profile===1?1:0],other=j.ids.find(id=>id!==winner),seq=profile===0?[winner,winner,winner,winner]:[other,winner,null,other,winner,other,winner,winner];
   for(let i=0;i<seq.length;i++){const h=i<2||i>=5?0:1;japanApply340(j,postDummy4222(j.ids[h],j.ids[1-h],seq[i]));seriesOK&&=j.done===(i===seq.length-1);stopOK&&=!autoBoundary4214(w,w.year).includes('japan');}
   seriesOK&&=postDone340(w)&&Math.max(...j.w)===4&&j.winner===winner;
   statsOK&&=savedStats===JSON.stringify(c.players)&&savedBracket===JSON.stringify(p)&&postTotalsOK4222(semiGames,c.players)&&postTotalsOK4222(j.games,j.players);
   const semi=postRows4216(w,w.year,'playoff'),final=postRows4216(w,w.year,'japan'),all=[...semi,...final];
   recordsOK&&=postRows4216(w,w.year,'cs').length===0&&semi.length===semiGames.length&&final.length===seq.length&&new Set(all.map(r=>r.g)).size===all.length&&all.every(r=>postReplayable4216(r.g))&&semi.every(r=>postListLabel42161(r).includes('準決勝'))&&postDetailHTML4216(semi[0]).includes('この試合を再観戦')&&postDetailHTML4216(final[0]).includes('日本シリーズ 第1戦')&&playoffHTML4222(c).includes('ワイルドカード');
   sceneOK&&=japanScene4164(c,j.games.at(-1),j.games.at(-1).logs.length)?.name===c.names[j.winner]&&japanScene4164(c,semiGames.at(-1),2)===null&&japanScene4164(c,j.games.at(-1),0)===null;
   const restored=JSON.parse(JSON.stringify(w)),history=japanHistory342(restored);
   roundtripOK&&=JSON.stringify(restored)===JSON.stringify(w)&&postDone340(restored)&&postRows4216(restored,w.year,'playoff').length===semi.length;
   historyOK&&=history.years.length===1&&history.teams.length===2&&history.teams.find(t=>t.id===winner)?.wins===1&&history.teams.every(t=>finalists.includes(t.id));
   noChange&&=JSON.stringify(w.teams)===beforeTeams&&w.day===144&&w.schedule===schedule;
   total+=all.length;draws+=all.filter(r=>r.g.hr===r.g.ar).length;
   outcomes.push('仮ケース'+(profile+1)+'：優勝3球団 '+p.champions.map(id=>c.names[id]).join(' / ')+' ／ WC '+c.names[p.wildcard]+' ／ 日本一 '+c.names[winner]);
  }
  check(seedsOK,'リーグ優勝3球団＋WC・シード・組み合わせ・ID重複なし');
  check(routeOK,'準決勝2組終了後のみ日本シリーズへ・上位シード優先');
  check(seriesOK,'準決勝3勝／日本シリーズ4勝・引き分け・終了済み試合の追加防止');
  check(homeOK,'準決勝ホーム配分');
  check(statsOK,'準決勝・日本シリーズ個人成績の分離');
  check(recordsOK,'年度別試合結果・詳細・再観戦・2段表記');
  check(sceneOK,'日本一決定演出の対象');
  check(stopOK,'プレーオフ／日本シリーズ開始停止');
  check(roundtripOK,'仮ポストシーズン記録のJSON往復');
  check(historyOK,'日本シリーズ歴代成績に準決勝敗退球団が混入しない');
  check(noChange,'仮公式戦順位・成績・試合日の維持');
  check(refs.every((r,i)=>r===[world.teams,world.history,world.schedule,world.cs330,world.year,world.day,world.club][i])&&JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]))===before&&JSON.stringify(postYears4216(world,'japan'))===JSON.stringify(oldYears),'現役セーブ・過年度記録の変更なし');
  lines.push('【仮計算の集計】','既存2リーグCS記録 '+oldTwo.length+'年度 / 日本シリーズ記録 '+oldYears.length+'年度','仮ポストシーズン '+total+'試合 / 引き分け '+draws+'試合',...outcomes);
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms（仮の勝敗・BOX・ログ）','実試合・保存・年度更新なし。勝ち上がり方式は暫定。3リーグ実プレイは未解禁。');
 return lines.join('\n');
}
function showPlayoff4222(){
 const out=$('postseasonReport4222'),msg=$('postseasonMsg4222');if(!out||!msg)return;
 if(!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に実行してください。';return;}
 try{out.value=playoffAudit4222(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';}catch(e){out.value='診断停止：'+e.message;msg.textContent='結果を送信してください。';}
}
async function copyPlayoff4222(){
 const out=$('postseasonReport4222'),msg=$('postseasonMsg4222');if(!out.value)showPlayoff4222();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// 4.22.3: save schema and next-season schedule for the future independent 3-league mode.
// The existing live validators and storage routes deliberately remain unchanged.
function seasonSchedule4223(teams){
 if(teams.length===12)return schedule();
 if(leagueIndices(teams).length===3)return leagueSchedule4218(teams).mapped;
 const ids=[0,1].flatMap(l=>teams.map((t,i)=>i).filter(i=>teamLeague493(teams[i],i)===l));
 return schedule491(expansionConfig490(teams.length/2)).map(r=>r.map(([h,a])=>[ids[h],ids[a]]));
}
function validThree4223(w){
 if(w?.version!==1||w.threeLeague4223?.format!==1||w.threeLeague4223?.mode!=='preview'||w.expansionSave4111?.format!==1||w.expansionSave4111?.teamCount!==24||w.teams?.length!==24||!Number.isSafeInteger(w.year)||!Number.isInteger(w.club)||w.club<0||w.club>=24||!Number.isInteger(w.day)||w.day<0||w.day>144||w.schedule?.length!==144)return false;
 if(w.teams.some(t=>!t||![0,1,2].includes(t.league)||!Array.isArray(t.players)||t.players.length<14||t.players.length>70||t.players.some(p=>!p||!Number.isSafeInteger(p.id)||p.id<1||!Array.isArray(p.a)))||[0,1,2].some(l=>w.teams.filter(t=>t.league===l).length!==8))return false;
 const ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(!Number.isSafeInteger(w.nextId)||new Set(ids).size!==ids.length||ids.some(id=>id>=w.nextId))return false;
 const pair=Array.from({length:24},()=>Array(24).fill(0)),home=Array(24).fill(0);
 for(const r of w.schedule){if(!Array.isArray(r)||r.length!==12)return false;const seen=new Set();for(const g of r){if(!Array.isArray(g)||g.length!==2)return false;const [h,a]=g;if(![h,a].every(i=>Number.isInteger(i)&&i>=0&&i<24)||h===a||seen.has(h)||seen.has(a))return false;seen.add(h);seen.add(a);pair[h][a]++;home[h]++;}if(seen.size!==24)return false;}
 for(let i=0;i<24;i++){if(home[i]!==72)return false;for(let j=i+1;j<24;j++){const n=w.teams[i].league===w.teams[j].league?8:1;if(pair[i][j]!==n||pair[j][i]!==n)return false;}}
 return true;
}
function threeSaveFixture4223(world){
 const layout=previewThree4218(world),year=world.year+1;
 const teams=layout.map((t,i)=>({name:t.name,league:t.league,w:0,l:0,d:0,rf:0,ra:0,players:Array.from({length:14},(_,j)=>({id:i*14+j+1,name:'仮選手'+(i*14+j+1),a:[50,50,50],pos:j<8?'外':'投',age:25,...Object.fromEntries(statKeys.map(k=>[k,0]))}))}));
 const old=teams.map((t,i)=>({...t,league:layout[i].originalLeague,w:75,l:70,d:0,players:t.players.map(p=>({...p}))}));
 const oldWorld={year:year-1,teams:old,cs330:{}},c=postTrialCS4222(csInit330(oldWorld),0),j=japanInit340(c);
 for(let i=0;i<4;i++)japanApply340(j,postDummy4222(j.ids[0],j.ids[1],j.ids[0]));
 return {version:1,threeLeague4223:{format:1,mode:'preview'},expansionSave4111:{format:1,teamCount:24},testWorld4133:24,year,day:0,club:Math.min(world.club,23),nextId:337,teams,schedule:seasonSchedule4223(teams),history:[{year:year-1,teams:old}],cs330:oldWorld.cs330,draftHistory32:[],farmHistory17:[],farmArchive286:[]};
}
function threeSaveAudit4223(world){
 const start=performance.now(),lines=['Ver.4.22.3 β 3リーグセーブ・翌年度準備診断',world.year+'年 / '+world.day+'試合日 / 現在 '+world.teams.length+'球団'];
 const refs=[world.teams,world.history,world.schedule,world.cs330,world.year,world.day,world.club],liveLayout=JSON.stringify(world.teams.map((t,i)=>[t.name,teamLeague493(t,i),t.players.length,t.w,t.l,t.d]));
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  check(world.schedule.length===seasonLength493(world.teams),'現役の日程・所属');
  check(JSON.stringify(seasonSchedule4223(world.teams))===JSON.stringify(leagueSchedule4218(world.teams).mapped),'既存形式の日程生成互換');
  const w=threeSaveFixture4223(world),raw=JSON.stringify(w),copy=()=>JSON.parse(raw),bad=fn=>{const b=copy();fn(b);return !validThree4223(b);};
  check(validThree4223(w),'3リーグ仮保存形式（24球団・144試合日）');
  check(!validExpansion4111(w)&&!legacyValid41126(w)&&!valid(w)&&!slotValid41128(w,24)&&!recoveryCheck42071(w),'従来保存枠・復元先への混入を拒否');
  check(bad(b=>b.teams[0].league=9)&&bad(b=>b.teams[0].league=(b.teams[0].league+1)%3),'不正所属・8球団配分の拒否');
  check(bad(b=>b.schedule[0][0][0]=24)&&bad(b=>b.schedule[0][0][0]=b.schedule[0][0][1])&&bad(b=>b.schedule[0]=b.schedule[1].map(g=>g.slice())),'不正日程・重複出場・対戦回数違反の拒否');
  check(bad(b=>b.teams[0].players[0].id=b.teams[1].players[0].id)&&bad(b=>b.nextId=1)&&bad(b=>b.day=145),'選手ID重複・次回ID・日数異常の拒否');
  const old=JSON.stringify(w.history),oldPost=JSON.stringify(w.cs330),parts=splitArchive308(w),restored=joinArchive308(JSON.parse(JSON.stringify(parts)));
  check(equalArchive3010(w,restored)&&validThree4223(restored),'現役部分・年度別記録の分割JSON復元');
  check(leagueIndices(restored.history[0].teams).length===2&&leagueIndices(restored.teams).length===3&&JSON.stringify(restored.history)===old&&JSON.stringify(restored.cs330)===oldPost,'2リーグ旧年度・CS・日本一の保持');
  const oldLayout=restored.teams.map(t=>[t.name,t.league]),oldClub=restored.club;
  const played=magicTrial4220(restored.teams,restored.schedule,restored.year),leaders=new Set([0,1,2].map(l=>restored.teams.findIndex(t=>t.league===l)));
  while(played.day<played.schedule.length)magicTrialDay4220(played,1,leaders);
  const season=restored.teams.map((t,i)=>({...t,w:played.teams[i].w,l:played.teams[i].l,d:played.teams[i].d}));
  restored.history.push({year:restored.year,teams:season});restored.year++;restored.day=0;restored.schedule=seasonSchedule4223(restored.teams);
  const counts=leagueSchedule4218(restored.teams).counts;
  check(validThree4223(restored)&&restored.schedule.length===144&&counts.every(x=>x.home===72&&x.away===72&&x.domestic===112&&x.inter===32),'翌年度の日程再生成（144日・主催72・交流32）');
  check(restored.club===oldClub&&JSON.stringify(restored.teams.map(t=>[t.name,t.league]))===JSON.stringify(oldLayout),'翌年度の球団ID・所属・操作球団');
  check(JSON.stringify(restored.history.slice(0,-1))===old&&leagueIndices(restored.history.at(-1).teams).length===3&&restored.history.at(-1).teams.every(t=>t.w+t.l+t.d===144),'新旧年度の所属と最終勝敗保持');
  check(JSON.stringify(restored.cs330)===oldPost&&validThree4223(joinArchive308(JSON.parse(JSON.stringify(splitArchive308(restored))))),'翌年度の混在記録再復元');
  check(refs.every((r,i)=>r===[world.teams,world.history,world.schedule,world.cs330,world.year,world.day,world.club][i])&&liveLayout===JSON.stringify(world.teams.map((t,i)=>[t.name,teamLeague493(t,i),t.players.length,t.w,t.l,t.d])),'現役セーブ・過年度記録の変更なし');
  lines.push('【仮計算の集計】','旧年度2リーグ＋新年度3リーグ／'+restored.year+'年開幕準備','現役仮選手 '+w.teams.flatMap(t=>t.players).length+'人／日程 '+restored.schedule.length+'日','現役保存済み年度 '+(world.history||[]).length+'年度');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','仮データ・JSON分割復元と日程生成のみ。実ブラウザ保存・実オフシーズン・3リーグ実プレイはこの診断では未実施。');
 return lines.join('\n');
}
function showThreeSave4223(){
 const out=$('threeSaveReport4223'),msg=$('threeSaveMsg4223');if(!out||!msg)return;
 if(!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に実行してください。';return;}
 out.value=threeSaveAudit4223(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyThreeSave4223(){
 const out=$('threeSaveReport4223'),msg=$('threeSaveMsg4223');if(!out.value)showThreeSave4223();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// Independent three-league preview; never convert an existing world.
function validLiveThree4224(w){return w?.threeLeague4223?.mode==='live4224'&&!w.testWorld4133&&validThree4223({...w,threeLeague4223:{format:w.threeLeague4223.format,mode:'preview'}});}
function freshThree4224(club){const w=freshWorld4112(24,club),layout=previewThree4218(w);w.teams.forEach((t,i)=>t.league=layout[i].league);w.schedule=seasonSchedule4223(w.teams);w.threeLeague4223={format:1,mode:'live4224'};w.clubLocked=true;withTrial4113(w,()=>{farm245();ensureExtra();ensureGrowth();sync221();});if(!validLiveThree4224(w))throw Error('3リーグ新規形式異常');return w;}
const initBefore4224=init;
init=function(){if(threeMode4224&&!valid(loaded271)){const main=document.querySelector('main');main.hidden=true;const panel=document.createElement('section');const h=document.createElement('h2');h.textContent=districtTrial4236?'地区制162試合・独立検証枠':'3リーグ独立検証枠';panel.append(h);const msg=document.createElement('p');msg.textContent=blocked271?'保存を読み込めません。上書きは行いません。':(districtTrial4236?'2027年・24球団・6地区・162試合。旧144試合セーブとは別です。162試合終了時に停止します。':'2027年・24球団・各8球団。既存の保存とは別です。');panel.append(msg);const sel=document.createElement('select');[...leagueConfig.teamNames,...expansionCandidates492.map(t=>t[0])].forEach((n,i)=>sel.append(new Option(n,i)));panel.append(sel);const b=document.createElement('button');b.textContent='新規検証開始';b.disabled=true;b.textContent='旧形式・新規作成終了';msg.textContent=blocked271?'旧保存を読み込めません。上書きは行いません。':'旧24球団は既存セーブの再開専用です。新30球団は準備中です。';panel.append(b);document.body.append(panel);return;}initBefore4224();if(threeMode4224){for(const id of ['leaguePanel4218','leagueStatsPanel4219','leagueMagicPanel4220','threeSavePanel4223','postseasonPanel4222'])if($(id))$(id).hidden=true;$('mode41135').textContent=districtTrial4236?'地区制162試合・独立検証（旧セーブと分離）':'3リーグ独立検証枠（既存セーブと分離）';for(const d of $('settings276').querySelectorAll('details')){if(d.querySelector('[onclick*="openSize41128"],[onclick*="newSize41134"],[onclick*="launchTest4133"],[onclick*="enterExpanded41126"]'))d.hidden=true;}}};
// 4.22.5: session-scoped multi-year target, using the existing safe auto loop.
let multi4225=null;
function multiReached4225(w,target){return Number.isInteger(target)&&w.year>=target;}
function multiCurrent4225(){if(multi4225&&multi4225.world!==s)multi4225=null;return multi4225;}
function multiStart4225(n){if(districtTrialWorld4236(s))return;if(!s||live||auto156!==null||saveBusy291||saveJob291||autoScope41113)return;if(![1,2,3].includes(n))return;if(s.day<seasonLength493(s.teams)&&!lockClub())return;multi4225={world:s,target:s.year+n};mode222='all';start156();}
function multiResume4225(){const m=multiCurrent4225();if(!m||live||auto156!==null||saveBusy291||saveJob291)return;mode222='all';start156();}
function multiCancel4225(){if(auto156!==null)return;multi4225=null;render();}
const startMode4225=start222;start222=function(m){if(auto156===null&&!live)multi4225=null;return startMode4225(m);};
const boundary4225=checkAuto4214;checkAuto4214=function(){if(!autoScope41113&&mode222==='all'&&auto156!==null){const m=multiCurrent4225();if(m&&multiReached4225(s,m.target)){multi4225=null;stop156();autoError156=`目標年度到達：${s.year}年 開幕`;render();return true;}}return boundary4225();};
const drawMulti4225=render;render=function(...args){const r=drawMulti4225.apply(this,args),host=$('autoPanel156');if(!host||!s||autoScope41113)return r;const m=multiCurrent4225(),busy=auto156!==null||!!live,disabled=busy||saveBusy291||!!saveJob291;const d=document.createElement('div');d.className='multi4225';d.innerHTML='<h4>複数年一括オート</h4><small>現在年度から指定年数後の開幕で終了。詳細停止設定を適用。目標はページ内のみ保持します。</small><div>'+[1,2,3].map(n=>`<button ${disabled||m?'disabled':''} onclick="multiStart4225(${n})">${n}年進行</button>`).join('')+'</div>'+(m?`<p>目標：${m.target}年開幕 ／ 残り年度更新 ${Math.max(0,m.target-s.year)}回</p><button ${busy?'disabled':''} onclick="multiResume4225()">目標まで再開</button><button ${busy?'disabled':''} onclick="multiCancel4225()">目標解除</button>`:'');host.append(d);return r;};
// 4.22.6: bounded outer redraw throttle during highest-speed regular-season auto.
let outerSkipped4226=0;
function canSkip4226(w,active,watch,failed,blocked,speed,elapsed){return !!(w&&active&&!watch&&!failed&&!blocked&&speed==='max'&&w.day>0&&w.day<seasonLength493(w.teams)&&elapsed>=0&&elapsed<650);}
const outerRender4226=render;
render=function(...args){
 if(s&&!autoScope41113&&canSkip4226(s,auto156!==null,live,saveFailed291,blocked271,settings234().speed,Date.now()-lastRender2920)&&document.body.classList.contains('autoRunning351')){
  deferredRender2920=true;outerSkipped4226++;autoDraw485.skipped++;
  const el=$('status');if(el)el.textContent=`${s.year}年 / ${s.day} / ${seasonLength493(s.teams)} 試合日 · ${s.teams[s.club].name}`;
  syncStop351();return;
 }
 return outerRender4226.apply(this,args);
};
const perfStart4226=startPerf4206;startPerf4206=function(){perfStart4226();if(diag4206)diag4206.outer4226=outerSkipped4226;};
const perfReport4226=reportPerf4206;reportPerf4206=function(capacity){perfReport4226(capacity);if(diag4206&&s&&idle4113()&&devMode41135){const out=$('perfReport4206');out.value+=`\n最外層描画省略 ${outerSkipped4226-(diag4206.outer4226||0)}回（最高速公式戦のみ）`;}};
const packPerf4226=annualPack3016;annualPack3016=async function(...args){const d=diag4206,t=performance.now();try{return await packPerf4226.apply(this,args);}finally{if(d&&d===diag4206)metric4206(d,'年度記録の文字列化・ハッシュ',performance.now()-t);}};
const archivePerf4226=saveAnnual3016;saveAnnual3016=async function(...args){const d=diag4206,t=performance.now();try{return await archivePerf4226.apply(this,args);}finally{if(d&&d===diag4206)metric4206(d,'年度別保存全体（非同期）',performance.now()-t);}};
// 4.22.7: session-only diagnostics for the split JSON save path.
const perfStart4227=startPerf4206;startPerf4206=function(){perfStart4227();if(diag4206)diag4206.split4227={...savePerf4227};};
const perfReport4227=reportPerf4206;reportPerf4206=function(capacity){perfReport4227(capacity);if(diag4206?.split4227&&s&&idle4113()&&devMode41135){const a=diag4206.split4227,b=savePerf4227,out=$('perfReport4206');out.value+=`\n分離JSON保存準備 ${b.prepared-a.prepared}回 / 分離した過去年度JSON ${(b.archiveChars-a.archiveChars).toLocaleString()}文字\n従来全体JSON再構成（退避時のみ） ${b.fullRebuilt-a.fullRebuilt}回`;}};
// 4.22.8: one persistence snapshot per successful synchronous year transition.
// All existing save() calls still execute roster/career bookkeeping; only serialization
// and storage queue submission are deferred until all annual wrappers have finished.
// Do not intercept isolated trial hooks, in-flight saves, or blocked/recovery states.
const yearPersist4228=persist271, yearBase4228=nextYear;
const yearPerf4228={transitions:0,requests:0,flushes:0,skipped:0};
nextYear=function(...args){
 const w=s,y=w?.year;
 if(!w||live||w.day!==seasonLength493(w.teams)||w.offStage!==6||!w.draft||blocked271||saveFailed291||saveBusy291||saveJob291||autoScope41113||persist271!==yearPersist4228)return yearBase4228.apply(this,args);
 let requests=0,result;
 persist271=function(){requests++;};
 try{result=yearBase4228.apply(this,args);}
 catch(e){
  // Never commit a partially completed year. Protect the prior committed save.
  if(requests||w.year!==y){blocked271=true;failSave42151('年度更新の中断',e);fail291('年度更新を中断しました。直前の保存から再起動してください。');}
  throw e;
 }finally{persist271=yearPersist4228;}
 if(s===w&&requests){
  yearPerf4228.requests+=requests;yearPerf4228.flushes++;yearPerf4228.skipped+=requests-1;
  if(w.year!==y)yearPerf4228.transitions++;
  yearPersist4228();
 }
 return result;
};
nextYear=wrap4206('年度更新',nextYear);
const perfStart4228=startPerf4206;startPerf4206=function(){perfStart4228();if(diag4206)diag4206.year4228={...yearPerf4228};};
const perfReport4228=reportPerf4206;reportPerf4206=function(capacity){perfReport4228(capacity);if(diag4206?.year4228&&s&&idle4113()&&devMode41135){const a=diag4206.year4228,b=yearPerf4228;$('perfReport4206').value+='\n年度更新の保存集約 '+(b.transitions-a.transitions)+'年度 / 保存要求 '+(b.requests-a.requests)+'回 / 実保存準備 '+(b.flushes-a.flushes)+'回 / 省略 '+(b.skipped-a.skipped)+'回';}};
// 4.22.9: report lazy sealed row cache separately from legacy exact-string cache.
const perfStart4229=startPerf4206;startPerf4206=function(){perfStart4229();if(diag4206)diag4206.immutable4229={...annualPerf4229};};
const perfReport4229=reportPerf4206;reportPerf4206=function(capacity){perfReport4229(capacity);if(diag4206?.immutable4229&&s&&idle4113()&&devMode41135){const a=diag4206.immutable4229,b=annualPerf4229;$('perfReport4206').value+='\n確定年度の読み取り専用化 '+(b.sealed-a.sealed)+'件 / ハッシュ再利用 '+(b.hashHits-a.hashHits)+'件 / 初回照合 '+(b.hashMisses-a.hashMisses)+'件\n過去年度の文字列化省略 '+(b.skippedChars-a.skippedChars).toLocaleString()+'文字 / 実文字列化 '+(b.serializedChars-a.serializedChars).toLocaleString()+'文字 / 必要時再生成 '+(b.materialized-a.materialized)+'件';}};
// 4.23.0: read-only district foundation; activation, standings, schedule and PS
// will be implemented separately. Never add district metadata to old saves/history.
function districtAudit4230(world){
 const start=performance.now(),lines=['Ver.4.23.0 β 地区制基盤診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.club,world.year,world.day],active=world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i),t.w,t.l,t.d]),ids=leagueIndices(world.teams);
  const actual=ids.length===3;
  const teams=actual?world.teams.map(t=>({name:t.name,league:t.league})):previewThree4218(world).map(t=>({name:t.name,league:t.league}));
  const layout=districtLayout4230(teams),index=districtIndex4230(teams,layout);
  check(layout.leagues.every(l=>l.districts.length===2&&l.districts.every(d=>d.clubs.length===4))&&index.length===24,'24球団：3リーグ×2地区×4球団');
  check(index.every((d,i)=>d.league===teams[i].league),'仮地区所属と球団IDの対応');
  check(validDistrict4230(teams,JSON.parse(JSON.stringify(layout))),'地区情報のJSON往復');
  const copy=()=>JSON.parse(JSON.stringify(layout));
  const bad=fn=>{const b=copy();fn(b);return !validDistrict4230(teams,b);};
  check(bad(b=>b.leagues[0].districts[1].clubs[0]=b.leagues[0].districts[0].clubs[0])&&bad(b=>b.leagues[0].districts[0].clubs[0]=b.leagues[1].districts[0].clubs[0])&&bad(b=>b.leagues[0].districts[0].clubs.pop())&&bad(b=>b.leagues[0].districts[0].clubs[0]=24)&&bad(b=>b.format=2),'重複・他リーグ混入・不足・未知形式の拒否');
  const {teams:more,layout:expanded}=districtExpand4230(teams,layout);
  check(expanded.leagues.every(l=>l.districts.length===3&&l.districts.every(d=>d.clubs.length===4))&&validDistrict4230(more,expanded),'36球団：3リーグ×3地区×4球団');
  check(expanded.leagues.every((l,i)=>JSON.stringify(l.districts.slice(0,2))===JSON.stringify(layout.leagues[i].districts))&&teams.every((t,i)=>t.name===more[i].name&&t.league===more[i].league),'36球団で既存24球団の地区・IDを維持');
  for(const n of [24,36]){
   const cfg=districtRules4230(n);
   check(cfg.seasonGames===162&&cfg.districtChampions===(n===24?6:9)&&cfg.wildcardCount===(n===24?0:3),n+'球団：試合数・出場枠の設計値（実進行未変更）');
  }
  check(refs.every((r,i)=>r===[world.teams,world.schedule,world.history,world.club,world.year,world.day][i])&&JSON.stringify(active)===JSON.stringify(world.teams.map((t,i)=>[i,t.name,teamLeague493(t,i),t.w,t.l,t.d])),'現役セーブ・過去年度参照・進行の変更なし');
  lines.push('【24球団・地区仮編成】',actual?'現在の3リーグ所属を維持して仮分割':'従来の3リーグプレビューから仮分割');
  for(const l of layout.leagues)for(const d of l.districts)lines.push(leagueLabel(l.league)+'リーグ '+String.fromCharCode(65+d.district)+'地区：'+d.clubs.map(i=>teams[i].name+(i===world.club?'（自球団）':'')).join(' / '));
  lines.push('【将来36球団】各リーグにC地区を追加（既存A・B地区は維持）','現在の年間試合日数：'+world.schedule.length+'日（変更なし）','地区別順位・地区日程・優勝・PS・所属変更・保存移行は未実装。36球団のWC3枠と対戦数は設計案。');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','閲覧専用：セーブなし。仮編成の割当は確定ではありません。');
 return lines.join('\n');
}
function showDistrict4230(){
 const out=$('districtReport4230'),msg=$('districtMsg4230');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='開発版で進行・保存終了後に実行してください。';return;}
 out.value=districtAudit4230(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrict4230(){
 const out=$('districtReport4230'),msg=$('districtMsg4230');if(!out.value)showDistrict4230();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}
// 4.23.1: current-season district standings are a read-only preview.
// League standings, magic, postseason and historical records are unchanged.
function districtRows4231(teams,layout,gapMode='lead'){
 if(!validDistrict4230(teams,layout))throw Error('地区構成異常');
 return layout.leagues.flatMap(l=>l.districts.map(d=>{
  const ranked=d.clubs.map(i=>({i,t:teams[i]})).sort((a,b)=>pct(b.t)-pct(a.t)||b.t.w-a.t.w||a.i-b.i);
  return {league:l.league,district:d.district,rows:ranked.map(({i,t},j)=>{
   const ref=ranked[gapMode==='prev'?Math.max(0,j-1):0].t;
   return {i,rank:j+1,name:t.name,w:t.w,l:t.l,d:t.d,rate:rate(t.w,t.w+t.l),gb:j?(ref.w-t.w+t.l-ref.l)/2:null,color:color279(t,i)};
  })};
 }));
}
function districtHTML4231(teams,layout,club,gapMode,magic=null){
 return districtRows4231(teams,layout,gapMode).map(g=>'<h3>'+leagueLabel(g.league)+'リーグ '+String.fromCharCode(65+g.district)+'地区</h3><div class="scroll"><table aria-label="'+leagueLabel(g.league)+'リーグ '+String.fromCharCode(65+g.district)+'地区順位表"><tr><th scope="col">球団</th><th scope="col">勝</th><th scope="col">敗</th><th scope="col">分</th><th scope="col">勝率</th><th scope="col">ゲーム差</th></tr>'+g.rows.map(r=>'<tr class="'+(r.i===club?'own':'')+'"><td class="districtClub4231" style="--district-club-color:'+r.color+'">'+r.rank+' '+escape252(r.name)+'</td><td>'+r.w+'</td><td>'+r.l+'</td><td>'+r.d+'</td><td>'+r.rate+'</td><td>'+districtGapHTML4233(r,magic)+'</td></tr>').join('')+'</table></div>').join('');
}
function districtLive4231(w){return districtTrialWorld4236(w)||!!(threeMode4224&&w?.threeLeague4223?.mode==='live4224'&&w.teams?.length===24);}
let districtCache4231=null;
const districtPerf4231={drawn:0,reused:0,hidden:0};
function districtView4231(){
 const panel=$('districtStandings4231'),host=$('districtTables4231');
 if(!panel||!host||autoScope41113)return;
 const active=districtLive4231(s);
 if(panel.hidden===active)panel.hidden=!active;
 if(districtCache4231&&districtCache4231.world!==s){host.textContent='';districtCache4231=null;}
 if(!active){if(districtCache4231){host.textContent='';districtCache4231=null;}return;}
 if(!panel.open||!visible4213('districtTables4231')){districtPerf4231.hidden++;return;}
 const gap=$('districtGap4231')?.value==='prev'?'prev':'lead';
 // Only scalar standings inputs, never a roster or historical JSON serialization.
 const key=JSON.stringify([s.year,s.day,s.club,gap,s.teams.map((t,i)=>[t.league,t.name,t.w,t.l,t.d,color279(t,i)])]);
 if(districtCache4231?.world===s&&districtCache4231.host===host&&districtCache4231.schedule===s.schedule&&districtCache4231.key===key){districtPerf4231.reused++;return;}
 try{
  const actual=districtTrialWorld4236(s),layout=actual?districtRecordLayout4235(s.teams):districtLayout4230(s.teams);
  host.innerHTML=districtHTML4231(s.teams,layout,s.club,gap,actual?magic320(s):districtMagic4233(s,layout));
  if(actual){const events=s.magic320?.year===s.year?visibleMagicEvents4215(s.magic320.events||[]):[];if(events.length)host.insertAdjacentHTML("beforeend",'<details><summary>地区優勝争いの通知</summary>'+events.slice(-12).reverse().map(e=>'<p>第'+e.day+'試合日 '+escape252(e.team)+'：'+escape252(e.text)+'</p>').join("")+'</details>');}
  districtCache4231={world:s,host,key,schedule:s.schedule};districtPerf4231.drawn++;
 }catch(e){host.textContent='地区別順位を表示できません（リーグ構成を確認してください）。';districtCache4231=null;}
}
// Tab switching refreshes on demand; full renders refresh only while visible.
const districtTab4231=tab;tab=function(...args){const r=districtTab4231.apply(this,args);if(!viewDepth4213&&currentTab===2)districtView4231();return r;};
const districtRender4231=render;render=function(...args){const r=districtRender4231.apply(this,args);if(auto156===null||!deferredRender2920)districtView4231();return r;};
const districtPerfStart4231=startPerf4206;startPerf4206=function(){districtPerfStart4231();if(diag4206)diag4206.district4231={...districtPerf4231};};
const districtPerfReport4231=reportPerf4206;reportPerf4206=function(capacity){districtPerfReport4231(capacity);if(diag4206?.district4231&&s&&idle4113()&&devMode41135){const a=diag4206.district4231,b=districtPerf4231;$('perfReport4206').value+='\n地区順位表描画 '+(b.drawn-a.drawn)+'回 / 同一内容再利用 '+(b.reused-a.reused)+'回 / 非表示省略 '+(b.hidden-a.hidden)+'回';}};
function districtRankAudit4231(world){
 const start=performance.now(),lines=['Ver.4.23.1 β 地区別順位集計診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const active=leagueIndices(world.teams).length===3;
  const before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d])),refs=[world.history,world.schedule,world.year,world.day,world.club];
  const teams=(active?world.teams:previewThree4218(world)).map((t,i)=>({name:t.name,league:t.league,w:world.teams[i]?.w||0,l:world.teams[i]?.l||0,d:world.teams[i]?.d||0}));
  const layout=districtLayout4230(teams),rows=districtRows4231(teams,layout),flat=rows.flatMap(g=>g.rows);
  check(rows.length===6&&rows.every(g=>g.rows.length===4)&&new Set(flat.map(r=>r.i)).size===24,'6地区・全球団の重複なし');
  check(flat.every(r=>{const t=teams[r.i];return r.w===t.w&&r.l===t.l&&r.d===t.d&&r.rate===rate(t.w,t.w+t.l);}), active?'現役勝敗・分・勝率の一致':'仮データ勝敗・分・勝率の一致');
  check(rows.every(g=>g.rows.every((r,i)=>i===0||pct(teams[g.rows[i-1].i])>=pct(teams[r.i]))),'地区内の勝率順');
  const sample=teams.map(t=>({...t,w:0,l:0,d:0})),ids=layout.leagues[0].districts[0].clubs;
  const data=[[12,4,0],[9,3,4],[8,8,0],[4,10,2]];
  ids.forEach((id,i)=>{const [w,l,d]=data[i];Object.assign(sample[id],{w,l,d});});
  const lead=districtRows4231(sample,layout,'lead')[0].rows,prev=districtRows4231(sample,layout,'prev')[0].rows;
  check(lead.map(r=>r.i).join()===ids.join()&&lead[0].rate==='.750'&&lead[1].rate==='.750'&&lead[2].rate==='.500','勝率同率時の勝数優先・引分除外');
  check(lead[2].gb===4&&prev[2].gb===3&&lead[3].gb===7&&prev[3].gb===3,'首位差・直上差の集計');
  check(districtRows4231(sample,layout)[1].rows.every((r,i,a)=>r.rate==='—'&&(i===0||r.i>a[i-1].i)),'開幕時の勝率・安定した順位');
  const original=districtRows4231(sample,layout)[0];sample[layout.leagues[1].districts[0].clubs[0]].w=100;
  check(JSON.stringify(original)===JSON.stringify(districtRows4231(sample,layout)[0]),'他地区の成績から独立');
  sample[ids[0]].name='<地区&球団>';
  const html=districtHTML4231(sample,layout,ids[0],'lead');
  check((html.match(/<table /g)||[]).length===6&&(html.match(/class="own"/g)||[]).length===1&&html.includes('&lt;地区&amp;球団&gt;')&&!html.includes('<地区&球団>'),'全6表・自球団強調・球団名の安全表示');
  const expanded=districtExpand4230(sample,layout),more=expanded.teams.map((t,i)=>({...t,w:sample[i]?.w||0,l:sample[i]?.l||0,d:sample[i]?.d||0}));
  const r36=districtRows4231(more,expanded.layout);
  check(r36.length===9&&new Set(r36.flatMap(g=>g.rows.map(r=>r.i))).size===36,'将来36球団・9地区集計');
  check(before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]))&&refs.every((r,i)=>r===[world.history,world.schedule,world.year,world.day,world.club][i]),'セーブ・過年度・試合進行の変更なし');
  lines.push(active?'【現在の仮順位】':'【検証用の仮順位（実際の地区所属なし）】',...rows.map(g=>leagueLabel(g.league)+' '+String.fromCharCode(65+g.district)+'：'+g.rows.map(r=>r.rank+'位 '+r.name+' '+r.w+'勝'+r.l+'敗'+r.d+'分').join(' / ')));
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','現在の仮地区のみ。従来のリーグ順位・優勝・PS・過年度には未適用。');
 return lines.join('\n');
}
function showDistrictRank4231(){
 const out=$('districtRankReport4231'),msg=$('districtRankMsg4231');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='進行・保存終了後に開発版で実行してください。';return;}
 out.value=districtRankAudit4231(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrictRank4231(){
 const out=$('districtRankReport4231'),msg=$('districtRankMsg4231');if(!out.value)showDistrictRank4231();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}
// 4.23.2: candidate schedule and read-only diagnostics; old live season
// length and save validator stay unchanged until the migration release.
function districtScheduleAudit4232(world){
 const start=performance.now(),lines=['Ver.4.23.2 β 地区制162試合日程診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d])),scheduleBefore=JSON.stringify(world.schedule);
  const active=leagueIndices(world.teams).length===3,teams=(active?world.teams:previewThree4218(world)).map(t=>({name:t.name,league:t.league})),layout=districtLayout4230(teams);
  const expanded=districtExpand4230(teams,layout);
  for(const [ts,ls] of [[teams,layout],[expanded.teams,expanded.layout]]){
   const n=ts.length,{cfg,mapped,counts,audit}=districtSchedule4232(ts,ls),same=n===24?64:48,cross=n===24?32:48;
   lines.push('【'+n+'球団・'+cfg.districtsPerLeague*3+'地区】');
   check(audit.days===162&&audit.games===n*81&&mapped.every(r=>r.length===n/2),'全162日・1日'+n/2+'試合');
   check(counts.every(c=>c.district===66&&c.other===same&&c.inter===cross),'同地区66・他地区'+same+'・交流戦'+cross+'試合');
   check(counts.every(c=>c.home===81&&c.away===81),'全球団ホーム81・ビジター81');
   check(auditDistrictSchedule4232(ts,ls,JSON.parse(JSON.stringify(mapped))).audit.games===n*81,'全対戦相手の回数・ホーム配分・日程JSON復元');
   const bad=change=>{const r=mapped.map(day=>day.map(g=>g.slice()));change(r);try{auditDistrictSchedule4232(ts,ls,r);return false;}catch(e){return true;}};
   check(bad(r=>r[0][0][1]=r[0][0][0])&&bad(r=>r[0][0][0]=n)&&bad(r=>r[0][0].reverse())&&bad(r=>r.pop()),'重複・不正ID・ホーム偏り・日数不足の拒否');
   const trial=magicTrial4220(ts,mapped,world.year+1),leaders=new Set(ls.leagues.flatMap(l=>l.districts.map(d=>d.clubs[0])));
   while(trial.day<mapped.length)magicTrialDay4220(trial,1,leaders);
   check(trial.day===162&&trial.teams.every(t=>t.w+t.l+t.d===162)&&trial.teams.reduce((v,t)=>v+t.w-t.l,0)===0&&trial.teams.reduce((v,t)=>v+t.d,0)%2===0,'162試合日の仮勝敗集計（実試合エンジン不使用）');
   lines.push('年間全'+audit.games+'試合 / 交流戦 '+audit.crossDays+'日 / ホーム・ビジターの最長連続 '+audit.maxHomeAwayRun+'日');
  }
  const custom=JSON.parse(JSON.stringify(layout)),a=custom.leagues[0].districts[0].clubs,b=custom.leagues[0].districts[1].clubs;[a[0],b[0]]=[b[0],a[0]];
  check(districtSchedule4232(teams,custom).audit.days===162,'仮地区の入替後も日程・球団ID対応');
  check([12,16,20,24].every(n=>{const cfg=expansionConfig490(n/2),r=schedule491(cfg);return auditSchedule490(cfg,r).days===cfg.seasonGames&&homeAudit491(r,n).gap<=1;}),'2リーグ143試合基準・既存拡張日程の維持');
  check(refs.every((r,i)=>r===[world.teams,world.schedule,world.history,world.cs330,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]))&&scheduleBefore===JSON.stringify(world.schedule),'現在の年度・日程・過去記録の変更なし');
  lines.push('現在の年間日程 '+world.schedule.length+'日：変更なし','地区優勝・PS・年度境界の保存移行が揃うまで162試合は仮日程のみ。');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','閲覧専用：セーブなし。実際の試合進行・発熱・長期保存は未検証。');
 return lines.join('\n');
}
function showDistrictSchedule4232(){
 const out=$('districtScheduleReport4232'),msg=$('districtScheduleMsg4232');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='開発版で進行・保存終了後に実行してください。';return;}
 out.value=districtScheduleAudit4232(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrictSchedule4232(){
 const out=$('districtScheduleReport4232'),msg=$('districtScheduleMsg4232');if(!out.value)showDistrictSchedule4232();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}
// 4.23.3: district-scoped magic, independent of the official league magic.
// Same win-pct > wins > stable club ID ranking; remaining head-to-head games
// inform self-clinching. No state, notifications or saves are changed.
function districtMagic4233(world,layout){
 if(!validDistrict4230(world.teams,layout)||!Array.isArray(world.schedule)||!Number.isInteger(world.day)||world.day<0||world.day>world.schedule.length)throw Error('地区・日程異常');
 return districtMagicCore42310(world,layout);
}
function districtMagicCore42310(world,layout){
 const teams=world.teams,n=teams.length;
 const rem=Array(n).fill(0),direct=Array.from({length:n},()=>new Uint16Array(n)),out=Array.from({length:n},()=>({magic:null,self:false}));
 for(let day=world.day;day<world.schedule.length;day++)for(const [a,b] of world.schedule[day]){rem[a]++;rem[b]++;direct[a][b]++;direct[b][a]++;}
 // Compare exact projected percentages, not rounded displayed values.
 const beats=(w,l,v,k,i,j)=>{const diff=w*Math.max(1,v+k)-v*Math.max(1,w+l);return diff>0||(diff===0&&(w>v||(w===v&&i<j)));};
 for(const l of layout.leagues)for(const d of l.districts){
  const ids=d.clubs;
  for(const i of ids){
   const a=teams[i],rivals=ids.filter(j=>j!==i);
   const clinched=rivals.every(j=>{const b=teams[j];return beats(a.w,a.l+rem[i],b.w+rem[j],b.l,i,j);});
   if(clinched){out[i]={magic:0,self:true};continue;}
   out[i].self=rivals.every(j=>{const b=teams[j],h=direct[i][j];return beats(a.w+rem[i],a.l,b.w+rem[j]-h,b.l+h,i,j);});
  }
  // Only one self-clinching club can light magic. This also skips expensive
  // pair bounds for all other teams and all districts without a sole contender.
  const own=ids.filter(i=>out[i].self);
  if(own.length!==1||out[own[0]].magic===0)continue;
  const i=own[0],a=teams[i];let m=0;
  for(const j of ids){
   if(j===i)continue;const b=teams[j];let worst=0;
   // Conservative sufficient wins + rival losses. Treat draws as the worst
   // possible outcome for the leader when setting the bound. Head-to-head
   // correlation can only decrease the needed value, never make it unsafe.
   for(let x=0;x<=rem[i];x++){
    let lo=0,hi=rem[j]+1;
    while(lo<hi){const y=(lo+hi)>>1;if(beats(a.w+x,a.l+rem[i]-x,b.w+rem[j]-y,b.l+y,i,j))hi=y;else lo=y+1;}
    if(lo>0)worst=Math.max(worst,x+Math.min(lo-1,rem[j])+1);
   }
   m=Math.max(m,worst);if(m>rem[i])break;
  }
  if(m>0&&m<=rem[i])out[i].magic=m;
 }
 return {out,rem};
}
function districtGapHTML4233(row,result){
 const gap=row.gb===null?'—':row.gb.toFixed(1),mark=visibleMagic4215(result?.out[row.i]?.magic);
 if(mark===null)return gap;
 const label=mark===0?'優勝':'M'+mark;
 return (row.gb===null?'':gap)+'<strong class="magic320 districtMagic4233">'+label+'</strong>';
}
function districtMagicAudit4233(world){
 const start=performance.now(),lines=['Ver.4.23.3 β 地区優勝・マジック診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]));
  const active=leagueIndices(world.teams).length===3,teams=(active?world.teams:previewThree4218(world)).map(t=>({name:t.name,league:t.league})),layout=districtLayout4230(teams),expanded=districtExpand4230(teams,layout);
  if(active){
   const q=districtMagic4233(world,layout);
   check(q.rem.every((r,i)=>r+world.teams[i].w+world.teams[i].l+world.teams[i].d===world.schedule.length),'現役日程の残試合数（'+world.schedule.length+'日制）');
   check(layout.leagues.every(l=>l.districts.every(d=>d.clubs.filter(i=>q.out[i].magic!==null).length<=1)),'現役地区内のマジック重複なし');
  }
  let remaining=true,unique=true,isolated=true,threshold=true,monotone=true,exact=true,self=true,bound=true,final=true,ties=true;
  let branches=0,above=0,visible=0,champions=0,draws=0,checks=0;
  // Legacy 144-day candidate also verifies current preview behaviour; the
  // two new formats exercise the future official 162-day season.
  for(const [ts,ls,schedule] of [[teams,layout,leagueSchedule4218(teams).mapped],[teams,layout,districtSchedule4232(teams,layout).mapped],[expanded.teams,expanded.layout,districtSchedule4232(expanded.teams,expanded.layout).mapped]]){
   const groups=ls.leagues.flatMap(l=>l.districts),leaders=new Set(groups.map(d=>d.clubs[0])),n=ts.length,T=schedule.length;let localWins=0;
   for(const profile of [0,1]){
    const w=magicTrial4220(ts,schedule,world.year+1),clinched=new Set();
    // Check all days (not only sampled days). Exhaustive branch check near end.
    while(true){
     const q=districtMagic4233(w,ls);checks++;
     remaining&&=q.rem.every((r,i)=>r+w.teams[i].w+w.teams[i].l+w.teams[i].d===T);
     for(const d of groups){
      const ids=d.clubs,marked=ids.filter(i=>q.out[i].magic!==null),won=marked.filter(i=>q.out[i].magic===0);
      unique&&=marked.length<=1&&marked.every(i=>q.out[i].self);
      for(const i of ids){
       const v=q.out[i].magic,shown=visibleMagic4215(v);
       if(v!==null&&v>=30)above++;if(shown!==null&&shown>0)visible++;
       threshold&&=(v===null||v>=30?shown===null:shown===v);
       monotone&&=!clinched.has(i)||v===0;if(v===0)clinched.add(i);
       if(w.day>=T-2){
        const trials=ids.filter(j=>j!==i).map(j=>magicPairTrial4220(w,i,j,v));
        branches+=trials.reduce((sum,p)=>sum+p.outcomes,0);
        exact&&=(v===0)===trials.every(p=>p.guaranteed);
        self&&=q.out[i].self===trials.every(p=>p.self);
        bound&&=trials.every(p=>p.magicSafe);
       }
      }
      if(w.day===T){
       const first=ids.slice().sort((a,b)=>pct(w.teams[b])-pct(w.teams[a])||w.teams[b].w-w.teams[a].w||a-b)[0];
       final&&=won.length===1&&won[0]===first;localWins+=won.length;
      }
     }
     if(w.day===T-15){
      const ids=groups[0].clubs,changed={...w,teams:w.teams.map((t,i)=>ids.includes(i)?t:{...t,w:t.w+t.l,l:0})},other=districtMagic4233(changed,ls);
      isolated&&=ids.every(i=>JSON.stringify(q.out[i])===JSON.stringify(other.out[i]));
     }
     if(w.day===T)break;magicTrialDay4220(w,profile,leaders);
    }
    draws+=w.teams.reduce((sum,t)=>sum+t.d,0)/2;
   }
   champions+=localWins;final&&=localWins===groups.length*2;
   const tie=magicTrial4220(ts,[],world.year+1);tie.teams.forEach(t=>Object.assign(t,{w:70,l:70,d:T-140}));
   let m=districtMagic4233(tie,ls);ties&&=groups.every(d=>d.clubs.filter(i=>m.out[i].magic===0).length===1&&m.out[Math.min(...d.clubs)].magic===0);
   for(const d of groups){const i=d.clubs.slice().sort((a,b)=>a-b)[1];Object.assign(tie.teams[i],{w:72,l:72,d:T-144});}
   m=districtMagic4233(tie,ls);ties&&=groups.every(d=>{const i=d.clubs.slice().sort((a,b)=>a-b)[1];return m.out[i].magic===0&&d.clubs.filter(j=>m.out[j].magic===0).length===1;});
   lines.push(n+'球団 / '+T+'日 / '+groups.length+'地区：独走型・接戦型の最終優勝 '+localWins+'球団');
  }
  check(remaining,'残試合・勝敗・引分の整合性');
  check(unique,'同一地区のマジック対象は最大1球団');
  check(isolated,'同リーグの他地区を含め他地区から独立');
  check(threshold&&above>0&&visible>0&&visibleMagic4215(30)===null&&visibleMagic4215(29)===29,'M30以上非表示・M29以下点灯');
  check(monotone,'確定した地区優勝の取り消しなし');
  check(exact&&branches>0,'残り2試合日・全勝敗分岐による地区優勝照合');
  check(self,'自力優勝の全勝敗分岐照合');
  check(bound,'マジック到達時の逆転なし（終盤の全分岐照合）');
  check(final&&champions===42,'最終順位と地区優勝球団の一致（3形式×2タイプ）');
  check(ties,'同勝率・勝数・球団IDの順位規則');
  const row={i:0,gb:1.5},mark=v=>districtGapHTML4233(row,{out:[{magic:v}]});
  check(mark(30)==='1.5'&&mark(null)==='1.5'&&mark(29).includes('M29')&&mark(0).includes('優勝'),'ゲーム差欄のマジック・優勝表示');
  check(refs.every((r,i)=>r===[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d])),'現役セーブ・正式なリーグ優勝・PSの変更なし');
  lines.push('仮日程計測 '+checks+'日分 / 終盤分岐 '+branches.toLocaleString()+'件 / 仮引分 '+draws+'試合','M30以上 '+above+'件 / M1〜29 '+visible+'件');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','仮結果・閲覧専用。地区マジックは現役の順位表にのみ表示。正式な優勝・日程・通知・PSは未変更。');
 return lines.join('\n');
}
function showDistrictMagic4233(){
 const out=$('districtMagicReport4233'),msg=$('districtMagicMsg4233');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='開発版で進行・保存終了後に実行してください。';return;}
 out.value=districtMagicAudit4233(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrictMagic4233(){
 const out=$('districtMagicReport4233'),msg=$('districtMagicMsg4233');if(!out.value)showDistrictMagic4233();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}
// 4.23.4: isolated district postseason state machine. No changes to active
// cs330, japan340, regular-season statistics or historical saves in this release.
function districtPostPlan4234(teams,layout){
 if(!validDistrict4230(teams,layout)||teams.some(t=>![t.w,t.l,t.d].every(v=>Number.isSafeInteger(v)&&v>=0)))throw Error('地区構成・勝敗異常');
 const cmp=(a,b)=>pct(teams[b])-pct(teams[a])||teams[b].w-teams[a].w||a-b;
 const districts=layout.leagues.flatMap(l=>l.districts.map(d=>({league:l.league,district:d.district,champion:d.clubs.slice().sort(cmp)[0]})));
 const champions=districts.map(d=>d.champion).sort(cmp),other=teams.map((_,i)=>i).filter(i=>!champions.includes(i)).sort(cmp);
 const wildcards=teams.length===36?other.slice(0,3):[],seeds=[...champions,...wildcards],top=champions[0];
 // 24: East A / Central A; West A / East B; Central B / West B.
 const id=(l,d)=>districts.find(x=>x.league===l&&x.district===d).champion;
 const pairs=teams.length===24?[[id(0,0),id(2,0)],[id(1,0),id(0,1)],[id(2,1),id(1,1)]]:Array.from({length:6},(_,i)=>[seeds[i],seeds[11-i]]);
 return {districts,champions,wildcards,seeds,top,pairs};
}
function districtPostRound4234(p,kind,entries){
 return {kind,players:{},series:entries.map(({ids,path},index)=>({index,ids:ids.slice().sort((a,b)=>p.seeds.indexOf(a)-p.seeds.indexOf(b)),topPath:!!path,target:kind==='final'?4:3,w:[0,0],games:[],done:false,winner:null}))};
}
function districtPostCreate4234(world,layout){
 const T=districtRules4230(world.teams.length).seasonGames;
 if(world.day!==T||world.schedule?.length!==T||world.teams.some(t=>t.w+t.l+t.d!==T))throw Error('新日程の公式戦終了後のみ');
 const plan=districtPostPlan4234(world.teams,layout),p={format:1,year:world.year,names:world.teams.map(t=>String(t.name)),...plan,rounds:[],phase:0,byeWinner:null,byeCard:null,done:false,winner:null};
 p.rounds.push(districtPostRound4234(p,world.teams.length===36?'prelim':'first',p.pairs.map(ids=>({ids,path:ids.includes(p.top)}))));
 return p;
}
function districtPostHome4234(q){
 const n=q.games.length;
 // 2-2-1 or 2-3-2, with extra drawn games alternating after the nominal limit.
 if(q.target===4)return n<2?0:n<5?1:n<7?0:(n-7)%2===0?1:0;
 return n<2?0:n<4?1:n===4?0:(n-5)%2===0?1:0;
}
function districtPostFixtures4234(p){
 if(p.done)return [];
 const round=p.rounds[p.phase];
 return round.series.filter(q=>!q.done).map(q=>{const h=districtPostHome4234(q);return {phase:p.phase,card:q.index,game:q.games.length,h:q.ids[h],a:q.ids[1-h]};});
}
function districtPostAdvance4234(p){
 const round=p.rounds[p.phase];if(!round.series.every(q=>q.done))return;
 const q=round.series;
 if(round.kind==='final'){p.done=true;p.winner=q[0].winner;return;}
 let next;
 if(round.kind==='prelim'){
  // Six preliminary winners enter the same three-card shape. Seed-1's
  // bracket path persists even if the highest-winning team was upset.
  next=districtPostRound4234(p,'first',[[0,5],[1,4],[2,3]].map(ix=>({ids:ix.map(i=>q[i].winner),path:ix.some(i=>q[i].topPath)})));
 }else if(round.kind==='first'){
  const bye=q.find(x=>x.topPath),rest=q.filter(x=>x!==bye);
  p.byeWinner=bye.winner;p.byeCard=bye.index;
  next=districtPostRound4234(p,'semi',[{ids:rest.map(x=>x.winner),path:false}]);
 }else if(round.kind==='semi'){
  next=districtPostRound4234(p,'final',[{ids:[p.byeWinner,q[0].winner],path:false}]);
 }else throw Error('大会段階異常');
 p.rounds.push(next);p.phase++;
}
function districtPostApply4234(p,fixture,r){
 // A fixture token includes phase/card/game, preventing stale callbacks and
 // duplicated results. Never accept a game for a future or completed card.
 if(!p||p.format!==1||p.done||fixture?.phase!==p.phase||!Number.isInteger(fixture.card))return false;
 const round=p.rounds[p.phase],q=round?.series[fixture.card];if(!q||q.done||fixture.game!==q.games.length)return false;
 const h=districtPostHome4234(q),home=q.ids[h],away=q.ids[1-h];
 if(fixture.h!==home||fixture.a!==away||r?.h!==home||r?.a!==away||![r.hr,r.ar].every(x=>Number.isSafeInteger(x)&&x>=0))return false;
 const box=r.box266;
 if(box!==undefined&&(!Array.isArray(box)||box.length!==2||box.some(rows=>!Array.isArray(rows)||rows.some(b=>!b||!Number.isSafeInteger(b.id)||b.id<1||statKeys.some(k=>b[k]!==undefined&&!Number.isFinite(b[k]))))))return false;
 let game;try{game=JSON.parse(JSON.stringify({h:r.h,a:r.a,hr:r.hr,ar:r.ar,innings:r.innings,logs:r.logs,pitchOrder4121:r.pitchOrder4121,box266:box}));}catch(e){return false;}
 q.games.push(game);
 if(game.hr!==game.ar)q.w[q.ids.indexOf(game.hr>game.ar?home:away)]++;
 for(const [side,rows] of (game.box266||[]).entries())for(const b of rows){const team=side?away:home,key=team+':'+b.id,v=round.players[key]??={name:b.name,pos:b.pos,team};for(const k of statKeys)v[k]=(v[k]||0)+(b[k]||0);}
 if(Math.max(...q.w)>=q.target){q.done=true;q.winner=q.ids[q.w[1]>q.w[0]?1:0];}
 districtPostAdvance4234(p);return true;
}
function districtPostLabel4234(kind){return ({prelim:'予備ラウンド',first:'第1ラウンド',semi:'準決勝',final:'日本シリーズ'})[kind]||'不明';}
function districtPostHTML4234(p){
 const name=i=>escape252(p.names[i]??'不明'),info=id=>{const d=p.districts.find(x=>x.champion===id);return d?leagueLabel(d.league)+' '+String.fromCharCode(65+d.district)+'地区優勝':'ワイルドカード';};
 return '<h3>仮大会：'+p.names.length+'球団（実セーブとは別）</h3><p>最高勝率の地区優勝：'+name(p.top)+'</p><details><summary>出場'+p.seeds.length+'球団</summary>'+p.seeds.map((id,i)=>'<p>'+ (i+1)+' '+name(id)+'（'+info(id)+'）</p>').join('')+'</details>'+p.rounds.map(round=>'<h4>'+districtPostLabel4234(round.kind)+'（'+round.series[0].target+'勝先取）</h4>'+round.series.map(q=>'<p>'+name(q.ids[0])+' '+q.w.join(' - ')+' '+name(q.ids[1])+(q.topPath&&round.kind==='first'?' ／ 勝者は決勝直行':'')+(q.done?' ／ 突破：'+name(q.winner):'')+'</p>').join('')).join('')+(p.byeWinner===null?'':'<p>準決勝免除：'+name(p.byeWinner)+'</p>')+(p.done?'<h3>仮日本一：'+name(p.winner)+'</h3>':'');
}
function districtPostAudit4234(world){
 const start=performance.now(),lines=['Ver.4.23.4 β 地区制新ポストシーズン診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 let preview=null;
 try{
  const refs=[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]));
  const teams=(leagueIndices(world.teams).length===3?world.teams:previewThree4218(world)).map(t=>({name:t.name,league:t.league})),layout=districtLayout4230(teams),more=districtExpand4230(teams,layout);
  let routes=0,routeOK=true,seedOK=true,byeOK=true,wcOK=true,finalOK=true,seriesOK=true,recordOK=true,rejectOK=true,roundtripOK=true,tieOK=true,homeOK=true,draws=0,detailGames=0,topUpsets=0;
  for(const [ts,ls] of [[teams,layout],[more.teams,more.layout]]){
   const n=ts.length,schedule=districtSchedule4232(ts,ls).mapped,w=magicTrial4220(ts,schedule,world.year+1),groups=ls.leagues.flatMap(l=>l.districts),leaders=new Set(groups.map(d=>d.clubs[0]));
   while(w.day<schedule.length)magicTrialDay4220(w,1,leaders);
   const initial=districtPostCreate4234(w,ls),plan=districtPostPlan4234(w.teams,ls),champ=groups.map(d=>d.clubs.slice().sort((a,b)=>pct(w.teams[b])-pct(w.teams[a])||w.teams[b].w-w.teams[a].w||a-b)[0]);
   const others=w.teams.map((_,i)=>i).filter(i=>!champ.includes(i)).sort((a,b)=>pct(w.teams[b])-pct(w.teams[a])||w.teams[b].w-w.teams[a].w||a-b);
   seedOK&&=initial.seeds.length===(n===24?6:12)&&new Set(initial.seeds).size===initial.seeds.length&&champ.every(id=>initial.champions.includes(id))&&initial.seeds.slice(0,champ.length).join()===initial.champions.join()&&initial.pairs.flat().length===initial.seeds.length&&new Set(initial.pairs.flat()).size===initial.seeds.length;
   wcOK&&=initial.wildcards.join()===(n===24?'':others.slice(0,3).join())&&initial.wildcards.every(id=>!champ.includes(id));
   // Equal percentages, different win counts/draws; WC teams can outrank
   // other district champions numerically but never take champion seeds.
   if(n===36){
    const fixed=ts.map(t=>({...t,w:70,l:92,d:0})),g=groups[0].clubs;
    for(const d of groups)Object.assign(fixed[d.clubs[0]],{w:75,l:87,d:0});
    Object.assign(fixed[g[0]],{w:110,l:52,d:0});
    Object.assign(fixed[g[1]],{w:90,l:60,d:12});
    Object.assign(fixed[g[2]],{w:84,l:56,d:22});
    Object.assign(fixed[g[3]],{w:80,l:62,d:20});
    const tied=districtPostPlan4234(fixed,ls);
    tieOK&&=tied.wildcards.join()===g.slice(1).join()&&tied.seeds.indexOf(g[1])===9&&tied.top===g[0];
    Object.assign(fixed[g[2]],{w:90,l:60,d:12});
    const equal=districtPostPlan4234(fixed,ls);tieOK&&=equal.wildcards.slice(0,2).join()===g.slice(1,3).sort((a,b)=>a-b).join();
   }
   try{districtPostCreate4234({...w,day:w.day-1},ls);rejectOK=false;}catch(e){}
   if(n===24){const ids=groups.map((d,i)=>champ[i]);seedOK&&=initial.pairs.map(x=>x.join()).join('|')===[[ids[0],ids[4]],[ids[2],ids[1]],[ids[5],ids[3]]].map(x=>x.join()).join('|');}
   const masks=n===24?32:2048;
   // Enumerate every binary series-winner combination, not every individual
   // game result. Detailed drawn-game/BOX cases are tested separately.
   for(let mask=0;mask<masks;mask++){
    const p=JSON.parse(JSON.stringify(initial));let offset=0,guard=0,firstBye=null;
    while(!p.done&&guard++<50){
     const round=p.rounds[p.phase],base=offset;
     const fixtures=districtPostFixtures4234(p);
     for(const f of fixtures){
      const q=round.series[f.card],pick=(mask>>(base+q.index))&1,winner=q.ids[pick];
      if(round.kind==='first'&&q.topPath)firstBye=winner;
      const r={h:f.h,a:f.a,hr:winner===f.h?3:1,ar:winner===f.a?3:1};
      if(!districtPostApply4234(p,f,r))throw Error('仮試合受付異常');
     }
     if(p.rounds[p.phase]!==round||p.done)offset+=round.series.length;
    }
    routes++;if(!p.done)throw Error('仮大会終了異常');
    const rounds=p.rounds,first=rounds.find(x=>x.kind==='first'),semi=rounds.find(x=>x.kind==='semi'),fin=rounds.at(-1),bye=first.series.find(q=>q.topPath);
    routeOK&&=rounds.map(r=>r.series.length).join()===(n===24?'3,1,1':'6,3,1,1')&&rounds.every(r=>r.series.every(q=>q.done&&q.w.includes(q.target)&&q.ids.includes(q.winner)))&&first.series.every(q=>q.ids.every(i=>n===24?initial.seeds.includes(i):rounds[0].series.some(z=>z.winner===i)));
    byeOK&&=first.series.filter(q=>q.topPath).length===1&&bye.ids.includes(n===24?initial.top:rounds[0].series.find(q=>q.ids.includes(initial.top)).winner)&&p.byeWinner===bye.winner&&p.byeWinner===firstBye&&!semi.series[0].ids.includes(p.byeWinner)&&semi.series[0].ids.every(id=>first.series.some(q=>!q.topPath&&q.winner===id));
    finalOK&&=fin.kind==='final'&&new Set(fin.series[0].ids).size===2&&fin.series[0].ids.includes(p.byeWinner)&&fin.series[0].ids.includes(semi.series[0].winner)&&p.winner===fin.series[0].winner;
    if(!bye.ids.includes(p.top)||bye.winner!==p.top)topUpsets++;
   }
   // Detailed case: an upset on the top-seed path, a draw, full logs/BOX,
   // duplicate and wrong-venue rejection, and mid-round JSON resume.
   let p=JSON.parse(JSON.stringify(initial)),guard=0;const original=JSON.stringify(w.teams);
   while(!p.done&&guard++<40){
    const round=p.rounds[p.phase],fixtures=districtPostFixtures4234(p);
    for(const f of fixtures){
     const q=round.series[f.card],winner=q.topPath?(q.ids.find(id=>id!==initial.top)??q.ids[1]):q.ids[1],chosen=f.game===0?null:f.game%2===1?winner:q.ids.find(id=>id!==winner);
     const expectedHome=q.target===4?(f.game<2||f.game>=5&&f.game<7?0:f.game<7?1:(f.game-7)%2===0?1:0):(f.game<2||f.game===4?0:f.game<5?1:(f.game-5)%2===0?1:0);
     homeOK&&=f.h===q.ids[expectedHome];
     const r=postDummy4222(f.h,f.a,chosen),before=JSON.stringify(p);
     rejectOK&&=!districtPostApply4234(p,{...f,game:f.game+1},r)&&!districtPostApply4234(p,f,{...r,h:r.a,a:r.h})&&!districtPostApply4234(p,{...f,phase:f.phase+1},r)&&JSON.stringify(p)===before;
     if(!districtPostApply4234(p,f,r))throw Error('詳細仮試合受付異常');
     const after=JSON.stringify(p);rejectOK&&=!districtPostApply4234(p,f,r)&&JSON.stringify(p)===after;
     seriesOK&&=q.w[q.ids.indexOf(winner)]===Math.ceil(f.game/2)&&q.w[q.ids.indexOf(q.ids.find(id=>id!==winner))]===Math.floor(f.game/2)&&q.done===(f.game===2*q.target-1);
     detailGames++;if(chosen===null)draws++;
    }
    if(guard===2){const raw=JSON.stringify(p),next=JSON.stringify(districtPostFixtures4234(p));p=JSON.parse(raw);roundtripOK&&=JSON.stringify(p)===raw&&JSON.stringify(districtPostFixtures4234(p))===next;}
   }
   seriesOK&&=p.done&&p.rounds.every(r=>r.series.every(q=>q.games.length===q.target*2&&q.games[0].hr===q.games[0].ar));
   recordOK&&=p.rounds.every(r=>postTotalsOK4222(r.series.flatMap(q=>q.games),r.players)&&r.series.every(q=>q.games.every(postReplayable4216)))&&JSON.stringify(w.teams)===original;
   roundtripOK&&=JSON.stringify(JSON.parse(JSON.stringify(p)))===JSON.stringify(p);
   rejectOK&&=districtPostFixtures4234(p).length===0&&!districtPostApply4234(p,{phase:p.phase,card:0,game:0},postDummy4222(0,1,0));
   if(n===24)preview=p;
   lines.push('【'+n+'球団】出場 '+plan.seeds.length+'（地区優勝 '+plan.champions.length+' / WC '+plan.wildcards.length+'）','勝ち上がり '+(n===24?'6 → 3 → 2 → 1':'12 → 6 → 3 → 2 → 1')+' ／ 全'+masks+'通りのシリーズ勝者組合せ','仮日本一：'+p.names[p.winner]+' ／ 準決勝免除：'+p.names[p.byeWinner]);
  }
  check(seedOK,'全地区優勝・シード・初戦カードの重複なし');
  check(wcOK,'24球団WCなし・36球団非優勝の勝率上位3球団');
  check(tieOK,'WC同率・勝数・球団ID・地区優勝優先シード');
  check(routeOK&&routes===2080,'全2,080通りの勝ち上がり');
  check(byeOK&&topUpsets>0,'最高勝率球団のカード勝者が準決勝免除（敗退時も継承）');
  check(finalOK,'決勝進出2球団・日本一の確定');
  check(seriesOK&&draws>0,'前段3勝・日本シリーズ4勝・引分は勝数に含めない');
  check(homeOK,'ホーム配分（2-2-1／2-3-2・延長日程）');
  check(rejectOK,'未開始・重複・不正ホーム・終了済み試合の拒否');
  check(recordOK,'ラウンド別BOX・個人成績・観戦用ログの保持');
  check(roundtripOK,'途中再開・完了記録のJSON往復');
  check(preview&&districtPostHTML4234(preview).includes('準決勝免除')&&districtPostHTML4234(preview).includes('仮日本一'),'仮大会の組み合わせ・勝者表示');
  check(refs.every((r,i)=>r===[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d])),'現役セーブ・従来のCS／日本シリーズ・過年度の変更なし');
  lines.push('詳細仮試合 '+detailGames+'試合 / 引分 '+draws+'試合 / 全経路検証 '+routes+'通り');
 }catch(e){lines.push('診断停止：'+e.message);preview=null;}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','新大会は仮結果のみ。36球団のWC3枠・予備ラウンド組み合わせは設計案。実試合・保存・観戦接続・自動進行は正式適用時に検証。');
 return {report:lines.join('\n'),preview};
}
function showDistrictPost4234(){
 const out=$('districtPostReport4234'),msg=$('districtPostMsg4234'),host=$('districtPostPreview4234');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='開発版で進行・保存終了後に実行してください。';return;}
 const r=districtPostAudit4234(s);out.value=r.report;if(host)host.innerHTML=r.preview?districtPostHTML4234(r.preview):'';
 msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrictPost4234(){
 const out=$('districtPostReport4234'),msg=$('districtPostMsg4234');if(!out.value)showDistrictPost4234();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}
// 4.23.5: understand explicit season length only for marked new-format rows.
// The live save router still accepts only the old game format.
const seasonLengthBefore4235=seasonLength493;
seasonLength493=function(teams){
 const m=teams?.[0]?.district4235;
 if(m?.format===1&&m.seasonGames===162&&(teams.length===24||teams.length===36)&&teams.some(t=>t?.league===2))return 162;
 return seasonLengthBefore4235(teams);
};
// Never let marked candidates (or partial metadata) enter the old live route.
const validLiveBefore4235=validLiveThree4224;
validLiveThree4224=function(w){
 return !!(w&&Array.isArray(w.teams)&&!Object.hasOwn(w,'districtSeason4235')&&!w.teams.some(t=>t&&Object.hasOwn(t,'district4235'))&&validLiveBefore4235(w));
};
function validDistrictCandidate4235(w){
 try{
  if(w?.version!==1||w.threeLeague4223?.format!==2||w.threeLeague4223?.mode!=='district4235'||w.testWorld4133||w.expansionSave4111?.format!==1||w.expansionSave4111?.teamCount!==24||w.teams?.length!==24||!Number.isSafeInteger(w.year)||w.districtSeason4235?.format!==1||w.districtSeason4235?.year!==w.year||!Number.isInteger(w.club)||w.club<0||w.club>=24||!Number.isInteger(w.day)||w.day<0||w.day>162||w.schedule?.length!==162)return false;
  if(w.teams.some(t=>!t||![0,1,2].includes(t.league)||![t.w,t.l,t.d].every(v=>Number.isSafeInteger(v)&&v>=0)||t.w+t.l+t.d!==w.day||!Array.isArray(t.players)||t.players.length<14||t.players.length>70||t.players.some(p=>!p||!Number.isSafeInteger(p.id)||p.id<1||!Array.isArray(p.a))))return false;
  const ids=w.teams.flatMap(t=>t.players.map(p=>p.id));if(!Number.isSafeInteger(w.nextId)||new Set(ids).size!==ids.length||ids.some(id=>id>=w.nextId))return false;
  const layout=districtRecordLayout4235(w.teams);
  return auditDistrictSchedule4232(w.teams,layout,w.schedule).audit.days===162;
 }catch(e){return false;}
}
function districtMigrationReady4235(w){
 if(!validLiveThree4224(w)||w.day!==0||w.teams.some(t=>t.w!==0||t.l!==0||t.d!==0||Object.hasOwn(t,'district4235'))||w.districtSeason4235||w.offStage||w.draft||w.marketSnapshot||w.cs330?.[w.year])return false;
 // Run only after the old rules have completed the entire previous season
 // and normal year transition; a day-zero brand-new world is not migration.
 const past=(w.history||[]).filter(y=>y.year===w.year-1),post=w.cs330?.[w.year-1];
 return past.length===1&&past[0].teams?.length===24&&leagueIndices(past[0].teams).length===3&&past[0].teams.every((t,i)=>t.league===w.teams[i].league&&t.w+t.l+t.d===144&&!Object.hasOwn(t,'district4235'))&&post?.done===true&&post.japan340?.done===true;
}
function prepareDistrictMigration4235(w,layout){
 if(!districtMigrationReady4235(w))throw Error('旧年度の公式戦・PS・年度更新完了後の開幕のみ移行可能');
 const teams=districtRecordTeams4235(w.teams,layout),canonical=districtRecordLayout4235(teams);
 const next={...w,teams,schedule:districtSchedule4232(teams,canonical).mapped,threeLeague4223:{format:2,mode:'district4235'},districtSeason4235:{format:1,year:w.year}};
 if(!validDistrictCandidate4235(next))throw Error('新地区セーブ形式異常');
 return next;
}
function districtYearSnapshot4235(teams,rows){
 // A future production snapshot will use this helper before archival sealing.
 // Never update historical rows in place, including prior frozen records.
 if(!teams?.[0]?.district4235)return rows;
 districtRecordLayout4235(teams);
 if(rows.length!==teams.length)throw Error('年度記録の球団数異常');
 return rows.map((row,i)=>({...row,league:teams[i].league,district4235:{...teams[i].district4235}}));
}
function districtMigrationFixture4235(world){
 const source=(leagueIndices(world.teams).length===3?world.teams:previewThree4218(world)).map(t=>({name:t.name,league:t.league}));
 const year=world.year+1,teams=source.map((t,i)=>({...t,w:0,l:0,d:0,rf:0,ra:0,players:Array.from({length:14},(_,j)=>({id:i*14+j+1,name:'仮選手'+(i*14+j+1),a:[50,50,50],age:25,pos:j<8?'外':'投',...Object.fromEntries(statKeys.map(k=>[k,0]))}))}));
 const schedule=leagueSchedule4218(teams).mapped,played=magicTrial4220(teams,schedule,year-1);
 while(played.day<schedule.length)magicTrialDay4220(played,1,new Set());
 const old=teams.map((t,i)=>({...t,w:played.teams[i].w,l:played.teams[i].l,d:played.teams[i].d,players:t.players.map(p=>({...p,pa:450,ab:400,h:100,g:120}))}));
 const older=old.map((t,i)=>({...t,league:Math.floor(i/12),w:75,l:70,d:0}));
 const prior={year:year-1,teams:old,cs330:{}},c=csInit330(prior);
 for(const q of c.playoff4222.series)for(let i=0;i<3;i++){const h=playoffHome4222(i);playoffApply4222(c,q,postDummy4222(q.ids[h],q.ids[1-h],q.ids[0]));}
 const j=japanInit340(c);for(let i=0;i<4;i++)japanApply340(j,postDummy4222(j.ids[0],j.ids[1],j.ids[0]));
 return {version:1,threeLeague4223:{format:1,mode:'live4224'},expansionSave4111:{format:1,teamCount:24},year,day:0,club:Math.min(world.club,23),clubLocked:true,nextId:337,teams,schedule,history:[{year:year-2,teams:older},{year:year-1,teams:old}],cs330:prior.cs330,draftHistory32:[{year:year-1,entries:[]}],farmHistory17:[{year:year-1,teams:old.map(t=>({name:t.name,league:t.league,w:t.w,l:t.l,d:t.d}))}],farmArchive286:[{year:year-1,teams:old.map(t=>({name:t.name,league:t.league,players:[]}))}]};
}
function districtMigrationAudit4235(world){
 const start=performance.now(),lines=['Ver.4.23.5 β 地区制セーブ移行準備診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d,t.players.length]));
  const w=districtMigrationFixture4235(world),raw=JSON.stringify(w),oldHist=JSON.stringify(w.history),oldPost=JSON.stringify(w.cs330),layout=districtLayout4230(w.teams);
  check(validLiveThree4224(w)&&districtMigrationReady4235(w)&&seasonLength493(w.teams)===144,'旧144試合形式・年度更新終了の移行条件');
  const denied=change=>{const bad=JSON.parse(raw);change(bad);try{prepareDistrictMigration4235(bad,layout);return false;}catch(e){return true;}};
  check(denied(b=>b.day=8)&&denied(b=>b.cs330[b.year-1].japan340.done=false)&&denied(b=>b.history.pop())&&denied(b=>b.offStage=6)&&denied(b=>b.teams[0].w=1),'途中年度・旧大会未完了・旧記録不足・オフ中の拒否');
  const next=prepareDistrictMigration4235(w,layout);
  check(validDistrictCandidate4235(next)&&next.schedule.length===162&&seasonLength493(next.teams)===162&&next.year===w.year&&next.day===0,'新162試合形式・年度境界での日程切替');
  check(next.club===w.club&&next.nextId===w.nextId&&next.teams.every((t,i)=>t.name===w.teams[i].name&&t.league===w.teams[i].league&&t.players===w.teams[i].players),'球団・選手ID・担当球団・選手能力の維持');
  check(JSON.stringify(districtRecordLayout4235(next.teams))===JSON.stringify(layout),'年度別地区情報・全6地区の復元');
  check(next.history===w.history&&next.cs330===w.cs330&&JSON.stringify(next.history)===oldHist&&JSON.stringify(next.cs330)===oldPost&&JSON.stringify(w)===raw,'過年度・従来大会・元データは無変更');
  const restore=joinArchive308(JSON.parse(JSON.stringify(splitArchive308(next))));
  check(equalArchive3010(restore,next)&&validDistrictCandidate4235(restore),'現役・過去年度分離JSONと新形式の復元');
  check(!validLiveThree4224(restore)&&!valid(restore)&&!validExpansion4111(restore)&&!legacyValid41126(restore)&&!validLiveThree4224({...w,teams:w.teams.map((t,i)=>i===0?{...t,district4235:{format:1,district:0,seasonGames:162}}:t)}),'未解禁の地区セーブ・混在情報を旧形式・通常枠へ誤読込しない');
  const bad=change=>{const b=JSON.parse(JSON.stringify(next));change(b);return !validDistrictCandidate4235(b);};
  check(bad(b=>delete b.teams[0].district4235)&&bad(b=>b.teams[0].district4235.district=9)&&bad(b=>b.teams[0].district4235.seasonGames=144)&&bad(b=>b.districtSeason4235.year--)&&bad(b=>b.schedule[0][0].reverse())&&bad(b=>b.teams[0].players[0].id=b.teams[1].players[0].id),'不正地区・日数・年度・日程・選手重複の拒否');
  const played=magicTrial4220(next.teams,next.schedule,next.year);
  while(played.day<next.schedule.length)magicTrialDay4220(played,1,new Set());
  const rows=next.teams.map((t,i)=>({...t,w:played.teams[i].w,l:played.teams[i].l,d:played.teams[i].d,players:t.players.map(p=>({...p,g:162,pa:510,ab:450,h:130}))}));
  const snapshot=districtYearSnapshot4235(next.teams,rows.map(({district4235,...t})=>t)),newYear={year:next.year,teams:snapshot,days:162};
  const mixed={...next,year:next.year+1,day:0,history:[...next.history,newYear]};
  const lengths=mixed.history.map(y=>seasonLength493(y.teams)),career=recordData350(mixed,'b','career'),annual=recordData350(mixed,'b','year');
  check(lengths.join()==='145,144,162'&&career.every(r=>r.days===451)&&annual.some(r=>r.year===newYear.year&&r.days===162)&&annual.some(r=>r.year===w.year-1&&r.days===144),'旧2リーグ145・旧3リーグ144・新162試合の記録集計');
  check(JSON.stringify(mixed.history.slice(0,-1))===oldHist&&districtRecordLayout4235(snapshot).leagues.length===3,'新年度記録への地区引継ぎ・旧年度書換なし');
  const expanded=districtExpand4230(next.teams,layout),meta=districtRecordTeams4235(expanded.teams,expanded.layout);
  check(seasonLength493(meta)===162&&districtRecordLayout4235(meta).leagues.every(l=>l.districts.length===3),'将来36球団の年度別地区情報');
  check(refs.every((r,i)=>r===[world.teams,world.schedule,world.history,world.cs330,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d,t.players.length])),'現役セーブ・過年度・試合進行の変更なし');
  lines.push('仮移行：'+(w.year-1)+'年144試合完了 → '+next.year+'年162試合開幕','旧年度記録 145 / 144 / 新年度162試合を個別に保持','現在の日程 '+world.schedule.length+'日：変更なし');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','仮データのみ。新形式の実セーブ・新日程・PSへの接続は未解禁。元のセーブを削除しないでください。');
 return lines.join('\n');
}
function showDistrictMigration4235(){
 const out=$('districtMigrationReport4235'),msg=$('districtMigrationMsg4235');if(!out||!msg)return;
 if(!devMode41135||!s||!idle4113()||busy41113||checkpointBusy4117){msg.textContent='開発版で進行・保存終了後に実行してください。';return;}
 out.value=districtMigrationAudit4235(s);msg.textContent=out.value.includes('診断停止')?'要確認：結果を送信してください。':'診断完了（保存・変更なし）';
}
async function copyDistrictMigration4235(){
 const out=$('districtMigrationReport4235'),msg=$('districtMigrationMsg4235');if(!out.value)showDistrictMigration4235();if(!out.value)return;
 try{await navigator.clipboard.writeText(out.value);msg.textContent='コピーしました。';}catch(e){out.focus();out.select();msg.textContent='選択しました。手動でコピーしてください。';}
}

// 4.23.6: actual 162-game season in an independent trial namespace only.
function districtTrialWorld4236(w){return w?.districtTrial4236===1&&w?.threeLeague4223?.format===2&&w?.threeLeague4223?.mode==='district4235';}
function validDistrictTrial4236(w){
 return districtTrialWorld4236(w)&&w.clubLocked===true&&!w.offStage&&!w.draft&&!w.cs330?.[w.year]&&validDistrictCandidate4235(w);
}
function freshDistrict4236(club){
 const w=freshThree4224(club),layout=districtLayout4230(w.teams);
 w.teams=districtRecordTeams4235(w.teams,layout);
 w.schedule=districtSchedule4232(w.teams,layout).mapped;
 w.threeLeague4223={format:2,mode:'district4235'};
 w.districtSeason4235={format:1,year:w.year};w.districtTrial4236=1;
 if(!validDistrictTrial4236(w))throw Error('地区制独立検証枠の形式異常');
 return w;
}
function districtEnd4236(w){return districtTrialWorld4236(w)&&w.day>=162;}
const districtSnapshot4236=snapshotMarket;snapshotMarket=function(){
 const r=districtSnapshot4236();if(districtTrialWorld4236(s)&&s.marketSnapshot&&!s.marketSnapshot[0]?.district4235)s.marketSnapshot=districtYearSnapshot4235(s.teams,s.marketSnapshot);return r;
};
const districtAdvance4236=advance;advance=function(...args){if(districtEnd4236(s))return;return districtAdvance4236.apply(this,args);};
const districtCS4236=csAdvance330;csAdvance330=function(...args){if(districtTrialWorld4236(s))return;return districtCS4236.apply(this,args);};
const districtOff4236=offStart;offStart=function(...args){if(districtTrialWorld4236(s))return;return districtOff4236.apply(this,args);};
const districtDraft4236=prepareDraft;prepareDraft=function(...args){if(districtTrialWorld4236(s))return;return districtDraft4236.apply(this,args);};
const districtYear4236=nextYear;nextYear=function(...args){if(districtTrialWorld4236(s))return;return districtYear4236.apply(this,args);};
const districtOpen4236=openOff32;openOff32=function(...args){if(districtTrialWorld4236(s))return;return districtOpen4236.apply(this,args);};
const districtReset4236=resetGame;resetGame=function(...args){if(districtTrialWorld4236(s))return;return districtReset4236.apply(this,args);};
const districtOffDraw4236=renderOffseason;renderOffseason=function(...args){
 if(districtEnd4236(s)){open32=false;const p=$('offPage'),h=$('offseason');if(p)p.hidden=true;if(h)h.textContent='162試合終了。新ポストシーズン接続までここで停止します。';return;}
 return districtOffDraw4236.apply(this,args);
};
const districtStart4236=start156;start156=function(...args){if(districtEnd4236(s))return;if(districtTrialWorld4236(s)&&['off','postoff'].includes(mode222))mode222='season';return districtStart4236.apply(this,args);};
const districtBoundary4236=checkAuto4214;checkAuto4214=function(){
 if(districtEnd4236(s)&&auto156!==null){stop156();autoError156='162試合完了：新ポストシーズン接続待ち';render();return true;}
 return districtBoundary4236();
};
const districtDraw4236=render;render=function(...args){
 const r=districtDraw4236.apply(this,args);
 if(!districtTrialWorld4236(s)||autoScope41113||(auto156!==null&&deferredRender2920))return r;
 const end=districtEnd4236(s),h=$('postHome331'),c=$('regularControls331'),a=$('autoPanel156');
 if(h){h.hidden=!end;if(end)h.innerHTML='<h3>162試合完了</h3><p>各地区優勝球団が確定しました。次版の新ポストシーズン接続まで停止します。</p><button onclick="tab(2)">地区順位を見る</button>';}
 if(c)c.hidden=end;
 if(a){for(const x of a.querySelectorAll('.multi4225'))x.hidden=true;for(const b of a.querySelectorAll('button')){const t=b.getAttribute('onclick')||'';if(t.includes("start222('season')"))b.textContent='162試合終了まで';if(t.includes("start222('off')")||t.includes("start222('postoff')"))b.hidden=true;if(end&&/start222|start156|multiStart/.test(t))b.disabled=true;}}
 const title=$('districtTitle4236'),about=$('districtAbout4236'),notice=$('districtTrialNotice4236');
 if(title)title.textContent='地区別順位表（正式162試合）';
 if(about)about.textContent='6地区ごとの順位・優勝・マジック。下のリーグ順位は参考表示です。';
 if(notice)notice.hidden=false;
 return r;
};
function districtPlayAudit4236(w){
 const start=performance.now(),lines=['Ver.4.23.6 β 地区制162試合・実進行診断',w.year+'年 / '+w.day+'試合日 / '+w.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  if(!districtTrialWorld4236(w)){lines.push('旧セーブ保護中。新162試合検証枠で実行してください。','現在の日程 '+w.schedule.length+'日：変更なし');return lines.join('\n');}
  check(districtTrial4236&&saveKey41126()==='baseball-district4236'&&expandedDB41128()==='baseball-district4236-independent','独立保存枠');
  check(validDistrictTrial4236(w)&&seasonLength493(w.teams)===162,'保存形式・6地区・162日程');
  check(w.teams.every(t=>t.w+t.l+t.d===w.day)&&w.teams.reduce((n,t)=>n+t.w-t.l,0)===0&&w.teams.reduce((n,t)=>n+t.rf-t.ra,0)===0,'実勝敗・得失点の整合性');
  const layout=districtRecordLayout4235(w.teams),m=magic320(w),rows=districtRows4231(w.teams,layout);
  check(m.rem.every(n=>n===162-w.day)&&rows.every(g=>g.rows.filter(q=>m.out[q.i].magic!==null).length<=1),'地区マジック・残試合');
  check(w.day===0||w.last?.length===12,'直近の公式戦12試合');
  const cross=Array(24).fill(0);let crossTotal=0;
  for(const round of w.schedule.slice(0,w.day))for(const [h,a] of round)if(w.teams[h].league!==w.teams[a].league){cross[h]++;cross[a]++;crossTotal++;}
  const inter=w.interleague310?.[w.year],ip=w.interPlayers311?.[w.year],mp=w.matchups313?.[w.year],lp=w.leagueMatchups315?.[w.year];
  check((inter?.days.length||0)===crossTotal&&(ip?.days.length||0)===crossTotal&&(mp?.days.length||0)===crossTotal&&cross.every((n,i)=>n===((inter?.teams[i]?.w||0)+(inter?.teams[i]?.l||0)+(inter?.teams[i]?.d||0)))&&(lp?.days.length||0)===w.day*12-crossTotal,'交流戦・リーグ内対戦の実集計');
  if(crossTotal===384)check(!!w.interAwards312?.[w.year]?.champions?.length,'交流戦優勝記録');
  lines.push('交流戦 '+crossTotal+' / 384試合');

  check(!w.cs330?.[w.year]&&!w.offStage&&!w.draft,'旧大会・オフへの誤進行なし');
  const champs=rows.filter(g=>m.out[g.rows[0].i].magic===0);
  if(w.day===162)check(champs.length===6,'6地区優勝確定');
  check(qualified({days:162,pa:503},'avg')&&!qualified({days:162,pa:502},'avg')&&qualified({days:162,outs:486},'era')&&!qualified({days:162,outs:485},'era'),'162試合の規定打席・投球回');
  lines.push('公式戦 '+(w.day*12)+' / 1944試合','地区優勝確定 '+champs.length+' / 6地区',...rows.map(g=>g.rows.map(q=>w.teams[q.i].name+' '+q.w+'勝'+q.l+'敗'+q.d+'分').join(' / ')));
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','閲覧専用。新PS・年度移行は未接続。');
 return lines.join('\n');
}
function showDistrictPlay4236(){const o=$('districtPlayReport4236');if(!o||!s||!idle4113())return;o.value=districtPlayAudit4236(s);}
async function copyDistrictPlay4236(){const o=$('districtPlayReport4236');if(!o.value)showDistrictPlay4236();if(!o.value)return;try{await navigator.clipboard.writeText(o.value);}catch(e){o.focus();o.select();}}

// 4.23.7: mode selection foundation, no save migration or live 30-club world.
const extraMajorNames4237=Object.freeze([
 ['北海グリズリーズ','函館',0],['越中サンダーバーズ','富山',0],['相模ブルーウェーブス','相模原',0],
 ['播磨グリフィンズ','姫路',1],['土佐ホエールズ','高知',1],['肥前オスプレイズ','佐賀',1]
]);
function majorCandidates4237(){
 const names=[...leagueConfig.teamNames.map((name,i)=>[name,'',leagueOf(i)]),...expansionCandidates492,...extraMajorNames4237];
 const teams=names.map(([name,city,league],id)=>({id,name,city,league}));
 return {teams,layout:majorLayout4237(teams)};
}
function majorPlanReport4237(world){
 const start=performance.now(),lines=['Ver.4.23.7 β 日本版・メジャー版 構成基盤診断',world.year+'年 / '+world.day+'試合日 / '+world.teams.length+'球団'];
 const check=(yes,label)=>{lines.push(label+'：'+(yes?'正常':'要確認'));if(!yes)throw Error(label);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d,t.players?.length]));
  const japan=[12,16,20].map(n=>modeRules4237('japan',n)),major=modeRules4237('major',30);
  check(japan.every((r,i)=>r.leagueCount===2&&r.teamsPerLeague===[6,8,10][i]&&r.maxTeams===20&&!r.districtsPerLeague)&&japan.map(r=>r.seasonGames).join()==='143,143,147','日本版12・16・20球団／従来の日程');
  const denied=(mode,n)=>{try{modeRules4237(mode,n);return false;}catch(e){return true;}};
  check(denied('japan',24)&&denied('major',20)&&denied('major',24)&&denied('major',36),'旧24・36球団を新規仕様から除外');
  const {teams,layout}=majorCandidates4237();
  check(validMajorLayout4237(teams,layout)&&new Set(teams.map(t=>t.name)).size===30,'30球団・2リーグ×3地区×5球団');
  check(teams.slice(0,24).every((t,i)=>t.id===i&&t.name===[...leagueConfig.teamNames,...expansionCandidates492.map(t=>t[0])][i]),'既存球団候補の安定ID・追加6候補');
  const json=JSON.parse(JSON.stringify({teams,layout}));
  check(validMajorLayout4237(json.teams,json.layout),'地区構成のJSON往復');
  const bad=fn=>{const v=JSON.parse(JSON.stringify(json));fn(v);return !validMajorLayout4237(v.teams,v.layout);};
  check(bad(v=>v.layout.leagues[0].districts[0].clubs[0]=v.layout.leagues[1].districts[0].clubs[0])&&bad(v=>v.layout.leagues[0].districts[1].clubs[0]=v.layout.leagues[0].districts[0].clubs[0])&&bad(v=>v.layout.leagues[0].districts[0].clubs.pop())&&bad(v=>v.teams[0].id=30)&&bad(v=>v.layout.format=2),'他リーグ混入・重複・不足・不正ID・形式の拒否');
  const {index,pairs}=majorPairPlan4237(teams,layout);
  check(pairs.every((row,a)=>row.every((v,b)=>v===pairs[b][a])&&row[a]===0&&row.reduce((a,b)=>a+b,0)===162),'30球団の162試合・全対戦回数の対称性');
  check(pairs.every((row,a)=>{
   const x=index[a],sum=[0,0,0];row.forEach((v,b)=>{const y=index[b];sum[x.league!==y.league?2:x.district===y.district?0:1]+=v;});
   return sum.join()==='52,62,48';
  })&&pairs.flat().reduce((a,b)=>a+b,0)/2===2430,'同地区52・他地区62・交流戦48／合計2430試合の設計値');
  check(major.home===81&&major.away===81&&major.championsPerLeague===3&&major.wildcardsPerLeague===3&&major.byesPerLeague===2&&major.seriesWins.join()==='2,3,4,4','MLB式12出場・4免除・2/3/4/4勝先取の設計値');
  check(!validMajorLayout4237(world.teams,layout)&&world.teams.length!==30,'旧現役セーブを新形式に誤認しない');
  check(refs.every((v,i)=>v===[world.teams,world.schedule,world.history,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d,t.players?.length])),'現役セーブ・過年度・試合進行の変更なし');
  lines.push('【日本版】'+japan.map((r,i)=>[12,16,20][i]+'球団 '+r.seasonGames+'試合').join(' / '),'【メジャー版・仮編成】');
  for(const l of layout.leagues)for(const d of l.districts)lines.push(['A','B'][l.league]+'リーグ '+['東','中','西'][d.district]+'地区：'+d.clubs.map(id=>teams[id].name).join(' / '));
  lines.push('現役日程 '+world.schedule.length+'日：変更なし','旧24球団は既存保存再開専用。新30球団はまだ保存・実進行不可。');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','日程生成・ホーム配分・選手生成・PS進行は次段階。閲覧専用。');
 return lines.join('\n');
}
function showMajorPlan4237(){const o=$('majorPlanReport4237');if(o&&s&&idle4113())o.value=majorPlanReport4237(s);}
async function copyMajorPlan4237(){const o=$('majorPlanReport4237');if(!o.value)showMajorPlan4237();if(!o.value)return;try{await navigator.clipboard.writeText(o.value);}catch(e){o.focus();o.select();}}
function legacyURL4237(kind){
 const u=new URL(location.href);u.searchParams.set('v','42310');
 for(const k of ['expanded','dev','three','district','test','recovery','returnSize'])u.searchParams.delete(k);
 if(kind==='expanded')u.searchParams.set('expanded','1');
 else {u.searchParams.set('dev','1');u.searchParams.set('three','1');if(kind==='district')u.searchParams.set('district','1');}
 return u.href;
}
function resumeLegacy4237(kind){
 if(!idle4113()||busy41113||checkpointBusy4117||timer4113!==null||saveFailed291||blocked271){alert('進行・保存終了後に移動してください。');return;}
 location.href=legacyURL4237(kind);
}
const resetLegacy4237=resetGame;resetGame=function(...args){if(s?.teams?.length===24){alert('旧24球団は再開専用です。既存のセーブは削除しません。');return;}return resetLegacy4237.apply(this,args);};
const selectJapan4237=selectSize41128;selectSize41128=function(){const r=selectJapan4237();const b=$('sizeNew41134');if(b)b.disabled=Number($('size41128')?.value)===24;return r;};
const oldModeInit4237=init;init=function(){
 // Old dropdown callers expect the current active size to be an option.
 for(const id of ['size41128','testSize4133']){const el=$(id);if(el&&expandedSize41128===24&&!el.querySelector('option[value="24"]'))el.append(new Option('24（旧版・再開専用）','24'));}
 oldModeInit4237();
 if(document.querySelector('main').hidden)return;
 const mode=$('leagueModeCurrent4237');
 if(mode)mode.textContent=s.teams.length===24?'旧24球団（既存セーブ互換枠）':'日本版 '+s.teams.length+'球団';
 const old=$('legacyDiagnostics4237');
 if(old)for(const id of ['leaguePanel4218','leagueStatsPanel4219','leagueMagicPanel4220','threeSavePanel4223','postseasonPanel4222','districtPanel4230','districtPlayPanel4236','districtRankPanel4231','districtSchedulePanel4232','districtMagicPanel4233','districtPostPanel4234','districtMigrationPanel4235']){const node=$(id);if(node)old.append(node);}
 if(s.teams.length===24){const b=$('sizeNew41134');if(b&&Number($('size41128')?.value)===24)b.disabled=true;}
};

// 4.23.8: isolated 30-club roster foundation, deliberately without a schedule.
function freshMajorRoster4238(club=0,year=2027){
 if(!Number.isInteger(club)||club<0||club>=30||!Number.isSafeInteger(year)||year<2027)throw Error('メジャー版球団・年度選択異常');
 const {teams:candidates,layout}=majorCandidates4237(),{index}=majorPairPlan4237(candidates,layout);
 let nextId=1;
 const teams=candidates.map(c=>{
  const t=expansionClub4238(c.name,c.city,c.league,year,()=>nextId++);
  t.id=c.id;t.majorDistrict4238={format:1,district:index[c.id].district,seasonGames:162};
  return t;
 });
 const w={version:1,year,day:0,club,clubLocked:true,teams,nextId,schedule:[],last:[],history:[],retired:[],offNews:[],majorRoster4238:{format:1,stage:'roster',year,layout}};
 withTrial4113(w,()=>{
  // All of these initialise only the supplied temporary world, no save/render.
  farm245();ensureExtra();ensureGrowth();sync221();ensureMarket();ensureEconomy();ensure16();stadiumEnsure440();
  for(const t of w.teams){
   const slots=[...positions22,'DH'],pool=available(t).filter(p=>p.pos!=='投');
   // Fill native position slots before choosing DH; a greedy secondary-aptitude
   // choice could otherwise consume both players at a later primary position.
   const score=p=>p.a[0]+p.a[1]+p.a[5]+p.a[6]+p.a[7],line=positions22.map(k=>pool.filter(p=>p.pos===k).sort((a,b)=>score(b)-score(a))[0]);
   line.push(pool.filter(p=>!line.includes(p)).sort((a,b)=>score(b)-score(a))[0]);
   t.order=line.map(p=>p.id);t.positions21=Object.fromEntries(line.map((p,i)=>[p.id,slots[i]]));
   t.rotation=starters249(t).map(p=>p.id);t.bullpen284={};t.locks2941=[];
   cap243(t);fill2945(t,true);
  }
 });
 if(!validMajorRoster4238(w))throw Error('30球団仮編成の内部検証異常');
 return w;
}
function majorRosterSummary4238(w){
 return w.teams.map(t=>({id:t.id,name:t.name,league:t.league,district:t.majorDistrict4238.district,
  n:t.players.length,first:t.players.filter(p=>!p.farm).length,farm:t.players.filter(p=>p.farm).length,
  bat:t.players.filter(p=>p.pos!=='投'&&!p.farm).length,pit:t.players.filter(p=>p.pos==='投'&&!p.farm).length,
  cap:t.stadium440.capacity,cash:t.econ.cash,salary:t.players.reduce((n,p)=>n+p.salary,0)}));
}
function validMajorRoster4238(w){
 try{
  const m=w?.majorRoster4238;
  if(w?.version!==1||m?.format!==1||m.stage!=='roster'||m.year!==w.year||!Number.isSafeInteger(w.year)||w.year<2027||w.day!==0||!Number.isInteger(w.club)||w.club<0||w.club>=30||w.clubLocked!==true||!Array.isArray(w.schedule)||w.schedule.length!==0||!Array.isArray(w.history)||w.history.length!==0||!Array.isArray(w.last)||w.last.length!==0||w.offStage||w.draft||w.threeLeague4223||w.expansionSave4111||w.testWorld4133||!validMajorLayout4237(w.teams,m.layout))return false;
  const index=majorPairPlan4237(w.teams,m.layout).index,ids=new Set(),objects=new Set(),validNum=v=>typeof v==='number'&&Number.isFinite(v);
  if(new Set(w.teams.map(t=>t.name)).size!==30)return false;
  for(const t of w.teams){
   const d=t.majorDistrict4238;
   if(d?.format!==1||d.district!==index[t.id].district||d.seasonGames!==162||!['w','l','d','rf','ra'].every(k=>t[k]===0)||!Array.isArray(t.players)||t.players.length!==60||!t.farmReady)return false;
   const first=t.players.filter(p=>!p.farm);
   if(first.length!==31||first.filter(p=>p.pos==='投').length!==13||!['捕','一','二','三','遊','左','中','右','外'].every(k=>first.some(p=>p.pos===k)&&t.players.some(p=>p.pos===k&&p.farm))||t.players.filter(p=>p.farm&&p.pos==='投').length!==11)return false;
   const numbers=new Set();
   for(const p of t.players){
    if(!p||objects.has(p)||ids.has(p.id)||!Number.isSafeInteger(p.id)||p.id<1||!Number.isInteger(p.number16)||p.number16<0||p.number16>99||numbers.has(p.number16)||typeof p.name!=='string'||!p.name||!Number.isInteger(p.age)||p.age<18||p.age>34||!['捕','一','二','三','遊','左','中','右','外','投'].includes(p.pos)||typeof p.farm!=='boolean'||!Array.isArray(p.a)||p.a.length!==(p.pos==='投'?7:8)||!p.a.every(v=>validNum(v)&&v>=1&&v<=100)||!p.dev||!p.extra||!p.farmStat||!statKeys.every(k=>p[k]===0)||!validNum(p.salary)||p.salary<0||p.contract!==1||p.service!==0||p.injury!==0)return false;
    ids.add(p.id);objects.add(p);numbers.add(p.number16);
   }
   const eligible=(list,n,isPitch)=>Array.isArray(list)&&list.length===n&&new Set(list).size===n&&list.every(id=>first.some(p=>p.id===id&&(p.pos==='投')===isPitch));
   if(!eligible(t.order,9,false)||!eligible(t.rotation,6,true)||!t.positions21||new Set(t.order.map(id=>t.positions21[id])).size!==9||!positions22.every(k=>t.order.some(id=>t.positions21[id]===k))||!t.order.some(id=>t.positions21[id]==='DH')||!t.order.every(id=>fit258(t.players.find(p=>p.id===id),t.positions21[id])))return false;
   const e=t.econ,park=t.stadium440,staff=t.staff16;
   if(!e||!validNum(e.cash)||e.cash!==250000||e.year!==w.year||!['income','cost','attendance','home'].every(k=>e[k]===0)||!e.facilities287||!Object.keys(facilityNames287).every(k=>Number.isInteger(e.facilities287[k])&&e.facilities287[k]>=1)||!e.wear4217||e.finance4217?.year!==w.year||!park||!validNum(park.capacity)||park.capacity<=0||!staff||!['manager','coach','scout'].every(k=>staff[k]&&validNum(staff[k].skill)&&validNum(staff[k].salary)&&staff[k].years>=1))return false;
  }
  return ids.size===1800&&Number.isSafeInteger(w.nextId)&&w.nextId===1801&&[...ids].every(id=>id<w.nextId);
 }catch(e){return false;}
}
function majorRosterAudit4238(world,club=0){
 const start=performance.now(),lines=['Ver.4.23.8 β メジャー版30球団・選手編成診断',world.year+'年 / '+world.day+'試合日 / 現役'+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.w,t.l,t.d,t.players.map(p=>[p.id,p.a,p.farm])]));
  const w=freshMajorRoster4238(club),rows=majorRosterSummary4238(w),ids=w.teams.flatMap(t=>t.players.map(p=>p.id));
  check(validMajorRoster4238(w)&&w.teams.length===30&&w.club===club&&w.teams[club].id===club,'30球団・6地区・担当球団');
  check(ids.length===1800&&new Set(ids).size===1800&&w.nextId===1801,'選手1800人・ID重複なし');
  check(rows.every(r=>r.n===60&&r.first===31&&r.farm===29&&r.bat===18&&r.pit===13),'全球団60人・一軍31人／二軍29人');
  check(w.teams.every(t=>t.players.every(p=>p.dev&&p.extra&&p.farmStat&&p.a.every(Number.isFinite)&&p.injury===0&&p.salary>0)),'能力・成長・守備適性・契約・初期成績');
  check(w.teams.every(t=>new Set(t.players.map(p=>p.number16)).size===60),'球団別背番号・重複なし');
  check(withTrial4113(w,()=>w.teams.every(t=>{
   const line=choose258(t,[],null,available(t)),rot=starters249(t);
   return line.length===9&&new Set(line.map(p=>p.id)).size===9&&line.every(p=>!p.farm&&p.pos!=='投')&&rot.length===6&&new Set(rot.map(p=>p.id)).size===6&&rot.every(p=>!p.farm&&p.pos==='投')&&line.every((p,i)=>fit258(p,plan258(t,null)[i]));
  })),'既存起用エンジン・打順9人・先発6人');
  check(rows.every(r=>r.cash===250000&&r.cap>0&&r.salary>0)&&w.teams.every(t=>t.staff16.manager&&t.staff16.coach&&t.staff16.scout&&Object.keys(t.econ.facilities287).length===6),'球団経営・球場・スタッフ・施設初期化');
  const raw=JSON.stringify(w),copy=JSON.parse(raw);
  check(validMajorRoster4238(copy)&&JSON.stringify(copy)===raw,'仮編成のJSON往復');
  const rejects=(obj,key,value)=>{const old=obj[key];obj[key]=value;try{return !validMajorRoster4238(copy);}finally{obj[key]=old;}};
  check(rejects(copy.teams[1].players[0],'id',copy.teams[0].players[0].id)&&rejects(copy.teams[0].players[1],'number16',copy.teams[0].players[0].number16)&&rejects(copy.teams[0],'rotation',Array(6).fill(copy.teams[0].rotation[0]))&&rejects(copy.teams[0].majorDistrict4238,'district',9)&&rejects(copy,'day',1)&&rejects(copy,'schedule',[[[0,1]]]),'不正ID・背番号・起用・地区・進行形式の拒否');
  check(!valid(w)&&!validExpansion4111(w)&&!validLiveThree4224(w)&&!validDistrictTrial4236(w)&&w.schedule.length===0,'旧保存形式・実試合から分離');
  check(refs.every((v,i)=>v===[world.teams,world.schedule,world.history,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.w,t.l,t.d,t.players.map(p=>[p.id,p.a,p.farm])])),'現役セーブ・選手能力・過年度の変更なし');
  lines.push('【メジャー版・仮編成】','担当：'+w.teams[club].name,'選手総数 1800人 / 一軍930人 / 二軍870人','球団別：保有 / 一軍 / 二軍 / 投手（一軍） / 新規資金（万円）');
  for(const r of rows.slice().sort((a,b)=>a.league-b.league||a.district-b.district||a.id-b.id))lines.push(['A','B'][r.league]+'リーグ '+['東','中','西'][r.district]+'地区 '+r.name+'：'+r.n+' / '+r.first+' / '+r.farm+' / '+r.pit+' / '+r.cash);
  lines.push('仮編成JSON '+raw.length.toLocaleString()+'文字','現役日程 '+world.schedule.length+'日：変更なし');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','仮生成・閲覧専用。新日程・実試合・保存・年度進行は未接続。成長・経営の長期バランスは未検証。');
 return lines.join('\n');
}
function showMajorRoster4238(){
 const o=$('majorRosterReport4238'),sel=$('majorRosterClub4238');if(!o||!s||!idle4113()||busy41113||checkpointBusy4117||timer4113!==null)return;
 o.value=majorRosterAudit4238(s,Number(sel?.value||0));
}
async function copyMajorRoster4238(){const o=$('majorRosterReport4238');if(!o.value)showMajorRoster4238();if(!o.value)return;try{await navigator.clipboard.writeText(o.value);}catch(e){o.focus();o.select();}}
const initMajorRoster4238=init;init=function(){
 initMajorRoster4238();if(document.querySelector('main').hidden)return;
 const sel=$('majorRosterClub4238');if(sel)sel.replaceChildren(...majorCandidates4237().teams.map(t=>new Option(t.name,t.id)));
};

// 4.23.9: diagnostics only. Keep the roster candidate unplayable and the
// live save's schedule untouched until PS and save integration.
function majorScheduleAudit4239(world){
 const start=performance.now(),lines=['Ver.4.23.9 β メジャー版30球団・162試合日程診断',world.year+'年 / '+world.day+'試合日 / 現役'+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.year,world.day,world.club],before=JSON.stringify(world.schedule);
  const {teams,layout}=majorCandidates4237(),year=Math.max(2027,world.year),genStart=performance.now(),r=majorSchedule4239(teams,layout,year),ms=performance.now()-genStart,a=r.audit;
  check(a.days===162&&a.games===2430&&r.mapped.every(d=>d.length===15&&new Set(d.flat()).size===30),'162日・毎日15試合・全30球団');
  check(r.counts.every(c=>c.district===52&&c.other===62&&c.inter===48),'同地区52・他地区62・交流戦48');
  check(r.counts.every(c=>c.home===81&&c.away===81&&c.homeDistrict===26&&c.homeOther===31&&c.homeInter===24),'全球団ホーム81・ビジター81／区分別も均等');
  check(a.crossDays===162&&a.crossOnlyDays===34&&a.crossGames===720&&a.minCross>=1,'奇数リーグ対策・毎日交流戦・年間720試合');
  const raw=JSON.stringify(r.mapped),restore=JSON.parse(raw);
  check(auditMajorSchedule4239(teams,layout,restore).audit.games===2430,'全相手の対戦数・ホーム偏差最大1・日程JSON復元');
  const bad=fn=>{const b=JSON.parse(raw);fn(b);try{auditMajorSchedule4239(teams,layout,b);return false;}catch(e){return true;}};
  check(bad(b=>b[0][1][0]=b[0][0][0])&&bad(b=>b[0][0][0]=30)&&bad(b=>b.pop())&&bad(b=>b[0][0].reverse()),'重複・不正ID・日数不足・ホーム偏りの拒否');
  const same=majorSchedule4239(teams,layout,year),next=majorSchedule4239(teams,layout,year+1);
  check(JSON.stringify(same.mapped)===raw&&JSON.stringify(next.mapped)!==raw&&next.audit.games===2430,'同年度の再生成一致・翌年度の日程変化');
  const swapped=JSON.parse(JSON.stringify(layout)),x=swapped.leagues[0].districts[0].clubs,y=swapped.leagues[0].districts[1].clubs;[x[0],y[0]]=[y[0],x[0]];
  check(validMajorLayout4237(teams,swapped)&&majorSchedule4239(teams,swapped,year).audit.games===2430,'地区入替後も球団ID対応・年間配分');
  // Simulate only W/L/D counters (no game RNG or player/finance mutations).
  const w=Array.from({length:30},()=>({w:0,l:0,d:0}));
  for(const [day,round] of r.mapped.entries())for(const [i,[h,v]] of round.entries()){
   if((day+i)%29===0){w[h].d++;w[v].d++;}else if((day+i)%2){w[h].w++;w[v].l++;}else{w[h].l++;w[v].w++;}
  }
  check(w.every(t=>t.w+t.l+t.d===162)&&w.reduce((n,t)=>n+t.w-t.l,0)===0,'仮162試合日の勝敗・引分集計');
  check([12,16,20].every(n=>{const c=expansionConfig490(n/2);return auditSchedule490(c,schedule491(c)).days===c.seasonGames;}),'日本版12・16・20球団の日程維持');
  check(refs.every((v,i)=>v===[world.teams,world.schedule,world.history,world.year,world.day,world.club][i])&&JSON.stringify(world.schedule)===before,'現役セーブ・過年度・日程の変更なし');
  lines.push('仮日程 '+year+'年度','年間全2430試合 / 交流戦720試合 / 全日交流戦あり（1〜15試合）','交流戦のみ34日 / ホーム・ビジター最長連続 '+a.maxHomeAwayRun+'日 / 同一相手最長連続 '+a.maxOpponentRun+'日','日程生成・内部照合 '+ms.toFixed(1)+'ms','【開幕5日・担当候補球団の仮日程】',...r.mapped.slice(0,5).map((d,i)=>{const g=d.find(p=>p.includes(0));return (i+1)+'日：'+teams[g[0]].name+' 対 '+teams[g[1]].name;}),'現役日程 '+world.schedule.length+'日：変更なし');
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','閲覧専用。実試合・保存・年度更新は未接続。162試合日は毎日全球団が出場するゲーム用日程（現実の休養日・連戦形式は未再現）。');
 return lines.join('\n');
}
function showMajorSchedule4239(){const o=$('majorScheduleReport4239');if(o&&s&&idle4113()&&!busy41113&&!checkpointBusy4117&&timer4113===null)o.value=majorScheduleAudit4239(s);}
async function copyMajorSchedule4239(){const o=$('majorScheduleReport4239');if(!o.value)showMajorSchedule4239();if(!o.value)return;try{await navigator.clipboard.writeText(o.value);}catch(e){o.focus();o.select();}}

// 4.23.10: major standings, district magic and league-local wildcard race.
// No connection to active saves or to the old three-league PS.
function majorRankCompare42310(teams,a,b){
 const x=teams[a],y=teams[b];
 return y.w*Math.max(1,x.w+x.l)-x.w*Math.max(1,y.w+y.l)||y.w-x.w||a-b;
}
function validateMajorRace42310(w,layout){
 if(!validMajorLayout4237(w?.teams,layout)||!Array.isArray(w.schedule)||w.schedule.length!==162||!Number.isInteger(w.day)||w.day<0||w.day>162||w.teams.some(t=>![t.w,t.l,t.d].every(v=>Number.isSafeInteger(v)&&v>=0)||t.w+t.l+t.d!==w.day))throw Error('メジャー地区・勝敗・日程異常');
}
function majorMagic42310(w,layout){validateMajorRace42310(w,layout);return districtMagicCore42310(w,layout);}
function majorStandings42310(w,layout,gapMode='lead'){
 validateMajorRace42310(w,layout);
 const t=w.teams,cmp=(a,b)=>majorRankCompare42310(t,a,b),magic=districtMagicCore42310(w,layout),groups=[],wildcards=[];
 const row=(id,rank,ref)=>({i:id,rank,name:t[id].name,w:t[id].w,l:t[id].l,d:t[id].d,rate:rate(t[id].w,t[id].w+t[id].l),gb:ref===null?null:(t[ref].w-t[id].w+t[id].l-t[ref].l)/2,color:color279(t[id],id)});
 for(const l of layout.leagues){
  const leaders=[],others=[];
  for(const d of l.districts){
   const ids=d.clubs.slice().sort(cmp);leaders.push(ids[0]);others.push(...ids.slice(1).map(id=>({id,district:d.district,districtRank:ids.indexOf(id)+1})));
   groups.push({league:l.league,district:d.district,rows:ids.map((id,k)=>({...row(id,k+1,k?ids[gapMode==='prev'?k-1:0]:null),champion:magic.out[id].magic===0,magic:magic.out[id].magic}))});
  }
  others.sort((a,b)=>cmp(a.id,b.id));const cutoff=others[2].id;
  wildcards.push({league:l.league,leaders:leaders.slice().sort(cmp),cutoff,rows:others.map((o,k)=>({...row(o.id,k+1,k<3?null:cutoff),district:o.district,districtRank:o.districtRank,inRange:k<3,qualified:k<3&&w.day===162}))});
 }
 return {groups,wildcards,magic,complete:w.day===162};
}
function majorSeeds42310(w,layout){
 if(w.day!==162)throw Error('公式戦終了後のみ出場確定');
 const q=majorStandings42310(w,layout);
 if(q.groups.some(g=>!g.rows[0].champion))throw Error('地区優勝未確定');
 return q.wildcards.map(g=>({league:g.league,champions:g.leaders.slice(),wildcards:g.rows.slice(0,3).map(r=>r.i),seeds:[...g.leaders,...g.rows.slice(0,3).map(r=>r.i)]}));
}
function majorRaceFixture42310(year,day,profile=1,club=0){
 if(!Number.isInteger(day)||day<0||day>162||![0,1].includes(profile)||!Number.isInteger(club)||club<0||club>=30)throw Error('仮表示選択異常');
 const {teams,layout}=majorCandidates4237(),schedule=majorSchedule4239(teams,layout,year).mapped;
 const w={year,day:0,club,teams:teams.map(t=>({...t,w:0,l:0,d:0})),schedule};
 const leaders=new Set(layout.leagues.flatMap(l=>l.districts.map(d=>d.clubs[0])));
 while(w.day<day)magicTrialDay4220(w,profile,leaders);
 return {w,layout};
}
function majorStandingsHTML42310(w,layout,gapMode='lead'){
 const q=majorStandings42310(w,layout,gapMode),e=escape252,league=i=>['A','B'][i]+'リーグ',district=i=>['東','中','西'][i]+'地区';
 const name=r=>'<td class="majorClub42310" style="--district-club-color:'+r.color+'">'+r.rank+' '+e(r.name)+'</td>';
 const record=r=>'<td>'+r.w+'</td><td>'+r.l+'</td><td>'+r.d+'</td><td>'+r.rate+'</td>';
 const header=(extra)=>'<tr><th scope="col">球団</th><th scope="col">勝</th><th scope="col">敗</th><th scope="col">分</th><th scope="col">勝率</th>'+extra+'</tr>';
 const parts=['<p><b>'+w.year+'年・'+w.day+' / 162試合日（仮成績）</b>　残り '+(162-w.day)+'試合</p>'];
 for(let l=0;l<2;l++){
  parts.push('<h3>'+league(l)+'</h3>');
  for(const g of q.groups.filter(g=>g.league===l)){
   parts.push('<h4>'+district(g.district)+'</h4><div class="scroll"><table class="majorDistrictTable42310" aria-label="'+league(l)+' '+district(g.district)+'順位">'+header('<th scope="col">ゲーム差</th>')+g.rows.map(r=>'<tr class="'+(r.i===w.club?'own':'')+'">'+name(r)+record(r)+'<td>'+districtGapHTML4233(r,q.magic)+'</td></tr>').join('')+'</table></div>');
  }
  const wc=q.wildcards[l];
  parts.push('<h4>ワイルドカード（3枠）</h4><p><small>各地区の現在1位を除外。'+(w.day===0?'開幕前の仮順位です。':q.complete?'出場確定6球団のうちWC3球団。':'上位3球団は現在の出場圏内。')+'</small></p><div class="scroll"><table class="majorWCTable42310" aria-label="'+league(l)+' ワイルドカード順位">'+header('<th scope="col">地区</th><th scope="col">WC3位との差</th><th scope="col">出場圏</th>')+wc.rows.map(r=>'<tr class="'+(r.i===w.club?'own ':'')+(r.inRange&&w.day>0?'majorWCIn42310':'')+'">'+name(r)+record(r)+'<td>'+district(r.district)+' '+r.districtRank+'位</td><td>'+(r.gb===null?'—':r.gb.toFixed(1))+'</td><td>'+(r.inRange&&w.day>0?'<strong class="majorWCMark42310">'+(r.qualified?'WC確定':'WC圏内')+'</strong>':'—')+'</td></tr>').join('')+'</table></div>');
 }
 return parts.join('');
}
function majorRaceAudit42310(world){
 const start=performance.now(),lines=['Ver.4.23.10 β メジャー版地区順位・優勝・WC診断',world.year+'年 / '+world.day+'試合日 / 現役'+world.teams.length+'球団'];
 const check=(v,k)=>{lines.push(k+'：'+(v?'正常':'要確認'));if(!v)throw Error(k);};
 try{
  const refs=[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club],before=JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d]));
  const year=Math.max(2027,world.year),{teams,layout}=majorCandidates4237(),schedule=majorSchedule4239(teams,layout,year).mapped,groups=layout.leagues.flatMap(l=>l.districts),leaders=new Set(groups.map(d=>d.clubs[0]));
  let rankOK=true,remaining=true,unique=true,threshold=true,monotone=true,exact=true,self=true,bound=true,wcOK=true,final=true,seedOK=true,isolated=true,checks=0,branches=0,above=0,visible=0,champs=0,wcs=0,draws=0;
  const compare=(w,a,b)=>pct(w.teams[b])-pct(w.teams[a])||w.teams[b].w-w.teams[a].w||a-b;
  for(const profile of [0,1]){
   const w={year,day:0,club:0,teams:teams.map(t=>({...t,w:0,l:0,d:0})),schedule},clinched=new Set();
   while(true){
    const q=majorStandings42310(w,layout),m=q.magic;checks++;
    rankOK&&=q.groups.length===6&&new Set(q.groups.flatMap(g=>g.rows.map(r=>r.i))).size===30&&q.groups.every(g=>g.rows.length===5&&g.rows.every((r,j)=>r.rank===j+1&&r.w===w.teams[r.i].w&&r.l===w.teams[r.i].l&&r.d===w.teams[r.i].d&&(j===0||compare(w,g.rows[j-1].i,r.i)<=0)));
    remaining&&=m.rem.every((r,i)=>r+w.teams[i].w+w.teams[i].l+w.teams[i].d===162)&&w.teams.reduce((n,t)=>n+t.w-t.l,0)===0;
    for(const d of groups){
     const marked=d.clubs.filter(i=>m.out[i].magic!==null);
     unique&&=marked.length<=1&&marked.every(i=>m.out[i].self);
     for(const i of d.clubs){
      const v=m.out[i].magic,shown=visibleMagic4215(v);
      if(v!==null&&v>=30)above++;if(shown!==null&&shown>0)visible++;
      threshold&&=(v===null||v>=30?shown===null:shown===v);
      monotone&&=!clinched.has(i)||v===0;if(v===0)clinched.add(i);
      if(w.day>=160){
       const trials=d.clubs.filter(j=>j!==i).map(j=>magicPairTrial4220(w,i,j,v));
       branches+=trials.reduce((sum,p)=>sum+p.outcomes,0);
       exact&&=(v===0)===trials.every(p=>p.guaranteed);self&&=m.out[i].self===trials.every(p=>p.self);bound&&=trials.every(p=>p.magicSafe);
      }
     }
    }
    for(const l of layout.leagues){
     const g=q.wildcards[l.league],expectedLeaders=l.districts.map(d=>d.clubs.slice().sort((a,b)=>compare(w,a,b))[0]),expected=l.districts.flatMap(d=>d.clubs).filter(i=>!expectedLeaders.includes(i)).sort((a,b)=>compare(w,a,b));
     wcOK&&=g.rows.length===12&&g.rows.every((r,i)=>r.i===expected[i]&&r.districtRank>=2&&r.rank===i+1&&r.inRange===(i<3)&&r.qualified===(i<3&&w.day===162))&&g.rows.filter(r=>r.inRange).length===3&&g.cutoff===expected[2];
    }
    if(w.day===147){
     const d=groups[0],changed={...w,teams:w.teams.map(t=>d.clubs.includes(t.id)?t:{...t,w:t.w+t.l,l:0})},m2=majorMagic42310(changed,layout);
     const cross={...w,teams:w.teams.map(t=>t.league===0?t:{...t,w:t.w+t.l,l:0})};
     isolated&&=d.clubs.every(id=>JSON.stringify(m.out[id])===JSON.stringify(m2.out[id]))&&JSON.stringify(q.wildcards[0])===JSON.stringify(majorStandings42310(cross,layout).wildcards[0]);
    }
    if(w.day===162){
     const p=majorSeeds42310(w,layout);champs+=q.groups.filter(g=>g.rows[0].champion).length;wcs+=q.wildcards.flatMap(g=>g.rows.filter(r=>r.qualified)).length;
     final&&=q.groups.every(g=>g.rows[0].champion&&g.rows.slice(1).every(r=>!r.champion));
     seedOK&&=p.length===2&&p.every(g=>g.champions.length===3&&g.wildcards.length===3&&g.seeds.length===6&&new Set(g.seeds).size===6&&g.seeds.every(i=>w.teams[i].league===g.league)&&g.seeds.slice(0,3).every((x,i)=>x===g.champions[i]));
     draws+=w.teams.reduce((n,t)=>n+t.d,0)/2;break;
    }
    magicTrialDay4220(w,profile,leaders);
   }
  }
  check(rankOK,'6地区・全球団順位・勝敗・勝率順');
  check(remaining,'残試合・勝敗・引分整合性');
  check(unique&&threshold&&above>0&&visible>0,'地区マジック最大1球団・M30以上非表示');
  check(monotone&&exact&&self&&bound,'優勝不可逆・終盤全分岐・自力優勝・マジック安全性');
  check(isolated,'地区優勝・リーグ別WCの独立性');
  check(wcOK,'各リーグ地区2位以下12球団のみ・WC上位3枠');
  check(final&&champs===12&&wcs===12&&seedOK,'162試合終了時の地区優勝6・WC6・シード確定');
  const fixture=majorRaceFixture42310(year,162,1),tie=fixture.w;
  tie.teams.forEach(t=>Object.assign(t,{w:70,l:70,d:22}));
  const equal=majorStandings42310(tie,layout);
  check(equal.groups.every(g=>g.rows[0].i===Math.min(...g.rows.map(r=>r.i)))&&equal.wildcards.every(g=>g.rows.every((r,i)=>i===0||g.rows[i-1].i<r.i)),'同勝率・同勝数の球団ID順');
  const high=groups[0].clubs.at(-1);Object.assign(tie.teams[high],{w:72,l:72,d:18});
  check(majorStandings42310(tie,layout).groups[0].rows[0].i===high&&majorStandings42310(tie,layout).wildcards[0].rows.every(r=>r.i!==high),'同勝率は勝数優先・地区首位入替でWC除外');
  // A Wild Card with a better record than a different division champion
  // must still be seeded after ALL three division winners.
  const d0=groups[0].clubs;
  tie.teams.forEach(t=>Object.assign(t,{w:70,l:70,d:22}));
  Object.assign(tie.teams[d0[0]],{w:100,l:60,d:2});
  Object.assign(tie.teams[d0[1]],{w:90,l:70,d:2});
  const pts=majorSeeds42310(tie,layout)[0];
  check(pts.wildcards[0]===d0[1]&&pts.seeds[3]===d0[1]&&pts.champions.includes(d0[0])&&pts.champions.some(i=>majorRankCompare42310(tie.teams,d0[1],i)<0),'地区優勝優先シード（WCが高勝率でも優先）');
  const early=majorRaceFixture42310(year,81,1);let rejected=false;try{majorSeeds42310(early.w,early.layout)}catch(e){rejected=true;}
  const lead=majorStandings42310(early.w,early.layout,'lead'),prev=majorStandings42310(early.w,early.layout,'prev');
  const gap=(x,y)=>(x.w-y.w+y.l-x.l)/2;
  check(lead.groups.every((g,k)=>g.rows.every((r,i)=>i===0?r.gb===null:r.gb===gap(g.rows[0],r)&&prev.groups[k].rows[i].gb===gap(g.rows[i-1],r)))&&lead.wildcards.every(g=>g.rows.every((r,i)=>i<3?r.gb===null:r.gb===gap(g.rows[2],r))),'地区首位差・直上差・WC3位との差');
  const html=majorStandingsHTML42310(early.w,early.layout),escaped={...early.w,teams:early.w.teams.map((t,i)=>i===0?{...t,name:'<script>危険</script>'}:t)},safe=majorStandingsHTML42310(escaped,early.layout);
  check(rejected&&(html.match(/class="majorDistrictTable42310"/g)||[]).length===6&&(html.match(/class="majorWCTable42310"/g)||[]).length===2&&(html.match(/WC圏内<\/strong>/g)||[]).length===6&&html.includes('class="own')&&safe.includes('&lt;script&gt;')&&!safe.includes('<script>'),'順位表8枚・自球団・WC圏強調・安全表示・途中の確定拒否');
  check(refs.every((v,i)=>v===[world.teams,world.schedule,world.history,world.magic320,world.cs330,world.year,world.day,world.club][i])&&before===JSON.stringify(world.teams.map(t=>[t.name,t.league,t.w,t.l,t.d])),'現役セーブ・正式優勝・PS・過年度の変更なし');
  lines.push('独走・接戦型 '+checks+'日分 / 終盤全分岐 '+branches.toLocaleString()+'件 / 仮引分 '+draws+'試合','M30以上 '+above+'件 / M1〜29 '+visible+'件','【接戦型・162試合終了の仮出場球団】');
  const last=majorRaceFixture42310(year,162,1),p=majorSeeds42310(last.w,last.layout);
  for(const g of p)lines.push(['A','B'][g.league]+'リーグ 地区優勝：'+g.champions.map(i=>last.w.teams[i].name).join(' / '),['A','B'][g.league]+'リーグ WC：'+g.wildcards.map(i=>last.w.teams[i].name).join(' / '));
 }catch(e){lines.push('診断停止：'+e.message);}
 lines.push('診断処理 '+(performance.now()-start).toFixed(1)+'ms','仮成績・閲覧専用。WC圏内は暫定、出場確定は162試合終了時。実試合・新PS・保存未接続。');
 return lines.join('\n');
}
function showMajorRace42310(){const o=$('majorRaceReport42310');if(o&&s&&idle4113()&&!busy41113&&!checkpointBusy4117&&timer4113===null)o.value=majorRaceAudit42310(s);}
async function copyMajorRace42310(){const o=$('majorRaceReport42310');if(!o.value)showMajorRace42310();if(!o.value)return;try{await navigator.clipboard.writeText(o.value);}catch(e){o.focus();o.select();}}
function showMajorPreview42310(){
 const host=$('majorRaceTables42310');if(!host||!s||!idle4113())return;
 try{
  const day=Number($('majorRaceDay42310').value),club=Number($('majorRaceClub42310').value),profile=Number($('majorRaceProfile42310').value),gap=$('majorRaceGap42310').value;
  const {w,layout}=majorRaceFixture42310(Math.max(2027,s.year),day,profile,club);host.innerHTML=majorStandingsHTML42310(w,layout,gap);
 }catch(e){host.textContent='仮順位表示停止：'+e.message;}
}
const initMajorRace42310=init;init=function(){initMajorRace42310();if(document.querySelector('main').hidden)return;const select=$('majorRaceClub42310');if(select)select.replaceChildren(...majorCandidates4237().teams.map(t=>new Option(t.name,t.id)));};
start3013();
