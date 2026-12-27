// Project-local only. Keep existing installs. Check the project directory and its install subdirectories.
import {cpSync, lstatSync, mkdirSync, readFileSync, readdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const source=fileURLToPath(new URL('./orbityao',import.meta.url))
const [host,directory,...extra]=process.argv.slice(2)
if(!['codex','claude'].includes(host)||extra.length||directory===''){
  console.error('Usage: node skills/install.mjs codex|claude [existing-project-directory]')
  process.exit(1)
}
function folder(path){
  if(!lstatSync(path).isDirectory()) throw Error()
}
function inventory(path){
  const entries=[]
  for(const name of readdirSync(path).sort()){
    const child=join(path,name), stat=lstatSync(child)
    if(stat.isDirectory()) entries.push([name,inventory(child)])
    else if(stat.isFile()) entries.push([name,readFileSync(child,'base64')])
    else throw Error()
  }
  return entries
}
try{
  let dest=resolve(directory??'.')
  folder(dest)
  folder(source)
  const expected=JSON.stringify(inventory(source))
  for(const part of [host==='codex'?'.agents':'.claude','skills']){
    dest=join(dest,part)
    if(!lstatSync(dest,{throwIfNoEntry:false})) mkdirSync(dest)
    folder(dest)
  }
  dest=join(dest,'orbityao')
  if(lstatSync(dest,{throwIfNoEntry:false})){
    folder(dest)
    if(JSON.stringify(inventory(dest))===expected) console.log('Already installed: OrbitYao Skill 0.1.0')
    else {
      console.error('Existing copy differs. Compare and back it up first. No files replaced.')
      process.exitCode=2
    }
  }else{
    mkdirSync(dest)
    cpSync(source,dest,{recursive:true,force:false,errorOnExist:true})
    if(JSON.stringify(inventory(dest))!==expected) throw Error()
    console.log('Installed OrbitYao Skill 0.1.0. Reopen your project.')
  }
}catch{
  console.error('Install stopped. Check project path, permissions, links and any partial copy.')
  process.exitCode=1
}
