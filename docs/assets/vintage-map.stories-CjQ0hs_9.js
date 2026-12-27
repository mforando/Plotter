import{ae as _,af as j,ag as I,ah as N,d as C}from"./park-C7dsdaXF.js";import{r as D}from"./inks-H0oF3sUb.js";import{m as r}from"./london-1895-CMFjECJi.js";const i={name:"Frame and markers",color:"#23222b",width:.3},G={name:"vintage-map",page:"A3 portrait",paper:"#f6efdf",pens:[i],params:{names:{value:"everything",options:["everything","landmarks","streets","none"],about:"Which names to print"},nameSize:{value:1,min:.6,max:2,step:.1,about:"Size of the names. Larger means fewer fit"},fills:{value:!0,about:"Hatch water and open land in their own colours"},buildings:{value:!0,about:"Outline buildings"}},draw:({names:M,nameSize:S,fills:L,buildings:z},E)=>{const s=_(r,E),{lines:A,pens:t}=j(r,s,{fills:L,buildings:z}),o=t.length,{labels:F,markers:O,boxes:T}=I(r,s,{size:S,layer:o,kinds:{everything:void 0,landmarks:["place","water","poi"],streets:["road"],none:[]}[M]}),{x:B,y:H,width:P,height:R}=s.frame;return{lines:[...N(A,T),...O,D(B,H,P,R,{layer:o})],labels:F,pens:[...t,i]}}},V=`import { clearBoxes, drawMap, fitMap, placeLabels, rect } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'

const FRAME = { name: 'Frame and markers', color: '#23222b', width: 0.3 }

export const design = {
  name: 'vintage-map',
  page: 'A3 portrait',
  paper: '#f6efdf',
  pens: [FRAME],
  params: {
    names: { value: 'everything', options: ['everything', 'landmarks', 'streets', 'none'], about: 'Which names to print' },
    nameSize: { value: 1, min: 0.6, max: 2, step: 0.1, about: 'Size of the names. Larger means fewer fit' },
    fills: { value: true, about: 'Hatch water and open land in their own colours' },
    buildings: { value: true, about: 'Outline buildings' }
  },
  draw: ({ names, nameSize, fills, buildings }, page) => {
    const fit = fitMap(map, page)
    const { lines, pens } = drawMap(map, fit, { fills, buildings })
    const layer = pens.length
    const { labels, markers, boxes } = placeLabels(map, fit, {
      size: nameSize,
      layer,
      kinds: { everything: undefined, landmarks: ['place', 'water', 'poi'], streets: ['road'], none: [] }[names]
    })
    const { x, y, width, height } = fit.frame
    return {
      lines: [...clearBoxes(lines, boxes), ...markers, rect(x, y, width, height, { layer })],
      labels,
      pens: [...pens, FRAME]
    }
  }
}
`,K={title:"Tools/1 Vintage map",parameters:{designSource:V,docs:{description:{component:`Central London in 1895, from OpenHistoricalMap. Everything on it existed that year.\r

**Colours come from the original map style.** Each colour in it becomes one pen and one Inkscape layer. The layer is named after the style layers that used the colour, such as \`roads_primary-case\`.\r

**Names are real text.** In the saved SVG each name is a \`<text>\` element, so you can search, edit or restyle it. They sit in a layer of their own, called *Labels (text)*.\r

**A plotter cannot draw text directly.** Before plotting, work on a copy in Inkscape and use *Extensions > Text > Hershey Text* for single-line letters, or *Path > Object to Path* for outlined ones. G-code files leave the names out.\r

Names are placed largest first, and one that would overlap another is skipped. Map lines stop short of each name so it stays readable.\r

Pens cannot fill, so water and parks become light hatching in their own colour.\r

To make a map of somewhere else, see *Map portrait pipeline*.`}}},...C(G)},e={},a={args:{names:"landmarks",nameSize:1.3}},n={args:{names:"none",fills:!1,buildings:!1}};var l,p,m,c,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(m=(p=e.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"The settings as designed.",...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.description}}};var u,h,f,g,b;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    names: 'landmarks',
    nameSize: 1.3
  }
}`,...(f=(h=a.parameters)==null?void 0:h.docs)==null?void 0:f.source},description:{story:"Points of interest without street names.",...(b=(g=a.parameters)==null?void 0:g.docs)==null?void 0:b.description}}};var y,w,x,k,v;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    names: 'none',
    fills: false,
    buildings: false
  }
}`,...(x=(w=n.parameters)==null?void 0:w.docs)==null?void 0:x.source},description:{story:"No names, fills or buildings.",...(v=(k=n.parameters)==null?void 0:k.docs)==null?void 0:v.description}}};const Q=["Default","Landmarks","LinesOnly"];export{e as Default,a as Landmarks,n as LinesOnly,Q as __namedExportsOrder,K as default};
