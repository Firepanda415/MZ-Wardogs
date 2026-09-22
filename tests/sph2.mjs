import assert from 'node:assert/strict';
import {sph2Scale,sph2Range,sph2Mils,sph2Stops,weapons,solution} from '../core.mjs';

assert.equal(sph2Scale.length,139);
// Separate screenshot checks include both sides of the peak and both stops.
for(const [mil,range] of [[20,1186],[30,1236],[40,1287],[120,1669],[240,2111],[420,2501],[600,2629],[610,2630],[620,2629],[630,2629],[810,2501],[1000,2147],[1300,1165],[1390,780],[1400,735]])assert.equal(sph2Range(mil),range);
assert.deepEqual(sph2Mils(2501),[420,810]);
assert.deepEqual(sph2Mils(2630),[610]);
assert.deepEqual(sph2Mils(2629),[600,620]);
assert.deepEqual(sph2Mils(2629.5),[605,615]);
assert.deepEqual(sph2Mils(780),[1390]);
assert.deepEqual(sph2Mils(735),[]);
assert.deepEqual(sph2Mils(1186),[1294.878048780488]);
assert.equal(sph2Mils(1261).length,1);
assert.equal(sph2Mils(1262).length,2);
assert(Math.abs(sph2Range(sph2Stops.max)-752.04545454545)<1e-8);
assert(Math.abs(sph2Range(sph2Stops.min)-1261.113636363636)<1e-8);
assert(Math.abs(sph2Mils(weapons.sph2.min)[0]-sph2Stops.max)<1e-8);
assert(Math.abs(sph2Mils(sph2Range(sph2Stops.min))[0]-sph2Stops.min)<1e-8);
for(const bad of [NaN,Infinity,-Infinity,'2500',null,0,752,2630.01])assert.deepEqual(sph2Mils(bad),[]);
for(const bad of [NaN,Infinity,19.99,1400.01,null,'610'])assert.equal(sph2Range(bad),null);
for(let distance=753;distance<=2630;distance+=.25){
  const mils=sph2Mils(distance);
  assert.equal(mils.length,distance===2630||distance<sph2Range(sph2Stops.min)?1:2);
  assert(mils.every((mil,i)=>mil>=sph2Stops.min&&mil<=sph2Stops.max&&(!i||mil>mils[i-1])));
  for(const mil of mils)assert(Math.abs(sph2Range(mil)-distance)<1e-8);
}
for(const [distance,status] of [[752,'near'],[753,'in'],[1261,'in'],[2630,'in'],[2631,'far']])assert.equal(solution({x:100,y:60},{x:100,y:60+distance/100},weapons.sph2).status,status);
console.log('PASS: SPH-2 screenshot anchors, mechanical stops, both branches, plateau, peak, range status and inverse sweep.');
