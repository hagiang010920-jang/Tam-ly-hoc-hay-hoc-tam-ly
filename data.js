// Nội dung học. Sửa bài, thẻ và câu hỏi ở đây; app.js chỉ lo phần hiển thị.
// Mỗi id khái niệm (vd "wundt") gắn với tiến độ đã lưu: đừng đổi id, chỉ thêm mới.

const LESSONS = [
{ n:1, name:'Tâm lý học là một khoa học', ask:'Làm sao đo được một thứ không ai nhìn thấy?', lab:'react',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 1, tr. 1–14 · How Psychology Works, tr. 12–13',
  secs:[
  ['Tâm lý là gì, tâm lý học nghiên cứu gì', 'Tâm lý là toàn bộ hiện tượng tinh thần nảy sinh trong não, gắn liền và điều khiển mọi hoạt động, hành vi của con người. **Tâm lý học** nghiên cứu sự hình thành, vận hành và phát triển của những hiện tượng ấy.', 'Ngành này đứng giữa khoa học tự nhiên và khoa học xã hội: tâm lý cần bộ não để tồn tại, nhưng nội dung của nó đến từ đời sống xã hội.'],
  ['Ba dạng hiện tượng tâm lý', '**Quá trình tâm lý** diễn ra tương đối ngắn, có mở đầu, diễn biến và kết thúc: nhìn, nhớ lại, giải bài toán.', '**Trạng thái tâm lý** không rõ mở đầu hay kết thúc và làm nền cho hiện tượng khác: chú ý, tâm trạng, căng thẳng.', '**Thuộc tính tâm lý** ổn định, khó hình thành và khó mất đi, tạo nét riêng của một người: tính cách, khí chất, năng lực.'],
  ['Từ triết học đến phòng thí nghiệm', 'Người xưa đã bàn về tâm hồn từ thời Hy Lạp cổ đại. Mốc tách ra thành khoa học độc lập là năm **1879**, khi Wilhelm Wundt lập phòng thực nghiệm tâm lý đầu tiên ở Leipzig, Đức.'],
  ['Sáu cách tìm hiểu tâm lý', '**Quan sát**: tri giác có chủ định các biểu hiện bên ngoài. Tự nhiên và ít tốn kém, nhưng bị động và mất thời gian.', '**Thực nghiệm**: chủ động tạo ra hiện tượng trong điều kiện đã khống chế. Đây là cách tìm quan hệ nhân quả, và kết quả phải lặp lại được.', '**Trắc nghiệm**: công cụ đã chuẩn hoá, cần độ tin cậy (đo lại vẫn ra kết quả tương tự) và độ hiệu lực (đo đúng thứ cần đo).', '**Điều tra bằng phiếu**: nhanh, được nhiều người, nhưng dễ gặp cảnh "nghĩ một đằng, nói một nẻo".', '**Đàm thoại** và **phân tích sản phẩm hoạt động**: hiểu người qua trò chuyện và qua thứ họ làm ra. Kết hợp nhiều cách thì kết luận mới chắc.']],
  yoga:'Thử quan sát một lớp như nhà nghiên cứu: chọn trước một dấu hiệu, ví dụ số học viên nín thở ở tư thế khó, và ghi lại trong ba buổi.',
  work:'Trước khi kết luận "nhóm đang mất động lực", hãy hỏi mình dựa vào phương pháp nào: quan sát, trò chuyện hay chỉ là cảm giác?' },

{ n:2, name:'Các trường phái tâm lý', ask:'Cùng một nỗi sợ, vì sao mỗi nhà tâm lý giải thích một kiểu?', lab:'views',
  src:'How Psychology Works (bản tiếng Việt), tr. 12–23',
  secs:[
  ['Phân tâm học: phần chìm của tảng băng', 'Sigmund Freud cho rằng xung đột **vô thức** định hình nhân cách và hành vi. Tâm trí có ba phần: **Cái Nó** đòi thoả mãn ngay, **Siêu Tôi** muốn làm điều phải, còn **Cái Tôi** là tiếng nói lý trí đứng ra thương lượng.', 'Khi lo âu, ta dùng **cơ chế phòng vệ** mà không hay biết, như chối bỏ, dồn nén hay phóng chiếu. Trường phái này bị phê bình là chủ quan và khó kiểm chứng.'],
  ['Hành vi học: chỉ tin điều quan sát được', 'John Watson (1913) muốn tâm lý học chỉ nghiên cứu hành vi. **Điều kiện hoá cổ điển**: chú chó của Pavlov nghe chuông kèm thức ăn nhiều lần, về sau chỉ nghe chuông cũng chảy nước dãi.', '**Điều kiện hoá tạo tác** của B. F. Skinner: hành vi thay đổi theo hậu quả. *Củng cố* làm hành vi tăng, *trừng phạt* làm hành vi giảm. *Tích cực* là thêm vào, *tiêu cực* là lấy đi.'],
  ['Nhân bản: con người hướng tới phát triển', 'Carl Rogers và Abraham Maslow (thập niên 1950) nhìn từ góc của chính người trong cuộc. Khi **hình ảnh bản thân** gần với **cái tôi lý tưởng**, ta thấy mình có giá trị; khi hai điều quá xa nhau, ta bất mãn.'],
  ['Nhận thức: tâm trí xử lý thông tin', 'Từ cuối thập niên 1950, tâm trí được ví như máy tính: nhập liệu, xử lý, xuất liệu. Lối tắt trong xử lý sinh ra **thiên kiến nhận thức**, như neo bám hay hiệu ứng đoàn tàu.'],
  ['Sinh học: cơ thể viết nên hành vi', 'Hướng này tìm lời giải ở gien, não và hoóc-môn, ví dụ qua các cặp sinh đôi được nuôi tách biệt. Điểm yếu là dễ xem nhẹ môi trường sống.'],
  ['Hoạt động: tâm lý hình thành trong việc làm', 'Giáo trình đại cương của HUTECH đi theo hướng này, dẫn L. X. Vygotsky và A. N. Leontiev: tâm lý người được tạo nên qua **hoạt động** và **giao tiếp** trong xã hội. Bài 4 và bài 8 đi theo góc nhìn ấy.']],
  yoga:'Một lời khen ngay sau nỗ lực nhỏ có thể xem là củng cố tích cực. Thử khen cụ thể: "hôm nay chị giữ hơi đều hơn".',
  work:'Bỏ bớt một báo cáo thừa cho nhóm làm đúng hạn có thể xem là củng cố tiêu cực: lấy đi điều khó chịu, với mong đợi là việc đúng hạn tăng lên.' },

{ n:3, name:'Não bộ và cơ thể', ask:'Phần nào trong đầu đang giúp bạn đọc câu này?', lab:'brain',
  src:'How Psychology Works (bản tiếng Việt), tr. 24–32 · Cognitive Psychology (Goldstein, ấn bản 5), tr. 39',
  secs:[
  ['Nơ-ron và khớp thần kinh', 'Não có khoảng **86 tỷ nơ-ron**. Chúng gặp nhau ở **khớp thần kinh (synapse)**, nơi tín hiệu đi qua nhờ các chất dẫn truyền. Đường nào được dùng lặp lại thì càng mạnh lên.'],
  ['Bốn thuỳ của vỏ não', '**Thuỳ trán**: lập kế hoạch, lập luận, tự kiểm soát và điều khiển vận động.', '**Thuỳ đỉnh**: xử lý cảm giác từ cơ thể, như chạm, áp lực, đau.', '**Thuỳ thái dương**: âm thanh, ngôn ngữ và trí nhớ.', '**Thuỳ chẩm**: xử lý hình ảnh.', 'Vùng **Broca** giúp nói thành lời, vùng **Wernicke** giúp hiểu lời nói.'],
  ['Hệ viền: cảm xúc và ký ức', '**Hạch hạnh nhân** đánh giá mối đe doạ rất nhanh. **Hồi hải mã** giúp chuyển ký ức ngắn hạn thành dài hạn. **Vùng dưới đồi** điều hoà cơ thể và khởi động phản ứng "chiến hay biến".'],
  ['Các chất dẫn truyền thần kinh', '**Dopamine** gắn với động cơ và phần thưởng. **Serotonin** gắn với tâm trạng, sự điềm tĩnh, cảm giác thèm ăn. **GABA** ức chế, làm dịu. **Glutamate** kích thích, gắn với học và nhớ. **Noradrenaline** huy động cơ thể khi căng thẳng. **Endorphin** giảm đau.', 'Vai trò của chúng có chỗ trùng nhau: noradrenaline, serotonin và dopamine đều ảnh hưởng đến tâm trạng.']],
  note:'Sách DK (tr. 24) viết bán cầu trái "phân tích", bán cầu phải "sáng tạo". Một nghiên cứu trên ảnh chụp não của 1.011 người không thấy ai thiên hẳn về một bên, dù có chức năng lệch bên, như ngôn ngữ thường nằm bên trái. Nguồn: <a href="https://www.apa.org/monitor/2013/11/right-brained">Hiệp hội Tâm lý học Hoa Kỳ, 2013</a>.',
  yoga:'Khi học viên hoảng ở tư thế khó, phản ứng cảm xúc có thể đến trước lời giải thích. Thử để họ dừng lại trước, rồi mới hướng dẫn.',
  work:'Khi nhận tin xấu, phản ứng nhanh có thể sai. Thử chờ một lúc rồi đọc lại trước khi gửi thư trả lời.' },

{ n:4, name:'Ý thức, vô thức và chú ý', ask:'Bao nhiêu phần trong ngày của bạn chạy mà không cần nghĩ?', lab:'stroop',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 2, tr. 15–32',
  secs:[
  ['Tâm lý là sự phản ánh mang dấu ấn riêng', 'Theo giáo trình, tâm lý là sự phản ánh hiện thực khách quan vào não, thông qua từng **chủ thể**. Cùng một bông hồng, mỗi người rung động một khác. Cùng một người, lúc vui và lúc buồn cũng thấy khác: "Người buồn cảnh có vui đâu bao giờ".', 'Tâm lý người còn có bản chất **xã hội và lịch sử**: thiếu môi trường con người, tâm lý người không phát triển bình thường.'],
  ['Tâm lý để làm gì', 'Nó **định hướng** (qua động cơ, mục đích), **điều khiển** (qua kế hoạch, cách làm) và **điều chỉnh** hoạt động cho hợp hoàn cảnh.'],
  ['Ý thức có ba mặt', '**Mặt nhận thức**: hiểu biết về thế giới. **Mặt thái độ**: chọn lựa, cảm xúc, đánh giá. **Mặt năng động**: điều khiển và điều chỉnh hành vi.', 'Khi ta soi lại chính mình, tự đánh giá và tự điều chỉnh, đó là **tự ý thức**.'],
  ['Dưới ngưỡng ý thức', '**Vô thức** gồm bản năng, những điều dưới ngưỡng ý thức, và **tâm thế** (sự sẵn sàng đón nhận một điều gì đó). Kỹ xảo, thói quen tập đến thành thục thì lùi xuống thành **tiềm thức**.'],
  ['Chú ý: ngọn đèn của ý thức', '**Không chủ định**: bị kéo đi bởi thứ mới lạ, mạnh, tương phản. **Có chủ định**: có mục đích và cần nỗ lực, nên lâu sẽ mệt. **Sau chủ định**: bắt đầu bằng cố gắng rồi cuốn vào say mê, không còn thấy gắng sức.', 'Bốn thuộc tính của chú ý: **sức tập trung**, **tính bền vững**, **sự phân phối** và **sự di chuyển**. Di chuyển là chuyển có ý thức, khác với phân tán.']],
  yoga:'Đầu buổi, thử dùng một kích thích rõ như tiếng chuông để bắt chú ý không chủ định, rồi giao một mục tiêu cụ thể ("đếm năm nhịp thở") để chuyển sang có chủ định.',
  work:'Thử xếp việc cần tập trung thành từng khối ngắn có nghỉ, vì chú ý có chủ định kéo dài sẽ gây mệt. Phân phối chú ý chỉ ổn khi hầu hết việc đã quen tay.' },

{ n:5, name:'Cảm giác và tri giác', ask:'Mắt bạn có đang nói thật không?', lab:'illus',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 4, tr. 55–72 và bài tập tr. 97',
  secs:[
  ['Từ mảnh rời đến bức tranh trọn vẹn', '**Cảm giác** phản ánh *riêng lẻ* từng thuộc tính bên ngoài, như nặng hay nhẹ, nóng hay lạnh. **Tri giác** phản ánh *trọn vẹn* sự vật và gọi được tên nó. Cả hai chỉ có khi sự vật đang trực tiếp tác động vào giác quan.'],
  ['Các quy luật của cảm giác', '**Ngưỡng**: kích thích phải đủ mạnh mới được cảm nhận. Ngưỡng sai biệt là mức chênh tối thiểu để nhận ra khác nhau.', '**Thích ứng**: kích thích mạnh thì độ nhạy giảm, kích thích yếu thì độ nhạy tăng. Vào phòng tối một lúc mới thấy rõ.', '**Tác động lẫn nhau**: giác quan này làm đổi độ nhạy của giác quan khác. "Nhà sạch thì mát, bát sạch ngon cơm".', '**Tương phản**: hai kích thích cùng loại cạnh nhau hoặc nối nhau. Sau nước lạnh, nước ấm có vẻ nóng.', '**Bù trừ**: một giác quan yếu hoặc mất, giác quan khác nhạy lên.', '**Loạn cảm giác**: kích thích giác quan này lại gợi cảm giác của giác quan kia. Nghe hai miếng kính cọ vào nhau mà ghê người.'],
  ['Các quy luật của tri giác', '**Lựa chọn**: tách đối tượng khỏi bối cảnh. **Có ý nghĩa**: gọi tên và xếp loại vật. **Ổn định**: trang giấy dưới đèn xanh vẫn được nhận là trắng. **Tổng giác**: tâm trạng, nhu cầu, kinh nghiệm nhuộm màu điều ta thấy. **Ảo ảnh**: sai lệch có quy luật, gặp ở mọi người bình thường.'],
  ['Quan sát', 'Quan sát là hình thức tri giác cao nhất: chủ động, có mục đích. Có người thiên về tổng thể, có người thiên về chi tiết, có người thiên về cảm xúc mà vật gợi ra.']],
  note:'Giáo trình HUTECH tr. 61–62 in ngưỡng nhìn theo đơn vị "micromet", còn tr. 58 ghi nanomet. Nanomet mới đúng: mắt người thường thấy ánh sáng khoảng 380–700 nanomet. Nguồn: <a href="https://science.nasa.gov/ems/09_visiblelight">NASA</a>.',
  yoga:'Ánh sáng dịu, sàn sạch, mùi nhẹ có thể làm đổi cảm nhận về cả bài tập, nếu quy luật tác động lẫn nhau đúng ở đây.',
  work:'Hai người đọc cùng một thư có thể thấy hai giọng điệu khác nhau vì tổng giác. Khi thấy thư "gắt", hãy hỏi lại trước khi đáp.' },

{ n:6, name:'Tư duy, tưởng tượng, trí nhớ', ask:'Vì sao học thuộc hôm nay, tuần sau đã quên?', lab:'span',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 4, tr. 72–98 · How Psychology Works, tr. 30–31 · Cognitive Psychology (Goldstein, ấn bản 5), tr. 138–141, 197–200',
  secs:[
  ['Tư duy bắt đầu từ một vướng mắc', '**Tư duy** phản ánh bản chất và mối liên hệ có quy luật mà trước đó ta chưa biết. Nó cần một **tình huống có vấn đề**: vừa sức, và chính ta thấy cần giải quyết.', 'Các thao tác: **phân tích** (tách ra), **tổng hợp** (gộp lại), **so sánh**, **trừu tượng hoá** (bỏ cái phụ) và **khái quát hoá** (gom theo điểm chung).'],
  ['Tưởng tượng tạo hình ảnh mới', '**Tưởng tượng** dựng hình ảnh chưa từng có từ những biểu tượng cũ. Tình huống càng mơ hồ thì tưởng tượng càng dẫn đường.', 'Cách làm: thay đổi kích thước (người khổng lồ), nhấn mạnh (biếm hoạ), **chắp ghép** (nàng tiên cá), **liên hợp** (thuỷ phi cơ), điển hình hoá (nhân vật văn học), **loại suy** (chân vịt tàu thuỷ).'],
  ['Trí nhớ đi qua những bước nào', '**Ghi nhớ** → **gìn giữ** → **tái hiện**. Tái hiện có ba dạng: *nhận lại* (gặp lại thì biết), *nhớ lại* (không cần gặp lại) và *hồi tưởng* (phải cố gắng nhiều).', '**Trí nhớ làm việc** giữ khoảng 5 đến 7 mục theo sách DK; Goldstein nêu các ước tính từ 4 đến 9. Gom thông tin thành nhóm có nghĩa giúp nhớ nhiều hơn. Trí nhớ dài hạn gồm **trí nhớ tình tiết** (sự kiện mình trải qua), **ngữ nghĩa** (kiến thức) và **thao tác** (đạp xe).', 'Bối cảnh cũng là gợi ý: thợ lặn học từ dưới nước thì nhớ lại tốt hơn khi ở dưới nước.'],
  ['Quên và cách chống quên', 'Theo Ebbinghaus, ta quên nhanh lúc đầu rồi chậm dần. Chi tiết mất trước, ý chính mất sau.', 'Cách ôn tốt: ôn **ngay sau khi học**, ôn **rải ra** nhiều đợt, xen kẽ môn, **tự nhớ lại** thay vì chỉ đọc lại, và nghỉ hợp lý.']],
  note:'Hai cuốn sách dùng chung một từ cho hai nghĩa. Ở HUTECH (tr. 88), "trí nhớ thao tác" là trí nhớ làm việc. Ở DK (tr. 31), "trí nhớ thao tác" là nhớ cách làm bằng cơ thể, như đạp xe. Trang này dùng theo nghĩa của DK.',
  yoga:'Thử chia chuỗi động tác thành vài nhóm, mỗi nhóm một tên gọi. Cuối buổi, mời học viên tự nhắc lại chuỗi thay vì làm mẫu thêm lần nữa.',
  work:'Với quy trình mới, thử chia thành vài lần nhắc cách nhau thay cho một buổi tập huấn dài.' },

{ n:7, name:'Cảm xúc, ý chí và thói quen', ask:'Bạn điều khiển cảm xúc, hay cảm xúc điều khiển bạn?', lab:'breath',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 5, tr. 99–115 · How Psychology Works, tr. 32–33',
  secs:[
  ['Xúc cảm và tình cảm khác nhau', '**Xúc cảm** là quá trình: nhất thời, theo tình huống, có cả ở động vật và xuất hiện trước. **Tình cảm** là thuộc tính: ổn định, thường tiềm tàng, chỉ có ở người và xuất hiện sau. Nhiều xúc cảm cùng loại lặp lại sẽ kết thành tình cảm.', 'Hai dạng xúc cảm hay gặp là **xúc động** (rất mạnh, ngắn, khó làm chủ) và **tâm trạng** (vừa hoặc yếu, kéo dài, phủ lên mọi việc). **Stress** nảy sinh trước nguy hiểm, căng thẳng hoặc việc hệ trọng phải quyết nhanh.'],
  ['Hai con đường của cảm xúc trong não', '**Đường nhanh**: đồi thị → hạch hạnh nhân → vùng dưới đồi. Cơ thể sẵn sàng "chiến hay biến" trước khi ta kịp nhận ra, và vì nhanh nên dễ sai.', '**Đường chậm**: đồi thị → vỏ não cảm giác → hồi hải mã. Chính xác hơn, và có thể điều chỉnh phản ứng ban đầu.'],
  ['Quy luật của đời sống tình cảm', '**Lây lan**: vui lây, buồn lây. **Thích ứng**: lặp mãi thì chai sạn. **Tương phản**: tình cảm này làm nổi tình cảm kia. **Di chuyển**: "giận cá chém thớt". **Pha trộn**: "giận thì càng giận mà thương lại càng thương". **Hình thành**: tình cảm đúc từ nhiều xúc cảm cùng loại.'],
  ['Ý chí và hành động ý chí', '**Ý chí** là mặt năng động của ý thức, thể hiện khi ta vượt khó để làm việc có mục đích. Năm phẩm chất: mục đích, độc lập, quyết đoán, kiên trì, tự chủ.', 'Hành động ý chí gồm ba giai đoạn: **chuẩn bị** (có thể đấu tranh động cơ), **thực hiện**, **đánh giá kết quả**.'],
  ['Kỹ xảo và thói quen', 'Cả hai đều là **hành động tự động hoá**. **Kỹ xảo** thiên về kỹ thuật, hình thành nhờ luyện tập có mục đích. **Thói quen** thiên về nhu cầu và nếp sống, luôn gắn với tình huống cụ thể.', 'Mỗi cách tập có một "đỉnh". Khi chững lại, hãy đổi phương pháp thay vì chỉ tập nhiều hơn.']],
  yoga:'Thử gợi ý học viên gắn buổi tập với một tình huống cố định, như sau khi pha trà sáng, vì thói quen luôn gắn với tình huống cụ thể.',
  work:'Tâm trạng của người dẫn dắt có thể lây sang nhóm. Trước cuộc họp khó, thử dành một phút để tự ổn định.' },

{ n:8, name:'Nhân cách, hoạt động, giao tiếp', ask:'Bạn sinh ra đã là mình, hay trở thành mình?', lab:'self',
  src:'Tâm lí học đại cương (HUTECH 2017), bài 3, tr. 33–54 và bài 6, tr. 116–151',
  secs:[
  ['Nhân cách được hình thành', '**Nhân cách** là tổ hợp thuộc tính tâm lý của cá nhân, thể hiện giá trị xã hội và hành vi xã hội của người đó. Trẻ sơ sinh là con người, là cá nhân, nhưng chưa phải một nhân cách.', 'Bốn đặc điểm: **ổn định**, **thống nhất**, **tích cực**, **giao lưu**.'],
  ['Bốn nhóm thuộc tính', '**Xu hướng**: ta hướng tới đâu (nhu cầu, hứng thú, lý tưởng, thế giới quan, niềm tin).', '**Khí chất**: cường độ, tốc độ, nhịp độ của hoạt động tâm lý.', '**Tính cách**: hệ thống thái độ và hành vi tương ứng.', '**Năng lực**: tổ hợp đặc điểm giúp hoạt động có kết quả, với ba mức là năng lực, tài năng, thiên tài.'],
  ['Bốn kiểu khí chất', '**Sôi nổi** (hăng hái): nhanh, cởi mở, dễ thích nghi, có khi hời hợt. **Bình thản**: chậm, chắc, kiên trì, ít bộc lộ. **Nóng nảy**: mạnh, thẳng, quả quyết, khó tự kiềm chế. **Ưu tư**: tinh tế, sâu sắc, hay lo.', 'Không kiểu nào tốt hay xấu hẳn, và phần lớn mọi người là pha trộn.'],
  ['Hoạt động làm nên con người', 'Hoạt động có hai chiều: **xuất tâm** (đưa năng lực vào sản phẩm) và **nhập tâm** (đưa kinh nghiệm vào mình). Leontiev mô tả ba cặp: hoạt động – **động cơ**, hành động – **mục đích**, thao tác – **phương tiện**.', 'Mỗi lứa tuổi có **hoạt động chủ đạo**: vui chơi, học tập, rồi lao động.'],
  ['Giao tiếp', '**Giao tiếp** là xác lập và vận hành quan hệ người – người. Nó giúp trao đổi thông tin, bày tỏ cảm xúc, hiểu nhau, phối hợp và điều chỉnh hành vi.', 'Phân loại theo phương tiện (vật chất, ngôn ngữ, tín hiệu), khoảng cách (trực tiếp, gián tiếp) và quy cách (chính thức, không chính thức).'],
  ['Điều gì quyết định nhân cách', 'Theo giáo trình: sinh học là **tiền đề**, môi trường xã hội là **nguồn gốc**, giáo dục giữ vai trò **chủ đạo**, còn hoạt động và giao tiếp **quyết định trực tiếp**.']],
  note:'Giáo trình nối bốn khí chất với các kiểu thần kinh của Pavlov (tr. 129). Trong nghiên cứu nhân cách, từ cuối thập niên 1980 phần lớn nhà tâm lý chuyển sang mô hình năm yếu tố. Nguồn: Feist, <i>Theories of Personality</i>, tr. 415.',
  yoga:'Người bình thản có thể cần thêm thời gian làm quen, người sôi nổi có thể thích biến thể mới. Thử chuẩn bị hai lựa chọn cho cùng một tư thế.',
  work:'Khi góp ý, thử nói về hành động và mục đích cụ thể ("báo cáo gửi sau 17 giờ") thay vì gắn nhãn tính cách ("em cẩu thả").' }
];

