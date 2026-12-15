// TOEIC L&R – Đề 2 (LingoMix tự soạn theo cấu trúc đề thi). Listening: câu 1–100.
import { P1, P2 as P2raw, CONV, TALK } from '../build'

// Rải đều đáp án Part 2 (A/B/C) và đổi chữ cái trong lời giải thích cho khớp
let p2i = 0
const P2 = (q, options, answer, explain, vocab, voices) => {
  const target = [1, 2, 0, 2, 1, 0, 1, 2][p2i++ % 8]
  const order = options.map((_, i) => i).filter((i) => i !== answer)
  order.splice(target, 0, answer)
  const L = 'ABC'
  const ex = explain.replace(/\(([ABC])\)/g, (_, c) => `(${L[order.indexOf(L.indexOf(c))]})`)
  return P2raw(q, order.map((i) => options[i]), target, ex, vocab, voices)
}

const us = { accent: 'us' }, gb = { accent: 'gb' }, au = { accent: 'au' }, ca = { accent: 'ca' }
const V = (a, b) => [{ ...a, gender: 'W' }, { ...b, gender: 'M' }]
const V2 = (a, b) => [{ ...a, gender: 'M' }, { ...b, gender: 'W' }]
const W = (accent) => ({ accent }), M = W

export const part1 = [
  P1('chef', ["He's washing some dishes.", "He's preparing food at a stove.", "He's hanging up an apron.", "He's setting a table."], 1,
    'Người đàn ông đeo tạp dề đang nấu ăn ở bếp. Có tạp dề nhưng anh ta không treo tạp dề (C).', [['stove', 'bếp nấu'], ['apron', 'tạp dề']], { accent: 'gb', gender: 'W' }),
  P1('library', ['Some people are writing at desks.', 'Some books are being put on shelves.', 'A woman is talking on the phone.', 'Some people are standing in line.'], 0,
    'Hai người đang ngồi viết/học ở bàn. Không có ai xếp sách hay xếp hàng.', [['desk', 'bàn học/làm việc'], ['shelf', 'kệ']], { accent: 'us', gender: 'M' }),
  P1('airport', ['Passengers are boarding a plane.', 'The windows are being cleaned.', 'Some people are seated at a café.', 'Some travelers are walking through a terminal.'], 3,
    'Hành khách đang đi bộ trong nhà ga có cửa kính lớn. Không có ai lên máy bay hay lau cửa kính.', [['terminal', 'nhà ga (sân bay)'], ['board', 'lên (máy bay, tàu)']], { accent: 'au', gender: 'W' }),
  P1('construction', ['A crane is lifting some materials.', 'Some workers are wearing hard hats.', 'Some workers are painting a wall.', 'Some workers are sitting on the ground.'], 1,
    'Các công nhân đội mũ bảo hộ và mặc áo phản quang. "Hard hat" = mũ bảo hộ.', [['hard hat', 'mũ bảo hộ'], ['safety vest', 'áo phản quang']], { accent: 'ca', gender: 'M' }),
  P1('cashier', ["She's picking apples from a tree.", "She's pushing a shopping cart.", "She's touching a screen.", "She's putting on a jacket."], 2,
    'Người phụ nữ đang chạm vào màn hình máy tự thanh toán, tay cầm đĩa táo. Có táo nhưng không hái táo (A).', [['touch', 'chạm'], ['self-checkout', 'quầy tự thanh toán']], { accent: 'us', gender: 'W' }),
  P1('boats', ['Some boats are docked at a pier.', 'Some people are swimming in the water.', 'A ship is being unloaded.', 'A bridge crosses the river.'], 0,
    'Các con thuyền đang neo đậu ở bến. Không có người bơi hay đang dỡ hàng.', [['dock', 'neo đậu, cập bến'], ['pier', 'cầu tàu, bến']], { accent: 'gb', gender: 'M' }),
]

