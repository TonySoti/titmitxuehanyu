/* Original teaching notes aligned to the user's HSK1 Docs and HANU 3.0 slides. */
window.GUIDES=[];
const pRows=s=>s.trim().split('\n').filter(Boolean).map(x=>x.split('|'));
function guide(topic,scene,goals,sound,stroke,focus,notes,parts,dialog,check,summary,culture){
 window.GUIDES.push({topic,scene,goals:goals.split('|'),sound:pRows(sound),stroke,focus:pRows(focus),notes:pRows(notes),parts:pRows(parts),dialog:pRows(dialog),check:pRows(check),summary:summary.split('|'),culture});
}
guide("Chào nhau không khó!","Lần đầu gặp một bạn mới, bạn chỉ cần biết chào, hỏi thăm và nhận ra vài chữ Hán.",
"Đọc và phân biệt 4 thanh điệu, nhận biết thanh nhẹ|Hiểu thanh mẫu, vận mẫu; làm quen b/p/m/f, d/t/n/l, g/k/h|Viết một số nét cơ bản và chào hỏi lịch sự",
`Âm tiết Pinyin|Một âm tiết thường gồm thanh mẫu (âm đầu), vận mẫu (phần vần) và thanh điệu. Ví dụ mā gồm m + a + thanh 1. Không phải âm tiết nào cũng có thanh mẫu.|妈|mā
Thanh mẫu|b/p, d/t, g/k khác nhau ở độ bật hơi: p, t, k bật hơi rõ; b, d, g không bật hơi. Đặt mảnh giấy trước miệng để tự quan sát. m/n phát âm qua mũi; f dùng môi dưới và răng trên; l cho hơi thoát hai bên lưỡi.|爸、跑、天、好
Vận mẫu|Tập a, o, e, i, u, ü; rồi ai, ei, ao, ou, an, en, ang, eng, ong. Với ü, làm tròn môi khi đang phát âm gần i. Phân biệt an/ang, en/eng bằng vị trí cuối lưỡi.|白、口、女
4 thanh và thanh nhẹ|Thanh 1 cao ngang; 2 lên; 3 xuống thấp rồi lên khi đọc riêng; 4 xuống nhanh. Thanh nhẹ ngắn và phụ thuộc âm trước. Hai thanh 3 liên tiếp: âm trước đọc như thanh 2.|妈、麻、马、骂、吗
Bút thuận|Chữ Hán đi từ nét đến bộ phận và chữ. Viết ngang trước sổ, trên trước dưới, trái trước phải, phẩy trước mác; khung ngoài mở trước và đóng sau.|一、口、女`,
"口",`你|Đại từ|Chỉ người đang nói chuyện cùng bạn.|你好！|Xin chào!
好|Tính từ|Dùng khi nói tốt, ổn hoặc khỏe; 你好 là lời chào cố định.|你好吗？|Bạn khỏe không?
吗|Trợ từ|Đặt cuối câu hỏi có/không, không mang nghĩa độc lập.|你好吗？|Bạn khỏe không?
不|Phó từ|Phủ định tính chất hoặc hành động; biến thanh trước thanh 4.|不大。|Không lớn.`,
`Chào hỏi|你好 là lời chào thông dụng, không phải luôn là câu hỏi thăm sức khỏe.|你好。吗？|你好吗？|Bạn khỏe không?
Biến điệu thanh 3|Khi đọc 你好, nǐ chuyển thành âm gần ní; pinyin từ điển vẫn nǐ hǎo. Đừng nhầm với cách ghi thanh từ gốc.|Ghi ní hǎo như pinyin từ điển|nǐ hǎo|Viết theo thanh gốc; đọc ní hǎo.
Biến điệu 不|bù đứng trước thanh 4 như 大 thường đọc bú; trước thanh 1, 2, 3 vẫn bù.|Đọc bù dà nguyên thanh 4|不大 (bú dà)|Không lớn.
Câu hỏi 吗|Đặt 吗 ở cuối, giữ nguyên trật tự câu trước đó.|吗你好？|你好吗？|Bạn khỏe không?
Bút thuận|Với 口: nét sổ trái, ngang gập xuống bên phải, cuối cùng nét ngang đóng đáy.|Đóng đáy trước khi viết khung|先写外框，最后封口。|Viết khung trước, đóng khung sau.`,
`你|Chủ ngữ|Bạn
好|Tính từ|Khỏe
吗|Trợ từ hỏi|Không?`,
`Bạn A|你好！|Nǐ hǎo!|Xin chào!
Bạn B|你好！|Nǐ hǎo!|Xin chào!
Bạn A|你好吗？|Nǐ hǎo ma?|Bạn khỏe không?
Bạn B|我很好。|Wǒ hěn hǎo.|Tôi khỏe.`,
`Trong 你好, âm thứ nhất khi đọc nối thường thành thanh nào?|Thanh 1|Thanh 2|Thanh 4|1|Hai thanh 3 đi liền: thanh đầu đọc thành thanh 2.
Chọn câu hỏi đúng.|吗你好？|你好？吗|你好吗？|2|吗 đứng cuối câu.`,
"Nhớ 4 thanh và thanh nhẹ|Phân biệt cách viết pinyin và cách đọc biến điệu|Chào hỏi và nhận biết câu hỏi 吗","Người Trung Quốc thường dùng 你好 trong lần đầu gặp; khi chào người lớn tuổi hoặc trang trọng có thể dùng 您好.");

guide("Giới thiệu bản thân","Bạn bước vào lớp học tiếng Trung và muốn làm quen với thầy cô, bạn học.",
"Đọc được j/q/x và các vần i/ü|Giới thiệu tên, cảm ơn và xin lỗi|Dùng 很, 也, 都 đúng vị trí",
`j, q, x|Đầu lưỡi hướng về răng dưới, mặt lưỡi nâng về ngạc cứng. j không bật hơi, q bật hơi, x có luồng hơi xát. Không đọc như chữ j tiếng Anh.|叫、钱、小
Nhóm i|Nối i với a, e, ao, ou tùy vần: ia, ie, iao, iu; tập ian, in, iang, ing. i đứng một mình viết yi.|家、谢、叫、六
Nhóm ü|ü viết thành u sau j/q/x; khi đứng độc lập viết yu, yue, yuan, yun. Với n/l vẫn cần dấu ü để phân biệt.|学、去、女
Thanh nhẹ|Các âm tiết sau trong 谢谢、认识、客气 và hậu tố 们 thường đọc nhẹ. Không kéo dài như thanh 1.|谢谢、同学们|xièxie`,
"人",`叫|Động từ|Đặt sau chủ ngữ và trước tên gọi.|我叫小丽。|Tôi tên là Tiểu Lệ.
您|Đại từ|Cách gọi lịch sự của 你.|老师，您好！|Em chào thầy/cô!
认识|Động từ|Quen, biết một người; không thay thế 知道 trong mọi nghĩa.|很高兴认识你。|Rất vui được làm quen bạn.
谢谢|Lời cảm ơn|Đáp lại bằng 不客气.|谢谢老师！|Cảm ơn thầy/cô!
对不起|Lời xin lỗi|Đáp lại bằng 没关系 hoặc 没事.|对不起！没关系。|Xin lỗi! Không sao.`,
`Giới thiệu tên|叫 là động từ giới thiệu tên; 是 để nói danh tính/loại người, sẽ học kỹ ở bài sau.|我叫是小丽。|我叫小丽。|Tôi tên là Tiểu Lệ.
Câu tính từ|Tiếng Trung không bắt buộc có từ “là” trước tính từ. 很 thường làm câu miêu tả tự nhiên, không phải lúc nào cũng nhấn “rất”.|我是很高兴。|我很高兴。|Tôi vui.
Cũng / đều / còn|也 mở rộng từ một người sang người khác; 都 bao quát chủ ngữ số nhiều; 还 chỉ còn/tiếp tục. Các từ này đi trước vị ngữ.|我高兴也。|我也很高兴。|Tôi cũng rất vui.
Pinyin ü|Sau j/q/x, bỏ hai chấm trên ü khi viết nhưng vẫn phát âm ü; sau n hoặc l không tự bỏ.|xüé|xué|Học.`,
`我|Chủ ngữ|Tôi
叫|Động từ|Tên là
小丽|Tên riêng|Tiểu Lệ`,
`Giáo viên|大家好！|Dàjiā hǎo!|Chào mọi người!
Bạn A|老师，您好！我叫小丽。|Lǎoshī, nín hǎo! Wǒ jiào Xiǎolì.|Em chào thầy/cô! Em tên Tiểu Lệ.
Bạn B|你好，我叫小明。|Nǐ hǎo, wǒ jiào Xiǎomíng.|Chào bạn, tôi tên Tiểu Minh.
Bạn A|很高兴认识你。|Hěn gāoxìng rènshi nǐ.|Rất vui làm quen bạn.
Bạn B|我也很高兴。|Wǒ yě hěn gāoxìng.|Tôi cũng rất vui.
Bạn A|谢谢！|Xièxie!|Cảm ơn!
Bạn B|不客气！|Bú kèqi!|Không có gì!`,
`“Tôi tên là Tiểu Lệ” viết thế nào?|我叫小丽。|我小丽叫。|我是叫小丽。|0|叫 đi ngay trước tên.
Bạn nói 对不起, nên đáp gì?|你好|谢谢|没关系|2|没关系 nghĩa là không sao.`,
"Gõ pinyin đúng nhóm ü|Dùng 我叫… để giới thiệu|Có thể chào, cảm ơn, xin lỗi và đáp lại","Trong lớp, 您 thể hiện sự lịch sự; 你 dùng với bạn bè hoặc người cùng vai vế.");

