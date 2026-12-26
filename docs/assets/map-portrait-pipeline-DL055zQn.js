import{u as t,j as e,M as i}from"./iframe-ZtFDN4C4.js";import"./preload-helper-Dp1pzeXC.js";function r(n){const s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Tools/Map portrait pipeline"}),`
`,e.jsx(s.h1,{id:"map-portrait-pipeline",children:"Map portrait pipeline"}),`
`,e.jsxs(s.p,{children:["These tools draw a portrait on an old map, in the spirit of ",e.jsx(s.a,{href:"https://mymodernmet.com/ed-fairburn-map-portraits-crosshatching",rel:"nofollow",children:"Ed Fairburn"}),". The finished example is ",e.jsx(s.strong,{children:"Compositions / Nana over Hereford"}),"."]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Step"}),e.jsx(s.th,{children:"Command or code"}),e.jsx(s.th,{children:"Result"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"1. Get a map"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"npm run map"})}),e.jsx(s.td,{children:"Roads, areas, street blocks and names, with their original colours"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"2. Get a portrait"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"npm run portrait"})}),e.jsx(s.td,{children:"A tone map: how dark each spot should be"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"3. Hatch it"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"hatchPortrait()"})}),e.jsx(s.td,{children:"The portrait, drawn one street block at a time"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"4. Add names"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"placeLabels()"})}),e.jsx(s.td,{children:"Labels that do not overlap, as real text"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"5. Combine"}),e.jsx(s.td,{children:"A design file"}),e.jsx(s.td,{children:"An SVG with one layer per colour"})]})]})]}),`
`,e.jsx(s.h2,{id:"1-get-a-map",children:"1. Get a map"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`npm run map -- --name=paris-1900 --lat=48.8566 --lon=2.3522 --year=1900 --scale=9000
`})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"lat"})," and ",e.jsx(s.code,{children:"lon"})," are the middle of the map."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"year"})," hides anything that was not there yet, or had already gone."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"scale"})," is how many metres one metre of paper covers. A smaller number zooms in."]}),`
`]}),`
`,e.jsxs(s.p,{children:["The result is saved in ",e.jsx(s.code,{children:"src/assets/maps"}),". You only need the internet for this step."]}),`
`,e.jsxs(s.p,{children:["Coverage varies a lot, because volunteers draw it. London and Paris are detailed around 1900, while Delft is almost empty. Look at ",e.jsx(s.a,{href:"https://www.openhistoricalmap.org",rel:"nofollow",children:"OpenHistoricalMap"})," before choosing a place."]}),`
`,e.jsx(s.h3,{id:"places-without-a-historical-map",children:"Places without a historical map"}),`
`,e.jsxs(s.p,{children:["Add ",e.jsx(s.code,{children:"--source=osm"})," to use today's OpenStreetMap data in the same vintage style. This is how the Hereford Township map was made:"]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`npm run map -- --source=osm --name=hereford-township --lat=40.4472 --lon=-75.5828 --scale=35000 --roads=3
`})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"roads"})," widens the roads. At small scales they need it, or they disappear under the hatching."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"year"})," has no effect here. The map shows the place as it is now, without houses, shops and driveways."]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-get-a-portrait",children:"2. Get a portrait"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`npm run portrait -- --name=gran --image=gran.jpg --outline=gran.json
`})}),`
`,e.jsx(s.p,{children:"Choose a picture with strong light from one side. The outline cuts out the figure, and is a list of points going round it. Each is a percentage across and down the picture:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-json",children:`{ "credit": "Photo by me", "outline": [[33, 29], [31, 38], [34, 55]] }
`})}),`
`,e.jsxs(s.p,{children:["Leave ",e.jsx(s.code,{children:"--outline"})," out if the background is plain white. A preview picture is saved next to the result, so you can check it. If the face looks too dark, raise ",e.jsx(s.code,{children:"--lighten"}),". If the eyes are weak, raise ",e.jsx(s.code,{children:"--detail"}),"."]}),`
`,e.jsx(s.p,{children:"The same file can hold six more lists, all in percentages:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"strokes"}),": lines to draw in ink. Use these for glasses and pale hair, which are too fine to hatch."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"light"}),": areas to leave as bare paper, such as teeth."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"face"}),": one area to keep names away from."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"shirt"}),": one area to draw in other inks. Give ",e.jsx(s.code,{children:"hatchPortrait()"})," a list of ",e.jsx(s.code,{children:"inks"})," to build up several colours."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"hair"}),": pairs of guide lines, one along each side of a lock. ",e.jsx(s.code,{children:"hatchHair()"})," bends its strokes from one to the other, and crosses over them in the shadows."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"stipple"}),": ovals to shade with dots, as ",e.jsx(s.code,{children:"[across, down, half width, half height]"}),". ",e.jsx(s.code,{children:"stipplePortrait()"})," moves the shading there from hatching to dots, which suits eyes, noses and lips."]}),`
`]}),`
`,e.jsxs(s.p,{children:["See ",e.jsx(s.code,{children:"tools/portraits/nana.json"})," for an example."]}),`
`,e.jsx(s.p,{children:"Use pictures you have the right to use, and ask people before drawing them."}),`
`,e.jsx(s.h2,{id:"3-put-them-together",children:"3. Put them together"}),`
`,e.jsxs(s.p,{children:["Copy ",e.jsx(s.code,{children:"src/compositions/nana-over-hereford.js"}),", then change the two ",e.jsx(s.code,{children:"import"})," lines at the top to your own map and portrait. Line up the face with the roads using ",e.jsx(s.code,{children:"faceX"}),", ",e.jsx(s.code,{children:"faceY"})," and ",e.jsx(s.code,{children:"faceWidth"}),"."]}),`
`,e.jsx(s.h3,{id:"map-colours",children:"Map colours"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.code,{children:"drawMap()"})," uses the exact colours of the map style, which are pale. For a map that stands out more, use ",e.jsx(s.code,{children:"drawMap(map, fit, { colors: 'strong', land: 0.8 })"}),":"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"colors: 'strong'"})," uses one deeper ink for each kind of thing: water, roads, railways and so on."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"land"})," covers all land in a single colour. The number is the gap between lines in mm, so a smaller one is stronger."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"greens: false"})," leaves out woods and parks, so that all land looks the same."]}),`
`]}),`
`,e.jsxs(s.p,{children:["To keep a portrait off the roads and water, pass its lines through ",e.jsx(s.code,{children:"cutOut(lines, mapKeepOut(map, fit))"})," as the last step. The zones include a margin for the width of both pens. Maps made before this was added need ",e.jsx(s.code,{children:"npm run map"})," again."]}),`
`,e.jsxs(s.p,{children:["To stop the colours at the edge of the portrait, clip the map lines to the outside of ",e.jsx(s.code,{children:"portrait.outline()"}),"."]}),`
`,e.jsx(s.h2,{id:"text-in-the-svg",children:"Text in the SVG"}),`
`,e.jsxs(s.p,{children:["Names stay as ",e.jsx(s.code,{children:"<text>"}),", so the file remains editable. A plotter needs paths, so convert a ",e.jsx(s.strong,{children:"copy"})," before plotting:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.em,{children:"Extensions > Text > Hershey Text"})," gives thin single-line letters. This suits small names best."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.em,{children:"Path > Object to Path"})," keeps the typeface but draws its outline."]}),`
`]}),`
`,e.jsx(s.h2,{id:"credits",children:"Credits"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Map data: ",e.jsx(s.a,{href:"https://www.openhistoricalmap.org",rel:"nofollow",children:"OpenHistoricalMap"})," contributors. Most of it is public domain (CC0), but some items have their own terms, so check before selling prints."]}),`
`,e.jsxs(s.li,{children:["Hereford map data: © ",e.jsx(s.a,{href:"https://www.openstreetmap.org/copyright",rel:"nofollow",children:"OpenStreetMap contributors"}),", under the ODbL. Show this credit with any copy you share or sell."]}),`
`,e.jsxs(s.li,{children:["Map style: ",e.jsx(s.a,{href:"https://github.com/OpenHistoricalMap/map-styles",rel:"nofollow",children:"OpenHistoricalMap Historical"}),", CC0. A copy is in ",e.jsx(s.code,{children:"tools/styles"}),"."]}),`
`,e.jsxs(s.li,{children:["Portraits: a family photograph, and ",e.jsx(s.em,{children:"Girl with a Pearl Earring"}),", Johannes Vermeer, about 1665. Public domain, via Wikimedia Commons."]}),`
`]})]})}function h(n={}){const{wrapper:s}={...t(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{h as default};
