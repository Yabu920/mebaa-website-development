import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeAngle, projectGlobe, globePaths, ETHIOPIA, LAND_POINTS, shouldAnimateVisual } from '../lib/spatial-visuals.ts'
test('globe projection has correct center, horizon and hidden hemisphere',()=>{
  const center=projectGlobe(40,12,40,12)
  assert.ok(Math.abs(center.x-180)<1e-8 && Math.abs(center.y-180)<1e-8)
  assert.equal(projectGlobe(220,-12,40,12).visible,false)
  assert.equal(projectGlobe(ETHIOPIA.lon,ETHIOPIA.lat,25).visible,true)
  for(const angle of [0,90,180,270,359]) {
    const paths=globePaths(angle)
    assert.ok(paths.landPath.length>0 && paths.gridPath.length>0)
    assert.ok(!/NaN|Infinity/.test(paths.landPath+paths.gridPath))
  }
  assert.ok(LAND_POINTS.length>100)
})
test('rotation wraps and motion requires visibility and user permission',()=>{
  assert.equal(normalizeAngle(-30),330)
  assert.equal(normalizeAngle(390),30)
  assert.equal(shouldAnimateVisual(true,true,false,false),true)
  assert.equal(shouldAnimateVisual(false,true,false,false),false)
  assert.equal(shouldAnimateVisual(true,false,false,false),false)
  assert.equal(shouldAnimateVisual(true,true,true,false),false)
  assert.equal(shouldAnimateVisual(true,true,false,true),false)
})
