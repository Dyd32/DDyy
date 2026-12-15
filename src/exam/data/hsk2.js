// HSK 3.0 – Cấp 2 – Đề 1 (LingoMix tự soạn: 听力 25 + 阅读 25 + 书写 10)
import { prepare, ZH } from '../build'

const p = (emoji, text) => ({ emoji, text })

const LA = [p('🏊'), p('🧑‍💻'), p('🍜'), p('⚽'), p('🛍️'), p('🚌')]
const LB = [p('☔'), p('🎂'), p('🏥'), p('📚'), p('☕'), p('🚴')]
const RP = [p('🏃'), p('🧧'), p('🍉'), p('✈️'), p('🎤'), p('🧹')]
const RW = [p('', '准备'), p('', '已经'), p('', '一起'), p('', '因为'), p('', '比'), p('', '离')]
const D1 = [p('', '你的手机找到了吗？'), p('', '外面下雪了，多穿点儿衣服。'), p('', '我们坐地铁去吧，比较快。'), p('', '这是我妹妹，她今年上大学。'), p('', '你的汉语说得越来越好了。'), p('', '服务员，再来一碗米饭。')]
const D2 = [p('', '没问题，我帮你问问。'), p('', '已经三个小时了。'), p('', '我觉得红色的更好看。'), p('', '周末我常常去爬山。'), p('', '不用了，我自己能做。'), p('', '他去北京出差了。')]
const COMP = [p('', '亻'), p('', '氵'), p('', '口'), p('', '女'), p('', '木'), p('', '日')]

