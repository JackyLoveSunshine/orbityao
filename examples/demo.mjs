import {demo, listDemos} from '../sdk/node/demo.mjs'

const args = process.argv.slice(2)
if (args.length === 1 && args[0] === '--list') {
  console.log(listDemos().join('\n'))
} else if (args.length === 1 && listDemos().includes(args[0])) {
  console.log(JSON.stringify(demo(args[0]), null, 2))
} else {
  if (args.length === 0) console.error('Usage: node examples/demo.mjs --list | SAMPLE_ID')
  else if (args.length > 1 || ['{', '['].includes(args[0].trimStart()[0])) {
    console.error('Offline demos accept one fixed ID. Custom input requires live production access.')
  } else console.error('Unknown sample ID. Use --list to see the available IDs.')
  process.exitCode = 1
}
