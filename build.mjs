import {cpSync,mkdirSync,readdirSync,statSync,writeFileSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const base='https://0xsupercai.xyz'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
cpSync('src','dist',{recursive:true})
const urls=[]
for(const file of readdirSync('src',{recursive:true}).sort()){
 if(!file.endsWith('.html')||file==='404.html')continue
 const path='src/'+file
 const date=execFileSync('git',['log','-1','--format=%cI','--',path],{encoding:'utf8'}).trim()||statSync(path).mtime.toISOString()
 const slug=file.replaceAll('\\','/').replace(/(^|\/)index\.html$/,'$1').replace(/\.html$/,'').split('/').map(encodeURIComponent).join('/')
 urls.push('<url><loc>'+base+'/'+slug+'</loc><lastmod>'+date+'</lastmod></url>')
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
