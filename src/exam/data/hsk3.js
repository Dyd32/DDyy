// HSK 3.0 – Cấp 3 – Đề 1 (LingoMix tự soạn: 听力 30 + 阅读 30 + 书写 10; không in pinyin)
import { prepare, ZH } from '../build'

const p = (emoji, text) => ({ emoji, text })

const PA = [p('🧳'), p('🎹'), p('🧑‍🍳'), p('🏸'), p('🛒'), p('🖨️')]
const PB = [p('🚇'), p('🦷'), p('📦'), p('🌳'), p('🎬'), p('🏦')]
const M1 = [p('', '别着急，我开车送你去机场。'), p('', '你的护照放在哪儿了？'), p('', '这条裤子有点儿短，能换一条吗？'), p('', '听说你最近在学游泳？'), p('', '会议改到几点了？'), p('', '他俩是大学同学，认识十几年了。')]
const M2 = [p('', '那家饭馆的环境怎么样？'), p('', '要不要把窗户关上？'), p('', '我已经习惯了这里的生活。'), p('', '你怎么知道今天会下雨？'), p('', '这道题我检查了三遍。'), p('', '你把空调打开吧。')]
const W1 = [p('', '一般'), p('', '担心'), p('', '而且'), p('', '突然'), p('', '把'), p('', '终于')]
const W2 = [p('', '认真'), p('', '除了'), p('', '影响'), p('', '机会'), p('', '应该'), p('', '刚才')]

