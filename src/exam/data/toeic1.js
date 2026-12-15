import { toeicLR } from './toeicShell'
import { part1, part2, part3, part4 } from './toeic1-listening'
import { part5, part6, part7 } from './toeic1-reading'

export const RAW = [part1, part2, part3, part4, part5, part6, part7]
export default toeicLR({ id: 'toeic-lr-1', title: 'TOEIC Listening & Reading – Đề 1', parts: RAW })
