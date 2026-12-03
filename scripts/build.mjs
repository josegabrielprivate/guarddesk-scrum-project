import fs from 'node:fs/promises';
await fs.mkdir('dist/src',{recursive:true});
for(const file of ['index.html','styles.css','src/app.mjs','src/core.mjs'])await fs.copyFile(file,`dist/${file}`);
console.log('Built four static application files in dist/');
