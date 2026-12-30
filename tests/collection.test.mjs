import test from 'node:test';
import assert from 'node:assert/strict';
import {filter,readRoute,routeHref,safeLink} from '../component/view.mjs';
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
