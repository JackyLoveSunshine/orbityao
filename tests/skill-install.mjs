import assert from 'node:assert/strict'
import {mkdirSync,mkdtempSync,readdirSync,readFileSync,rmSync,writeFileSync,symlinkSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const root=fileURLToPath(new URL('../',import.meta.url))
const dir=mkdtempSync(join(tmpdir(),'oy path '))
const run=(...args)=>spawnSync(process.execPath,args,{cwd:dir,env:{},encoding:'utf8'})
const installer=join(root,'skills/install.mjs')
const install=(...args)=>run(installer,...args)
try{
  assert.equal(install('other').status,1)
  for(const [host,parent] of [['codex','.agents'],['claude','.claude']]){
    const fresh=install(host,dir)
    assert.equal(fresh.status,0,fresh.stderr)
    assert.match(fresh.stdout,/Installed OrbitYao Skill 0\.1\.1/)
    assert.deepEqual(readdirSync(join(dir,parent)),['skills'])
    const old=mkdtempSync(join(dir,'旧版 empty '))
    const residual=join(old,parent,'skills/orbityao')
    mkdirSync(residual,{recursive:true})
    const recovery=install(host,old)
    assert.equal(recovery.status,0,recovery.stderr)
    assert.deepEqual(readFileSync(join(residual,'SKILL.md')),readFileSync(join(root,'skills/orbityao/SKILL.md')))

    const again=install(host)
    assert.equal(again.status,0)
    assert.match(again.stdout,/Already installed/)
    const skill=join(dir,parent,'skills/orbityao')
    const reader=join(skill,'scripts/example.mjs')
    assert.equal(run(reader,'bazi').status,2)
    const card=JSON.parse(run(reader,'bazi',root).stdout)
    assert.equal(card.chart.day,'丁卯')
    assert.equal(card.tables.professional.length,11)
    const existing=join(skill,'SKILL.md')
    writeFileSync(existing,'local edit')
    assert.equal(install(host).status,2)
    assert.equal(readFileSync(existing,'utf8'),'local edit')
  }
  // A failed copy or publish must not leave a discoverable partial Skill.
  for(const method of ['cpSync','renameSync']){
    const project=mkdtempSync(join(dir,'failed '))
    const stub=join(project,'fail.cjs')
    writeFileSync(stub,`const fs=require('node:fs')
      fs.${method}=()=>{throw new Error('simulated failure')}
      require('node:module').syncBuiltinESMExports()`)
    assert.equal(run('--require',stub,installer,'codex',project).status,1)
    assert.deepEqual(readdirSync(join(project,'.agents')),['skills'])
    assert.deepEqual(readdirSync(join(project,'.agents/skills')),[])
    assert.equal(install('codex',project).status,0)
  }
  if(process.platform==='win32'){
    const busy=mkdtempSync(join(dir,'busy '))
    mkdirSync(join(busy,'.agents/skills/orbityao'),{recursive:true})
    const stub=join(busy,'busy.cjs')
    writeFileSync(stub,`const fs=require('node:fs')
      for(const name of ['rmdirSync','renameSync']){
        const original=fs[name]
        fs[name]=(...args)=>{
          fs[name]=original
          require('node:module').syncBuiltinESMExports()
          throw Object.assign(new Error('busy'),{code:'EPERM'})
        }
      }
      require('node:module').syncBuiltinESMExports()`)
    const result=run('--require',stub,installer,'codex',busy)
    assert.equal(result.status,0,result.stderr)
    assert.equal(install('codex',busy).status,0)
  }
  const targetProject=mkdtempSync(join(dir,'target link '))
  const other=mkdtempSync(join(dir,'untouched '))
  mkdirSync(join(targetProject,'.agents/skills'),{recursive:true})
  symlinkSync(other,join(targetProject,'.agents/skills/orbityao'),'junction')
  assert.equal(install('codex',targetProject).status,1)
  assert.deepEqual(readdirSync(other),[])
  const linkProject=mkdtempSync(join(dir,'links'))
  symlinkSync(dir,join(linkProject,'.agents'),'junction')
  assert.equal(install('codex',linkProject).status,1)
  assert.equal(existsSync(join(dir,'skills')),false)
}finally{rmSync(dir,{recursive:true,force:true})}
const {sections,professional}=JSON.parse(readFileSync(join(root,'samples/bazi.json'))).response.result
assert.deepEqual(sections.find(t=>t.title==='四柱详盘').rows.slice(-2),[
  ['日干十二运','帝旺','死','病','衰'],['本柱自坐','死','绝','病','衰']])
assert.deepEqual(professional.find(t=>t.title==='十二运 · 分组口径').rows,[
  ['柱位','日干十二运','本柱自坐'],['年柱','临官','长生'],['月柱','长生','绝'],
  ['日柱','沐浴','沐浴'],['时柱','冠带','衰']])
console.log('PASS fresh installs, empty recovery, conflicts, failure cleanup, paths, links, summary and both BaZi tables')
