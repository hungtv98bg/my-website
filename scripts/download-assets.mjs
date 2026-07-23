import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  ["https://www.taniarascia.com/ram.png", "public/images/ram.png"],
  ["https://www.taniarascia.com/static/floppylogo-0c07fbe46fbceda7efdfb169dd4ef14a.png", "public/images/floppy-logo.png"],
  ["https://www.taniarascia.com/static/d6b2adaef93726b3d9da8e040810adb8/b886c/graphql.webp", "public/images/graphql.webp"],
  ["https://www.taniarascia.com/static/d695fe69198cc4558284e9aec1a4892c/b886c/react.webp", "public/images/react.webp"],
  ["https://www.taniarascia.com/static/3d82542566cff8eb4fafcda2d200a1b5/b886c/webpack.webp", "public/images/webpack.webp"],
  ["https://www.taniarascia.com/static/cb2cc11b687087cef1e94800d3e211b2/b886c/js.webp", "public/images/js.webp"],
  ["https://www.taniarascia.com/static/987371fab3463c3496c5a6447b32553f/b886c/redux.webp", "public/images/redux.webp"],
  ["https://www.taniarascia.com/static/cb5559b72715b61014d79b2e4b990402/b886c/apple.webp", "public/images/apple.webp"],
  ["https://www.taniarascia.com/static/2260b97f40967d9ee6392e12239375b1/b886c/css-new.webp", "public/images/css.webp"],
  ["https://www.taniarascia.com/static/cf23526f451784ff137f161b8fe18d5a/b886c/vue.webp", "public/images/vue.webp"],
  ["https://www.taniarascia.com/static/07f5a193c5a1357203c0389b1002fb71/b886c/floppylogo.webp", "public/images/floppy.webp"],
  ["https://www.taniarascia.com/static/aba3e73970a3fc923209ab21b7738b2a/b886c/writing.webp", "public/images/writing.webp"],
  ["https://www.taniarascia.com/static/fc5baca5976a4d970ad8480236797271/b886c/terminal.webp", "public/images/terminal.webp"],
  ["https://www.taniarascia.com/static/netlify-33bca343cbbd80d8da58eae4d7adc926.png", "public/images/netlify.png"],
  ["https://www.taniarascia.com/favicon-32x32.png", "public/seo/favicon-32x32.png"],
  ["https://www.taniarascia.com/manifest.webmanifest", "public/seo/manifest.webmanifest"],
];

async function download([url, destination]) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, Buffer.from(await response.arrayBuffer()));
  return destination;
}

const queue = [...assets];
const completed = [];

await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const asset = queue.shift();
      if (!asset) return;
      completed.push(await download(asset));
    }
  }),
);

console.log(`Downloaded ${completed.length} assets`);
