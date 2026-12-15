import { toeicLR } from './toeicShell'
import { part1, part2, part3, part4 } from './toeic2-listening'
import { part5, part6, part7 } from './toeic2-reading'

export const RAW = [part1, part2, part3, part4, part5, part6, part7]
export default toeicLR({ id: 'toeic-lr-2', title: 'TOEIC Listening & Reading – Đề 2', parts: RAW })
