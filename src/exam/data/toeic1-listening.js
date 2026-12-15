// TOEIC L&R – Đề 1 (LingoMix tự soạn theo đúng cấu trúc đề thi). Phần Listening: câu 1–100.
import { P1, P2, CONV, TALK } from '../build'

const us = { accent: 'us' }, gb = { accent: 'gb' }, au = { accent: 'au' }, ca = { accent: 'ca' }
const V = (a, b) => [{ ...a, gender: 'W' }, { ...b, gender: 'M' }]
const V2 = (a, b) => [{ ...a, gender: 'M' }, { ...b, gender: 'W' }]

export const part1 = [
  P1('typing', ["She's reading a newspaper.", "She's typing on a laptop.", "She's standing next to a printer.", "She's closing a window."], 1,
    'Người phụ nữ đang ngồi gõ máy tính xách tay. Các câu còn lại (đọc báo, đứng cạnh máy in, đóng cửa sổ) không đúng với ảnh.',
    [['type', 'gõ (bàn phím)'], ['laptop', 'máy tính xách tay']]),
  P1('spraying', ["She's planting some trees outside.", "She's washing some dishes.", "She's spraying some potted plants.", 'Some plants are being carried out of a room.'], 2,
    'Người phụ nữ (đeo tạp dề) đang xịt nước cho các chậu cây trong nhà. Bẫy (A): có cây nhưng cô ấy không trồng cây ngoài trời.',
    [['spray', 'xịt, phun'], ['potted plant', 'cây trồng trong chậu']], { accent: 'us', gender: 'M' }),
  P1('meeting', ['Some people are seated around a table.', 'A man is writing on a whiteboard.', 'Some chairs are stacked in a corner.', 'Some people are leaving a room.'], 0,
    'Mọi người đang ngồi quanh bàn họp. "Be seated" là cách nói rất hay gặp trong Part 1.',
    [['be seated', 'đang ngồi'], ['stack (v)', 'xếp chồng']], { accent: 'au', gender: 'W' }),
  P1('warehouse', ['A worker is driving a forklift.', 'Goods have been stored on shelves.', 'Some boxes are being loaded onto a truck.', 'Some shelves are being painted.'], 1,
    'Ảnh không có người, nên các câu "is/are being + V3" (đang được làm) và câu có người thường sai. "Have been stored" mô tả trạng thái: hàng hoá đã được xếp trên kệ.',
    [['goods', 'hàng hoá'], ['forklift', 'xe nâng'], ['load', 'chất hàng lên']], { accent: 'gb', gender: 'M' }),
  P1('waiter', ['A waiter is wiping a table.', 'Some customers are paying at a counter.', 'A man is cooking in a kitchen.', 'A waiter is holding a tray.'], 3,
    'Người phục vụ đang cầm khay đồ ăn/đồ uống. Không có ai lau bàn, thanh toán hay nấu ăn trong ảnh.',
    [['waiter', 'người phục vụ'], ['tray', 'cái khay'], ['wipe', 'lau']], { accent: 'ca', gender: 'W' }),
  P1('bicycles', ['Some bicycles are parked in a row.', 'Some people are riding bicycles.', 'A bicycle is being repaired.', 'Some bicycles are hanging on a wall.'], 0,
    'Một hàng xe đạp màu đỏ đang được dựng thành hàng; không có người đạp hay sửa xe.',
    [['park (v)', 'đỗ, dựng (xe)'], ['in a row', 'thành một hàng']], { accent: 'us', gender: 'M' }),
]

