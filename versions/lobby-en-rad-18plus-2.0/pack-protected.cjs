const {createCipheriv,createDecipheriv,createHash,randomBytes} = require('node:crypto');
const {mkdirSync,readFileSync,writeFileSync} = require('node:fs');
const {join} = require('node:path');

function seal(data,key) {
  const nonce=randomBytes(12);
  const cipher=createCipheriv('aes-256-gcm',key,nonce);
  return Buffer.concat([nonce,cipher.update(data),cipher.final(),cipher.getAuthTag()]);
}

function open(payload,key) {
  if(payload.length<28)throw new Error('Bestand is onvolledig.');
  const cipher=createDecipheriv('aes-256-gcm',key,payload.subarray(0,12));
  cipher.setAuthTag(payload.subarray(-16));
  return Buffer.concat([cipher.update(payload.subarray(12,-16)),cipher.final()]);
}

try {
  const [action,keyFile,input,output,source]=process.argv.slice(2);
  if(!['pack','unpack'].includes(action)||!keyFile||!input||!output)
    throw new Error('Gebruik pack <sleutelbestand> <bundel> <map> [bronarchief] of unpack <sleutelbestand> <versleuteld-bestand> <uitvoerbestand>.');
  const access=readFileSync(keyFile,'utf8').trim();
  const key=Buffer.from(access,'base64url');
  if(key.length!==32||!/^[a-zA-Z0-9_-]{43}$/.test(access))throw new Error('Ongeldig sleutelbestand.');
  const data=readFileSync(input);
  if(action==='unpack') {
    writeFileSync(output,open(data,key),{mode:0o600});
  } else {
    const app=data.toString('utf8');
    if(!app.includes('data-bundled-preview')||app.includes(access))throw new Error('Controleer de gamebundel.');
    const encrypted=seal(data,key);
    if(!open(encrypted,key).equals(data))throw new Error('Integriteitscontrole is mislukt.');
    const revision=createHash('sha256').update(encrypted).digest('hex').slice(0,16);
    const template=readFileSync(join(__dirname,'protected-preview.html'),'utf8');
    const html=template.replaceAll('__REVISION__',revision);
    mkdirSync(output,{recursive:true,mode:0o700});
    writeFileSync(join(output,'index.html'),html,{mode:0o600});
    writeFileSync(join(output,'game.enc'),encrypted,{mode:0o600});
    if(source)writeFileSync(join(output,'source.enc'),seal(readFileSync(source),key),{mode:0o600});
    const embedded=html.replace('  <script>','  <script id="embedded-game" type="application/octet-stream">'+
      encrypted.toString('base64')+'</script>\n  <script>').replace(
      /        const response=await fetch[^\n]+\n        if\(!response\.ok\)[^\n]+\n        const bytes=[^\n]+/,
      "        const bytes=Uint8Array.from(atob(document.getElementById('embedded-game').textContent),char=>char.charCodeAt(0));"
    );
    if(embedded.includes("await fetch('./game.enc"))throw new Error('Losse preview verwijst nog naar game.enc.');
    writeFileSync(join(output,'speeltest.html'),embedded,{mode:0o600});
  }
  console.log('Afgeschermde bestanden gecontroleerd.');
}catch(error){
  console.error(error.message);
  process.exitCode=1;
}