guide("Bạn đến từ nước nào?","Một người bạn mới hỏi bạn tên gì, đến từ đâu và ai là giáo viên của bạn.",
"Phát âm er, các âm cuốn lưỡi và dấu cách âm|Dùng 是, 的 và đại từ nghi vấn|Hỏi quốc tịch và công việc",
`Âm đầu cuốn lưỡi|zh, ch, sh, r dùng đầu lưỡi nâng gần vùng sau lợi, khác z, c, s ở vùng trước. ch bật hơi, zh không bật hơi. Không đồng nhất sh với s.|这、吃、是、谁
Vần er và nhi hóa|er tự đứng thành âm tiết, đầu lưỡi hơi cong khi kết thúc. Đuôi 儿 trong 哪儿 làm vần đứng trước có sắc thái cuốn lưỡi.|儿子、哪儿
Dấu cách âm|Khi âm tiết bắt đầu bằng a/o/e sau âm tiết khác, có thể cần dấu nháy để tách âm tiết tránh đọc nhầm.|西安、天安门|Xī'ān, Tiān'ānmén`,
"中",`是|Động từ|Dùng xác định người hoặc sự vật thuộc loại nào.|我是越南人。|Tôi là người Việt Nam.
的|Trợ từ|Nối thành phần sở hữu/mô tả với danh từ.|我的老师。|Giáo viên của tôi.
哪国|Từ nghi vấn|哪 đi trước danh từ/chỉ loại; hỏi nước nào.|你是哪国人？|Bạn là người nước nào?
谁|Đại từ nghi vấn|Thay đúng vị trí người chưa biết.|这是谁？|Đây là ai?
忙|Tính từ|Miêu tả bận, có thể dùng 很/不/还.|我今天不太忙。|Hôm nay tôi không bận lắm.`,
`Câu chữ 是|Danh từ làm vị ngữ xác định thì dùng 是; tính từ đơn thuần khác với danh từ.|我是很忙。|我很忙。|Tôi bận.
的|的 nằm giữa người sở hữu và đồ vật. Quan hệ gần gũi như 我妈妈 có thể lược 的.|我的是老师。 (muốn nói giáo viên của tôi)|我的老师。|Giáo viên của tôi.
Từ để hỏi|Giữ trật tự giống câu trả lời, thay phần cần hỏi bằng 什么/谁/哪; không thêm 吗.|你是哪国人吗？|你是哪国人？|Bạn là người nước nào?
Câu hỏi chính phản|Đặt dạng khẳng định và phủ định liền nhau. Không dùng hai dấu hiệu hỏi có/không cùng lúc.|你是不是学生吗？|你是不是学生？|Bạn là học sinh không?
太…了|Dùng khi cảm thán mức độ cao, không chỉ mô tả trung tính.|她太忙！ (đang tập mẫu này)|她太忙了！|Cô ấy bận quá!`,
`我|Chủ ngữ|Tôi
是|Động từ|Là
越南|Tên nước|Việt Nam
人|Danh từ|Người`,
`Bạn A|请问，你叫什么名字？|Qǐngwèn, nǐ jiào shénme míngzi?|Xin hỏi, bạn tên gì?
Bạn B|我叫小明，我是越南人。|Wǒ jiào Xiǎomíng, wǒ shì Yuènán rén.|Tôi tên Tiểu Minh, tôi là người Việt Nam.
Bạn A|你的老师是哪国人？|Nǐ de lǎoshī shì nǎ guó rén?|Giáo viên của bạn là người nước nào?
Bạn B|她是中国人。|Tā shì Zhōngguó rén.|Cô ấy là người Trung Quốc.
Bạn A|她忙吗？|Tā máng ma?|Cô ấy bận không?
Bạn B|她很忙。|Tā hěn máng.|Cô ấy rất bận.`,
`Câu nào hỏi quốc tịch đúng?|你是哪国人吗？|你是哪国人？|你吗是哪国人？|1|哪 đã biểu thị câu hỏi.
“Giáo viên của tôi” là gì?|我的老师|老师的我|我老师的|0|Người sở hữu đứng trước 的.`,
"Hiểu chữ 是 và 的|Hỏi ai, cái gì, nước nào|Biết hỏi và giới thiệu quốc tịch","喂 thường dùng khi mở đầu cuộc gọi; 再见 dùng khi tạm biệt.");

guide("Gia đình và con số","Bạn muốn giới thiệu người thân, số thành viên và tuổi của mọi người.",
"Đọc số đến hàng nghìn, phân biệt 二/两|Dùng 有/没有 và lượng từ|Hỏi số người, tuổi và hỏi ngược bằng 呢",
`Số đếm|一、二、三、四、五、六、七、八、九、十. Số 21 là 二十一; 105 là 一百零五. Khi hàng giữa trống, dùng 零 theo quy tắc đọc số.|一、二、十、百、千
Biến điệu 一|Đứng riêng, dãy số hoặc thứ tự thường đọc yī; trước thanh 1/2/3 đọc yì; trước thanh 4 đọc yí trong lời nói. 个 trong cụm có thể đọc nhẹ.|一本、一个、一年
Hai cách nói số 2|二 dùng với dãy số, thứ tự và chục: 二十; 两 thường dùng trước lượng từ để chỉ hai người/vật.|二十、两个人`,
"十",`有|Động từ|Sở hữu hoặc có sự vật; phủ định 没有.|我有两个哥哥。|Tôi có hai anh.
几|Đại từ|Hỏi số lượng thường nhỏ, theo sau là lượng từ.|你家有几口人？|Nhà bạn có mấy người?
多少|Đại từ|Hỏi số lượng không xác định, có hoặc không có lượng từ tùy cụm.|你有多少本书？|Bạn có bao nhiêu sách?
口|Lượng từ|Đếm thành viên gia đình.|我家有五口人。|Nhà tôi có năm người.
岁|Lượng từ|Biểu thị số tuổi sau chữ số.|我妹妹今年八岁。|Em gái tôi năm nay tám tuổi.`,
`Câu chữ 有|Tách hai dạng 有 và 没有; không dùng 不 để phủ định trực tiếp 有 ở đây.|我不有哥哥。|我没有哥哥。|Tôi không có anh trai.
Lượng từ|Số lượng + đơn vị đếm + danh từ. 个 phổ biến, 本 cho sách, 口 cho người trong gia đình.|两哥哥|两个哥哥|Hai anh trai.
二 và 两|二十 là 20; 两个 là hai cái. Trong bài dùng 两 trước lượng từ khi đếm.|二个孩子 (mẫu ưu tiên)|两个孩子|Hai đứa con.
几 và 多少|几 thường gợi số nhỏ và phải có lượng từ với danh từ đếm được; 多少 linh hoạt hơn.|你家有几人？ (mẫu khẩu ngữ đang học)|你家有几口人？|Nhà bạn có mấy người?
Tuổi và 呢|Câu hỏi 多大 thường dùng với người lớn; 几岁 với trẻ nhỏ. 呢 có thể rút gọn câu hỏi vừa nêu.|我有哥哥，你吗？|我有哥哥，你呢？|Tôi có anh trai, còn bạn?
Biến điệu 一|一本 đọc yì běn, 一个 thường đọc yí ge. Trong từ điển 一 là yī.|Đọc yī běn trong lời nói liền|一本书（yì běn shū）|Một quyển sách.`,
`我家|Chủ ngữ|Nhà tôi
有|Động từ|Có
五|Số từ|Năm
口|Lượng từ|Thành viên
人|Danh từ|Người`,
`Bạn A|你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?
Bạn B|我家有五口人，爸爸、妈妈、两个哥哥和我。|Wǒ jiā yǒu wǔ kǒu rén, bàba, māma, liǎng ge gēge hé wǒ.|Nhà tôi có năm người, bố, mẹ, hai anh trai và tôi.
Bạn A|你有妹妹吗？|Nǐ yǒu mèimei ma?|Bạn có em gái không?
Bạn B|我没有妹妹。你呢？|Wǒ méiyǒu mèimei. Nǐ ne?|Tôi không có em gái. Còn bạn?
Bạn A|我有一个妹妹。她今年十岁。|Wǒ yǒu yí ge mèimei. Tā jīnnián shí suì.|Tôi có một em gái. Em ấy năm nay mười tuổi.`,
`“Hai quyển sách” nên dùng?|二本书 (trong mẫu đếm thường dùng)|两个书|两本书|2|两 + 本 + 书.
Chọn phủ định 有.|我不有哥哥。|我没有哥哥。|我没哥哥有。|1|Phủ định 有 dùng 没有.`,
"Đếm từ nhỏ lên lớn|Số + lượng từ + danh từ|Hỏi số lượng, tuổi và giới thiệu gia đình","口 trong 口人 dùng để đếm người trong một gia đình, không phải cách đếm mọi nhóm người.");

