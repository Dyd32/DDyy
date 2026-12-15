// Kho từ vựng có sẵn. Định dạng gọn: "từ|loại từ|nghĩa" cách nhau bằng dấu ";".
const parse = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((x) => { const [w, pos, m] = x.split('|'); return { w, pos, m } })
const parseZh = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((x) => { const [w, m] = x.split('|'); return { w, m } })

export const TOEIC_TOPICS = [
  { id: 'office', name: 'Văn phòng', icon: '🏢', words: parse(`
    agenda|n|chương trình họp; colleague|n|đồng nghiệp; deadline|n|hạn chót; supervisor|n|người giám sát; assign|v|giao (việc);
    attach|v|đính kèm; confidential|adj|bảo mật; extension|n|số máy lẻ; memo|n|bản ghi nhớ; photocopier|n|máy photocopy;
    stationery|n|văn phòng phẩm; supply cabinet|n|tủ vật tư; workload|n|khối lượng công việc; overtime|n|giờ làm thêm; shift|n|ca làm việc;
    remind|v|nhắc nhở; reschedule|v|đổi lịch; postpone|v|hoãn lại; cubicle|n|ô làm việc; file|v|sắp xếp hồ sơ;
    in charge of|phr|phụ trách; on behalf of|phr|thay mặt; finalize|v|hoàn tất; distribute|v|phân phát; organize|v|tổ chức, sắp xếp`) },
  { id: 'hr', name: 'Tuyển dụng & nhân sự', icon: '🧑‍💼', words: parse(`
    applicant|n|ứng viên; candidate|n|ứng viên; résumé|n|sơ yếu lý lịch; qualification|n|bằng cấp, trình độ; requirement|n|yêu cầu;
    hire|v|thuê, tuyển; recruit|v|tuyển dụng; interview|n,v|phỏng vấn; position|n|vị trí; vacancy|n|vị trí trống;
    salary|n|lương; benefits|n|phúc lợi; promote|v|thăng chức; retire|v|nghỉ hưu; resign|v|từ chức;
    probation|n|thời gian thử việc; reference|n|người giới thiệu; experienced|adj|có kinh nghiệm; eligible|adj|đủ điều kiện; workshop|n|hội thảo thực hành;
    orientation|n|buổi định hướng; personnel|n|nhân sự; evaluation|n|đánh giá; full-time|adj|toàn thời gian; employee|n|nhân viên`) },
  { id: 'meeting', name: 'Họp & thuyết trình', icon: '📊', words: parse(`
    conference|n|hội nghị; attend|v|tham dự; participant|n|người tham gia; presentation|n|bài thuyết trình; projector|n|máy chiếu;
    handout|n|tài liệu phát tay; minutes|n|biên bản họp; propose|v|đề xuất; proposal|n|bản đề xuất; agree on|phr|thống nhất về;
    brainstorm|v|động não; consensus|n|sự đồng thuận; summarize|v|tóm tắt; venue|n|địa điểm; register|v|đăng ký;
    registration|n|sự đăng ký; keynote speaker|n|diễn giả chính; session|n|phiên, buổi; postpone|v|hoãn; adjourn|v|tạm hoãn (họp);
    feedback|n|phản hồi; outline|v,n|phác thảo; chair|v|chủ trì; teleconference|n|họp từ xa; reach an agreement|phr|đạt thoả thuận`) },
  { id: 'marketing', name: 'Marketing & bán hàng', icon: '📣', words: parse(`
    advertise|v|quảng cáo; campaign|n|chiến dịch; promotion|n|khuyến mãi; discount|n|giảm giá; customer|n|khách hàng;
    client|n|khách hàng (dịch vụ); survey|n|khảo sát; market research|n|nghiên cứu thị trường; competitor|n|đối thủ; launch|v|ra mắt;
    target|v,n|nhắm tới; brand|n|thương hiệu; sales figures|n|số liệu bán hàng; revenue|n|doanh thu; quarter|n|quý;
    demand|n|nhu cầu; affordable|adj|giá phải chăng; feature|n,v|tính năng; endorse|v|ủng hộ, quảng bá; loyal|adj|trung thành;
    coupon|n|phiếu giảm giá; retailer|n|nhà bán lẻ; wholesale|adj|bán sỉ; boost|v|thúc đẩy; trend|n|xu hướng`) },
  { id: 'finance', name: 'Tài chính & kế toán', icon: '💰', words: parse(`
    budget|n|ngân sách; expense|n|chi phí; invoice|n|hoá đơn; receipt|n|biên lai; reimburse|v|hoàn tiền;
    reimbursement|n|khoản hoàn tiền; account|n|tài khoản; balance|n|số dư; deposit|n,v|tiền cọc / gửi tiền; withdraw|v|rút tiền;
    transaction|n|giao dịch; profit|n|lợi nhuận; loss|n|khoản lỗ; audit|n,v|kiểm toán; tax|n|thuế;
    estimate|n,v|ước tính; quote|n|báo giá; payment|n|khoản thanh toán; due|adj|đến hạn; overdue|adj|quá hạn;
    fund|n,v|quỹ / tài trợ; investor|n|nhà đầu tư; financial statement|n|báo cáo tài chính; cost-effective|adj|tiết kiệm chi phí; reduce|v|cắt giảm`) },
  { id: 'shipping', name: 'Mua hàng & vận chuyển', icon: '📦', words: parse(`
    order|n,v|đơn hàng / đặt hàng; shipment|n|lô hàng; deliver|v|giao hàng; delivery|n|sự giao hàng; warehouse|n|nhà kho;
    inventory|n|hàng tồn kho; in stock|phr|còn hàng; out of stock|phr|hết hàng; supplier|n|nhà cung cấp; vendor|n|người bán;
    package|n|bưu kiện; track|v|theo dõi; tracking number|n|mã vận đơn; damaged|adj|bị hư hỏng; replacement|n|đồ thay thế;
    refund|n,v|hoàn tiền; exchange|v,n|đổi hàng; warranty|n|bảo hành; bulk|n|số lượng lớn; carrier|n|hãng vận chuyển;
    expedite|v|xúc tiến, giao nhanh; confirm|v|xác nhận; dispatch|v|gửi đi; load|v|chất hàng; fragile|adj|dễ vỡ`) },
  { id: 'travel', name: 'Đi lại & công tác', icon: '✈️', words: parse(`
    itinerary|n|lịch trình; reservation|n|sự đặt chỗ; book|v|đặt (vé, phòng); boarding pass|n|thẻ lên máy bay; departure|n|khởi hành;
    arrival|n|sự đến; delay|n,v|trì hoãn; cancel|v|huỷ; destination|n|điểm đến; luggage|n|hành lý;
    carry-on|n|hành lý xách tay; check in|phr|làm thủ tục; aisle seat|n|ghế cạnh lối đi; round-trip|adj|khứ hồi; one-way|adj|một chiều;
    accommodation|n|chỗ ở; business trip|n|chuyến công tác; transfer|n,v|chuyển tiếp; shuttle|n|xe đưa đón; fare|n|giá vé;
    connecting flight|n|chuyến bay nối chuyến; layover|n|quá cảnh; passport|n|hộ chiếu; customs|n|hải quan; terminal|n|nhà ga`) },
  { id: 'dining', name: 'Nhà hàng & sự kiện', icon: '🍽️', words: parse(`
    cater|v|cung cấp đồ ăn (tiệc); caterer|n|bên cung cấp tiệc; banquet|n|tiệc lớn; reservation|n|đặt bàn; menu|n|thực đơn;
    appetizer|n|món khai vị; dessert|n|món tráng miệng; beverage|n|đồ uống; vegetarian|adj|chay; dietary|adj|thuộc chế độ ăn;
    host|v,n|tổ chức / chủ nhà; guest|n|khách; award ceremony|n|lễ trao giải; anniversary|n|lễ kỷ niệm; fundraiser|n|sự kiện gây quỹ;
    invitation|n|lời mời; RSVP|v|phản hồi lời mời; seating|n|chỗ ngồi; occasion|n|dịp; celebrate|v|tổ chức mừng;
    refreshments|n|đồ ăn nhẹ; buffet|n|tiệc đứng; organizer|n|người tổ chức; attendee|n|người tham dự; complimentary|adj|miễn phí`) },
  { id: 'tech', name: 'Công nghệ & thiết bị', icon: '💻', words: parse(`
    install|v|cài đặt; upgrade|v,n|nâng cấp; software|n|phần mềm; device|n|thiết bị; malfunction|n,v|trục trặc;
    technician|n|kỹ thuật viên; troubleshoot|v|khắc phục sự cố; update|v,n|cập nhật; password|n|mật khẩu; access|v,n|truy cập;
    database|n|cơ sở dữ liệu; backup|n|bản sao lưu; network|n|mạng; compatible|adj|tương thích; specification|n|thông số kỹ thuật;
    user manual|n|hướng dẫn sử dụng; download|v|tải xuống; online|adj|trực tuyến; laptop|n|máy tính xách tay; equipment|n|thiết bị;
    repair|v,n|sửa chữa; maintenance|n|bảo trì; operate|v|vận hành; feature|n|tính năng; innovative|adj|đổi mới, sáng tạo`) },
  { id: 'manufacturing', name: 'Sản xuất & nhà máy', icon: '🏭', words: parse(`
    factory|n|nhà máy; plant|n|nhà máy; assembly line|n|dây chuyền lắp ráp; manufacture|v|sản xuất; produce|v|sản xuất;
    production|n|sự sản xuất; output|n|sản lượng; quality control|n|kiểm soát chất lượng; inspect|v|kiểm tra; inspection|n|sự kiểm tra;
    defect|n|lỗi, khuyết tật; machinery|n|máy móc; raw material|n|nguyên liệu thô; safety regulation|n|quy định an toàn; protective gear|n|đồ bảo hộ;
    capacity|n|công suất; efficient|adj|hiệu quả; efficiency|n|hiệu suất; facility|n|cơ sở; operate|v|vận hành;
    shut down|phr|ngừng hoạt động; process|n|quy trình; streamline|v|tinh gọn; component|n|linh kiện; automated|adj|tự động hoá`) },
  { id: 'housing', name: 'Nhà ở & bất động sản', icon: '🏠', words: parse(`
    rent|n,v|tiền thuê / thuê; lease|n|hợp đồng thuê; tenant|n|người thuê; landlord|n|chủ nhà; property|n|bất động sản;
    apartment|n|căn hộ; furnished|adj|có nội thất; utilities|n|điện nước; maintenance|n|bảo trì; renovate|v|cải tạo;
    renovation|n|sự cải tạo; contractor|n|nhà thầu; real estate agent|n|môi giới bất động sản; spacious|adj|rộng rãi; resident|n|cư dân;
    neighborhood|n|khu phố; commute|n,v|đi làm hằng ngày; deposit|n|tiền đặt cọc; vacant|adj|trống; occupy|v|chiếm, ở;
    relocate|v|di dời; lobby|n|sảnh; parking lot|n|bãi đỗ xe; inspection|n|kiểm tra; floor plan|n|sơ đồ mặt bằng`) },
  { id: 'health', name: 'Sức khoẻ & dịch vụ', icon: '🩺', words: parse(`
    appointment|n|cuộc hẹn; clinic|n|phòng khám; physician|n|bác sĩ; prescription|n|đơn thuốc; pharmacy|n|nhà thuốc;
    insurance|n|bảo hiểm; coverage|n|phạm vi bảo hiểm; checkup|n|khám tổng quát; symptom|n|triệu chứng; treatment|n|điều trị;
    recover|v|hồi phục; patient|n|bệnh nhân; receptionist|n|lễ tân; fitness|n|thể chất; membership|n|tư cách hội viên;
    gym|n|phòng tập; nutrition|n|dinh dưỡng; wellness|n|sức khoẻ tổng thể; survey|n|khảo sát; complaint|n|lời phàn nàn;
    customer service|n|dịch vụ khách hàng; inquiry|n|yêu cầu thông tin; respond|v|phản hồi; satisfied|adj|hài lòng; policy|n|chính sách`) },
  { id: 'phrasal', name: 'Cụm động từ (phrasal verbs)', icon: '🔗', words: parse(`
    carry out|v|thực hiện; set up|v|thiết lập, lắp đặt; fill out|v|điền (mẫu đơn); look into|v|xem xét, điều tra; put off|v|hoãn lại;
    turn down|v|từ chối; call off|v|huỷ bỏ; take over|v|tiếp quản; hand in|v|nộp; run out of|v|hết, cạn;
    figure out|v|tìm ra; come up with|v|nghĩ ra; drop off|v|giao, thả xuống; pick up|v|đón, lấy; sign up for|v|đăng ký;
    look forward to|v|mong đợi; get in touch with|v|liên lạc với; catch up on|v|bắt kịp; deal with|v|xử lý; point out|v|chỉ ra;
    go over|v|xem lại; set aside|v|để dành; back up|v|sao lưu, hỗ trợ; follow up|v|theo dõi tiếp; break down|v|hỏng; phân tích`.replace('hỏng; phân tích', 'hỏng / phân tích')) },
  { id: 'verbs650', name: 'Động từ cho mức 650+', icon: '🚀', words: parse(`
    acknowledge|v|thừa nhận, xác nhận; accommodate|v|đáp ứng, cung cấp chỗ; allocate|v|phân bổ; anticipate|v|lường trước; assess|v|đánh giá;
    clarify|v|làm rõ; collaborate|v|hợp tác; comply|v|tuân thủ; consolidate|v|hợp nhất; coordinate|v|điều phối;
    designate|v|chỉ định; enhance|v|nâng cao; ensure|v|đảm bảo; facilitate|v|tạo điều kiện; implement|v|triển khai;
    incorporate|v|kết hợp; mandate|v|bắt buộc; negotiate|v|đàm phán; oversee|v|giám sát; prioritize|v|ưu tiên;
    renew|v|gia hạn; resolve|v|giải quyết; retain|v|giữ lại; terminate|v|chấm dứt; verify|v|xác minh`) },
  { id: 'adjectives', name: 'Tính từ hay ra thi', icon: '✨', words: parse(`
    available|adj|có sẵn, rảnh; considerable|adj|đáng kể; convenient|adj|thuận tiện; current|adj|hiện tại; durable|adj|bền;
    essential|adj|thiết yếu; extensive|adj|rộng rãi, bao quát; exceptional|adj|xuất sắc; flexible|adj|linh hoạt; frequent|adj|thường xuyên;
    immediate|adj|ngay lập tức; mandatory|adj|bắt buộc; numerous|adj|nhiều; outstanding|adj|nổi bật; chưa thanh toán; preliminary|adj|sơ bộ;
    previous|adj|trước đó; prompt|adj|nhanh chóng; reliable|adj|đáng tin cậy; relevant|adj|liên quan; sufficient|adj|đủ;
    temporary|adj|tạm thời; tentative|adj|dự kiến, chưa chắc; upcoming|adj|sắp tới; valid|adj|có hiệu lực; versatile|adj|đa năng`.replace('nổi bật; chưa thanh toán', 'nổi bật / chưa thanh toán')) },
  { id: 'connectors', name: 'Trạng từ & từ nối', icon: '🧷', words: parse(`
    however|adv|tuy nhiên; therefore|adv|vì vậy; moreover|adv|hơn nữa; otherwise|adv|nếu không thì; meanwhile|adv|trong khi đó;
    consequently|adv|do đó; furthermore|adv|hơn thế nữa; nevertheless|adv|tuy vậy; instead|adv|thay vào đó; likewise|adv|tương tự;
    approximately|adv|xấp xỉ; currently|adv|hiện tại; previously|adv|trước đây; temporarily|adv|tạm thời; promptly|adv|nhanh chóng, đúng giờ;
    regularly|adv|thường xuyên; recently|adv|gần đây; shortly|adv|chẳng bao lâu nữa; significantly|adv|đáng kể; slightly|adv|hơi, một chút;
    unless|conj|trừ khi; whereas|conj|trong khi (đối lập); provided that|conj|miễn là; as long as|conj|miễn là; in case|conj|phòng khi`) },
  { id: 'media', name: 'Truyền thông & tin tức', icon: '📰', words: parse(`
    article|n|bài báo; editor|n|biên tập viên; publish|v|xuất bản; journalist|n|nhà báo; headline|n|tiêu đề;
    broadcast|n,v|phát sóng; press release|n|thông cáo báo chí; announcement|n|thông báo; interview|n|cuộc phỏng vấn; subscriber|n|người đăng ký;
    subscription|n|gói đăng ký; issue|n|số (báo); vấn đề; column|n|chuyên mục; review|n|bài đánh giá; audience|n|khán giả;
    coverage|n|sự đưa tin; reporter|n|phóng viên; circulation|n|số lượng phát hành; edition|n|ấn bản; feature|n|bài đặc biệt;
    podcast|n|chương trình âm thanh; viewer|n|người xem; publicity|n|sự quảng bá; spokesperson|n|người phát ngôn; deadline|n|hạn chót`.replace('số (báo); vấn đề', 'số (báo) / vấn đề')) },
  { id: 'legal', name: 'Hợp đồng & pháp lý', icon: '⚖️', words: parse(`
    contract|n|hợp đồng; agreement|n|thoả thuận; clause|n|điều khoản; terms|n|điều kiện; party|n|bên (trong hợp đồng);
    sign|v|ký; signature|n|chữ ký; negotiate|v|đàm phán; breach|n|sự vi phạm; renewal|n|sự gia hạn;
    expire|v|hết hạn; expiration date|n|ngày hết hạn; liability|n|trách nhiệm pháp lý; compliance|n|sự tuân thủ; regulation|n|quy định;
    authorize|v|uỷ quyền; permit|n,v|giấy phép / cho phép; license|n|giấy phép; legal|adj|hợp pháp; dispute|n|tranh chấp;
    confidentiality|n|tính bảo mật; amendment|n|sửa đổi; binding|adj|có tính ràng buộc; draft|n,v|bản nháp / soạn thảo; witness|n|nhân chứng`) },
  { id: 'environment', name: 'Môi trường & năng lượng', icon: '🌱', words: parse(`
    environment|n|môi trường; recycle|v|tái chế; renewable|adj|tái tạo được; emission|n|khí thải; energy-efficient|adj|tiết kiệm năng lượng;
    sustainable|adj|bền vững; reduce|v|giảm; waste|n|rác thải; conserve|v|bảo tồn, tiết kiệm; solar panel|n|tấm pin mặt trời;
    pollution|n|ô nhiễm; climate|n|khí hậu; carbon footprint|n|lượng khí thải carbon; eco-friendly|adj|thân thiện môi trường; disposal|n|sự xử lý (rác);
    reusable|adj|tái sử dụng được; consumption|n|sự tiêu thụ; resource|n|tài nguyên; initiative|n|sáng kiến; electric vehicle|n|xe điện;
    green space|n|không gian xanh; compost|n|phân hữu cơ; water supply|n|nguồn cấp nước; shortage|n|sự thiếu hụt; impact|n|tác động`) },
  { id: 'daily', name: 'Giao tiếp hằng ngày', icon: '💬', words: parse(`
    appreciate|v|cảm kích; apologize|v|xin lỗi; available|adj|rảnh, có mặt; convenient|adj|thuận tiện; recommend|v|giới thiệu, khuyên;
    suggest|v|gợi ý; prefer|v|thích hơn; mention|v|đề cập; remind|v|nhắc; confirm|v|xác nhận;
    inquire|v|hỏi thông tin; request|n,v|yêu cầu; arrange|v|sắp xếp; assist|v|hỗ trợ; directions|n|chỉ đường;
    nearby|adj|gần đây; crowded|adj|đông đúc; on time|phr|đúng giờ; in advance|phr|trước; by the way|phr|nhân tiện;
    as soon as possible|phr|càng sớm càng tốt; no problem|phr|không vấn đề gì; for a while|phr|một lúc; at the moment|phr|lúc này; make sure|phr|đảm bảo`) },
]

