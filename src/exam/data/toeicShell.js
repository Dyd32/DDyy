import { prepare } from '../build'

// Khung đề TOEIC L&R dùng chung cho mọi đề
export const toeicLR = ({ id, title, parts: [part1, part2, part3, part4, part5, part6, part7] }) => prepare({
  id,
  kind: 'toeic-lr',
  lang: 'en',
  title,
  desc: '200 câu · 7 Part · khoảng 2 giờ · quy ra thang 10–990',
  sections: [
    {
      id: 'L', name: 'Listening', type: 'listening', minutes: 45,
      parts: [
        { id: 'P1', name: 'Part 1 · Photographs', short: 'Mô tả tranh', groups: part1,
          directions: 'You will hear four statements about each picture. The statements are not printed and are spoken only once. Choose the statement that best describes the picture.',
          vi: 'Nghe 4 câu mô tả cho mỗi bức tranh (không in ra, chỉ đọc 1 lần) và chọn câu mô tả đúng nhất.' },
        { id: 'P2', name: 'Part 2 · Question–Response', short: 'Hỏi – đáp', groups: part2,
          directions: 'You will hear a question or statement followed by three responses. They are not printed and are spoken only once. Choose the best response.',
          vi: 'Nghe 1 câu hỏi hoặc câu nói và 3 lời đáp, chọn lời đáp phù hợp nhất.' },
        { id: 'P3', name: 'Part 3 · Conversations', short: 'Hội thoại', groups: part3,
          directions: 'You will hear conversations between two or more people. Answer three questions about each conversation. The questions are printed and will also be spoken.',
          vi: 'Nghe hội thoại giữa 2–3 người; mỗi bài có 3 câu hỏi in sẵn. Hãy đọc trước câu hỏi trong lúc chờ.' },
        { id: 'P4', name: 'Part 4 · Talks', short: 'Bài nói', groups: part4,
          directions: 'You will hear short talks given by a single speaker. Answer three questions about each talk.',
          vi: 'Nghe bài nói của 1 người (thông báo, tin nhắn thoại, quảng cáo…); mỗi bài 3 câu hỏi.' },
      ],
    },
    {
      id: 'R', name: 'Reading', type: 'reading', minutes: 75,
      parts: [
        { id: 'P5', name: 'Part 5 · Incomplete Sentences', short: 'Điền câu', groups: part5,
          directions: 'A word or phrase is missing in each sentence. Choose the best answer to complete the sentence.',
          vi: 'Chọn từ/cụm từ đúng điền vào chỗ trống (ngữ pháp + từ vựng). Mục tiêu: dưới 20 giây/câu.' },
        { id: 'P6', name: 'Part 6 · Text Completion', short: 'Điền đoạn văn', groups: part6,
          directions: 'Read the texts. A word, phrase, or sentence is missing in parts of each text. Choose the best answer to complete the text.',
          vi: 'Điền từ hoặc chèn câu vào đoạn văn. Mỗi bài có 1 câu chèn cả câu, cần đọc ý trước và sau.' },
        { id: 'P7', name: 'Part 7 · Reading Comprehension', short: 'Đọc hiểu', groups: part7,
          directions: 'Read a selection of texts, such as e-mails, articles, and notices. Each text or set of texts is followed by several questions. Choose the best answer.',
          vi: 'Đọc hiểu đoạn đơn, đoạn kép, đoạn ba. Chú ý câu hỏi suy luận, câu hỏi chèn câu và câu hỏi nối thông tin giữa các đoạn.' },
      ],
    },
  ],
})

/** Đề trộn: mỗi nhóm câu bốc ngẫu nhiên từ một trong các đề có cùng cấu trúc */
export function mixToeic(sources) {
  const pick = (k) => sources[0][k].map((_, i) => sources[Math.floor(Math.random() * sources.length)][k][i] || sources[0][k][i])
  const parts = [0, 1, 2, 3, 4, 5, 6].map(pick)
  const stamp = new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })
  const exam = toeicLR({ id: 'toeic-lr-mix', title: `TOEIC L&R – Đề trộn (${stamp})`, parts })
  exam.mix = true
  return exam
}
