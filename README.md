# Plotter studio

A workshop for making pen plotter art on a UUNA TEK A3, documented in Storybook. It follows [Drawing Machines 101](https://github.com/revdancatt/drawing-machines-101) by Rev Dan Catt.

Needs Node 20 or newer.

```
npm install
npm run dev                            open the studio at http://localhost:6006
npm run new -- my-piece                start a new piece
npm run export                         list every design
npm run export -- flow-field --seed=42 save an SVG to output/
npm run map                            download an old map (see Tools in Storybook)
npm run portrait                       turn a picture into a tone map
npm run dog-genes                      download the data for the Dog genes chart
npm run inks                           measure the inks again after changing a composition
npm run puppies                        make the dog outlines around that chart
npm run dogs:photos                    download dog photos for the beach (then dogs:cut and dogs:trace)
npm test                               check everything still draws
npm run build                          build the studio as a static site, to look at
npm run pages                          build the site for GitHub Pages, in docs/
```

Read **Start here / Your UUNA TEK A3** in Storybook before plotting. In particular, do not send the tutorial's own G-code to an iDraw: its pen-down direction is reversed.

## Publish on GitHub Pages

1. Run `npm run pages`, then commit and push, including `docs/`.
2. On GitHub, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.

GitHub opens `index.html` in the main folder, which leads to the studio in `docs/`. Run `npm run pages` again whenever you change a design: the site does not rebuild itself.

`.gitignore` keeps the original photos out of the repository.

## Folders

- `src/tutorial`: the course examples, rebuilt
- `src/effects`, `src/generative`, `src/layers`, `src/compositions`: new work, by section
- `tools`: command line tools for old maps, portraits and dogs, with their results in `src/assets`
- `src/tools`: the map portrait pipeline, step by step
- `src/lib`: the shared toolkit
- `src/docs`: guide pages
- `docs`: the built site, made by `npm run pages`. Do not edit it by hand
- `reference/drawing-machines-101`: the original course files, MIT licensed, used by the tests