// [id, bài, thuật ngữ, định nghĩa ngắn]
const CARDS = [
['wundt',1,'Wilhelm Wundt','Lập phòng thực nghiệm tâm lý đầu tiên ở Leipzig năm 1879'],
['quatrinh',1,'Quá trình tâm lý','Hiện tượng ngắn, có mở đầu, diễn biến và kết thúc'],
['trangthai',1,'Trạng thái tâm lý','Không rõ mở đầu hay kết thúc, làm nền cho hiện tượng khác'],
['thuoctinh',1,'Thuộc tính tâm lý','Nét tâm lý ổn định, khó hình thành và khó mất đi'],
['quansat',1,'Quan sát','Tri giác có chủ định các biểu hiện bên ngoài để hiểu tâm lý'],
['thucnghiem',1,'Thực nghiệm','Chủ động gây ra hiện tượng trong điều kiện khống chế để tìm nhân quả'],
['tracnghiem',1,'Trắc nghiệm','Công cụ đã chuẩn hoá để đo lường tâm lý'],
['tincay',1,'Độ tin cậy','Đo lại nhiều lần vẫn cho kết quả tương tự'],
['hieuluc',1,'Độ hiệu lực','Đo đúng thứ mình định đo'],
['noiquan',1,'Tự quan sát','Tự mô tả diễn biến tâm lý của chính mình, còn gọi là nội quan'],

['caino',2,'Cái Nó','Phần tâm trí đòi thoả mãn ngay lập tức'],
['caitoi',2,'Cái Tôi','Tiếng nói lý trí, thương lượng giữa ham muốn và chuẩn mực'],
['sieutoi',2,'Siêu Tôi','Lương tâm bên trong, muốn làm điều phải'],
['phongve',2,'Cơ chế phòng vệ','Cách vô thức bóp méo thực tế để bớt lo âu, như chối bỏ'],
['codien',2,'Điều kiện hoá cổ điển','Học bằng cách ghép hai kích thích, như chuông với thức ăn'],
['taotac',2,'Điều kiện hoá tạo tác','Hành vi tăng hay giảm tuỳ theo hậu quả đi sau nó'],
['cungcotieucuc',2,'Củng cố tiêu cực','Lấy đi điều khó chịu để một hành vi tăng lên'],
['nhanban',2,'Thuyết nhân bản','Hướng của Rogers và Maslow, đề cao trải nghiệm và sự phát triển cá nhân'],
['caitoilytuong',2,'Cái tôi lý tưởng','Con người mà ta mong muốn trở thành'],
['nhanthuc',2,'Tâm lý học nhận thức','Xem tâm trí như hệ thống xử lý thông tin'],
['neobam',2,'Thiên kiến neo bám','Quá chú trọng vào mẩu thông tin nhận được đầu tiên'],
['doantau',2,'Hiệu ứng đoàn tàu','Bỏ niềm tin của mình để theo số đông'],

['synapse',3,'Khớp thần kinh','Khe nối nơi tín hiệu truyền từ nơ-ron này sang nơ-ron khác'],
['thuytran',3,'Thuỳ trán','Vùng não lập kế hoạch, lập luận và tự kiểm soát'],
['thuydinh',3,'Thuỳ đỉnh','Vùng não xử lý cảm giác từ cơ thể'],
['thuythaiduong',3,'Thuỳ thái dương','Vùng não gắn với âm thanh, ngôn ngữ và trí nhớ'],
['thuycham',3,'Thuỳ chẩm','Vùng não xử lý hình ảnh'],
['broca',3,'Vùng Broca','Vùng giúp nói thành lời trôi chảy'],
['wernicke',3,'Vùng Wernicke','Vùng giúp hiểu lời nói'],
['hanhnhan',3,'Hạch hạnh nhân','Cấu trúc đánh giá mối đe doạ và cảm xúc rất nhanh'],
['haima',3,'Hồi hải mã','Cấu trúc giúp chuyển ký ức ngắn hạn thành dài hạn'],
['dopamine',3,'Dopamine','Chất dẫn truyền gắn với động cơ và phần thưởng'],
['serotonin',3,'Serotonin','Chất dẫn truyền gắn với tâm trạng, sự điềm tĩnh và cảm giác thèm ăn'],
['gaba',3,'GABA','Chất dẫn truyền ức chế chủ yếu, giúp làm dịu'],

['chuthe',4,'Tính chủ thể','Cùng một hiện thực, mỗi người phản ánh theo cách riêng'],
['tuythuc',4,'Tự ý thức','Khả năng nhận thức, đánh giá và điều chỉnh chính mình'],
['vothuc',4,'Vô thức','Hiện tượng tâm lý mà ý thức không nhận biết hay kiểm soát'],
['tamthe',4,'Tâm thế','Sự sẵn sàng đón nhận một điều gì đó'],
['tiemthuc',4,'Tiềm thức','Nơi kỹ xảo và thói quen thành thục lùi xuống, không cần nghĩ nữa'],
['khongchudinh',4,'Chú ý không chủ định','Bị thứ mới lạ hay nổi bật thu hút, không cần cố gắng'],
['cochudinh',4,'Chú ý có chủ định','Có mục đích, cần nỗ lực và lâu sẽ mệt'],
['sauchudinh',4,'Chú ý sau chủ định','Ban đầu phải cố, sau say mê nên không còn thấy gắng sức'],
['phanphoi',4,'Phân phối chú ý','Cùng lúc chú ý nhiều hoạt động một cách có chủ định'],
['dichuyenchuy',4,'Di chuyển chú ý','Chuyển có ý thức từ đối tượng này sang đối tượng khác'],

['camgiac',5,'Cảm giác','Phản ánh riêng lẻ từng thuộc tính bên ngoài của sự vật'],
['trigiac',5,'Tri giác','Phản ánh trọn vẹn các thuộc tính bên ngoài của sự vật'],
['nguong',5,'Ngưỡng cảm giác','Giới hạn cường độ kích thích để gây ra được cảm giác'],
['thichungcg',5,'Thích ứng cảm giác','Độ nhạy thay đổi theo cường độ kích thích'],
['tuongphancg',5,'Tương phản cảm giác','Hai kích thích cùng loại cạnh hoặc nối nhau làm đổi cảm nhận'],
['butru',5,'Bù trừ cảm giác','Một giác quan yếu đi, giác quan khác nhạy lên'],
['loancamgiac',5,'Loạn cảm giác','Kích thích giác quan này lại gợi cảm giác của giác quan khác'],
['luachon',5,'Tính lựa chọn','Tri giác tách đối tượng ra khỏi bối cảnh'],
['ondinh',5,'Tính ổn định','Vẫn nhận ra sự vật như cũ dù điều kiện nhìn đã đổi'],
['tonggiac',5,'Tổng giác','Tâm trạng và kinh nghiệm nhuộm màu điều ta tri giác'],
['aoanh',5,'Ảo ảnh tri giác','Tri giác sai lệch có quy luật, gặp ở mọi người bình thường'],

['tuduy',6,'Tư duy','Tìm ra bản chất và quan hệ có quy luật mà trước đó chưa biết'],
['phantich',6,'Phân tích','Tách đối tượng thành các bộ phận để hiểu sâu hơn'],
['tonghop',6,'Tổng hợp','Gộp các thành phần đã tách thành một chỉnh thể'],
['khaiquat',6,'Khái quát hoá','Gom nhiều đối tượng thành nhóm theo thuộc tính chung'],
['tuongtuong',6,'Tưởng tượng','Tạo hình ảnh chưa từng có từ những biểu tượng đã có'],
['loaisuy',6,'Loại suy','Tạo cái mới bằng cách mô phỏng sự vật có thật'],
['lamviec',6,'Trí nhớ làm việc','Giữ tạm khoảng 5 đến 7 mục để dùng ngay'],
['tinhtiet',6,'Trí nhớ tình tiết','Nhớ những sự kiện chính mình đã trải qua'],
['ngunghia',6,'Trí nhớ ngữ nghĩa','Nhớ kiến thức, như tên thủ đô của một nước'],
['thaotac',6,'Trí nhớ thao tác','Nhớ cách làm bằng cơ thể, như đạp xe'],
['nhanlai',6,'Nhận lại','Gặp lại đối tượng thì biết là đã từng gặp'],
['ebbinghaus',6,'Đường cong quên','Quên nhanh lúc đầu rồi chậm dần, theo Ebbinghaus'],
['onraira',6,'Ôn rải ra','Chia việc ôn thành nhiều đợt cách nhau thay vì dồn một lần'],

['xuccam',7,'Xúc cảm','Quá trình rung động nhất thời, gắn với tình huống'],
['tinhcam',7,'Tình cảm','Thái độ rung cảm ổn định, chỉ có ở người'],
['xucdong',7,'Xúc động','Xúc cảm rất mạnh, ngắn, khó làm chủ bản thân'],
['tamtrang',7,'Tâm trạng','Xúc cảm vừa hoặc yếu, kéo dài và bao trùm mọi việc'],
['laylan',7,'Quy luật lây lan','Tình cảm truyền từ người này sang người khác'],
['thichungtc',7,'Quy luật thích ứng','Tình cảm lặp lại mãi thì yếu đi, chai sạn'],
['dichuyentc',7,'Quy luật di chuyển','Tình cảm chuyển sang đối tượng có liên quan'],
['phatron',7,'Quy luật pha trộn','Hai tình cảm trái ngược cùng tồn tại mà không loại trừ nhau'],
['ychi',7,'Ý chí','Năng lực vượt khó để thực hiện hành động có mục đích'],
['daudongco',7,'Đấu tranh động cơ','Giằng co giữa các mục đích trước khi quyết định hành động'],
['kyxao',7,'Kỹ xảo','Hành động tự động hoá thiên về kỹ thuật, nhờ luyện tập'],
['thoiquen',7,'Thói quen','Hành động tự động hoá thành nhu cầu, nếp sống'],

['nhancach',8,'Nhân cách','Tổ hợp thuộc tính tâm lý thể hiện giá trị và hành vi xã hội của một người'],
['xuhuong',8,'Xu hướng','Hệ thống thúc đẩy bên trong: nhu cầu, hứng thú, lý tưởng, niềm tin'],
['khichat',8,'Khí chất','Cường độ, tốc độ và nhịp độ của hoạt động tâm lý'],
['tinhcach',8,'Tính cách','Hệ thống thái độ và hành vi tương ứng của một người'],
['nangluc',8,'Năng lực','Tổ hợp đặc điểm giúp một hoạt động đạt kết quả'],
['binhthan',8,'Khí chất bình thản','Chậm mà chắc, kiên trì, ít bộc lộ cảm xúc'],
['nongnay',8,'Khí chất nóng nảy','Mạnh mẽ, thẳng thắn, dễ bị kích thích, khó kiềm chế'],
['uutu',8,'Khí chất ưu tư','Tinh tế, sâu sắc, nhạy cảm, hay lo lắng'],
['soinoi',8,'Khí chất sôi nổi','Nhanh nhẹn, cởi mở, dễ thích nghi, có khi hời hợt'],
['nhaptam',8,'Nhập tâm','Chuyển kinh nghiệm từ thế giới vào vốn liếng của mình'],
['xuattam',8,'Xuất tâm','Chuyển năng lực của mình vào sản phẩm làm ra'],
['chudao',8,'Hoạt động chủ đạo','Hoạt động ảnh hưởng quyết định đến tâm lý ở một lứa tuổi'],
['giaotiep',8,'Giao tiếp','Xác lập và vận hành quan hệ giữa người với người']
];

