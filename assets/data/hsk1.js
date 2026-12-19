/* =========================================================
   HSK 1 — 150 từ · Nhập môn
   Schema: t=type, q=prompt, o=options, k=answer index, e=explanation,
           a=audio text, p=passage, pp=passage pinyin, m=manual, sample=bài mẫu
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[1] = {
  passages: {
    p1: {
      zh: '我叫王小雨，我是中国人。我家有四口人：爸爸、妈妈、哥哥和我。我爸爸是老师，我妈妈是医生。我哥哥今年二十岁，他是大学生。',
      py: 'Wǒ jiào Wáng Xiǎoyǔ, wǒ shì Zhōngguó rén. Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ. Wǒ bàba shì lǎoshī, wǒ māma shì yīshēng. Wǒ gēge jīnnián èrshí suì, tā shì dàxuéshēng.'
    },
    p2: {
      zh: '今天星期天，天气很好。我和朋友去商店买东西。我买了一个苹果，他买了两本书。下午我们回家吃饭。',
      py: 'Jīntiān xīngqītiān, tiānqì hěn hǎo. Wǒ hé péngyou qù shāngdiàn mǎi dōngxi. Wǒ mǎi le yí ge píngguǒ, tā mǎi le liǎng běn shū. Xiàwǔ wǒmen huí jiā chīfàn.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '你好！我叫王明。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy tên là Vương Minh.', 'Anh ấy là giáo viên.', 'Anh ấy đến từ Trung Quốc.', 'Anh ấy hai mươi lăm tuổi.'],
          k: 0, e: '我叫王明 = Tôi tên là Vương Minh. 叫 dùng để giới thiệu tên.' },
        { t: 'listen', a: '今天星期天，天气很好。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Hôm nay chủ nhật, thời tiết đẹp.', 'Hôm nay thứ bảy, trời mưa.', 'Ngày mai là chủ nhật.', 'Hôm nay trời rất lạnh.'],
          k: 0, e: '星期天 = chủ nhật; 天气很好 = thời tiết rất đẹp.' },
        { t: 'listen', a: '苹果多少钱一斤？', q: 'Nghe và chọn nội dung đúng.',
          o: ['Táo bao nhiêu tiền một cân?', 'Bạn có thích ăn táo không?', 'Táo này rất ngon.', 'Tôi muốn mua hai cân táo.'],
          k: 0, e: '多少钱 = bao nhiêu tiền; 一斤 = một cân (500g).' },
        { t: 'listen', a: '对不起，我不知道。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin lỗi, tôi không biết.', 'Không sao, tôi biết.', 'Xin lỗi, tôi đến muộn.', 'Cảm ơn, tôi hiểu rồi.'],
          k: 0, e: '对不起 = xin lỗi; 不知道 = không biết.' },
        { t: 'listen', a: '请再说一遍，好吗？', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin hãy nói lại một lần nữa.', 'Bạn nói rất đúng.', 'Tôi không hiểu tiếng Trung.', 'Chúng ta đi thôi.'],
          k: 0, e: '再说一遍 = nói lại một lần nữa; 好吗？= được không?' },
        { t: 'listen', a: '我爸爸是医生，我妈妈是老师。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Bố là bác sĩ, mẹ là giáo viên.', 'Bố là giáo viên, mẹ là bác sĩ.', 'Bố mẹ đều là bác sĩ.', 'Bố mẹ đều là giáo viên.'],
          k: 0, e: '医生 = bác sĩ; 老师 = giáo viên.' },
        { t: 'listen', a: '我们下午三点在学校见。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Chúng ta gặp nhau ở trường lúc 3 giờ chiều.', 'Chúng ta học ở trường lúc 3 giờ.', 'Trường học đóng cửa lúc 3 giờ.', 'Buổi chiều tôi ở nhà.'],
          k: 0, e: '下午三点 = 3 giờ chiều; 在学校见 = gặp ở trường.' },
        { t: 'listen', a: '他会说汉语，也会说英语。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy biết nói tiếng Trung và tiếng Anh.', 'Anh ấy chỉ biết tiếng Trung.', 'Anh ấy đang học tiếng Anh.', 'Anh ấy không biết tiếng Trung.'],
          k: 0, e: '会 = biết (kỹ năng); 也 = cũng.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">你好</span>',
          o: ['nǐ hǎo', 'nǐ hào', 'ní hǎo', 'nì hǎo'], k: 0,
          e: '你好 đọc là nǐ hǎo: 你 thanh 3 + 好 thanh 3. Hai thanh 3 liền nhau, âm đầu đọc gần thanh 2.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">谢谢</span>',
          o: ['xiè xie', 'xiē xiē', 'xiè xiē', 'xiě xie'], k: 0,
          e: '谢谢 = xiè xie. Âm tiết thứ hai đọc nhẹ (thanh nhẹ), không đọc thanh 4 đầy đủ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">汉语</span>',
          o: ['Hànyǔ', 'Hànyù', 'Hānyǔ', 'Hànyou'], k: 0,
          e: '汉语 = Hànyǔ: 汉 hàn (thanh 4) + 语 yǔ (thanh 3).' },
        { t: 'hanzi', q: 'Từ nào có nghĩa là “nước”?',
          o: ['水', '木', '火', '土'], k: 0,
          e: '水 shuǐ = nước; 木 mù = gỗ; 火 huǒ = lửa; 土 tǔ = đất.' },
        { t: 'hanzi', q: 'Chọn chữ Hán đúng cho số “ba”',
          o: ['三', '二', '四', '五'], k: 0,
          e: '三 sān = 3; 二 èr = 2; 四 sì = 4; 五 wǔ = 5.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “mẹ”',
          o: ['妈妈', '爸爸', '哥哥', '姐姐'], k: 0,
          e: '妈妈 māma = mẹ; 爸爸 bàba = bố; 哥哥 gēge = anh trai; 姐姐 jiějie = chị gái.' },
        { t: 'vocab', q: '我___中国人。', o: ['是', '有', '在', '叫'], k: 0,
          e: 'Câu “A 是 B” dùng 是 để giới thiệu: 我是中国人 = Tôi là người Trung Quốc.' },
        { t: 'vocab', q: '他___一本书。', o: ['有', '是', '在', '很'], k: 0,
          e: '有 = có: 他有一本书 = Anh ấy có một quyển sách.' },
        { t: 'vocab', q: '你___哪儿？', o: ['在', '是', '有', '叫'], k: 0,
          e: '在 + địa điểm dùng để hỏi/vị trí: 你在哪儿？= Bạn ở đâu?' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Sắp xếp thành câu đúng: “Tôi ăn cơm.”',
          o: ['我吃饭。', '我饭吃。', '饭吃我。', '吃饭我。'], k: 0,
          e: 'Trật tự cơ bản: Chủ ngữ + Động từ + Tân ngữ → 我 + 吃 + 饭.' },
        { t: 'grammar', q: 'Câu nào đúng để hỏi “Bạn tên là gì?”',
          o: ['你叫什么名字？', '你名字叫什么？', '叫什么你名字？', '你叫名字什么？'], k: 0,
          e: 'Cấu trúc: 你 + 叫 + 什么名字？' },
        { t: 'grammar', q: 'Chọn lượng từ đúng: 一___书',
          o: ['本', '个', '只', '张'], k: 0,
          e: '书 dùng lượng từ 本: 一本书 = một quyển sách. 只 dùng cho động vật, 张 cho vật mỏng phẳng.' },
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy là bạn của tôi.”',
          o: ['他是我的朋友。', '他是我朋友是。', '他是朋友我的。', '我的朋友是他吗。'], k: 0,
          e: 'Sở hữu: 我 + 的 + 朋友 = bạn của tôi.' },
        { t: 'grammar', q: 'Điền từ: 今天___热。',
          o: ['很', '是', '在', '的'], k: 0,
          e: 'Tính từ làm vị ngữ thường có 很: 今天很热 = Hôm nay rất nóng.' },
        { t: 'grammar', q: 'Câu phủ định đúng của “我是老师” là:',
          o: ['我不是老师。', '我不老师是。', '我没是老师。', '我是老师不。'], k: 0,
          e: 'Phủ định 是 bằng 不是: 我不是老师 = Tôi không phải giáo viên.' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: '小雨是哪国人？',
          o: ['Trung Quốc', 'Mỹ', 'Anh', 'Nhật Bản'], k: 0,
          e: 'Câu đầu: 我是中国人 → cô ấy là người Trung Quốc.' },
        { t: 'reading', p: '@p1', q: 'Nhà cô ấy có mấy người?',
          o: ['Bốn người', 'Ba người', 'Năm người', 'Hai người'], k: 0,
          e: '我家有四口人 = nhà tôi có bốn người.' },
        { t: 'reading', p: '@p1', q: 'Mẹ cô ấy làm nghề gì?',
          o: ['Bác sĩ', 'Giáo viên', 'Học sinh', 'Nông dân'], k: 0,
          e: '我妈妈是医生 = mẹ tôi là bác sĩ.' },
        { t: 'reading', p: '@p2', q: 'Hôm nay là thứ mấy?',
          o: ['Chủ nhật', 'Thứ bảy', 'Thứ hai', 'Thứ sáu'], k: 0,
          e: '今天星期天 = hôm nay là chủ nhật.' },
        { t: 'reading', p: '@p2', q: 'Họ đến đâu để mua đồ?',
          o: ['Cửa hàng', 'Trường học', 'Bệnh viện', 'Nhà hàng'], k: 0,
          e: '去商店买东西 = đến cửa hàng mua đồ.' },
        { t: 'reading', p: '@p2', q: 'Anh ấy đã mua gì?',
          o: ['Hai quyển sách', 'Một quả táo', 'Hai quả táo', 'Một quyển sách'], k: 0,
          e: '他买了两本书 = anh ấy mua hai quyển sách. (Người nói mua một quả táo.)' }
      ]
    }
  }
};
