import fs from 'fs';import {geoNaturalEarth1,geoPath,geoCentroid,geoArea} from 'd3-geo';import {feature} from 'topojson-client';
const rd=f=>JSON.parse(fs.readFileSync('node_modules/world-atlas/'+f));const W=1000,H=520;
const land=feature(rd('land-110m.json'),'land');const L=land.type==='FeatureCollection'?land.features[0]:land;L.geometry.coordinates=L.geometry.coordinates.filter(p=>!p[0].every(c=>c[1]<-58)&&Math.min(...p[0].map(c=>c[1]))>-62);
const pr=geoNaturalEarth1().rotate([-150,0]).fitSize([W,H],L);const path=geoPath(pr).digits(1)(L);
const num=JSON.parse(fs.readFileSync('/tmp/isonum.json'));const w=feature(rd('countries-50m.json'),'countries');const o={};
for(const f of w.features){const a=num[String(f.id).padStart(3,'0')];if(!a)continue;let g=f.geometry;if(g.type==='MultiPolygon'){let b=null;for(const p of g.coordinates){const q={type:'Polygon',coordinates:p},s=geoArea(q);if(!b||s>b.s)b={s,q}}g=b.q}const c=pr(geoCentroid(g));o[a]=c.map(v=>+v.toFixed(1))}
const ex={TUV:[179.2,-8.5],MDV:[73.5,4.2]};for(const k in ex)if(!o[k])o[k]=pr(ex[k]).map(v=>+v.toFixed(1));
fs.writeFileSync('/home/claude/yx/assets/geo.js','window.GEO='+JSON.stringify({w:W,h:H,land:path,c:o})+';');console.log(Object.keys(o).length,path.length);
