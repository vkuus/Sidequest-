/* SIDEQUEST 0.3.1a — local persistence; no network access. */
(function(root){
'use strict';
const key='sidequest02', types=['Квест','Идея','Событие','Воспоминание','Место','Знание','Расход','Самочувствие','Проект'];
const fresh=()=>({items:[],cycle:[],profile:{name:'Виктория'}});
const clone=x=>JSON.parse(JSON.stringify(x));
function date(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s}
function validate(s){if(!s||!Array.isArray(s.items)||!Array.isArray(s.cycle)||!s.profile||typeof s.profile.name!=='string')throw Error('Неверная структура записей');const ids=new Set();for(const x of s.items){if(!x||typeof x.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(x.id)||ids.has(x.id)||!types.includes(x.type)||typeof x.title!=='string'||!date(x.date)||typeof x.note!=='string'||typeof x.done!=='boolean')throw Error('Некорректная запись');ids.add(x.id);if(x.type==='Место'&&(!Number.isFinite(x.lat)||!Number.isFinite(x.lon)||Math.abs(x.lat)>90||Math.abs(x.lon)>180))throw Error('Некорректные координаты');}if(!s.cycle.every(date))throw Error('Некорректные даты цикла');return clone(s)}
function create(storage){let current=fresh(),blocked=false;try{const raw=storage.getItem(key);if(raw!==null)current=validate(JSON.parse(raw))}catch(e){blocked=true}return {get blocked(){return blocked},read:()=>clone(current),commit(s){if(blocked)throw Error('Исходные данные недоступны или повреждены. Запись заблокирована.');const next=validate(s);storage.setItem(key,JSON.stringify(next));current=next;return clone(current)},validate}}
root.SQStorage={create,validate,clone};if(typeof module!=='undefined')module.exports=root.SQStorage;
})(globalThis);
