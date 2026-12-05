// Usage: npm i csso@5 && node tools/build-min.js ghl-snippets/home-v3.html ghl-snippets/home-v3.min.html
// Re-run after every change to the source file so the paste copy never drifts.
// Comments are stripped BEFORE minifying, so a '<style>' mentioned in a changelog can't be mistaken for a real tag.
// Builds a paste-ready minified copy of a GHL snippet: CSS minified (csso, no restructuring),
// HTML comments removed except a short header naming the source file and version.
const fs=require('fs'); const csso=require('csso');
const [src,out]=process.argv.slice(2);
let s=fs.readFileSync(src,'utf8');
const ver=(s.match(/c360-homepage-(v[\d.]+)\.html/)||[])[1]||'';
s=s.replace(/<!--[\s\S]*?-->/g,'');
s=s.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g,(m,attrs,css)=>'<style'+attrs+'>'+csso.minify(css,{restructure:false,comments:false}).css+'</style>');
s=s.replace(/\n\s*\n+/g,'\n');
s='<!-- Complete360 Homepage '+ver+' | MINIFIED paste copy, built from ghl-snippets/home-v3.html (edit that file, not this one; changelog lives there) -->\n'+s.trim()+'\n';
fs.writeFileSync(out,s);
console.log('in',fs.statSync(src).size,'out',fs.statSync(out).size);
