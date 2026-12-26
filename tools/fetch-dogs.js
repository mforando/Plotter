// Download dog photos from the Dog CEO API (https://dog.ceo/dog-api/) for tools/trace_dogs.py.
//
//   npm run dogs:photos            a few photos of each breed below
//   npm run dogs:photos -- --count=10
//
// The API picks photos at random. What it picked is saved in photos.json, and running this
// again only adds photos, so earlier choices keep working.
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const count = Number(process.argv.find((arg) => arg.startsWith('--count='))?.slice(8) ?? 5)
const folder = new URL('../node_modules/.cache/plotter-dogs/', import.meta.url)

const BREEDS = `affenpinscher airedale akita basenji beagle bluetick borzoi bouvier boxer briard bulldog/english
bulldog/french bulldog/boston bullterrier/staffordshire cattledog/australian chihuahua chow clumber corgi/cardigan
dachshund dalmatian dane/great deerhound/scottish doberman eskimo frise/bichon german/shepherd greyhound/italian
havanese hound/afghan hound/basset hound/blood husky keeshond komondor labrador leonberg lhasa malamute maltese
mastiff/bull mexicanhairless mountain/bernese mountain/swiss newfoundland otterhound papillon pekinese pembroke
pinscher/miniature pointer/german pomeranian poodle/standard poodle/toy pug pyrenees retriever/golden
retriever/flatcoated ridgeback/rhodesian rottweiler rough/collie saluki samoyed schnauzer/miniature setter/gordon
setter/irish sharpei sheepdog/english shiba shihtzu stbernard terrier/scottish terrier/westhighland
terrier/yorkshire terrier/fox terrier/russell vizsla weimaraner whippet`.split(/\s+/)
// Black and white dogs, to hide among
const LOOKALIKES = ['collie/border', 'springer/english', 'setter/english', 'spaniel/cocker', 'spaniel/japanese', 'spaniel/brittany', 'spaniel/welsh']

await mkdir(new URL('photos/', folder), { recursive: true })
const listFile = new URL('photos.json', folder)
const photos = existsSync(listFile) ? JSON.parse(await readFile(listFile, 'utf8')) : {}

const fetchBreed = async (breed, wanted) => {
  const response = await fetch(`https://dog.ceo/api/breed/${breed}/images/random/${wanted}`)
  if (!response.ok) return console.error(`${breed}: ${response.status}`)
  for (const url of (await response.json()).message) {
    const name = `${breed.replace('/', '-')}-${url.split('/').pop().replace(/\.\w+$/, '').replace(/[^\w-]/g, '_')}.jpg`
    if (photos[name]) continue
    const photo = await fetch(encodeURI(url))
    if (!photo.ok) continue
    await writeFile(new URL(`photos/${name}`, folder), Buffer.from(await photo.arrayBuffer()))
    photos[name] = { breed, url }
  }
}

// Six at a time, to go easy on a free service
const waiting = [...BREEDS.map((breed) => [breed, count]), ...LOOKALIKES.map((breed) => [breed, count * 4])]
await Promise.all(Array.from({ length: 6 }, async () => {
  while (waiting.length) await fetchBreed(...waiting.shift())
}))
await writeFile(listFile, JSON.stringify(photos, null, 1))
console.log(`${Object.keys(photos).length} photos in node_modules/.cache/plotter-dogs`)
