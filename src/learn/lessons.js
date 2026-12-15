// Bài học TOEIC do LingoMix biên soạn. Cú pháp body: dòng bắt đầu bằng "- " là gạch đầu dòng, **đậm**.
// ex: [câu tiếng Anh, nghĩa/ghi chú]   quiz: 4–5 câu trắc nghiệm có giải thích.

export const TRACKS = {
  grammar: { name: 'Ngữ pháp TOEIC', desc: 'Nền tảng cho Part 5–6 và đọc hiểu nhanh', icon: '🧩' },
  strategy: { name: 'Chiến thuật 7 Part', desc: 'Cách làm từng Part, bẫy thường gặp, phân bổ thời gian', icon: '🎯' },
}

export const LESSONS = [
  // ===================== NGỮ PHÁP =====================
  {
    id: 'g1', track: 'grammar', title: 'Từ loại: nhận diện danh – động – tính – trạng từ', minutes: 15,
    summary: 'Dạng câu hỏi chiếm nhiều nhất Part 5. Nhìn đuôi từ + vị trí trống là chọn được trong 5 giây.',
    sections: [
      { h: 'Nhận diện qua đuôi từ', body: '- **Danh từ (N):** -tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or (người), -ship\n- **Tính từ (adj):** -ful, -less, -ous, -ive, -able/-ible, -al, -ic, -ent/-ant\n- **Trạng từ (adv):** thường là tính từ + **-ly** (careful → carefully)\n- **Động từ (V):** -ize, -ate, -en, -ify',
        table: [['Gốc', 'N', 'Adj', 'Adv'], ['decide', 'decision', 'decisive', 'decisively'], ['rely', 'reliability', 'reliable', 'reliably'], ['succeed', 'success', 'successful', 'successfully']] },
      { h: 'Nhìn vị trí chỗ trống', body: '- Sau **a/an/the, my/their, tính từ** → cần **danh từ**\n- Trước **danh từ** → cần **tính từ**\n- Sau **be, become, seem, remain** → thường cần **tính từ**\n- Bổ nghĩa cho **động từ / cả câu / tính từ** → cần **trạng từ**\n- Sau **will, can, must, to** → cần **động từ nguyên mẫu**',
        ex: [['The manager made a final ___ .', '→ decision (sau tính từ "final" cần N)'], ['She reviewed the report ___ .', '→ carefully (bổ nghĩa cho động từ)'], ['The results were ___ .', '→ impressive (sau "be" cần adj)']] },
    ],
    quiz: [
      { q: 'The new policy will take ------- next month.', options: ['effect', 'effective', 'effectively', 'affect'], answer: 0, explain: 'Cụm "take effect" (có hiệu lực); sau động từ "take" cần danh từ.' },
      { q: 'Ms. Ito is ------- for organizing the annual conference.', options: ['response', 'responsible', 'responsibly', 'responsibility'], answer: 1, explain: '"be responsible for" — sau "be" cần tính từ.' },
      { q: 'The team completed the project ------- ahead of schedule.', options: ['success', 'successful', 'successfully', 'succeed'], answer: 2, explain: 'Bổ nghĩa cho động từ "completed" → trạng từ.' },
      { q: 'Please submit your ------- by Friday.', options: ['apply', 'applicant', 'application', 'applicable'], answer: 2, explain: 'Sau "your" cần danh từ; "application" (đơn) hợp nghĩa hơn "applicant" (người nộp đơn).' },
    ],
  },
  {
    id: 'g2', track: 'grammar', title: 'Thì động từ trọng tâm & dấu hiệu nhận biết', minutes: 15,
    summary: 'TOEIC chỉ xoay quanh 6–7 thì. Học thuộc dấu hiệu thời gian là chọn đúng gần như chắc chắn.',
    sections: [
      { h: 'Bảng dấu hiệu', table: [['Thì', 'Dấu hiệu', 'Ví dụ'], ['Hiện tại đơn', 'every day, usually, always', 'The store opens at 9.'], ['Hiện tại tiếp diễn', 'now, currently, at the moment', 'We are currently hiring.'], ['Hiện tại hoàn thành', 'since, for, already, yet, recently, so far', 'Sales have increased since May.'], ['Quá khứ đơn', 'yesterday, last week, ago, in 2023', 'He joined the firm two years ago.'], ['Tương lai đơn', 'tomorrow, next month, soon', 'The CEO will speak next week.'], ['Quá khứ hoàn thành', 'by the time + quá khứ, before + quá khứ', 'The train had left by the time we arrived.']] },
      { h: 'Mẹo quan trọng', body: '- Mệnh đề **if / when / as soon as / before / after** nói về tương lai → dùng **hiện tại đơn**, KHÔNG dùng will.\n- **by + mốc tương lai** → tương lai hoàn thành (will have + V3).\n- Thấy **since + mốc** hoặc **for + khoảng** → hiện tại hoàn thành.',
        ex: [['We will call you as soon as the parts ___ .', '→ arrive (không dùng "will arrive")'], ['By next June, she ___ here for ten years.', '→ will have worked']] },
    ],
    quiz: [
      { q: 'The company ------- three new branches since last year.', options: ['opens', 'opened', 'has opened', 'will open'], answer: 2, explain: '"since last year" → hiện tại hoàn thành.' },
      { q: 'Mr. Lee ------- the contract yesterday afternoon.', options: ['signs', 'signed', 'has signed', 'will sign'], answer: 1, explain: '"yesterday" → quá khứ đơn.' },
      { q: 'Please let us know when the shipment -------.', options: ['arrives', 'will arrive', 'arrived', 'arriving'], answer: 0, explain: 'Mệnh đề thời gian "when" chỉ tương lai → hiện tại đơn.' },
      { q: 'Our technicians are ------- upgrading the network.', options: ['current', 'currently', 'currency', 'currents'], answer: 1, explain: '"are currently + V-ing" — trạng từ đứng giữa be và V-ing.' },
    ],
  },
  {
    id: 'g3', track: 'grammar', title: 'Câu bị động (Passive voice)', minutes: 12,
    summary: 'Chủ ngữ là vật (report, package, meeting) thường đi với bị động. Có "by" phía sau là dấu hiệu mạnh.',
    sections: [
      { h: 'Công thức', body: '- **be + V3** (chia "be" theo thì)\n- Hiện tại: is/are + V3 · Quá khứ: was/were + V3\n- Hoàn thành: has/have been + V3 · Tương lai/khuyết thiếu: will/must/can be + V3\n- Tiếp diễn: is/are being + V3',
        ex: [['The report was submitted by the deadline.', 'Báo cáo đã được nộp đúng hạn.'], ['The room is being cleaned now.', 'Phòng đang được dọn.'], ['All visitors must be registered.', 'Mọi khách phải được đăng ký.']] },
      { h: 'Cách chọn chủ động hay bị động', body: '- Sau chỗ trống **có tân ngữ** (danh từ) → thường **chủ động**.\n- Sau chỗ trống **không có tân ngữ**, hoặc có **by / giới từ** → thường **bị động**.\n- Động từ **nội động** (arrive, happen, occur, rise) **không bao giờ** dùng bị động.' },
    ],
    quiz: [
      { q: 'The conference room ------- for the training session.', options: ['has reserved', 'has been reserved', 'is reserving', 'reserve'], answer: 1, explain: 'Phòng "được đặt", không có tân ngữ phía sau → bị động.' },
      { q: 'All orders ------- within two business days.', options: ['ship', 'are shipped', 'shipping', 'have shipped'], answer: 1, explain: 'Đơn hàng "được giao" → bị động.' },
      { q: 'The marketing team ------- a new campaign next month.', options: ['will be launched', 'will launch', 'launching', 'be launched'], answer: 1, explain: 'Có tân ngữ "a new campaign" → chủ động.' },
      { q: 'The problem ------- during the system update.', options: ['was occurred', 'occurred', 'has been occurred', 'is occurred'], answer: 1, explain: '"occur" là nội động từ, không dùng bị động.' },
    ],
  },
  {
    id: 'g4', track: 'grammar', title: 'Hoà hợp chủ ngữ – động từ', minutes: 10,
    summary: 'Tìm đúng chủ ngữ chính (bỏ qua cụm giới từ ở giữa) rồi chia số ít / số nhiều.',
    sections: [
      { h: 'Quy tắc cần nhớ', body: '- Bỏ qua cụm **of / with / in…** giữa chủ ngữ và động từ: *The list of names* **is** …\n- **Each / every / either / neither + N số ít** → động từ số ít\n- **A number of + N** → số nhiều · **The number of + N** → số ít\n- **Danh từ không đếm được** (information, equipment, furniture, advice) → số ít\n- **Either A or B / Neither A nor B** → chia theo **B**',
        ex: [['The price of these chairs ___ high.', '→ is (chủ ngữ là "price")'], ['A number of employees ___ working late.', '→ are']] },
    ],
    quiz: [
      { q: 'The results of the survey ------- that customers want faster delivery.', options: ['show', 'shows', 'showing', 'has shown'], answer: 0, explain: 'Chủ ngữ chính là "results" (số nhiều).' },
      { q: 'Each employee ------- a parking pass.', options: ['receive', 'receives', 'are receiving', 'have received'], answer: 1, explain: '"Each + N số ít" → động từ số ít.' },
      { q: 'The new equipment ------- installed last week.', options: ['were', 'was', 'are', 'have been'], answer: 1, explain: '"equipment" không đếm được → số ít.' },
      { q: 'Neither the manager nor the assistants ------- available.', options: ['is', 'was', 'are', 'has been'], answer: 2, explain: 'Chia theo chủ ngữ gần nhất "assistants" (số nhiều).' },
    ],
  },
  {
    id: 'g5', track: 'grammar', title: 'Đại từ: nhân xưng, sở hữu, phản thân', minutes: 10,
    summary: 'Câu hỏi đại từ là "câu cho điểm" của Part 5 — chỉ cần xác định vị trí.',
    sections: [
      { h: 'Bảng đại từ', table: [['Chủ ngữ', 'Tân ngữ', 'Tính từ sở hữu', 'Đại từ sở hữu', 'Phản thân'], ['I', 'me', 'my', 'mine', 'myself'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']] },
      { h: 'Chọn theo vị trí', body: '- Trước **động từ** → đại từ chủ ngữ\n- Sau **động từ / giới từ** → tân ngữ\n- Trước **danh từ** → tính từ sở hữu (their reports)\n- Đứng **một mình thay cho cụm danh từ** → đại từ sở hữu (The idea was **hers**)\n- **by + oneself** = tự mình; chủ ngữ và tân ngữ cùng một người → phản thân' },
    ],
    quiz: [
      { q: 'Mr. Gomez prefers to review the documents -------.', options: ['he', 'him', 'his', 'himself'], answer: 3, explain: 'Tự mình xem xét → phản thân "himself".' },
      { q: 'Please send ------- your updated résumé.', options: ['we', 'us', 'our', 'ours'], answer: 1, explain: 'Sau động từ "send" → tân ngữ.' },
      { q: 'The designers presented ------- ideas to the client.', options: ['they', 'them', 'their', 'theirs'], answer: 2, explain: 'Trước danh từ "ideas" → tính từ sở hữu.' },
      { q: 'This umbrella isn\'t mine. It must be -------.', options: ['her', 'hers', 'herself', 'she'], answer: 1, explain: 'Thay cho "her umbrella" → đại từ sở hữu.' },
    ],
  },
  {
    id: 'g6', track: 'grammar', title: 'Giới từ thời gian, nơi chốn & cụm cố định', minutes: 12,
    summary: 'in / on / at, by / until, during / for — và các cụm giới từ hay ra thi.',
    sections: [
      { h: 'Thời gian', body: '- **at** + giờ (at 9 A.M.) · **on** + ngày/thứ (on Monday, on May 5) · **in** + tháng/năm/buổi (in July, in the morning)\n- **by** = trước/chậm nhất (hoàn thành) · **until** = kéo dài đến\n- **during + N** (trong suốt) · **for + khoảng thời gian** · **within** = trong vòng',
        ex: [['Submit it by Friday.', 'Nộp chậm nhất thứ Sáu.'], ['The office is closed until Monday.', 'Đóng cửa đến thứ Hai.']] },
      { h: 'Cụm cố định hay gặp', body: '- in charge of (phụ trách) · on behalf of (thay mặt) · in advance (trước)\n- according to (theo) · in addition to (ngoài ra) · due to (do)\n- be eligible for · be familiar with · be interested in · comply with · respond to' },
    ],
    quiz: [
      { q: 'The report must be completed ------- 5 P.M. today.', options: ['until', 'by', 'during', 'since'], answer: 1, explain: 'Hoàn thành trước mốc → "by".' },
      { q: 'Ms. Chen will speak ------- behalf of the director.', options: ['in', 'on', 'at', 'for'], answer: 1, explain: 'Cụm cố định "on behalf of".' },
      { q: 'No phones are allowed ------- the presentation.', options: ['while', 'during', 'for', 'within'], answer: 1, explain: '"during + danh từ".' },
      { q: 'Employees must comply ------- the new safety rules.', options: ['to', 'with', 'for', 'at'], answer: 1, explain: '"comply with" = tuân thủ.' },
    ],
  },
  {
    id: 'g7', track: 'grammar', title: 'Liên từ vs giới từ (because / because of, although / despite)', minutes: 12,
    summary: 'Sau chỗ trống là mệnh đề (S + V) hay cụm danh từ? Câu hỏi này quyết định đáp án.',
    sections: [
      { h: 'Bảng phân biệt', table: [['Ý nghĩa', '+ Mệnh đề (S+V)', '+ Danh từ / V-ing'], ['Nguyên nhân', 'because, since, as', 'because of, due to, owing to'], ['Nhượng bộ', 'although, though, even though', 'despite, in spite of'], ['Thời gian', 'while, when, before, after', 'during, before, after'], ['Điều kiện', 'if, unless, provided that', 'in case of, without']] },
      { h: 'Trạng từ liên kết (đứng đầu câu, sau dấu chấm/chấm phẩy)', body: '- **However** (tuy nhiên) · **Therefore** (vì vậy) · **Moreover / In addition** (hơn nữa)\n- **Otherwise** (nếu không thì) · **Instead** (thay vào đó) · **Meanwhile** (trong khi đó)\n- Hay ra ở **Part 6**: đọc câu trước và câu sau để xác định quan hệ ý.' },
    ],
    quiz: [
      { q: '------- the bad weather, the event was a success.', options: ['Although', 'Despite', 'Because', 'Even though'], answer: 1, explain: 'Sau là cụm danh từ → "Despite".' },
      { q: 'The flight was delayed ------- there was a problem with the engine.', options: ['because', 'because of', 'due to', 'despite'], answer: 0, explain: 'Sau là mệnh đề → "because".' },
      { q: 'Sales fell in May. -------, profits increased.', options: ['Therefore', 'However', 'Moreover', 'Otherwise'], answer: 1, explain: 'Hai ý tương phản → "However".' },
      { q: 'You cannot enter the lab ------- you have a badge.', options: ['unless', 'if', 'despite', 'during'], answer: 0, explain: '"unless" = trừ khi.' },
    ],
  },
  {
    id: 'g8', track: 'grammar', title: 'Mệnh đề quan hệ (who, which, that, whose)', minutes: 12,
    summary: 'Chọn đại từ quan hệ theo danh từ đứng trước và vai trò trong mệnh đề.',
    sections: [
      { h: 'Cách chọn', body: '- **who**: chỉ người, làm chủ ngữ (applicants **who** apply)\n- **whom**: chỉ người, làm tân ngữ (thường sau giới từ: to whom)\n- **which**: chỉ vật · **that**: người/vật (không dùng sau dấu phẩy hay giới từ)\n- **whose + N**: sở hữu (the client **whose** order…)\n- **where** (nơi chốn), **when** (thời gian)',
        ex: [['Candidates who have experience will be preferred.', 'who + V'], ['The company whose logo is blue…', 'whose + danh từ']] },
      { h: 'Rút gọn mệnh đề quan hệ', body: '- Chủ động → **V-ing**: employees **working** late (= who work)\n- Bị động → **V3**: the report **submitted** yesterday (= which was submitted)' },
    ],
    quiz: [
      { q: 'Applicants ------- résumés are selected will be contacted.', options: ['who', 'whose', 'which', 'whom'], answer: 1, explain: 'Theo sau là danh từ "résumés" → sở hữu "whose".' },
      { q: 'The printer ------- was repaired last week is broken again.', options: ['who', 'which', 'whose', 'where'], answer: 1, explain: 'Chỉ vật, làm chủ ngữ → "which".' },
      { q: 'Documents ------- after the deadline will not be accepted.', options: ['submit', 'submitting', 'submitted', 'submits'], answer: 2, explain: 'Rút gọn bị động: tài liệu "được nộp" → V3.' },
      { q: 'This is the hotel ------- the conference will be held.', options: ['which', 'when', 'where', 'who'], answer: 2, explain: 'Nơi chốn → "where".' },
    ],
  },
  {
    id: 'g9', track: 'grammar', title: 'So sánh hơn, so sánh nhất, so sánh bằng', minutes: 10,
    summary: 'Nhìn từ khoá: than, the, as…as, of all.',
    sections: [
      { h: 'Công thức', body: '- **So sánh hơn:** adj-er / more + adj **than** (faster, more efficient than)\n- **So sánh nhất:** **the** adj-est / **the most** + adj (+ of / in / ever)\n- **So sánh bằng:** **as** + adj/adv + **as**\n- Nhấn mạnh so sánh hơn: **much, far, significantly, even** + so sánh hơn\n- Bất quy tắc: good → better → best; bad → worse → worst; many/much → more → most; little → less → least' },
    ],
    quiz: [
      { q: 'This model is ------- than the previous version.', options: ['light', 'lighter', 'lightest', 'more light'], answer: 1, explain: 'Có "than" → so sánh hơn "lighter".' },
      { q: 'It was the ------- successful product launch in our history.', options: ['more', 'most', 'much', 'very'], answer: 1, explain: '"the most + adj" — so sánh nhất.' },
      { q: 'The new process is ------- faster than the old one.', options: ['very', 'much', 'more', 'most'], answer: 1, explain: 'Nhấn mạnh so sánh hơn dùng "much".' },
      { q: 'Please reply as ------- as possible.', options: ['quick', 'quickly', 'quicker', 'quickest'], answer: 1, explain: 'Bổ nghĩa cho động từ "reply" → trạng từ trong "as…as".' },
    ],
  },
  {
    id: 'g10', track: 'grammar', title: 'To V hay V-ing sau động từ', minutes: 12,
    summary: 'Nhóm động từ đi với to V / V-ing ra thi rất đều. Học theo nhóm cho nhanh.',
    sections: [
      { h: 'Đi với TO V', body: 'agree, decide, plan, hope, expect, want, need, offer, promise, refuse, fail, afford, intend, aim · cấu trúc **ask / allow / encourage / require + O + to V**' },
      { h: 'Đi với V-ING', body: 'enjoy, avoid, consider, suggest, recommend, finish, mind, postpone, delay, keep, deny, involve · sau **giới từ** luôn là V-ing (interested in **learning**, look forward to **meeting**)' },
      { h: 'Bẫy "to" là giới từ', body: '- look forward **to** + V-ing · be used **to** + V-ing · be committed **to** + V-ing · object **to** + V-ing',
        ex: [['We look forward to working with you.', 'Không phải "to work"'], ['The manager decided to hire two more staff.', 'decide + to V']] },
    ],
    quiz: [
      { q: 'We are considering ------- a second office in Da Nang.', options: ['open', 'to open', 'opening', 'opened'], answer: 2, explain: '"consider + V-ing".' },
      { q: 'The company plans ------- its prices next year.', options: ['raise', 'to raise', 'raising', 'raised'], answer: 1, explain: '"plan + to V".' },
      { q: 'I look forward to ------- from you soon.', options: ['hear', 'hearing', 'heard', 'be heard'], answer: 1, explain: '"look forward to + V-ing".' },
      { q: 'Employees are required ------- safety training every year.', options: ['complete', 'completing', 'to complete', 'completed'], answer: 2, explain: '"be required to + V".' },
    ],
  },
  {
    id: 'g11', track: 'grammar', title: 'Câu điều kiện & giả định', minutes: 10,
    summary: 'Loại 1 xuất hiện nhiều nhất; loại 2–3 và đảo ngữ "Should" thỉnh thoảng gặp ở mức 650+.',
    sections: [
      { h: 'Ba loại câu điều kiện', table: [['Loại', 'Mệnh đề if', 'Mệnh đề chính'], ['1 (có thể xảy ra)', 'If + hiện tại đơn', 'will / can / please + V'], ['2 (không thật ở hiện tại)', 'If + quá khứ đơn', 'would + V'], ['3 (không thật ở quá khứ)', 'If + had V3', 'would have V3']] },
      { h: 'Đảo ngữ (mức 650+)', body: '- **Should** you have any questions, please call us. (= If you should have…)\n- **Had** we known, we would have changed the date. (= If we had known…)' },
    ],
    quiz: [
      { q: 'If the order ------- by noon, it will arrive tomorrow.', options: ['is placed', 'will be placed', 'placed', 'had placed'], answer: 0, explain: 'Loại 1: If + hiện tại đơn (bị động "is placed").' },
      { q: '------- you need further information, please contact our office.', options: ['Should', 'Would', 'Had', 'Unless'], answer: 0, explain: 'Đảo ngữ loại 1: Should + S + V.' },
      { q: 'If we had more staff, we ------- open on Sundays.', options: ['will', 'would', 'would have', 'had'], answer: 1, explain: 'Loại 2: If + quá khứ → would + V.' },
      { q: 'If she had left earlier, she ------- the train.', options: ['would catch', 'will catch', 'would have caught', 'caught'], answer: 2, explain: 'Loại 3 → would have + V3.' },
    ],
  },
  {
    id: 'g12', track: 'grammar', title: 'Từ vựng Part 5: collocation & từ dễ nhầm', minutes: 15,
    summary: 'Ở mức 650+, nhiều câu Part 5 hỏi nghĩa từ. Học theo cụm (collocation) thay vì từ đơn.',
    sections: [
      { h: 'Collocation hay gặp', body: '- **meet** a deadline / requirements · **make** a decision / a reservation / an effort\n- **conduct** a survey / research · **submit** an application / a report\n- **place** an order · **launch** a product · **raise** funds / prices\n- **attend** a meeting · **reach** an agreement · **take** effect / place' },
      { h: 'Cặp từ dễ nhầm', table: [['Từ', 'Nghĩa', 'Ví dụ'], ['affect / effect', 'ảnh hưởng (V) / tác động (N)', 'The rain affected sales.'], ['rise / raise', 'tăng (nội) / nâng (ngoại)', 'Prices rose. / They raised prices.'], ['lend / borrow', 'cho mượn / mượn', 'Can you lend me a pen?'], ['remind / remember', 'nhắc / nhớ', 'Remind me to call him.'], ['expect / expert', 'mong đợi / chuyên gia', '—']] },
    ],
    quiz: [
      { q: 'Our team worked overtime to ------- the deadline.', options: ['meet', 'make', 'do', 'take'], answer: 0, explain: '"meet the deadline".' },
      { q: 'The firm will ------- a customer survey next month.', options: ['conduct', 'attend', 'reach', 'occur'], answer: 0, explain: '"conduct a survey".' },
      { q: 'Fuel prices have ------- sharply this year.', options: ['raised', 'risen', 'arisen', 'raising'], answer: 1, explain: 'Không có tân ngữ → "rise" (nội động từ), hoàn thành: risen.' },
      { q: 'The new law will take ------- on January 1.', options: ['effect', 'affect', 'place', 'part'], answer: 0, explain: '"take effect" = có hiệu lực.' },
    ],
  },
  // ===================== CHIẾN THUẬT =====================
  {
    id: 's1', track: 'strategy', title: 'Part 1 – Mô tả tranh: loại trừ thông minh', minutes: 10, examPart: 'P1',
    summary: '6 câu dễ lấy điểm nhất bài thi. Mục tiêu: 5–6/6.',
    sections: [
      { h: 'Trước khi nghe (3 giây)', body: '- Nhìn tranh và tự hỏi: **Ai? Đang làm gì? Đồ vật ở đâu?**\n- Tranh có người → tập trung vào **hành động** (V-ing).\n- Tranh không có người → tập trung vào **vị trí, trạng thái** (has been placed, is lined up).' },
      { h: 'Bẫy thường gặp', body: '- **Đúng danh từ nhưng sai động từ** (có cây nhưng không ai trồng cây).\n- **"is being + V3"** khi tranh không có người làm việc đó → thường sai.\n- **Từ đồng âm / gần âm**: copy – coffee, walk – work.\n- Câu đúng thường dùng **từ khái quát**: "equipment", "items", "some people".' },
    ],
    quiz: [
      { q: 'Trong tranh chỉ có những chiếc ghế xếp quanh bàn, không có người. Câu nào nhiều khả năng ĐÚNG?', options: ['Chairs are being arranged.', 'Some chairs have been placed around a table.', 'A man is moving a chair.', 'People are sitting at a table.'], answer: 1, explain: 'Không có người → dùng câu trạng thái "have been placed".' },
      { q: 'Bẫy nào phổ biến nhất ở Part 1?', options: ['Câu quá dài', 'Đúng đồ vật nhưng sai hành động', 'Dùng thì tương lai', 'Câu có số liệu'], answer: 1, explain: 'Đề hay giữ danh từ có trong tranh nhưng gắn với hành động sai.' },
      { q: 'Một người phụ nữ đang đọc tài liệu cạnh máy photocopy. Câu nào sai?', options: ['She is looking at some papers.', 'She is standing near a machine.', 'She is making a copy of a document.', 'She is holding some documents.'], answer: 2, explain: '"making a copy" là hành động không diễn ra, dù có máy photocopy.' },
    ],
  },
  {
    id: 's2', track: 'strategy', title: 'Part 2 – Hỏi đáp: nghe từ để hỏi & bẫy âm', minutes: 15, examPart: 'P2',
    summary: '25 câu, không có gì in trên đề. Bí quyết: nghe thật kỹ 2–3 từ đầu tiên.',
    sections: [
      { h: 'Ba bước', body: '- **Bắt từ để hỏi**: What / Where / When / Who / Why / How / Which, hoặc trợ động từ (Do, Have, Will, Should…).\n- **Loại ngay**: trả lời Yes/No cho câu hỏi Wh-; đáp án **lặp lại từ** hoặc **gần âm** với câu hỏi.\n- **Ưu tiên câu trả lời gián tiếp**: "I\'ll check", "Ask Ms. Kim", "It hasn\'t been decided yet" thường là đáp án đúng.' },
      { h: 'Các dạng đặc biệt', body: '- **Why don\'t we / Would you like / Could you** = lời đề nghị, không phải câu hỏi lý do.\n- **Câu trần thuật** (The printer is broken.) → đáp bằng phản ứng / giải pháp.\n- **Câu hỏi lựa chọn** (A or B?) → chọn A, B, "either", "neither", hoặc phương án thứ 3.' },
    ],
    quiz: [
      { q: '"Where is the training session being held?" — chọn đáp án đúng nhất:', options: ['At ten o\'clock.', 'In the main conference room.', 'Yes, it was helpful.'], answer: 1, explain: 'Where → nơi chốn.' },
      { q: '"Why don\'t we order lunch for the meeting?"', options: ['Because I was hungry.', 'That sounds like a good idea.', 'A sandwich and salad.'], answer: 1, explain: '"Why don\'t we" là lời đề nghị → đáp lại bằng đồng ý/từ chối.' },
      { q: '"Who\'s going to lead the new project?"', options: ['It hasn\'t been decided yet.', 'A project proposal.', 'Yes, he is.'], answer: 0, explain: 'Trả lời gián tiếp: chưa quyết định.' },
    ],
  },
  {
    id: 's3', track: 'strategy', title: 'Part 3 – Hội thoại: đọc trước câu hỏi', minutes: 15, examPart: 'P3',
    summary: 'Kỹ năng quan trọng nhất: đọc trước 3 câu hỏi trong lúc máy đọc hướng dẫn / câu hỏi cũ.',
    sections: [
      { h: 'Quy trình', body: '- Trong lúc chờ: **đọc lướt 3 câu hỏi** (bỏ qua đáp án nếu không kịp), gạch chân từ khoá: who, where, what problem, what will… do next.\n- Thông tin xuất hiện **theo thứ tự câu hỏi**: câu 1 ở đầu bài, câu 3 ở cuối.\n- Nghe đến đâu **chọn ngay** đến đó. Đừng đợi hết bài.\n- Đáp án đúng thường là **diễn đạt lại** (paraphrase): "bring a photo ID" → "a form of identification".' },
      { h: 'Câu hỏi hình (graphic) & câu hàm ý', body: '- **Look at the graphic**: thông tin bạn nghe được ≠ thông tin trong đáp án. Ví dụ nghe số lượng, đáp án là giá → phải tra bảng.\n- **What does the man mean when he says "…"?**: hiểu ngữ cảnh trước và sau câu đó, đừng hiểu theo nghĩa đen.' },
    ],
    quiz: [
      { q: 'Thông tin cho câu hỏi thứ 3 trong một bài Part 3 thường nằm ở đâu?', options: ['Đầu bài', 'Giữa bài', 'Cuối bài', 'Bất kỳ đâu'], answer: 2, explain: 'Thứ tự thông tin thường trùng thứ tự câu hỏi.' },
      { q: 'Người nói: "Please bring a copy of your passport." Đáp án đúng nhiều khả năng là:', options: ['A passport photo', 'A form of identification', 'A travel itinerary', 'A boarding pass'], answer: 1, explain: 'Paraphrase: passport → giấy tờ tùy thân.' },
      { q: 'Với câu "Look at the graphic", bạn nên:', options: ['Chọn đáp án có từ vừa nghe', 'Dùng thông tin nghe được để tra bảng, rồi chọn thông tin tương ứng', 'Bỏ qua câu này', 'Chọn số lớn nhất'], answer: 1, explain: 'Đáp án thường là cột/hàng khác với thông tin được đọc to.' },
    ],
  },
  {
    id: 's4', track: 'strategy', title: 'Part 4 – Bài nói: nhận diện loại bài', minutes: 12, examPart: 'P4',
    summary: 'Mỗi loại bài (tin nhắn thoại, thông báo, quảng cáo, tin thời tiết…) có cấu trúc cố định.',
    sections: [
      { h: 'Cấu trúc theo loại bài', table: [['Loại bài', 'Câu hỏi hay gặp'], ['Telephone message', 'Ai gọi? Lý do gọi? Người nghe cần làm gì?'], ['Announcement', 'Ở đâu? Thay đổi gì? Người nghe được yêu cầu làm gì?'], ['Advertisement', 'Quảng cáo gì? Ưu đãi? Làm sao để nhận ưu đãi?'], ['Radio / news', 'Chủ đề? Nguyên nhân? Nghe gì tiếp theo?'], ['Talk / tour / speech', 'Người nghe là ai? Người nói là ai? Sắp diễn ra gì?']] },
      { h: 'Mẹo', body: '- Câu **"Questions … refer to the following ___"** cho biết loại bài, nghe kỹ từ này.\n- Câu hỏi cuối thường là **What will … do next / What are listeners asked to do** → nằm ở **cuối bài**, nghe cụm "Please…", "Make sure…", "Don\'t forget…".' },
    ],
    quiz: [
      { q: 'Câu "What are listeners asked to do?" thường có đáp án ở:', options: ['Câu đầu tiên', 'Phần cuối bài, sau "Please…"', 'Tên người nói', 'Không có trong bài'], answer: 1, explain: 'Lời yêu cầu thường ở cuối bài.' },
      { q: '"Hi, this message is for Ms. Park…" là loại bài:', options: ['Advertisement', 'Telephone message', 'Radio broadcast', 'Tour'], answer: 1, explain: 'Tin nhắn thoại.' },
      { q: 'Trong quảng cáo, câu hỏi nào gần như luôn xuất hiện?', options: ['Thời tiết', 'Ưu đãi / cách nhận ưu đãi', 'Tên phóng viên', 'Lịch tàu'], answer: 1, explain: 'Quảng cáo luôn có ưu đãi (discount, free…).' },
    ],
  },
  {
    id: 's5', track: 'strategy', title: 'Part 5 – Điền câu: 10 phút cho 30 câu', minutes: 12, examPart: 'P5',
    summary: 'Muốn đủ thời gian cho Part 7, Part 5 phải xong trong khoảng 10 phút.',
    sections: [
      { h: 'Phân loại câu hỏi trong 2 giây', body: '- **4 đáp án cùng gốc** (decide/decision/decisive…) → câu **từ loại**: chỉ nhìn quanh chỗ trống.\n- **4 đáp án là đại từ** → nhìn vị trí.\n- **4 động từ khác thì / dạng** → tìm dấu hiệu thời gian, chủ/bị động.\n- **4 giới từ / liên từ** → xem sau chỗ trống là mệnh đề hay danh từ.\n- **4 từ khác nghĩa** → câu **từ vựng**: đọc cả câu, ưu tiên collocation.' },
      { h: 'Kỷ luật thời gian', body: '- Câu nào **quá 30 giây** → chọn đáp án hợp lý nhất, đánh dấu, đi tiếp.\n- Không để trống câu nào. TOEIC **không trừ điểm** câu sai.' },
    ],
    quiz: [
      { q: 'Bốn đáp án: "effective / effectively / effect / effectiveness" là dạng câu:', options: ['Từ vựng', 'Từ loại', 'Thì', 'Giới từ'], answer: 1, explain: 'Cùng gốc khác từ loại.' },
      { q: 'Thời gian lý tưởng cho Part 5 là:', options: ['5 phút', 'Khoảng 10 phút', '25 phút', '40 phút'], answer: 1, explain: 'Để dành ~55 phút cho Part 7.' },
      { q: 'Câu không chắc chắn bạn nên:', options: ['Bỏ trống', 'Chọn đáp án hợp lý nhất rồi đi tiếp', 'Dành 2 phút suy nghĩ', 'Chọn luôn đáp án C'], answer: 1, explain: 'Không trừ điểm sai, đừng mất thời gian.' },
    ],
  },
  {
    id: 's6', track: 'strategy', title: 'Part 6 – Điền đoạn văn & câu chèn', minutes: 12, examPart: 'P6',
    summary: '4 đoạn × 4 câu. Khác Part 5 ở chỗ cần ngữ cảnh: thì, đại từ, từ nối phụ thuộc câu trước/sau.',
    sections: [
      { h: 'Cách làm', body: '- **Đọc từ đầu đoạn**, không nhảy thẳng vào chỗ trống: thì và chủ ngữ thường được xác định ở câu trước.\n- Câu hỏi **từ nối** (However/Therefore…) → xác định quan hệ giữa câu trước và câu sau.\n- Câu **chèn cả câu**: câu đúng phải **nối được cả hai đầu**, có từ tham chiếu (this, these, such, the …) khớp với câu trước, và dẫn được sang câu sau.' },
    ],
    quiz: [
      { q: 'Câu chèn đúng trong Part 6 thường:', options: ['Có từ dài nhất', 'Liên kết với cả câu trước và câu sau', 'Nhắc lại tiêu đề', 'Luôn bắt đầu bằng "However"'], answer: 1, explain: 'Phải mạch lạc với ngữ cảnh hai bên.' },
      { q: 'Email viết: "The meeting ___ (moved) to Friday. Please update your calendar." Dạng đúng:', options: ['has been moved', 'moves', 'is moving', 'will move'], answer: 0, explain: 'Thông báo thay đổi đã xảy ra → hiện tại hoàn thành bị động.' },
      { q: 'Muốn xác định thì cho chỗ trống ở Part 6, bạn nên:', options: ['Chỉ đọc câu có chỗ trống', 'Đọc ngày gửi thư và các câu xung quanh', 'Chọn thì hiện tại', 'Nhìn tiêu đề'], answer: 1, explain: 'Ngày tháng và ngữ cảnh quyết định thì.' },
    ],
  },
  {
    id: 's7', track: 'strategy', title: 'Part 7 – Đọc hiểu: scan, đoạn kép & đoạn ba', minutes: 18, examPart: 'P7',
    summary: '54 câu, khoảng 55 phút. Không đọc hết từng chữ, mà đọc câu hỏi trước rồi tìm thông tin (scan).',
    sections: [
      { h: 'Quy trình mỗi bài', body: '- Đọc **loại văn bản** và **tiêu đề** (email, quảng cáo, thông báo…).\n- Đọc **câu hỏi** → gạch từ khoá (tên riêng, số, ngày) → **scan** tìm trong bài.\n- Câu hỏi **mục đích** (Why was the e-mail written?) → đáp án ở **đầu bài**.\n- Câu **NOT true / NOT mentioned** → loại 3 đáp án có trong bài.\n- Câu **từ đồng nghĩa** ("closest in meaning to") → thay vào câu, xem có hợp nghĩa không.' },
      { h: 'Đoạn kép / đoạn ba', body: '- Luôn có **1–2 câu cần nối thông tin** giữa các văn bản (ví dụ: giá ở bảng + giảm giá ở email).\n- Dấu hiệu: câu hỏi có **"most likely", "suggested", "indicated"** hoặc nhắc đến nhân vật/ngày ở văn bản khác.\n- **Phân bổ:** đoạn đơn ~1 phút/câu; đoạn kép, ba ~1,2 phút/câu.' },
    ],
    quiz: [
      { q: 'Câu "What is the purpose of the letter?" thường có đáp án ở:', options: ['Đoạn cuối', 'Đầu thư', 'Chữ ký', 'Tiêu đề phụ'], answer: 1, explain: 'Mục đích thường nêu ngay đầu.' },
      { q: 'Với câu NOT mentioned, chiến thuật tốt là:', options: ['Chọn đáp án dài nhất', 'Tìm và loại 3 đáp án có trong bài', 'Đọc lại toàn bài 2 lần', 'Chọn đáp án đầu tiên'], answer: 1, explain: 'Loại trừ là cách nhanh và chắc nhất.' },
      { q: 'Ở bài đoạn ba, câu hỏi về giá cuối cùng khách phải trả thường cần:', options: ['Chỉ đọc văn bản 1', 'Nối thông tin từ 2 văn bản trở lên', 'Đoán', 'Đọc tiêu đề'], answer: 1, explain: 'Câu hỏi nối thông tin là đặc trưng của đoạn kép/ba.' },
    ],
  },
]

// Rải đều vị trí đáp án đúng (A/B/C/D) để không đoán theo thói quen
let k = 0
for (const l of LESSONS) for (const q of l.quiz) {
  const target = [2, 0, 3, 1, 1, 3, 0, 2][k++ % 8] % q.options.length
  const correct = q.options[q.answer]
  const rest = q.options.filter((_, i) => i !== q.answer)
  rest.splice(target, 0, correct)
  q.options = rest
  q.answer = target
}

export const lessonById = (id) => LESSONS.find((l) => l.id === id)