export default prepare({
  id: 'hsk2-1', kind: 'hsk', level: 2, lang: 'zh', pinyin: true, pass: 180,
  title: 'HSK 2 (HSK 3.0) – Đề 1',
  desc: '60 câu · Nghe 25 + Đọc 25 + Viết 10 · khoảng 60 phút · đạt 180/300',
  sections: [
    {
      id: 'L', name: '听力 Nghe', type: 'listening',
      parts: [
        { id: 'L1', name: '第一部分', short: 'Nghe câu, chọn tranh', vi: 'Nghe 1 câu (2 lần), chọn tranh đúng trong 3 tranh.', groups: [
          ZH({ lines: [['W', '我每天早上跑步半个小时。']], questions: [{ options: [p('🏃'), p('🏊'), p('🚴')], answer: 0, explain: '跑步 = chạy bộ.' }] }),
          ZH({ lines: [['M', '今天的天气很好，是晴天。']], questions: [{ options: [p('🌧️'), p('❄️'), p('☀️')], answer: 2, explain: '晴天 = trời nắng.' }] }),
          ZH({ lines: [['W', '他正在给妈妈打电话。']], questions: [{ options: [p('📺'), p('📞'), p('💻')], answer: 1, explain: '打电话 = gọi điện.' }] }),
          ZH({ lines: [['M', '桌子上有两个鸡蛋和一杯牛奶。']], questions: [{ options: [p('🥚🥚🥛'), p('🍞🥛'), p('🥚☕')], answer: 0, explain: '两个鸡蛋 + 一杯牛奶.' }] }),
          ZH({ lines: [['W', '我的眼睛有点儿不舒服。']], questions: [{ options: [p('🦷'), p('👂'), p('👁️')], answer: 2, explain: '眼睛 = mắt.' }] }),
        ] },
        { id: 'L2', name: '第二部分', short: 'Nghe hội thoại, chọn tranh A–F', vi: 'Nghe hội thoại ngắn, chọn tranh phù hợp (6 tranh dùng chung cho 5 câu).', groups: [
          ZH({ lines: [['M', '你周末做什么了？'], ['W', '我和朋友去踢足球了。']], questions: [{ options: LA, answer: 3, explain: '踢足球 = đá bóng.' }] }),
          ZH({ lines: [['W', '你饿了吗？'], ['M', '饿了，我们去吃面条吧。']], questions: [{ options: LA, answer: 2, explain: '吃面条 = ăn mì.' }] }),
          ZH({ lines: [['M', '你怎么还在工作？'], ['W', '明天要给经理报告，我得做完。']], questions: [{ options: LA, answer: 1, explain: 'Làm việc trên máy tính.' }] }),
          ZH({ lines: [['W', '车来了吗？'], ['M', '还没呢，我们已经等了二十分钟了。']], questions: [{ options: LA, answer: 5, explain: 'Chờ xe (buýt).' }] }),
          ZH({ lines: [['M', '这件衬衫怎么样？'], ['W', '颜色不错，可是有点儿贵。']], questions: [{ options: LA, answer: 4, explain: 'Đi mua sắm quần áo.' }] }),
          ZH({ lines: [['W', '外面在下雨，你带伞了吗？'], ['M', '带了，在我的包里。']], questions: [{ options: LB, answer: 0, explain: '下雨 + 伞 = ô.' }] }),
          ZH({ lines: [['M', '生日快乐！这是送给你的。'], ['W', '谢谢！我可以现在打开吗？']], questions: [{ options: LB, answer: 1, explain: '生日快乐 = chúc mừng sinh nhật.' }] }),
          ZH({ lines: [['W', '你哪儿不舒服？'], ['M', '我头疼，还有点儿发烧。']], questions: [{ options: LB, answer: 2, explain: 'Đau đầu, sốt → khám bệnh.' }] }),
          ZH({ lines: [['M', '你要喝点儿什么？'], ['W', '一杯咖啡，不要糖。']], questions: [{ options: LB, answer: 4, explain: '咖啡 = cà phê.' }] }),
          ZH({ lines: [['W', '你每天怎么去公司？'], ['M', '骑自行车，二十分钟就到了。']], questions: [{ options: LB, answer: 5, explain: '骑自行车 = đạp xe.' }] }),
        ] },
        { id: 'L3', name: '第三部分', short: 'Hội thoại + câu hỏi', vi: 'Nghe hội thoại và câu hỏi, chọn 1 trong 3 đáp án.', groups: [
          ZH({ lines: [['M', '你什么时候去上海？'], ['W', '下个星期三，坐火车去。']], ask: '女的怎么去上海？', questions: [{ options: ['坐飞机', '坐火车', '开车'], answer: 1, explain: '坐火车 = đi tàu hoả.' }] }),
          ZH({ lines: [['W', '这个西瓜多少钱？'], ['M', '十五块，很甜。']], ask: '西瓜多少钱？', questions: [{ options: ['五块', '十块', '十五块'], answer: 2, explain: '十五块.' }] }),
          ZH({ lines: [['M', '小王今天怎么没来上班？'], ['W', '他孩子生病了，他在医院呢。']], ask: '小王为什么没来上班？', questions: [{ options: ['孩子生病了', '他自己生病了', '他去旅游了'], answer: 0, explain: 'Con anh ấy bị ốm.' }] }),
          ZH({ lines: [['W', '你的房间真干净！'], ['M', '我昨天晚上打扫了两个小时。']], ask: '男的昨天晚上做什么了？', questions: [{ options: ['看电视', '打扫房间', '做作业'], answer: 1, explain: '打扫 = dọn dẹp.' }] }),
          ZH({ lines: [['M', '你姐姐是做什么工作的？'], ['W', '她在一家公司当医生，不，当老师……对不起，是当翻译。']], ask: '女的姐姐做什么工作？', questions: [{ options: ['医生', '老师', '翻译'], answer: 2, explain: 'Đính chính cuối cùng: 当翻译 = làm phiên dịch.' }] }),
          ZH({ lines: [['W', '电影几点开始？'], ['M', '七点半，我们还有四十分钟。']], ask: '现在可能几点？', questions: [{ options: ['六点五十', '七点半', '八点十分'], answer: 0, explain: '7:30 − 40 phút = 6:50.' }] }),
          ZH({ lines: [['M', '你觉得这家饭店怎么样？'], ['W', '菜很好吃，就是人太多了。']], ask: '女的觉得饭店怎么样？', questions: [{ options: ['菜不好吃', '人很多', '很便宜'], answer: 1, explain: '人太多了 = quá đông.' }] }),
          ZH({ lines: [['W', '我找不到我的手机了。'], ['M', '是不是在桌子上？我刚才看见了。']], ask: '手机可能在哪儿？', questions: [{ options: ['包里', '床上', '桌子上'], answer: 2, explain: '在桌子上 = trên bàn.' }] }),
          ZH({ lines: [['M', '你学汉语多长时间了？'], ['W', '快两年了，我是去年一月开始学的。']], ask: '女的学汉语多长时间了？', questions: [{ options: ['差不多两年', '一年', '一个月'], answer: 0, explain: '快两年了 = gần 2 năm.' }] }),
          ZH({ lines: [['W', '我们晚上一起吃饭吧？'], ['M', '对不起，今天晚上我要准备考试。']], ask: '男的今天晚上要做什么？', questions: [{ options: ['吃饭', '准备考试', '去机场'], answer: 1, explain: '准备考试 = ôn thi.' }] }),
        ] },
      ],
    },
    {
      id: 'R', name: '阅读 Đọc', type: 'reading', minutes: 25,
      parts: [
        { id: 'R1', name: '第一部分', short: 'Ghép câu với tranh', vi: 'Ghép câu với 1 trong 6 tranh (A–F).', groups: [
          { questions: [{ q: '这个西瓜又大又甜。', options: RP, answer: 2, explain: '西瓜 = dưa hấu.' }] },
          { questions: [{ q: '新年快乐！这是爷爷给你的红包。', options: RP, answer: 1, explain: '红包 = bao lì xì.' }] },
          { questions: [{ q: '她唱歌唱得非常好听。', options: RP, answer: 4, explain: '唱歌 = hát.' }] },
          { questions: [{ q: '我们坐的飞机下午三点到北京。', options: RP, answer: 3, explain: '飞机 = máy bay.' }] },
          { questions: [{ q: '为了身体健康，他每天都去运动。', options: RP, answer: 0, explain: '运动 = vận động, tập thể dục.' }] },
        ] },
        { id: 'R2', name: '第二部分', short: 'Chọn từ điền chỗ trống', vi: 'Chọn từ (A–F) điền vào chỗ trống.', groups: [
          { questions: [{ q: '你们公司（　　）这儿远吗？', options: RW, answer: 5, explain: 'A 离 B 远/近 = A cách B xa/gần.' }] },
          { questions: [{ q: '今天（　　）昨天冷多了。', options: RW, answer: 4, explain: 'Câu so sánh A 比 B + tính từ.' }] },
          { questions: [{ q: '我们（　　）去公园走走吧。', options: RW, answer: 2, explain: '一起 = cùng nhau.' }] },
          { questions: [{ q: '我（　　）吃过晚饭了，不饿。', options: RW, answer: 1, explain: '已经…了 = đã… rồi.' }] },
          { questions: [{ q: '（　　）下雨，所以比赛没有开始。', options: RW, answer: 3, explain: '因为…所以… = vì… nên…' }] },
        ] },
        { id: 'R3', name: '第三部分', short: 'Chọn câu phù hợp cho hội thoại', vi: 'Chọn câu (A–F) ghép thành hội thoại hợp lý.', groups: [
          { questions: [{ q: '谢谢！我妈妈也说我进步很大。', options: D1, answer: 4, explain: 'Đáp lại lời khen "tiếng Trung ngày càng tốt".' }] },
          { questions: [{ q: '找到了，在出租车上。', options: D1, answer: 0, explain: 'Đáp câu hỏi "tìm thấy điện thoại chưa".' }] },
          { questions: [{ q: '好的，马上就来。', options: D1, answer: 5, explain: 'Phục vụ trả lời khách gọi thêm cơm.' }] },
          { questions: [{ q: '是吗？那我穿那件红色的大衣。', options: D1, answer: 1, explain: 'Đáp lời nhắc mặc thêm áo vì tuyết rơi.' }] },
          { questions: [{ q: '你好！很高兴认识你。', options: D1, answer: 3, explain: 'Chào khi được giới thiệu em gái.' }] },
          { questions: [{ q: '我的电脑坏了，你知道哪儿可以修吗？', options: D2, answer: 0, explain: 'Nhờ giúp → 没问题，我帮你问问.' }] },
          { questions: [{ q: '你等多长时间了？', options: D2, answer: 1, explain: 'Hỏi thời lượng → 已经三个小时了.' }] },
          { questions: [{ q: '我给你买了一个蛋糕，要我帮你切吗？', options: D2, answer: 4, explain: 'Từ chối lời đề nghị giúp: 不用了.' }] },
          { questions: [{ q: '红的和白的，你喜欢哪一个？', options: D2, answer: 2, explain: 'Chọn màu → 红色的更好看.' }] },
          { questions: [{ q: '张经理今天怎么不在办公室？', options: D2, answer: 5, explain: 'Lý do vắng mặt → 去北京出差了.' }] },
        ] },
        { id: 'R4', name: '第四部分', short: 'Đọc đoạn văn, chọn đáp án', vi: 'Đọc đoạn văn ngắn, chọn đáp án đúng cho câu ★.', groups: [
          { passages: [{ body: '我妹妹非常喜欢小动物，家里有一只狗和两只猫。每天下班以后，她都带狗出去走一走。' }], questions: [{ q: '★ 关于妹妹，可以知道：', options: ['家里有三只猫', '喜欢动物', '不上班'], answer: 1, explain: '非常喜欢小动物.' }] },
          { passages: [{ body: '这家商店的东西很便宜，但是离我家太远了，坐公共汽车要一个多小时，所以我不常去。' }], questions: [{ q: '★ 他为什么不常去那家商店？', options: ['东西太贵', '商店太小', '离家太远'], answer: 2, explain: '离我家太远了.' }] },
          { passages: [{ body: '明天上午的会改到下午两点了，地点还是在三楼的会议室。请大家别忘了带上次的报告。' }], questions: [{ q: '★ 明天的会：', options: ['时间变了', '地点变了', '不开了'], answer: 0, explain: 'Đổi sang 2 giờ chiều, địa điểm giữ nguyên.' }] },
          { passages: [{ body: '我刚来中国的时候，一句汉语也不会说。现在我已经能和中国朋友聊天了，还能看懂一些中文电影。' }], questions: [{ q: '★ 他现在：', options: ['不会说汉语', '汉语进步了', '在教汉语'], answer: 1, explain: 'Giờ đã nói chuyện được → tiến bộ.' }] },
          { passages: [{ body: '今天是小李第一天上班，他早上六点就起床了，七点半就到了公司，比大家都早。' }], questions: [{ q: '★ 小李今天：', options: ['迟到了', '没去公司', '到得很早'], answer: 2, explain: '比大家都早 = sớm hơn mọi người.' }] },
        ] },
      ],
    },
    {
      id: 'W', name: '书写 Viết', type: 'writing', minutes: 10,
      parts: [
        { id: 'W1', name: '第一部分', short: 'Chọn bộ kiện còn thiếu', vi: 'Chọn bộ kiện (A–F) ghép vào vị trí ？ để thành chữ đúng (có pinyin và nghĩa gợi ý).', groups: [
          { questions: [{ q: '我？门　(wǒmen · chúng tôi)', options: COMP, answer: 0, explain: '们 = 亻 + 门.' }] },
          { questions: [{ q: '？曷水　(hē shuǐ · uống nước)', options: COMP, answer: 2, explain: '喝 = 口 + 曷 (hành động bằng miệng).' }] },
          { questions: [{ q: '？先手　(xǐ shǒu · rửa tay)', options: COMP, answer: 1, explain: '洗 = 氵 + 先 (liên quan đến nước).' }] },
          { questions: [{ q: '你？子　(nǐ hǎo · xin chào)', options: COMP, answer: 3, explain: '好 = 女 + 子.' }] },
          { questions: [{ q: '？月天　(míngtiān · ngày mai)', options: COMP, answer: 5, explain: '明 = 日 + 月.' }] },
        ] },
        { id: 'W2', name: '第二部分', short: 'Viết chữ theo pinyin', vi: 'Viết chữ Hán còn thiếu trong ngoặc, dựa vào pinyin gợi ý. (Gõ bằng bộ gõ tiếng Trung hoặc viết tay trên điện thoại.)', groups: [
          { questions: [{ type: 'write', q: '今天是星期（ liù ）。', answer: '六', explain: '星期六 = thứ Bảy.' }] },
          { questions: [{ type: 'write', q: '我们明天（ zài ）学校见。', answer: '在', explain: '在 = ở, tại.' }] },
          { questions: [{ type: 'write', q: '这个菜很好（ chī ）。', answer: '吃', explain: '好吃 = ngon.' }] },
          { questions: [{ type: 'write', q: '外面下（ yǔ ）了，别出去了。', answer: '雨', explain: '下雨 = mưa.' }] },
          { questions: [{ type: 'write', q: '我（ xiǎng ）去中国旅游。', answer: '想', explain: '想 = muốn.' }] },
        ] },
      ],
    },
  ],
})
