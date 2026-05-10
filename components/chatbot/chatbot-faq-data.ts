export interface FaqItem {
  keywords: string[];
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    keywords: ['xin chào', 'chào bạn', 'chào buổi', 'hello', 'hey', 'helo', 'alo', 'có ai không', 'cho hỏi'],
    question: 'Xin chào!',
    answer: 'Xin chào! 👋 Tôi là trợ lý tự động của **Minh Khải Logistic**.\n\nTôi có thể giúp bạn:\n• Tìm hiểu dịch vụ vận tải, chuyển phát\n• Báo giá & thời gian giao hàng\n• Theo dõi đơn hàng\n• Thông tin liên hệ & hợp đồng\n\nBạn cần hỗ trợ gì ạ?',
  },
  {
    keywords: ['giới thiệu', 'về chúng tôi', 'mkl là gì', 'minh khải là gì', 'công ty là gì', 'thành lập', 'lịch sử', 'mkl', 'mk logistic', 'mklexpress', 'mkl express'],
    question: 'Công ty là gì?',
    answer: 'Minh Khải Logistic thành lập 04/10/2021 tại Hà Nội, chuyên logistics, vận tải Bắc–Trung–Nam, chuyển phát nhanh, vận chuyển quốc tế và thương mại phân phối. Đã phục vụ hơn 300 khách hàng doanh nghiệp với tỷ lệ giao đúng hạn 95%.',
  },
  {
    keywords: ['dịch vụ', 'làm gì', 'hỗ trợ gì', 'cung cấp gì', 'dịch vụ chính', 'mua hộ', 'vận chuyển nội địa', 'kho bãi', 'chuỗi cung ứng', 'dv', 'cpn', 'vcqt', 'vtl'],
    question: 'Các dịch vụ chính của công ty?',
    answer: 'Minh Khải Logistic cung cấp:\n\n🚚 Vận tải – Logistics: đội xe 500kg–25 tấn, tuyến Bắc–Trung–Nam, container lạnh, GPS 24/7\n⚡ Chuyển phát nhanh: nội tỉnh, liên tỉnh, hỏa tốc trong ngày, hỗ trợ COD\n✈️ Vận chuyển quốc tế: đường biển & hàng không, thủ tục hải quan nhanh (Mỹ, Anh, Nhật, Ba Lan, Tây Ban Nha)\n🛍️ Thương mại – Phân phối: hàng tiêu dùng nhập khẩu, mỹ phẩm & OEM',
  },
  {
    keywords: ['đặt hàng', 'mua hàng', 'order', 'cách mua', 'quy trình', 'bắt đầu', 'gửi link', 'sử dụng dịch vụ', 'bắt đầu dùng', 'đh', 'mh'],
    question: 'Làm thế nào để bắt đầu sử dụng dịch vụ?',
    answer: 'Để bắt đầu sử dụng dịch vụ:\n1. Cung cấp thông tin hàng hóa (hóa đơn/link sản phẩm) và thông tin người nhận\n2. Nhận báo giá trong 15–30 phút\n3. Xác nhận & thanh toán\n4. Minh Khải xử lý vận chuyển\n5. Nhận hàng tại địa chỉ yêu cầu\n\n📞 Gọi 0979 250 080 hoặc đến trực tiếp 60 Trương Công Giai, Cầu Giấy, Hà Nội.',
  },
  {
    keywords: ['thị trường', 'nước nào', 'quốc gia', 'mỹ', 'nhật', 'anh', 'ba lan', 'tây ban nha', 'ship từ', 'từ nước nào', 'quốc tế'],
    question: 'Vận chuyển quốc tế từ những nước nào?',
    answer: 'Minh Khải hỗ trợ vận chuyển quốc tế về VN từ:\n🇺🇸 Mỹ  •  🇬🇧 Anh  •  🇪🇸 Tây Ban Nha\n🇵🇱 Ba Lan  •  🇯🇵 Nhật Bản\n\nVận chuyển bằng đường biển và đường hàng không, hỗ trợ thủ tục hải quan nhanh chóng, chi phí cạnh tranh. Đang mở rộng thêm nhiều thị trường.',
  },
  {
    keywords: ['phí', 'giá', 'chi phí', 'tính phí', 'bao nhiêu tiền', 'giá cước', 'báo giá', 'cước phí', 'hàng lẻ', 'giá kg', 'giá vận chuyển'],
    question: 'Giá vận chuyển bao nhiêu?',
    answer: '💰 Vận chuyển hàng lẻ nội địa:\n• Khoảng 5.000–12.000 VNĐ/kg tùy khoảng cách và loại hàng\n• Chiết khấu hấp dẫn cho hợp đồng dài hạn\n\n💰 Vận chuyển quốc tế:\n• Phí vận chuyển theo cân/thể tích + thủ tục hải quan\n• Báo giá minh bạch, không phát sinh phụ phí ẩn\n\nLiên hệ 0979 250 080 để nhận báo giá chi tiết trong 15–30 phút.',
  },
  {
    keywords: ['thời gian', 'bao lâu', 'mất bao lâu', 'khi nào', 'giao bao lâu', 'mấy ngày', 'hà nội hcm', 'hà nội hồ chí minh', 'nội địa'],
    question: 'Thời gian giao hàng bao lâu?',
    answer: '🕒 Vận chuyển nội địa:\n• Hà Nội – TP.HCM: trung bình 2–3 ngày (hàng thông thường)\n• Theo dõi đơn hàng qua hotline 0979 250 080\n• Hoặc tra cứu online tại https://ghtm.com.vn\n\n🕒 Vận chuyển quốc tế (không tính thời gian mua từ shop):\n• 🇺🇸 Mỹ: 7–14 ngày làm việc\n• 🇬🇧🇪🇸🇵🇱 Anh / Tây Ban Nha / Ba Lan: 10–15 ngày\n• 🇯🇵 Nhật Bản: 7–12 ngày',
  },
  {
    keywords: ['tracking', 'theo dõi', 'trạng thái', 'kiểm tra đơn', 'đơn hàng đâu', 'hàng đến chưa', 'mã tracking', 'tra cứu', 'tk', 'mã tk', 'check đơn', 'check hàng'],
    question: 'Theo dõi đơn hàng?',
    answer: 'Theo dõi đơn hàng qua:\n• 📱 Hotline: 0979 250 080\n• 📧 Email: contact@mklexpress.com\n• 🌐 Website: https://ghtm.com.vn\n\nNhập mã tracking để xem trạng thái theo thời gian thực.',
  },
  {
    keywords: ['bảo hiểm', 'mất hàng', 'hư hỏng', 'vỡ', 'rủi ro', 'khiếu nại', 'chậm hàng', 'bồi thường', 'đền bù', 'bh', 'kn', 'bt'],
    question: 'Khiếu nại và bồi thường như thế nào?',
    answer: '⚠️ Chính sách bồi thường:\n• Chậm giao >48h: bồi thường 100% phí vận chuyển\n• Hàng mất/hư hỏng: bồi thường theo quy định\n• Xử lý trong 24h qua hotline 0904 535 459\n\nMọi khiếu nại vui lòng liên hệ ngay để được hỗ trợ kịp thời.',
  },
  {
    keywords: ['thanh toán', 'chuyển khoản', 'trả tiền', 'ngân hàng', 'hợp đồng', 'ký hợp đồng', 'quy trình hợp đồng', 'điện tử', 'tt', 'ck', 'hđ', 'ký hđ'],
    question: 'Thanh toán và ký hợp đồng?',
    answer: '📋 Quy trình hợp đồng:\n1. Gửi yêu cầu qua email hr@mklexpress.com\n2. Nhận báo giá & điều khoản\n3. Ký hợp đồng điện tử\n4. Thanh toán 50% trước\n• Đại diện ký kết: Bùi Thị Mai Tuyết\n\n💳 Thanh toán qua chuyển khoản ngân hàng.',
  },
  {
    keywords: ['tin cậy', 'kinh nghiệm', 'uy tín', 'đáng tin', 'chất lượng', 'tỷ lệ', 'đúng hạn', 'lịch sử hoạt động'],
    question: 'Công ty có đáng tin không?',
    answer: '✅ Minh Khải Logistic:\n• Thành lập: 04/10/2021, đang hoạt động\n• Hơn 5 năm kinh nghiệm trong ngành logistics\n• Tỷ lệ giao đúng hạn: 95%\n• Đã phục vụ hơn 300 khách hàng doanh nghiệp\n• MST: 0109763264 — có thể tra cứu tại cổng thông tin thuế',
  },
  {
    keywords: ['nhân viên', 'đội xe', 'kho', 'quy mô', 'hạ tầng', 'xe tải', 'nhân sự', 'tuyển dụng'],
    question: 'Quy mô đội xe và hạ tầng?',
    answer: '🚛 Đội xe:\n• Đa dạng từ 500kg đến 25 tấn\n• Container lạnh cho hàng yêu cầu nhiệt độ\n• GPS theo dõi 24/7\n• Phủ sóng 34 tỉnh thành Bắc – Trung – Nam\n\n📢 Đang tuyển: nhân viên khai thác kho và lái xe.\nLiên hệ hr@mklexpress.com nếu quan tâm.',
  },
  {
    keywords: ['liên hệ', 'hotline', 'số điện thoại', 'gọi', 'email', 'facebook', 'contact', 'zalo', 'nhắn tin', 'hỗ trợ', 'lh', 'sđt', 'đt', 'cskh', 'fb', 'zl', 'hl'],
    question: 'Liên hệ công ty?',
    answer: '📞 Hotline CSKH: 0979 250 080\n📞 Hotline khiếu nại: 0904 535 459\n📧 Email: contact@mklexpress.com\n📧 Hợp đồng: hr@mklexpress.com\n💬 Zalo: zalo.me/0979250080\n💬 Facebook: facebook.com/minhkhailogistic.vn\n\n⏰ T2–T6: 8:30–17:30 | T7: 8:30–15:00',
  },
  {
    keywords: ['giờ làm việc', 'giờ hoạt động', 'mấy giờ', 'khi nào mở', 'thứ 7', 'chủ nhật', 'cuối tuần', 'nghỉ ngày nào', 'glv', 'gh', 't7', 'cn'],
    question: 'Giờ làm việc?',
    answer: '⏰ Giờ hoạt động:\n• Thứ 2 – Thứ 6: 8:30 – 17:30\n• Thứ 7: 8:30 – 15:00\n• Chủ nhật: Nghỉ\n\n🚨 Khẩn cấp ngoài giờ: hotline 0979 250 080',
  },
  {
    keywords: ['địa chỉ', 'văn phòng', 'ở đâu', 'trụ sở', 'cầu giấy', 'trương công giai', 'hà nội', 'tìm đến', 'hồ chí minh', 'hcm', 'sài gòn', 'đào duy anh', 'phú nhuận', 'chi nhánh', 'đc', 'vp', 'hn', 'hcm', 'ts'],
    question: 'Địa chỉ văn phòng?',
    answer: '📍 Trụ sở chính — Hà Nội:\n60 Trương Công Giai, Cầu Giấy, Hà Nội\n\n📍 Chi nhánh — TP. Hồ Chí Minh:\n21 Đào Duy Anh, Quận Phú Nhuận, TP.HCM\n\nGọi 0979 250 080 để được hướng dẫn chi tiết.',
  },
  {
    keywords: ['mã số thuế', 'mst', 'pháp lý', 'đăng ký kinh doanh', 'minh khải', 'mk logistic', 'công ty tnhh', 'người đại diện', 'bùi thị mai tuyết', 'tên công ty', 'tên đầy đủ', 'ai là chủ', 'chủ công ty', 'giám đốc', 'lãnh đạo', 'sáng lập', 'founder', 'chủ tịch', 'chủ', 'mst', 'đkkd', 'nđd', 'gđ'],
    question: 'Thông tin pháp lý?',
    answer: '🏛️ Trụ sở chính:\n• Tên: Công ty TNHH Minh Khải Logistic\n• Tên quốc tế: Minh Khai Logistic Company Limited\n• Viết tắt: MK Logistic Co.,Ltd\n• MST: 0109763264\n• Người đại diện: Bùi Thị Mai Tuyết\n• Hoạt động từ: 04/10/2021\n\n🏛️ Chi nhánh TP. HCM:\n• MST: 0109763264-001\n• Hoạt động từ: 18/11/2025',
  },
  {
    keywords: ['tầm nhìn', 'vision', 'định hướng', 'mục tiêu', 'chiến lược', 'sứ mệnh', 'mission', 'hướng tới', 'tương lai', 'phát triển'],
    question: 'Tầm nhìn và sứ mệnh của công ty?',
    answer: '🎯 Tầm nhìn:\nTrở thành đơn vị logistics, vận tải và thương mại hàng đầu tại Việt Nam — hệ sinh thái dịch vụ toàn diện, linh hoạt, đáng tin cậy. Là đối tác chiến lược giúp doanh nghiệp trong và ngoài nước kết nối chuỗi cung ứng, mở rộng thị trường và nâng cao giá trị hàng hóa Việt.\n\n💬 Slogan: "Đồng hành cùng phát triển"',
  },
  {
    keywords: ['giá trị cốt lõi', 'core values', 'văn hóa', 'triết lý', 'nguyên tắc', 'uy tín', 'tận tâm', 'linh hoạt', 'phương châm'],
    question: 'Giá trị cốt lõi của công ty?',
    answer: '💎 3 giá trị cốt lõi của Minh Khải Logistic:\n\n🥇 UY TÍN: Đặt chữ tín lên hàng đầu trong mọi cam kết với khách hàng, đối tác và cộng đồng. Uy tín là nền tảng tạo nên thương hiệu Minh Khải.\n\n❤️ TẬN TÂM: Phục vụ với tinh thần trách nhiệm cao, luôn lắng nghe, thấu hiểu và đồng hành cùng khách hàng trong mọi giai đoạn phát triển.\n\n⚡ LINH HOẠT: Chủ động thích ứng với thay đổi, xây dựng giải pháp phù hợp theo từng yêu cầu cụ thể, tối ưu hiệu quả vận hành và chi phí.',
  },
  {
    keywords: ['bao nhiêu nhân viên', 'số nhân viên', 'bao nhiêu xe', 'đội ngũ', 'số xe', 'xe container', 'xe van', 'xe điện', 'quy mô nhân sự', 'container đầu kéo'],
    question: 'Quy mô nhân sự và đội xe cụ thể?',
    answer: '👥 Nhân sự: 60 người\n🏢 Trụ sở: 2 (Hà Nội & TP.HCM)\n🌏 Liên kết quốc tế: 5 quốc gia\n🤝 Khách hàng đối tác: 300+\n\n🚛 Đội phương tiện:\n• 10 xe container đầu kéo\n• 3 xe van điện\n• 3 xe van\n• Xe tải đa dạng 500kg–25 tấn',
  },
  {
    keywords: ['tại sao chọn', 'vì sao chọn', 'lý do chọn', 'ưu điểm', 'điểm mạnh', 'nổi bật', 'khác biệt', 'tốt hơn', 'chuyên nghiệp'],
    question: 'Tại sao chọn Minh Khải Logistic?',
    answer: '🏆 Lý do chọn Minh Khải Logistic:\n\n🔗 Chuỗi vận hành liền mạch: tiếp nhận → vận chuyển → giao hàng đồng bộ, đúng tiến độ, tối ưu chi phí\n🛡️ Uy tín & minh bạch: quy trình rõ ràng, chi phí minh bạch, tuân thủ tiêu chuẩn dịch vụ nghiêm ngặt\n🎯 Dịch vụ cá nhân hóa: phân tích yêu cầu riêng để thiết kế giải pháp logistics phù hợp từng doanh nghiệp\n📦 Cam kết an toàn hàng hóa 100%\n🚀 Hiệu suất vận hành 99% — giao hàng đúng hẹn 99.9%',
  },
  {
    keywords: ['phủ sóng', 'vùng phủ', 'tỉnh thành', '34 tỉnh', 'khu vực', 'toàn quốc', 'miền bắc', 'miền trung', 'miền nam', 'bắc trung nam'],
    question: 'Phủ sóng giao hàng ở đâu?',
    answer: '🗺️ Minh Khải Logistic phủ sóng 34 tỉnh thành trên toàn quốc:\n\n• Bắc – Trung – Nam đều có\n• Đội xe 500kg–25 tấn, GPS theo dõi 24/7\n• Hệ thống container lạnh cho hàng yêu cầu nhiệt độ\n\nLiên hệ 0979 250 080 để kiểm tra tuyến cụ thể.',
  },
  {
    keywords: ['thành tựu', 'số liệu', 'con số', 'đã giao', 'km đã đi', 'đối tác chiến lược', 'kết quả', '10000', '300 đối tác', '1 triệu km'],
    question: 'Thành tựu nổi bật của công ty?',
    answer: '📊 Các con số ấn tượng:\n\n📦 10.000+ đơn hàng đã giao\n🚛 1.000.000+ km đã vận hành\n🤝 300+ đối tác chiến lược\n\n✅ Hiệu suất vận hành: 99%\n✅ Giao hàng đúng hẹn: 99.9%\n✅ Cam kết an toàn hàng hóa: 100%',
  },
  {
    keywords: ['cod', 'thu hộ', 'thanh toán khi nhận', 'trả tiền khi nhận', 'thu tiền hộ', 'người nhận trả'],
    question: 'Có hỗ trợ COD (thu hộ) không?',
    answer: '✅ Minh Khải hỗ trợ dịch vụ COD (thu hộ tiền mặt khi giao hàng):\n\n• Thu tiền từ người nhận thay mặt người gửi\n• Áp dụng cho dịch vụ chuyển phát nhanh nội tỉnh và liên tỉnh\n• Tracking realtime 24/7 theo dõi đơn COD\n\nLiên hệ 0979 250 080 để biết thêm chi tiết.',
  },
  {
    keywords: ['last mile', 'giao tận nơi', 'giao tận nhà', 'giao cuối', 'chặng cuối', 'delivery', 'giao hàng tận nơi'],
    question: 'Dịch vụ giao hàng tận nơi (last mile)?',
    answer: '🏠 Dịch vụ Last Mile Delivery:\n\n• Giao hàng tận địa chỉ người nhận nhanh nhất\n• Hỗ trợ COD — thu tiền hộ tại nơi giao\n• Tracking realtime 24/7\n• Đội ngũ CSKH tận tâm xử lý mọi vấn đề\n• Quy trình tự động, đảm bảo hàng an toàn & kịp thời\n\n📞 Hotline: 0979 250 080',
  },
  {
    keywords: ['đóng gói', 'bao bì', 'xếp dỡ', 'iso', 'chuẩn iso', 'đóng hàng', 'bốc xếp', 'an toàn hàng hóa'],
    question: 'Quy trình đóng gói và xếp dỡ hàng?',
    answer: '📦 Quy trình đóng gói & xếp dỡ chuẩn ISO:\n\n• Đóng gói đúng tiêu chuẩn, tránh hư hỏng trong vận chuyển\n• Xếp dỡ khoa học, đảm bảo nguyên vẹn hàng hóa\n• Container lạnh cho hàng yêu cầu bảo quản nhiệt độ\n• Cam kết an toàn hàng hóa 100%\n\n⚠️ Hàng hư hỏng do lỗi đóng gói: bồi thường theo quy định.',
  },
  {
    keywords: ['ship được gì', 'hàng gì', 'mặt hàng', 'loại hàng', 'vận chuyển được', 'mua hộ được', 'nhận ship', 'hàng cấm', 'được phép', 'ngành nghề'],
    question: 'Vận chuyển được những loại hàng nào?',
    answer: 'Minh Khải được phép vận chuyển đa dạng mặt hàng:\n\n🛍️ Thực phẩm, đồ uống, quần áo, giày dép, túi xách\n💄 Mỹ phẩm, nước hoa, vật phẩm vệ sinh\n🏠 Đồ gia dụng, nội thất, thiết bị điện\n💻 Máy tính, điện tử, linh kiện viễn thông\n📦 Hàng bán buôn & bán lẻ tổng hợp\n✈️ Xuất nhập khẩu ủy thác\n\n⚠️ Không nhận hàng Nhà nước cấm.\nLiên hệ 0979 250 080 để xác nhận mặt hàng cụ thể.',
  },
  {
    keywords: ['có nhận vận chuyển hàng lạnh', 'nhận hàng lạnh đường dài', 'vận chuyển hàng lạnh đường dài', 'hàng lạnh đường dài'],
    question: 'Minh Khải Logistic có nhận vận chuyển hàng lạnh đường dài không?',
    answer: 'Có. Chúng tôi chuyên vận chuyển hàng lạnh Bắc – Trung – Nam với xe container lạnh đạt tiêu chuẩn.',
  },
  {
    keywords: ['có hỗ trợ hợp đồng vận chuyển dài hạn', 'hợp đồng vận chuyển dài hạn', 'hợp đồng theo chuyến và dài hạn'],
    question: 'Có hỗ trợ hợp đồng vận chuyển dài hạn không?',
    answer: 'Có. Chúng tôi cung cấp hợp đồng theo chuyến và hợp đồng dài hạn cho doanh nghiệp.',
  },
  {
    keywords: ['hàng lạnh', 'container lạnh', 'xe lạnh', 'đông lạnh', 'vận chuyển lạnh', 'hàng cần lạnh', 'thuê xe lạnh', 'hl', 'cl'],
    question: 'Có nhận vận chuyển hàng lạnh đường dài không?',
    answer: '❄️ Có. Minh Khải chuyên vận chuyển hàng lạnh Bắc – Trung – Nam:\n\n• Xe container lạnh đạt tiêu chuẩn bảo quản nhiệt độ\n• Giám sát GPS 24/7 trong suốt hành trình\n• Phù hợp hàng thực phẩm, nông sản, dược phẩm cần bảo quản lạnh\n• Cam kết bảo toàn chất lượng – giữ trọn giá trị hàng hóa\n\nLiên hệ 0979 250 080 để được tư vấn.',
  },
  {
    keywords: ['nông sản', 'rau củ', 'trái cây', 'thực phẩm tươi', 'vận chuyển nông sản', 'nông sản đông lạnh', 'hàng nông sản', 'ns'],
    question: 'Vận chuyển nông sản và thực phẩm tươi sống?',
    answer: '🌾 Minh Khải có giải pháp vận chuyển nông sản – đông lạnh chuyên biệt:\n\n• Xe container lạnh chuyên dụng, kiểm soát nhiệt độ toàn trình\n• Phủ sóng Bắc – Trung – Nam, đảm bảo tiến độ\n• Quy trình bốc xếp khoa học, tránh dập nát\n• GPS theo dõi 24/7, cập nhật tiến độ liên tục\n\n📞 Liên hệ 0979 250 080 để báo giá ngay.',
  },
  {
    keywords: ['vận chuyển theo chuyến', 'thuê xe theo chuyến', 'chuyến lẻ', 'hợp đồng dài hạn vận tải', 'hợp đồng vận tải', 'thuê xe dài hạn', 'dài hạn', 'theo chuyến', 'vtc', 'htdh'],
    question: 'Có hợp đồng vận chuyển theo chuyến và dài hạn không?',
    answer: '📋 Minh Khải cung cấp 2 hình thức:\n\n🚛 Theo chuyến: linh hoạt cho từng lô hàng, phù hợp nhu cầu không thường xuyên\n📆 Dài hạn: hợp đồng ổn định, ưu tiên phương tiện, giá ưu đãi cho doanh nghiệp\n\n• Báo giá trong 15–30 phút sau khi tiếp nhận thông tin\n• Ký hợp đồng điện tử, thanh toán 50% trước\n\nLiên hệ 0979 250 080 hoặc hr@mklexpress.com.',
  },
  {
    keywords: ['quy trình vận chuyển', 'các bước', 'lấy hàng', 'điều phối xe', 'tiếp nhận đơn', 'quy trình', 'cách vận hành', 'bước vận chuyển', 'qtvt'],
    question: 'Quy trình vận chuyển hàng hóa như thế nào?',
    answer: '📋 Quy trình vận chuyển 5 bước của Minh Khải:\n\n1️⃣ Tiếp nhận yêu cầu – Tư vấn phương án phù hợp\n2️⃣ Báo giá & Xác nhận – Thống nhất dịch vụ và chi phí\n3️⃣ Điều phối & Lấy hàng – Sắp xếp phương tiện, đến lấy hàng đúng hẹn\n4️⃣ Vận chuyển & Cập nhật – GPS theo dõi, báo tiến độ liên tục\n5️⃣ Giao hàng & Nghiệm thu – Hoàn tất, xác nhận chất lượng dịch vụ\n\n📞 Bắt đầu ngay: 0979 250 080',
  },
  {
    keywords: ['cam kết vận tải', 'cam kết dịch vụ', 'đảm bảo', 'đúng tiến độ', 'an toàn hàng', 'minh bạch', 'hỗ trợ 24/7', 'chính sách dịch vụ', 'ck'],
    question: 'Cam kết dịch vụ vận tải của Minh Khải?',
    answer: '✅ 4 cam kết cốt lõi:\n\n⏱️ Đúng tiến độ: Giao nhận đúng thời gian đã thỏa thuận\n🛡️ An toàn hàng hóa: Bảo quản và vận chuyển đúng tiêu chuẩn, đền bù nếu hư hỏng\n💰 Minh bạch chi phí: Báo giá rõ ràng, không phát sinh ngoài hợp đồng\n🎧 Hỗ trợ xuyên suốt: Đồng hành từ tư vấn đến hoàn tất giao hàng\n\n📞 Hotline: 0979 250 080',
  },
  {
    keywords: ['đối tác', 'hợp tác', 'partner', 'liên kết', 'viettel', 'aletech', 'đối tác chiến lược', 'ký kết', 'hợp đồng đối tác', 'dt', 'ht', 'đtcl'],
    question: 'Minh Khải Logistic có những đối tác nào?',
    answer: '🤝 Minh Khải Logistic đã hợp tác với nhiều đối tác chiến lược:\n\n• Viettel Logistics — bàn giao phương tiện, hợp tác khu vực\n• Aletech — hợp tác chiến lược công nghệ\n• 300+ khách hàng doanh nghiệp trên toàn quốc\n• Đối tác khu vực phía Bắc (Lạng Sơn và các tỉnh)\n\n📍 Phủ sóng 34 tỉnh thành Bắc – Trung – Nam\n\nLiên hệ hr@mklexpress.com để trao đổi hợp tác.',
  },
  {
    keywords: ['trở thành đối tác', 'muốn hợp tác', 'cách hợp tác', 'hợp tác với mkl', 'liên kết kinh doanh', 'b2b', 'doanh nghiệp hợp tác', 'kết hợp', 'tthđt'],
    question: 'Làm thế nào để hợp tác với Minh Khải Logistic?',
    answer: '📋 Quy trình trở thành đối tác:\n\n1. Gửi yêu cầu hợp tác qua email hr@mklexpress.com\n2. Nhận báo giá & điều khoản hợp đồng\n3. Ký hợp đồng điện tử\n4. Bắt đầu hợp tác\n\n• Đại diện ký kết: Bùi Thị Mai Tuyết\n• Hỗ trợ hợp đồng theo chuyến hoặc dài hạn\n• Chiết khấu hấp dẫn cho đối tác dài hạn\n\n📞 Hotline: 0979 250 080',
  },
];

export const SUGGESTED_QUESTIONS = [
  'Dịch vụ chính là gì?',
  'Giá vận chuyển bao nhiêu?',
  'Thời gian giao hàng?',
  'Khiếu nại bồi thường?',
  'Liên hệ hotline',
];

export function findBestAnswer(input: string): string {
  const normalized = input.toLowerCase().trim();
  for (const faq of FAQ_DATA) {
    if (faq.keywords.some((k) => normalized.includes(k))) {
      return faq.answer;
    }
  }
  return 'Xin lỗi, tôi chưa có thông tin về vấn đề này 😅\nVui lòng liên hệ trực tiếp:\n📞 Hotline: 0979 250 080\n📧 contact@mklexpress.com\n💬 Zalo: zalo.me/0979250080';
}