guide("Hôm nay ngày mấy?","Bạn hẹn bạn bè cuối tuần, hỏi ngày tháng và xem họ biết nấu món gì.",
"Đọc ngày, tháng, năm và thứ|Dùng câu vị ngữ danh từ, 会 và câu hỏi chính phản|Nói về lịch sinh hoạt",
`Đọc năm|Đọc từng chữ số khi đọc năm: 二零二六年. Tháng và ngày đọc như số thông thường.|二零二六年、十二月
Ngày và thứ|Thứ tự năm → tháng → ngày → thứ. 号 thường dùng trong hội thoại, 日 thường gặp trong văn viết. 星期一 là thứ Hai, 星期日/星期天 là Chủ nhật.|星期一、星期天
Thanh nhẹ trong từ ghép|Nghe và nói các cụm 休息, 饺子, 面条儿, 馒头. Âm sau có thể nhẹ tùy từ; nghe cả cụm thay vì đặt trọng âm như tiếng Việt.|休息、饺子、面条儿`,
"日",`今天|Danh từ thời gian|Đứng đầu câu hoặc sau chủ ngữ, trước vị ngữ.|今天我休息。|Hôm nay tôi nghỉ.
星期几|Cụm nghi vấn|Hỏi thứ trong tuần.|明天星期几？|Mai là thứ mấy?
会|Động từ năng nguyện|Kỹ năng biết làm do học tập.|我会做饭。|Tôi biết nấu cơm.
做饭|Cụm động từ|Nấu cơm/nấu ăn.|我不会做饭。|Tôi không biết nấu cơm.`,
`Thời gian|Năm, tháng, ngày, thứ: đi từ lớn đến nhỏ, ngược với cách nói ngày/tháng/năm thông dụng ở Việt Nam.|二十三号十二月|十二月二十三号|Ngày 23 tháng 12.
Hỏi ngày/thứ|几 đặt đúng chỗ cần thay bằng số; Chủ nhật là 星期天 hoặc 星期日, không phải 星期七 trong cách nói chuẩn phổ biến.|明天几星期？|明天星期几？|Ngày mai thứ mấy?
会|会 chỉ kỹ năng. Muốn nói không biết làm thì dùng 不会.|我会不做饭。 (ý không biết nấu cơm)|我不会做饭。|Tôi không biết nấu cơm.
Chính phản|会不会 = biết hay không biết; câu này không kèm 吗. Có hoặc không dùng 有没有 với 有.|你会不会做饭吗？|你会不会做饭？|Bạn biết nấu ăn không?
Thời gian trong câu|Trạng ngữ thời gian ở đầu câu hoặc sau chủ ngữ, trước động từ. Câu ngày/thứ/tuổi có thể dùng vị ngữ danh từ không cần 是.|我休息星期天。|我星期天休息。|Tôi nghỉ Chủ nhật.
Câu vị ngữ danh từ|Thời gian hoặc tuổi có thể làm vị ngữ trực tiếp: 今天星期五; 我弟弟十岁.|今天是星期五 (cũng đúng, nhưng tập mẫu không 是)|今天星期五。|Hôm nay thứ Sáu.`,
`今天|Thời gian|Hôm nay
十|Số từ|Mười
二|Số từ|Hai
月|Đơn vị|Tháng
二十三号|Ngày|Ngày 23`,
`Bạn A|今天几月几号？|Jīntiān jǐ yuè jǐ hào?|Hôm nay ngày mấy tháng mấy?
Bạn B|今天十二月二十三号。|Jīntiān shí'èr yuè èrshísān hào.|Hôm nay ngày 23 tháng 12.
Bạn A|明天你休息吗？|Míngtiān nǐ xiūxi ma?|Mai bạn nghỉ không?
Bạn B|我明天休息。我想做饭。|Wǒ míngtiān xiūxi. Wǒ xiǎng zuòfàn.|Mai tôi nghỉ. Tôi muốn nấu cơm.
Bạn A|你会不会做饺子？|Nǐ huì bu huì zuò jiǎozi?|Bạn biết làm bánh chẻo không?
Bạn B|我会做一些菜。|Wǒ huì zuò yìxiē cài.|Tôi biết làm một vài món.`,
`Ngày 6 tháng 3 đọc theo thứ tự nào?|六月三号|三月六号|六号三月|1|Tháng trước, ngày sau.
Chọn câu hỏi chính phản đúng.|你会不会做饭？|你会不会做饭吗？|会你不会做饭？|0|Chính phản không cần 吗.`,
"Ngày tháng theo năm → tháng → ngày → thứ|会 chỉ kỹ năng học được|Thời gian trước động từ và cách hỏi chính phản","Tiếng Trung dùng 星期一 cho thứ Hai; ngày trong tuần không theo kiểu gọi “thứ hai” của tiếng Việt.");

guide("Xin số điện thoại và đi đâu","Bạn muốn xin số liên lạc, hỏi bạn bè định đi đâu và đi bằng gì.",
"Đọc dãy số, số điện thoại (1 có thể đọc yāo)|Nói mong muốn bằng 想; phân biệt 会 với 想|Tạo câu liên động mục đích, phương thức và hỏi 怎么",
`Dãy số|Đọc từng chữ số khi đọc mã hoặc số điện thoại, không ghép thành hàng chục. 一 có thể đọc yāo để phân biệt khi nghe, nhất là trong số điện thoại.|零、一、幺、九
Âm gần nhau|想 xiǎng và 香 xiāng khác thanh; 买 mǎi và 卖 mài khác thanh. Nghe từ trong cụm, tránh đoán bằng chữ Latin.|想、香、买、卖
Nhịp liên động|Nói cụm phương tiện hoặc nơi đến thành một nhịp rồi cụm mục đích: 坐车 / 去学校; 去超市 / 买东西.|坐车去学校、去超市买东西`,
"山",`手机号|Danh từ|Số điện thoại di động, thường đi với 是多少.|你的手机号是多少？|Số điện thoại của bạn là gì?
想|Động từ năng nguyện|Mong muốn hoặc dự định, đứng trước hành động.|我想喝牛奶。|Tôi muốn uống sữa.
怎么|Đại từ nghi vấn|Hỏi cách thực hiện một động từ.|你怎么去公司？|Bạn đến công ty bằng cách nào?
坐|Động từ|Đi bằng phương tiện khi đi với tên phương tiện.|我坐出租车去超市。|Tôi đi taxi đến siêu thị.`,
`Đọc số điện thoại|Đọc số lần lượt; ví dụ bốn chữ số minh họa 0912 = líng jiǔ yāo èr; không dùng số điện thoại thật của người học.|九百一十二|零九幺二|0-9-1-2.
想|想 nói muốn làm việc gì. 会 là đã biết làm; có thể muốn mà chưa biết cách làm.|我会去超市 (muốn nói mong muốn)|我想去超市。|Tôi muốn đi siêu thị.
Câu liên động mục đích|去 + nơi đến + làm gì; chủ ngữ thực hiện các hành động theo thứ tự.|我买东西去超市。 (mẫu đang học)|我去超市买东西。|Tôi đi siêu thị mua đồ.
Câu liên động phương thức|Động từ 坐 + phương tiện đứng trước 去 + nơi đến.|我去公司坐出租车 (muốn nói đi bằng taxi)|我坐出租车去公司。|Tôi đi taxi đến công ty.
怎么|怎么 đi trước động từ; 怎么样 ở bài sau hỏi nhận xét/tình trạng.|你去公司怎么？|你怎么去公司？|Bạn đến công ty thế nào?`,
`我|Chủ ngữ|Tôi
想|Mong muốn|Muốn
去超市|Đi đâu|Đi siêu thị
买东西|Mục đích|Mua đồ`,
`Bạn A|你的手机号是多少？|Nǐ de shǒujīhào shì duōshao?|Số điện thoại của bạn là gì?
Bạn B|我给你看。|Wǒ gěi nǐ kàn.|Tôi cho bạn xem.
Bạn A|明天你想去哪儿？|Míngtiān nǐ xiǎng qù nǎr?|Mai bạn muốn đi đâu?
Bạn B|我想去超市买牛奶。|Wǒ xiǎng qù chāoshì mǎi niúnǎi.|Tôi muốn đi siêu thị mua sữa.
Bạn A|你怎么去？|Nǐ zěnme qù?|Bạn đi bằng cách nào?
Bạn B|我坐出租车去。|Wǒ zuò chūzūchē qù.|Tôi đi taxi.`,
`“Tôi muốn uống sữa” là?|我想喝牛奶。|我喝牛奶想。|我会喝牛奶想。|0|想 đứng trước động từ.
Hỏi phương thức đi đến công ty.|你去哪儿公司？|你怎么去公司？|你去公司什么？|1|怎么 + động từ.`,
"Đọc số từng chữ số|想 + động từ|Phương tiện trước nơi đến; mục đích sau nơi đến","Không cần nhập số điện thoại thật khi luyện hội thoại; chỉ dùng số giả để học.");

