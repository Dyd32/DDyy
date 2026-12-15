// HSK 3.0 – Cấp 1 – Đề 1 (LingoMix tự soạn theo cấu trúc đề thi mới: 听力 20 câu + 阅读 20 câu)
import { prepare, ZH } from '../build'

const p = (emoji, text) => ({ emoji, text })

// 听力 第三部分: 6 thẻ từ dùng chung
const L3 = [p('', '喝茶'), p('', '再见'), p('', '医院'), p('', '下雨'), p('', '谢谢'), p('', '电影')]
// 阅读 第一部分: 6 tranh dùng chung
const R1 = [p('🛌'), p('🍎'), p('🚕'), p('📞'), p('👨‍🍳'), p('📖')]
// 阅读 第二部分: 6 câu đáp dùng chung
const R2 = [p('', '好的，谢谢！'), p('', '我是中国人。'), p('', '没关系。'), p('', '在学校里。'), p('', '十二点了。'), p('', '他是我哥哥。')]
// 阅读 第三部分: 6 từ dùng chung
const R3 = [p('', '名字'), p('', '漂亮'), p('', '喜欢'), p('', '前面'), p('', '多少'), p('', '睡觉')]

export default prepare({
  id: 'hsk1-1', kind: 'hsk', level: 1, lang: 'zh', pinyin: true, pass: 120,
  title: 'HSK 1 (HSK 3.0) – Đề 1',
  desc: '40 câu · Nghe 20 + Đọc 20 · khoảng 40 phút · đạt 120/200',
  sections: [
    {
      id: 'L', name: '听力 Nghe', type: 'listening',
      parts: [
        { id: 'L1', name: '第一部分', short: 'Nghe cụm từ, chọn tranh', vi: 'Nghe 1 cụm từ (2 lần), chọn tranh đúng trong 3 tranh A–C.', groups: [
          ZH({ lines: [['W', '三个杯子']], questions: [{ options: [p('🥤🥤'), p('🥤🥤🥤'), p('🍵🍵🍵🍵')], answer: 1, explain: '三个杯子 = ba cái cốc.' }] }),
          ZH({ lines: [['M', '看书']], questions: [{ options: [p('📺'), p('✍️'), p('📖')], answer: 2, explain: '看书 = đọc sách.' }] }),
          ZH({ lines: [['W', '在医院']], questions: [{ options: [p('🏥'), p('🏫'), p('🏪')], answer: 0, explain: '医院 = bệnh viện.' }] }),
          ZH({ lines: [['M', '很热']], questions: [{ options: [p('❄️'), p('☀️🥵'), p('🌧️')], answer: 1, explain: '热 = nóng.' }] }),
          ZH({ lines: [['W', '开车']], questions: [{ options: [p('🚲'), p('✈️'), p('🚗')], answer: 2, explain: '开车 = lái xe ô tô.' }] }),
        ] },
        { id: 'L2', name: '第二部分', short: 'Nghe câu hỏi, chọn câu trả lời', vi: 'Nghe 1 câu hỏi, chọn câu trả lời phù hợp.', groups: [
          ZH({ lines: [['M', '你叫什么名字？']], questions: [{ options: ['我很好。', '我叫王明。', '我是学生。'], answer: 1, explain: 'Hỏi tên → 我叫…' }] }),
          ZH({ lines: [['W', '你家有几口人？']], questions: [{ options: ['四口人。', '在北京。', '八点。'], answer: 0, explain: '几口人 = mấy người → 四口人.' }] }),
          ZH({ lines: [['M', '你今天去哪儿？']], questions: [{ options: ['很高兴。', '星期一。', '去商店。'], answer: 2, explain: '去哪儿 = đi đâu → 去商店.' }] }),
          ZH({ lines: [['W', '这个苹果多少钱？']], questions: [{ options: ['五块钱。', '三个。', '很好吃。'], answer: 0, explain: '多少钱 = bao nhiêu tiền.' }] }),
          ZH({ lines: [['M', '你会说汉语吗？']], questions: [{ options: ['他是老师。', '会一点儿。', '我不喝。'], answer: 1, explain: '会说汉语吗 → 会一点儿 (biết một chút).' }] }),
        ] },
        { id: 'L3', name: '第三部分', short: 'Nghe hội thoại, chọn thẻ từ', vi: 'Nghe đoạn hội thoại ngắn, chọn thẻ từ (A–F) phù hợp với nội dung.', groups: [
          ZH({ cards: L3, lines: [['W', '你想喝什么？'], ['M', '我想喝茶。']], questions: [{ options: L3, answer: 0, explain: '想喝茶 = muốn uống trà.' }] }),
          ZH({ cards: L3, lines: [['M', '明天见！'], ['W', '好，明天见！']], questions: [{ options: L3, answer: 1, explain: '明天见 = mai gặp → chào tạm biệt 再见.' }] }),
          ZH({ cards: L3, lines: [['W', '外面怎么样？'], ['M', '下雨了，别出去。']], questions: [{ options: L3, answer: 3, explain: '下雨了 = trời mưa rồi.' }] }),
          ZH({ cards: L3, lines: [['M', '这本书给你。'], ['W', '太好了，谢谢你！']], questions: [{ options: L3, answer: 4, explain: 'Nhận quà → 谢谢.' }] }),
          ZH({ cards: L3, lines: [['W', '晚上我们去看电影，好吗？'], ['M', '好啊！']], questions: [{ options: L3, answer: 5, explain: '看电影 = xem phim.' }] }),
        ] },
        { id: 'L4', name: '第四部分', short: 'Nghe câu + câu hỏi', vi: 'Nghe 1 câu nói và 1 câu hỏi, chọn đáp án (có tranh + chữ).', groups: [
          ZH({ lines: [['W', '我喜欢小狗，不太喜欢小猫。']], ask: '她喜欢什么？', questions: [{ options: [p('🐶', '小狗'), p('🐱', '小猫'), p('🐟', '鱼')], answer: 0, explain: 'Cô ấy thích chó con (小狗).' }] }),
          ZH({ lines: [['M', '我的电话是三九六八。']], ask: '他的电话是多少？', questions: [{ options: [p('', '3698'), p('', '3968'), p('', '6938')], answer: 1, explain: '三九六八 = 3968.' }] }),
          ZH({ lines: [['W', '下午我去火车站接朋友。']], ask: '她下午去哪儿？', questions: [{ options: [p('🏫', '学校'), p('🚉', '火车站'), p('✈️', '飞机场')], answer: 1, explain: '火车站 = ga tàu hoả.' }] }),
          ZH({ lines: [['M', '我儿子今年七岁了。']], ask: '他儿子几岁了？', questions: [{ options: [p('', '1岁'), p('', '17岁'), p('', '7岁')], answer: 2, explain: '七岁 = 7 tuổi.' }] }),
          ZH({ lines: [['W', '我们明天上午九点在学校见。']], ask: '他们什么时候见面？', questions: [{ options: [p('🕘', '明天上午'), p('🌙', '今天晚上'), p('🕓', '明天下午')], answer: 0, explain: '明天上午九点 = 9 giờ sáng mai.' }] }),
        ] },
      ],
    },
    {
      id: 'R', name: '阅读 Đọc', type: 'reading', minutes: 20,
      parts: [
        { id: 'R1', name: '第一部分', short: 'Ghép câu với tranh', vi: 'Ghép mỗi câu với 1 trong 6 tranh (A–F); thừa 1 tranh.', groups: [
          { cards: R1, questions: [{ q: '我想吃一个苹果。', options: R1, answer: 1, explain: '苹果 = quả táo.' }] },
          { cards: R1, questions: [{ q: '太晚了，我要睡觉了。', options: R1, answer: 0, explain: '睡觉 = đi ngủ.' }] },
          { cards: R1, questions: [{ q: '我爸爸在饭店做饭。', options: R1, answer: 4, explain: '做饭 = nấu ăn → đầu bếp.' }] },
          { cards: R1, questions: [{ q: '我们坐出租车去吧。', options: R1, answer: 2, explain: '出租车 = taxi.' }] },
          { cards: R1, questions: [{ q: '喂，你在哪儿？', options: R1, answer: 3, explain: '喂 = alô → gọi điện thoại.' }] },
        ] },
        { id: 'R2', name: '第二部分', short: 'Chọn câu đáp phù hợp', vi: 'Chọn câu (A–F) trả lời hoặc nối tiếp phù hợp với mỗi câu.', groups: [
          { cards: R2, questions: [{ q: '你是哪国人？', options: R2, answer: 1, explain: 'Người nước nào → 我是中国人.' }] },
          { cards: R2, questions: [{ q: '对不起，我来晚了。', options: R2, answer: 2, explain: 'Xin lỗi → 没关系 (không sao).' }] },
          { cards: R2, questions: [{ q: '现在几点了？', options: R2, answer: 4, explain: 'Mấy giờ → 十二点了.' }] },
          { cards: R2, questions: [{ q: '那个人是谁？', options: R2, answer: 5, explain: 'Người kia là ai → anh trai tôi.' }] },
          { cards: R2, questions: [{ q: '请喝茶。', options: R2, answer: 0, explain: 'Mời uống trà → 好的，谢谢.' }] },
        ] },
        { id: 'R3', name: '第三部分', short: 'Chọn từ điền chỗ trống', vi: 'Chọn từ (A–F) điền vào chỗ trống.', groups: [
          { cards: R3, questions: [{ q: '你叫什么（　　）？', options: R3, answer: 0, explain: '叫什么名字 = tên là gì.' }] },
          { cards: R3, questions: [{ q: '这件衣服很（　　）。', options: R3, answer: 1, explain: '漂亮 = đẹp.' }] },
          { cards: R3, questions: [{ q: '我很（　　）看电影。', options: R3, answer: 2, explain: '喜欢 = thích.' }] },
          { cards: R3, questions: [{ q: '这些水果（　　）钱？', options: R3, answer: 4, explain: '多少钱 = bao nhiêu tiền.' }] },
          { cards: R3, questions: [{ q: '商店在学校（　　）。', options: R3, answer: 3, explain: '前面 = phía trước.' }] },
        ] },
        { id: 'R4', name: '第四部分', short: 'Đọc hội thoại, trả lời', vi: 'Đọc đoạn ngắn và câu hỏi, chọn đáp án đúng.', groups: [
          { passages: [{ body: '男：你明天想做什么？\n女：明天是星期六，我想去商店买衣服。' }], questions: [{ q: '女的明天想去哪儿？', options: ['学校', '商店', '医院'], answer: 1, explain: '去商店买衣服 = đi cửa hàng mua quần áo.' }] },
          { passages: [{ body: '女：你认识那个人吗？\n男：认识，她是我们的汉语老师。' }], questions: [{ q: '那个人是做什么的？', options: ['医生', '学生', '老师'], answer: 2, explain: '汉语老师 = giáo viên tiếng Trung.' }] },
          { passages: [{ body: '我家有一只小猫，它很喜欢在椅子下面睡觉。' }], questions: [{ q: '小猫喜欢在哪儿睡觉？', options: ['椅子下面', '桌子上面', '电脑前面'], answer: 0, explain: '椅子下面 = dưới ghế.' }] },
          { passages: [{ body: '男：你昨天怎么没来学校？\n女：我昨天生病了，去医院了。' }], questions: [{ q: '女的昨天去哪儿了？', options: ['学校', '医院', '朋友家'], answer: 1, explain: 'Hôm qua bị ốm nên đi bệnh viện.' }] },
          { passages: [{ body: '今天很冷，我们不出去了，在家里喝茶、看电视吧。' }], questions: [{ q: '他们今天想做什么？', options: ['去饭店', '去买东西', '在家看电视'], answer: 2, explain: '在家里…看电视 = ở nhà xem TV.' }] },
        ] },
      ],
    },
  ],
})
