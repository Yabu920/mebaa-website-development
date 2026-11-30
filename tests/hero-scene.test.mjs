import assert from 'node:assert/strict'
import test from 'node:test'
import { createHeroGeometry } from '../lib/hero-scene.ts'
test('procedural hero meshes contain finite position, normal, color and material vertices',()=>{
  const geometry=createHeroGeometry()
  assert.deepEqual(Object.keys(geometry),['platter','bean','pepper','herb','grain'])
  for(const mesh of Object.values(geometry)){
    assert.ok(mesh.length>0 && mesh.length%30===0)
    assert.ok(mesh.every(Number.isFinite))
    for(let i=0;i<mesh.length;i+=10)assert.ok(mesh[i+9]>=1&&mesh[i+9]<=4)
  }
  assert.ok(geometry.platter.length>geometry.pepper.length)
})
