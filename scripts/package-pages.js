import fs from 'node:fs';
import path from 'node:path';

const output=path.resolve('dist');
fs.rmSync(output,{recursive:true,force:true});
fs.mkdirSync(output,{recursive:true});
fs.copyFileSync('index.html',path.join(output,'index.html'));
fs.cpSync('src',path.join(output,'src'),{recursive:true});
for(const name of ['sw.js','manifest.webmanifest'])fs.copyFileSync(path.join('public',name),path.join(output,name));
fs.cpSync(path.join('public','assets'),path.join(output,'assets'),{recursive:true});
fs.writeFileSync(path.join(output,'.nojekyll'),'');
console.log('GitHub Pages files ready in dist/');