guide("Giờ giấc và hẹn gặp","Bạn muốn biết mấy giờ, hẹn gặp bạn sau giờ học và kể lịch sinh hoạt.",
"Biểu đạt giờ phút, buổi trong ngày và 半|Dùng 吧 để đề nghị, 呢 để xác nhận tình huống|Sắp xếp thời gian đúng chỗ",
`Giờ phút|Đọc 两点, 八点零五分, 六点半; 15 phút có thể nói 一刻; 差十分六点 là kém 10 phút đến 6 giờ.|两点、六点半、八点零五分
Buổi trong ngày|早上、上午、中午、下午、晚上 trước giờ. Nói 下午三点 = 3 giờ chiều.|上午九点、下午三点
Trợ từ cuối câu|吧 và 呢 thường đọc nhẹ. Âm cuối, ngữ điệu biểu thị đề nghị hoặc tiếp tục/nhấn mạnh thông tin.|我们走吧、我还有课呢`,
"上",`点|Lượng từ thời gian|Giờ cụ thể: 两点, 三点.|现在几点？|Bây giờ mấy giờ?
半|Số từ|Một nửa, sau 点 nghĩa 30 phút.|六点半。|Sáu giờ rưỡi.
吧|Trợ từ|Làm lời đề nghị mềm hơn.|我们下午见吧。|Chiều gặp nhau nhé.
呢|Trợ từ|Trong tình huống đang diễn ra hoặc nhấn mạnh.|我还有课呢。|Tôi còn tiết học đấy.
后|Phương vị/thời gian|Sau thời điểm/sự kiện.|下课后我们见。|Tan học xong chúng ta gặp.`,
`Giờ và phút|Giờ 2 dùng 两点; 05 phút đọc 零五分; 半 = 30 phút.|二点半 (mẫu ưu tiên)|两点半|Hai giờ rưỡi.
Buổi trong ngày|Đặt buổi trước giờ. Không biến 下午 thành phần sau giờ khi đang nói thời điểm.|三点下午|下午三点|Ba giờ chiều.
Vị trí của thời gian|Chủ ngữ + thời gian + động từ (hoặc thời gian đầu câu).|我起床七点。|我七点起床。|Tôi dậy lúc 7 giờ.
吧|Đề nghị/đồng thuận. Không phải câu hỏi có/không đơn thuần như 吗.|我们三点见吗？ (muốn đề nghị)|我们三点见吧。|Ba giờ ta gặp nhé.
呢|呢 ở cuối câu có thể nhấn mạnh tình huống chưa xong hoặc đang tiếp tục.|我还有课吧。 (muốn khẳng định còn tiết học)|我还有课呢。|Tôi còn tiết học đấy.
在 chỉ nơi chốn|Thời gian trước địa điểm, rồi mới hành động.|我在学校上午学习。|我上午在学校学习。|Sáng tôi học ở trường.`,
`我们|Chủ ngữ|Chúng ta
下午三点|Thời gian|3 giờ chiều
见|Động từ|Gặp
吧|Đề nghị|Nhé`,
`Bạn A|现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?
Bạn B|下午三点半。|Xiàwǔ sān diǎn bàn.|Ba giờ rưỡi chiều.
Bạn A|你什么时候下课？|Nǐ shénme shíhou xiàkè?|Bạn tan học lúc nào?
Bạn B|四点下课，我还有课呢。|Sì diǎn xiàkè, wǒ hái yǒu kè ne.|Bốn giờ tan học, tôi còn tiết học đấy.
Bạn A|那我们下课后见吧。|Nà wǒmen xiàkè hòu jiàn ba.|Vậy tan học xong gặp nhé.
Bạn B|好的。|Hǎo de.|Được.`,
`“8 giờ 05” nói thế nào?|八点五十|八点零五分|八分五点|1|Dưới 10 phút có 零.
Chọn câu đề nghị gặp.|我们下午见吧。|我们见下午吗。|吧我们下午见。|0|吧 đứng cuối câu.`,
"Đọc giờ và phút|Nói thời gian trước hành động|Dùng 吧 và 呢 đúng tình huống","Khi hẹn gặp, thêm 吧 giúp lời đề nghị mềm và tự nhiên hơn.");

guide("Ở đâu và làm gì?","Bạn đến thăm nhà bạn, tìm đồ vật và hỏi nơi bố mẹ làm việc.",
"Dùng phương vị từ trên, dưới, trong, ngoài, trước, sau|Dùng 在 cho vị trí và nơi diễn ra hành động|Phân biệt 能, 也 và 都",
`Nhịp chỉ phương vị|Danh từ + phương vị từ tạo thành cụm nơi chốn. Nhấn từ phương vị khi chỉ vị trí.|桌子上、桌子下、房间里
Nhận diện âm|猫 māo và 毛 máo khác thanh; 下 xià và 小 xiǎo khác vần/thanh. Nghe cặp từ và lặp lại.|猫、毛、下、小
Nhịp câu có 在|Nói 在医院 / 工作 thành hai cụm; không tách 在 khỏi nơi chốn khi đọc.|在医院工作、在学校吃午饭`,
"下",`在|Động từ/giới từ|Chỉ vị trí, hoặc đứng trước cụm nơi làm hành động.|我在学校学习。|Tôi học ở trường.
下|Phương vị từ|Sau danh từ, chỉ vị trí phía dưới.|猫在桌子下。|Mèo dưới bàn.
医院|Danh từ|Bệnh viện; 在医院 + 工作.|爸爸在医院工作。|Bố làm ở bệnh viện.
能|Động từ năng nguyện|Khả năng/điều kiện thực hiện thực tế.|你今天能来吗？|Hôm nay bạn có thể đến không?
都|Phó từ|Bao quát tất cả thành viên trong chủ ngữ.|我们都来了。|Chúng tôi đều đã đến.`,
`Phương vị từ|Tiếng Việt nói “dưới bàn” nhưng tiếng Trung đặt vật làm mốc trước phương vị từ.|下桌子|桌子下|Dưới bàn.
在 chỉ vị trí|S + 在 + nơi + hành động. Nếu chỉ xác nhận vị trí, có thể bỏ hành động.|我工作在医院。 (mẫu cơ bản đang học)|我在医院工作。|Tôi làm việc trong bệnh viện.
能|能 chỉ có điều kiện/khả năng thực hiện, 会 nói kỹ năng học được.|我今天不会来。 (ý hôm nay không thể đến)|我今天不能来。|Hôm nay tôi không thể đến.
也 và 都|也 bổ sung đối tượng; 都 bao quát chủ ngữ số nhiều. Đặt trước vị ngữ.|我们学中文都。|我们都学中文。|Chúng tôi đều học tiếng Trung.
没 + V|Dùng 没(有) với hành động chưa/không xảy ra, không dịch máy móc mọi từ “không” thành 不.|我昨天不看见他。|我昨天没看见他。|Hôm qua tôi không nhìn thấy anh ấy.`,
`我爸爸|Chủ ngữ|Bố tôi
在|Giới từ|Ở
医院|Địa điểm|Bệnh viện
工作|Hành động|Làm việc`,
`Bạn A|小猫在哪儿？|Xiǎo māo zài nǎr?|Mèo con ở đâu?
Bạn B|它在桌子下。|Tā zài zhuōzi xià.|Nó ở dưới bàn.
Bạn A|你爸爸在哪儿工作？|Nǐ bàba zài nǎr gōngzuò?|Bố bạn làm việc ở đâu?
Bạn B|他在医院工作。|Tā zài yīyuàn gōngzuò.|Ông ấy làm ở bệnh viện.
Bạn A|下午两点你能来学校吗？|Xiàwǔ liǎng diǎn nǐ néng lái xuéxiào ma?|Chiều hai giờ bạn có thể đến trường không?
Bạn B|我能来。我们在书店前见吧。|Wǒ néng lái. Wǒmen zài shūdiàn qián jiàn ba.|Tôi có thể đến. Ta gặp trước hiệu sách nhé.`,
`“Dưới bàn” là?|下桌子|桌子下|在下桌子|1|Danh từ đứng trước phương vị từ.
“Hôm nay tôi không thể đến” là?|我今天不能来。|我来不能今天。|我今天来能不。|0|不能 đứng trước động từ.`,
"Phương vị từ theo danh từ|在 + nơi + động từ|能 nói điều kiện; 也/都 trước vị ngữ","Tiếng Trung thường dùng phương vị từ để chỉ quan hệ với một điểm mốc; đừng bê nguyên trật tự tiếng Việt.");

