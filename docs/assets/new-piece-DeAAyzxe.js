import{u as t,j as e,M as r}from"./iframe-ZtFDN4C4.js";import"./preload-helper-Dp1pzeXC.js";function i(s){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Start here/Make a new piece"}),`
`,e.jsx(n.h1,{id:"make-a-new-piece",children:"Make a new piece"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`npm run new -- my-first-piece
`})}),`
`,e.jsxs(n.p,{children:["This creates two files in ",e.jsx(n.code,{children:"src/compositions"}),", and the piece appears in Storybook straight away. Add ",e.jsx(n.code,{children:"--section=generative"}),", ",e.jsx(n.code,{children:"effects"})," or ",e.jsx(n.code,{children:"layers"})," to put it somewhere else."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"my-first-piece.js"})," is the drawing."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"my-first-piece.stories.js"})," is its page. The comment at the top is the documentation, written in Markdown."]}),`
`]}),`
`,e.jsx(n.h2,{id:"the-drawing-file",children:"The drawing file"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'my-first-piece',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    size: { value: 40, min: 5, max: 100, about: 'Side of the square in mm' }
  },
  draw: ({ size }, page) => [
    square((page.width - size) / 2, (page.height - size) / 2, size)
  ]
}
`})}),`
`,e.jsxs(n.p,{children:["Everything in ",e.jsx(n.code,{children:"params"})," becomes a control in Storybook and an option on the command line. Save the file and the preview updates."]}),`
`,e.jsx(n.h2,{id:"good-habits",children:"Good habits"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Use the page size"})," rather than fixed numbers, so the piece works on any paper."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Use ",e.jsx(n.code,{children:"createRandom(seed)"})]}),", never ",e.jsx(n.code,{children:"Math.random()"}),". Otherwise you cannot plot the same drawing twice."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Draw back to front."})," A shape with ",e.jsx(n.code,{children:"fill: true"})," hides only what came before it."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Watch the estimate."})," Lots of pen lifts often cost more time than lots of ink."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Plot small first."})," Try A5 before spending an hour on A3."]}),`
`]}),`
`,e.jsx(n.h2,{id:"keep-a-good-version",children:"Keep a good version"}),`
`,e.jsx(n.p,{children:"When you find settings you like, add them to the stories file so they get a name:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`/** The one I plotted for the hallway. */
export const Hallway = { args: { seed: 42, size: 60 } }
`})}),`
`,e.jsx(n.h2,{id:"check-your-work",children:"Check your work"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"npm test"})," draws every design at the lowest and highest value of each setting, so it catches most mistakes before the plotter does."]})]})}function c(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{c as default};
