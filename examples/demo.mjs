import {demo, listDemos} from '../sdk/node/demo.mjs'

const args = process.argv.slice(2)
if (args.length === 1 && args[0] === '--list') {
  console.log(listDemos().join('\n'))
} else if (args.length === 1 && listDemos().includes(args[0])) {
  console.log(JSON.stringify(demo(args[0]), null, 2))
} else {
  console.error('Usage: node examples/demo.mjs --list | SAMPLE_ID')
  process.exitCode = 1
}