guide("Xếp câu như xếp gạch","Bạn mô tả trường học, đồ vật quanh mình và kế hoạch sáng mai.",
"Phân biệt câu tồn hiện 有/是 và câu chỉ vị trí 在|Đặt thời gian trước địa điểm khi chúng cùng xuất hiện|Miêu tả hoạt động giải trí",
`Phân biệt 前/钱|前 qián và 钱 qián đồng âm; chọn chữ theo nội dung, không theo âm. 前边 chỉ vị trí.|前边、钱
Cụm thời gian|明天上午 là thứ tự ngày rồi buổi; đừng đảo thành 上午明天 trong mẫu này.|明天上午、今天晚上
Ngắt câu có trạng ngữ|Đọc cụm chủ ngữ / thời gian / địa điểm / hành động thành nhịp hoàn chỉnh.|我明天上午在学校学习`,
"木",`有|Động từ|Sau nơi chốn để giới thiệu sự tồn tại chưa xác định.|桌子上有一本书。|Trên bàn có một quyển sách.
是|Động từ|Sau nơi chốn để xác định thứ ở đó.|学校前边是一家商店。|Trước trường là một cửa hàng.
本|Lượng từ|Dùng với sách, quyển/vở.|椅子上有两本书。|Trên ghế có hai quyển sách.
学习|Động từ|Học, đi cùng địa điểm và môn học.|我在学校学习。|Tôi học ở trường.
和|Liên từ/giới từ|Nối danh từ hoặc diễn tả cùng ai.|我和朋友唱歌。|Tôi hát với bạn.`,
`Tồn hiện 有|Đặt địa điểm trước vì người nghe chưa biết vật gì ở đó. Phủ định 没有 + danh từ không dùng số lượng xác định trong mẫu cơ bản.|桌子上没有一本书 (mẫu phủ định trung tính)|桌子上没有书。|Trên bàn không có sách.
Tồn hiện 是|Dùng 是 khi xác định thứ ở vị trí đó là gì, thường trả lời “phía trước là gì?”.|学校前边有是商店。|学校前边是一家商店。|Trước trường là một cửa hàng.
有 và 在|有 giới thiệu sự tồn tại (nơi → vật); 在 nói vị trí vật đã xác định (vật → nơi).|书有桌子上。|书在桌子上。|Sách ở trên bàn.
Trật tự câu|Thời gian trước địa điểm và động từ. Chủ ngữ có thể đứng sau thời gian đầu câu.|我在学校明天学习。|我明天在学校学习。|Mai tôi học ở trường.
和 / 但是|和 nối danh từ hoặc “cùng”; 但是 nối ý tương phản, không thay 和 mọi trường hợp.|我和喜欢唱歌。|我和朋友唱歌。|Tôi hát cùng bạn.`,
`我|Chủ ngữ|Tôi
明天上午|Thời gian|Sáng mai
在学校|Địa điểm|Ở trường
学习|Hành động|Học`,
`Bạn A|学校前边有什么？|Xuéxiào qiánbian yǒu shénme?|Trước trường có gì?
Bạn B|前边有一家商店。|Qiánbian yǒu yì jiā shāngdiàn.|Phía trước có một cửa hàng.
Bạn A|你的书在哪儿？|Nǐ de shū zài nǎr?|Sách của bạn ở đâu?
Bạn B|我的书在椅子上。|Wǒ de shū zài yǐzi shàng.|Sách của tôi ở trên ghế.
Bạn A|明天上午你在哪儿学习？|Míngtiān shàngwǔ nǐ zài nǎr xuéxí?|Sáng mai bạn học ở đâu?
Bạn B|我明天上午在学校学习。|Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.|Sáng mai tôi học ở trường.`,
`Câu nào giới thiệu có một quyển sách trên bàn?|桌子上有一本书。|书有桌子上。|一本书有桌子上。|0|Nơi + 有 + vật.
Sắp xếp đúng trật tự thời gian và nơi chốn.|我在学校明天学习。|我学习明天在学校。|我明天在学校学习。|2|Thời gian → địa điểm → hành động.`,
"Tồn hiện 有 và 是|Vật đã xác định + 在 + nơi|Chủ ngữ, thời gian, địa điểm, hành động","Học câu theo từng cụm ý thay vì học thuộc một chuỗi chữ rồi dịch lần lượt.");

guide("Đi mua sắm không sợ!","Bạn đi chợ hoặc cửa hàng, hỏi giá và nhận xét đồ đắt, rẻ, đẹp.",
"Đọc giá tiền 元/块, 角/毛, 分; biết 斤|Dùng 多少钱, 怎么样 và câu vị ngữ tính từ|Chọn đúng 这/那/这些/那些 và lượng từ",
`Đọc tiền|元/块 tương đương đơn vị tệ, 角/毛 = 1/10, 分 = 1/100. 三块五 thường là 3,5 tệ; 六块零二分 = 6,02 tệ.|三块五、十块零五分
Cân nặng|一斤 là 500g, 一公斤 là 1kg. Chú ý khi hỏi giá theo 斤 hoặc 公斤.|一斤、两公斤
Nhận diện vần và thanh|贵 guì thanh 4; 便宜 piányi âm sau nhẹ. Nói trọn cụm 真便宜 thay vì ngắt từng chữ.|贵、便宜、真便宜`,
"小",`多少钱|Cụm hỏi giá|Sau danh từ hoặc 多少钱一个？.|这个杯子多少钱？|Cái cốc này bao nhiêu?
便宜|Tính từ|Rẻ, dùng 很/真 hoặc 不.|这儿的苹果真便宜。|Táo ở đây thật rẻ.
斤|Lượng từ|Đơn vị khối lượng 500g tại Trung Quốc.|我买两斤苹果。|Tôi mua 1 kg táo.
件|Lượng từ|Dùng cho một số vật, đặc biệt quần áo.|这件衣服真好看。|Bộ quần áo này thật đẹp.
怎么样|Đại từ nghi vấn|Hỏi ý kiến/tình trạng.|这本书怎么样？|Quyển sách này thế nào?`,
`Tiền|Nói 块, 毛 trong đời sống; viết 元, 角, 分. Phân biệt 三块五 (3,5) và 三块零五分 (3,05).|三块五 (muốn nói 3,05)|三块零五分|3,05 tệ.
Hỏi giá|Nêu món đồ rồi 多少钱?; hỏi giá đơn vị có thể thêm 一个/一斤.|多少这件衣服钱？|这件衣服多少钱？|Bộ này giá bao nhiêu?
怎么样|怎么样 hỏi nhận xét; 怎么 + động từ hỏi cách làm.|这件衣服怎么？ (hỏi nhận xét)|这件衣服怎么样？|Bộ quần áo này thế nào?
很 / 真 / 太…了|很 là mô tả, 真 cảm thán, 太…了 mức độ cao. Tính từ làm vị ngữ trực tiếp.|苹果是真便宜。 (mẫu nhận xét trung tính)|苹果真便宜。|Táo thật rẻ.
Chỉ định|这/那 + lượng từ + danh từ số ít; 这些/那些 dùng không thêm 个 sau 些.|这些个书 (mẫu cơ bản)|这些书|Những quyển sách này.`,
`这儿的|Bổ nghĩa|Ở đây
苹果|Chủ ngữ|Táo
真|Phó từ|Thật
便宜|Tính từ|Rẻ`,
`Khách|请问，苹果多少钱一斤？|Qǐngwèn, píngguǒ duōshao qián yì jīn?|Xin hỏi, táo bao nhiêu tiền một cân 500g?
Người bán|三块五一斤。|Sān kuài wǔ yì jīn.|3,5 tệ mỗi 500g.
Khách|这儿的苹果真便宜！我想买两斤。|Zhèr de píngguǒ zhēn piányi! Wǒ xiǎng mǎi liǎng jīn.|Táo ở đây thật rẻ! Tôi muốn mua 1 kg.
Người bán|好的，七块钱。|Hǎo de, qī kuài qián.|Vâng, bảy tệ.
Khách|谢谢！|Xièxie!|Cảm ơn!`,
`“Ba tệ năm hào” là?|三块五|三块零五分|五块三|0|三块五 = 3,50 tệ.
Hỏi nhận xét món đồ.|这件衣服怎么去？|这件衣服怎么样？|这件衣服吗怎么样？|1|怎么样 hỏi nhận xét.`,
"Đọc tiền và đơn vị cân|Hỏi giá và hỏi ý kiến|Dùng đúng phó từ mức độ và lượng từ","斤 ở Trung Quốc thường là đơn vị 500g, không tương đương cách gọi 1 cân = 1 kg thường gặp ở Việt Nam.");

