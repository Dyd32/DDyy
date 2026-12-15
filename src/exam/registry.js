import toeic1, { RAW as RAW1 } from './data/toeic1'
import toeic2, { RAW as RAW2 } from './data/toeic2'
import { mixToeic } from './data/toeicShell'
import toeicSw1 from './data/toeic-sw1'
import hsk1 from './data/hsk1'
import hsk2 from './data/hsk2'
import hsk3 from './data/hsk3'

export const MC_EXAMS = [toeic1, toeic2, hsk1, hsk2, hsk3]
export const SW_EXAMS = [toeicSw1]
export const getExam = (id) => MC_EXAMS.find((e) => e.id === id)

// Mỗi lần gọi tạo một đề TOEIC mới bằng cách trộn các đề hiện có
export const newToeicMix = () => mixToeic([RAW1, RAW2])
