import {uid} from './database.js';
export function balances(s){const b=[...s.initial];for(const t of s.transactions){b[t.wallet]+=t.type==='transfer'?-t.amount:t.amount;if(t.type==='transfer')b[t.to]+=t.amount}return b}
export function add(s,t){const item={id:uid(),...t};s.transactions.push(item);s.undo=item.id;return item}
export function totals(ts){return {income:ts.filter(t=>t.type==='income').reduce((a,t)=>a+t.amount,0),expense:-ts.filter(t=>t.type==='expense').reduce((a,t)=>a+t.amount,0),adjust:ts.filter(t=>t.type==='adjust').reduce((a,t)=>a+t.amount,0)}}
