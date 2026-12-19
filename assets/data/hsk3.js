/* =========================================================
   HSK 3 — 600 từ · Sinh hoạt – học tập – công việc
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[3] = {
  passages: {
    p1: {
      zh: '王老师的女儿今年八岁，上小学二年级。她很喜欢画画，每天放学以后都要画一个小时。上个星期，她参加了学校的画画比赛，得到了一等奖。王老师非常高兴，把她的画挂在了客厅的墙上。',
      py: 'Wáng lǎoshī de nǚ’ér jīnnián bā suì, shàng xiǎoxué èr niánjí. Tā hěn xǐhuan huàhuà, měitiān fàngxué yǐhòu dōu yào huà yí ge xiǎoshí. Shàng ge xīngqī, tā cānjiā le xuéxiào de huàhuà bǐsài, dédào le yī děngjiǎng. Wáng lǎoshī fēicháng gāoxìng, bǎ tā de huà guà zài le kètīng de qiáng shàng.'
    },
    p2: {
      zh: '现在很多人喜欢在网上买东西，因为又方便又便宜。但是网上购物也有问题，比如看不到真正的东西，有时候颜色和照片不一样。所以我买衣服的时候，还是喜欢去商店试一试。',
      py: 'Xiànzài hěn duō rén xǐhuan zài wǎngshang mǎi dōngxi, yīnwèi yòu fāngbiàn yòu piányi. Dànshì wǎngshang gòuwù yě yǒu wèntí, bǐrú kàn bu dào zhēnzhèng de dōngxi, yǒu shíhou yánsè hé zhàopiàn bù yíyàng. Suǒyǐ wǒ mǎi yīfu de shíhou, háishi xǐhuan qù shāngdiàn shì yi shì.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '对不起，我来晚了，路上堵车了。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin lỗi vì đến muộn do tắc đường.', 'Xin lỗi vì quên mang tài liệu.', 'Xin lỗi vì đi nhầm đường.', 'Xin lỗi vì không tìm thấy nhà.'],
          k: 0, e: '来晚了 = đến muộn; 堵车 = tắc đường.' },
        { t: 'listen', a: '这个周末天气不错，我们去公园散步吧。', q: 'Người nói đang làm gì?',
          o: ['Rủ đi dạo công viên cuối tuần.', 'Rủ đi xem phim cuối tuần.', 'Nói cuối tuần trời mưa.', 'Nói công viên đóng cửa.'],
          k: 0, e: '天气不错 = thời tiết khá đẹp; 散步 = đi dạo; 吧 = rủ rê.' },
        { t: 'listen', a: '我已经习惯在北京的生活了，就是冬天有点儿冷。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Đã quen sống ở Bắc Kinh, chỉ là mùa đông hơi lạnh.', 'Không thích sống ở Bắc Kinh.', 'Mùa đông ở Bắc Kinh rất ấm.', 'Vừa chuyển đến Bắc Kinh.'],
          k: 0, e: '习惯…了 = đã quen; 就是 = chỉ là; 有点儿冷 = hơi lạnh.' },
        { t: 'listen', a: '他不但会说汉语，而且说得很流利。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy không chỉ biết tiếng Trung mà còn nói rất lưu loát.', 'Anh ấy chỉ nói được một chút tiếng Trung.', 'Anh ấy đang học tiếng Trung.', 'Anh ấy không biết tiếng Trung.'],
          k: 0, e: '不但…而且… = không chỉ… mà còn…; 流利 = lưu loát.' },
        { t: 'listen', a: '医生建议你多休息，少吃辣的。', q: 'Bác sĩ khuyên gì?',
          o: ['Nghỉ ngơi nhiều, ăn ít đồ cay.', 'Ăn nhiều đồ cay hơn.', 'Tập thể dục nhiều hơn.', 'Uống nhiều nước hơn.'],
          k: 0, e: '建议 = khuyên; 少吃辣的 = ăn ít đồ cay.' },
        { t: 'listen', a: '这个问题我们下午开会的时候再讨论吧。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Vấn đề này sẽ thảo luận vào cuộc họp chiều nay.', 'Vấn đề này đã được giải quyết.', 'Cuộc họp chiều nay bị hủy.', 'Chúng ta sẽ gặp nhau tối nay.'],
          k: 0, e: '开会的时候 = khi họp; 再讨论 = sẽ thảo luận sau.' },
        { t: 'listen', a: '我打算明年去中国留学，现在正在准备汉语考试。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Dự định năm sau du học Trung Quốc, đang ôn thi tiếng Trung.', 'Đã du học Trung Quốc năm ngoái.', 'Đang làm việc ở Trung Quốc.', 'Muốn đi du lịch Trung Quốc.'],
          k: 0, e: '打算 = dự định; 明年 = năm sau; 准备考试 = chuẩn bị thi.' },
        { t: 'listen', a: '这家饭馆的菜虽然有点儿贵，但是味道特别好。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Món ăn hơi đắt nhưng rất ngon.', 'Món ăn rẻ và rất ngon.', 'Nhà hàng này nấu không ngon.', 'Nhà hàng này rất đông khách.'],
          k: 0, e: '虽然…但是… = tuy… nhưng…; 味道 = hương vị.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">着急</span>',
          o: ['zháojí', 'zhāojí', 'zháojì', 'zhuójí'], k: 0,
          e: '着急 = zháojí (lo lắng, sốt ruột). 着 trong từ này đọc zháo.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">环境</span>',
          o: ['huánjìng', 'huǎnjìng', 'huánjǐng', 'wánjìng'], k: 0,
          e: '环境 = huánjìng: 环 huán (thanh 2) + 境 jìng (thanh 4).' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">迟到</span>',
          o: ['chídào', 'chídáo', 'cídào', 'zhídào'], k: 0,
          e: '迟到 = chídào (đến muộn). 迟 chí thanh 2, 到 dào thanh 4.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “thay đổi”',
          o: ['改变', '解变', '改便', '改边'], k: 0,
          e: '改变 gǎibiàn = thay đổi; 解 jiě, 便 biàn, 边 biān là các chữ khác.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “kinh nghiệm”',
          o: ['经验', '经检', '惊验', '经念'], k: 0,
          e: '经验 jīngyàn = kinh nghiệm. 检 jiǎn = kiểm tra; 惊 jīng = giật mình; 念 niàn = nhớ.' },
        { t: 'vocab', q: '除了汉语，他___会说英语。',
          o: ['还', '也', '都', '再'], k: 0,
          e: '除了…还… = ngoài… còn… (bổ sung thêm thông tin mới).' },
        { t: 'vocab', q: '请你在五分钟___完成这道题。',
          o: ['内', '外', '前', '后'], k: 0,
          e: '五分钟内 = trong vòng năm phút. 内 = bên trong, trong phạm vi.' },
        { t: 'vocab', q: '他___了三个小时才找到那家书店。',
          o: ['花', '用', '使', '拿'], k: 0,
          e: '花 + thời gian/tiền = dành ra, mất: 花了三个小时 = mất ba tiếng.' },
        { t: 'vocab', q: '这道题太难了，我___做不出来。',
          o: ['怎么', '什么', '怎样', '为什么'], k: 0,
          e: '怎么也…不… = dù thế nào cũng không…: 我怎么做不出来 = tôi làm mãi không ra.' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy đã làm xong bài tập.”',
          o: ['他把作业写完了。', '他写完了把作业。', '他把写完了作业。', '作业把他写完了。'], k: 0,
          e: 'Câu 把: 把 + tân ngữ + động từ + 完/好…: 把作业写完 = làm xong bài tập.' },
        { t: 'grammar', q: 'Câu nào đúng: “Xe đạp của tôi bị em trai đi mất rồi.”',
          o: ['我的自行车被弟弟骑走了。', '我的自行车把弟弟骑走了。', '弟弟被我的自行车骑走了。', '我的自行车被骑走了弟弟。'], k: 0,
          e: 'Câu 被: 受 sự tác động + 被 + người thực hiện + động từ + 走/了.' },
        { t: 'grammar', q: 'Câu nào đúng: “Tiếng Trung của anh ấy ngày càng nói tốt.”',
          o: ['他的汉语说得越来越好。', '他的汉语说得越好越来越。', '他的汉语越来越说得很好。', '他的汉语说得越来越好很。'], k: 0,
          e: '越来越 + tính từ = ngày càng…: 说得越来越好.' },
        { t: 'grammar', q: 'Điền từ: ___努力学习，才能通过考试。',
          o: ['只有', '只要', '因为', '虽然'], k: 0,
          e: '只有…才… = chỉ có… mới… (điều kiện duy nhất).' },
        { t: 'grammar', q: 'Điền từ: 如果明天不下雨，我们___去爬山。',
          o: ['就', '才', '也', '都'], k: 0,
          e: '如果…就… = nếu… thì…' },
        { t: 'grammar', q: 'Điền từ: ___英语以外，他还会说法语。',
          o: ['除了', '因为', '虽然', '如果'], k: 0,
          e: '除了…以外，还… = ngoài… ra, còn…' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: 'Con gái thầy Vương năm nay mấy tuổi?',
          o: ['Tám tuổi', 'Bảy tuổi', 'Chín tuổi', 'Mười tuổi'], k: 0,
          e: '王老师的女儿今年八岁 = con gái thầy Vương năm nay tám tuổi.' },
        { t: 'reading', p: '@p1', q: 'Mỗi ngày sau giờ học cô bé làm gì?',
          o: ['Vẽ tranh', 'Chơi đàn piano', 'Làm bài tập', 'Chạy bộ'], k: 0,
          e: '每天放学以后都要画一个小时 = mỗi ngày sau giờ học đều vẽ một tiếng.' },
        { t: 'reading', p: '@p1', q: 'Cô bé đạt giải gì trong cuộc thi?',
          o: ['Giải nhất', 'Giải nhì', 'Giải ba', 'Không đạt giải'], k: 0,
          e: '得到了一等奖 = đạt giải nhất.' },
        { t: 'reading', p: '@p2', q: 'Vì sao nhiều người thích mua sắm online?',
          o: ['Tiện lợi và rẻ', 'Được thử đồ', 'Chất lượng tốt hơn', 'Giao hàng rất chậm'], k: 0,
          e: '因为又方便又便宜 = vì vừa tiện vừa rẻ.' },
        { t: 'reading', p: '@p2', q: 'Mua sắm online có vấn đề gì?',
          o: ['Không nhìn thấy đồ thật', 'Giá quá đắt', 'Không thể thanh toán', 'Không có chăm sóc khách hàng'], k: 0,
          e: '看不到真正的东西 = không nhìn thấy đồ thật.' },
        { t: 'reading', p: '@p2', q: 'Khi mua quần áo, người nói thích làm gì?',
          o: ['Đến cửa hàng thử', 'Chỉ mua online', 'Nhờ bạn mua hộ', 'Không mua quần áo'], k: 0,
          e: '我买衣服的时候，还是喜欢去商店试一试 = khi mua quần áo tôi vẫn thích đến cửa hàng thử.' }
      ]
    }
  }
};