export const part2 = [
  P2('Where should I put these files?', ['On the shelf behind my desk.', 'Yes, I filed them yesterday.', 'About ten pages.'], 0,
    'Hỏi "Where" thì trả lời bằng nơi chốn. (B) lặp âm "file" và trả lời Yes/No, sai với câu hỏi Wh-.', [['file (n/v)', 'hồ sơ; sắp xếp hồ sơ']], V(us, au)),
  P2('When does the training session start?', ['In Conference Room B.', 'Right after lunch.', 'Ms. Tanaka is training.'], 1,
    'Hỏi "When" thì trả lời bằng thời gian: "right after lunch". (A) trả lời Where, (C) lặp từ "training".', [['session', 'buổi, phiên']], V2(gb, us)),
  P2("Who's in charge of ordering office supplies?", ['Some pens and paper.', 'It was in order.', 'Mark handles that now.'], 2,
    'Hỏi "Who" thì trả lời bằng tên người. (B) "in order" là bẫy âm giống "ordering".', [['in charge of', 'phụ trách'], ['office supplies', 'văn phòng phẩm']], V(au, ca)),
  P2('Would you like me to print the agenda for you?', ['Thanks, that would be helpful.', "No, it's not printed in color.", 'A one-hour meeting.'], 0,
    'Lời đề nghị giúp đỡ ("Would you like me to…") thì đáp lại bằng cách nhận lời hoặc từ chối lịch sự.', [['agenda', 'chương trình họp']], V2(us, gb)),
  P2('Why was the delivery delayed?', ['Twenty boxes.', 'There was a problem with the truck.', "Yes, it's delivered daily."], 1,
    'Hỏi "Why" thì trả lời bằng lý do. Câu hỏi Wh- không trả lời bằng Yes/No (C).', [['delay', 'trì hoãn']], V(gb, us)),
  P2('How do I get to the new branch office?', ['It opened last month.', 'An office manager.', 'Take the number five bus.'], 2,
    '"How do I get to…" hỏi đường đi / phương tiện → "đi xe buýt số 5".', [['branch office', 'văn phòng chi nhánh']], V2(ca, au)),
  P2("Isn't the store closed on Sundays?", ['Close to the station.', 'Some clothing items.', "Not anymore. It's open until five now."], 2,
    'Câu hỏi phủ định trả lời như câu hỏi thường. "Not anymore" = không còn đóng cửa nữa. (A) bẫy "close" (gần), (B) bẫy âm "clothing".', [['not anymore', 'không còn nữa']], V(us, gb)),
  P2('Have you reviewed the budget proposal yet?', ["I'll finish it this afternoon.", 'A higher budget.', "No, he didn't propose."], 0,
    'Trả lời gián tiếp: chưa xem xong, chiều nay sẽ xong. (B), (C) lặp từ "budget", "propose".', [['proposal', 'đề xuất'], ['review', 'xem xét']], V2(au, us)),
  P2('Which hotel are we staying at in Chicago?', ['For three nights.', 'The one near the convention center.', 'Yes, I stayed there.'], 1,
    '"Which hotel" → "the one near…" (cái gần trung tâm hội nghị). (A) trả lời How long.', [['convention center', 'trung tâm hội nghị']], V(ca, gb)),
  P2('The printer on the third floor is out of paper again.', ["I'll let the office manager know.", 'Twenty copies, please.', 'On the third floor.'], 0,
    'Câu trần thuật báo vấn đề → đáp lại bằng một hành động giải quyết.', [['out of', 'hết']], V2(gb, us)),
  P2('Should we take a taxi or walk to the restaurant?', ['A table for four.', "It's only two blocks from here.", "I've already eaten."], 1,
    'Câu hỏi lựa chọn, trả lời gián tiếp: "chỉ cách 2 dãy nhà" nghĩa là nên đi bộ.', [['block', 'dãy nhà (khoảng giữa 2 ngã tư)']], V(us, ca)),
  P2('What time does your flight leave tomorrow?', ['I left it on the plane.', 'Gate twelve.', 'Early in the morning. Around seven.'], 2,
    '"What time" → giờ giấc. (A) bẫy "leave/left", (B) trả lời Where.', [['flight', 'chuyến bay']], V2(au, gb)),
  P2('Could you help me move these chairs?', ['Sure, where do they need to go?', 'Yes, I moved last year.', "They're quite comfortable."], 0,
    'Lời nhờ vả → đồng ý và hỏi thêm thông tin. (B) "move" là chuyển nhà, khác nghĩa.', [], V(gb, au)),
  P2("Why don't we hire a professional photographer for the event?", ['Some photos of the venue.', 'Because the camera was broken.', "That's a good idea, but is it in the budget?"], 2,
    '"Why don\'t we…?" là lời đề nghị chứ không hỏi lý do, nên không trả lời bằng "Because" (B).', [['hire', 'thuê'], ['venue', 'địa điểm tổ chức']], V2(us, us)),
  P2("Who will replace Mr. Kim while he's on vacation?", ['His assistant will cover for him.', 'To Hawaii, I think.', 'Place it on the desk.'], 0,
    '"Who" → người thay thế. "cover for someone" = làm thay ai đó. (C) bẫy âm "replace/place".', [['cover for', 'làm thay'], ['replace', 'thay thế']], V(ca, us)),
  P2('How much does it cost to rent the hall?', ['About two hundred people.', "I'll check the price list.", 'Every weekend.'], 1,
    'Trả lời gián tiếp "để tôi xem bảng giá" là đáp án rất hay gặp. (A) trả lời sức chứa.', [['rent', 'thuê']], V2(gb, au)),
  P2("You're attending the conference in Seoul, aren't you?", ["Yes, I'm presenting on Friday.", 'A conference call.', "It's a nice city."], 0,
    'Câu hỏi đuôi → Yes + thông tin thêm. (B) lặp từ "conference".', [['attend', 'tham dự']], V(us, gb)),
  P2('Where can I find the updated employee handbook?', ['Ten new employees.', 'Handle it with care.', "It's been posted on the company intranet."], 2,
    '"Where" → "trên mạng nội bộ công ty". (B) bẫy âm "handbook/handle".', [['handbook', 'sổ tay'], ['intranet', 'mạng nội bộ']], V2(au, ca)),
  P2('When will the renovation be finished?', ['In the lobby.', 'The contractor said by the end of the month.', 'Yes, it was renewed.'], 1,
    '"When" → "trước cuối tháng". Đáp án thường dẫn lời người khác: "The contractor said…".', [['renovation', 'sự cải tạo'], ['contractor', 'nhà thầu']], V(gb, us)),
  P2('Do you want to review the contract now, or after lunch?', ['The contracting company.', 'I had a sandwich.', "Let's do it now."], 2,
    'Câu hỏi lựa chọn → chọn một trong hai phương án: "now".', [['contract', 'hợp đồng']], V2(us, au)),
  P2("I can't find the key to the supply cabinet.", ['A key client.', 'Did you check the top drawer?', 'Supplies are running low.'], 1,
    'Câu báo vấn đề → đáp bằng câu hỏi gợi ý. (A) "key" nghĩa là quan trọng, bẫy đồng âm.', [['cabinet', 'tủ'], ['drawer', 'ngăn kéo']], V(ca, gb)),
  P2("Why hasn't the client signed the agreement yet?", ['He wants his lawyer to read it first.', 'Yes, I agree.', 'A sign near the entrance.'], 0,
    'Lý do: khách muốn luật sư đọc trước. (B) bẫy "agree", (C) bẫy "sign".', [['agreement', 'thoả thuận'], ['lawyer', 'luật sư']], V2(gb, us)),
  P2('Which of these designs do you prefer?', ['The design team.', 'I like the blue one better.', "Yes, I'd prefer that."], 1,
    '"Which" → "cái màu xanh". (C) dùng Yes cho câu hỏi Wh- nên sai.', [['prefer', 'thích hơn']], V(au, us)),
  P2('Has the shipment from Singapore arrived?', ['A large ship.', "It's scheduled for Thursday.", "No, I haven't been there."], 1,
    'Trả lời gián tiếp: "dự kiến thứ Năm" nghĩa là chưa đến. (A) bẫy âm "ship".', [['shipment', 'lô hàng'], ['be scheduled for', 'được lên lịch vào']], V2(us, ca)),
  P2("Let's ask Maria to lead the project.", ['A projector, please.', "It's leading the market.", "She's already very busy this quarter."], 2,
    'Lời đề nghị → phản hồi gián tiếp (Maria đang rất bận, ngụ ý không nên giao cho cô ấy). (A) bẫy âm "project/projector".', [['quarter', 'quý (3 tháng)']], V(gb, au)),
]

