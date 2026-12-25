import {readFileSync} from 'node:fs'

const ids = [
  'bazi', 'ziwei', 'ziwei_lunar', 'ziwei_stars', 'ziwei_fly', 'ziwei_software',
  'qimen', 'qimen_qin', 'qimen_cycle', 'meihua', 'meihua_count', 'meihua_tone',
  'meihua_knife', 'meihua_ox', 'liuren', 'liuren_book', 'liuren_clock',
  'liuyao', 'liuyao_count', 'liuyao_tone', 'liuyao_knife', 'liuyao_ox',
  'liuyao_coins', 'liuyao_coins2', 'liuyao_stalk', 'liuyao_castTime',
  'bazi_zichu_v2', 'bazi_common_v2', 'ziwei_software_v2', 'qimen_qin_chart_v2',
  'bazi_common_calendar_v2', 'qimen_zichu_v2', 'qimen_common_rotating_v2', 'liuren_branch_depth_v2'
]
export function listDemos() { return [...ids] }

export function demo(id) {
  if (arguments.length !== 1 || !ids.includes(id)) throw new TypeError('Choose one ID from listDemos()')
  const file = new URL('../../samples/' + id + '.json', import.meta.url)
  return JSON.parse(readFileSync(file, 'utf8'))
}
