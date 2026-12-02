const fs=require("fs");let s=fs.readFileSync("index.html","utf8");
const rep=(a,b)=>{const c=s.split(a).length-1;if(c!==1){console.log("مشكلة ("+c+"):",a.slice(0,45));process.exit(1)}s=s.replace(a,()=>b)};
rep("</style>",".item[data-h]{border:2px solid var(--feed);font-weight:700;font-size:17px}h1.fr2{border:2px solid #f5c84c;border-radius:10px;padding:2px 14px;flex:0 1 auto;margin-inline-end:auto}</style>");
rep('cur=()=>houseView(farmId,hid,hname);head(hname,()=>housesView(farmId));','cur=()=>houseView(farmId,hid,hname);head(hname,()=>housesView(farmId));$("#title").className="fr2";');
fs.writeFileSync("index.html",s);console.log("تم");
