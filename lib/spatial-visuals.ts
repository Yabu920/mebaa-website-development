export const ETHIOPIA = { lat: 9, lon: 40 } as const
export const DEFAULT_GLOBE_ANGLE = 25
export const CARTON_DEFAULT_ANGLE = 32
export const normalizeAngle = (angle: number) => ((angle % 360) + 360) % 360
export const shouldAnimateVisual = (visible: boolean, tabVisible: boolean, reducedMotion: boolean, userPaused: boolean) =>
  visible && tabVisible && !reducedMotion && !userPaused

type Geo = readonly [number, number] // longitude, latitude
// Original simplified geographic silhouettes; not political boundaries or navigation data.
const continents: readonly (readonly Geo[])[] = [
  [[-168,65],[-145,72],[-110,73],[-82,66],[-60,51],[-53,47],[-81,26],[-97,19],[-83,9],[-92,9],[-106,23],[-119,33],[-129,50],[-153,58]],
  [[-81,12],[-64,11],[-50,2],[-35,-8],[-40,-23],[-54,-35],[-69,-55],[-76,-35],[-80,-10]],
  [[-56,60],[-48,83],[-20,80],[-19,67],[-42,59]],
  [[-17,35],[10,37],[32,31],[51,12],[42,-12],[31,-29],[19,-35],[11,-31],[1,-16],[-13,5],[-17,15]],
  [[-10,36],[-11,57],[5,70],[28,72],[43,65],[60,73],[110,76],[152,70],[179,60],[160,51],[145,42],[130,36],[122,21],[105,8],[100,15],[80,8],[68,24],[52,26],[43,39],[32,43],[21,37],[5,43]],
  [[112,-11],[129,-10],[145,-16],[153,-28],[146,-39],[126,-34],[114,-28]],
  [[95,4],[119,2],[141,-8],[129,-9],[114,-8],[103,-5]],
  [[47,-12],[50,-16],[46,-26],[43,-19]],
  [[130,32],[143,44],[145,43],[138,34]],
  [[166,-34],[178,-38],[174,-47],[168,-45]],
]
function inside(lon: number, lat: number, shape: readonly Geo[]) {
  let found = false
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
    const [x,y]=shape[i], [X,Y]=shape[j]
    if ((y>lat)!==(Y>lat) && lon<(X-x)*(lat-y)/(Y-y)+x) found=!found
  }
  return found
}
export const LAND_POINTS: readonly Geo[] = (() => {
  const points: Geo[] = []
  for(let lat=-56;lat<=82;lat+=4) {
    const step=4/Math.max(.4,Math.cos(lat*Math.PI/180))
    for(let lon=-180;lon<180;lon+=step) if(continents.some(shape=>inside(lon,lat,shape))) points.push([lon,lat])
  }
  return points
})()
export function projectGlobe(lon: number, lat: number, centerLon: number, centerLat = 12) {
  const rad = Math.PI/180, p=lat*rad, l=(lon-centerLon)*rad, c=centerLat*rad
  const x=Math.cos(p)*Math.sin(l)
  const y=Math.cos(c)*Math.sin(p)-Math.sin(c)*Math.cos(p)*Math.cos(l)
  const z=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l)
  return { x: 180+142*x, y: 180-142*y, depth:z, visible:z>=0 }
}
export function globePaths(angle: number) {
  const land=LAND_POINTS.map(([lon,lat])=>projectGlobe(lon,lat,angle)).filter(p=>p.depth>.015)
  const landPath=land.map(p=>`M${p.x.toFixed(2)} ${p.y.toFixed(2)}h.01`).join('')
  const line=(points:Geo[])=>{
    let previous=false
    return points.map(([lon,lat])=>{
      const p=projectGlobe(lon,lat,angle)
      if(!p.visible){previous=false;return ''}
      const command=previous?'L':'M';previous=true
      return `${command}${p.x.toFixed(2)} ${p.y.toFixed(2)}`
    }).join('')
  }
  const parallels=Array.from({length:5},(_,i)=>line(Array.from({length:145},(_,j)=>[-180+j*2.5,-60+i*30])))
  const meridians=Array.from({length:12},(_,i)=>line(Array.from({length:73},(_,j)=>[-180+i*30,-90+j*2.5])))
  return {landPath,gridPath:[...parallels,...meridians].join('')}
}