export const part2 = [
  P2("When is the new software being installed?", ['On all the office computers.', 'Sometime next week, I think.', 'Yes, it was installed.'], 1, '"When" → "khoảng tuần sau".', [['install', 'cài đặt']], V(us, gb)),
  P2('Who should I give this invoice to?', ['Leave it with the accounting team.', 'Two hundred dollars.', 'I gave it a try.'], 0, '"Who" → nhóm kế toán.', [['invoice', 'hoá đơn']], V2(au, us)),
  P2('Where did you buy that desk lamp?', ['At the furniture store on Elm Street.', 'Because it was dark.', 'Last weekend.'], 0, '"Where" → nơi chốn.', [], V(ca, au)),
  P2("Why isn't the elevator working?", ["It's being repaired this morning.", 'On the fifth floor.', 'I work on Saturdays.'], 0, 'Lý do: đang sửa. (C) bẫy âm "working/work".', [['repair', 'sửa chữa']], V2(gb, ca)),
  P2('Would you like a window seat or an aisle seat?', ["I'd prefer the aisle, please.", 'The flight is full.', 'Yes, I would.'], 0, 'Câu hỏi lựa chọn → chọn 1 phương án.', [['aisle', 'lối đi']], V(us, us)),
  P2('How long will the presentation last?', ['In the main hall.', 'About forty-five minutes.', 'It was very interesting.'], 1, '"How long" → khoảng thời gian.', [['last (v)', 'kéo dài']], V2(au, gb)),
  P2("Haven't you finished the report yet?", ['I just need to add a chart.', 'A new reporter.', 'No, it finished early.'], 0, 'Gián tiếp: gần xong, chỉ còn thêm biểu đồ.', [], V(gb, us)),
  P2('Could you send me the meeting notes?', ['The meeting was long.', 'Sure, right after lunch.', 'I noticed it, too.'], 1, 'Lời nhờ → đồng ý.', [], V2(ca, au)),
  P2('Which bus goes to the convention center?', ['Every fifteen minutes.', 'The number eight.', "It's a big convention."], 1, '"Which bus" → tuyến số 8.', [], V(us, ca)),
  P2("The client wants to move the deadline up.", ["Then we'll need more staff on the project.", 'Up on the top shelf.', 'A new client list.'], 0, 'Câu trần thuật về vấn đề → phản ứng/giải pháp. "move up" = dời sớm hơn.', [['move up', 'dời lên sớm hơn']], V2(us, gb)),
  P2('Do you know who won the design award?', ['A team from our Tokyo office.', 'Yes, I know the way.', 'A new design.'], 0, 'Câu hỏi gián tiếp hỏi "ai" → đội ở Tokyo.', [['award', 'giải thưởng']], V(au, us)),
  P2('Should I print the handouts in color?', ['Black and white is fine.', 'Yes, I painted it.', 'Twenty pages.'], 0, 'Trả lời gián tiếp: trắng đen là được.', [['handout', 'tài liệu phát tay']], V2(gb, ca)),
  P2('How did the training session go?', ['It went really well.', 'By train.', 'Next Thursday.'], 0, '"How did… go?" hỏi diễn biến/kết quả.', [], V(ca, gb)),
  P2("Isn't Mr. Park joining us for dinner?", ["He's stuck in a meeting.", 'A table for six.', 'Yes, I joined last year.'], 0, 'Gián tiếp: anh ấy bận họp, ngụ ý không đến.', [], V2(us, au)),
  P2('What time does the pharmacy close?', ['At nine on weekdays.', 'Close to the bank.', 'A new prescription.'], 0, '"What time" → giờ. (B) bẫy "close" (gần).', [['pharmacy', 'nhà thuốc']], V(gb, us)),
  P2("Let's take a short break before we continue.", ['Good idea. I need some coffee.', 'It broke yesterday.', 'Continue to the next page.'], 0, 'Đề nghị → đồng ý. (B) bẫy âm "break/broke".', [], V2(au, ca)),
  P2('Who is responsible for ordering the new uniforms?', ["That's Lisa's job now.", 'Size medium, please.', 'In uniform order.'], 0, '"Who" → Lisa.', [['uniform', 'đồng phục']], V(us, gb)),
  P2('Where can I park my car?', ["There's a garage behind the building.", 'A rental car.', 'For two hours.'], 0, '"Where" → bãi đỗ sau toà nhà.', [], V2(ca, us)),
  P2('Why did the store change its opening hours?', ['To match the mall\'s new schedule.', 'At ten o\'clock.', 'Yes, it changed.'], 0, '"Why" → "To + V" chỉ mục đích.', [], V(au, gb)),
  P2('Are you going to the workshop or staying at the office?', ["I haven't decided yet.", 'A workshop on sales.', 'Yes, I am.'], 0, 'Câu hỏi lựa chọn → "chưa quyết định" cũng là đáp án hợp lệ.', [], V2(gb, au)),
  P2('Can I pay by credit card?', ['Of course, we accept all major cards.', 'A birthday card.', 'Fifteen dollars.'], 0, 'Hỏi được không → "Of course".', [], V(us, ca)),
  P2("The printer's out of toner again.", ["I'll order some more today.", 'Print two copies.', "It's out of town."], 0, 'Báo vấn đề → giải pháp.', [['toner', 'mực in (máy laser)']], V2(au, us)),
  P2('Has the marketing plan been approved?', ['The director is reviewing it now.', 'A new market.', 'I plan to.'], 0, 'Gián tiếp: đang được xem xét.', [['approve', 'phê duyệt']], V(gb, ca)),
  P2("You've worked here for a long time, haven't you?", ['Almost ten years.', 'It takes a long time.', 'I work in sales.'], 0, 'Câu hỏi đuôi → xác nhận thời gian.', [], V2(us, gb)),
  P2('How many people signed up for the seminar?', ['More than we expected.', 'Sign here, please.', 'On Friday.'], 0, 'Gián tiếp: nhiều hơn dự kiến.', [['sign up', 'đăng ký']], V(ca, au)),
]