const W = (accent) => ({ accent }), M = W

export const part3 = [
  CONV({
    v: { W: W('us'), M: M('gb') },
    lines: [
      ['W', "Hi, I'm calling about the apartment on Maple Street that was listed on your Web site. Is it still available?"],
      ['M', "Yes, it is. It's a two-bedroom unit on the fourth floor, and it comes fully furnished. Would you like to see it?"],
      ['W', "I'd love to. I work until five, though. Could I come by sometime after six this Thursday?"],
      ['M', "Thursday evening works. I'll meet you in the lobby at six thirty. Just bring a photo ID, since our building requires all visitors to sign in."],
    ],
    questions: [
      { q: 'Why is the woman calling?', options: ['To complain about a repair', 'To ask about an apartment', 'To change an appointment', 'To pay a deposit'], answer: 1, explain: 'Cô ấy gọi về căn hộ trên phố Maple được đăng trên website.' },
      { q: 'What does the woman say about her schedule?', options: ['She works until five.', 'She is traveling on Thursday.', 'She is free in the morning.', 'She works on weekends.'], answer: 0, explain: '"I work until five, though."' },
      { q: 'What does the man ask the woman to bring?', options: ['A rental application', 'A bank statement', 'A form of identification', 'A reference letter'], answer: 2, explain: '"bring a photo ID" = giấy tờ tùy thân có ảnh, tức "a form of identification" (diễn đạt lại).', vocab: [['photo ID', 'giấy tờ tùy thân có ảnh'], ['furnished', 'có sẵn nội thất']] },
    ],
  }),
  CONV({
    v: { M: M('au'), W: W('ca') },
    lines: [
      ['M', 'Jessica, have you had a chance to look at the sales figures for the new line of running shoes?'],
      ['W', "I have, and they're better than we expected. Online orders are up almost thirty percent since the ad campaign started."],
      ['M', "That's great news. But I'm worried our warehouse won't be able to keep up if demand keeps growing."],
      ['W', "Good point. Why don't I contact our supplier today and ask whether they can increase our next shipment?"],
    ],
    questions: [
      { q: 'What are the speakers discussing?', options: ['A store opening', 'A hiring plan', 'A product redesign', 'Sales of a product'], answer: 3, explain: 'Họ bàn về doanh số dòng giày chạy bộ mới.' },
      { q: 'What is the man concerned about?', options: ['Product quality', 'Storage capacity', 'Advertising costs', 'Shipping delays'], answer: 1, explain: 'Lo kho hàng không theo kịp nhu cầu, tức vấn đề sức chứa / năng lực kho.', vocab: [['keep up', 'theo kịp'], ['demand', 'nhu cầu']] },
      { q: 'What does the woman offer to do?', options: ['Contact a supplier', 'Revise a budget', 'Visit a warehouse', 'Lower some prices'], answer: 0, explain: '"Why don\'t I contact our supplier today…"' },
    ],
  }),
  CONV({
    three: true,
    v: { W: W('gb'), M: M('us'), M2: M('ca') },
    lines: [
      ['W', "Thanks for coming in, both of you. As you know, we're moving our customer service team to the second floor next month."],
      ['M', "Yes, I saw the floor plan. Will each of us have our own desk, or will we be sharing workstations?"],
      ['W', 'Everyone will have an assigned desk. Kevin, you organized the last office move, right?'],
      ['M2', "I did. I'd suggest we label all the equipment the week before so nothing gets lost."],
      ['W', "That's a great idea. Could you send everyone instructions on how to do that?"],
    ],
    questions: [
      { q: 'What will happen next month?', options: ['A team will relocate.', 'A new manager will start.', 'A product will be launched.', 'A training course will begin.'], answer: 0, explain: 'Đội chăm sóc khách hàng sẽ chuyển lên tầng 2, tức "relocate".', vocab: [['relocate', 'di dời'], ['workstation', 'chỗ làm việc']] },
      { q: 'What does Kevin suggest doing?', options: ['Hiring a moving company', 'Labeling equipment', 'Buying new desks', 'Working from home'], answer: 1, explain: '"label all the equipment the week before…"' },
      { q: 'What does the woman ask Kevin to do?', options: ['Update a floor plan', 'Order some supplies', 'Send instructions', 'Schedule a meeting'], answer: 2, explain: '"Could you send everyone instructions…"' },
    ],
  }),
  CONV({
    v: { M: M('us'), W: W('au') },
    lines: [
      ['M', "Excuse me, I bought this coffee maker here last week, but it stopped working yesterday. I have the receipt right here."],
      ['W', "I'm sorry to hear that. Since it's still under warranty, I can either give you a replacement or a full refund."],
      ['M', "I'd rather have a refund. I think I'll try a different brand this time."],
      ['W', "No problem. I'll just need you to fill out this short form, and the money will go back to your credit card within three business days."],
    ],
    questions: [
      { q: 'Where most likely are the speakers?', options: ['At a café', 'At a repair shop', 'At an appliance store', 'At a bank'], answer: 2, explain: 'Khách mang máy pha cà phê đã mua ở đây kèm hoá đơn đến, nên đây là cửa hàng đồ gia dụng.', vocab: [['appliance', 'thiết bị gia dụng'], ['warranty', 'bảo hành']] },
      { q: 'What does the man want?', options: ['A refund', 'A repair', 'A discount', 'A different color'], answer: 0, explain: '"I\'d rather have a refund."' },
      { q: 'What does the woman ask the man to do?', options: ['Show his membership card', 'Complete a form', 'Return the next day', 'Call the manufacturer'], answer: 1, explain: '"fill out this short form" = complete a form.' },
    ],
  }),
  CONV({
    v: { W: W('us'), M: M('gb') },
    lines: [
      ['W', "Hi, Daniel. Are we still on for the client presentation at two o'clock?"],
      ['M', "Actually, Mr. Ortiz's assistant called this morning. His flight was canceled, so he won't be back in the office until Wednesday."],
      ['W', 'Oh no. We spent all week on those slides.'],
      ['M', "Well, it gives us more time to add the updated market data. I'll e-mail his assistant now to see if Wednesday afternoon works."],
    ],
    questions: [
      { q: 'Why will the presentation be postponed?', options: ['A room is unavailable.', 'A client\'s flight was canceled.', 'Some data is missing.', 'A projector is broken.'], answer: 1, explain: 'Chuyến bay của ông Ortiz bị huỷ nên buổi thuyết trình phải lùi lại.', vocab: [['postpone', 'hoãn lại']] },
      { q: 'What does the woman mean when she says, "We spent all week on those slides"?', options: ['She is disappointed.', 'She needs more time.', 'She wants some feedback.', 'She is proud of her team.'], answer: 0, explain: 'Câu hỏi hàm ý: cô ấy thất vọng vì đã làm cả tuần mà buổi thuyết trình bị hoãn.' },
      { q: 'What will the man do next?', options: ['Revise some slides', 'Book a flight', 'Send an e-mail', 'Call a client'], answer: 2, explain: '"I\'ll e-mail his assistant now…"' },
    ],
  }),
  CONV({
    v: { M: M('ca'), W: W('gb') },
    lines: [
      ['M', 'Good morning, Lakeside Dental Clinic. How can I help you?'],
      ['W', "Hello, this is Anna Chen. I have a cleaning appointment on Friday at ten, but something's come up at work. Is there anything available on Monday?"],
      ['M', "Let me check. Dr. Patel has an opening at eight fifteen on Monday morning. Would that suit you?"],
      ['W', "That's perfect. I can stop by before work."],
      ['M', "Great. I've moved your appointment. You'll get a reminder text the day before."],
    ],
    questions: [
      { q: 'Why is the woman calling?', options: ['To reschedule an appointment', 'To ask about a bill', 'To request a prescription', 'To find a new dentist'], answer: 0, explain: 'Cô ấy muốn đổi lịch hẹn từ thứ Sáu sang thứ Hai.', vocab: [['reschedule', 'đổi lịch']] },
      { q: 'When will the woman visit the clinic?', options: ['On Friday at ten', 'On Monday morning', 'On Monday afternoon', 'On Wednesday'], answer: 1, explain: '"an opening at eight fifteen on Monday morning".' },
      { q: 'What will the woman receive?', options: ['A discount coupon', 'An invoice', 'A text message', 'A new insurance card'], answer: 2, explain: '"a reminder text" = tin nhắn nhắc lịch.' },
    ],
  }),
  CONV({
    v: { W: W('ca'), M: M('au') },
    lines: [
      ['W', "Ravi, the caterer just called. They can't provide the vegetarian dishes we ordered for Saturday's awards dinner."],
      ['M', "That's a problem. At least twenty guests asked for vegetarian meals. Did they offer any alternatives?"],
      ['W', "They suggested a pasta dish, but I'm not sure that's enough. Maybe we should contact the restaurant we used last year."],
      ['M', "Good idea. Their food got great reviews. I'll call them right after this meeting."],
    ],
    questions: [
      { q: 'What event are the speakers preparing for?', options: ['A cooking class', 'An awards dinner', 'A product launch', 'A retirement party'], answer: 1, explain: '"Saturday\'s awards dinner".' },
      { q: 'What problem does the woman mention?', options: ['A venue is too small.', 'Some guests canceled.', 'A caterer cannot provide some food.', 'The budget has been reduced.'], answer: 2, explain: 'Bên cung cấp đồ ăn không làm được các món chay đã đặt.', vocab: [['caterer', 'bên cung cấp đồ ăn tiệc']] },
      { q: 'What does the man say he will do?', options: ['Call a restaurant', 'Revise the guest list', 'Cook some dishes', 'Read some reviews'], answer: 0, explain: '"I\'ll call them right after this meeting." (them = nhà hàng năm ngoái).' },
    ],
  }),
  CONV({
    v: { M: M('gb'), W: W('us') },
    lines: [
      ['M', "Hi, I'd like to sign up for the beginner photography course that starts next week."],
      ['W', "Sure. I'm afraid the Tuesday evening class is full, but there are still a few spots in the Saturday morning group."],
      ['M', "Saturday works for me. Do I need to bring my own camera?"],
      ['W', "A smartphone is fine for the first two lessons. After that, we'll lend you one of ours if you don't have a camera yet."],
    ],
    questions: [
      { q: 'What does the man want to do?', options: ['Buy a camera', 'Register for a course', 'Repair a phone', 'Sell some photos'], answer: 1, explain: '"sign up for the beginner photography course" = register.' },
      { q: 'Why can the man not join the Tuesday class?', options: ['It has been canceled.', 'It is too advanced.', 'It is full.', 'It is too expensive.'], answer: 2, explain: '"the Tuesday evening class is full".' },
      { q: 'According to the woman, what will the school provide?', options: ['Free parking', 'A camera', 'Printed photos', 'A certificate'], answer: 1, explain: '"we\'ll lend you one of ours" = cho mượn máy ảnh.', vocab: [['lend', 'cho mượn']] },
    ],
  }),
  CONV({
    three: true,
    v: { M: M('us'), W: W('au'), W2: W('ca') },
    lines: [
      ['M', "Laura, Mei, thanks for joining. I'd like an update on the mobile app. Are we still launching on the fifteenth?"],
      ['W', "The design is finished, but testers found a bug in the payment screen. It sometimes freezes when users enter a discount code."],
      ['W2', 'Our developers think they can fix it in a few days, but then it needs another round of testing.'],
      ['M', "Then let's not rush it. Move the launch to the end of the month, and I'll let the marketing department know."],
    ],
    questions: [
      { q: 'What are the speakers mainly discussing?', options: ['A marketing budget', 'A mobile application', 'A customer survey', 'A payment policy'], answer: 1, explain: 'Cập nhật tiến độ ứng dụng di động.' },
      { q: 'What problem is mentioned?', options: ['A screen sometimes freezes.', 'A designer has left the team.', 'A code was distributed by mistake.', 'Some customers were overcharged.'], answer: 0, explain: '"It sometimes freezes when users enter a discount code."', vocab: [['freeze', 'bị đơ'], ['bug', 'lỗi phần mềm']] },
      { q: 'What does the man decide to do?', options: ['Hire more developers', 'Cancel a project', 'Delay a launch', 'Offer a discount'], answer: 2, explain: '"Move the launch to the end of the month" = hoãn ngày ra mắt.' },
    ],
  }),
  CONV({
    v: { W: W('gb'), M: M('ca') },
    lines: [
      ['W', "Excuse me, I'm looking for the city art museum. My map says it should be on this street, but I don't see it."],
      ['M', "Ah, the museum moved last year. It's now in the old train station building, about ten minutes from here."],
      ['W', "Oh, I didn't know that. Is it easy to get there on foot?"],
      ['M', "It is, but it's raining pretty hard. You could take the number twelve tram. The stop is just across the street."],
    ],
    questions: [
      { q: 'What is the woman looking for?', options: ['A train station', 'A museum', 'A hotel', 'A tram stop'], answer: 1, explain: '"I\'m looking for the city art museum."' },
      { q: 'What does the man say about the museum?', options: ['It has moved.', 'It is closed today.', 'It is free on weekends.', 'It is being renovated.'], answer: 0, explain: '"the museum moved last year".' },
      { q: 'Why does the man suggest taking a tram?', options: ['It is cheaper than a taxi.', 'The weather is bad.', 'The road is under construction.', 'The woman is late.'], answer: 1, explain: '"it\'s raining pretty hard" = thời tiết xấu.' },
    ],
  }),
  CONV({
    v: { M: M('au'), W: W('us') },
    graphic: {
      kind: 'price list', title: 'Brightway Printing – Business Cards',
      rows: [['Quantity', 'Price'], ['100 cards', '$25'], ['250 cards', '$45'], ['500 cards', '$70'], ['1,000 cards', '$120']],
    },
    lines: [
      ['M', 'Hi, I need to order business cards for our three new sales representatives.'],
      ['W', "Of course. How many cards would you like for each person?"],
      ['M', "Last time we ordered five hundred each, but they used fewer than half. So this time, let's do two hundred fifty per person."],
      ['W', "Sounds good. If you upload the designs today, we can have them ready by Friday."],
    ],
    questions: [
      { q: 'Who are the business cards for?', options: ['Some new employees', 'Some clients', 'A graphic designer', 'A store manager'], answer: 0, explain: '"three new sales representatives" = nhân viên mới.' },
      { q: 'Look at the graphic. How much will the man pay for each person\'s cards?', g: true, options: ['$25', '$45', '$70', '$120'], answer: 1, explain: 'Anh ấy đặt 250 thẻ mỗi người, tra bảng ra $45.' },
      { q: 'What does the woman ask the man to do?', options: ['Pay a deposit', 'Choose a paper type', 'Upload some designs', 'Pick up an order'], answer: 2, explain: '"If you upload the designs today…"' },
    ],
  }),
  CONV({
    v: { W: W('ca'), M: M('gb') },
    graphic: {
      kind: 'schedule', title: 'Riverside Ferry – Weekend Departures',
      rows: [['Departure', 'Destination'], ['9:00 A.M.', 'Green Island'], ['10:30 A.M.', 'Port Harbor'], ['12:15 P.M.', 'Green Island'], ['2:00 P.M.', 'Port Harbor']],
    },
    lines: [
      ['W', "Hi, I'd like two tickets to Green Island for this Saturday, please."],
      ['M', "Certainly. Which departure would you like? The morning ferry is usually very crowded on weekends."],
      ['W', "We have breakfast plans with friends that morning, so the earliest one won't work. We'll take the next ferry to Green Island."],
      ['M', "All right. Please arrive fifteen minutes early. Boarding closes five minutes before departure."],
    ],
    questions: [
      { q: 'Where most likely does the man work?', options: ['At a travel agency', 'At a ferry terminal', 'At a hotel', 'At a restaurant'], answer: 1, explain: 'Bán vé phà và nói về giờ lên tàu, nên anh ấy làm ở bến phà.' },
      { q: 'Look at the graphic. What time will the woman depart?', g: true, options: ['9:00 A.M.', '10:30 A.M.', '12:15 P.M.', '2:00 P.M.'], answer: 2, explain: 'Không đi chuyến sớm nhất (9:00) mà đi chuyến kế tiếp tới Green Island là 12:15. Bẫy: chuyến 10:30 đi Port Harbor.' },
      { q: 'What does the man remind the woman to do?', options: ['Print her tickets', 'Bring identification', 'Arrive early', 'Pay in cash'], answer: 2, explain: '"Please arrive fifteen minutes early."', vocab: [['boarding', 'việc lên tàu/xe'], ['departure', 'chuyến khởi hành']] },
    ],
  }),
  CONV({
    v: { M: M('us'), W: W('gb') },
    graphic: {
      kind: 'floor map', title: 'Hallway – Second Floor',
      rows: [['Room 201', 'Room 202', 'Room 203'], ['Elevators', 'Kitchen', 'Room 204']],
    },
    lines: [
      ['M', "Hi, I'm here for the job interview with Ms. Rossi at eleven. I'm a little early."],
      ['W', "Welcome. Ms. Rossi is finishing another meeting, but you can wait in the room right next to the kitchen. She'll meet you there."],
      ['M', 'Thank you. Is it all right if I connect my laptop? I prepared a short portfolio to show her.'],
      ['W', "Of course. There's a screen and cable in every meeting room. I'll bring you some water while you wait."],
    ],
    questions: [
      { q: 'Why is the man visiting the office?', options: ['To repair a screen', 'To attend a job interview', 'To deliver some water', 'To install some software'], answer: 1, explain: '"I\'m here for the job interview…"' },
      { q: 'Look at the graphic. Where will the man wait?', g: true, options: ['Room 201', 'Room 202', 'Room 203', 'Room 204'], answer: 3, explain: 'Phòng ngay cạnh bếp (Kitchen) cùng hàng là Room 204.' },
      { q: 'What does the man want to do?', options: ['Use his laptop', 'Leave a message', 'Reschedule a meeting', 'Get a parking pass'], answer: 0, explain: '"Is it all right if I connect my laptop?"', vocab: [['portfolio', 'hồ sơ năng lực, tập tác phẩm']] },
    ],
  }),
]

