import{u as d,j as e,M as t}from"./iframe-CiTUCqGz.js";import"./preload-helper-Dp1pzeXC.js";function r(s){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...d(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Start here/Workflow"}),`
`,e.jsx(n.h1,{id:"workflow",children:"Workflow"}),`
`,e.jsxs(n.p,{children:["The course builds up to one idea: ",e.jsx(n.strong,{children:"make the design first, then turn it into output"}),". Every drawing here goes through the same steps."]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Step"}),e.jsx(n.th,{children:"What happens"}),e.jsx(n.th,{children:"Code"}),e.jsx(n.th,{children:"Lesson"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1. Design"}),e.jsx(n.td,{children:"Settings go in, a list of lines comes out"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"draw()"})," in the design file"]}),e.jsx(n.td,{children:"3.1, 3.2"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"2. Hide"}),e.jsx(n.td,{children:"Lines behind filled shapes are cut away"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"removeHidden()"})}),e.jsx(n.td,{children:"2.6"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3. Trim"}),e.jsx(n.td,{children:"Anything off the paper is removed"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"clipToRect()"})}),e.jsx(n.td,{children:"2.6"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"4. Sort"}),e.jsx(n.td,{children:"Lines are reordered so the pen travels less"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"optimise()"})}),e.jsx(n.td,{children:"2.3"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"5. Preview"}),e.jsx(n.td,{children:"Lines are drawn on screen at real pen width"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"drawCanvas()"})}),e.jsx(n.td,{children:"3.3"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"6. Export"}),e.jsx(n.td,{children:"Lines become an SVG, or G-code"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"createSVG()"}),", ",e.jsx(n.code,{children:"createGCODE()"})]}),e.jsx(n.td,{children:"1.5, 3.4"})]})]})]}),`
`,e.jsxs(n.p,{children:["Steps 2 to 4 are one call: ",e.jsx(n.code,{children:"prepareForPlot()"}),"."]}),`
`,e.jsx(n.h2,{id:"what-a-line-looks-like",children:"What a line looks like"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`{
  layer: 0,       // which pen
  stroke: true,   // draw the outline
  fill: false,    // hide what is behind it
  points: [{ x: 30, y: 30 }, { x: 60, y: 30 }]   // millimetres
}
`})}),`
`,e.jsx(n.h2,{id:"saving-files",children:"Saving files"}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.strong,{children:"Save SVG"})," above any drawing, or the command line:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`npm run export
npm run export -- flow-field --seed=42
npm run export -- evening-ridges --page="A3 portrait" --ranges=9
`})}),`
`,e.jsxs(n.p,{children:["The first command lists every design. Files go in the ",e.jsx(n.code,{children:"output"})," folder."]})]})}function l(s={}){const{wrapper:n}={...d(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{l as default};
