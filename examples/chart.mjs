import {OrbitYao} from '../sdk/node/index.mjs'
const response = await new OrbitYao().calculate('bazi', {
  local:'2001-03-05T08:00', zone:'Asia/Shanghai', sex:'MALE', query:'2024-01-02T07:15'
})
console.log(response.engine, response.requestId, Object.keys(response.result.chart))