export default prepare({
  id: 'hsk3-1', kind: 'hsk', level: 3, lang: 'zh', pinyin: false, pass: 180,
  title: 'HSK 3 (HSK 3.0) – Đề 1',
  desc: '70 câu · Nghe 30 + Đọc 30 + Viết 10 · khoảng 83 phút · đạt 180/300',
  sections: [
    {
      id: 'L', name: '听力 Nghe', type: 'listening',
      parts: [
        { id: 'L1', name: '第一部分', short: 'Hội thoại → tranh A–F', vi: 'Nghe hội thoại ngắn, chọn tranh phù hợp (mỗi 5 câu dùng chung 6 tranh).', groups: [
          ZH({ lines: [['M', '你今天怎么买了这么多东西？'], ['W', '周末朋友们要来我家，我得准备点儿吃的。']], questions: [{ options: PA, answer: 4, explain: 'Mua nhiều đồ → siêu thị.' }] }),
          ZH({ lines: [['W', '这个周末我们去打羽毛球吧？'], ['M', '好啊，我正好买了新球拍。']], questions: [{ options: PA, answer: 3, explain: '羽毛球 = cầu lông.' }] }),
          ZH({ lines: [['M', '打印机又不工作了。'], ['W', '可能是没纸了，你看看下面。']], questions: [{ options: PA, answer: 5, explain: '打印机 = máy in.' }] }),
          ZH({ lines: [['W', '你女儿弹钢琴弹得真好！'], ['M', '她从五岁就开始学了。']], questions: [{ options: PA, answer: 1, explain: '弹钢琴 = chơi piano.' }] }),
          ZH({ lines: [['M', '行李都准备好了吗？'], ['W', '差不多了，就是箱子有点儿重。']], questions: [{ options: PA, answer: 0, explain: '行李、箱子 = hành lý, vali.' }] }),
          ZH({ lines: [['W', '我牙疼了好几天了。'], ['M', '那你赶快去看看医生吧。']], questions: [{ options: PB, answer: 1, explain: '牙疼 = đau răng.' }] }),
          ZH({ lines: [['M', '这么晚了，还有地铁吗？'], ['W', '有，最后一班是十一点半。']], questions: [{ options: PB, answer: 0, explain: '地铁 = tàu điện ngầm.' }] }),
          ZH({ lines: [['W', '我想把这些钱存起来。'], ['M', '银行下午五点关门，你还来得及。']], questions: [{ options: PB, answer: 5, explain: '银行 = ngân hàng.' }] }),
          ZH({ lines: [['M', '这个电影票是你买的吗？'], ['W', '对，是那个新的动画片，听说很有意思。']], questions: [{ options: PB, answer: 4, explain: '电影票 = vé xem phim.' }] }),
          ZH({ lines: [['W', '你的快递到了，在楼下。'], ['M', '太好了，我马上下去拿。']], questions: [{ options: PB, answer: 2, explain: '快递 = bưu phẩm, hàng chuyển phát.' }] }),
        ] },
        { id: 'L2', name: '第二部分', short: 'Hội thoại + câu hỏi', vi: 'Nghe hội thoại và câu hỏi, chọn 1 trong 3 đáp án.', groups: [
          ZH({ lines: [['W', '我们几点出发？'], ['M', '飞机十点起飞，我们最好七点半就出门。']], ask: '飞机几点起飞？', questions: [{ options: ['七点半', '十点', '十点半'], answer: 1, explain: '飞机十点起飞.' }] }),
          ZH({ lines: [['M', '这件衣服我穿着有点儿大。'], ['W', '那您试试小一号的吧。']], ask: '他们最可能在哪儿？', questions: [{ options: ['商店', '医院', '图书馆'], answer: 0, explain: 'Thử quần áo → cửa hàng.' }] }),
          ZH({ lines: [['W', '你的腿怎么了？'], ['M', '上个星期踢足球的时候受伤了，现在好多了。']], ask: '男的腿为什么受伤了？', questions: [{ options: ['爬山', '踢足球', '骑自行车'], answer: 1, explain: '踢足球的时候受伤了.' }] }),
          ZH({ lines: [['M', '你决定去哪个公司工作了吗？'], ['W', '还没有，第一家工资高，可是第二家离家近。']], ask: '女的现在：', questions: [{ options: ['已经上班了', '还没决定', '不想工作'], answer: 1, explain: '还没有 = chưa quyết định.' }] }),
          ZH({ lines: [['W', '我昨天给你打了好几个电话，你都没接。'], ['M', '真不好意思，我手机没电了。']], ask: '男的为什么没接电话？', questions: [{ options: ['在开会', '手机没电了', '不想接'], answer: 1, explain: '手机没电了 = điện thoại hết pin.' }] }),
          ZH({ lines: [['M', '这次考试你考得怎么样？'], ['W', '比上次好一点儿，不过数学还是不太好。']], ask: '关于女的，可以知道什么？', questions: [{ options: ['数学考得很好', '这次比上次差', '数学不太好'], answer: 2, explain: '数学还是不太好.' }] }),
          ZH({ lines: [['W', '咱们周末去公园划船吧？'], ['M', '天气预报说周末有大风，还是下次吧。']], ask: '男的是什么意思？', questions: [{ options: ['周末不去了', '周末去划船', '他想去公园'], answer: 0, explain: '还是下次吧 = để lần sau → cuối tuần không đi.' }] }),
          ZH({ lines: [['M', '你们公司离地铁站远吗？'], ['W', '不远，出了地铁站往前走五分钟就到。']], ask: '从地铁站到公司要多长时间？', questions: [{ options: ['五分钟', '十五分钟', '半个小时'], answer: 0, explain: '走五分钟就到.' }] }),
          ZH({ lines: [['W', '这个蛋糕是你自己做的？'], ['M', '是我妈妈做的，我只是帮忙洗了水果。']], ask: '蛋糕是谁做的？', questions: [{ options: ['男的', '男的的妈妈', '女的'], answer: 1, explain: '是我妈妈做的.' }] }),
          ZH({ lines: [['M', '请问，去图书馆怎么走？'], ['W', '一直往前走，到了第二个路口往左拐。']], ask: '男的要去哪儿？', questions: [{ options: ['路口', '图书馆', '超市'], answer: 1, explain: '去图书馆.' }] }),
        ] },
        { id: 'L3', name: '第三部分', short: 'Đoạn nói + câu hỏi', vi: 'Nghe đoạn văn ngắn và câu hỏi, chọn 1 trong 3 đáp án.', groups: [
          ZH({ lines: [['W', '我以前很少运动，身体不太好。去年我开始每天早上跑步，现在不但身体好了，而且心情也变好了。']], ask: '她现在怎么样？', questions: [{ options: ['身体不好', '很少运动', '心情变好了'], answer: 2, explain: '心情也变好了.' }] }),
          ZH({ lines: [['M', '各位乘客，欢迎乘坐本次航班。我们的飞机将在二十分钟后到达上海，现在的温度是十八度。']], ask: '说话人最可能在哪儿？', questions: [{ options: ['飞机上', '火车上', '公共汽车上'], answer: 0, explain: '航班、飞机 = chuyến bay.' }] }),
          ZH({ lines: [['W', '我家附近新开了一家超市，东西又多又便宜，周末的时候人特别多，有时候要排队半个小时才能付钱。']], ask: '这家超市周末怎么样？', questions: [{ options: ['人很少', '人很多', '不开门'], answer: 1, explain: '周末人特别多.' }] }),
          ZH({ lines: [['M', '我哥哥是一名医生，他工作非常忙，经常晚上也要去医院。所以他很少有时间陪孩子玩儿。']], ask: '哥哥为什么很少陪孩子？', questions: [{ options: ['工作很忙', '身体不好', '不喜欢孩子'], answer: 0, explain: '工作非常忙.' }] }),
          ZH({ lines: [['W', '学习一门语言，最重要的是多听多说。不要害怕说错，说错了也没关系，别人会帮你的。']], ask: '这段话主要是说：', questions: [{ options: ['怎么学好语言', '怎么交朋友', '怎么准备考试'], answer: 0, explain: 'Bàn về cách học ngoại ngữ.' }] }),
          ZH({ lines: [['M', '这家饭馆的鱼做得特别好，很多人专门开车来这儿吃。不过，饭馆很小，最好提前打电话预订。']], ask: '去这家饭馆吃饭，最好：', questions: [{ options: ['开车去', '提前预订', '中午去'], answer: 1, explain: '最好提前打电话预订.' }] }),
          ZH({ lines: [['W', '小张，明天的会议资料你都准备好了吗？经理说要提前发给大家看看，你今天下班前发一下吧。']], ask: '小张今天要做什么？', questions: [{ options: ['开会', '发资料', '见经理'], answer: 1, explain: '今天下班前发一下 (gửi tài liệu).' }] }),
          ZH({ lines: [['M', '我刚来北京的时候，经常迷路。后来我买了一张地图，还下载了一个手机地图，就很少迷路了。']], ask: '他刚来北京的时候：', questions: [{ options: ['常常迷路', '有很多朋友', '住在朋友家'], answer: 0, explain: '经常迷路 = thường bị lạc đường.' }] }),
          ZH({ lines: [['W', '今天是我爷爷八十岁的生日，家里来了很多人。爷爷看到大家都回来了，特别高兴。']], ask: '爷爷为什么高兴？', questions: [{ options: ['收到了礼物', '家人都回来了', '身体好了'], answer: 1, explain: '看到大家都回来了.' }] }),
          ZH({ lines: [['M', '以前人们出门旅游要带很多现金，现在不一样了，用手机就能付钱，非常方便。']], ask: '现在出门旅游：', questions: [{ options: ['要带很多钱', '用手机付钱很方便', '不能用手机'], answer: 1, explain: '用手机就能付钱，非常方便.' }] }),
        ] },
      ],
    },
    {
      id: 'R', name: '阅读 Đọc', type: 'reading', minutes: 30,
      parts: [
        { id: 'R1', name: '第一部分', short: 'Ghép câu A–F', vi: 'Tìm câu (A–F) có liên quan/đáp lại phù hợp với mỗi câu.', groups: [
          { questions: [{ q: '是的，教练说我进步很快，下个月就能自己游了。', options: M1, answer: 3, explain: 'Đáp câu hỏi về việc học bơi.' }] },
          { questions: [{ q: '糟糕，我的航班还有一个小时就起飞了！', options: M1, answer: 0, explain: 'Lo trễ chuyến bay → 别着急，我开车送你.' }] },
          { questions: [{ q: '放心吧，我放在包里了，出门前又检查了一遍。', options: M1, answer: 1, explain: 'Trả lời câu hỏi hộ chiếu để ở đâu.' }] },
          { questions: [{ q: '可以，您要长一点儿的还是同样大小的？', options: M1, answer: 2, explain: 'Nhân viên trả lời yêu cầu đổi quần.' }] },
          { questions: [{ q: '难怪他们关系那么好。', options: M1, answer: 5, explain: '难怪 = thảo nào: phản hồi việc họ quen nhau hơn 10 năm.' }] },
          { questions: [{ q: '刚才我看了天气预报。', options: M2, answer: 3, explain: 'Trả lời "sao biết hôm nay mưa".' }] },
          { questions: [{ q: '好的，外面风太大了。', options: M2, answer: 1, explain: 'Đồng ý đóng cửa sổ vì gió to.' }] },
          { questions: [{ q: '很安静，菜也不错，就是有点儿贵。', options: M2, answer: 0, explain: 'Mô tả môi trường nhà hàng.' }] },
          { questions: [{ q: '刚来的时候我很不习惯，现在好多了。', options: M2, answer: 2, explain: 'Cùng chủ đề thói quen sinh hoạt.' }] },
          { questions: [{ q: '那应该没有问题了。', options: M2, answer: 4, explain: 'Kiểm tra ba lần → chắc không có vấn đề.' }] },
        ] },
        { id: 'R2', name: '第二部分', short: 'Chọn từ điền chỗ trống', vi: 'Chọn từ (A–F) điền vào chỗ trống (mỗi 5 câu dùng chung 6 từ).', groups: [
          { questions: [{ q: '这家饭馆的菜很好吃，（　　）价格也不贵。', options: W1, answer: 2, explain: '而且 = hơn nữa.' }] },
          { questions: [{ q: '我们等了两个小时，他（　　）来了。', options: W1, answer: 5, explain: '终于 = cuối cùng thì.' }] },
          { questions: [{ q: '请（　　）你的手机关上。', options: W1, answer: 4, explain: 'Câu chữ 把: 把 + O + V.' }] },
          { questions: [{ q: '我（　　）晚上十一点睡觉。', options: W1, answer: 0, explain: '一般 = thường thì.' }] },
          { questions: [{ q: '别（　　），医生说你的病很快就会好的。', options: W1, answer: 1, explain: '别担心 = đừng lo.' }] },
          { questions: [{ q: '你（　　）多喝水，这样对身体好。', options: W2, answer: 4, explain: '应该 = nên.' }] },
          { questions: [{ q: '（　　）小王以外，大家都来了。', options: W2, answer: 1, explain: '除了…以外 = ngoài… ra.' }] },
          { questions: [{ q: '他做事非常（　　），从来不马虎。', options: W2, answer: 0, explain: '认真 = nghiêm túc, cẩn thận.' }] },
          { questions: [{ q: '这是一个很好的（　　），你一定不要错过。', options: W2, answer: 3, explain: '机会 = cơ hội.' }] },
          { questions: [{ q: '晚上喝咖啡会（　　）睡觉。', options: W2, answer: 2, explain: '影响 = ảnh hưởng.' }] },
        ] },
        { id: 'R3', name: '第三部分', short: 'Đọc hiểu đoạn ngắn', vi: 'Đọc đoạn văn, chọn đáp án đúng.', groups: [
          { passages: [{ body: '我的邻居是一位七十多岁的老人。他每天早上都在楼下的花园里打太极拳，下午去图书馆看报纸。他说，人老了更要多运动、多学习。' }], questions: [{ q: '★ 邻居下午常常：', options: ['打太极拳', '去图书馆', '在家休息'], answer: 1, explain: '下午去图书馆看报纸.' }] },
          { passages: [{ body: '为了节约时间，很多年轻人喜欢在网上买东西。不过，网上的东西不能试，有时候买回来发现不合适，还得再寄回去。' }], questions: [{ q: '★ 在网上买东西的问题是：', options: ['价格太贵', '不能试', '送得很慢'], answer: 1, explain: '网上的东西不能试.' }] },
          { passages: [{ body: '小王本来打算这个周末回老家看父母，可是公司突然有一个重要的会议，他只好下个周末再回去了。' }], questions: [{ q: '★ 小王这个周末：', options: ['回老家', '要开会', '去旅游'], answer: 1, explain: 'Công ty có cuộc họp quan trọng.' }] },
          { passages: [{ body: '这种水果虽然看起来不太漂亮，但是非常甜，而且对身体很有好处，所以很多人都喜欢买。' }], questions: [{ q: '★ 这种水果：', options: ['很漂亮', '很甜', '很便宜'], answer: 1, explain: '非常甜.' }] },
          { passages: [{ body: '我们学校的图书馆周一到周五早上八点开门，晚上十点关门；周末只开到下午五点。' }], questions: [{ q: '★ 周六晚上七点，图书馆：', options: ['开着', '关门了', '刚开门'], answer: 1, explain: 'Cuối tuần chỉ mở đến 5 giờ chiều.' }] },
          { passages: [{ body: '李老师教了三十年数学，他的学生都说他讲课很清楚，而且很有耐心。今年他就要退休了，学生们准备给他开一个欢送会。' }], questions: [{ q: '★ 学生们准备：', options: ['给老师开欢送会', '去老师家', '考数学'], answer: 0, explain: '开一个欢送会 = tổ chức tiệc chia tay.' }] },
          { passages: [{ body: '很多人觉得早上起不来，是因为晚上睡得太晚。医生建议，最好在晚上十一点以前睡觉，睡前一个小时不要看手机。' }], questions: [{ q: '★ 医生建议睡前：', options: ['多喝水', '别看手机', '多运动'], answer: 1, explain: '睡前一个小时不要看手机.' }] },
          { passages: [{ body: '这个城市的公共交通很方便，有地铁、公共汽车，还有很多共享自行车。所以，很多人上班不开车。' }], questions: [{ q: '★ 这段话主要说这个城市：', options: ['交通很方便', '车很多', '天气很好'], answer: 0, explain: '公共交通很方便.' }] },
          { passages: [{ body: '姐姐上个月搬家了，新房子离公司只有十分钟的路。以前她每天要坐一个多小时的地铁，现在可以多睡一会儿了。' }], questions: [{ q: '★ 姐姐搬家以后：', options: ['离公司近了', '要坐地铁', '起得更早'], answer: 0, explain: 'Chỉ còn 10 phút đi đường.' }] },
          { passages: [{ body: '参加面试的时候，除了要穿得干净整齐，还要提前十分钟到。如果迟到了，就会给别人留下不好的印象。' }], questions: [{ q: '★ 参加面试时，应该：', options: ['穿得很贵', '提前到', '多说话'], answer: 1, explain: '要提前十分钟到.' }] },
        ] },
      ],
    },
    {
      id: 'W', name: '书写 Viết', type: 'writing', minutes: 20,
      parts: [
        { id: 'W1', name: '第一部分', short: 'Viết chữ theo pinyin', vi: 'Viết chữ Hán còn thiếu, có pinyin gợi ý cho chỗ trống.', groups: [
          { questions: [{ type: 'write', q: '他的（ gè ）子很高，喜欢打篮球。', answer: '个', explain: '个子 = vóc dáng.' }] },
          { questions: [{ type: 'write', q: '我每天晚上都（ xǐ ）澡。', answer: '洗', explain: '洗澡 = tắm.' }] },
          { questions: [{ type: 'write', q: '这件事我已经（ wàng ）了。', answer: '忘', explain: '忘了 = quên rồi.' }] },
          { questions: [{ type: 'write', q: '明天的（ tiān ）气怎么样？', answer: '天', explain: '天气 = thời tiết.' }] },
          { questions: [{ type: 'write', q: '请你（ bāng ）我一个忙。', answer: '帮', explain: '帮忙 = giúp đỡ.' }] },
        ] },
        { id: 'W2', name: '第二部分', short: 'Đặt câu với từ cho sẵn', vi: 'Nhìn tranh và dùng từ cho sẵn để viết 1 câu hoàn chỉnh.', groups: [
          { questions: [{ type: 'sentence', emoji: '🎂🕯️', q: '生日', keyword: '生日', sample: '今天是我妈妈的生日，我给她买了一个蛋糕。', explain: 'Câu cần có chủ ngữ + vị ngữ, dùng đúng từ 生日.' }] },
          { questions: [{ type: 'sentence', emoji: '🏊‍♂️', q: '游泳', keyword: '游泳', sample: '我哥哥每个周末都去游泳。', explain: '' }] },
          { questions: [{ type: 'sentence', emoji: '📚✍️', q: '复习', keyword: '复习', sample: '明天要考试了，她正在认真地复习。', explain: '' }] },
          { questions: [{ type: 'sentence', emoji: '🌧️☂️', q: '雨伞', keyword: '雨伞', sample: '外面下雨了，别忘了带雨伞。', explain: '' }] },
          { questions: [{ type: 'sentence', emoji: '🍜😋', q: '好吃', keyword: '好吃', sample: '这碗面条非常好吃。', explain: '' }] },
        ] },
      ],
    },
  ],
})