// [bài, id khái niệm đúng, tình huống, [đáp án đúng, 3 đáp án nhiễu], giải thích, 1 nếu ví dụ có trong sách]
const CASES = [
[1,'thucnghiem','Một nhóm nghiên cứu chia ngẫu nhiên người học thành hai phòng, chỉ khác nhau ở tiếng ồn, rồi so điểm ghi nhớ.',['Thực nghiệm','Quan sát','Điều tra bằng phiếu','Phân tích sản phẩm hoạt động'],'Người nghiên cứu chủ động thay đổi một yếu tố và khống chế phần còn lại, nên có thể nói về nhân quả.'],
[1,'quansat','Cô giáo ngồi cuối lớp, ghi lại số lần từng em giơ tay mà không can thiệp gì.',['Quan sát','Thực nghiệm','Trắc nghiệm','Đàm thoại'],'Đây là tri giác có chủ định, có ghi chép và không tác động vào đối tượng.'],
[1,'hieuluc','Một bài test "đo sự kiên trì" luôn cho điểm giống nhau, nhưng thật ra chỉ đo tốc độ đọc.',['Thiếu độ hiệu lực','Thiếu độ tin cậy','Thiếu tính tự nhiên','Thiếu câu hỏi mở'],'Kết quả lặp lại được nên đáng tin cậy, nhưng bài test không đo đúng thứ cần đo.'],
[1,'tincay','Hôm nay làm test được 30 điểm, hai ngày sau làm lại được 75, dù cuộc sống không có gì thay đổi.',['Thiếu độ tin cậy','Thiếu độ hiệu lực','Thiếu tính chủ thể','Thiếu tính tích cực'],'Công cụ tin cậy phải cho kết quả tương tự khi đo lại trong điều kiện giống nhau.'],
[1,'trangthai','Minh thấy hồi hộp suốt lúc chờ nghe đọc kết quả thi.',['Trạng thái tâm lý','Quá trình tâm lý','Thuộc tính tâm lý','Kỹ xảo'],'Sự hồi hộp làm nền cho mọi suy nghĩ lúc đó và không có mở đầu, kết thúc rõ.',1],
[1,'thuoctinh','Ai làm việc cùng chị Hoa cũng nhận xét chị chăm chỉ và trung thực, năm nào cũng vậy.',['Thuộc tính tâm lý','Trạng thái tâm lý','Quá trình tâm lý','Tâm thế'],'Nét ổn định, bền vững và riêng của một người là thuộc tính.'],
[1,'noiquan','Bạn ghi nhật ký, mô tả từng thay đổi cảm xúc của mình trong lúc ngồi thiền.',['Tự quan sát','Quan sát khách quan','Thực nghiệm','Trắc nghiệm'],'Tự mô tả diễn biến bên trong là nội quan. Nó hữu ích nhưng cần đối chiếu với cách khác để tránh suy diễn.'],

[2,'codien','Mỗi lần nghe tiếng khoan của nha sĩ là An co người lại, dù chưa ai chạm vào.',['Điều kiện hoá cổ điển','Điều kiện hoá tạo tác','Hiệu ứng đoàn tàu','Khái quát hoá'],'Tiếng khoan đã được ghép với cơn đau nên tự nó gây ra phản ứng.'],
[2,'cungcotieucuc','Xe kêu bíp bíp khó chịu cho tới khi bạn thắt dây an toàn. Dần dần bạn thắt dây ngay khi lên xe.',['Củng cố tiêu cực','Củng cố tích cực','Trừng phạt tích cực','Trừng phạt tiêu cực'],'Điều khó chịu bị lấy đi (tiêu cực) và hành vi thắt dây tăng lên (củng cố).'],
[2,'taotac','Bé được dán một ngôi sao mỗi lần tự dọn đồ chơi, nên ngày càng hay dọn.',['Điều kiện hoá tạo tác','Điều kiện hoá cổ điển','Cơ chế phòng vệ','Loại suy'],'Hành vi tăng nhờ hậu quả dễ chịu đến sau nó.'],
[2,'phongve','Bác sĩ báo kết quả xấu. Ông Bình bảo "chắc phòng khám nhầm mẫu" rồi về nhà như không có gì.',['Cơ chế phòng vệ: chối bỏ','Thiên kiến neo bám','Củng cố tiêu cực','Tổng giác'],'Chối bỏ giúp giảm lo âu bằng cách không thừa nhận thực tế.'],
[2,'neobam','Áo ghi giá gốc 2 triệu, giảm còn 900 nghìn. Bạn thấy rẻ, dù chỉ định mua áo khoảng 400 nghìn.',['Thiên kiến neo bám','Hiệu ứng đoàn tàu','Điều kiện hoá cổ điển','Tính ổn định của tri giác'],'Con số 2 triệu xuất hiện đầu tiên và kéo lệch phán đoán về sau.'],
[2,'doantau','Cả nhóm chọn quán A nên bạn cũng khen quán A, dù trong bụng thích quán B.',['Hiệu ứng đoàn tàu','Thiên kiến neo bám','Quy luật di chuyển','Siêu Tôi'],'Đó là gạt quan điểm của mình để theo số đông.'],
[2,'sieutoi','Không ai biết bạn nhận thừa tiền thối, nhưng có tiếng nói trong đầu bảo "phải trả lại". Theo Freud, đó là phần nào?',['Siêu Tôi','Cái Nó','Cái Tôi','Tiền ý thức'],'Siêu Tôi là lực thôi thúc làm điều phải, như một phụ huynh nghiêm khắc bên trong.'],
[2,'nhanban','Nhà tham vấn tập trung vào cách thân chủ nhìn chính mình và tin rằng họ có khả năng tự phát triển.',['Thuyết nhân bản','Thuyết hành vi','Phân tâm học','Tâm lý sinh học'],'Đề cao góc nhìn của người trong cuộc và khả năng phát triển là tinh thần của Rogers.'],

[3,'thuycham','Sau chấn thương ở phía sau đầu, mắt một người vẫn lành nhưng họ gặp khó khăn khi nhìn. Vùng nào nhiều khả năng bị ảnh hưởng?',['Thuỳ chẩm','Thuỳ trán','Thuỳ đỉnh','Vùng Broca'],'Thuỳ chẩm nằm phía sau não và xử lý hình ảnh.'],
[3,'broca','Bệnh nhân hiểu người khác nói nhưng nói ra rất khó khăn, từng từ rời rạc.',['Vùng Broca','Vùng Wernicke','Hồi hải mã','Tiểu não'],'Broca gắn với việc tạo lời nói. Khó hiểu lời nói thì gắn với Wernicke nhiều hơn.'],
[3,'wernicke','Bệnh nhân nói trôi chảy nhưng câu khó hiểu, và họ cũng khó hiểu lời người khác.',['Vùng Wernicke','Vùng Broca','Thuỳ chẩm','Vùng dưới đồi'],'Wernicke giữ vai trò chính trong việc hiểu ngôn ngữ.'],
[3,'haima','Một người nhớ rõ tuổi thơ nhưng không tạo được ký ức lâu dài mới về những việc vừa xảy ra.',['Hồi hải mã','Hạch hạnh nhân','Thuỳ chẩm','Tiểu não'],'Hồi hải mã giúp chuyển ký ức ngắn hạn thành dài hạn.'],
[3,'hanhnhan','Thấy sợi dây trên đường mòn, bạn giật lùi trước cả khi kịp nghĩ "rắn à?". Cấu trúc nào phản ứng đầu tiên?',['Hạch hạnh nhân','Hồi hải mã','Thuỳ chẩm','Vùng Broca'],'Hạch hạnh nhân đánh giá đe doạ theo đường nhanh, vô thức, nên có thể nhầm.'],
[3,'thuytran','Bạn kìm lại, không gửi tin nhắn đang giận, và nghĩ xem ngày mai nên nói gì.',['Thuỳ trán','Thuỳ chẩm','Thuỳ đỉnh','Thân não'],'Tự kiểm soát và lập kế hoạch là việc của thuỳ trán.'],
[3,'gaba','Chất nào là chất dẫn truyền ức chế chủ yếu, làm chậm sự truyền dẫn và giúp làm dịu?',['GABA','Glutamate','Adrenaline','Acetylcholine'],'GABA ức chế, còn glutamate là chất kích thích phổ biến nhất.',1],
[3,'dopamine','Chất nào thường được nhắc tới khi nói về động cơ và phần thưởng?',['Dopamine','GABA','Endorphin','Acetylcholine'],'Dopamine giữ vai trò chính trong hành vi có động cơ tìm phần thưởng.',1],

[4,'khongchudinh','Đang họp thì có tiếng ly vỡ, cả phòng quay lại nhìn.',['Chú ý không chủ định','Chú ý có chủ định','Chú ý sau chủ định','Phân phối chú ý'],'Kích thích mạnh và bất ngờ kéo chú ý đi mà không cần cố gắng.'],
[4,'sauchudinh','Bạn ép mình đọc 10 trang đầu, rồi truyện cuốn quá, ngẩng lên đã hết hai tiếng.',['Chú ý sau chủ định','Chú ý không chủ định','Di chuyển chú ý','Tâm thế'],'Bắt đầu bằng nỗ lực rồi được hứng thú nâng đỡ.',1],
[4,'phanphoi','Giáo viên vừa làm mẫu tư thế, vừa đếm nhịp, vừa để ý một học viên mới.',['Phân phối chú ý','Di chuyển chú ý','Chú ý không chủ định','Phân tán chú ý'],'Cùng lúc chú ý nhiều việc có chủ định. Làm được vì phần lớn đã quen thuộc.'],
[4,'dichuyenchuy','Trả lời xong điện thoại, bạn chủ động quay lại bảng tính và tập trung ngay.',['Di chuyển chú ý','Phân tán chú ý','Phân phối chú ý','Chú ý không chủ định'],'Chuyển đối tượng một cách có ý thức, và chú ý lại tập trung cao ở đối tượng mới.'],
[4,'tiemthuc','Lái xe về tới nhà mới nhận ra mình không nhớ đã rẽ những khúc nào.',['Tiềm thức','Tự ý thức','Tâm thế','Chú ý có chủ định'],'Kỹ xảo thành thục vận hành mà không cần ý thức kiểm soát từng bước.'],
[4,'chuthe','Cùng nghe một bài giảng, người thấy cuốn hút, người thấy chán.',['Tính chủ thể của tâm lý','Tính ổn định của tri giác','Quy luật ngưỡng','Quy luật lây lan'],'Mỗi người phản ánh cùng một hiện thực qua kinh nghiệm và nhu cầu của mình.',1],
[4,'tuythuc','Sau buổi họp, bạn nhận ra mình hay ngắt lời và quyết định sẽ sửa.',['Tự ý thức','Vô thức','Tâm thế','Cơ chế phòng vệ'],'Tự nhận xét, tự đánh giá và tự điều chỉnh là biểu hiện của tự ý thức.'],

[5,'thichungcg','Vào rạp chiếu phim tối om, vài phút sau mới thấy rõ hàng ghế.',['Quy luật thích ứng','Quy luật tương phản','Quy luật ngưỡng','Tính ổn định'],'Kích thích yếu nên độ nhạy của mắt tăng dần.',1],
[5,'tuongphancg','Vừa ăn kẹo xong, miếng bánh ngọt bỗng nhạt.',['Quy luật tương phản','Quy luật bù trừ','Loạn cảm giác','Tổng giác'],'Hai kích thích cùng loại (vị ngọt) nối tiếp nhau làm đổi cảm nhận.',1],
[5,'butru','Người khiếm thị nhận ra khách quen chỉ qua tiếng bước chân.',['Quy luật bù trừ','Quy luật thích ứng','Tính lựa chọn','Ảo ảnh tri giác'],'Khi một giác quan mất đi, giác quan khác nhạy hơn.'],
[5,'loancamgiac','Nghe móng tay cào bảng, bạn rùng mình "ghê người".',['Loạn cảm giác','Quy luật thích ứng','Quy luật ngưỡng','Tính ổn định'],'Kích thích âm thanh lại làm xuất hiện cảm giác ở cơ quan khác.'],
[5,'ondinh','Dưới đèn vàng, bạn vẫn biết chiếc áo của mình màu trắng.',['Tính ổn định của tri giác','Tính lựa chọn của tri giác','Ảo ảnh tri giác','Quy luật bù trừ'],'Kinh nghiệm giữ cho hình ảnh tri giác không đổi khi điều kiện đổi.'],
[5,'tonggiac','Hôm thất tình, con phố quen bỗng thấy ảm đạm.',['Tổng giác','Tính ổn định','Quy luật ngưỡng','Quy luật thích ứng'],'Tri giác phụ thuộc đời sống tâm lý của người nhìn: "Người buồn cảnh có vui đâu bao giờ".'],
[5,'luachon','Giữa sân trường đông nghịt, bạn thấy ngay đứa bạn thân.',['Tính lựa chọn của tri giác','Tính ổn định của tri giác','Quy luật tương phản','Loạn cảm giác'],'Tri giác tách đối tượng có ý nghĩa với ta ra khỏi bối cảnh.',1],
[5,'camgiac','Bịt mắt, có vật đặt lên tay. Bạn chỉ biết nó lạnh và nặng, không biết là gì.',['Cảm giác','Tri giác','Tổng giác','Tưởng tượng'],'Bạn mới phản ánh được từng thuộc tính riêng lẻ. Gọi được tên vật thì đã là tri giác.',1],

[6,'phantich','Muốn hiểu vì sao quy trình chậm, bạn tách nó thành sáu bước và xem từng bước.',['Phân tích','Tổng hợp','Khái quát hoá','Loại suy'],'Phân tích là tách đối tượng thành bộ phận.'],
[6,'khaiquat','Bạn nhận ra xe đạp, thuyền và máy bay đều là "phương tiện đi lại".',['Khái quát hoá','Phân tích','Chắp ghép','Nhận lại'],'Gom nhiều đối tượng khác nhau thành một nhóm theo thuộc tính chung.'],
[6,'loaisuy','Nhìn chân vịt bơi, người ta làm ra chân vịt tàu thuỷ.',['Loại suy','Chắp ghép','Điển hình hoá','Nhấn mạnh'],'Mô phỏng chi tiết của sự vật có thật để tạo ra cái mới.',1],
[6,'thaotac','Mười năm không đạp xe, ngồi lên vẫn đi được.',['Trí nhớ thao tác','Trí nhớ tình tiết','Trí nhớ ngữ nghĩa','Trí nhớ làm việc'],'Cơ thể nhớ cách làm mà không cần hồi tưởng có ý thức.'],
[6,'tinhtiet','Bạn kể lại buổi dạy đầu tiên: phòng nào, trời mưa ra sao, mình run thế nào.',['Trí nhớ tình tiết','Trí nhớ ngữ nghĩa','Trí nhớ thao tác','Nhận lại'],'Sự kiện mình trải qua, gắn với cảm giác và cảm xúc.'],
[6,'nhanlai','Không nhớ nổi tên bài hát, nhưng nhạc vừa vang lên là biết ngay "bài này nghe rồi".',['Nhận lại','Nhớ lại','Hồi tưởng','Tưởng tượng'],'Tái hiện khi được tri giác lại đối tượng là nhận lại.'],
[6,'lamviec','Bạn lẩm nhẩm số điện thoại cho tới lúc bấm xong rồi quên luôn.',['Trí nhớ làm việc','Trí nhớ ngữ nghĩa','Trí nhớ thao tác','Đường cong quên'],'Giữ thông tin tạm thời để dùng ngay.'],
[6,'onraira','Có 4 giờ ôn thi. Theo giáo trình, cách nào giúp nhớ lâu nhất?',['Chia thành nhiều đợt cách ngày và tự nhớ lại','Ôn liền 4 giờ tối trước hôm thi','Đọc lại toàn bộ nhiều lần liên tục','Chỉ học các chi tiết nhỏ'],'Ôn rải ra và tích cực nhớ lại chống quên tốt hơn ôn dồn.'],

[7,'dichuyentc','Bị sếp mắng, về nhà cáu với cả nhà.',['Quy luật di chuyển','Quy luật lây lan','Quy luật pha trộn','Quy luật tương phản'],'"Giận cá chém thớt": tình cảm chuyển từ đối tượng này sang đối tượng khác.'],
[7,'phatron','"Giận thì càng giận mà thương lại càng thương."',['Quy luật pha trộn','Quy luật di chuyển','Quy luật thích ứng','Quy luật lây lan'],'Hai tình cảm đối cực cùng xảy ra mà không loại trừ nhau.',1],
[7,'laylan','Cả lớp đang mệt, một người cười phá lên, rồi ai cũng cười theo.',['Quy luật lây lan','Quy luật tương phản','Quy luật di chuyển','Quy luật thích ứng'],'Xúc cảm truyền từ người này sang người khác.'],
[7,'thichungtc','Tháng đầu xa nhà nhớ quay quắt, nửa năm sau thấy quen.',['Quy luật thích ứng','Quy luật pha trộn','Quy luật di chuyển','Quy luật lây lan'],'Tình cảm lặp lại với cường độ không đổi thì yếu dần.',1],
[7,'dichuyentc','"Yêu nhau yêu cả đường đi, ghét nhau ghét cả tông ti họ hàng."',['Quy luật di chuyển','Quy luật tương phản','Quy luật pha trộn','Quy luật hình thành'],'Tình cảm lan từ một người sang mọi thứ có liên quan đến người đó.',1],
[7,'tamtrang','Cả tuần nay bạn hơi buồn mà không rõ vì sao, làm gì cũng thấy nhạt.',['Tâm trạng','Xúc động','Tình cảm trí tuệ','Kỹ xảo'],'Cường độ vừa hoặc yếu, kéo dài và bao trùm mọi hoạt động.'],
[7,'xucdong','Trong cơn giận, Nam đập điện thoại rồi hối hận ngay.',['Xúc động','Tâm trạng','Thói quen','Tình cảm đạo đức'],'Rất mạnh, rất ngắn và khó làm chủ mình.'],
[7,'daudongco','5 giờ sáng chuông reo. Nửa muốn dậy tập, nửa muốn ngủ tiếp.',['Đấu tranh động cơ','Đánh giá kết quả','Quy luật thích ứng','Di chuyển chú ý'],'Nó diễn ra ở giai đoạn chuẩn bị của hành động ý chí, trước khi quyết định.'],
[7,'kyxao','Gõ mười ngón không nhìn bàn phím sau nhiều tháng luyện.',['Kỹ xảo','Thói quen','Bản năng','Tâm thế'],'Hành động tự động hoá mang tính kỹ thuật, nhờ luyện tập có mục đích.'],

[8,'uutu','Trang tinh tế, nghĩ kỹ, tình cảm sâu, nhưng hay lo và ngại chỗ mới.',['Khí chất ưu tư','Khí chất bình thản','Khí chất nóng nảy','Khí chất sôi nổi'],'Kiểu ưu tư nhạy cảm và sâu sắc, dễ lo lắng.'],
[8,'binhthan','Dự án rối tung, anh Tín vẫn chậm rãi làm từng việc, ít biểu lộ, không bỏ dở.',['Khí chất bình thản','Khí chất ưu tư','Khí chất sôi nổi','Khí chất nóng nảy'],'Chậm, chắc, kiên trì và tự kiềm chế tốt.'],
[8,'nongnay','Huy thẳng thắn, quyết rất nhanh, dốc hết sức, nhưng dễ bùng nổ.',['Khí chất nóng nảy','Khí chất sôi nổi','Khí chất bình thản','Khí chất ưu tư'],'Hưng phấn mạnh hơn ức chế nên nhiệt tình mà khó kiềm chế.'],
[8,'soinoi','Mai quen ai cũng nhanh, thích việc mới, thích nghi dễ, nhưng mau chán.',['Khí chất sôi nổi','Khí chất nóng nảy','Khí chất ưu tư','Khí chất bình thản'],'Mạnh, cân bằng, linh hoạt, nhưng có khi hời hợt.'],
[8,'nhaptam','Sau khi vẽ xong bức tranh, tay nghề và hiểu biết của hoạ sĩ đều tăng.',['Nhập tâm','Xuất tâm','Loại suy','Giao tiếp gián tiếp'],'Kinh nghiệm từ hoạt động quay về thành vốn liếng của người làm.',1],
[8,'xuattam','Nhìn món gốm là thấy sự tỉ mỉ và gu thẩm mỹ của người thợ.',['Xuất tâm','Nhập tâm','Tổng giác','Khí chất'],'Năng lực và phẩm chất của người làm đã chuyển vào sản phẩm.'],
[8,'chudao','Theo giáo trình, hoạt động chủ đạo của trẻ trước tuổi đi học là gì?',['Vui chơi','Học tập','Lao động','Hoạt động xã hội'],'Vui chơi ảnh hưởng quyết định đến tâm lý ở tuổi này. Tới tuổi học sinh mới là học tập.',1],
[8,'giaotiep','Trường hợp nào là giao tiếp theo nghĩa tâm lý học?',['Hai học sinh truy bài cho nhau','Hai vệ tinh phát và thu tín hiệu','Một bé đùa với con mèo','Hai con khỉ bắt chấy cho nhau'],'Giao tiếp là quan hệ người – người, cả hai bên đều là chủ thể.',1],
[8,'tinhcach','Khiêm tốn, cần cù, trung thực thuộc nhóm thuộc tính nào của nhân cách?',['Tính cách','Khí chất','Năng lực','Hứng thú'],'Đó là thái độ với bản thân, với lao động, với người khác, thể hiện qua hành vi.',1]
];