export const part4 = [
  TALK({
    intro: 'telephone message', sp: { accent: 'gb', gender: 'W' },
    text: "Hello, this message is for Mr. Lee. This is Sandra from Greenfield Auto Service. We've finished the inspection on your car, and we found that the front brakes need to be replaced. The parts are in stock, so we can do the work this afternoon, and your car would be ready by six o'clock. It will cost about three hundred dollars, including labor. Please call me back at 555-0189 to let me know if you'd like us to go ahead.",
    questions: [
      { q: 'Where does the speaker work?', options: ['At a car repair shop', 'At a parts factory', 'At a car rental agency', 'At a parking garage'], answer: 0, explain: '"Greenfield Auto Service", đã kiểm tra xe và cần thay phanh, nên đây là tiệm sửa xe.' },
      { q: 'What problem does the speaker mention?', options: ['A part is out of stock.', 'Some brakes need replacing.', 'A payment was declined.', 'A car was damaged.'], answer: 1, explain: '"the front brakes need to be replaced".', vocab: [['brake', 'phanh'], ['labor', 'tiền công']] },
      { q: 'What does the speaker ask the listener to do?', options: ['Pick up his car early', 'Pay a deposit', 'Return a phone call', 'Visit a Web site'], answer: 2, explain: '"Please call me back…"' },
    ],
  }),
  TALK({
    intro: 'announcement', sp: { accent: 'us', gender: 'M' },
    text: "Attention, shoppers. For the next two hours only, all winter jackets and boots are thirty percent off. You'll find them on the second floor, next to the escalators. And don't forget, members of our Rewards Club earn double points on every purchase today. If you're not a member yet, just ask any cashier. Signing up is free and only takes a minute.",
    questions: [
      { q: 'Where is the announcement being made?', options: ['At a department store', 'At an airport', 'At a fitness center', 'At a train station'], answer: 0, explain: '"Attention, shoppers", đồ giảm giá ở tầng 2, nên đây là trung tâm mua sắm.' },
      { q: 'What is available for a limited time?', options: ['A free gift', 'A discount on some items', 'Free delivery', 'A cooking demonstration'], answer: 1, explain: '"For the next two hours only… thirty percent off".' },
      { q: 'How can listeners join the Rewards Club?', options: ['By visiting a Web site', 'By speaking to a cashier', 'By filling out a survey', 'By downloading an app'], answer: 1, explain: '"just ask any cashier".', vocab: [['sign up', 'đăng ký'], ['purchase', 'giao dịch mua']] },
    ],
  }),
  TALK({
    intro: 'excerpt from a meeting', sp: { accent: 'au', gender: 'W' },
    text: "Before we finish, I want to talk about the new time-tracking software. Starting next Monday, everyone will record their working hours through the app instead of on paper timesheets. I know some of you have concerns about learning a new system. But honestly, it takes about five minutes. The IT team will hold short training sessions on Thursday and Friday, and you only need to attend one. Please sign up on the sheet by my office.",
    questions: [
      { q: 'What is the speaker mainly discussing?', options: ['A new software program', 'A change in working hours', 'An office relocation', 'A hiring process'], answer: 0, explain: 'Phần mềm chấm công mới.', vocab: [['timesheet', 'bảng chấm công']] },
      { q: 'What does the speaker imply when she says, "it takes about five minutes"?', options: ['A meeting will be short.', 'A system is easy to learn.', 'Employees should arrive early.', 'A deadline is approaching.'], answer: 1, explain: 'Câu hàm ý: đáp lại nỗi lo phải học hệ thống mới, ý là học rất nhanh, rất dễ.' },
      { q: 'What are listeners asked to do?', options: ['Submit their timesheets', 'Sign up for a training session', 'Download a form', 'Contact the IT team'], answer: 1, explain: '"Please sign up on the sheet by my office" cho buổi đào tạo.' },
    ],
  }),
  TALK({
    intro: 'radio broadcast', sp: { accent: 'ca', gender: 'M' },
    text: "You're listening to City Radio's afternoon traffic report. If you're heading downtown, expect delays on Harbor Bridge, where one lane is closed for road repairs until Friday. Drivers are advised to use Lincoln Avenue instead. Also, the city has announced that the new parking garage on Fifth Street will open tomorrow morning. For the first week, parking there will be free. Stay tuned for the weather forecast, coming up after this short break.",
    questions: [
      { q: 'What is causing delays on Harbor Bridge?', options: ['An accident', 'Bad weather', 'Road repairs', 'A parade'], answer: 2, explain: '"one lane is closed for road repairs".' },
      { q: 'What will happen tomorrow?', options: ['A bridge will reopen.', 'A parking garage will open.', 'A new bus route will start.', 'A road will be widened.'], answer: 1, explain: '"the new parking garage on Fifth Street will open tomorrow morning".' },
      { q: 'What will listeners hear next?', options: ['A weather forecast', 'An interview', 'A news update', 'Some music'], answer: 0, explain: '"Stay tuned for the weather forecast, coming up after this short break" (sau quảng cáo ngắn).' },
    ],
  }),
  TALK({
    intro: 'talk', sp: { accent: 'gb', gender: 'M' },
    text: "Good morning, everyone, and welcome to Hartwell Chemicals. I'm Thomas, and I'll be leading your tour of our production facility today. For your safety, please put on the protective glasses and the helmet in the bag you were given at reception. We'll start in the research laboratory and then walk through the packaging area. Photography isn't allowed inside the building, so please keep your phones in your pockets. The tour will last about an hour, and lunch will be served in the cafeteria afterward.",
    questions: [
      { q: 'Who most likely are the listeners?', options: ['New factory workers', 'Visitors on a tour', 'Laboratory scientists', 'Delivery drivers'], answer: 1, explain: '"I\'ll be leading your tour…", nên người nghe là khách tham quan.' },
      { q: 'What are listeners asked to put on?', options: ['Name badges', 'Safety equipment', 'Gloves', 'Uniforms'], answer: 1, explain: 'Kính bảo hộ và mũ bảo hiểm là đồ bảo hộ, tức "safety equipment".', vocab: [['protective', 'bảo hộ'], ['facility', 'cơ sở, nhà máy']] },
      { q: 'What are listeners not allowed to do?', options: ['Take photographs', 'Eat in the laboratory', 'Leave the group', 'Use the elevator'], answer: 0, explain: '"Photography isn\'t allowed inside the building".' },
    ],
  }),
  TALK({
    intro: 'advertisement', sp: { accent: 'us', gender: 'W' },
    text: "Are you tired of spending your weekends cleaning? Let Sparkle Home Services do the work for you. Our trained staff use only environmentally friendly products that are safe for children and pets. We offer weekly, biweekly, and one-time cleanings at competitive prices. And this month only, new customers receive their first cleaning at half price. Visit our Web site to see our customer reviews and book an appointment in just a few clicks.",
    questions: [
      { q: 'What service is being advertised?', options: ['Pet care', 'House cleaning', 'Furniture repair', 'Gardening'], answer: 1, explain: '"Sparkle Home Services", dọn nhà cuối tuần.' },
      { q: 'What does the speaker emphasize about the products?', options: ['They are inexpensive.', 'They are imported.', 'They are environmentally friendly.', 'They are available in stores.'], answer: 2, explain: '"environmentally friendly products".', vocab: [['environmentally friendly', 'thân thiện với môi trường'], ['biweekly', 'hai tuần một lần']] },
      { q: 'How can new customers save money?', options: ['By booking this month', 'By referring a friend', 'By signing a yearly contract', 'By paying in cash'], answer: 0, explain: '"this month only, new customers receive their first cleaning at half price".' },
    ],
  }),
  TALK({
    intro: 'telephone message', sp: { accent: 'au', gender: 'M' },
    text: "Hi, Priya, it's Jonathan from the finance department. I'm reviewing the expense report you submitted for your trip to Toronto. Everything looks fine, but the receipt for your hotel is missing. I can't process the reimbursement without it. Could you scan the receipt and send it to me by Thursday? That way, the payment will be included in this month's paycheck. Thanks!",
    questions: [
      { q: 'Why is the speaker calling?', options: ['To book a hotel', 'To request a missing document', 'To approve a trip', 'To discuss a salary increase'], answer: 1, explain: 'Thiếu hoá đơn khách sạn nên anh ấy gọi để xin bổ sung.', vocab: [['expense report', 'báo cáo chi phí'], ['reimbursement', 'khoản hoàn tiền']] },
      { q: 'What does the speaker ask the listener to do by Thursday?', options: ['Submit a receipt', 'Return from Toronto', 'Call the hotel', 'Sign a contract'], answer: 0, explain: '"scan the receipt and send it to me by Thursday".' },
      { q: 'According to the speaker, what will happen if the listener responds on time?', options: ['She will receive a bonus.', 'She will be paid back this month.', 'Her trip will be extended.', 'Her report will be published.'], answer: 1, explain: '"the payment will be included in this month\'s paycheck".' },
    ],
  }),
  TALK({
    intro: 'speech', sp: { accent: 'ca', gender: 'W' },
    text: "Thank you all for coming to tonight's ceremony. It's my pleasure to present this year's Community Leader Award to Dr. Henry Walsh. For the past fifteen years, Dr. Walsh has volunteered at the free health clinic downtown every Saturday. Last year, he also started a program that teaches high school students basic first aid. More than five hundred students have completed it so far. Dr. Walsh, please come up to the stage.",
    questions: [
      { q: 'What is the purpose of the speech?', options: ['To open a new clinic', 'To present an award', 'To introduce a new doctor', 'To announce a fund-raiser'], answer: 1, explain: '"present this year\'s Community Leader Award".' },
      { q: 'What has Dr. Walsh done every Saturday?', options: ['Taught at a university', 'Volunteered at a clinic', 'Written a newspaper column', 'Coached a sports team'], answer: 1, explain: '"volunteered at the free health clinic downtown every Saturday".' },
      { q: 'What did Dr. Walsh start last year?', options: ['A training program', 'A research project', 'A medical school', 'A charity run'], answer: 0, explain: 'Chương trình dạy sơ cứu cho học sinh, tức "training program".', vocab: [['first aid', 'sơ cứu'], ['ceremony', 'buổi lễ']] },
    ],
  }),
  TALK({
    intro: 'talk', sp: { accent: 'us', gender: 'M' },
    graphic: {
      kind: 'chart', title: 'Customer Survey – Most Requested Improvements',
      rows: [['Improvement', 'Votes'], ['Longer opening hours', '420'], ['More parking', '310'], ['Online ordering', '275'], ['Larger menu', '150']],
    },
    text: "Thanks for coming to this month's staff meeting. As you know, we asked our customers what they'd like us to improve at the café, and here are the results. The top request isn't possible right now, since we don't have enough staff to stay open later. But we can do something about the second most popular request. I've spoken with the owner of the bookstore next door, and she's agreed to let our customers use her parking lot in the evenings. I'll put up signs next week.",
    questions: [
      { q: 'Where do the listeners most likely work?', options: ['At a bookstore', 'At a café', 'At a parking garage', 'At a hotel'], answer: 1, explain: '"what they\'d like us to improve at the café".' },
      { q: 'Look at the graphic. Which improvement will the business make?', g: true, options: ['Longer opening hours', 'More parking', 'Online ordering', 'Larger menu'], answer: 1, explain: 'Yêu cầu phổ biến thứ hai là "More parking" (310 phiếu).' },
      { q: 'What will the speaker do next week?', options: ['Hire more staff', 'Put up some signs', 'Meet with customers', 'Update a menu'], answer: 1, explain: '"I\'ll put up signs next week."' },
    ],
  }),
  TALK({
    intro: 'announcement', sp: { accent: 'gb', gender: 'W' },
    graphic: {
      kind: 'schedule', title: 'Bay City Conference – Saturday Sessions',
      rows: [['Time', 'Session', 'Room'], ['9:30', 'Digital Marketing Trends', 'Hall A'], ['11:00', 'Building a Strong Team', 'Hall B'], ['1:30', 'Social Media Strategy', 'Hall A'], ['3:00', 'Financial Planning', 'Hall C']],
    },
    text: "Good morning, conference participants. We have one change to today's schedule. Unfortunately, the speaker for the eleven o'clock session on building a strong team has been delayed by a train problem. So, her session will switch times with the last session of the day. All other sessions will stay in their original rooms. Also, a reminder that lunch is being served on the terrace between twelve thirty and one thirty. Please wear your name badge to enter.",
    questions: [
      { q: 'Why has the schedule changed?', options: ['A room is being cleaned.', 'A speaker has been delayed.', 'A session was canceled.', 'Lunch will be served early.'], answer: 1, explain: '"the speaker … has been delayed by a train problem".' },
      { q: 'Look at the graphic. What session will now begin at 11:00?', g: true, options: ['Digital Marketing Trends', 'Building a Strong Team', 'Social Media Strategy', 'Financial Planning'], answer: 3, explain: 'Phiên 11:00 đổi giờ với phiên cuối ngày (3:00 – Financial Planning), nên giờ 11:00 là Financial Planning.' },
      { q: 'What must listeners do to enter the lunch area?', options: ['Show a ticket', 'Wear a name badge', 'Register online', 'Pay a fee'], answer: 1, explain: '"Please wear your name badge to enter."', vocab: [['participant', 'người tham gia'], ['badge', 'thẻ đeo']] },
    ],
  }),
]
