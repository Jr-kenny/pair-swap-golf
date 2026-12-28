import fs from"fs"
fs.readdirSync("/input").map(n=>fs.writeFileSync("/output/"+n.slice(0,-2)+"out",fs.readFileSync("/input/"+n,"utf8").replace(/([^\n])([^\n])/gu,"$2$1")))