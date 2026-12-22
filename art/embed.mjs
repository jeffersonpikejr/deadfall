#!/usr/bin/env node
// Writes the baked sheets in art/out into index.html, between the ART markers, so the game stays one file.  node art/embed.mjs [--from DIR]
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const ART=path.dirname(fileURLToPath(import.meta.url)), a=process.argv.indexOf('--from'), OUT=a<0?path.join(ART,'out'):path.resolve(process.argv[a+1]), HTML=path.join(path.dirname(ART),'index.html');
const files=fs.readdirSync(OUT).filter(f=>/\.(webp|png)$/.test(f)&&!f.endsWith('.sheet.png')&&fs.existsSync(path.join(OUT,f.replace(/\.\w+$/,'.json')))).sort(); let kb=0;   // png: drafts from bake.mjs --preview
const sheets=files.map(f=>{ const n=f.replace(/\.\w+$/,''), j=JSON.parse(fs.readFileSync(path.join(OUT,n+'.json'))), b=fs.readFileSync(path.join(OUT,f)); kb+=b.length/1024; return `{n:${JSON.stringify(n)},s:${JSON.stringify(j.s)},src:"data:image/${f.endsWith('.png')?'png':'webp'};base64,${b.toString('base64')}"}`; });
const A='<!-- ART: baked by art/bake.mjs, written by art/embed.mjs. Do not edit by hand. -->', Z='<!-- /ART -->'; let h=fs.readFileSync(HTML,'utf8'); const i=h.indexOf(A), k=h.indexOf(Z); if(i<0||k<0) throw new Error('No ART markers in index.html');
fs.writeFileSync(HTML,h.slice(0,i)+A+'\n<script>\nwindow.DEADFALL_ART=[\n'+sheets.join(',\n')+'\n];\n</script>\n'+h.slice(k)); console.log(`${files.length} sheets, ${kb.toFixed(0)} KB of images, index.html ${(fs.statSync(HTML).size/1048576).toFixed(2)} MB`);
