// TOEIC L&R – Đề 2 (LingoMix tự soạn). Reading: câu 101–200.
import { P5, P6, P7 } from '../build'

export const part5 = [
  P5('Please make sure all documents are signed ------- sending them to the client.', ['before', 'until', 'since', 'during'], 0, '"before + V-ing" = trước khi.'),
  P5('The company\'s profits rose ------- after the new product was released.', ['sharp', 'sharply', 'sharpness', 'sharpen'], 1, 'Trạng từ bổ nghĩa cho "rose".'),
  P5('Ms. Kaur has been ------- as the new head of the design department.', ['appoint', 'appointed', 'appointing', 'appointment'], 1, 'Bị động hoàn thành "has been + V3".', [['appoint', 'bổ nhiệm']]),
  P5('Customers can return items within 30 days ------- they keep the receipt.', ['as long as', 'despite', 'in order to', 'because of'], 0, '"as long as + mệnh đề" = miễn là.'),
  P5('The hotel offers a ------- breakfast to all guests staying more than two nights.', ['compliment', 'complimentary', 'complimenting', 'complimented'], 1, '"complimentary" = miễn phí (tính từ trước danh từ).', [['complimentary', 'miễn phí, tặng kèm']]),
  P5('Mr. Ng will be out of the office ------- Friday, so please contact his assistant.', ['until', 'by', 'at', 'within'], 0, 'Vắng mặt kéo dài đến thứ Sáu → "until".'),
  P5('All employees are encouraged to ------- in the annual charity run.', ['participate', 'participant', 'participation', 'participating'], 0, '"encourage sb to + V".'),
  P5('The new branch manager has a ------- background in finance.', ['strength', 'strong', 'strongly', 'strengthen'], 1, 'Tính từ trước danh từ "background".'),
  P5('------- the delay, the shipment arrived in perfect condition.', ['Despite', 'Although', 'Because', 'However'], 0, 'Sau là danh từ "the delay" → "Despite".'),
  P5('Applications must be submitted ------- the online portal.', ['through', 'among', 'beside', 'onto'], 0, '"through the portal" = thông qua cổng trực tuyến.'),
  P5('The marketing team is ------- a survey to learn more about customer habits.', ['conducting', 'attending', 'joining', 'meeting'], 0, 'Collocation "conduct a survey".'),
  P5('This parking area is reserved ------- for hotel guests.', ['exclusive', 'exclusively', 'exclusion', 'exclude'], 1, 'Trạng từ "exclusively" (chỉ dành riêng).'),
  P5('Neither the training manual ------- the instruction video explains the new process clearly.', ['or', 'nor', 'and', 'but'], 1, '"Neither… nor…".'),
  P5('Ms. Ferreira asked ------- assistant to reschedule the client meeting.', ['she', 'her', 'hers', 'herself'], 1, 'Tính từ sở hữu trước danh từ "assistant".'),
  P5('The renovation is expected to be completed ------- three months.', ['within', 'among', 'along', 'above'], 0, '"within + khoảng thời gian" = trong vòng.'),
  P5('Our technicians will ------- the air-conditioning system next Monday.', ['inspect', 'inspection', 'inspector', 'inspecting'], 0, 'Sau "will" dùng V nguyên mẫu.'),
  P5('The firm hired an outside consultant ------- improve its customer service.', ['so that', 'in order to', 'because', 'whereas'], 1, '"in order to + V" chỉ mục đích.'),
  P5('The more carefully you plan, the ------- problems you will have.', ['few', 'fewer', 'fewest', 'less'], 1, 'Cấu trúc "the more…, the + so sánh hơn"; "problems" đếm được → fewer.'),
  P5('Visitors ------- wish to take photographs must obtain permission first.', ['who', 'which', 'whose', 'whom'], 0, 'Chỉ người, làm chủ ngữ → "who".'),
  P5('The finance director is ------- for approving all purchases over $1,000.', ['accountable', 'account', 'accounting', 'accountably'], 0, '"be accountable for" = chịu trách nhiệm.'),
  P5('Interest in electric cars has grown ------- in recent years.', ['consider', 'considerable', 'considerably', 'consideration'], 2, 'Trạng từ bổ nghĩa cho "has grown".'),
  P5('The conference will be held in Busan ------- in Seoul as originally planned.', ['rather than', 'as well', 'instead', 'so that'], 0, '"rather than" = thay vì.'),
  P5('Please ------- the attached form and return it by Friday.', ['complete', 'completion', 'completely', 'completes'], 0, 'Câu mệnh lệnh: Please + V.'),
  P5('The airline apologized for the ------- caused by the flight cancellation.', ['inconvenient', 'inconvenience', 'inconveniently', 'convenient'], 1, 'Sau "the" cần danh từ.'),
  P5('Mr. Silva\'s proposal was ------- by the board at yesterday\'s meeting.', ['accepted', 'accepting', 'accept', 'acceptance'], 0, 'Bị động quá khứ "was + V3".'),
  P5('The office will be closed on Monday ------- the national holiday.', ['due to', 'so', 'although', 'unless'], 0, 'Sau là danh từ → "due to".'),
  P5('Every new employee ------- a laptop and an identification badge.', ['receive', 'receives', 'receiving', 'have received'], 1, '"Every + N số ít" → động từ số ít.'),
  P5('The store\'s new layout makes it ------- for customers to find products.', ['easy', 'easier', 'easily', 'ease'], 1, '"make it + adj + for sb to V"; so sánh với cách bày trí cũ → easier.'),
  P5('Ms. Aoki is ------- the most experienced engineer on the team.', ['by far', 'very', 'such', 'so'], 0, '"by far" dùng để nhấn mạnh so sánh nhất (the most…).'),
  P5('Please inform the front desk ------- you plan to check out late.', ['if', 'unless', 'whether', 'that'], 0, '"if" = nếu.'),
]