export const part3 = [
  CONV({ v: { W: W('gb'), M: M('us') }, lines: [
      ['W', "Hi, I'm calling from Brightside Dental. You have a cleaning scheduled for tomorrow at three, but Dr. Ellis is attending a conference. Could we move you to Friday?"],
      ['M', "Friday afternoon is fine, but I can't do the morning."],
      ['W', "How about two thirty?"],
      ['M', "Perfect. And could you e-mail me a reminder? I keep forgetting appointments."]],
    questions: [
      { q: 'Why is the woman calling?', options: ['To change an appointment', 'To confirm a payment', 'To introduce a new dentist', 'To request a document'], answer: 0, explain: 'Bác sĩ đi hội nghị nên phải dời lịch.' },
      { q: 'Why is Dr. Ellis unavailable?', options: ['She is on vacation.', 'She is attending a conference.', 'She is sick.', 'She is training staff.'], answer: 1, explain: '"Dr. Ellis is attending a conference".' },
      { q: 'What does the man ask the woman to do?', options: ['Call his office', 'Send him an e-mail reminder', 'Mail a bill', 'Recommend a specialist'], answer: 1, explain: '"could you e-mail me a reminder?"' },
    ] }),
  CONV({ v: { M: M('ca'), W: W('au') }, lines: [
      ['M', 'Hannah, the new coffee machine in the break room is leaking again.'],
      ['W', "That's the third time this month. It's still under warranty, right?"],
      ['M', "Yes, for another six months."],
      ['W', "Then I'll call the supplier and ask them to replace it instead of repairing it. In the meantime, let's put a sign on it so nobody uses it."]],
    questions: [
      { q: 'What problem are the speakers discussing?', options: ['A machine is leaking.', 'An order is late.', 'A room is too small.', 'A price has increased.'], answer: 0, explain: 'Máy pha cà phê bị rò nước.' },
      { q: 'What does the woman plan to request?', options: ['A refund', 'A replacement', 'A discount', 'A longer warranty'], answer: 1, explain: '"ask them to replace it instead of repairing it".' },
      { q: 'What does the woman suggest doing in the meantime?', options: ['Bringing coffee from home', 'Posting a sign', 'Cleaning the floor', 'Moving the machine'], answer: 1, explain: '"put a sign on it".', vocab: [['in the meantime', 'trong lúc chờ đợi'], ['leak', 'rò rỉ']] },
    ] }),
  CONV({ three: true, v: { W: W('us'), M: M('gb'), M2: M('au') }, lines: [
      ['W', "Thanks for meeting with me. I'd like to hear how the trial of the four-day work week went in your departments."],
      ['M', "In customer support, productivity actually went up. Fewer people called in sick."],
      ['M2', "For the sales team it was harder. Some clients expected us to be available on Fridays."],
      ['W', "That's useful. Daniel, could you put together a short report on the client feedback before Thursday's board meeting?"]],
    questions: [
      { q: 'What are the speakers mainly discussing?', options: ['A new product', 'A trial work schedule', 'A hiring plan', 'An office move'], answer: 1, explain: 'Thử nghiệm tuần làm việc 4 ngày.' },
      { q: 'What does the man from customer support say?', options: ['Productivity increased.', 'Some employees quit.', 'Calls doubled.', 'Training was needed.'], answer: 0, explain: '"productivity actually went up".' },
      { q: 'What is Daniel asked to do?', options: ['Call some clients', 'Prepare a report', 'Lead a meeting', 'Revise a schedule'], answer: 1, explain: '"put together a short report".', vocab: [['trial', 'sự thử nghiệm'], ['productivity', 'năng suất']] },
    ] }),
  CONV({ v: { W: W('ca'), M: M('us') }, lines: [
      ['W', "Excuse me, I'd like to return these headphones. The sound keeps cutting out in the left ear."],
      ['M', "I'm sorry about that. Do you have your receipt?"],
      ['W', "No, I'm afraid I threw it away. But I bought them with my store membership card."],
      ['M', "That works. I can look up the purchase with your card number and give you store credit."]],
    questions: [
      { q: 'What is wrong with the headphones?', options: ['They are the wrong color.', 'The sound is not working properly.', 'They are too small.', 'They were damaged in delivery.'], answer: 1, explain: '"sound keeps cutting out".' },
      { q: 'What problem does the woman mention?', options: ['She lost her receipt.', 'She is in a hurry.', 'She forgot her card.', 'She bought the wrong model.'], answer: 0, explain: '"I threw it away" (vứt hoá đơn).' },
      { q: 'What will the woman most likely receive?', options: ['A cash refund', 'Store credit', 'A free repair', 'A new pair'], answer: 1, explain: '"give you store credit".', vocab: [['store credit', 'tiền tích luỹ để mua hàng tại cửa hàng']] },
    ] }),
  CONV({ v: { M: M('gb'), W: W('us') }, lines: [
      ['M', 'Hi, Lisa. Have you booked the venue for the product launch yet?'],
      ['W', "Not yet. The hotel downtown is fully booked on the twentieth, so I'm looking at the art gallery on River Road."],
      ['M', "The gallery? That's an interesting choice."],
      ['W', "I know, but it has a modern feel that matches our new product. I'll visit it tomorrow and take some photos for you."]],
    questions: [
      { q: 'What event is being planned?', options: ['A product launch', 'An art exhibition', 'A staff party', 'A training course'], answer: 0, explain: '"the product launch".' },
      { q: 'Why is the woman considering an art gallery?', options: ['It is cheaper.', 'It is close to the office.', 'A hotel is unavailable.', 'A client recommended it.'], answer: 2, explain: 'Khách sạn đã kín chỗ ngày 20.' },
      { q: 'What will the woman do tomorrow?', options: ['Sign a contract', 'Visit a location', 'Meet a client', 'Order supplies'], answer: 1, explain: '"I\'ll visit it tomorrow".' },
    ] }),
  CONV({ v: { W: W('au'), M: M('ca') }, lines: [
      ['W', "Marco, I heard you're transferring to the Singapore office."],
      ['M', "Yes, I start there in March. I'm excited, but finding an apartment from here is difficult."],
      ['W', "You know, our company has a relocation service. They help employees find housing overseas."],
      ['M', "Really? I had no idea. Who should I contact?"],
      ['W', "Check the HR page on the intranet. The contact form is at the bottom."]],
    questions: [
      { q: 'What will the man do in March?', options: ['Start a new job at another company', 'Move to a different office', 'Retire', 'Take a vacation'], answer: 1, explain: '"transferring to the Singapore office".' },
      { q: 'What does the man say is difficult?', options: ['Learning a language', 'Finding housing', 'Getting a visa', 'Selling his car'], answer: 1, explain: '"finding an apartment… is difficult".' },
      { q: 'Where can the man find the contact form?', options: ['On the company intranet', 'In an e-mail', 'At the front desk', 'In a brochure'], answer: 0, explain: '"Check the HR page on the intranet".', vocab: [['relocation', 'sự chuyển nơi làm việc/sinh sống']] },
    ] }),
  CONV({ v: { M: M('us'), W: W('gb') }, lines: [
      ['M', 'Good morning. I have a reservation under the name Tanaka. I was told I could check in early.'],
      ['W', "Welcome, Mr. Tanaka. Your room is ready, but the elevator to the east wing is being serviced. Would you mind taking a room in the west wing instead?"],
      ['M', "That's fine, as long as it's quiet. I have several online meetings today."],
      ['W', "Then I'll give you a room on the top floor, away from the street."]],
    questions: [
      { q: 'Where most likely are the speakers?', options: ['At a hotel', 'At an airport', 'At a hospital', 'At a bank'], answer: 0, explain: 'Nhận phòng (check in).' },
      { q: 'What does the woman say about the east wing?', options: ['It is fully booked.', 'Its elevator is being serviced.', 'It is under construction.', 'It is closed for an event.'], answer: 1, explain: '"the elevator to the east wing is being serviced".' },
      { q: 'Why does the man want a quiet room?', options: ['He is tired.', 'He has online meetings.', 'He is writing a book.', 'He has a child.'], answer: 1, explain: '"I have several online meetings today".' },
    ] }),
  CONV({ v: { W: W('us'), M: M('au') }, lines: [
      ['W', "Peter, how's the new intern doing?"],
      ['M', "Really well. She already redesigned our weekly sales report, and it's much easier to read now."],
      ['W', "That's great to hear. Her internship ends next month, doesn't it?"],
      ['M', "It does. Honestly, I'd like to offer her a full-time position."],
      ['W', "Then let's talk to HR about the budget this afternoon."]],
    questions: [
      { q: 'Who are the speakers discussing?', options: ['A new client', 'An intern', 'A department manager', 'A supplier'], answer: 1, explain: '"the new intern".' },
      { q: 'What did the intern do?', options: ['Organized an event', 'Redesigned a report', 'Hired new staff', 'Wrote a press release'], answer: 1, explain: '"redesigned our weekly sales report".' },
      { q: 'What will the speakers do this afternoon?', options: ['Interview candidates', 'Speak with human resources', 'Review sales figures', 'Celebrate an anniversary'], answer: 1, explain: '"talk to HR about the budget".' },
    ] }),
  CONV({ three: true, v: { M: M('ca'), W: W('gb'), W2: W('us') }, lines: [
      ['M', "Welcome to Greenline Bikes. Are you two looking for anything in particular?"],
      ['W', "Yes, we're starting a bike-sharing program for our company's employees, and we need about thirty bicycles."],
      ['W2', "We'd also like a maintenance contract, so someone checks the bikes every month."],
      ['M', "We can do both. For orders over twenty-five bikes, we include the first year of maintenance for free."]],
    questions: [
      { q: 'Why are the women visiting the store?', options: ['To repair a bicycle', 'To make a large purchase', 'To rent bicycles for a race', 'To apply for a job'], answer: 1, explain: 'Cần khoảng 30 xe đạp cho nhân viên.' },
      { q: 'What do the women also want?', options: ['Free helmets', 'A maintenance service', 'Delivery to their homes', 'A training class'], answer: 1, explain: '"a maintenance contract".' },
      { q: 'What does the man offer?', options: ['A discount on helmets', 'Free maintenance for a year', 'Free delivery', 'A trial period'], answer: 1, explain: '"the first year of maintenance for free".' },
    ] }),
  CONV({ v: { W: W('au'), M: M('gb') }, lines: [
      ['W', "I've finished the slides for Monday's presentation to the investors."],
      ['M', "Thanks, Amy. Did you include the updated sales numbers from last quarter?"],
      ['W', "Not yet. Finance said they'd send them by the end of today."],
      ['M', "I'll be in meetings all afternoon. Could you add them and send me the final version tonight? I'll review it first thing tomorrow."]],
    questions: [
      { q: 'Who will see the presentation?', options: ['New employees', 'Investors', 'Customers', 'Reporters'], answer: 1, explain: '"presentation to the investors".' },
      { q: 'What information is missing?', options: ['Sales figures', 'A product name', 'A meeting date', 'Contact details'], answer: 0, explain: '"updated sales numbers" chưa có.' },
      { q: 'What does the man ask the woman to do tonight?', options: ['Call finance', 'Send a final version', 'Print the slides', 'Book a room'], answer: 1, explain: '"send me the final version tonight".' },
    ] }),
  CONV({ v: { M: M('us'), W: W('ca') },
    graphic: { kind: 'menu', title: 'Harbor Café – Lunch Specials', rows: [['Dish', 'Price'], ['Tomato soup', '$7'], ['Chicken salad', '$11'], ['Grilled fish', '$15'], ['Vegetable pasta', '$12']] },
    lines: [
      ['M', 'Are you ready to order?'],
      ['W', "Yes. I was going to get the grilled fish, but I'm in a bit of a hurry. Which dish comes out the fastest?"],
      ['M', 'The salad is ready in about five minutes.'],
      ['W', "Great, I'll have that. And could I get the check at the same time? I have to be back at the office by one."]],
    questions: [
      { q: 'Why does the woman change her order?', options: ['She is in a hurry.', 'The fish is sold out.', 'She wants something healthier.', 'The fish is too expensive.'], answer: 0, explain: '"I\'m in a bit of a hurry".' },
      { q: 'Look at the graphic. How much will the woman pay for her meal?', g: true, options: ['$7', '$11', '$12', '$15'], answer: 1, explain: 'Cô ấy gọi salad (Chicken salad) giá $11.' },
      { q: 'What does the woman ask for?', options: ['A glass of water', 'The bill', 'A table outside', 'A dessert menu'], answer: 1, explain: '"could I get the check" = hoá đơn.' },
    ] }),
  CONV({ v: { W: W('gb'), M: M('au') },
    graphic: { kind: 'directory', title: 'Westfield Tower – Directory', rows: [['Floor', 'Company'], ['2', 'Lumen Design'], ['3', 'Carter & Associates'], ['5', 'Nova Health Clinic'], ['7', 'Brightway Travel']] },
    lines: [
      ['W', "Excuse me, I have an appointment with a travel agent at Brightway Travel, but the elevators aren't working."],
      ['M', "Sorry about that. They're doing maintenance this morning. You'll have to use the stairs on the left."],
      ['W', "All the way up there? I'll be late for my appointment."],
      ['M', "I can call them and let them know you're on your way."]],
    questions: [
      { q: 'Look at the graphic. To which floor is the woman going?', g: true, options: ['2', '3', '5', '7'], answer: 3, explain: 'Brightway Travel ở tầng 7.' },
      { q: 'What problem does the woman mention?', options: ['She cannot find a parking space.', 'She will be late.', 'She forgot her documents.', 'She went to the wrong building.'], answer: 1, explain: '"I\'ll be late for my appointment".' },
      { q: 'What does the man offer to do?', options: ['Carry her bag', 'Call the company', 'Fix the elevator', 'Reschedule her appointment'], answer: 1, explain: '"I can call them".' },
    ] }),
  CONV({ v: { M: M('ca'), W: W('us') },
    graphic: { kind: 'weather forecast', title: 'Weekend Forecast', rows: [['Day', 'Weather'], ['Friday', 'Sunny'], ['Saturday', 'Rain'], ['Sunday', 'Cloudy'], ['Monday', 'Sunny']] },
    lines: [
      ['M', "We need to choose a day for the company picnic this weekend."],
      ['W', "Well, it's going to rain on Saturday, so that's out."],
      ['M', "And most people work on Friday. Let's choose the day after the rain. Cloudy weather is still fine for a picnic."],
      ['W', "Agreed. I'll send out an e-mail to everyone this afternoon."]],
    questions: [
      { q: 'What are the speakers planning?', options: ['A company picnic', 'A business trip', 'A sales meeting', 'A sports competition'], answer: 0, explain: '"the company picnic".' },
      { q: 'Look at the graphic. When will the event take place?', g: true, options: ['Friday', 'Saturday', 'Sunday', 'Monday'], answer: 2, explain: 'Ngày sau ngày mưa (thứ Bảy) là Chủ nhật, trời nhiều mây.' },
      { q: 'What will the woman do this afternoon?', options: ['Book a park', 'Send an e-mail', 'Buy food', 'Check the forecast'], answer: 1, explain: '"I\'ll send out an e-mail".' },
    ] }),
]