guide("Bạn đang làm gì?","Bạn gọi điện hẹn gặp một người bạn đang trên đường và trò chuyện về đại học.",
"Dùng 在/正在…呢 để mô tả hành động đang xảy ra|Hỏi khi nào, phân biệt 知道/认识/会|Dùng 要 và phương tiện phù hợp",
`Âm tiết nhẹ|知道 zhīdào có cách đọc tự nhiên theo hai âm; 时候 shíhou và 朋友 péngyou thường có âm cuối nhẹ. Đọc theo cụm.|时候、朋友、知道
Phân biệt zài|在 zài chỉ ở/đang; 再 zài chỉ làm lại hoặc sau đó (học bài 13). Nghe đồng âm, nhìn chữ và ngữ cảnh.|在、再
Đang diễn ra|Đọc 在读书呢 như một cụm; 呢 nhẹ ở cuối câu. Phó từ 在/正在 nhấn đang diễn ra.|正在找、读书呢`,
"大",`正在|Phó từ|Đang thực hiện hoạt động, trước động từ.|我正在找饭店。|Tôi đang tìm nhà hàng.
时候|Danh từ|Khi/lúc; 什么时候 hỏi thời điểm.|你什么时候来？|Khi nào bạn đến?
知道|Động từ|Biết thông tin, khác 认识 quen người.|我不知道他的名字。|Tôi không biết tên anh ấy.
要|Động từ năng nguyện|Muốn, định hoặc cần thực hiện.|我今天要去学校。|Hôm nay tôi định đi học.
对|Giới từ|Đối với ai hoặc nói với ai; 对…说.|他对我说你好。|Anh ấy chào tôi.`,
`时候|什么时候 hỏi khi nào; …的时候 nói lúc làm việc nào đó, đứng trước hành động chính.|你来什么时候？|你什么时候来？|Khi nào bạn tới?
Đang làm|在/正在 + động từ; 呢 có thể cuối câu; phủ định 没在 + động từ. 在 + địa điểm là cấu trúc khác.|我看正在书。|我正在看书。|Tôi đang đọc sách.
想 và 要|想 nghiêng mong muốn; 要 nghiêng ý định, nhu cầu hoặc việc sắp làm. Cả hai trước động từ.|我要学校去。|我要去学校。|Tôi định đến trường.
认识 / 知道 / 会|认识 người; 知道 sự kiện/thông tin; 会 kỹ năng. Không dịch mọi từ “biết” giống nhau.|我会他的名字。|我知道他的名字。|Tôi biết tên anh ấy.
对…说|对 + người nghe + 说 + nội dung; không đặt 说 trước 对 trong mẫu này.|我说对他你好。|我对他说：“你好！”|Tôi nói với anh ấy: Xin chào!
Phương tiện|坐 xe/tàu; 骑 xe đạp/xe máy; 开 xe ô tô. Đặt phương tiện trước 去 + nơi.|我开自行车去学校。|我骑自行车去学校。|Tôi đi xe đạp tới trường.`,
`我|Chủ ngữ|Tôi
在|Chỉ đang làm|Đang
读|Động từ|Học/đọc
大学|Tân ngữ|Đại học
呢|Trợ từ|Đấy`,
`Bạn A|喂，你在哪儿呢？|Wèi, nǐ zài nǎr ne?|Alo, bạn đang ở đâu?
Bạn B|我在学校，正在看书呢。|Wǒ zài xuéxiào, zhèngzài kàn shū ne.|Tôi ở trường, đang đọc sách.
Bạn A|你还在读大学吗？|Nǐ hái zài dú dàxué ma?|Bạn vẫn học đại học à?
Bạn B|对，我读大学呢。|Duì, wǒ dú dàxué ne.|Đúng, tôi đang học đại học.
Bạn A|你什么时候能来饭店？|Nǐ shénme shíhou néng lái fàndiàn?|Khi nào bạn có thể đến nhà hàng?
Bạn B|下午六点，我要坐车去。|Xiàwǔ liù diǎn, wǒ yào zuò chē qù.|Sáu giờ chiều, tôi định đi xe đến.`,
`“Tôi đang đọc sách” là?|我看书正在。|我正在看书。|我书在看。|1|正在 + động từ.
“Biết tên anh ấy” dùng?|会他的名字|认识他的名字|知道他的名字|2|知道 nói việc biết thông tin.`,
"在/正在 + V + 呢|什么时候 hỏi thời gian|Phân biệt 知道/认识/会; 想 và 要","喂 thường mở đầu cuộc gọi. Dùng 呢 ở cuối một số câu đang nói để nhấn tình huống tiếp diễn.");

guide("Trời lạnh rồi!","Bạn hỏi thời tiết khi gọi điện, diễn tả cảm giác và thay đổi trong ngày.",
"Dùng câu không chủ ngữ khi ngữ cảnh rõ|Phân biệt 了 cuối câu với thời quá khứ|Phân biệt 有点儿/一点儿 và 太…了",
`Âm cuốn lưỡi trong 儿|有点儿 và 一点儿 có nhi hóa, đọc gắn đuôi 儿 vào vần trước; không nhất thiết đọc thành một âm tiết er riêng.|有点儿、一点儿
Âm lạnh/nóng|冷 lěng thanh 3, 热 rè thanh 4. Nghe cả cụm 有点儿冷, 太热了, chú ý thanh nhẹ 了.|冷、热、太热了
Trợ từ 了|了 ở cuối câu thường đọc nhẹ le, báo một tình huống mới. Không đọc liǎo trong vị trí trợ từ này.|下雨了、天冷了`,
"水",`天气|Danh từ|Thời tiết, hỏi bằng 怎么样.|今天天气怎么样？|Thời tiết hôm nay thế nào?
下雨|Động từ|Trời mưa, có thể là câu không chủ ngữ.|下雨了。|Mưa rồi.
觉得|Động từ|Cảm thấy/cho rằng, đứng trước nhận định.|我觉得有点儿冷。|Tôi thấy hơi lạnh.
有点儿|Phó từ|Hơi, thường trước tính từ và mang cảm giác chưa vừa ý.|这件衣服有点儿小。|Bộ này hơi nhỏ.
一点儿|Cụm số lượng|Một chút trước danh từ; sau tính từ có thể nêu mức độ muốn thay đổi.|我想喝一点儿水。|Tôi muốn uống ít nước.`,
`Câu không chủ ngữ|Trong ngữ cảnh thời tiết, 下雨了 hoặc 下雪了 đã đủ nghĩa, không cần thêm chủ ngữ “trời” mọi lúc.|我下雨了。|下雨了。|Mưa rồi.
了 cuối câu|Thông báo thay đổi hiện tại hoặc tình huống mới, không có nghĩa cứ gắn 了 là quá khứ.|天了冷。|天冷了。|Trời lạnh rồi.
太…了|Nhấn mức độ cao trong cảm thán. Có thể tích cực hoặc tiêu cực.|太了冷。|太冷了！|Lạnh quá!
有点儿 và 一点儿|有点儿 đứng trước tính từ (hơi). 一点儿 đứng trước danh từ (một chút) hoặc sau tính từ để nói thay đổi mức độ.|我有点儿水喝。 (muốn nói uống chút nước)|我喝一点儿水。|Tôi uống một chút nước.
觉得|Sau 觉得 là nhận định/chủ quan của người nói, có thể là một câu nhỏ.|我冷觉得。|我觉得很冷。|Tôi thấy lạnh.`,
`我|Chủ ngữ|Tôi
觉得|Cảm nhận|Cảm thấy
有点儿|Mức độ|Hơi
冷|Tính từ|Lạnh`,
`Bạn A|今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?
Bạn B|下雨了，我觉得有点儿冷。|Xiàyǔ le, wǒ juéde yǒudiǎnr lěng.|Mưa rồi, tôi thấy hơi lạnh.
Bạn A|昨天也下雨了吗？|Zuótiān yě xiàyǔ le ma?|Hôm qua cũng mưa à?
Bạn B|昨天没下雨，今天下雨了。|Zuótiān méi xiàyǔ, jīntiān xiàyǔ le.|Hôm qua không mưa, hôm nay mưa rồi.
Bạn A|我们在家休息吧。|Wǒmen zài jiā xiūxi ba.|Chúng ta nghỉ ở nhà nhé.
Bạn B|好的，我想喝一点儿热水。|Hǎo de, wǒ xiǎng hē yìdiǎnr rèshuǐ.|Được, tôi muốn uống chút nước nóng.`,
`“Tôi thấy hơi lạnh” là?|我觉得一点儿冷。|我觉得有点儿冷。|我有点儿觉得冷。|1|有点儿 đứng trước tính từ.
Câu báo trời trở lạnh.|天冷了。|天了冷。|冷了天吗。|0|了 đứng cuối báo thay đổi.`,
"下雨了, 下雪了 có thể đứng riêng|了 cuối câu thông báo tình huống mới|有点儿 + tính từ; 一点儿 + danh từ","Các ví dụ bệnh viện và thời tiết chỉ phục vụ học tiếng; phần này không tư vấn sức khỏe.");

