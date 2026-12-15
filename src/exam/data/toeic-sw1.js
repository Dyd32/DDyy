// TOEIC Speaking & Writing – Đề 1 (LingoMix tự soạn theo cấu trúc đề thi: Speaking 11 câu, Writing 8 câu)

export default {
  id: 'toeic-sw-1', kind: 'toeic-sw', lang: 'en',
  title: 'TOEIC Speaking & Writing – Đề 1',
  desc: 'Speaking 11 câu (~20 phút) + Writing 8 câu (~60 phút) · thang 0–200 mỗi kỹ năng',
  speaking: [
    {
      id: 'S1', name: 'Questions 1–2 · Read a text aloud', vi: 'Đọc to đoạn văn: 45 giây chuẩn bị, 45 giây đọc. Chấm phát âm, ngữ điệu, trọng âm.',
      max: 3,
      items: [
        { n: 1, prep: 45, time: 45, text: "Welcome to the Riverside Science Museum. Today, our new exhibit on space exploration opens on the second floor. Visitors can see real equipment used by astronauts, watch a short film in our theater, and try our flight simulator. Please note that the simulator is available for children over the age of eight. Guided tours begin every hour at the information desk." ,
          tips: 'Ngắt hơi sau dấu phẩy, lên giọng ở danh sách "see…, watch…, and try…" (lên-lên-xuống). Nhấn: exPLOration, eQUIPment, SImulator, inforMAtion.' },
        { n: 2, prep: 45, time: 45, text: "Are you looking for a reliable internet provider? At Clearwave, we offer fast connections, friendly customer service, and flexible monthly plans. For a limited time, new customers can get their first three months at half price. Visit our Web site today or call us to speak with a member of our sales team. Clearwave: staying connected has never been easier.",
          tips: 'Câu hỏi Yes/No mở đầu: lên giọng cuối câu. Nhấn: reLIable, PROvider, FLEXible, CUStomer. Đọc rõ "half price", "three months".' },
      ],
    },
    {
      id: 'S2', name: 'Questions 3–4 · Describe a picture', vi: 'Mô tả tranh: 45 giây chuẩn bị, 30 giây nói. Nói vị trí, người, hành động, cảm nhận.',
      max: 3,
      items: [
        { n: 3, prep: 45, time: 30, scene: 'meeting',
          sample: "This picture was taken in an office meeting room. Several people are sitting around a large table, and some of them have laptops and documents in front of them. They seem to be discussing a project together. The room looks bright and modern, so I think this is a regular team meeting at a company.",
          tips: 'Khung: Địa điểm → Trung tâm tranh → Bên trái/phải → Hành động (thì hiện tại tiếp diễn) → Cảm nhận ("It seems…").' },
        { n: 4, prep: 45, time: 30, scene: 'warehouse',
          sample: "This is a picture of a large warehouse. There are tall metal racks on both sides, and many goods wrapped in plastic are stored on pallets. The floor is clean and there is a wide aisle in the middle. Nobody is in the picture, so maybe the workers are on a break. The warehouse looks very organized.",
          tips: 'Tranh không có người: tập trung vào đồ vật, vị trí (between, on the left, at the bottom) và câu bị động ("are stacked").' },
      ],
    },
    {
      id: 'S3', name: 'Questions 5–7 · Respond to questions', vi: 'Trả lời câu hỏi theo tình huống: 3 giây chuẩn bị; câu 5–6 nói 15 giây, câu 7 nói 30 giây.',
      max: 3,
      context: 'Imagine that a marketing company is doing research in your country. You have agreed to participate in a telephone interview about coffee shops.',
      items: [
        { n: 5, prep: 3, time: 15, ask: 'How often do you go to coffee shops, and who do you usually go with?',
          sample: 'I go to coffee shops about twice a week, usually with my classmates after school.' },
        { n: 6, prep: 3, time: 15, ask: 'What kind of drink do you usually order, and why?',
          sample: 'I usually order an iced milk coffee, because it is sweet and it helps me stay awake when I study.' },
        { n: 7, prep: 3, time: 30, ask: 'When you choose a coffee shop, what is most important to you: the price, the location, or a quiet place to work? Why?',
          sample: "For me, a quiet place to work is the most important. I often go to coffee shops to study or do assignments, so I need a calm space with good Wi-Fi. If it's too noisy, I can't concentrate. I don't mind paying a little more for that." },
      ],
    },
    {
      id: 'S4', name: 'Questions 8–10 · Respond using information provided', vi: 'Đọc thông tin 45 giây, sau đó nghe 3 câu hỏi. 3 giây chuẩn bị; câu 8–9 nói 15 giây, câu 10 nói 30 giây (câu 10 được đọc 2 lần).',
      max: 3,
      info: {
        title: 'Hillcrest Business Training – One-Day Workshop',
        lines: [
          'Date: Saturday, October 18   |   Location: Hillcrest Hotel, Room 3   |   Fee: $95 (lunch included)',
          '9:00 – 9:30   Registration and coffee',
          '9:30 – 11:00   Writing Effective E-mails — Dana Brooks',
          '11:15 – 12:30   Leading Online Meetings — Victor Huang',
          '12:30 – 1:30   Lunch',
          '1:30 – 3:00   Presentation Skills Workshop — Dana Brooks',
          '3:15 – 4:00   Panel: Building Your Career Network',
        ],
      },
      caller: "Hi, I'm interested in the business training workshop, but I lost the schedule. Could you help me with a few questions?",
      items: [
        { n: 8, prep: 3, time: 15, ask: 'Where will the workshop take place, and what time does it start?',
          sample: "It takes place at the Hillcrest Hotel, in Room 3. Registration begins at 9:00 a.m., and the first session starts at 9:30." },
        { n: 9, prep: 3, time: 15, ask: "I heard that I need to bring my own lunch. That's correct, right?",
          sample: "Actually, you don't need to. Lunch is included in the $95 fee, and it's served from 12:30 to 1:30." },
        { n: 10, prep: 3, time: 30, ask: "I'm especially interested in the sessions led by Dana Brooks. Could you tell me about them?", repeat: true,
          sample: "Sure. Dana Brooks is leading two sessions. In the morning, from 9:30 to 11:00, she'll talk about writing effective e-mails. Then in the afternoon, from 1:30 to 3:00, she'll run a presentation skills workshop." },
      ],
    },
    {
      id: 'S5', name: 'Question 11 · Express an opinion', vi: 'Nêu quan điểm: 45 giây chuẩn bị, 60 giây nói. Có lập trường rõ, 2 lý do + ví dụ.',
      max: 5,
      items: [
        { n: 11, prep: 45, time: 60, ask: 'Some people think that employees should be allowed to work from home several days a week. Others think employees should work in the office every day. Which do you prefer, and why? Use specific reasons and examples to support your opinion.',
          sample: "In my opinion, employees should be allowed to work from home a few days a week. First, it saves a lot of time. For example, my brother spends almost two hours a day commuting in Hanoi traffic, so working from home gives him more time to rest and focus. Second, many tasks, like writing reports or answering e-mails, can be done just as well at home. However, I think teams should still meet in the office once or twice a week to build relationships. That's why I believe a mix of both is the best choice.",
          tips: 'Khung 60 giây: Quan điểm (1 câu) → Lý do 1 + ví dụ → Lý do 2 + ví dụ → Kết luận (1 câu).' },
      ],
    },
  ],
  writing: [
    {
      id: 'W1', name: 'Questions 1–5 · Write a sentence based on a picture', vi: 'Viết 1 câu mô tả tranh, dùng ĐỦ 2 từ cho sẵn (được đổi dạng từ, đổi thứ tự). Tổng 8 phút cho 5 câu.',
      max: 3, minutes: 8,
      items: [
        { n: 1, scene: 'typing', words: ['woman', 'laptop'], sample: 'A woman is typing on her laptop at her desk.' },
        { n: 2, scene: 'spraying', words: ['spray', 'plants'], sample: 'A woman is spraying water on some plants.' },
        { n: 3, scene: 'bicycles', words: ['park', 'row'], sample: 'Many red bicycles are parked in a row.' },
        { n: 4, scene: 'waiter', words: ['waiter', 'tray'], sample: 'The waiter is carrying a tray of drinks.' },
        { n: 5, scene: 'meeting', words: ['table', 'while'], sample: 'Several people are sitting around a table while they discuss a project.' },
      ],
    },
    {
      id: 'W2', name: 'Questions 6–7 · Respond to a written request', vi: 'Trả lời e-mail trong 10 phút mỗi câu. Phải làm đủ các nhiệm vụ đề yêu cầu.',
      max: 4, minutes: 10,
      items: [
        { n: 6,
          email: { from: 'Jenna Wilson, Office Manager', to: 'All staff', subject: 'Company picnic', body: "Hello everyone,\n\nWe're planning our annual company picnic for next month, and we'd like your input. Please let me know what activities or food you would like, and any days that would not work for you.\n\nThanks,\nJenna" },
          directions: 'Respond to the e-mail as if you are an employee. In your e-mail, make TWO suggestions and ask ONE question.',
          checklist: ['Có 2 gợi ý (hoạt động / đồ ăn)', 'Có 1 câu hỏi', 'Có lời chào và kết thư', 'Câu đúng ngữ pháp, rõ ràng'],
          sample: "Hi Jenna,\n\nThanks for organizing the picnic. I have two suggestions. First, it would be fun to have a friendly volleyball match or some team games, because they help people from different departments get to know each other. Second, a barbecue with some vegetarian options would be great, since several colleagues don't eat meat.\n\nI also have a question: will family members be allowed to join? Many of us would love to bring our children.\n\nBest regards,\nMinh Anh" },
        { n: 7,
          email: { from: 'Greenleaf Apartments – Management', to: 'Residents', subject: 'Building improvements', body: "Dear Residents,\n\nWe will be making improvements to the building next year. We would like to hear about any problems you have noticed in your apartment or in the shared areas.\n\nSincerely,\nGreenleaf Management" },
          directions: 'Respond to the e-mail as if you are a resident. In your e-mail, describe TWO problems and make ONE suggestion.',
          checklist: ['Mô tả 2 vấn đề', 'Có 1 đề xuất', 'Có lời chào và kết thư', 'Câu đúng ngữ pháp, rõ ràng'],
          sample: "Dear Greenleaf Management,\n\nThank you for asking for our feedback. I have noticed two problems. First, the elevator often stops working, especially in the evening, which is difficult for older residents. Second, the lights in the parking area are too dim, so it doesn't feel very safe at night.\n\nI would suggest installing brighter LED lights and checking the elevator every month.\n\nSincerely,\nTran Minh Anh, Apartment 504" },
      ],
    },
    {
      id: 'W3', name: 'Question 8 · Write an opinion essay', vi: 'Viết bài luận nêu quan điểm trong 30 phút. Nên viết từ 300 từ trở lên, có mở bài, thân bài (lý do + ví dụ), kết luận.',
      max: 5, minutes: 30,
      items: [
        { n: 8,
          ask: 'Do you agree or disagree with the following statement? "It is better for young people to gain work experience before going to university or starting a full-time career." Give reasons or examples to support your opinion.',
          checklist: ['Nêu rõ đồng ý / không đồng ý ngay mở bài', '2–3 lý do, mỗi lý do có ví dụ cụ thể', 'Có từ nối (First, In addition, For example, However, In conclusion)', 'Có kết luận nhắc lại quan điểm', 'Khoảng 300 từ trở lên'],
          sample: "Outline mẫu (bạn viết thành bài hoàn chỉnh):\n• Mở bài: Đồng ý – kinh nghiệm làm việc giúp người trẻ hiểu bản thân và chọn hướng đi đúng.\n• Lý do 1: Biết mình thích/không thích gì → chọn ngành học phù hợp, tránh lãng phí học phí. Ví dụ: làm part-time ở quán cà phê nhận ra thích marketing.\n• Lý do 2: Rèn kỹ năng mềm (giao tiếp, quản lý thời gian, làm việc nhóm) mà trường học ít dạy.\n• Nhượng bộ: Có người lo bị chậm so với bạn bè, nhưng 1 năm kinh nghiệm giúp học nhanh và có định hướng hơn.\n• Kết luận: Nhắc lại quan điểm + lời khuyên làm thêm hoặc thực tập sớm." },
      ],
    },
  ],
}
