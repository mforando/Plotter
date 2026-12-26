import{u as s,j as e,M as i}from"./iframe-ZtFDN4C4.js";import"./preload-helper-Dp1pzeXC.js";function r(t){const n={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Start here/Your UUNA TEK A3"}),`
`,e.jsx(n.h1,{id:"your-uuna-tek-a3",children:"Your UUNA TEK A3"}),`
`,e.jsx(n.p,{children:"UUNA TEK sells several A3 plotters, including the iDraw 2.0 and the iDraw H. This page covers what they share. Where your manual says something different, follow the manual."}),`
`,e.jsx(n.h2,{id:"use-svg",children:"Use SVG"}),`
`,e.jsxs(n.p,{children:["SVG is the normal route. You open the file in ",e.jsx(n.a,{href:"https://inkscape.org",rel:"nofollow",children:"Inkscape"})," and plot it with the extension UUNA TEK supplies for your model. The extension handles pen height, speed and homing for you."]}),`
`,e.jsx(n.p,{children:"The saved files are ready for this. They are sized in millimetres, and each pen is an Inkscape layer whose name starts with a number."}),`
`,e.jsx(n.h2,{id:"first-plot",children:"First plot"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Install Inkscape, then UUNA TEK's extension and any USB driver that came with it."}),`
`,e.jsxs(n.li,{children:["In Inkscape, open ",e.jsx(n.strong,{children:"Tutorial / 1.5.1 Calibration"})," saved at your paper size. Check that ",e.jsx(n.em,{children:"File > Document Properties"})," shows the right size."]}),`
`,e.jsx(n.li,{children:"Clear the bed. Tape the paper down at all four corners, square to the machine."}),`
`,e.jsxs(n.li,{children:["Set the pen height with the pen ",e.jsx(n.strong,{children:"up"}),". The tip should clear the paper by a few millimetres and press lightly when down."]}),`
`,e.jsx(n.li,{children:"Do a first run with no pen fitted, and watch that the arm stays over the paper."}),`
`,e.jsx(n.li,{children:"Fit the pen and plot. Keep a hand near the power switch."}),`
`]}),`
`,e.jsx(n.p,{children:"A3 paper is as large as the drawing area, so there is little room for error. Keep at least 10mm of margin until your calibration is reliable."}),`
`,e.jsx(n.h2,{id:"several-pens",children:"Several pens"}),`
`,e.jsxs(n.p,{children:["Plot one layer at a time and swap pens between them. The paper must not move. See ",e.jsx(n.strong,{children:"Layers / Two pens"})," and ",e.jsx(n.strong,{children:"Layers / Registration marks"}),"."]}),`
`,e.jsx(n.h2,{id:"pens-and-paper",children:"Pens and paper"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pens"}),": fineliners and gel pens are easy to start with. Avoid ballpoints, which need a lot of pressure."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"What to buy"}),": see ",e.jsx(n.strong,{children:"Pens and inks"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Paper"}),": smooth and heavy, 160gsm or more. Thin paper tears when lines cross many times."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Settings"}),": a design's ",e.jsx(n.code,{children:"pens"})," list includes the tip width. Set it to match your pen and the preview will be honest about dense areas."]}),`
`]}),`
`,e.jsx(n.h2,{id:"g-code-experimental",children:"G-code: experimental"}),`
`,e.jsxs(n.p,{children:["You do not need G-code if the Inkscape extension works. The ",e.jsx(n.strong,{children:"Save G-code"})," button is for sending files straight to the machine with a G-code sender."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Never send the tutorial's own G-code to an iDraw."})," The pen moves the opposite way:"]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{}),e.jsx(n.th,{children:"Pen up"}),e.jsx(n.th,{children:"Pen down"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tutorial's machine"}),e.jsx(n.td,{children:"Z15"}),e.jsx(n.td,{children:"Z8"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"iDraw with DrawCore board"}),e.jsx(n.td,{children:"Z0.5"}),e.jsx(n.td,{children:"Z5"})]})]})]}),`
`,e.jsx(n.p,{children:'On the iDraw both tutorial values mean "down".'}),`
`,e.jsxs(n.p,{children:["The iDraw values were taken from community drivers, not from UUNA TEK. They have ",e.jsx(n.strong,{children:"not been tested on your machine"}),". The A3 size and direction are the least certain part. If you want to try it:"]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Remove the pen."}),`
`,e.jsx(n.li,{children:"With the machine off, move the arm to the top left corner of the paper. The file treats wherever it starts as that corner, and there is no homing step."}),`
`,e.jsxs(n.li,{children:["Send the calibration file first. Check that Y moves ",e.jsx(n.em,{children:"down"})," the page and that Z5 lowers the holder."]}),`
`,e.jsxs(n.li,{children:["If anything is wrong, stop and change ",e.jsx(n.code,{children:"PROFILES.idraw"})," in ",e.jsx(n.code,{children:"src/lib/gcode.js"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"Landscape pages are turned 90 degrees to fit a 297 by 420mm bed, so place the paper upright."}),`
`,e.jsx(n.h3,{id:"sources",children:"Sources"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"https://github.com/MOVzeroOne/python_controler_idraw",rel:"nofollow",children:"iDraw H A3 Python controller"}),": pen up is 0, fully down is 9"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"https://github.com/Future-Focus-Studio/plotterbench",rel:"nofollow",children:"Plotterbench DrawCore driver"}),": larger Z means pen down"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"https://github.com/Leggin/stiftwerk",rel:"nofollow",children:"Stiftwerk"}),": Z0.5 up, Z5 down, measured on an iDraw 2.0 A4"]}),`
`]})]})}function a(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{a as default};
