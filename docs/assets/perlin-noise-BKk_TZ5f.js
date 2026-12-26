import{u as h,j as e,M as a,C as i,a as t,S as c}from"./iframe-DV8F6PNd.js";import{Default as r}from"./perlin-line.stories-c0K4SPBv.js";import{Default as o}from"./perlin-space.stories-DQZqN2AA.js";import{D as l,r as x}from"./perlin-rings.stories-BRiPubBR.js";import"./preload-helper-Dp1pzeXC.js";import"./quilt-DFf6A8qO.js";import"./inks-H0oF3sUb.js";function d(n){const s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Generative/Perlin noise/Explained"}),`
`,e.jsx(s.h1,{id:"perlin-noise",children:"Perlin noise"}),`
`,e.jsx(s.p,{children:"Perlin noise is randomness that flows. It is behind much of the plotter art that looks grown instead of drawn: wood grain, hills, smoke and water."}),`
`,e.jsxs(s.p,{children:["This page builds one drawing in three steps, from a plain line to a set of tree rings. Every drawing here has live settings under it. To go straight to the finished piece, jump to the ",e.jsx(s.a,{href:"#playground",children:"playground"}),"."]}),`
`,e.jsxs(s.p,{children:["It follows the idea in ",e.jsx(s.a,{href:"https://penplotter.art/p/algorithmic-art-tutorial-emergent-complexity",rel:"nofollow",children:"How to Create Emergent Complexity"})," from Ink & Algorithms, which uses Python and vsketch. The code and settings here are our own."]}),`
`,e.jsx(s.h2,{id:"step-1-random-or-noise",children:"Step 1: random or noise?"}),`
`,e.jsxs(s.p,{children:["Ask ",e.jsx(s.code,{children:"random()"})," for a number and it takes no notice of the last one. Joined up, the numbers make a jagged mess."]}),`
`,e.jsxs(s.p,{children:["Noise works differently. You give it a ",e.jsx(s.strong,{children:"position"}),", and it gives you a value from about -1 to 1. Positions close together get similar values, so the line flows. The same position always gives the same value."]}),`
`,e.jsxs("div",{className:"playground",children:[e.jsx(i,{of:r}),e.jsx(t,{of:r})]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.code,{children:"scale"})," matters most. It is how far you move through the noise for each millimetre of paper. Too large, and noise looks as jagged as random. Too small, and the line goes nearly flat."]}),`
`,e.jsx(s.p,{children:"The last line adds a second, finer noise at lower strength. This is how you get big shapes and small detail together."}),`
`,e.jsx(s.h2,{id:"step-2-walk-in-a-loop",children:"Step 2: walk in a loop"}),`
`,e.jsx(s.p,{children:"To bend a circle, we need a value for each point around it. Using the angle as the position fails: the noise at 360° does not match the noise at 0°, which leaves a jump where the ring should close."}),`
`,e.jsxs(s.p,{children:["Instead, ",e.jsx(s.strong,{children:"walk in a circle through the noise itself"}),". The walk ends exactly where it began, so the ring always closes."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-js",children:`const x = offset + Math.cos(angle) * loop
const y = offset + Math.sin(angle) * loop
const radius = size * (1 + noise(x, y, slice) * wobble)
`})}),`
`,e.jsxs("div",{className:"playground",children:[e.jsx(i,{of:o}),e.jsx(t,{of:o})]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"loop"})," is how big a circle you walk. A bigger walk crosses more hills, so the ring gets more bumps."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"offset"})," is where you walk. Some noise functions, such as the one in Processing, mirror themselves around zero, so a loop there comes out symmetrical. Ours does not, so any offset is fine."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"slice"})," picks a sheet from a stack of noise. Neighbouring sheets are nearly the same, and that is the key to step 3."]}),`
`]}),`
`,e.jsx(s.h2,{id:"step-3-many-rings",children:"Step 3: many rings"}),`
`,e.jsxs(s.p,{children:["Draw one ring inside another, and move a little way up the stack each time. Every ring is slightly different from its neighbour, and nothing tells them to look like wood. That is what ",e.jsx(s.em,{children:"emergent"})," means: simple rules, with a result nobody drew."]}),`
`,e.jsx("h2",{id:"playground",children:"Playground"}),`
`,e.jsxs(s.p,{children:["Change anything. ",e.jsx(s.strong,{children:"Save SVG"}),", above the drawing, saves exactly what you see, ready to plot."]}),`
`,e.jsxs("div",{className:"playground",children:[e.jsx(i,{of:l}),e.jsx(t,{of:l})]}),`
`,e.jsx(s.h3,{id:"things-to-try",children:"Things to try"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Aim"}),e.jsx(s.th,{children:"Settings"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Tree rings"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"drift"})," 0.01 to 0.03, ",e.jsx(s.code,{children:"loop"})," about 1"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"See what the noise does"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"wobble"})," 0, then raise it slowly"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Every ring the same shape"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"drift"})," 0"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Rough bark"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"loop"})," 2, ",e.jsx(s.code,{children:"detail"})," 0.16"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Calm centre, wild edge"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"outward"})," 1"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"A swirl"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"twist"})," 1.5"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Crystals instead of wood"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"points"})," 7, ",e.jsx(s.code,{children:"twist"})," 1"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"A tangle"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"drift"})," 0.3, ",e.jsx(s.code,{children:"rings"})," 40"]})]})]})]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Generative / Perlin noise / Rings"})," shows most of these side by side."]}),`
`,e.jsx(s.h3,{id:"before-you-plot",children:"Before you plot"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Rings crowd in the dips."})," Where the preview turns solid black, the paper will soak. Use fewer rings or less ",e.jsx(s.code,{children:"wobble"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Crossing rings wet the paper twice."})," If a high ",e.jsx(s.code,{children:"drift"})," makes a tangle, use heavier paper."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write down the settings."})," The same ",e.jsx(s.code,{children:"seed"})," and settings always give the same drawing."]}),`
`]}),`
`,e.jsx(s.h2,{id:"the-code",children:"The code"}),`
`,e.jsxs(s.p,{children:["This is the whole design. ",e.jsx(s.code,{children:"npm run export -- perlin-rings --drift=0.05"})," saves it from the command line."]}),`
`,e.jsx(c,{code:x,language:"js",dark:!0}),`
`,e.jsxs(s.p,{children:["The noise itself is about 30 lines, in ",e.jsx(s.strong,{children:"Toolkit / 2 Randomness"}),"."]}),`
`,e.jsx(s.h2,{id:"more-noise-in-this-studio",children:"More noise in this studio"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Generative / Flow field"})," uses noise as a direction to follow."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Generative / Ridgelines"})," uses it as the height of hills."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Effects / Wobble"})," uses it to push any drawing out of shape."]}),`
`]})]})}function y(n={}){const{wrapper:s}={...h(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(d,{...n})}):d(n)}export{y as default};
