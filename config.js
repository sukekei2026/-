const leagueConfig = Object.freeze({leagueCount:2, teamsPerLeague:6, leagueGamesPerOpponent:25, interleagueGamesPerOpponent:3, interleagueStart:45, seasonGames:143, teamNames:Object.freeze(['北都フォックス','青嶺ホークス','東湾セイルズ','中央ライノス','白峰ウルブズ','海峡ドルフィンズ','西都フェニックス','緑川ベアーズ','南海シャークス','山陽ファルコンズ','星浜コメッツ','紅葉スタッグス'])});
const names=leagueConfig.teamNames.slice();
const leagueOf=index=>Math.floor(index/leagueConfig.teamsPerLeague);

const leagueIndices=()=>Array.from({length:leagueConfig.leagueCount},(_,i)=>i);
const leagueLabel=i=>["東","西","中央"][i]??String(i+1);
