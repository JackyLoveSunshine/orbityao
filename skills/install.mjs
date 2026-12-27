// Project-local only. Keep existing installs. Check the project directory and its install subdirectories.
import {cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmdirSync, rmSync} from 'node:fs'
import {dirname,join,resolve} from 'node:path'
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
// Windows may briefly keep a directory busy. Retry only a single filesystem
// operation, checking the destination again before each attempt.
function whenFree(operation){
  for(let i=0;;i++){
    try{return operation()}catch(error){
      if(process.platform!=='win32'||i>=4||!['EPERM','EACCES','EBUSY'].includes(error.code)) throw error
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,25*2**i)
    }
  }
}
// Only copy to a missing path. Node versions differ when errorOnExist meets an existing directory.
// Keep staging outside host discovery and publish the verified tree in one rename.
function publish(dest,expected,empty){
  const stage=mkdtempSync(join(dirname(dirname(dest)),'.orbityao-'))
  const copy=join(stage,'orbityao')
  try{
    cpSync(source,copy,{recursive:true,force:false,errorOnExist:true})
    if(JSON.stringify(inventory(copy))!==expected) throw Error()
    folder(dirname(dirname(dest)))
    folder(dirname(dest))
    if(empty) whenFree(()=>{
      const current=lstatSync(dest,{bigint:true})
      if(!current.isDirectory()||current.dev!==empty.dev||current.ino!==empty.ino) throw Error()
      rmdirSync(dest)
    })
    whenFree(()=>{
      if(lstatSync(dest,{throwIfNoEntry:false})) throw Error()
      renameSync(copy,dest)
    })
  }finally{
    rmSync(stage,{recursive:true,force:true,maxRetries:3})
  }
}
try{
  let dest=resolve(directory??'.')
  folder(dest)
  folder(source)
  const expected=JSON.stringify(inventory(source))
  if(!lstatSync(join(source,'SKILL.md')).isFile()) throw Error()
  for(const part of [host==='codex'?'.agents':'.claude','skills']){
    dest=join(dest,part)
    if(!lstatSync(dest,{throwIfNoEntry:false})) mkdirSync(dest)
    folder(dest)
  }
  dest=join(dest,'orbityao')
  const current=lstatSync(dest,{throwIfNoEntry:false,bigint:true})
  if(current) folder(dest)
  if(!current||readdirSync(dest).length===0){
    publish(dest,expected,current)
    console.log('Installed OrbitYao Skill 0.1.1. Reopen your project.')
  }else if(JSON.stringify(inventory(dest))===expected){
    console.log('Already installed: OrbitYao Skill 0.1.1')
  }else{
    console.error('Existing copy differs. Compare and back it up first. No files replaced.')
    process.exitCode=2
  }
}catch(error){
  const reason=[error.syscall,error.code].filter(x=>typeof x==='string'&&/^[a-zA-Z0-9_]+$/.test(x)).join(' ')
  if(reason) console.error(reason)
  console.error('Install stopped. Check project path, permissions, links and any partial copy.')
  process.exitCode=1
}