export const HSK_LEVELS = [
  { id: 'hsk1', name: 'HSK 1 cốt lõi', icon: '🀄', words: parseZh(`
    我|tôi; 你|bạn; 他|anh ấy; 她|cô ấy; 我们|chúng tôi; 是|là; 不|không; 有|có; 没有|không có; 好|tốt;
    叫|gọi, tên là; 名字|tên; 中国|Trung Quốc; 人|người; 学生|học sinh; 老师|giáo viên; 朋友|bạn bè; 家|nhà; 爸爸|bố; 妈妈|mẹ;
    吃|ăn; 喝|uống; 水|nước; 茶|trà; 米饭|cơm; 苹果|táo; 去|đi; 来|đến; 看|xem; 听|nghe;
    说|nói; 读|đọc; 写|viết; 学习|học; 工作|làm việc; 买|mua; 钱|tiền; 多少|bao nhiêu; 几|mấy; 个|cái (lượng từ);
    今天|hôm nay; 明天|ngày mai; 昨天|hôm qua; 现在|bây giờ; 点|giờ; 年|năm; 月|tháng; 星期|tuần, thứ; 上午|buổi sáng; 下午|buổi chiều;
    大|to; 小|nhỏ; 多|nhiều; 少|ít; 热|nóng; 冷|lạnh; 喜欢|thích; 想|muốn; 会|biết (làm); 能|có thể;
    医院|bệnh viện; 学校|trường học; 商店|cửa hàng; 饭店|nhà hàng; 火车站|ga tàu; 出租车|taxi; 飞机|máy bay; 电影|phim; 电话|điện thoại; 书|sách;
    谢谢|cảm ơn; 对不起|xin lỗi; 没关系|không sao; 再见|tạm biệt; 请|mời; 哪儿|ở đâu; 什么|cái gì; 谁|ai; 怎么|thế nào; 很|rất`) },
  { id: 'hsk2', name: 'HSK 2 cốt lõi', icon: '🀅', words: parseZh(`
    已经|đã; 正在|đang; 一起|cùng nhau; 因为|bởi vì; 所以|cho nên; 但是|nhưng; 可以|có thể; 要|cần, muốn; 比|so với; 离|cách;
    准备|chuẩn bị; 帮助|giúp đỡ; 介绍|giới thiệu; 觉得|cảm thấy; 知道|biết; 希望|hi vọng; 开始|bắt đầu; 完|xong; 找|tìm; 给|cho;
    送|tặng, đưa; 等|đợi; 回答|trả lời; 问题|vấn đề, câu hỏi; 考试|thi; 课|bài học; 题|đề, câu; 意思|ý nghĩa; 事情|sự việc; 时间|thời gian;
    旅游|du lịch; 运动|vận động; 跑步|chạy bộ; 游泳|bơi; 唱歌|hát; 跳舞|nhảy; 生日|sinh nhật; 快乐|vui vẻ; 礼物|quà; 蛋糕|bánh ngọt;
    手机|điện thoại di động; 电脑|máy tính; 房间|phòng; 公司|công ty; 机场|sân bay; 公共汽车|xe buýt; 自行车|xe đạp; 路|đường; 左边|bên trái; 右边|bên phải;
    颜色|màu sắc; 红|đỏ; 白|trắng; 黑|đen; 新|mới; 贵|đắt; 便宜|rẻ; 远|xa; 近|gần; 快|nhanh;
    慢|chậm; 累|mệt; 忙|bận; 高兴|vui; 生病|bị ốm; 药|thuốc; 身体|cơ thể, sức khoẻ; 眼睛|mắt; 晴|nắng; 阴|âm u;
    雪|tuyết; 鸡蛋|trứng gà; 牛奶|sữa; 咖啡|cà phê; 面条|mì; 西瓜|dưa hấu; 鱼|cá; 羊肉|thịt cừu; 服务员|nhân viên phục vụ; 经理|giám đốc`) },
  { id: 'hsk3', name: 'HSK 3 cốt lõi', icon: '🀆', words: parseZh(`
    一般|thông thường; 担心|lo lắng; 而且|hơn nữa; 突然|đột nhiên; 终于|cuối cùng; 应该|nên; 除了|ngoài ra; 认真|nghiêm túc; 影响|ảnh hưởng; 机会|cơ hội;
    刚才|vừa nãy; 把|(câu chữ 把); 被|bị, được; 关于|về; 为了|để; 根据|căn cứ; 如果|nếu; 虽然|tuy; 只要|chỉ cần; 一直|luôn luôn;
    决定|quyết định; 解决|giải quyết; 检查|kiểm tra; 复习|ôn tập; 练习|luyện tập; 提高|nâng cao; 选择|lựa chọn; 参加|tham gia; 发现|phát hiện; 相信|tin tưởng;
    习惯|thói quen; 环境|môi trường; 经验|kinh nghiệm; 文化|văn hoá; 历史|lịch sử; 水平|trình độ; 成绩|thành tích; 作业|bài tập; 词典|từ điển; 图书馆|thư viện;
    超市|siêu thị; 银行|ngân hàng; 地铁|tàu điện ngầm; 照片|ảnh; 护照|hộ chiếu; 行李箱|vali; 会议|cuộc họp; 办公室|văn phòng; 同事|đồng nghiệp; 邻居|hàng xóm;
    干净|sạch sẽ; 简单|đơn giản; 容易|dễ; 难|khó; 重要|quan trọng; 安静|yên tĩnh; 热情|nhiệt tình; 满意|hài lòng; 舒服|dễ chịu; 着急|sốt ruột;
    感冒|cảm cúm; 健康|khoẻ mạnh; 锻炼|rèn luyện; 爬山|leo núi; 结婚|kết hôn; 搬家|chuyển nhà; 迟到|đến muộn; 请假|xin nghỉ; 打扫|quét dọn; 洗澡|tắm`) },
]