guide("Gọi một cốc trà","Bạn vào quán, xin phép ngồi, gọi món và lịch sự yêu cầu phục vụ.",
"Dùng 可以 để xin phép, phân biệt 会/能/可以|Dùng 一下 và câu hai tân ngữ|Nói thêm/lại bằng 再 và nhiều/ít hơn bằng 多/少",
`Đồng âm zài|在 dùng cho vị trí/đang làm; 再 dùng cho việc làm sau, làm thêm. Đọc giống nhau nhưng chức năng khác.|在、再
一下 và lượng từ|一 trước thanh 4 đọc yí: 一下 (yíxià); trước thanh 1 như 杯 thường đọc yì: 一杯 (yì bēi).|一下、一杯茶
Ngữ điệu lịch sự|请, 可以…吗, 吧 giúp lời yêu cầu mềm hơn. Đọc 轻声 ở 吗, 吧, chờ phản hồi tự nhiên.|请坐、我可以坐吗、请等一下`,
"天",`可以|Động từ năng nguyện|Hỏi xin phép hoặc khả năng được phép thực hiện.|我可以坐这里吗？|Tôi có thể ngồi đây không?
一下|Cụm bổ sung|Sau động từ, nói làm một chút/nhẹ nhàng.|请等一下。|Xin đợi một chút.
给|Động từ/giới từ|Cho ai vật gì hoặc làm việc gì cho ai.|请给我一杯茶。|Xin cho tôi một cốc trà.
杯|Lượng từ|Đồ uống tính theo cốc.|我想喝一杯牛奶。|Tôi muốn uống một cốc sữa.
再|Phó từ|Hành động thêm/lặp lại hoặc sau đó.|我想再喝一杯。|Tôi muốn uống thêm một cốc.`,
`可以|可以 đứng trước động từ; không chỉ có thể về kỹ năng mà thường hỏi xin phép.|我坐可以吗？ (mẫu đang học)|我可以坐吗？|Tôi có thể ngồi không?
会 / 能 / 可以|会: biết do học; 能: có khả năng/điều kiện; 可以: được phép hoặc có thể. Các nghĩa có giao thoa.|我会进来吗？ (muốn xin phép vào)|我可以进来吗？|Tôi có thể vào không?
V + 一下|Sau động từ, làm hành động ngắn hoặc giúp yêu cầu mềm hơn.|请一下等。|请等一下。|Xin đợi chút.
Hai tân ngữ|Trong mẫu 给 và 问, người nhận trước vật/câu hỏi.|请给一杯茶我。|请给我一杯茶。|Xin cho tôi cốc trà.
给…打电话|给 + người nhận + 打电话 là gọi cho ai.|我打电话给妈妈 (cũng gặp, mẫu đang học)|我给妈妈打电话。|Tôi gọi điện cho mẹ.
在 và 再|在 + nơi/vị ngữ; 再 + V khi muốn tiếp tục sau này.|我想在喝一杯。|我想再喝一杯。|Tôi muốn uống thêm một cốc.
多 / 少 + V|多 và 少 đứng trước động từ để nói làm nhiều/ít hơn.|看多书。 (mẫu khuyên)|多看书。|Đọc sách nhiều hơn.`,
`请|Lịch sự|Xin
给|Động từ|Cho
我|Người nhận|Tôi
一杯茶|Vật|Một cốc trà
吧|Trợ từ|Nhé`,
`Khách|请问，我可以坐这里吗？|Qǐngwèn, wǒ kěyǐ zuò zhèlǐ ma?|Xin hỏi, tôi có thể ngồi đây không?
Phục vụ|可以，请坐。|Kěyǐ, qǐng zuò.|Được, mời ngồi.
Khách|请给我一杯茶和一个面包。|Qǐng gěi wǒ yì bēi chá hé yí ge miànbāo.|Xin cho tôi một cốc trà và một cái bánh mì.
Phục vụ|好的，请等一下。|Hǎo de, qǐng děng yíxià.|Vâng, xin đợi một chút.
Khách|我还想再要一杯牛奶。|Wǒ hái xiǎng zài yào yì bēi niúnǎi.|Tôi còn muốn thêm một cốc sữa.`,
`Chọn câu cho tôi một cốc trà đúng.|请给我一杯茶。|请我给茶一杯。|给一杯我茶请。|0|给 + người nhận + vật.
“Uống thêm một cốc” dùng từ?|在|再|会|1|再 dùng cho hành động thêm/lại.`,
"可以 để xin phép; 能/会 có nghĩa riêng|Động từ + 一下|给 + người + vật, 再 + động từ","Khi gọi món, 请 và câu hỏi với 可以 giúp yêu cầu lịch sự hơn. Gọi đồ uống theo 杯.");

