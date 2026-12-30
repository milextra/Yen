import {wallets} from './database.js';
export function download(name,content,type){const u=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
export function backup(s){download('yen-wallet-backup.json',JSON.stringify(s,null,2),'application/json')}
export function csv(ts){const q=v=>'"'+String(v??'').replaceAll('"','""')+'"';return '\ufeff'+[['날짜','유형','이용 내역','금액(엔)','지갑','이동 대상','고정지출 ID'],...ts.map(t=>[t.date,t.type,t.memo,t.amount,wallets[t.wallet],wallets[t.to]||'',t.occurrence||''])].map(r=>r.map(q).join(',')).join('\r\n')}