// Phân loại nhanh: [nội dung, chỉ số nhóm]
const SORTS = [
{ l:1, t:'Quá trình, trạng thái hay thuộc tính?', b:['Quá trình','Trạng thái','Thuộc tính'], c:['quatrinh','trangthai','thuoctinh'],
  i:[['Đang giải một bài toán',0],['Nhớ lại tên người bạn cũ',0],['Nhìn và nhận ra biển báo',0],['Nghe hiểu một câu nói',0],['Hồi hộp chờ kết quả',1],['Buồn man mác cả ngày',1],['Chăm chú nghe giảng',1],['Căng thẳng trước giờ thi',1],['Tính trung thực',2],['Khí chất nóng nảy',2],['Năng lực âm nhạc',2],['Tính cẩn thận',2]] },
{ l:2, t:'Trường phái nào nói vậy?', b:['Phân tâm','Hành vi','Nhân bản','Nhận thức'], c:['phongve','taotac','nhanban','nhanthuc'],
  i:[['Giấc mơ hé lộ điều bị dồn nén',0],['Cái Nó, Cái Tôi, Siêu Tôi',0],['Xung đột vô thức',0],['Con chó nghe chuông chảy dãi',1],['Phần thưởng làm hành vi tăng',1],['Chỉ nghiên cứu điều quan sát được',1],['Tự khẳng định bản thân',2],['Cái tôi lý tưởng',2],['Rogers và Maslow',2],['Tâm trí như máy tính',3],['Nhập liệu, xử lý, xuất liệu',3],['Thiên kiến neo bám',3]] },
{ l:3, t:'Việc này thuộc thuỳ nào?', b:['Thuỳ trán','Thuỳ đỉnh','Thái dương','Thuỳ chẩm'], c:['thuytran','thuydinh','thuythaiduong','thuycham'],
  i:[['Lập kế hoạch cho tuần tới',0],['Kìm lại câu nói nóng giận',0],['Chủ động nhấc tay lên',0],['Vùng Broca',0],['Cảm nhận vải mềm trên da',1],['Biết nước đang nóng',1],['Xử lý cảm giác từ cơ thể',1],['Nhận ra giọng mẹ',2],['Vùng Wernicke',2],['Nghe và xử lý âm thanh',2],['Phân biệt màu và hình',3],['Xử lý hình ảnh đầu tiên',3]] },
{ l:4, t:'Loại chú ý nào?', b:['Không chủ định','Có chủ định','Sau chủ định'], c:['khongchudinh','cochudinh','sauchudinh'],
  i:[['Quay lại vì tiếng nổ',0],['Mắt dừng ở biển hiệu nhấp nháy',0],['Ngửi mùi cà phê, ngẩng lên',0],['Tự nhắc mình nghe hết cuộc họp',1],['Cố đọc hợp đồng dài',1],['Tập trung đếm hơi thở lúc mới tập',1],['Dò lỗi trong bảng số liệu',1],['Đọc cố rồi cuốn, quên giờ',2],['Đan len say sưa sau lúc đầu ngại',2],['Ban đầu ép mình học, giờ mê',2]] },
{ l:5, t:'Quy luật cảm giác nào?', b:['Thích ứng','Tương phản','Bù trừ'], c:['thichungcg','tuongphancg','butru'],
  i:[['Vào phòng một lúc hết thấy mùi',0],['Xuống hồ lát sau hết lạnh',0],['Từ sáng vào tối, dần thấy rõ',0],['Đeo đồng hồ mãi không thấy nữa',0],['Ăn kẹo xong, bánh thành nhạt',1],['Sau nước lạnh, nước ấm thấy nóng',1],['Giấy trắng nổi hơn trên nền đen',1],['Nhấc vật nặng xong, vật nhẹ như không',1],['Người mù sờ chữ rất tinh',2],['Mất thính lực, mắt tinh ý hơn',2],['Người điếc mù nhạy với rung động',2]] },
{ l:6, t:'Loại trí nhớ nào?', b:['Tình tiết','Ngữ nghĩa','Thao tác','Làm việc'], c:['tinhtiet','ngunghia','thaotac','lamviec'],
  i:[['Ngày đầu tiên đi làm',0],['Bữa tối sinh nhật năm ngoái',0],['Lần đầu thấy biển',0],['Hà Nội là thủ đô Việt Nam',1],['Nghĩa của từ "nhận thức"',1],['Nước sôi ở 100 độ C',1],['Buộc dây giày',2],['Đạp xe',2],['Bơi ếch',2],['Giữ mã OTP tới lúc nhập',3],['Nhẩm 27 + 48',3],['Nhớ đầu câu khi nghe hết câu',3]] },
{ l:7, t:'Xúc cảm hay tình cảm?', b:['Xúc cảm','Tình cảm'], c:['xuccam','tinhcam'],
  i:[['Là một quá trình tâm lý',0],['Nhất thời, theo tình huống',0],['Có cả ở động vật',0],['Xuất hiện trước',0],['Giật mình sợ khi chó sủa',0],['Mừng rỡ lúc nhận quà',0],['Là một thuộc tính tâm lý',1],['Ổn định, xác định',1],['Chỉ có ở người',1],['Thường ở trạng thái tiềm tàng',1],['Tình yêu quê hương',1],['Lòng thương con của mẹ',1]] },
{ l:8, t:'Bốn khí chất', b:['Sôi nổi','Bình thản','Nóng nảy','Ưu tư'], c:['soinoi','binhthan','nongnay','uutu'],
  i:[['Hoạt bát, dễ thích nghi',0],['Quan hệ rộng, vui tính',0],['Nhớ nhanh nhưng dễ hời hợt',0],['Điềm đạm, làm có phương pháp',1],['Chậm nhưng kiên trì',1],['Ít bộc lộ, tự chủ cao',1],['Thẳng thắn, hay vội',2],['Bùng nổ rồi thôi',2],['Quả quyết tới mức liều',2],['Nhạy cảm, hay lo',3],['Tưởng tượng phong phú, rụt rè',3],['Tình cảm sâu và bền',3]] }
];

