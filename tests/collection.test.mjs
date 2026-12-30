import test from 'node:test';
import assert from 'node:assert/strict';
import {filter,readRoute,routeHref,safeLink,groupIndex,dated,monthShift} from '../component/view.mjs';
const id='f7a15410-780a-4d7d-907d-b547b819cbe9';
const items=[{title:'电影',kind:'film',day:'2026-02-02',dates:['2026-02-02','2020-12-25'],memberships:[[id,3]],reviewed:true},
 {title:'Disk',kind:'music',memberships:[[id,1]],dates:[]}, {title:'Echo',kind:'film',day:'2026-01-06',dates:['2026-01-06']}];
test('works are distinct from dated visits and ranked-only entries',()=>{
 assert.equal(filter(items,{}).length,3);
 assert.deepEqual(filter(items,{list:id}).map(x=>x.title),['Disk','电影']);
 assert.deepEqual(filter(items,{year:'2020'}).map(x=>x.title),['电影']);
 assert.equal(filter(items,{reviews:true}).length,1);
 assert.deepEqual(filter(items,{q:'disk'}).map(x=>x.title),['Disk']);
 assert.deepEqual(filter(items,{events:true}).map(x=>x.day),['2026-02-02','2026-01-06','2020-12-25']);
 assert.equal(filter(items,{kind:'film',events:true,year:'2026'}).length,2);
});
test('shareable navigation is bounded, URL-encoded and external links are HTTPS only',()=>{
 const url=routeHref({library:true,kind:'音乐 & 游戏',page:4,item:id});
 const s=readRoute(url); assert.equal(s.item,id);assert.equal(s.page,4);assert.equal(s.kind,'音乐 & 游戏');assert.ok(s.library);
 assert.equal(readRoute('?item=../hello&page=-3').page,1);
 assert.ok(!readRoute('?item=../hello').item);
 assert.equal(safeLink('javascript:alert(1)'),null); assert.equal(safeLink('//other.site'),null);
 assert.equal(safeLink('https://example.org/a'),'https://example.org/a');
});
test('more than three lists, duplicate titles, member and category search',()=>{
 const groups=Array.from({length:17},(_,i)=>({title:'同名',total:1,id:id.slice(0,-2)+String(i).padStart(2,'0')}));
 const works=groups.map((g,i)=>({kind:i?'film':'book',label:'x',title:'Movie '+i,memberships:[[g.id,1]]}));
 const all=groupIndex(groups,works);
 assert.equal(all.length,17);assert.equal(new Set(all.map(g=>g.id)).size,17);
 assert.match(all[13].search,/movie 13/);assert.deepEqual(all[0].kinds,['book']);
 assert.deepEqual(groupIndex([],[]),[]);
});
test('directory links, calendar bounds and ordered visits',()=>{
 const s=readRoute(routeHref({view:'lists',page:3,q:'电影 & 读书'}));
 assert.ok(s.library);assert.equal(s.view,'lists');assert.equal(s.page,3);assert.equal(s.q,'电影 & 读书');
 assert.equal(readRoute('?view=unknown').view,'');
 assert.equal(monthShift('2026-01',-1),'2025-12');assert.equal(monthShift('2024-12',1),'2025-01');
 assert.deepEqual(dated(items,'poster').map(i=>i.day),['2026-02-02','2026-01-06','2020-12-25']);
 assert.equal(dated([{kind:'project',day:'2025-12-01'},{kind:'repository',day:'2025-12-01'}],'project').length,1);
});