export const part6 = [
  P6({ type: 'E-mail', title: 'To: All employees | From: IT Department | Subject: Password update',
    body: `Dear colleagues,

For security reasons, all employees will be required to change their passwords by June 30. Passwords must now {{1}} at least twelve characters, including one number and one symbol.

To update your password, log in to the employee portal and select "Account Settings." {{2}}

Please note that accounts that are not updated by the deadline will be temporarily locked. {{3}}, you will need to contact the IT help desk to restore access.

Thank you for your {{4}}.`,
    questions: [
      { options: ['contain', 'contains', 'containing', 'contained'], answer: 0, explain: 'Sau "must" dùng V nguyên mẫu.' },
      { options: ['The process takes only a few minutes.', 'Our office will move next month.', 'The portal was designed by a student.', 'Lunch will be provided.'], answer: 0, explain: 'Câu chèn nói về việc đổi mật khẩu, nối với hướng dẫn phía trước.' },
      { options: ['In that case', 'Similarly', 'For example', 'Meanwhile'], answer: 0, explain: '"In that case" = trong trường hợp đó (tài khoản bị khoá).' },
      { options: ['cooperate', 'cooperation', 'cooperative', 'cooperatively'], answer: 1, explain: 'Sau tính từ sở hữu "your" cần danh từ.' },
    ] }),
  P6({ type: 'Advertisement', title: 'Sunrise Fitness – Now Open in Maple Plaza',
    body: `Sunrise Fitness is proud to announce the opening of its newest {{1}} in Maple Plaza. Our 2,000-square-meter facility features modern equipment, a heated pool, and more than forty group classes each week.

{{2}} new members who join before September 1 will receive their first month free. In addition, every member gets a free session with one of our certified trainers.

{{3}} Simply stop by the front desk or sign up online. Our friendly staff will be happy to give you a tour.

Sunrise Fitness – {{4}} you reach your goals.`,
    questions: [
      { options: ['location', 'locate', 'located', 'locating'], answer: 0, explain: 'Sau tính từ "newest" cần danh từ.' },
      { options: ['In addition', 'Best of all', 'Otherwise', 'Instead'], answer: 1, explain: '"Best of all" (hay nhất là) giới thiệu ưu đãi chính.' },
      { options: ['Joining is easy.', 'The pool is closed on Sundays.', 'Prices have increased.', 'Our old location was smaller.'], answer: 0, explain: 'Câu sau hướng dẫn cách đăng ký → "Joining is easy."' },
      { options: ['help', 'helping', 'helped', 'helpful'], answer: 1, explain: 'Khẩu hiệu dùng V-ing: "Helping you reach your goals".' },
    ] }),
  P6({ type: 'Memo', title: 'To: Sales staff | From: Paula Grant, Sales Director | Re: Quarterly results',
    body: `I am pleased to report that our sales for the second quarter were 18 percent higher than {{1}} of the same period last year. This success is largely due to the new client accounts that many of you {{2}} in April and May.

{{3}} To thank you for your hard work, the company will host a dinner at the Riverside Hotel on July 20.

Please confirm your attendance with my assistant by July 10 so that we can make the {{4}} arrangements.`,
    questions: [
      { options: ['those', 'that', 'them', 'it'], answer: 0, explain: '"those of" thay cho danh từ số nhiều "sales" đã nhắc trước đó.' },
      { options: ['secure', 'secured', 'securing', 'will secure'], answer: 1, explain: 'Việc đã xảy ra trong tháng 4, 5 → quá khứ.' },
      { options: ['It was the best quarter in the company\'s history.', 'The hotel is located downtown.', 'Several clients canceled their orders.', 'Our department will hire an assistant.'], answer: 0, explain: 'Câu chèn tiếp tục khen kết quả kinh doanh trước khi nói lời cảm ơn.' },
      { options: ['necessary', 'necessarily', 'necessity', 'necessitate'], answer: 0, explain: 'Tính từ trước danh từ "arrangements".' },
    ] }),
  P6({ type: 'Notice', title: 'Notice to Tenants – Greenview Apartments',
    body: `Please be advised that the building's main entrance will be closed from March 3 to March 7 {{1}} the lobby floor is replaced.

During this period, residents should use the side entrance on Pine Street. {{2}} The side door will remain unlocked from 7:00 A.M. to 9:00 P.M.

After 9:00 P.M., residents will need to use their key cards to enter. We apologize for any inconvenience this may {{3}}.

If you have any questions, please contact the {{4}} office at 555-0192.`,
    questions: [
      { options: ['while', 'during', 'between', 'throughout'], answer: 0, explain: 'Sau là mệnh đề → "while".' },
      { options: ['Signs will be posted to guide you.', 'The elevator is very old.', 'Rent is due on the first.', 'Pets are not allowed.'], answer: 0, explain: 'Hướng dẫn dùng cửa bên → biển chỉ dẫn sẽ được đặt.' },
      { options: ['cause', 'causes', 'caused', 'causing'], answer: 0, explain: 'Sau "may" dùng V nguyên mẫu.' },
      { options: ['management', 'manage', 'managed', 'manageable'], answer: 0, explain: '"the management office" = văn phòng ban quản lý.' },
    ] }),
]