guide("Hôm qua đã làm gì?","Bạn kể lại một ngày, nói đã xem phim, mua đồ, và các bạn cùng lớp đã biết làm gì.",
"Phân biệt 了 động thái và 了 cuối câu; phủ định 没(有)|Dùng 都 và phân biệt 都不/不都; 有些/有的|Hiểu động từ ly hợp, trình tự và câu hỏi đã… chưa",
`了 hay 了?|Trợ từ động thái và ngữ khí đều thường đọc nhẹ le. Ý nghĩa do vị trí và ngữ cảnh: 买了书 và 天冷了 khác nhau.|买了书、天冷了
Phân biệt tri giác|看见 kànjiàn (nhìn thấy) và 听见 tīngjiàn (nghe thấy). 看 và 听 chỉ hành động nhìn/nghe, kết hợp 见 chỉ đạt kết quả nhận biết.|看、看见、听、听见
Nhịp câu kể|Tách thời gian/ hành động hoàn thành/ đối tượng để người nghe dễ hiểu.|昨天我看了一部电影、他们都来了`,
"车",`了|Trợ từ|Sau động từ báo hành động đã thực hiện; cuối câu báo tình huống mới.|我买了两本书。|Tôi đã mua hai quyển sách.
没|Phó từ|Phủ định sự việc chưa/không xảy ra; thường bỏ 了 động thái.|我昨天没看电影。|Hôm qua tôi không xem phim.
都|Phó từ|Đều; vị trí với 不 làm thay đổi phạm vi phủ định.|我们都会写汉字。|Chúng tôi đều biết viết chữ Hán.
有些 / 有的|Từ chỉ phạm vi|Một số; có người/cái này… cái khác…|有的贵，有的便宜。|Có cái đắt, có cái rẻ.
开会|Động từ ly hợp|Có thể tách, ví dụ 开了一个会.|我开了一个会。|Tôi đã họp một cuộc.`,
`了 động thái|了 sau động từ cho biết hành động được thực hiện/hoàn thành trong ngữ cảnh, không phải dấu hiệu thời quá khứ tuyệt đối. Với tân ngữ mới, số lượng làm câu đầy đủ.|我昨天看电影了一个。|我昨天看了一部电影。|Hôm qua tôi đã xem một bộ phim.
了 cuối câu|Báo sự thay đổi hoặc tình huống mới; có thể đứng cuối cả câu không có động từ hành động.|天了冷。|天冷了。|Trời lạnh rồi.
不 và 没|不 thường phủ định thói quen/ý định; 没 phủ định hành động đã hoặc chưa xảy ra và không đi cùng 了 động thái trong mẫu này.|我昨天不去了商店。|我昨天没去商店。|Hôm qua tôi không đi cửa hàng.
Hỏi đã… chưa|V + O + 了吗? Trả lời 吃了 hoặc 还没吃. Có thể dùng V了没有 khi hỏi đã làm chưa.|你吃了吗饭？|你吃饭了吗？|Bạn ăn cơm chưa?
Trình tự 了…就…|Hành động sau diễn ra khi hành động trước hoàn thành, cũng có thể nói dự định trong tương lai.|我就吃了饭学习。|我吃了饭就学习。|Ăn cơm xong tôi học ngay.
Thời lượng|Sau động từ có thể dùng 了 + thời lượng; với tân ngữ, lặp động từ là một cách diễn đạt.|我学汉语三年学了。|我学汉语学了三年了。|Tôi học tiếng Trung ba năm rồi.
都 và phủ định|都不 = toàn bộ đều không; 不都 = không phải tất cả. Trật tự thay đổi ý nghĩa.|他们不都喜欢茶。 (muốn nói toàn bộ không thích)|他们都不喜欢茶。|Họ đều không thích trà.
有些 / 有的|有些 + danh từ là một số; 有的…有的… chia nhóm. Không thêm 个 sau 些 trong mẫu cơ bản.|有些个人在看书。|有些人在看书。|Một số người đang đọc sách.
不要|Đứng trước động từ để bảo đừng làm.|说话不要。 (mẫu đang học)|不要说话。|Đừng nói chuyện.
Động từ ly hợp|Các cụm V–O như 开会, 睡觉 có thể tách khi cần đưa 了, số lượng hoặc thời lượng. Không áp dụng cho mọi động từ hai chữ.|开会了一个。|开了一个会。|Đã họp một cuộc.`,
`我|Chủ ngữ|Tôi
昨天|Thời gian|Hôm qua
看|Động từ|Xem
了|Hoàn thành|Đã
一个电影|Tân ngữ|Một bộ phim`,
`Bạn A|你昨天做了什么？|Nǐ zuótiān zuò le shénme?|Hôm qua bạn đã làm gì?
Bạn B|我去了超市，买了两本书。|Wǒ qù le chāoshì, mǎi le liǎng běn shū.|Tôi đã đi siêu thị, mua hai quyển sách.
Bạn A|你看电影了吗？|Nǐ kàn diànyǐng le ma?|Bạn đã xem phim chưa?
Bạn B|没看。我回家就睡觉了。|Méi kàn. Wǒ huí jiā jiù shuìjiào le.|Chưa xem. Tôi về nhà rồi ngủ luôn.
Bạn A|今天你们都来上课了吗？|Jīntiān nǐmen dōu lái shàngkè le ma?|Hôm nay các bạn đều đến học rồi à?
Bạn B|对，我们都来了。|Duì, wǒmen dōu lái le.|Đúng, chúng tôi đều đến rồi.`,
`Hôm qua tôi không xem phim.|我昨天没看电影。|我昨天不看了电影。|我没昨天看电影了。|0|没 phủ định hành động đã không xảy ra.
“Họ đều không thích trà” là?|他们不都喜欢茶。|他们都不喜欢茶。|他们喜欢不都茶。|1|都不 nghĩa toàn bộ đều không.`,
"Phân biệt hai cách dùng 了|Dùng 没 cho hành động chưa xảy ra|都不 khác 不都; động từ ly hợp có thể tách","Đừng coi 了 như hậu tố quá khứ của tiếng Anh. Hãy xem vị trí và điều người nói muốn thông báo.");

guide("Hẹn gặp ở sân bay!","Bạn lên kế hoạch đi du lịch, hỏi thời gian di chuyển và hẹn gặp người thân.",
"Nối ý bằng 也/还, hỏi lựa chọn bằng 还是|Phân biệt thời điểm 点 và thời lượng 小时|Hỏi nơi ở, nói dự định và hẹn gặp",
`Vần có ü|去 qù, 接 jiē và 区 qū: q + u thể hiện ü. Tiếp tục phân biệt thanh 1 và thanh 4 trong từ gần nhau.|去、区、接
Thời gian|两点 chỉ lúc 2 giờ; 两个小时 chỉ khoảng kéo dài 2 tiếng. Đọc cả đơn vị khi nói thời gian.|两点、两个小时
Nhịp câu ghép|Nói mệnh đề trước, nghỉ ngắn ở dấu phẩy, rồi 也/还 + vị ngữ bổ sung.|我喜欢喝茶，也喜欢喝咖啡`,
"门",`爱|Động từ|Yêu, thích, đứng trước người/vật hoặc hoạt động.|我爱吃中国菜。|Tôi thích ăn món Trung Quốc.
接|Động từ|Đón người ở nơi đến.|我去机场接你。|Tôi ra sân bay đón bạn.
住|Động từ|Ở, sinh sống; 住在 + nơi.|你住在哪儿？|Bạn ở đâu?
小时|Danh từ thời lượng|Khoảng giờ, đi với 个 khi đếm.|要两个小时。|Cần hai tiếng.
还是|Liên từ|Nối hai lựa chọn trong câu hỏi.|你去北京还是去河内？|Bạn đi Bắc Kinh hay Hà Nội?`,
`Nối câu với 也 / 还|Ý sau bổ sung ý trước; có thể lược chủ ngữ nếu giống nhau. 也/还 nằm trước vị ngữ thứ hai.|我喜欢看书，喜欢也看电影。|我喜欢看书，也喜欢看电影。|Tôi thích đọc sách, cũng thích xem phim.
哪 / 哪个 / 哪些|哪 + lượng từ + danh từ; 哪些 + danh từ hỏi nhiều đối tượng.|你喜欢哪书？ (mẫu cần lượng từ)|你喜欢哪本书？|Bạn thích quyển sách nào?
哪里 / 哪儿|Giữ 住在 trước từ hỏi nơi chốn, không thêm 吗.|你住在哪儿吗？|你住在哪儿？|Bạn sống ở đâu?
点 và 小时|点 là mốc thời gian; 小时 là thời lượng, không hoán đổi.|从这儿到机场要两点。|从这儿到机场要两个小时。|Từ đây đến sân bay cần hai tiếng.
还是|Câu hỏi lựa chọn A 还是 B? không thêm 吗. 或者 thường dùng khi nêu lựa chọn trong câu trần thuật.|你喝茶还是喝咖啡吗？|你喝茶还是喝咖啡？|Bạn uống trà hay cà phê?
Hẹn gặp|Nơi/giờ + 见; 那 mở đầu quyết định tiếp theo và 吧 làm mềm đề nghị.|见明天机场吧。|那我们明天在机场见吧。|Vậy mai gặp ở sân bay nhé.`,
`那|Nối ý|Vậy thì
我们|Chủ ngữ|Chúng ta
明天|Thời gian|Mai
在机场|Địa điểm|Ở sân bay
见吧|Đề nghị|Gặp nhé`,
`Bạn A|今年你想去哪儿？|Jīnnián nǐ xiǎng qù nǎr?|Năm nay bạn muốn đi đâu?
Bạn B|我想去北京，也想去西安。|Wǒ xiǎng qù Běijīng, yě xiǎng qù Xī'ān.|Tôi muốn đi Bắc Kinh, cũng muốn đi Tây An.
Bạn A|你坐飞机还是坐火车去？|Nǐ zuò fēijī háishi zuò huǒchē qù?|Bạn đi máy bay hay tàu hỏa?
Bạn B|我坐飞机。到北京要三个小时。|Wǒ zuò fēijī. Dào Běijīng yào sān ge xiǎoshí.|Tôi đi máy bay. Đến Bắc Kinh mất ba tiếng.
Bạn A|我可以去机场接你。|Wǒ kěyǐ qù jīchǎng jiē nǐ.|Tôi có thể ra sân bay đón bạn.
Bạn B|好的，那我们首都机场见！|Hǎo de, nà wǒmen Shǒudū Jīchǎng jiàn!|Được, vậy gặp ở sân bay Thủ Đô nhé!`,
`“Hai tiếng” (thời lượng) nói thế nào?|两点|两个小时|二分|1|小时 chỉ khoảng thời gian.
Câu hỏi lựa chọn đúng.|你去北京还是去西安？|你去北京还是去西安吗？|你还是吗北京西安？|0|还是 đã đánh dấu câu hỏi lựa chọn.`,
"Đặt 也/还 trước ý bổ sung|Phân biệt 小时 và 点; hỏi bằng 还是|Tự giới thiệu kế hoạch và hẹn gặp","Trong bữa ăn chung có thể nói 请多吃一点儿 để mời ăn. 首都机场 là sân bay Thủ Đô Bắc Kinh; trong hội thoại du lịch luôn xác nhận sân bay và thời gian.");
