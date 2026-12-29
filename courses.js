// Kiến thức theo môn học, thứ tự lấy từ chương trình đào tạo HUTECH công bố công khai.
// REFS: ký hiệu sách → [tên ngắn, mô tả đầy đủ]
const PROGRAM = { url:'https://www.hutech.edu.vn/e-hutech/chuong-trinh-dao-tao-tam-ly-hoc/14598580-chuong-trinh-dao-tao-nganh-tam-ly-hoc', name:'Quyết định 3605/QĐ-ĐKC ngày 21/07/2025 của Hiệu trưởng Trường Đại học Công nghệ TP.HCM (HUTECH)' };
const REFS = {
  DC:['Tâm lí học đại cương, HUTECH','Nguyễn Ánh Hồng, <i>Tâm lí học đại cương</i>, HUTECH, 2017'],
  PT:['Tâm lý học phát triển, HUTECH','Đinh Thị Chiến, <i>Tâm lý học phát triển</i>, HUTECH, 2015'],
  CD:['Chẩn đoán và đo lường tâm lý, HUTECH','Lâm Hiếu Minh, Huỳnh Thị Phương Dung, <i>Chẩn đoán và đo lường tâm lý</i>, HUTECH, 2016'],
  XH:['Tâm lý học xã hội, HUTECH','Nguyễn Thị Thanh Hằng, <i>Tâm lý học xã hội</i>, HUTECH, 2015'],
  GI:['Tâm lý học giới tính, HUTECH','Nguyễn Thị Ngọc Nhi, <i>Tâm lý học giới tính</i>, HUTECH, 2016'],
  GT:['Tâm lý học giao tiếp, HUTECH','Nguyễn Thị Ngọc Nhi, <i>Tâm lý học giao tiếp</i>, HUTECH, 2018'],
  SL:['Đỗ Công Huỳnh','Đỗ Công Huỳnh, <i>Giáo trình Sinh lý hoạt động thần kinh cấp cao</i>'],
  DK:['DK','Jo Hemmings (cố vấn), <i>How Psychology Works – Hiểu hết về tâm lý học</i>, bản tiếng Việt'],
  GO:['Goldstein','E. Bruce Goldstein, <i>Cognitive Psychology</i>, ấn bản 5'],
  FE:['Feist','Feist và cộng sự, <i>Theories of Personality</i>, ấn bản 10'],
  LA:['Landy & Conte','Landy và Conte, <i>Work in the 21st Century</i>, ấn bản 4'],
  GM:['Groth-Marnat','Gary Groth-Marnat, <i>Handbook of Psychological Assessment</i>, ấn bản 4'],
  SI:['Nguyễn Văn Siêm','Nguyễn Văn Siêm, <i>Tâm bệnh học trẻ em và thanh thiếu niên</i>, NXB Đại học Quốc gia Hà Nội'],
  TO:['Phạm Toàn','Phạm Toàn, <i>Tâm bệnh học</i>, NXB Trẻ, 2019'],
  NG:['Phạm Thành Nghị','Phạm Thành Nghị, <i>Tâm lý học giáo dục</i>, NXB Đại học Quốc gia Hà Nội'],
  RO:['Rogers','Carl Rogers, <i>Tiến trình thành nhân</i>, bản dịch của Tô Thị Ánh và Vũ Trọng Ứng, 1992 (số trang theo bản PDF)'],
};
const cardsOf = (...ns) => CARDS.filter(c => ns.includes(c[1])).map(c => c[0]);
// k: khoá; tc: tín chỉ; pre: môn học trước; p: ý chính [câu, sách, trang]; toc: [sách, [tên bài, trang]...]; c: khái niệm có sẵn; gap: ghi chú khi thiếu sách riêng
const COURSES = [
{ k:'103', g:'bb', name:'Giải phẫu và sinh lý hoạt động thần kinh cấp cao', tc:3, p:[
  ['Theo Pavlov, **hoạt động thần kinh cấp cao** là hoạt động của vỏ bán cầu đại não cùng các cấu trúc dưới vỏ, giúp cơ thể đáp ứng và thích nghi với môi trường bên ngoài.','SL','10'],
  ['Hoạt động thần kinh **cấp cao** dựa trên phản xạ có điều kiện, **cấp thấp** dựa trên phản xạ không điều kiện.','SL','11'],
  ['Một **cung phản xạ** đơn giản có năm khâu: thụ cảm thể, dây hướng tâm, trung khu thần kinh, dây ly tâm và cơ quan thực hiện. Hỏng một khâu thì phản xạ không diễn ra hoặc diễn ra sai.','SL','23–24']],
  toc:['SL',['Những vấn đề chung',9],['Đối tượng, nhiệm vụ, phương pháp',34],['Cơ chế hình thành phản xạ có điều kiện',53],['Các quá trình ức chế',85],['Phân tích và tổng hợp của não bộ',119],['Hệ thống chức năng',141],['Đặc điểm ở người',163],['Các loại hình thần kinh',185],['Ảnh hưởng của môi trường trong và ngoài',203],['Cơ sở sinh lý của cảm xúc, chú ý, học tập, trí nhớ',230]], c:()=>cardsOf(3) },
{ k:'106', g:'bb', name:'Tâm lý học đại cương', tc:3, p:[
  ['Hiện tượng tâm lý có ba dạng: **quá trình**, **trạng thái** và **thuộc tính** tâm lý.','DC','2–3'],
  ['Nhận thức đi từ **cảm giác** và **tri giác** đến **tư duy** và **tưởng tượng**.','DC','56–80'],
  ['**Nhân cách** trong giáo trình được xem xét qua bốn mặt: xu hướng, khí chất, tính cách và năng lực.','DC','122–136']],
  toc:['DC',['Tâm lý học là một khoa học',1],['Tâm lí, ý thức và chú ý',15],['Hoạt động và giao tiếp',33],['Hoạt động nhận thức',55],['Tình cảm và ý chí',99],['Nhân cách',116]], c:()=>CARDS.map(c=>c[0]) },
{ k:'108', g:'bb', name:'Tâm lý học phát triển', tc:3, p:[
  ['**Tăng trưởng** là tăng về lượng, **chín muồi** là khi tăng trưởng đạt độ, còn **phát triển** là chuyển sang trình độ mới về chất.','PT','3'],
  ['Tâm lý chịu ảnh hưởng của hai nhân tố chính: **sinh vật** (tiền đề, điều kiện) và **xã hội**.','PT','31–33'],
  ['Tâm lý trẻ phát triển **không đồng đều**, và hệ thần kinh của trẻ **mềm dẻo, có khả năng bù trừ**.','PT','37–41'],
  ['Mỗi tuổi có một **hoạt động chủ đạo**: giao lưu cảm xúc với người lớn (0–1 tuổi), hoạt động với đồ vật (2–3), trò chơi đóng vai (4–6), học tập (7–11), thiết lập quan hệ bạn bè (11–15), học tập gắn với hướng nghiệp (15–17).','PT','43–44']],
  toc:['PT',['Những vấn đề chung',1],['Các nhân tố và động lực phát triển',24],['Trẻ 0–3 tuổi',47],['Trẻ 3–6 tuổi',72],['Trẻ 6–11 tuổi',105],['Thiếu niên 11–15 tuổi',131],['Đầu thanh niên 15–18 tuổi',143],['Thanh niên sinh viên 19–25 tuổi',152],['Trưởng thành 25–40 tuổi',171],['Trung niên 40–60 tuổi',179],['Người cao tuổi',185]], c:()=>['chudao','xuattam','nhaptam'] },
{ k:'165', g:'bb', name:'Phương pháp nghiên cứu tâm lý học', tc:3, p:[
  ['Trong thiết kế **thực nghiệm**, người tham gia được chia ngẫu nhiên vào các điều kiện, nên dễ kết luận về nhân quả hơn. **Bán thực nghiệm** không chia ngẫu nhiên.','LA','54–56'],
  ['Thiết kế **phi thực nghiệm** không đưa vào tác động nào. Hai dạng thường gặp là quan sát và khảo sát.','LA','55'],
  ['Phiếu hỏi thu được kết quả tâm lý nhưng không phản ánh cả diễn biến, và chỉ hỏi "có" hay "không" thì chỉ cho biết số lượng.','PT','21']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ sách của môn khác.', c:()=>['quansat','thucnghiem','tracnghiem','noiquan'] },
{ k:'205', g:'bb', name:'Thống kê ứng dụng trong nghiên cứu tâm lý học', tc:3, p:[
  ['**Thống kê mô tả** tóm tắt dữ liệu. Độ tập trung có trung bình, trung vị và yếu vị; độ phân tán có độ lệch chuẩn và phương sai.','LA','63–64'],
  ['**Thống kê suy luận** giúp xét một khác biệt có vượt quá mức do ngẫu nhiên hay không. Ngưỡng 0,05 là quy ước và đang được tranh luận.','LA','65–66'],
  ['Mẫu càng nhỏ thì càng khó phát hiện một khác biệt có thật. Khả năng phát hiện đó gọi là **lực thống kê**.','LA','66'],
  ['**Hệ số tương quan** đo mức liên hệ giữa hai biến.','LA','67']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ chương 2 của sách tâm lý học lao động.', c:()=>['tincay','hieuluc'] },
{ k:'111', g:'bb', name:'Trắc nghiệm và chẩn đoán tâm lý', tc:3, pre:'106', p:[
  ['**Đo lường tâm lý** là một nhánh của tâm lý học lâm sàng, dùng kỹ thuật trắc nghiệm để đánh giá và đo tâm trí con người.','CD','4'],
  ['Trắc nghiệm hỗ trợ chứ không thay cho khám lâm sàng. Chẩn đoán vội từ một trắc nghiệm là việc nguy hiểm.','CD','13'],
  ['Trắc nghiệm **nhân cách** không có đáp án đúng khách quan như trắc nghiệm năng lực. Có hai loại: phóng chiếu và phân loại.','CD','33'],
  ['Điểm số không phải đích đến, mà là cách tạo ra giả thuyết để hiểu một người trong hoàn cảnh cụ thể.','GM','3']],
  toc:['CD',['Đại cương chẩn đoán và đo lường',2],['Trắc nghiệm tâm lý',6],['Lý thuyết về trí thông minh',22],['Trắc nghiệm trí tuệ Wechsler',28],['Lý thuyết về trắc nghiệm nhân cách',33],['Trắc nghiệm phóng chiếu',35],['Trắc nghiệm MMPI',43],['Thang lượng giá',46],['Chẩn đoán theo tiêu chuẩn quốc tế',71],['Cuộc trò chuyện',80],['Phương pháp quan sát',88],['Trẻ em và hình vẽ',96],['Phân tích giấc mơ',104]], c:()=>['tracnghiem','tincay','hieuluc'],
  note:'Giáo trình in năm 2016 còn trình bày DSM-IV (tr. 71), trong khi sách DK (tr. 36) đã dẫn DSM-5. Khi học phần chẩn đoán nên đối chiếu tài liệu mới hơn.' },
{ k:'109', g:'bb', name:'Tâm lý học xã hội', tc:3, pre:'106', p:[
  ['Môn này nghiên cứu nhận thức, cảm xúc và hành vi của con người dưới **ảnh hưởng qua lại** giữa các cá nhân trong đám đông, nhóm và tập thể.','XH','1'],
  ['**Đám đông** hình thành ngẫu nhiên và nhất thời. **Nhóm** có mục đích chung. **Tập thể** là mức phát triển cao nhất của nhóm, có tổ chức chặt chẽ và phục vụ lợi ích xã hội.','XH','16–25'],
  ['**Dư luận** là những đánh giá của số đông về một sự việc. **Tin đồn** là thông tin truyền theo đường không chính thức, thường chỉ có một phần sự thật.','XH','31–36'],
  ['**Uy tín** là khả năng ảnh hưởng tâm lý xã hội tới niềm tin, thái độ và hành vi của người khác.','XH','102']],
  toc:['XH',['Tâm lý học xã hội là một khoa học',1],['Đám đông, nhóm và tập thể',16],['Giao tiếp xã hội',55],['Uy tín lãnh đạo',95],['Những ứng dụng',111]], c:()=>['doantau','laylan','giaotiep'] },
{ k:'123', g:'bb', name:'Tâm lý học giới tính', tc:3, pre:'106', p:[
  ['Giáo trình phân biệt **giới sinh học**, dựa trên đặc điểm sinh lý cơ thể, với **giới xã hội**, do các yếu tố xã hội tạo nên.','GI','9, 35'],
  ['**Giới tính** được định nghĩa là toàn bộ những đặc điểm tạo nên sự khác biệt giữa nam và nữ, gồm cả mặt sinh lý lẫn tâm lý.','GI','14'],
  ['**Giáo dục giới tính** nên bắt đầu càng sớm càng tốt, với nội dung và phương pháp hợp từng lứa tuổi.','GI','135']],
  toc:['GI',['Những vấn đề chung',1],['Giới và giới tính',9],['Sự hình thành và phát triển giới tính',40],['Một số vấn đề điển hình của đời sống giới tính',61],['Giáo dục giới tính',122]], c:()=>[],
  note:'Một số nhận định trong giáo trình về khác biệt nam nữ và vai trò giới mang quan điểm của tác giả, bản in năm 2016. Trang chỉ lấy các định nghĩa chính.' },
{ k:'114', g:'bb', name:'Tâm lý học gia đình', tc:3, pre:'106', p:[
  ['John Bowlby đưa ra **thuyết gắn bó**: trải nghiệm đầu đời với người chăm sóc ảnh hưởng đến kiểu quan hệ khi trưởng thành.','DK','154–156'],
  ['Có bốn kiểu gắn bó thời thơ ấu: an toàn, mơ hồ, tránh né và vô tổ chức.','DK','156'],
  ['Murray Bowen xem gia đình là một đơn vị cảm xúc. Một **tam giác cảm xúc** hình thành khi hai người kéo người thứ ba vào để giữ cân bằng.','DK','138–139']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ một sách phổ thông.', c:()=>[] },
{ k:'107', g:'bb', name:'Tâm lý học nhân cách', tc:3, pre:'106', p:[
  ['Không có định nghĩa nào được mọi nhà lý thuyết chấp nhận. Có thể nói **nhân cách** là kiểu mẫu gồm các nét tương đối bền và đặc điểm riêng, tạo nên tính nhất quán và cá tính trong hành vi.','FE','4'],
  ['**Lý thuyết khoa học** là tập hợp các giả định có liên quan, giúp suy ra những giả thuyết kiểm chứng được.','FE','4'],
  ['Các lý thuyết được xếp thành năm nhóm: tâm động học, nhân văn và hiện sinh, nét nhân cách, sinh học và tiến hoá, học tập và nhận thức.','FE','mục lục']],
  toc:['FE',['Nhập môn lý thuyết nhân cách',2],['Freud',20],['Adler',72],['Jung',107],['Klein',149],['Horney',179],['Erikson',206],['Fromm',242],['Maslow',272],['Rogers',309],['May',345],['Allport',377],['McCrae và Costa: năm nhân tố',408],['Eysenck',436],['Buss',463],['Skinner',496],['Bandura',534],['Rotter và Mischel',569],['Kelly',610]], c:()=>['caino','caitoi','sieutoi','phongve','nhanban','caitoilytuong','nhancach','xuhuong','khichat','tinhcach','nangluc','binhthan','nongnay','uutu','soinoi'] },
{ k:'113', g:'bb', name:'Tâm lý học giao tiếp', tc:3, pre:'106', p:[
  ['**Giao tiếp** là hoạt động xác lập và vận hành các quan hệ xã hội giữa người với người nhằm thoả mãn những nhu cầu nhất định.','GT','20'],
  ['Có ba phong cách giao tiếp: **dân chủ**, **độc đoán** và **tự do**. Phong cách nào cũng có ưu và nhược điểm.','GT','28'],
  ['Hành vi giao tiếp gồm người phát, người nhận, thông điệp, kênh, môi trường và các yếu tố gây nhiễu.','GT','44'],
  ['Lắng nghe có các mức: không nghe, giả vờ nghe, nghe có chọn lọc, nghe chăm chú và nghe thấu cảm.','GT','152']],
  toc:['GT',['Tổng quan về giao tiếp',1],['Phong cách giao tiếp',24],['Hành vi giao tiếp',30],['Nhận thức trong giao tiếp',46],['Phương tiện giao tiếp',69],['Nguyên tắc giao tiếp trong các hoàn cảnh',103],['Các kĩ năng giao tiếp trong xã hội',126]], c:()=>['giaotiep','laylan'] },
{ k:'SKL109', g:'bb', name:'Kỹ năng tham vấn tâm lý', tc:3, pre:'106', p:[
  ['Rogers nêu ba thái độ của người giúp đỡ: **chân thực**, **chấp nhận** người kia vô điều kiện, và **cảm thông** để thấy thế giới bằng con mắt của họ.','RO','24'],
  ['Trong cuộc trò chuyện lâm sàng, nhà tâm lý giữ vị trí "trung hoà khoan dung" và ý thức được phản ứng của chính mình.','CD','81–82'],
  ['Kỹ năng lắng nghe là quan tâm đến cả lời nói lẫn cảm xúc ẩn bên trong, và nhận ra nhu cầu của người nói.','GT','152']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ sách của môn khác.', c:()=>[] },
{ k:'141', g:'bb', name:'Tâm lý học thần kinh', tc:3, pre:'106', p:[
  ['**Tâm lý học thần kinh** nghiên cứu hành vi của người bị tổn thương não.','GO','38'],
  ['**Định khu chức năng**: những chức năng nhất định do những vùng não nhất định phụ trách.','GO','38'],
  ['Tổn thương **vùng Broca** làm lời nói chậm, khó nhọc, sai ngữ pháp. Tổn thương **vùng Wernicke** cho lời nói trôi chảy nhưng rời rạc về nghĩa.','GO','38–39']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ chương 2 của sách tâm lý học nhận thức.', c:()=>cardsOf(3) },
{ k:'125', g:'bb', name:'Tâm bệnh học', tc:3, p:[
  ['**Tâm bệnh học** nghiên cứu các rối loạn về hành vi, ý thức, nhận thức, cảm xúc và giao tiếp.','SI','19'],
  ['Bốn dấu hiệu để xét một hành vi có bất thường hay không: **lệch lạc**, **đau buồn**, **mất năng lực** và **nguy hại**.','TO','20'],
  ['Khác lạ thôi thì chưa đủ để gọi là bệnh. Cần xét cả sự đau khổ, chức năng sống và khuôn khổ văn hoá.','TO','21–23'],
  ['Chẩn đoán lâm sàng chỉ được đưa ra sau một quá trình đánh giá kỹ, gồm khám thể chất, phỏng vấn, trắc nghiệm và quan sát hành vi.','DK','37']],
  toc:['TO',['Tâm bệnh học là gì?',10],['Các lý thuyết về tâm bệnh',44],['Lượng giá và chẩn đoán',132],['Phân loại bệnh tâm thần',172],['Điều trị',196],['Tâm thần phân liệt',248],['Rối loạn khí sắc',304],['Rối loạn lo âu',338],['Stress hậu chấn thương',366],['Tâm trạng căng thẳng',396],['Tuổi trẻ và bệnh tâm thần',430],['Tuổi già và sức khoẻ tâm thần',482]], c:()=>[],
  note:'Phần này để học khái niệm, không dùng để tự chẩn đoán cho mình hay người khác.' },
{ k:'1001', g:'bb', name:'Tâm lý học truyền thông', tc:3, pre:'107', p:[
  ['Dư luận xã hội có thể hình thành qua internet, truyền hình, truyền thanh, báo chí, các cuộc họp và trao đổi trong nhóm.','XH','36']],
  gap:'Chưa có sách riêng cho môn này. Ý trên lấy từ giáo trình tâm lý học xã hội.', c:()=>[] },
{ k:'177', g:'bb', name:'Lý thuyết tham vấn và trị liệu tâm lý', tc:3, pre:'107', p:[
  ['**Tâm động học** cho rằng những niềm tin vô thức nằm sau suy nghĩ và hành vi kém thích nghi.','DK','116'],
  ['**Nhận thức và hành vi** cho rằng điều gây khổ là cách ta nghĩ về sự việc, hơn là bản thân sự việc.','DK','116, 122'],
  ['**Nhân bản** nhấn mạnh việc lắng nghe và tin vào năng lực trưởng thành của người đến tham vấn.','DK','117, 130'],
  ['**Hệ thống** nhìn khó khăn của một người trong mạng lưới quan hệ của họ.','DK','117, 138']],
  toc:['DK',['Liệu pháp tâm động học',118],['Liệu pháp nhận thức và hành vi',122],['Các liệu pháp nhân bản',130],['Liệu pháp hệ thống',138],['Liệu pháp sinh học',142]], c:()=>['phongve','codien','taotac','nhanban','caitoilytuong','nhanthuc'] },
{ k:'146', g:'bb', name:'Nhập môn tâm lý học lâm sàng', tc:3, pre:'107', p:[
  ['Người làm lâm sàng không chỉ cho làm và chấm trắc nghiệm, mà kết nối nhiều nguồn dữ liệu để trả lời câu hỏi cụ thể và hỗ trợ ra quyết định.','GM','3'],
  ['Phỏng vấn lâm sàng có hai mục đích: thu thập thông tin và lập quan hệ điều trị.','SI','22'],
  ['Cuộc trò chuyện lâm sàng là công cụ chính của nhà tâm lý, cả khi lượng giá lẫn khi trị liệu.','CD','80']],
  toc:['GM',['Giới thiệu',1],['Bối cảnh đánh giá lâm sàng',37],['Phỏng vấn đánh giá',69],['Đánh giá hành vi',103],['Thang trí tuệ Wechsler',129],['MMPI',213],['Rorschach',407],['Báo cáo tâm lý',621]], c:()=>['quansat','tracnghiem'] },
{ k:'117', g:'bb', name:'Tâm lý học quản lý', tc:3, pre:'106', p:[
  ['**Hoạt động lãnh đạo** là quá trình tác động đến con người nhằm đạt mục tiêu chung của tổ chức.','XH','95'],
  ['Uy tín có yếu tố khách quan như bằng cấp, địa vị, và yếu tố chủ quan như phẩm chất, kiến thức, kỹ năng.','XH','102'],
  ['Theo **thuyết đặt mục tiêu** của Edwin Locke, mục tiêu rõ ràng, đủ thách thức và có cam kết giúp tăng động lực.','DK','180']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ sách của môn khác.', c:()=>[] },
{ k:'134', g:'bb', name:'Tâm lý học tổ chức', tc:3, pre:'106', p:[
  ['**Tâm lý học lao động và tổ chức** áp dụng nguyên lý, lý thuyết và nghiên cứu tâm lý vào môi trường làm việc.','LA','7'],
  ['Nhánh **tổ chức** quan tâm mặt cảm xúc và động lực của công việc: thái độ, sự công bằng, stress, lãnh đạo, đội nhóm.','LA','10'],
  ['**Văn hoá tổ chức** là những niềm tin và hành vi chung, tạo nên môi trường tâm lý và xã hội của tổ chức.','DK','186']],
  toc:['LA',['Tâm lý học lao động và tổ chức là gì',3],['Động lực làm việc',317],['Thái độ, cảm xúc và công việc',355],['Stress và sức khoẻ người lao động',395],['Công bằng và đa dạng',441],['Lãnh đạo',473],['Đội nhóm',517],['Tổ chức hành vi lao động',547]], c:()=>[] },
{ k:'118', g:'bb', name:'Tâm lý học quảng cáo, marketing', tc:3, pre:'106', p:[
  ['**Tâm lý học người tiêu dùng** nghiên cứu khách hàng muốn gì, cần gì và điều gì ảnh hưởng đến lựa chọn mua sắm.','DK','224'],
  ['Hành vi mua chịu tác động của yếu tố tâm lý, đặc tính cá nhân và yếu tố xã hội như gia đình, đồng nghiệp, bạn bè.','DK','226'],
  ['Người mua thích được lựa chọn, nhưng quá nhiều lựa chọn có thể làm họ ít mua hơn. Đây là **nghịch lý của lựa chọn**.','DK','226']],
  toc:['DK',['Tâm lý học người tiêu dùng',224],['Hiểu về hành vi người tiêu dùng',226],['Thay đổi hành vi người tiêu dùng',228],['Khoa học thần kinh người tiêu dùng',230],['Sức mạnh của thương hiệu',232],['Quyền năng của người nổi tiếng',234]], c:()=>['neobam','doantau'] },
{ k:'170', g:'bb', name:'Tâm lý giáo dục ứng dụng', tc:3, pre:'106', p:[
  ['Môn này nghiên cứu những quy luật nảy sinh, biến đổi và phát triển tâm lý dưới tác động của **dạy học và giáo dục**.','NG','16'],
  ['Học tập là quá trình **chủ động xây dựng**, không phải thụ động thu nhận.','NG','19'],
  ['Thực hành và luyện tập cần thiết để kỹ năng nhận thức thành thạo. Hiểu biết về chính quá trình tư duy của mình cũng rất quan trọng.','NG','19']],
  toc:['NG',['Những vấn đề chung',15],['Một số lý thuyết áp dụng trong giáo dục',26],['Cơ sở tâm lý của hoạt động dạy',47],['Cơ sở tâm lý của hoạt động học',71],['Khác biệt tâm lý và dạy học',89],['Động cơ học tập',127],['Môi trường học tập hiệu quả',163],['Đánh giá trong trường học',192],['Giáo dục đạo đức và giá trị',216],['Phẩm chất và năng lực của nhà giáo',252]], c:()=>['codien','taotac','cungcotieucuc','onraira','ebbinghaus'] },
{ k:'171', g:'bb', name:'Tâm lý học cảm xúc', tc:3, pre:'106', p:[
  ['**Cảm xúc** phản ánh hiện thực qua các rung động, khác với nhận thức phản ánh bằng hình tượng hay khái niệm.','SL','236'],
  ['Cảm xúc biểu hiện ra cơ thể: sắc mặt, nhịp tim, nhịp thở thay đổi.','SL','236–237'],
  ['Theo hình thức biểu hiện, có thể chia thành **tâm trạng**, **xúc động**, **say mê** và **stress**.','SL','238']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ sách sinh lý hoạt động thần kinh cấp cao.', c:()=>['xuccam','tinhcam','xucdong','tamtrang','laylan','thichungtc','dichuyentc','phatron','hanhnhan'] },
{ k:'126', g:'bb', name:'Tâm lý học nhân sự', tc:3, p:[
  ['Tâm lý học nhân sự xử lý các việc như tuyển mộ, tuyển chọn, đào tạo, đánh giá hiệu quả, thăng tiến và thôi việc.','LA','10'],
  ['Cách tiếp cận này giả định con người khác nhau một cách ổn định, và thông tin về khác biệt đó giúp dự đoán hiệu quả công việc.','LA','10'],
  ['**Phân tích công việc** làm trước khi tuyển, theo hướng công việc hoặc theo hướng con người (kiến thức, kỹ năng, năng lực, đặc tính khác).','DK','178']],
  toc:['LA',['Khác biệt cá nhân và đánh giá',87],['Phân tích công việc và hiệu quả',155],['Đo lường hiệu quả',197],['Quyết định nhân sự',241],['Đào tạo và phát triển',275]], c:()=>['tracnghiem','nangluc'] },
{ k:'549', g:'bb', name:'Thực tập tốt nghiệp ngành Tâm lý học', tc:3, p:[], gap:'Đây là học phần thực tập, không có nội dung lý thuyết để tóm tắt. Khoa xét điều kiện thực tập theo quy định riêng.', c:()=>[] },
{ k:'132', g:'tv', name:'Tham vấn học đường', tc:3, p:[], gap:'Chưa có tài liệu riêng cho môn này.', c:()=>[] },
{ k:'133', g:'tv', name:'Tham vấn cộng đồng', tc:3, p:[], gap:'Chưa có tài liệu riêng cho môn này.', c:()=>[] },
{ k:'157', g:'tv', name:'Tham vấn tình yêu, hôn nhân và gia đình', tc:3, p:[
  ['Mark Knapp mô tả một mối quan hệ đi lên qua năm bậc: khởi động, thử nghiệm, tăng cường, hoà nhập và gắn kết.','DK','162'],
  ['Trong **liệu pháp cặp**, mâu thuẫn được xem là không tránh khỏi. Mục tiêu là chấp nhận mâu thuẫn, cải thiện giao tiếp và cởi mở về cảm xúc.','DK','154']],
  gap:'Chưa có giáo trình riêng cho môn này. Các ý trên lấy từ một sách phổ thông.', c:()=>[] },
{ k:'174', g:'tl', name:'Trị liệu tập trung vào cảm xúc', tc:3, p:[
  ['Cách tiếp cận này giúp một người hiểu và thừa nhận cảm xúc của mình, rồi dùng hiểu biết đó để dẫn dắt hành vi.','DK','134']],
  gap:'Mới có một mục ngắn trong sách phổ thông, chưa có giáo trình riêng.', c:()=>['xuccam','tinhcam'] },
{ k:'159', g:'tl', name:'Trị liệu hệ thống', tc:3, p:[
  ['Liệu pháp hệ thống xem con người là một phần của mạng lưới quan hệ, và tìm cách tác động đến cả hệ thống chứ không riêng cá nhân.','DK','138'],
  ['Các dạng được nêu trong sách: hệ thống gia đình, gia đình chiến lược, phát triển kép và bối cảnh.','DK','139–141']],
  gap:'Mới có một chương ngắn trong sách phổ thông, chưa có giáo trình riêng.', c:()=>[] },
{ k:'160', g:'tl', name:'Trị liệu nhận thức hành vi', tc:3, p:[
  ['**CBT** giúp người bệnh xác định, hiểu và điều chỉnh những suy nghĩ bóp méo đang ảnh hưởng đến cảm giác và hành vi.','DK','125'],
  ['Người bệnh luyện tập giữa các phiên, ví dụ ghi lại suy nghĩ và mức độ lo âu, để thói quen mới thay dần thói quen cũ.','DK','125']],
  gap:'Mới có một chương ngắn trong sách phổ thông, chưa có giáo trình riêng.', c:()=>['codien','taotac','nhanthuc'] },
{ k:'MAN1088', g:'ns', name:'Nghiệp vụ quản trị văn phòng', tc:3, p:[], gap:'Chưa có tài liệu riêng cho môn này.', c:()=>[] },
{ k:'MAN1089', g:'ns', name:'Quản trị nguồn nhân lực trong tâm lý', tc:3, p:[
  ['**Quản trị nguồn nhân lực** gồm tuyển mộ, tuyển chọn, giữ chân, đào tạo và phát triển con người để đạt mục tiêu cá nhân và tổ chức.','LA','10']],
  gap:'Chưa có giáo trình riêng cho môn này. Xem thêm môn Tâm lý học nhân sự.', c:()=>[] },
{ k:'162', g:'ns', name:'Tâm lý học tư vấn trong doanh nghiệp', tc:3, p:[], gap:'Chưa có tài liệu riêng cho môn này.', c:()=>[] },
];
const GROUPS = { bb:'Bắt buộc', tv:'Tự chọn: nhóm Tham vấn', tl:'Tự chọn: nhóm Trị liệu', ns:'Tự chọn: nhóm Tổ chức nhân sự' };
const GENERAL = [['Triết học Mác - Lênin',3],['Kinh tế chính trị Mác - Lênin',2],['Chủ nghĩa xã hội khoa học',2],['Lịch sử Đảng Cộng sản Việt Nam',2],['Tư tưởng Hồ Chí Minh',2],['Anh ngữ 1',3],['Anh ngữ 2',3],['Anh ngữ 3',3],['Anh ngữ 4',3],['Trí tuệ nhân tạo ứng dụng',3],['Phát triển bền vững',3],['Luật và Khởi nghiệp',3],['Tư duy thiết kế dự án',3],['Cơ sở văn hóa Việt Nam',3],['Xã hội học',3],['Kỹ năng thuyết trình và tìm việc',3]];
