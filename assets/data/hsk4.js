/* =========================================================
   HSK 4 — 1200 từ · Thảo luận xã hội & bày tỏ quan điểm
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[4] = {
  passages: {
    p1: {
      zh: '很多人觉得早起很难，其实只要养成习惯，早起并不像想象中那么痛苦。研究表明，早上人的注意力最集中，适合做需要思考的工作。此外，早起还能让人有更多时间吃早饭、锻炼身体。当然，早起的前提是晚上要早睡。',
      py: 'Hěn duō rén juéde zǎoqǐ hěn nán, qíshí zhǐyào yǎngchéng xíguàn, zǎoqǐ bìng bú xiàng xiǎngxiàng zhōng nàme tòngkǔ. Yánjiū biǎomíng, zǎoshang rén de zhùyìlì zuì jízhōng, shìhé zuò xūyào sīkǎo de gōngzuò. Cǐwài, zǎoqǐ hái néng ràng rén yǒu gèng duō shíjiān chī zǎofàn, duànliàn shēntǐ. Dāngrán, zǎoqǐ de qiántí shì wǎnshang yào zǎoshuì.'
    },
    p2: {
      zh: '上个月，我搬到了一个新小区。这里离地铁站很近，走路只要五分钟，周围还有超市和医院，生活很方便。唯一的问题是附近在修路，白天有点儿吵。不过听说下个月就修完了。',
      py: 'Shàng ge yuè, wǒ bān dào le yí ge xīn xiǎoqū. Zhèlǐ lí dìtiězhàn hěn jìn, zǒulù zhǐyào wǔ fēnzhōng, zhōuwéi hái yǒu chāoshì hé yīyuàn, shēnghuó hěn fāngbiàn. Wéiyī de wèntí shì fùjìn zài xiūlù, báitiān yǒudiǎnr chǎo. Búguò tīngshuō xià ge yuè jiù xiūwán le.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '这次考试你考得怎么样？听说题目挺难的。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Hỏi kết quả thi và nói đề khá khó.', 'Hỏi thời gian thi.', 'Khen đề thi dễ.', 'Rủ cùng ôn thi.'],
          k: 0, e: '考得怎么样 = thi thế nào; 挺难的 = khá khó.' },
        { t: 'listen', a: '我本来打算周末去旅游，可是临时有工作，只好取消了。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Định đi du lịch nhưng có việc đột xuất nên phải hủy.', 'Đã đi du lịch vào cuối tuần.', 'Muốn đi làm vào cuối tuần.', 'Đã đặt vé máy bay.'],
          k: 0, e: '本来打算 = vốn định; 临时 = đột xuất; 只好取消 = đành phải hủy.' },
        { t: 'listen', a: '你放心，这件事交给我，我一定按时完成。', q: 'Người nói thể hiện điều gì?',
          o: ['Hứa sẽ hoàn thành đúng hạn.', 'Từ chối nhận việc.', 'Nhờ người khác giúp.', 'Nói rằng sẽ trễ hạn.'],
          k: 0, e: '交给我 = giao cho tôi; 按时完成 = hoàn thành đúng hạn.' },
        { t: 'listen', a: '他虽然工作经验不多，但是学习能力很强。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Ít kinh nghiệm nhưng học hỏi nhanh.', 'Kinh nghiệm nhiều nhưng chậm hiểu.', 'Không có kinh nghiệm và không chịu học.', 'Đã nghỉ việc.'],
          k: 0, e: '虽然…但是… = tuy… nhưng…; 学习能力很强 = khả năng học hỏi rất tốt.' },
        { t: 'listen', a: '这家店的服务态度比以前好多了，价格也合理。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Dịch vụ tốt hơn trước, giá cả hợp lý.', 'Dịch vụ kém hơn trước.', 'Giá quá cao.', 'Nhân viên rất ít.'],
          k: 0, e: '比以前好多了 = tốt hơn nhiều so với trước; 合理 = hợp lý.' },
        { t: 'listen', a: '你最好提前半个小时到机场，以免耽误登机。', q: 'Người nói khuyên gì?',
          o: ['Nên đến sân bay sớm nửa tiếng để khỏi lỡ chuyến.', 'Nên đến sân bay muộn nửa tiếng.', 'Chuyến bay bị hoãn.', 'Sân bay đóng cửa.'],
          k: 0, e: '提前 = sớm hơn; 以免 = để khỏi; 耽误登机 = lỡ lên máy bay.' },
        { t: 'listen', a: '我们公司正在招聘一名会计，要求有三年以上工作经验。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Công ty tuyển kế toán, yêu cầu trên ba năm kinh nghiệm.', 'Công ty tuyển giáo viên.', 'Công ty đang sa thải nhân viên.', 'Công ty cần người mới tốt nghiệp.'],
          k: 0, e: '招聘 = tuyển dụng; 会计 = kế toán; 三年以上 = từ ba năm trở lên.' },
        { t: 'listen', a: '不好意思，我可能误会你的意思了，你能再解释一下吗？', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin lỗi vì hiểu nhầm, mong được giải thích lại.', 'Xin lỗi vì đến muộn.', 'Không hiểu tiếng Trung.', 'Không đồng ý với ý kiến.'],
          k: 0, e: '误会 = hiểu nhầm; 解释 = giải thích.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">商量</span>',
          o: ['shāngliang', 'shāngliáng', 'sāngliang', 'shàngliang'], k: 0,
          e: '商量 = shāngliang (bàn bạc). 量 đọc nhẹ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">差不多</span>',
          o: ['chàbuduō', 'chābuduō', 'chàbùduō', 'chábuduō'], k: 0,
          e: '差不多 = chàbuduō (gần bằng, xấp xỉ). 差 ở đây đọc chà (thanh 4).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “bảo vệ”',
          o: ['保护', '保户', '宝护', '保沪'], k: 0,
          e: '保护 bǎohù = bảo vệ. 护 có bộ 扌 (tay).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “đơn giản”',
          o: ['简单', '简単', '减单', '简但'], k: 0,
          e: '简单 jiǎndān = đơn giản.' },
        { t: 'vocab', q: '这件事情很重要，我们需要好好___一下。',
          o: ['商量', '商店', '数量', '上面'], k: 0,
          e: '商量一下 = bàn bạc một chút.' },
        { t: 'vocab', q: '他的___很丰富，去过很多国家。',
          o: ['经历', '经过', '经理', '经常'], k: 0,
          e: '经历 jīnglì = trải nghiệm (danh từ); 经过 = trải qua (động từ); 经理 = giám đốc; 经常 = thường xuyên.' },
        { t: 'vocab', q: '这次活动___有五百人参加。',
          o: ['大约', '大小', '大会', '大衣'], k: 0,
          e: '大约 = khoảng chừng, dùng trước số lượng.' },
        { t: 'vocab', q: '他___工作到很晚，但从不抱怨。',
          o: ['经常', '经过', '经济', '已经'], k: 0,
          e: '经常 = thường xuyên; 已经 = đã; 经济 = kinh tế.' },
        { t: 'vocab', q: '这家饭店的菜___不错，就是服务有点儿慢。',
          o: ['味道', '气味', '香气', '滋味'], k: 0,
          e: '味道不错 = mùi vị ngon; 气味 thường chỉ mùi (có thể hôi).' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Điền từ: ___明天下雨，我们也要按时出发。',
          o: ['即使', '因为', '虽然', '只要'], k: 0,
          e: '即使…也… = cho dù… vẫn…' },
        { t: 'grammar', q: 'Điền từ: ___多难，我都要学会。',
          o: ['无论', '因为', '如果', '虽然'], k: 0,
          e: '无论…都… = dù… thế nào cũng…' },
        { t: 'grammar', q: 'Điền từ: 他连饭___没吃就走了。',
          o: ['都', '才', '就', '还'], k: 0,
          e: '连…都/也… = đến cả… cũng…' },
        { t: 'grammar', q: 'Điền từ: 这么简单的问题，他___答错了。',
          o: ['竟然', '仍然', '显然', '突然'], k: 0,
          e: '竟然 = không ngờ, lại (dùng khi kết quả trái với dự đoán).' },
        { t: 'grammar', q: 'Điền từ: 最后一班车已经走了，我们___走路回家。',
          o: ['只好', '只要', '只是', '至少'], k: 0,
          e: '只好 = đành phải (không còn cách nào khác).' },
        { t: 'grammar', q: 'Điền từ: 他___会说英语，而且说得很流利。',
          o: ['不但', '因为', '虽然', '如果'], k: 0,
          e: '不但…而且… = không những… mà còn…' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: 'Theo bài đọc, buổi sáng thích hợp làm gì?',
          o: ['Công việc cần suy nghĩ', 'Vận động mạnh', 'Trò chuyện với bạn bè', 'Xem tivi'], k: 0,
          e: '早上人的注意力最集中，适合做需要思考的工作 = buổi sáng sự tập trung cao nhất, thích hợp với việc cần suy nghĩ.' },
        { t: 'reading', p: '@p1', q: 'Điều kiện tiên quyết của việc dậy sớm là gì?',
          o: ['Tối đi ngủ sớm', 'Trưa ngủ trưa', 'Uống nhiều cà phê', 'Ăn ít đi'], k: 0,
          e: '早起的前提是晚上要早睡 = tiền đề của dậy sớm là tối phải ngủ sớm.' },
        { t: 'reading', p: '@p1', q: 'Bài đọc chủ yếu nói về điều gì?',
          o: ['Lợi ích và cách dậy sớm', 'Tác hại của việc dậy sớm', 'Cách tăng trí nhớ', 'Cách tập thể dục'], k: 0,
          e: 'Đoạn văn nêu lợi ích của dậy sớm và điều kiện đi kèm.' },
        { t: 'reading', p: '@p2', q: 'Nhà mới cách ga tàu điện ngầm bao xa?',
          o: ['Đi bộ năm phút', 'Đi xe năm phút', 'Đi bộ mười lăm phút', 'Đi xe nửa tiếng'], k: 0,
          e: '离地铁站很近，走路只要五分钟 = rất gần ga, đi bộ chỉ năm phút.' },
        { t: 'reading', p: '@p2', q: 'Vấn đề ở khu nhà mới là gì?',
          o: ['Gần đó đang sửa đường nên hơi ồn', 'Không có siêu thị', 'Bệnh viện quá xa', 'Tiền thuê quá cao'], k: 0,
          e: '附近在修路，白天有点儿吵 = gần đó đang sửa đường, ban ngày hơi ồn.' },
        { t: 'reading', p: '@p2', q: 'Bao giờ việc sửa đường xong?',
          o: ['Tháng sau', 'Năm sau', 'Tuần này', 'Không rõ'], k: 0,
          e: '听说下个月就修完了 = nghe nói tháng sau là sửa xong.' }
      ]
    },
    writing: {
      questions: [
        { t: 'writing', m: true,
          q: 'Viết một đoạn văn khoảng 80 chữ Hán về chủ đề: <span class="zh">我学习汉语的经验</span> (Kinh nghiệm học tiếng Trung của tôi).',
          min: 'Khoảng 80 chữ, gồm 3 phần: vì sao học – đã học thế nào – kết quả/cảm nghĩ.',
          ph: 'Gợi ý mở đầu: 我开始学习汉语已经……',
          sample: '我开始学习汉语已经一年多了。刚开始的时候，我觉得汉字很难，发音也不标准，常常想放弃。后来，老师告诉我，学习语言最重要的是坚持。于是，我每天早上听半个小时的汉语录音，晚上记十个新词，周末还和中国朋友练习说话。现在，我已经能用汉语介绍自己了。虽然我的汉语还不太好，但是我相信只要继续努力，就一定能说得更流利。',
          e: 'Bài mẫu dùng cấu trúc: 刚开始…后来…于是…现在…虽然…但是… — hãy so sánh với bài của bạn về nội dung, ngữ pháp và từ vựng.' }
      ]
    }
  }
};