// Xếp đúng thứ tự: các mục ghi sẵn theo thứ tự đúng
const ORDERS = [
{ l:1, c:'wundt', t:'Dòng thời gian của tâm lý học', i:['Aristotle viết về linh hồn','Wundt lập phòng thực nghiệm ở Leipzig','Freud viết Giải mã giấc mơ','Watson công bố nguyên lý thuyết hành vi','Maslow nói về động cơ và nhân cách'], w:'Khoảng 350 TCN → 1879 → 1900 → 1913 → 1954.' },
{ l:2, c:'nhanthuc', t:'Tâm trí xử lý thông tin (mùi khét khi lái xe)', i:['Mũi nhận tín hiệu mùi khét','Não so mùi ấy với ký ức cũ','Kết luận có thể dây cu-roa hỏng','Dừng xe và mở nắp ca-pô'], w:'Nhập liệu → xử lý → quyết định → xuất liệu thành hành vi.' },
{ l:3, c:'synapse', t:'Một tín hiệu đi qua khớp thần kinh', i:['Xung điện chạy dọc nơ-ron thứ nhất','Chất dẫn truyền được phóng ra','Chất dẫn truyền băng qua khe synapse','Nơ-ron kế bên được kích hoạt'], w:'Điện → hoá → điện: đó là cách nơ-ron nói chuyện.' },
{ l:4, c:'sauchudinh', t:'Từ ép mình đến say mê', i:['Đặt mục đích phải đọc xong chương','Cố gắng gạt điều gây xao nhãng','Nội dung bắt đầu gây hứng thú','Đọc say sưa, không còn thấy gắng sức'], w:'Chú ý có chủ định chuyển thành chú ý sau chủ định.' },
{ l:5, c:'trigiac', t:'Từ kích thích đến tri giác', i:['Vật tác động vào giác quan','Giác quan mã hoá, gửi tín hiệu lên não','Có cảm giác về từng thuộc tính','Não tổ chức lại và gọi tên vật'], w:'Cảm giác cung cấp nguyên liệu, tri giác tổ chức chúng thành một chỉnh thể.' },
{ l:6, c:'haima', t:'Một ký ức hình thành', i:['Chú ý vào sự kiện','Cảm xúc và cảm giác được ghi nhận','Trí nhớ làm việc giữ tạm','Hồi hải mã mã hoá','Củng cố thành ký ức dài hạn'], w:'Từ khoảnh khắc chú ý đến khi củng cố vững có thể mất tới hai năm.' },
{ l:7, c:'ychi', t:'Một hành động ý chí', i:['Ý thức rõ mục đích','Lập kế hoạch, chọn phương tiện','Quyết định hành động','Thực hiện, vượt khó khăn','Đánh giá kết quả'], w:'Ba bước đầu thuộc giai đoạn chuẩn bị, rồi đến thực hiện và đánh giá.' },
{ l:7, c:'hanhnhan', t:'Đường nhanh của nỗi sợ', i:['Mắt thấy vật giống con rắn','Đồi thị phân phối tín hiệu','Hạch hạnh nhân báo nguy hiểm','Vùng dưới đồi đổi hoóc-môn','Tim đập nhanh, cơ căng lên'], w:'Đường này đi tắt qua vỏ não nên rất nhanh và dễ nhầm.' },
{ l:8, c:'chudao', t:'Hoạt động chủ đạo theo lứa tuổi', i:['Vui chơi','Học tập','Lao động'], w:'Trước tuổi đi học → tuổi học sinh → người trưởng thành.' }
];

