import { BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Vector3, CatmullRomCurve3 } from 'three';
import { definePalette } from '../hero/palette.js';
import { drawing, sample, tau } from '../hero/draw.js';
const light=definePalette({
  line:'#ffffff',lineDim:'#e0f6ec',face:'#0c2629',faceRim:'#24474a',warm:'#ff6b36',warmHot:'#ffbb81',water:'#8fd2d6',
  skyBase:'#b4b1c6',skyBand:'#ece5e4',glow:'#ffd0bb',glowDir:[-.9,.03,.35],glowPower:.28,
  groundNear:'#8b87a0',groundFar:'#c3bcc8',contact:'#2a2130',groundLightSide:.35,shadowColor:[.055,.042,.062],shadowAlpha:0.0,
  gridColor:'#fff',gridOpacity:0,clear:'#b4b1c6',exposure:1,bloom:{strength:.37,radius:.24,threshold:.74},grade:{vignette:.06,grain:.004},
});
const dark=definePalette({
  ...light,face:'#0f383b',faceRim:'#4a8285',lineDim:'#e1f4ee',warm:'#ff8154',warmHot:'#ffaa70',water:'#84ccd2',
  skyBase:'#191c28',skyBand:'#2f3141',glow:'#d68f78',glowPower:.39,groundNear:'#22242f',groundFar:'#2d2f3c',contact:'#080610',
  shadowColor:[.007,.005,.011],shadowAlpha:.62,clear:'#191c28',bloom:{strength:.44,radius:.25,threshold:.70},grade:{vignette:.11,grain:.004},
});
const coords = [-11,-5.4,0,5.4,11];
const folds = [-1.7,1.65,-1.75,1.75,-1.25];
const outerTop=[5.1,5.3,5.25,5.16,5.26];
const outerBottom=[-5.08,-5.35,-5.18,-5.22,-5.06];
function mapProjection(x,y,raise=0) {
  let i=0;
  while(i<coords.length-2&&x>coords[i+1]) i++;
  const t=(x-coords[i])/(coords[i+1]-coords[i]);
  return [x,y+.23*x/11,folds[i]*(1-t)+folds[i+1]*t+.061*y+raise];
}
const path=(points,count=130)=>{
  const curve=new CatmullRomCurve3(points.map(([x,y])=>new Vector3(x,y,0)));
  return sample(count,t=>{const q=curve.getPoint(t);return [q.x,q.y];});
};
function paperGeometry(corners,front=true) {
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(corners.flat(),3));
  g.setIndex(front?[0,1,2,0,2,3]:[0,2,1,0,3,2]);
  g.computeVertexNormals();return g;
}
function contactShadow(p, { w, h, x = 0, z = 0, alpha = .4, color = '#2a2237' }) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.38, 'rgba(255,255,255,.82)');
  g.addColorStop(.70, 'rgba(255,255,255,.34)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new CanvasTexture(cv);
  tex.needsUpdate = true;
  const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({
    map: tex, color: new Color(color), transparent: true, opacity: alpha,
    depthWrite: false, side: 2,
  }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.02, z);
  m.renderOrder = -3;
  return m;
}
function makeMap(p) {
  const d=drawing();
  d.root.add(contactShadow(p,{w:12,h:5.6,z:3.4,x:1.6,alpha:.66,color:'#241c30'}));
  const paper=new Group(); d.root.add(paper);
  paper.position.set(0,1.55,0);
  paper.rotation.set(-.92,-.22,-.075);
  const corners=coords.map((x,i)=>[mapProjection(x,outerBottom[i]),mapProjection(x,outerTop[i])]);
  const foldSequence=[1,2,0,3];
  for(const [j,i] of foldSequence.entries()) {
    const [bl,tl]=corners[i], [br,tr]=corners[i+1];
    const panel=[bl,br,tr,tl];
    d.face(paper,paperGeometry(panel),{from:.08+j*.057,to:.30+j*.07,base:p.face,rim:p.faceRim, key:[-.3,.36,.75],order:3});
    const back=panel.map(([x,y,z])=>[x,y,z-.24]);
    d.face(paper,paperGeometry(back,false),{from:.08+j*.057,to:.30+j*.07,base:p.face,rim:p.faceRim,order:2});
    for(const k of [0,2]) {
      const next=k+1;
      d.face(paper,paperGeometry([panel[k],back[k],back[next],panel[next]]),{from:.23,to:.48,base:p.face,rim:p.faceRim,order:3});
      d.stroke(paper,[panel[k],panel[next]],{from:.045+j*.06,to:.32+j*.064,color:p.line,opacity:1});
      d.stroke(paper,[back[k],back[next]],{from:.11+j*.064,to:.45+j*.057,color:p.lineDim,opacity:.63});
    }
    d.stroke(paper,[bl,tl],{from:.06+j*.058,to:.29+j*.068,color:p.line,opacity:i%2===0?1:.78});
    d.stroke(paper,sample(110,t=>mapProjection(coords[i]+.14,outerBottom[i]*(1-t)+outerTop[i]*t,.045)),{from:.22+j*.048,to:.47+j*.065,color:p.lineDim,opacity:.40,head:.36});
  }
  d.stroke(paper,corners[corners.length-1],{from:.19,to:.51,color:p.line,opacity:1});
  const coastlines=[
    [[-10.62,2.10],[-8.8,1.81],[-8.24,1.12],[-7.1,1.09],[-6.22,.18],[-5.28,-.02],[-4.5,.57],[-3.44,.69],[-2.75,1.23],[-2.13,1.12],[-.62,2.48],[.12,2.49],[.88,3.38],[2.18,3.15],[2.62,2.64],[3.6,2.73],[4.72,1.89],[6.02,2.26],[6.7,1.57],[8.07,1.17],[8.32,.47],[9.32,.52],[10.62,-.16]],
    [[-1.5,-4.98],[-1.13,-4.27],[-.18,-4.39],[.42,-3.73],[1.72,-3.71],[2.91,-2.92],[3.87,-3.06],[5.01,-2.52],[5.62,-2.65],[6.19,-3.22],[7.2,-3.21],[7.84,-3.87],[9.44,-3.89],[10.57,-4.57]],
  ];
  for(const [i,curve] of coastlines.entries()) {
    d.stroke(paper,path(curve,260).map(([x,y])=>mapProjection(x,y,.079)),{from:.30+i*.12,to:.67+i*.10,color:p.water,opacity:.94,head:.60});
    for(const offset of [.16,.28]) d.stroke(paper,path(curve,220).map(([x,y])=>mapProjection(x,Math.min(5,Math.max(-5,y+offset)),.068)),{from:.47+i*.12,to:.85+i*.12,color:p.lineDim,opacity:.33,head:.26});
  }
  const islands=[[-3.8,-1.3,.69,.48],[-2.64,-2.28,.36,.21],[.22,-1.53,.29,.19],[5.36,-.12,.34,.22],[6.4,-.37,.54,.36],[2.6,-.57,.73,.36],[-6,-2.60,.42,.32]];
  islands.forEach(([x,y,w,h],j)=>d.stroke(paper,sample(45,t=>{
    const a=t*tau;
    return mapProjection(x+(1+.20*Math.sin(a*3))*w*Math.cos(a),y+(1+.17*Math.sin(a*4))*h*Math.sin(a),.070);
  }),{from:.46+j*.04,to:.76+j*.03,color:p.water,opacity:.88,head:.38}));
  for(let i=0;i<7;i++) {
    const y=4.35-i*.53;
    const wob=.13*Math.sin(i*1.7);
    d.stroke(paper,path([[-10.62,y+.54+wob],[-8.39,y+.35],[-7.28,y-.2],[-5.54,y+.085],[-4.16,y-.50],[-2.48,y+.16],[.6,y-.34],[2.9,y+.22],[5.2,y-.3],[7.6,y+.14],[10.55,y-.42]],150).map(([x,y])=>mapProjection(x,y,.065)),{from:.50+i*.021,to:.85+i*.026,color:i%2?p.lineDim:p.water,opacity:i%2?.46:.62,head:.36});
  }
  for(let i=0;i<3;i++) {
    const y=-.35-i*.58;
    d.stroke(paper,path([[-10.4,y-.3],[-7.6,y+.16],[-4.9,y-.22],[-2.1,y+.2],[.9,y-.26],[3.7,y+.18],[6.5,y-.24],[9.2,y+.2],[10.5,y-.14]],120).map(([x,y])=>mapProjection(x,y,.062)),{from:.55+i*.024,to:.88+i*.028,color:p.lineDim,opacity:.42,head:.34});
  }
  const routes=[
    [[-9.05,-2.7],[-7.63,-.94],[-5.7,-1.41],[-3.33,.17],[-.58,.64],[1.9,1.72],[3.95,1.28],[5.89,2.79],[8.82,3.51]],

  ];
  routes.forEach((route,i)=>{
    const base=path(route,400);
    const orange=d.stroke(paper,base.map(([x,y])=>mapProjection(x,y,.122)),{from:.47,to:.998,color:p.warm,opacity:1,head:.98});
    const core=d.stroke(paper,base.map(([x,y])=>mapProjection(x,y+.019,.135)),{from:.48,to:.998,color:p.warmHot,opacity:.91,head:.49});
    const halo=d.stroke(paper,base.map(([x,y])=>mapProjection(x,y-.027,.117)),{from:.49,to:.998,color:p.warm,opacity:.70,head:.57});
    const marks=[orange,core,halo];
    for(const [j,idx] of [0,3,6,8].entries()) {
      const [x,y]=route[idx];const stop=j===0?.51:j===3?.94:.57+j*.10;
      marks.push(d.stroke(paper,sample(38,t=>mapProjection(x+.24*Math.cos(t*tau),y+.24*Math.sin(t*tau),.14)),{from:stop,to:stop+.055,color:j%3===0?p.line:p.warmHot,opacity:1}));
      if(j%3===0) marks.push(d.stroke(paper,sample(32,t=>mapProjection(x+.37*Math.cos(t*tau),y+.37*Math.sin(t*tau),.13)),{from:stop+.01,to:stop+.055,color:p.warm,opacity:.60}));
    }
    route.marks=marks;
  });
  return {
    root:d.root,
    setBuild:d.setBuild,
    setPower(){},setIdle(){},
  };
}
export const site={id:'darb',palette:light,createObject:makeMap,introTo:.72,introSeconds:2.6,
  wideRadiusLtr:1.16,wideTargetXLtr:.22,narrowRadius:1.04,narrowRadiusLtr:1.08,narrowTargetY:-.95,narrowTargetYLtr:-.88,
  shots:[{p:0,r:33.0,elev:.40,az:.22,tx:.3,ty:1.5},{p:.46,r:31.8,elev:.48,az:.46,tx:.16,ty:1.6},{p:1,r:32.6,elev:.41,az:-.27,tx:.24,ty:1.5}],
};
export const darkSite={...site,palette:dark};
