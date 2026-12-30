const fs=require('fs');let s=fs.readFileSync(process.argv[2],'utf8');if(s){let a=s.split('\n');if(a[a.length-1]==='')a.pop();process.stdout.write(a.reverse().join('\n')+'\n');}
