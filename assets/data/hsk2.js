/* =========================================================
   HSK 2 — 300 từ · Giao tiếp hằng ngày
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[2] = {
  passages: {
    p1: {
      zh: '上个星期，我和朋友去爬山。早上七点我们就出发了。山不太高，但是我们爬了三个小时才到山顶。山上的风景非常漂亮，我们拍了很多照片。',
      py: 'Shàng ge xīngqī, wǒ hé péngyou qù páshān. Zǎoshang qī diǎn wǒmen jiù chūfā le. Shān bú tài gāo, dànshì wǒmen pá le sān ge xiǎoshí cái dào shāndǐng. Shān shàng de fēngjǐng fēicháng piàoliang, wǒmen pāi le hěn duō zhàopiàn.'
    },
    p2: {
      zh: '我叫李华，在北京工作。我每天早上坐地铁去公司，路上要花四十分钟。下班以后，我常常去健身房运动，或者和朋友一起吃饭。周末我喜欢在家看书、听音乐。',
      py: 'Wǒ jiào Lǐ Huá, zài Běijīng gōngzuò. Wǒ měitiān zǎoshang zuò dìtiě qù gōngsī, lùshang yào huā sìshí fēnzhōng. Xiàbān yǐhòu, wǒ chángcháng qù jiànshēnfáng yùndòng, huòzhě hé péngyou yìqǐ chīfàn. Zhōumò wǒ xǐhuan zài jiā kànshū, tīng yīnyuè.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '明天会下雨，你别忘了带伞。', q: 'Người nói nhắc điều gì?',
          o: ['Ngày mai trời mưa, nhớ mang ô.', 'Ngày mai trời nắng, nhớ đội mũ.', 'Hôm nay mưa to, đừng ra ngoài.', 'Ngày mai lạnh, mặc thêm áo.'],
          k: 0, e: '会下雨 = trời sẽ mưa; 别忘了带伞 = đừng quên mang ô.' },
        { t: 'listen', a: '请问，去银行怎么走？', q: 'Người nói đang hỏi gì?',
          o: ['Hỏi đường đến ngân hàng.', 'Hỏi giá tiền ở ngân hàng.', 'Hỏi giờ mở cửa ngân hàng.', 'Hỏi tên nhân viên ngân hàng.'],
          k: 0, e: '怎么走 = đi như thế nào (hỏi đường).' },
        { t: 'listen', a: '这件衣服有点儿贵，能便宜点儿吗？', q: 'Người nói muốn gì?',
          o: ['Muốn mặc cả cho rẻ hơn.', 'Muốn thử bộ quần áo khác.', 'Khen bộ quần áo đẹp.', 'Hỏi quần áo làm bằng gì.'],
          k: 0, e: '有点儿贵 = hơi đắt; 便宜点儿 = rẻ hơn một chút.' },
        { t: 'listen', a: '我已经吃过早饭了，谢谢。', q: 'Người nói đang ở tình trạng nào?',
          o: ['Đã ăn sáng rồi.', 'Chưa ăn sáng.', 'Muốn ăn sáng.', 'Đang ăn sáng.'],
          k: 0, e: '已经…了 = đã…rồi; 吃过 = đã ăn.' },
        { t: 'listen', a: '他每天早上六点起床，然后去跑步。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy dậy lúc 6 giờ sáng và đi chạy bộ.', 'Anh ấy chạy bộ lúc 6 giờ tối.', 'Anh ấy ngủ dậy muộn mỗi ngày.', 'Anh ấy thường đi bơi.'],
          k: 0, e: '早上六点起床 = dậy lúc 6 giờ sáng; 然后 = sau đó.' },
        { t: 'listen', a: '你觉得这个电影怎么样？', q: 'Người nói đang làm gì?',
          o: ['Hỏi ý kiến về bộ phim.', 'Hỏi giờ chiếu phim.', 'Hỏi giá vé phim.', 'Mời đi xem phim.'],
          k: 0, e: '觉得…怎么样 = thấy … thế nào (hỏi ý kiến).' },
        { t: 'listen', a: '我想订一张明天去北京的飞机票。', q: 'Người nói muốn làm gì?',
          o: ['Đặt vé máy bay đi Bắc Kinh.', 'Đặt phòng khách sạn ở Bắc Kinh.', 'Mua vé tàu đi Bắc Kinh.', 'Hỏi đường đến sân bay.'],
          k: 0, e: '订飞机票 = đặt vé máy bay.' },
        { t: 'listen', a: '请把窗户关上，我有点儿冷。', q: 'Người nói muốn gì?',
          o: ['Nhờ đóng cửa sổ vì thấy lạnh.', 'Nhờ mở cửa sổ cho mát.', 'Nhờ bật điều hòa.', 'Nhờ tắt đèn.'],
          k: 0, e: '把窗户关上 = đóng cửa sổ lại; 有点儿冷 = hơi lạnh.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">便宜</span>',
          o: ['piányi', 'piányí', 'biànyí', 'piànyi'], k: 0,
          e: '便宜 = piányi (rẻ). 便 ở đây đọc pián, 宜 đọc nhẹ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">知道</span>',
          o: ['zhīdao', 'zhīdào', 'zhìdao', 'zīdao'], k: 0,
          e: '知道 = zhīdao: 知 zhī (thanh 1) + 道 đọc nhẹ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">旅游</span>',
          o: ['lǚyóu', 'lǔyóu', 'lǚyòu', 'lǚyou'], k: 0,
          e: '旅游 = lǚyóu: 旅 lǚ (l + ü thanh 3) + 游 yóu (thanh 2).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “bận rộn”',
          o: ['忙', '忘', '快', '怕'], k: 0,
          e: '忙 máng = bận; 忘 wàng = quên; 快 kuài = nhanh; 怕 pà = sợ.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “nghỉ ngơi”',
          o: ['休息', '体息', '休自', '休想'], k: 0,
          e: '休息 xiūxi = nghỉ ngơi. Chú ý viết 休 (亻+ 木) chứ không phải 体.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “đắt”',
          o: ['贵', '责', '员', '费'], k: 0,
          e: '贵 guì = đắt; 责 zé = trách nhiệm; 员 yuán = nhân viên; 费 fèi = phí.' },
        { t: 'vocab', q: '因为下雨，我们___不去公园了。',
          o: ['所以', '但是', '还是', '因为'], k: 0,
          e: '因为…所以… = bởi vì… nên…' },
        { t: 'vocab', q: '他___上海来。',
          o: ['从', '在', '到', '对'], k: 0,
          e: '从 + địa điểm + 来 = đến từ: 他从上海来 = anh ấy đến từ Thượng Hải.' },
        { t: 'vocab', q: '请你___一下，他叫什么名字？',
          o: ['问', '说', '看', '找'], k: 0,
          e: '问一下 = hỏi một chút. 问 = hỏi.' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Hôm nay lạnh hơn hôm qua.”',
          o: ['今天比昨天冷。', '今天比昨天很冷。', '今天很冷比昨天。', '今天冷比昨天。'], k: 0,
          e: 'A 比 B + tính từ. Không dùng 很 trước tính từ trong câu so sánh.' },
        { t: 'grammar', q: 'Câu nào đúng: “Xin đặt sách lên bàn.”',
          o: ['请把书放在桌子上。', '请放把书在桌子上。', '请把放书在桌子上。', '请书把放在桌子上。'], k: 0,
          e: 'Câu 把: 把 + tân ngữ + động từ + 在 + nơi chốn.' },
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy chạy rất nhanh.”',
          o: ['他跑得很快。', '他跑的很快。', '他跑很快得。', '他得跑很快。'], k: 0,
          e: 'Bổ ngữ trình độ: động từ + 得 + tính từ. 跑得很快 = chạy rất nhanh.' },
        { t: 'grammar', q: 'Câu nào đúng: “Mẹ đang nấu cơm.”',
          o: ['妈妈正在做饭。', '妈妈正做饭在。', '妈妈在正在做饭。', '妈妈做饭正在。'], k: 0,
          e: '正在 + động từ = đang làm gì.' },
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy vừa nghe nhạc vừa làm bài tập.”',
          o: ['他一边听音乐，一边做作业。', '他一边听音乐，做作业一边。', '他听音乐一边一边做作业。', '他一边做作业听音乐。'], k: 0,
          e: '一边…一边… = vừa…vừa…, hai hành động diễn ra cùng lúc.' },
        { t: 'grammar', q: 'Điền từ: 我们___是学生。',
          o: ['都', '也', '还', '很'], k: 0,
          e: '都 = đều, đứng sau chủ ngữ số nhiều: 我们都是学生 = chúng tôi đều là học sinh.' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: 'Họ khởi hành lúc mấy giờ?',
          o: ['Bảy giờ sáng', 'Tám giờ sáng', 'Ba giờ chiều', 'Mười hai giờ trưa'], k: 0,
          e: '早上七点我们就出发了 = 7 giờ sáng chúng tôi đã xuất phát.' },
        { t: 'reading', p: '@p1', q: 'Họ leo núi mất bao lâu?',
          o: ['Ba tiếng', 'Hai tiếng', 'Một ngày', 'Nửa tiếng'], k: 0,
          e: '爬了三个小时才到山顶 = leo ba tiếng mới đến đỉnh.' },
        { t: 'reading', p: '@p1', q: 'Họ đã làm gì trên núi?',
          o: ['Chụp nhiều ảnh', 'Ăn trưa', 'Mua đồ', 'Ngủ một giấc'], k: 0,
          e: '我们拍了很多照片 = chúng tôi chụp rất nhiều ảnh.' },
        { t: 'reading', p: '@p2', q: 'Lý Hoa đi làm bằng gì?',
          o: ['Tàu điện ngầm', 'Xe buýt', 'Lái xe', 'Xe đạp'], k: 0,
          e: '坐地铁去公司 = đi tàu điện ngầm đến công ty.' },
        { t: 'reading', p: '@p2', q: 'Đi đường mất bao lâu?',
          o: ['Bốn mươi phút', 'Mười bốn phút', 'Nửa tiếng', 'Một tiếng'], k: 0,
          e: '路上要花四十分钟 = đi đường mất bốn mươi phút.' },
        { t: 'reading', p: '@p2', q: 'Cuối tuần anh ấy thích làm gì?',
          o: ['Ở nhà đọc sách, nghe nhạc', 'Đến công ty làm thêm', 'Đi phòng gym', 'Cùng bạn leo núi'], k: 0,
          e: '周末我喜欢在家看书、听音乐 = cuối tuần tôi thích ở nhà đọc sách, nghe nhạc.' }
      ]
    }
  }
};
