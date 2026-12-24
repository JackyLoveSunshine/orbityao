import {OrbitYao} from '../sdk/node/index.mjs'
const response = await new OrbitYao().calculate('meihua', {count:5, branch:'WU'}, 'count')
console.log(response.engine, response.requestId, response.result.sections.length)