export const part4 = [
  TALK({ intro: 'telephone message', sp: { accent: 'us', gender: 'M' },
    text: "Hello, Ms. Rivera. This is Kevin from Parkside Furniture. I'm calling about the dining table you ordered last week. Unfortunately, the color you chose, dark walnut, is temporarily out of stock. We expect more to arrive in about three weeks. If you'd prefer not to wait, we have the same table in light oak available right now, and we'd give you ten percent off. Please call me back at 555-0143 and let me know which you'd like.",
    questions: [
      { q: 'What is the purpose of the call?', options: ['To confirm a delivery time', 'To report a stock problem', 'To advertise a sale', 'To request a payment'], answer: 1, explain: 'Màu bàn khách chọn tạm hết hàng.' },
      { q: 'What does the speaker offer?', options: ['Free delivery', 'A discount on a different color', 'A full refund', 'A free chair'], answer: 1, explain: 'Bàn màu sồi sáng, giảm 10%.' },
      { q: 'What is the listener asked to do?', options: ['Visit the store', 'Return a call', 'Choose a delivery date', 'Send an e-mail'], answer: 1, explain: '"Please call me back".' },
    ] }),
  TALK({ intro: 'announcement', sp: { accent: 'gb', gender: 'W' },
    text: "Good afternoon, passengers. The four fifteen train to Oxford will now depart from platform six instead of platform two. We apologize for the change, which is due to signal repairs. Passengers with heavy luggage may use the elevator located next to the ticket office. Also, please remember that the café on platform one will close early today, at five p.m.",
    questions: [
      { q: 'Where is the announcement being made?', options: ['At an airport', 'At a train station', 'At a bus terminal', 'On a ship'], answer: 1, explain: 'Tàu, sân ga (platform).' },
      { q: 'Why has the platform changed?', options: ['Because of repairs', 'Because of bad weather', 'Because a train is late', 'Because of an accident'], answer: 0, explain: '"due to signal repairs".' },
      { q: 'What will happen at five p.m.?', options: ['A train will depart.', 'A café will close.', 'The elevator will open.', 'Tickets will go on sale.'], answer: 1, explain: '"the café… will close early today, at five p.m.".' },
    ] }),
  TALK({ intro: 'excerpt from a meeting', sp: { accent: 'au', gender: 'M' },
    text: "Okay, everyone, the last item today is our customer survey. We had over two thousand responses, which is our best result yet. Customers love our fast delivery, but many said our Web site is hard to use on mobile phones. So, I've hired an outside designer to rebuild the mobile version. She'll be here on Monday to interview a few of you about how customers use the site. If you deal with online orders, please be available that morning.",
    questions: [
      { q: 'What does the speaker say about the survey?', options: ['It had a record number of responses.', 'It was too long.', 'It was sent by mail.', 'It was canceled.'], answer: 0, explain: '"our best result yet".' },
      { q: 'What did customers complain about?', options: ['Delivery times', 'Prices', 'The mobile Web site', 'Customer service'], answer: 2, explain: 'Website khó dùng trên điện thoại.' },
      { q: 'What are some listeners asked to do on Monday morning?', options: ['Attend training', 'Be available for interviews', 'Test a new product', 'Work from home'], answer: 1, explain: '"please be available that morning".' },
    ] }),
  TALK({ intro: 'radio broadcast', sp: { accent: 'ca', gender: 'W' },
    text: "And now for local business news. Fresh Valley Markets, the grocery chain known for its locally grown produce, will open its tenth store this Saturday in the Riverside neighborhood. To celebrate, the first one hundred customers will receive a free reusable shopping bag. The company also announced plans to hire fifty new employees for the location. Job applications can be submitted on the company's Web site.",
    questions: [
      { q: 'What is the broadcast mainly about?', options: ['A store opening', 'A farm festival', 'A product recall', 'A traffic problem'], answer: 0, explain: 'Khai trương cửa hàng thứ 10.' },
      { q: 'What will the first one hundred customers receive?', options: ['A discount coupon', 'A free bag', 'Free coffee', 'A membership card'], answer: 1, explain: '"a free reusable shopping bag".' },
      { q: 'How can people apply for jobs?', options: ['By visiting the store', 'Online', 'By phone', 'At a job fair'], answer: 1, explain: '"submitted on the company\'s Web site".' },
    ] }),
  TALK({ intro: 'talk', sp: { accent: 'us', gender: 'W' },
    text: "Welcome to the Harbor City Aquarium. My name is Grace, and I'll be your guide this morning. Our tour begins at the shark tank and ends in the new jellyfish exhibit, which opened just last month. Please don't use flash photography, as bright lights can harm the animals. At the end of the tour, you'll have a chance to watch the penguins being fed. That's at eleven thirty, so we'll need to keep moving.",
    questions: [
      { q: 'Who most likely is the speaker?', options: ['A tour guide', 'A scientist', 'A photographer', 'A ticket seller'], answer: 0, explain: '"I\'ll be your guide".' },
      { q: 'What does the speaker say about the jellyfish exhibit?', options: ['It is closed today.', 'It opened recently.', 'It is the most popular.', 'It requires a ticket.'], answer: 1, explain: '"opened just last month".' },
      { q: 'Why does the speaker say, "we\'ll need to keep moving"?', options: ['The aquarium is closing.', 'She wants to arrive in time for an event.', 'The group is too large.', 'It is raining.'], answer: 1, explain: 'Hàm ý: cần đi nhanh cho kịp giờ cho chim cánh cụt ăn lúc 11:30.' },
    ] }),
  TALK({ intro: 'advertisement', sp: { accent: 'gb', gender: 'M' },
    text: "Want to speak a new language with confidence? At LinguaLive, you'll learn from native-speaking teachers in small online groups of no more than five students. Classes are available morning, afternoon, and evening, so you can fit them into any schedule. Sign up before the end of this month and your first two weeks are completely free. Visit lingualive.com to take a quick placement test and find the right class for you.",
    questions: [
      { q: 'What is being advertised?', options: ['A travel agency', 'Language classes', 'A translation service', 'A bookstore'], answer: 1, explain: 'Lớp học ngoại ngữ trực tuyến.' },
      { q: 'What does the speaker emphasize about the classes?', options: ['They are held in person.', 'They are small.', 'They are only in the evening.', 'They include textbooks.'], answer: 1, explain: '"no more than five students".' },
      { q: 'What can listeners do on the Web site?', options: ['Take a placement test', 'Watch videos', 'Read reviews', 'Download a book'], answer: 0, explain: '"take a quick placement test".' },
    ] }),
  TALK({ intro: 'telephone message', sp: { accent: 'au', gender: 'W' },
    text: "Hi, Tom, it's Rachel. I'm at the airport, and my flight to Chicago has just been delayed by three hours. That means I won't arrive in time for the client dinner tonight. Could you go in my place? I've already e-mailed you my notes about the client's needs. Also, please tell them I'll still be at the office tomorrow morning for our main meeting at nine.",
    questions: [
      { q: 'Why is the speaker calling?', options: ['Her flight has been delayed.', 'She lost her luggage.', 'She missed a meeting.', 'She needs a hotel room.'], answer: 0, explain: '"delayed by three hours".' },
      { q: 'What does the speaker ask Tom to do?', options: ['Pick her up', 'Attend a dinner', 'Change a reservation', 'Prepare a contract'], answer: 1, explain: '"Could you go in my place?" (đi ăn tối với khách).' },
      { q: 'What does the speaker say she has already done?', options: ['Booked a new flight', 'Sent some notes', 'Called the client', 'Canceled a meeting'], answer: 1, explain: '"I\'ve already e-mailed you my notes".' },
    ] }),
  TALK({ intro: 'speech', sp: { accent: 'ca', gender: 'M' },
    text: "Good evening and thank you for coming to celebrate Linda Moore's retirement. Linda joined our company thirty years ago as a part-time receptionist. Over the years, she worked her way up to become our director of operations. Many of the systems we use today were designed by her. Linda, we've prepared a small gift for you, a photo album with messages from your colleagues around the world.",
    questions: [
      { q: 'What is the purpose of the event?', options: ['To welcome a new employee', 'To celebrate a retirement', 'To announce a merger', 'To present a sales award'], answer: 1, explain: '"celebrate Linda Moore\'s retirement".' },
      { q: 'What was Ms. Moore\'s first position at the company?', options: ['Receptionist', 'Director', 'Engineer', 'Sales representative'], answer: 0, explain: '"part-time receptionist".' },
      { q: 'What will Ms. Moore receive?', options: ['A watch', 'A photo album', 'A trip', 'A painting'], answer: 1, explain: '"a photo album".' },
    ] }),
  TALK({ intro: 'talk', sp: { accent: 'us', gender: 'M' },
    graphic: { kind: 'chart', title: 'Monthly Online Orders', rows: [['Month', 'Orders'], ['January', '1,200'], ['February', '1,450'], ['March', '980'], ['April', '1,600']] },
    text: "Let's look at our online orders for the first four months of the year. As you can see, orders were growing steadily, except for one month, when our Web site was down for almost a week because of a server problem. We've since moved to a more reliable hosting company, so that shouldn't happen again. Next, I'd like Maria to explain the new promotion we're planning for the summer.",
    questions: [
      { q: 'Look at the graphic. In which month did the Web site have a problem?', g: true, options: ['January', 'February', 'March', 'April'], answer: 2, explain: 'Tháng duy nhất giảm là tháng 3 (980).' },
      { q: 'What has the company done to solve the problem?', options: ['Hired more staff', 'Changed hosting companies', 'Lowered prices', 'Opened a new store'], answer: 1, explain: '"moved to a more reliable hosting company".' },
      { q: 'What will happen next?', options: ['A colleague will talk about a promotion.', 'The meeting will end.', 'A video will be shown.', 'Listeners will take a break.'], answer: 0, explain: '"I\'d like Maria to explain the new promotion".' },
    ] }),
  TALK({ intro: 'announcement', sp: { accent: 'gb', gender: 'W' },
    graphic: { kind: 'floor plan', title: 'Exhibition Hall', rows: [['Entrance', 'Hall A: Robotics', 'Hall B: Software'], ['Café', 'Hall C: Startups', 'Hall D: Green Energy']] },
    text: "Welcome to the Tech Forward Expo. A quick note before you explore: the keynote speech on artificial intelligence has been moved from the main stage to the hall next to the café, because of a technical issue with the sound system. It will still start at two o'clock. Free Wi-Fi is available throughout the building. The password is printed on the back of your badge.",
    questions: [
      { q: 'Why has the keynote speech been moved?', options: ['The speaker is late.', 'There is a sound problem.', 'More people registered.', 'The main stage is being cleaned.'], answer: 1, explain: '"technical issue with the sound system".' },
      { q: 'Look at the graphic. Where will the keynote speech take place?', g: true, options: ['Hall A', 'Hall B', 'Hall C', 'Hall D'], answer: 2, explain: 'Hội trường cạnh quán café là Hall C.' },
      { q: 'Where can listeners find the Wi-Fi password?', options: ['On a poster', 'On their badge', 'In an app', 'At the café'], answer: 1, explain: '"printed on the back of your badge".' },
    ] }),
]
