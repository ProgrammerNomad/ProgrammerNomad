const repos=require('./content/github-repos.json'),fs=require('fs');
const data={};let i=0;
async function worker(){
while(i<repos.length){
const r=repos[i++];
try{
const res=await fetch(r.url,{redirect:'error'});
if(!res.ok){console.log(r.name,res.status); if(res.status===429) return; continue}
const html=await res.text(), raw=html.match(/<script type="application\/json" data-target="react-app.embeddedData">([\s\S]*?)<\/script>/);
const p=JSON.parse(raw[1]).payload,route=p.codeViewRepoRoute;
data[r.name]={branch:p.repo.defaultBranch,files:route.tree.items.map(x=>x.name),parent:p.repo.parent?.nameWithOwner};
fs.writeFileSync('.evidence.json',JSON.stringify(data,null,2));
}catch(e){console.log(r.name,e.message);if(!Object.keys(data).length)return}
await new Promise(r=>setTimeout(r,750));
}}
Promise.all([worker(),worker()]).then(()=>console.log(Object.keys(data).length))