// ---- NGUỒN. H = Tâm lí học đại cương (HUTECH), D = How Psychology Works (DK), G = Goldstein, F = Feist ----
const BOOKS = { H:'HUTECH', D:'DK', G:'Goldstein', F:'Feist' };
// Trang sách của từng khái niệm. Khái niệm mới phải có mặt ở đây.
const PAGES_OF = { wundt:'H 6, D 12', quatrinh:'H 2', trangthai:'H 2', thuoctinh:'H 3', quansat:'H 5', thucnghiem:'H 6', tracnghiem:'H 7', tincay:'H 7', hieuluc:'H 7', noiquan:'H 5',
caino:'D 14–15', caitoi:'D 14–15', sieutoi:'D 14–15', phongve:'D 15', codien:'D 16', taotac:'D 17', cungcotieucuc:'D 17', nhanban:'D 18', caitoilytuong:'D 18–19, F 317', nhanthuc:'D 20', neobam:'D 21', doantau:'D 21',
synapse:'D 28', thuytran:'D 26–27', thuydinh:'D 26, G 39', thuythaiduong:'D 26–27, G 39', thuycham:'D 26, G 39', broca:'D 27, G 39', wernicke:'D 27, G 39', hanhnhan:'D 26 và 32', haima:'D 26 và 31', dopamine:'D 29', serotonin:'D 29', gaba:'D 29',
chuthe:'H 18–19', tuythuc:'H 24', vothuc:'H 24', tamthe:'H 24', tiemthuc:'H 24', khongchudinh:'H 26', cochudinh:'H 26–27', sauchudinh:'H 27', phanphoi:'H 28', dichuyenchuy:'H 28',
camgiac:'H 56', trigiac:'H 64', nguong:'H 61', thichungcg:'H 62–63', tuongphancg:'H 63–64', butru:'H 64', loancamgiac:'H 64', luachon:'H 69', ondinh:'H 70', tonggiac:'H 71', aoanh:'H 71',
tuduy:'H 72', phantich:'H 76', tonghop:'H 77', khaiquat:'H 77', tuongtuong:'H 80', loaisuy:'H 83', lamviec:'D 31, G 138–139', tinhtiet:'D 31', ngunghia:'D 31', thaotac:'D 31', nhanlai:'H 92', ebbinghaus:'H 93', onraira:'H 94, G 200',
xuccam:'H 101–103', tinhcam:'H 102–103', xucdong:'H 101', tamtrang:'H 102', laylan:'H 103', thichungtc:'H 103–104', dichuyentc:'H 104', phatron:'H 104', ychi:'H 105', daudongco:'H 108', kyxao:'H 110', thoiquen:'H 110–112',
nhancach:'H 119', xuhuong:'H 122–123', khichat:'H 128', tinhcach:'H 131–132', nangluc:'H 136', binhthan:'H 130', nongnay:'H 130', uutu:'H 131', soinoi:'H 129–130', nhaptam:'H 35', xuattam:'H 34–35', chudao:'H 50–51', giaotiep:'H 43' };
// Trang sách của từng mục trong bài, theo đúng thứ tự secs
const SEC_REF = { 1:['H 1–2, 10, 13','H 2–3','D 12, H 6','H 5–9'], 2:['D 14–15','D 16–17','D 18–19','D 20–21','D 22–23','H 34–40, 50'], 3:['D 28','D 26–27, G 39','D 26 và 32','D 28–29'], 4:['H 16–19','H 19–20','H 21–24','H 24','H 26–28'], 5:['H 56, 64–65','H 61–64','H 69–71','H 68'], 6:['H 72–77','H 80–83','H 88–92, D 30–31, G 138–141','H 93–94, G 197–200'], 7:['H 101–103','D 32','H 103–104','H 105–109','H 110–111'], 8:['H 117–120','H 122–138','H 129–131','H 34–40, 50','H 43–48','H 142–149'] };
// Cơ sở của gợi ý áp dụng: phần này là suy luận, không trích từ sách
const USE_REF = { 1:'cách quan sát có mục đích (H 5–6)', 2:'củng cố tích cực và tiêu cực (D 17)', 3:'đường cảm xúc nhanh và chậm (D 32)', 4:'ba loại chú ý (H 26–28)', 5:'quy luật tác động lẫn nhau (H 63) và tổng giác (H 71)', 6:'gom nhóm (G 140–141), tự nhớ lại và ôn rải ra (H 93–94)', 7:'đặc điểm của thói quen (H 110) và quy luật lây lan (H 103)', 8:'bốn khí chất (H 129–131), khái niệm hành động và mục đích (H 39–40)' };
// Cơ sở của từng "Thử ngay"
const LAB_REF = {
react:'yêu cầu thực nghiệm phải lặp lại được (H 6–7). Trang web và điện thoại đo thời gian không chính xác như máy phòng thí nghiệm',
views:'nguyên lý của từng trường phái (D 14–23, H 34–50). Nhân vật chị Lan và sáu lời giải thích là tự soạn, không phải ca thật',
brain:'chức năng các vùng não (D 26–27, G 39). Hình vẽ và vị trí các chấm là ước lệ, không dùng làm tài liệu giải phẫu',
stroop:'hiệu ứng Stroop, 1935 (G 100–101). Phiên bản 16 lượt này là tự thiết kế, chưa chuẩn hoá',
illus:'hai ảo ảnh in trong giáo trình (H 71). Cách đo bằng thanh trượt là tự thiết kế, chưa chuẩn hoá',
span:'phép đo dãy số và việc gom nhóm (G 138–141). Bản rút gọn này chưa chuẩn hoá, không dùng để đánh giá trí nhớ',
breath:'phương pháp tự quan sát (H 5). Nhịp hít 4 giây, thở ra 6 giây là lựa chọn của trang. Viện Y tế Hoa Kỳ cho biết bằng chứng về thở sâu giúp giảm stress mới ở mức sơ bộ, và đôi khi có người thấy lo âu hơn (<a href="https://nccih.nih.gov/health/stress/relaxation.htm">NCCIH</a>)',
self:'hình ảnh bản thân và cái tôi lý tưởng của Rogers (D 18–19, F 316–317). Năm nét tính cách và cách vẽ hai vòng tròn là tự thiết kế' };
const SORT_REF = { 1:'H 2–3, 14', 2:'D 14–21', 3:'D 26–27, G 39', 4:'H 26–27', 5:'H 61–64', 6:'D 31', 7:'H 101–103', 8:'H 129–131' };
const ORDER_REF = ['D 12–13','D 20–21','D 28','H 26–27','H 56–57, 64','D 30–31','H 107–109','D 32','H 41, 50'];