export const part7 = [
  P7({ passages: [{ type: 'Notice', title: 'Cityline Bus Service – Holiday Schedule', body: `On Monday, May 26, all Cityline buses will run on a Sunday schedule. Route 15 to the airport will operate every 30 minutes instead of every 15 minutes. Regular service will resume on Tuesday, May 27.

For real-time updates, download the Cityline app.` }],
    questions: [
      { q: 'What is the purpose of the notice?', options: ['To announce a schedule change', 'To introduce a new route', 'To report a fare increase', 'To advertise an app'], answer: 0, explain: 'Thay đổi lịch chạy dịp lễ.' },
      { q: 'How often will Route 15 run on May 26?', options: ['Every 15 minutes', 'Every 30 minutes', 'Every hour', 'It will not run.'], answer: 1, explain: '"every 30 minutes instead of every 15".' },
    ] }),
  P7({ passages: [{ type: 'Text message', title: 'Ana Lopez [3:12 P.M.]', body: `Hi Jun, the projector in Room 4 isn't working, and my workshop starts at 3:30. Is there another room free? If not, could you bring the portable projector from the storage room? I'll be in Room 4 setting up the chairs.` }],
    questions: [
      { q: 'What problem does Ms. Lopez mention?', options: ['A room is double-booked.', 'Some equipment is not working.', 'She is running late.', 'There are not enough chairs.'], answer: 1, explain: 'Máy chiếu hỏng.' },
      { q: 'What does Ms. Lopez ask Jun to do if no room is available?', options: ['Cancel the workshop', 'Bring another projector', 'Call a technician', 'Move the chairs'], answer: 1, explain: '"bring the portable projector".' },
    ] }),
  P7({ passages: [{ type: 'Advertisement', title: 'Help Wanted – Weekend Barista', body: `Bean & Leaf Café is hiring a part-time barista for Saturdays and Sundays, 7 A.M.–2 P.M. No experience is necessary; full training will be provided. Applicants must be friendly, reliable, and able to work in a fast-paced environment. Free drinks during shifts and a 20% discount on all food items.

Apply in person with your résumé at 22 Market Street.` }],
    questions: [
      { q: 'What is indicated about the position?', options: ['It requires experience.', 'It is for weekends only.', 'It is full-time.', 'It includes evening shifts.'], answer: 1, explain: 'Thứ Bảy và Chủ nhật.' },
      { q: 'How should people apply?', options: ['By e-mail', 'Online', 'In person', 'By phone'], answer: 2, explain: '"Apply in person".' },
    ] }),
  P7({ passages: [{ type: 'Text-message chain', title: '', body: `Daniel Kim [10:05 A.M.]: Are we still meeting the clients from Nordic Foods at noon?
Sara Novak [10:07 A.M.]: Yes, but they asked to meet at their hotel instead of our office.
Daniel Kim [10:08 A.M.]: Which hotel?
Sara Novak [10:09 A.M.]: The Grand Plaza on 5th Avenue. I'll bring the contract.
Daniel Kim [10:10 A.M.]: Got it. I'll bring the product samples.` }],
    questions: [
      { q: 'What has changed about the meeting?', options: ['The time', 'The location', 'The participants', 'The topic'], answer: 1, explain: 'Gặp ở khách sạn thay vì văn phòng.' },
      { q: 'At 10:10 A.M., what does Mr. Kim mean when he writes, "Got it"?', options: ['He received a package.', 'He understands the plan.', 'He found the contract.', 'He booked a room.'], answer: 1, explain: '"Got it" = đã hiểu.' },
    ] }),
  P7({ passages: [{ type: 'E-mail', title: 'To: Members | From: Oakwood Library | Subject: New digital services', body: `Dear Library Members,

Beginning next month, Oakwood Library will offer free access to more than 5,000 e-books and audiobooks through our new mobile app. To use the service, simply log in with your library card number and PIN.

In addition, members can now reserve study rooms online up to two weeks in advance. Study rooms can be booked for a maximum of three hours per day.

Please note that the library will be closed on October 12 while the new system is installed.

Oakwood Library` }],
    questions: [
      { q: 'What is the main purpose of the e-mail?', options: ['To announce new services', 'To request donations', 'To change opening hours permanently', 'To introduce new staff'], answer: 0, explain: 'Giới thiệu dịch vụ số mới.' },
      { q: 'What do members need to use the app?', options: ['A credit card', 'A library card number and PIN', 'An e-mail address', 'A new membership'], answer: 1, explain: '"log in with your library card number and PIN".' },
      { q: 'What is stated about study rooms?', options: ['They are free on weekends.', 'They can be booked for up to three hours a day.', 'They are closed in October.', 'They must be booked in person.'], answer: 1, explain: '"maximum of three hours per day".' },
    ] }),
  P7({ passages: [{ type: 'Article', title: 'Local Company Goes Green', body: `RIVERTON (June 5) — Delmar Packaging, one of the city's largest employers, announced this week that it will install solar panels on the roofs of its two factories. — [1] — The company expects the panels to supply about 40 percent of its electricity.

"Customers are increasingly asking how their products are made," said CEO Lena Brooks. — [2] — "This is one way we can show that we care about the environment."

The project will cost $3 million and is scheduled to be completed by next spring. — [3] — Delmar also plans to replace its delivery trucks with electric vehicles over the next five years. — [4] —` }],
    questions: [
      { q: 'What is the article mainly about?', options: ['A company\'s environmental plans', 'A new factory opening', 'A change in leadership', 'A rise in electricity prices'], answer: 0, explain: 'Kế hoạch xanh (pin mặt trời, xe điện).' },
      { q: 'According to Ms. Brooks, why is the company making the change?', options: ['To reduce taxes', 'Because customers care about it', 'Because of new laws', 'To attract investors'], answer: 1, explain: 'Khách hàng ngày càng quan tâm.' },
      { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"Part of the cost will be covered by a government grant."', options: ['[1]', '[2]', '[3]', '[4]'], answer: 2, explain: 'Câu nói về chi phí → sau câu "The project will cost $3 million…" ([3]).' },
    ] }),
  P7({ passages: [{ type: 'Memo', title: 'MEMO — To: Warehouse staff | From: Omar Haddad, Operations Manager | Date: August 14', body: `Starting Monday, August 21, the warehouse will move to a two-shift schedule. The morning shift will run from 6:00 A.M. to 2:00 P.M., and the afternoon shift from 2:00 P.M. to 10:00 P.M.

Please write your preferred shift on the sign-up sheet in the break room by Friday. We will try to give everyone their first choice, but priority will be given to employees with the longest service.

New safety vests will also be distributed at the start of each shift next week.` }],
    questions: [
      { q: 'What is the memo mainly about?', options: ['A new work schedule', 'A warehouse relocation', 'A pay increase', 'A safety inspection'], answer: 0, explain: 'Lịch hai ca mới.' },
      { q: 'How will shifts be assigned if too many people choose the same one?', options: ['By lottery', 'By length of employment', 'By department', 'By the manager\'s choice'], answer: 1, explain: 'Ưu tiên người làm lâu nhất.' },
      { q: 'What will employees receive next week?', options: ['New uniforms', 'Safety vests', 'Parking passes', 'Training manuals'], answer: 1, explain: '"New safety vests will also be distributed".' },
    ] }),
  P7({ passages: [{ type: 'Web page', title: 'Hilltop Hotel — Frequently Asked Questions', body: `What time is check-in?
Check-in begins at 3:00 P.M. Guests arriving earlier may leave their luggage at the front desk free of charge.

Is parking available?
Yes. Parking costs $15 per night. Electric vehicle charging stations are available on the first level.

Do you allow pets?
Small dogs and cats are welcome for an additional $25 per stay. Please inform us when booking.

Can I cancel my reservation?
Reservations may be canceled without charge up to 48 hours before arrival. Later cancellations will be charged one night's stay.` }],
    questions: [
      { q: 'What can guests do if they arrive before 3:00 P.M.?', options: ['Check in early for a fee', 'Store their luggage', 'Use the pool', 'Park for free'], answer: 1, explain: 'Gửi hành lý miễn phí.' },
      { q: 'What is indicated about parking?', options: ['It is free.', 'It includes charging stations.', 'It must be booked in advance.', 'It is only for small cars.'], answer: 1, explain: 'Có trạm sạc xe điện.' },
      { q: 'What must guests with pets do?', options: ['Pay $15 per night', 'Inform the hotel when booking', 'Stay on the first floor', 'Show a health certificate'], answer: 1, explain: '"Please inform us when booking".' },
      { q: 'What happens if a guest cancels one day before arrival?', options: ['There is no charge.', 'They pay for one night.', 'They lose the full amount.', 'They receive a voucher.'], answer: 1, explain: 'Huỷ trong vòng 48 giờ → mất 1 đêm.' },
    ] }),
  P7({ passages: [{ type: 'Online chat discussion', title: '', body: `Mei Wong [2:01 P.M.]: Hi team, our printing supplier just told me the brochures for the trade fair will be two days late.
Tom Reyes [2:03 P.M.]: The fair starts on Thursday. Will they arrive in time?
Mei Wong [2:04 P.M.]: They'll arrive Wednesday evening, so it's tight but possible.
Lisa Park [2:06 P.M.]: I can pick them up from the supplier on Wednesday and take them straight to the venue.
Tom Reyes [2:07 P.M.]: That would be a big help. I'll make sure the booth is ready on Wednesday afternoon.
Mei Wong [2:08 P.M.]: Thanks, both of you!` }],
    questions: [
      { q: 'What problem does Ms. Wong report?', options: ['A booth is too small.', 'Some printed materials will be late.', 'A supplier increased its prices.', 'A trade fair has been canceled.'], answer: 1, explain: 'Tờ rơi giao trễ 2 ngày.' },
      { q: 'At 2:04 P.M., what does Ms. Wong mean when she writes, "it\'s tight but possible"?', options: ['The budget is limited.', 'The schedule allows little extra time.', 'The venue is crowded.', 'The brochures are too large.'], answer: 1, explain: 'Thời gian sát nhưng vẫn kịp.' },
      { q: 'What does Ms. Park offer to do?', options: ['Design new brochures', 'Collect the brochures', 'Contact the fair organizers', 'Set up the booth'], answer: 1, explain: '"I can pick them up".' },
      { q: 'What will Mr. Reyes do on Wednesday?', options: ['Prepare the booth', 'Call the supplier', 'Print the brochures', 'Meet a client'], answer: 0, explain: '"make sure the booth is ready".' },
    ] }),
  P7({ passages: [{ type: 'Letter', title: 'Dear Mr. Yamada,', body: `Thank you for your recent stay at the Seaside Resort. — [1] — We were sorry to read in your feedback form that the air conditioning in your room did not work properly during your visit.

We have since had the system in all rooms on the fourth floor inspected and repaired. — [2] — As an apology, we would like to offer you a free night on your next visit. — [3] —

To use this offer, simply mention the code SEA-2026 when making your reservation. The offer is valid until December 31. — [4] —

We hope to welcome you back soon.

Sincerely,
Karen Liu, Guest Relations Manager` }],
    questions: [
      { q: 'Why did Ms. Liu write the letter?', options: ['To respond to a complaint', 'To confirm a reservation', 'To advertise a new resort', 'To request feedback'], answer: 0, explain: 'Trả lời phản hồi về điều hoà hỏng.' },
      { q: 'What has the resort done?', options: ['Renovated the lobby', 'Repaired the air conditioning', 'Hired a new manager', 'Lowered its prices'], answer: 1, explain: '"inspected and repaired".' },
      { q: 'What is Mr. Yamada offered?', options: ['A refund', 'A free night', 'A room upgrade', 'A free meal'], answer: 1, explain: '"a free night on your next visit".' },
      { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"This includes breakfast for two people."', options: ['[1]', '[2]', '[3]', '[4]'], answer: 2, explain: 'Bổ sung cho ưu đãi "free night" → vị trí [3].' },
    ] }),
  P7({ passages: [
      { type: 'E-mail', title: 'To: info@printpro.com | From: Grace Lin | Date: April 3 | Subject: Business cards', body: `Hello,

I'd like to order 500 business cards for our new office in Hanoi. The design is attached. We would like them printed on thick, matte paper.

Could you tell me the price and how long it will take? We need them before our opening event on April 20.

Thank you,
Grace Lin, Office Manager, Tera Logistics` },
      { type: 'E-mail', title: 'To: Grace Lin | From: Victor Ruiz, PrintPro | Date: April 4 | Subject: RE: Business cards', body: `Dear Ms. Lin,

Thank you for your order request. The price for 500 cards on matte paper is $60. Standard production takes 10 business days, and express production takes 4 business days for an additional $20.

Please note that our shop will be closed from April 9 to April 11 for a national holiday. If you confirm your order today, standard production will still be completed in time for your event.

Best regards,
Victor Ruiz` },
    ],
    questions: [
      { q: 'Why did Ms. Lin write to PrintPro?', options: ['To complain about an order', 'To ask about an order', 'To cancel an event', 'To apply for a job'], answer: 1, explain: 'Hỏi giá và thời gian in danh thiếp.' },
      { q: 'What is mentioned about Tera Logistics?', options: ['It is opening a new office.', 'It designs business cards.', 'It is moving to Singapore.', 'It is hiring a manager.'], answer: 0, explain: '"our new office in Hanoi".' },
      { q: 'How much would Ms. Lin pay for express production?', options: ['$20', '$60', '$80', '$100'], answer: 2, explain: '$60 + $20 = $80.' },
      { q: 'Why does Mr. Ruiz mention April 9 to 11?', options: ['The shop will be closed.', 'Prices will increase.', 'A sale will take place.', 'The cards will be delivered.'], answer: 0, explain: 'Cửa hàng đóng cửa dịp lễ.' },
      { q: 'What is suggested about Ms. Lin\'s order?', options: ['It must be sent by express.', 'Standard production is enough if she confirms soon.', 'It cannot be completed before the event.', 'The design needs to be changed.'], answer: 1, explain: 'Xác nhận hôm nay thì in thường vẫn kịp.' },
    ] }),
  P7({ passages: [
      { type: 'Notice', title: 'Brookfield Community Center – Spring Classes', body: `Registration for spring classes opens on March 1. Classes begin the week of March 15 and run for eight weeks.

• Beginner Photography – Tuesdays, 6–8 P.M. – $80
• Watercolor Painting – Thursdays, 6–8 P.M. – $95
• Conversational Spanish – Saturdays, 10 A.M.–12 P.M. – $70
• Yoga for Beginners – Mondays and Wednesdays, 7–8 A.M. – $60

Brookfield residents receive a 10% discount. Register online or at the front desk.` },
      { type: 'E-mail', title: 'To: classes@brookfieldcc.org | From: Ivan Petrov | Date: March 3 | Subject: Registration question', body: `Hello,

I live in Brookfield and would like to register for the painting class. However, I work late on Thursdays every other week. Would I be able to make up missed sessions in another class?

Also, I tried to register online, but the payment page kept showing an error.

Thanks,
Ivan Petrov` },
    ],
    questions: [
      { q: 'How long do the spring classes last?', options: ['Four weeks', 'Six weeks', 'Eight weeks', 'Ten weeks'], answer: 2, explain: '"run for eight weeks".' },
      { q: 'Which class does Mr. Petrov want to take?', options: ['Beginner Photography', 'Watercolor Painting', 'Conversational Spanish', 'Yoga for Beginners'], answer: 1, explain: '"the painting class".' },
      { q: 'How much will Mr. Petrov most likely pay?', options: ['$80.00', '$85.50', '$90.00', '$95.00'], answer: 1, explain: 'Cư dân Brookfield giảm 10%: $95 × 0,9 = $85.50.' },
      { q: 'What problem does Mr. Petrov mention?', options: ['A class is full.', 'An online payment did not work.', 'A class was canceled.', 'He was charged twice.'], answer: 1, explain: 'Trang thanh toán báo lỗi.' },
      { q: 'What is suggested about Mr. Petrov?', options: ['He will miss some classes.', 'He is a teacher.', 'He works on weekends.', 'He has taken classes before.'], answer: 0, explain: 'Làm muộn thứ Năm cách tuần → sẽ vắng một số buổi.' },
    ] }),
  P7({ passages: [
      { type: 'Advertisement', title: 'Swift Movers – Moving Made Easy', body: `Local moves within the city: $90 per hour (two movers and a truck)
Long-distance moves: free quote within 24 hours
Packing service: add $30 per hour
Free boxes for customers who book at least two weeks in advance!

Call 555-0177 or book at swiftmovers.com` },
      { type: 'E-mail', title: 'To: bookings@swiftmovers.com | From: Hana Cho | Date: May 2 | Subject: Booking', body: `Hello,

I'm moving from my apartment on Lake Street to a new place across town on May 20. I'd like to book two movers and a truck for the morning, and I would also like help with packing.

I expect the move to take about three hours.

Hana Cho` },
      { type: 'E-mail', title: 'To: Hana Cho | From: Swift Movers | Date: May 2 | Subject: RE: Booking', body: `Dear Ms. Cho,

Thank you for choosing Swift Movers. Your move is confirmed for May 20 at 8:00 A.M. Since you booked early, we will deliver free moving boxes to your apartment on May 10.

Please note that our movers cannot carry pianos or other items over 150 kilograms.

Swift Movers Customer Service` },
    ],
    questions: [
      { q: 'What kind of move is Ms. Cho planning?', options: ['A local move', 'A long-distance move', 'An office move', 'An international move'], answer: 0, explain: 'Chuyển trong thành phố (across town).' },
      { q: 'How much will Ms. Cho most likely pay if the move takes three hours?', options: ['$270', '$300', '$360', '$390'], answer: 2, explain: '($90 + $30) × 3 giờ = $360.' },
      { q: 'Why will Ms. Cho receive free boxes?', options: ['She booked early.', 'She is a returning customer.', 'She paid in advance.', 'She is moving in May.'], answer: 0, explain: 'Đặt trước ít nhất 2 tuần (2/5 → 20/5).' },
      { q: 'When will the boxes be delivered?', options: ['May 2', 'May 10', 'May 20', 'May 22'], answer: 1, explain: '"on May 10".' },
      { q: 'What does Swift Movers say it cannot do?', options: ['Move on weekends', 'Carry very heavy items', 'Pack kitchen items', 'Move after 6 P.M.'], answer: 1, explain: 'Không chở đồ trên 150 kg.' },
    ] }),
  P7({ passages: [
      { type: 'Article', title: 'Food Festival Returns to Harbor Park', body: `The annual Harbor Food Festival will take place on September 14 and 15. More than 80 vendors will offer dishes from around the world. Entry is free, but visitors must buy food tokens, which cost $2 each. Tokens can be bought at the entrance or online, where they are sold in packs of ten for $18.

This year, the festival will also feature a cooking competition for local chefs on Sunday afternoon.` },
      { type: 'Schedule', title: 'Main Stage – Sunday, September 15', body: `11:00 A.M.  Live jazz – The Harbor Trio
1:00 P.M.   Cooking demonstration – Chef Maria Santos
3:00 P.M.   Local Chef Competition – Final round
5:00 P.M.   Award ceremony` },
      { type: 'E-mail', title: 'To: Kevin Lee | From: Anna Ruiz | Date: September 10 | Subject: Festival', body: `Hi Kevin,

I just bought two packs of tokens online for the food festival, so we have plenty. Let's go on Sunday. I'd love to see the competition final, since my cousin is one of the chefs competing! We could arrive around 2:30 and get something to eat first.

Anna` },
    ],
    questions: [
      { q: 'What is indicated about the festival?', options: ['It charges an entry fee.', 'It is held every year.', 'It lasts one week.', 'It is held indoors.'], answer: 1, explain: '"annual" = hằng năm.' },
      { q: 'How much did Ms. Ruiz spend on tokens?', options: ['$18', '$20', '$36', '$40'], answer: 2, explain: '2 gói × $18 = $36.' },
      { q: 'What time does the event Ms. Ruiz wants to see begin?', options: ['11:00 A.M.', '1:00 P.M.', '3:00 P.M.', '5:00 P.M.'], answer: 2, explain: 'Vòng chung kết thi nấu ăn lúc 3:00 P.M.' },
      { q: 'What is suggested about Ms. Ruiz\'s cousin?', options: ['He or she is a local chef.', 'He or she plays jazz.', 'He or she organizes the festival.', 'He or she sells tokens.'], answer: 0, explain: 'Cuộc thi dành cho đầu bếp địa phương.' },
      { q: 'Why does Ms. Ruiz suggest arriving at 2:30?', options: ['To find parking', 'To eat before the competition', 'To meet her cousin', 'To buy tokens'], answer: 1, explain: '"get something to eat first".' },
    ] }),
  P7({ passages: [
      { type: 'Web page', title: 'Peak Software – Plans', body: `Starter: $12/month – 1 user, 50 GB storage
Team: $40/month – up to 5 users, 500 GB storage, priority support
Business: $90/month – up to 20 users, 2 TB storage, priority support, training sessions

Annual subscriptions receive two months free.` },
      { type: 'E-mail', title: 'To: sales@peaksoftware.com | From: Leo Martin | Date: January 8 | Subject: Plan question', body: `Hello,

Our design studio currently uses the Team plan, but we are hiring three new designers next month, which will bring us to seven people. We also need more storage for large image files.

Could you recommend a plan? We would like to pay for a full year.

Leo Martin` },
      { type: 'E-mail', title: 'To: Leo Martin | From: Nina Kovac, Peak Software | Date: January 9 | Subject: RE: Plan question', body: `Dear Mr. Martin,

Based on your needs, I recommend upgrading to the Business plan. Since you will pay annually, you will be charged for ten months instead of twelve.

The plan also includes free training sessions, which may be useful for your new designers. I can schedule the first session for the week of February 2.

Best regards,
Nina Kovac` },
    ],
    questions: [
      { q: 'Why is Mr. Martin\'s company changing its plan?', options: ['It is growing.', 'It is reducing costs.', 'It is moving offices.', 'It had technical problems.'], answer: 0, explain: 'Tuyển thêm người, cần thêm dung lượng.' },
      { q: 'Why is the Team plan no longer suitable?', options: ['It does not include support.', 'It allows only five users.', 'It is too expensive.', 'It has no storage.'], answer: 1, explain: 'Gói Team tối đa 5 người, công ty sẽ có 7.' },
      { q: 'How much will Mr. Martin\'s company most likely pay for one year?', options: ['$400', '$900', '$1,080', '$480'], answer: 1, explain: 'Gói Business $90 × 10 tháng = $900.' },
      { q: 'What does Ms. Kovac offer to do?', options: ['Give a discount on storage', 'Schedule a training session', 'Visit the studio', 'Extend a free trial'], answer: 1, explain: '"I can schedule the first session".' },
      { q: 'What is suggested about the new designers?', options: ['They will start in February.', 'They work from home.', 'They have used Peak Software before.', 'They are interns.'], answer: 0, explain: 'Tuyển "next month" (tháng 2) và buổi đào tạo tuần 2/2.' },
    ] }),
]
