window.LESSONS=[];
const rows=s=>s.trim().split('\n').map(x=>x.split('|'));
function lesson(title,words,sentences,grammar,tests){window.LESSONS.push({title,words:words.trim().split(';').map(x=>x.split('|')),sentences:rows(sentences),grammar:rows(grammar),tests:rows(tests)});}
lesson('你好 — Xin chào',`你|ni3|bạn;好|hao3|tốt, khỏe, đẹp;你好|ni3 hao3|xin chào;一|yi1|một;五|wu3|năm;八|ba1|tám;大|da4|to, lớn;不|bu4|không;口|kou3|miệng;白|bai2|trắng;女|nv3|nữ, con gái;马|ma3|ngựa;吗|ma5|không? (trợ từ hỏi có/không)`, `你好！|Xin chào!|ni3 hao3
你好吗？|Bạn khỏe không?|ni3 hao3 ma5
你不好。|Bạn không khỏe / không tốt.|ni3 bu4 hao3
白马|Ngựa trắng.|bai2 ma3
大马|Ngựa lớn.|da4 ma3
马大吗？|Con ngựa có lớn không?|ma3 da4 ma5`, `Chào hỏi|你好|Chào người đối diện.|你好！|Xin chào!
Biến điệu thanh 3|3 + 3 → 2 + 3|Khi hai thanh 3 nối liền, âm đầu đọc thanh 2.|你好 (ní hǎo)|Xin chào!
Biến điệu 不|不 + thanh 4 → bú|Trước thanh khác thường đọc bù; trong câu chính phản, 不 cũng có thể đọc thanh nhẹ.|不大 (bú dà)|Không lớn.
Câu hỏi 吗|Câu trần thuật + 吗？|Thêm 吗 cuối câu để hỏi có hay không.|你好吗？|Bạn khỏe không?
Bút thuận|Ngang trước sổ sau; trên trước dưới sau|Phẩy trước mác, trái trước phải, ngoài trước trong, trong trước đóng khung.|口|Miệng.`, `F|你 好 ___？|吗|不|马|吗 đặt cuối câu hỏi có/không.
F|马 ___ 大。（Ngựa không lớn）|不|吗|口|不 đứng trước tính từ.
F|不大: 不 đọc thanh nào?|bú|bù|bǔ|Trước thanh 4, 不 biến thành thanh 2.
O|Bạn khỏe không?|你 好 吗|吗 ở cuối câu.
O|Ngựa lớn.|大 马|Tính từ bổ nghĩa đứng trước danh từ.
O|Ngựa trắng.|白 马|白 bổ nghĩa cho 马.
E|你吗好？~Bạn khỏe không?|你好吗？|ni3 hao3 ma5|吗 phải ở cuối câu.
E|马大不。~Ngựa không lớn.|马不大。|ma3 bu2 da4|不 đứng trước tính từ.
T|Xin chào!|你好！|ni3 hao3|你好 là lời chào, khi nói có biến điệu.
T|Bạn không khỏe.|你不好。|ni3 bu4 hao3|不 đứng trước 好.
T|Con ngựa có lớn không?|马大吗？|ma3 da4 ma5|Thêm 吗 cuối câu để hỏi.
T|Ngựa trắng.|白马|bai2 ma3|Tính từ 白 đứng trước 马.`);
lesson('我叫小丽 — Tôi tên là Tiểu Lệ',`家|jia1|nhà, gia đình;大家|da4 jia1|mọi người;您|nin2|ông, bà, ngài (lịch sự);你|ni3|bạn;你们|ni3 men5|các bạn;我|wo3|tôi;我们|wo3 men5|chúng tôi, chúng ta;叫|jiao4|gọi, tên là;小丽|xiao3 li4|Tiểu Lệ;学|xue2|học;学习|xue2 xi2|học tập;学生|xue2 sheng5|học sinh, sinh viên;同学|tong2 xue2|bạn học;高兴|gao1 xing4|vui, vui vẻ;认识|ren4 shi5|quen biết, làm quen;也|ye3|cũng;谢谢|xie4 xie5|cảm ơn;不客气|bu2 ke4 qi5|không có gì, đừng khách khí;对不起|dui4 bu5 qi3|xin lỗi;没事|mei2 shi4|không sao;没关系|mei2 guan1 xi5|không sao;没|mei2|chưa, không;不|bu4|không;很|hen3|rất;老师|lao3 shi1|giáo viên, thầy cô;美|mei3|đẹp, xinh;女|nv3|nữ, phụ nữ;都|dou1|đều;还|hai2|còn, vẫn, còn nữa`, `大家好！|Xin chào mọi người!|da4 jia1 hao3
我叫小丽。|Tôi tên là Tiểu Lệ.|wo3 jiao4 xiao3 li4
老师，您好！|Xin chào thầy/cô!|lao3 shi1 nin2 hao3
很高兴认识你。|Rất vui được làm quen với bạn.|hen3 gao1 xing4 ren4 shi5 ni3
我很好，你也很好。|Tôi khỏe, bạn cũng khỏe.|wo3 hen3 hao3 ni3 ye3 hen3 hao3
我们都很高兴。|Chúng tôi đều rất vui.|wo3 men5 dou1 hen3 gao1 xing4
谢谢老师！|Cảm ơn thầy/cô!|xie4 xie5 lao3 shi1
对不起！没关系。|Xin lỗi! Không sao.|dui4 bu5 qi3 mei2 guan1 xi5`, `Giới thiệu tên|S + 叫 + tên|叫 là động từ chỉ tên gọi.|我叫小丽。|Tôi tên là Tiểu Lệ.
Câu tính từ|S + 很 / 不 + Adj|很 giúp câu miêu tả tự nhiên; không dùng 是 trước tính từ đơn thuần.|我很高兴。|Tôi vui.
Cũng / đều / còn|S + 也/都/还 + V/Adj|Phó từ đứng trước vị ngữ.|我们都很高兴。|Chúng tôi đều vui.
Pinyin ü|j/q/x/y + u|Sau các âm này, u biểu thị ü trong tổ hợp tương ứng.|学 (xué)|Học.`, `F|我 ___ 小丽。|叫|很|都|叫 dùng giới thiệu tên.
F|我们 ___ 很高兴。（đều）|都|也|叫|都 bao quát tất cả thành viên.
F|你很高兴，我 ___ 很高兴。（cũng）|也|不|叫|也 biểu thị điểm giống nhau.
O|Tôi tên là Tiểu Lệ.|我 叫 小丽|Chủ ngữ + 叫 + tên.
O|Chúng tôi đều rất vui.|我们 都 很 高兴|都 đứng trước 很高兴.
O|Rất vui được làm quen với bạn.|认识 你 很 高兴|Cách chào thông dụng là 很高兴认识你。 Cách 认识你很高兴 cũng đúng.|很高兴认识你
E|我高兴很。~Tôi rất vui.|我很高兴。|wo3 hen3 gao1 xing4|很 đứng trước tính từ.
E|我们高兴都。~Chúng tôi đều vui.|我们都高兴。|wo3 men5 dou1 gao1 xing4|都 đứng trước vị ngữ.|我们都很高兴|wo3 men5 dou1 hen3 gao1 xing4
T|Xin chào mọi người!|大家好！|da4 jia1 hao3|大家 đứng trước 好.
T|Tôi cũng rất vui.|我也很高兴。|wo3 ye3 hen3 gao1 xing4|也 trước 很 + tính từ.
T|Cảm ơn thầy/cô!|谢谢老师！|xie4 xie5 lao3 shi1|谢谢 + người được cảm ơn.
T|Tôi không vui.|我不高兴。|wo3 bu4 gao1 xing4|不 trước tính từ.`);
lesson('我是越南人 — Quốc tịch',`请问|qing3 wen4|xin hỏi;请|qing3|mời, xin, làm ơn;问|wen4|hỏi;什么|shen2 me5|cái gì, gì;名字|ming2 zi5|tên;是|shi4|là;人|ren2|người;的|de5|của, trợ từ kết cấu;老师|lao3 shi1|giáo viên;这|zhe4|đây, này;那|na4|kia, đó;谁|shei2|ai;女朋友|nv3 peng2 you5|bạn gái;男朋友|nan2 peng2 you5|bạn trai;哪|na3|nào;国|guo2|nước, quốc gia;她|ta1|cô ấy;他|ta1|anh ấy;喂|wei4|alo, này;姐姐|jie3 jie5|chị gái;工作|gong1 zuo4|công việc, làm việc;还|hai2|còn, vẫn;忙|mang2|bận;吗|ma5|không (trợ từ hỏi);对|dui4|đúng;太|tai4|quá, lắm;想|xiang3|muốn, nhớ, nghĩ;再见|zai4 jian4|tạm biệt;中国|zhong1 guo2|Trung Quốc;中文|zhong1 wen2|tiếng Trung;越南|yue4 nan2|Việt Nam;法国|fa3 guo2|Pháp;泰国|tai4 guo2|Thái Lan;英文|ying1 wen2|tiếng Anh;陈天中|chen2 tian1 zhong1|Trần Thiên Trung;安妮|an1 ni1|Annie;王一雪|wang2 yi1 xue3|Vương Nhất Tuyết;王一飞|wang2 yi1 fei1|Vương Nhất Phi;了|le5|rồi (trợ từ)`, `你叫什么名字？|Bạn tên là gì?|ni3 jiao4 shen2 me5 ming2 zi5
我是越南人，她是中国人。|Tôi là người Việt Nam, cô ấy là người Trung Quốc.|wo3 shi4 yue4 nan2 ren2 ta1 shi4 zhong1 guo2 ren2
这是谁？|Đây là ai?|zhe4 shi4 shei2
他是我姐姐的同学。|Anh ấy là bạn học của chị gái tôi.|ta1 shi4 wo3 jie3 jie5 de5 tong2 xue2
你的老师是哪国人？|Giáo viên của bạn là người nước nào?|ni3 de5 lao3 shi1 shi4 na3 guo2 ren2
我不是老师，我是学生。|Tôi không phải giáo viên, tôi là học sinh.|wo3 bu2 shi4 lao3 shi1 wo3 shi4 xue2 sheng5
你忙不忙？|Bạn có bận không?|ni3 mang2 bu5 mang2
我想学中文。|Tôi muốn học tiếng Trung.|wo3 xiang3 xue2 zhong1 wen2`, `Câu chữ 是|S + 是/不是 + N|Xác định danh tính hoặc phân loại, không dùng trước tính từ đơn thuần.|我是学生。|Tôi là học sinh.
的|Bổ nghĩa + 的 + danh từ|Sở hữu hoặc bổ nghĩa. Có thể bỏ 的 ở quan hệ gần gũi.|我的老师 / 我老师|Giáo viên của tôi.
Từ để hỏi|什么 / 谁 / 哪|Đặt từ nghi vấn tại vị trí thông tin cần hỏi; không thêm 吗.|你是哪国人？|Bạn là người nước nào?
Câu hỏi chính phản|是不是 / V + 不 + V|Không dùng cùng 吗 trong câu chính phản.|你是不是学生？|Bạn là học sinh không?
太…了|太 + Adj + 了|Cảm thán mức độ cao.|她太忙了！|Cô ấy bận quá!`, `F|我 ___ 越南人。|是|很|叫|是 xác định quốc tịch.
F|这是谁 ___ 老师？|的|吗|也|的 nối người sở hữu với danh từ.
F|你是 ___ 国人？|哪|谁|什么|哪国 hỏi quốc gia nào.
O|Bạn tên là gì?|你 叫 什么 名字|什么 vào vị trí thông tin cần hỏi.
O|Đây là giáo viên của tôi.|这 是 我 的 老师|的 sau 我.
O|Cô ấy không phải là người Trung Quốc.|她 不是 中国人|不是 trước danh từ xác định.
E|你是哪国人吗？~Bạn là người nước nào?|你是哪国人？|ni3 shi4 na3 guo2 ren2|Đã có 哪 nên không thêm 吗.
E|我是很忙。~Tôi rất bận.|我很忙。|wo3 hen3 mang2|Tính từ làm vị ngữ không cần 是.
T|Anh ấy là bạn trai của tôi.|他是我的男朋友。|ta1 shi4 wo3 de5 nan2 peng2 you5|的 biểu thị sở hữu.|他是我男朋友|ta1 shi4 wo3 nan2 peng2 you5
T|Cô ấy là ai?|她是谁？|ta1 shi4 shei2|谁 thay vị trí tân ngữ.
T|Bạn có phải sinh viên không?|你是学生吗？|ni3 shi4 xue2 sheng5 ma5|Thêm 吗 hoặc dùng 是不是.|你是不是学生|ni3 shi4 bu5 shi4 xue2 sheng5
T|Giáo viên bận quá!|老师太忙了！|lao3 shi1 tai4 mang2 le5|太 + tính từ + 了.`);
lesson('我有两个孩子 — Gia đình và số lượng',`哥哥|ge1 ge5|anh trai;老师|lao3 shi1|giáo viên;有|you3|có;没有|mei2 you3|không có, chưa;多少|duo1 shao5|bao nhiêu;多|duo1|nhiều;少|shao3|ít;个|ge4|cái, người;学生|xue2 sheng5|học sinh;呢|ne5|còn… thì sao, nhỉ;家|jia1|nhà, gia đình;口|kou3|miệng, lượng từ thành viên;爸爸|ba4 ba5|bố, ba;妈妈|ma1 ma5|mẹ, má;妹妹|mei4 mei5|em gái;弟弟|di4 di5|em trai;几|ji3|mấy;和|he2|và, cùng;孩子|hai2 zi5|con cái, trẻ em;儿子|er2 zi5|con trai;女儿|nv3 er2|con gái;今年|jin1 nian2|năm nay;岁|sui4|tuổi;零|ling2|không, số 0;二|er4|hai;两|liang3|hai (số lượng);三|san1|ba;四|si4|bốn;六|liu4|sáu;七|qi1|bảy;九|jiu3|chín;十|shi2|mười;百|bai3|trăm;千|qian1|nghìn;万|wan4|vạn, mười nghìn;本|ben3|quyển, cuốn;书|shu1|sách`, `我家有五口人。|Nhà tôi có năm người.|wo3 jia1 you3 wu3 kou3 ren2
我有两个哥哥，你呢？|Tôi có hai anh trai, còn bạn?|wo3 you3 liang3 ge5 ge1 ge5 ni3 ne5
你有没有妹妹？|Bạn có em gái không?|ni3 you3 mei2 you3 mei4 mei5
我没有姐姐。|Tôi không có chị gái.|wo3 mei2 you3 jie3 jie5
你家有几口人？|Nhà bạn có mấy người?|ni3 jia1 you3 ji3 kou3 ren2
你今年多大？|Năm nay bạn bao nhiêu tuổi?|ni3 jin1 nian2 duo1 da4
我今年二十一岁。|Năm nay tôi 21 tuổi.|wo3 jin1 nian2 er4 shi2 yi1 sui4
我有三本书。|Tôi có ba quyển sách.|wo3 you3 san1 ben3 shu1`, `Câu chữ 有|S + 有/没有 + N|Phủ định 有 bằng 没有, không dùng 不有.|我没有妹妹。|Tôi không có em gái.
Lượng từ|Số + lượng từ + N|个 thông dụng; 本 cho sách; 口 cho thành viên gia đình.|五口人|Năm người trong gia đình.
二 và 两|二: số đếm/thứ tự; 两 trước lượng từ|二十二 là 22; 两个人 là hai người.|我有两个哥哥。|Tôi có hai anh trai.
几 và 多少|几 + lượng từ + N; 多少 + (lượng từ) + N|几 thường hỏi số lượng nhỏ; 多少 hỏi tổng quát.|你家有几口人？|Nhà bạn có mấy người?
Tuổi và 呢|你今年多大？ / A…, B呢？|几岁 thường hỏi trẻ nhỏ. 呢 hỏi ngược.|我有两个哥哥，你呢？|Tôi có hai anh trai, còn bạn?
Biến điệu 一|yī; trước 1/2/3 → yì; trước 4 → yí|Khi đếm, thứ tự thường giữ thanh 1.|一本书 (yì běn shū)|Một quyển sách.`, `F|我 ___ 妹妹。（không có）|没有|不有|不是|有 phủ định bằng 没有.
F|我有两 ___ 书。|本|口|个|本 là lượng từ cho sách.
F|我家有五 ___ 人。|口|本|岁|口 dùng đếm thành viên gia đình.
O|Nhà tôi có năm người.|我家 有 五 口 人|Số + lượng từ + danh từ.
O|Bạn có em gái không?|你 有 没有 妹妹|有 + 没有 tạo câu chính phản.
O|Năm nay bạn bao nhiêu tuổi?|你 今年 多大|今年 đứng trước vị ngữ.|今年你多大
E|我不有姐姐。~Tôi không có chị gái.|我没有姐姐。|wo3 mei2 you3 jie3 jie5|Không dùng 不有.
E|我有两书。~Tôi có hai quyển sách.|我有两本书。|wo3 you3 liang3 ben3 shu1|Cần lượng từ 本.
T|Tôi có hai anh trai.|我有两个哥哥。|wo3 you3 liang3 ge4 ge1 ge5|两 trước 个.
T|Nhà bạn có mấy người?|你家有几口人？|ni3 jia1 you3 ji3 kou3 ren2|几 + 口 + 人.
T|Tôi 21 tuổi.|我二十一岁。|wo3 er4 shi2 yi1 sui4|Tuổi không cần lượng từ 个.|我今年二十一岁|wo3 jin1 nian2 er4 shi2 yi1 sui4
T|Tôi có ba quyển sách, còn bạn?|我有三本书，你呢？|wo3 you3 san1 ben3 shu1 ni3 ne5|呢 dùng hỏi ngược.`);
lesson('今天几月几号？ — Ngày tháng',`今天|jin1 tian1|hôm nay;明天|ming2 tian1|ngày mai;昨天|zuo2 tian1|hôm qua;号|hao4|ngày, số;月|yue4|tháng;星期|xing1 qi1|tuần, thứ;星期日|xing1 qi1 ri4|chủ nhật;星期天|xing1 qi1 tian1|chủ nhật;休息|xiu1 xi5|nghỉ ngơi;白天|bai2 tian1|ban ngày;周末|zhou1 mo4|cuối tuần;会|hui4|biết, có kỹ năng;做|zuo4|làm;做饭|zuo4 fan4|nấu cơm;面条儿|mian4 tiao2 r5|mì sợi;饺子|jiao3 zi5|sủi cảo;一些|yi4 xie1|một ít, một vài;菜|cai4|món ăn, rau;米饭|mi3 fan4|cơm;馒头|man2 tou5|màn thầu;鸡蛋|ji1 dan4|trứng gà;汤|tang1|canh, súp;茶|cha2|trà, chè;咖啡|ka1 fei1|cà phê;可乐|ke3 le4|coca cola;啤酒|pi2 jiu3|bia;上班|shang4 ban1|đi làm;下班|xia4 ban1|tan làm;新|xin1|mới;电脑|dian4 nao3|máy tính;台|tai2|chiếc (lượng từ máy móc);真|zhen1|thật, thực sự;好看|hao3 kan4|đẹp;喜欢|xi3 huan5|thích;它|ta1|nó;年|nian2|năm;说|shuo1|nói;吃|chi1|ăn;喝|he1|uống`, `今天几月几号？|Hôm nay ngày mấy tháng mấy?|jin1 tian1 ji3 yue4 ji3 hao4
今天是十二月二十三号。|Hôm nay là ngày 23 tháng 12.|jin1 tian1 shi4 shi2 er4 yue4 er4 shi2 san1 hao4
明天星期几？|Ngày mai thứ mấy?|ming2 tian1 xing1 qi1 ji3
我星期天休息。|Tôi nghỉ vào chủ nhật.|wo3 xing1 qi1 tian1 xiu1 xi5
你会不会做饭？|Bạn biết nấu cơm không?|ni3 hui4 bu5 hui4 zuo4 fan4
我会说英文，也会说中文。|Tôi biết nói tiếng Anh, cũng biết nói tiếng Trung.|wo3 hui4 shuo1 ying1 wen2 ye3 hui4 shuo1 zhong1 wen2
我喜欢喝咖啡，不喜欢喝茶。|Tôi thích uống cà phê, không thích uống trà.|wo3 xi3 huan5 he1 ka1 fei1 bu4 xi3 huan5 he1 cha2
这台电脑真好看！|Chiếc máy tính này đẹp thật!|zhe4 tai2 dian4 nao3 zhen1 hao3 kan4`, `Thời gian|年 → 月 → 号/日 → 星期|Từ đơn vị lớn đến nhỏ.|十二月二十三号|Ngày 23 tháng 12.
Hỏi ngày/thứ|几月几号？ / 星期几？|星期一 là thứ hai; 星期天/星期日 là chủ nhật.|明天星期几？|Ngày mai thứ mấy?
会|S + 会/不会 + V + O|Kỹ năng có được qua học tập.|我会做饭。|Tôi biết nấu cơm.
Chính phản|V + 不 + V; 有 + 没 + 有|Không thêm 吗 vào câu chính phản.|你会不会做饭？|Bạn biết nấu cơm không?
Thời gian trong câu|(Thời gian) + S + (thời gian) + V|Đặt trước động từ, trước hoặc sau chủ ngữ.|我星期天休息。|Tôi nghỉ vào chủ nhật.`, `F|今天 ___ 月几号？|几|谁|多少岁|几月几号 dùng hỏi ngày tháng.
F|我 ___ 做饭。（biết nấu）|会|是|有|会 trước động từ kỹ năng.
F|今天星期 ___？|几|吗|号|星期几 hỏi thứ mấy.
O|Ngày mai thứ mấy?|明天 星期 几|Thời gian trước, từ hỏi thay số thứ.
O|Tôi nghỉ vào chủ nhật.|我 星期天 休息|Thời gian đứng trước động từ.|星期天我休息
O|Bạn có biết nói tiếng Trung không?|你 会 不会 说 中文|Chính phản 会不会 trước 说.
E|今天二十三号十二月。~Hôm nay ngày 23 tháng 12.|今天十二月二十三号。|jin1 tian1 shi2 er4 yue4 er4 shi2 san1 hao4|Tháng trước ngày.|今天是十二月二十三号|jin1 tian1 shi4 shi2 er4 yue4 er4 shi2 san1 hao4
E|你会不会做饭吗？~Bạn biết nấu cơm không?|你会不会做饭？|ni3 hui4 bu5 hui4 zuo4 fan4|Không dùng 吗 với chính phản.|你会做饭吗|ni3 hui4 zuo4 fan4 ma5
T|Tôi biết nói tiếng Anh.|我会说英文。|wo3 hui4 shuo1 ying1 wen2|会 + động từ.
T|Hôm nay thứ mấy?|今天星期几？|jin1 tian1 xing1 qi1 ji3|Hỏi thứ bằng 星期几.|今天是星期几|jin1 tian1 shi4 xing1 qi1 ji3
T|Ngày mai tôi đi làm.|我明天上班。|wo3 ming2 tian1 shang4 ban1|Thời gian trước động từ.|明天我上班|ming2 tian1 wo3 shang4 ban1
T|Tôi không biết nấu cơm.|我不会做饭。|wo3 bu2 hui4 zuo4 fan4|Phủ định 会 bằng 不会.`);
lesson('你的手机号是多少？ — Điện thoại',`手机|shou3 ji1|điện thoại di động;手机号|shou3 ji1 hao4|số điện thoại di động;电话|dian4 hua4|điện thoại, cuộc gọi;去|qu4|đi;哪儿|na3 r5|ở đâu, đâu;公司|gong1 si1|công ty;超市|chao1 shi4|siêu thị;想|xiang3|muốn, nhớ, nghĩ;买|mai3|mua;卖|mai4|bán;东西|dong1 xi5|đồ vật, đồ đạc;牛奶|niu2 nai3|sữa bò, sữa;奶茶|nai3 cha2|trà sữa;吃|chi1|ăn;喝|he1|uống;晚饭|wan3 fan4|bữa tối;早饭|zao3 fan4|bữa sáng;包子|bao1 zi5|bánh bao;那边|na4 bian5|bên kia;非常|fei1 chang2|rất, vô cùng;怎么|zen3 me5|thế nào, làm sao;坐|zuo4|ngồi, đi bằng;出租车|chu1 zu1 che1|taxi`, `你的手机号是多少？|Số điện thoại của bạn là bao nhiêu?|ni3 de5 shou3 ji1 hao4 shi4 duo1 shao5
我想喝奶茶。|Tôi muốn uống trà sữa.|wo3 xiang3 he1 nai3 cha2
你想吃什么？|Bạn muốn ăn gì?|ni3 xiang3 chi1 shen2 me5
我去超市买牛奶。|Tôi đi siêu thị mua sữa.|wo3 qu4 chao1 shi4 mai3 niu2 nai3
你怎么去公司？|Bạn đi đến công ty bằng cách nào?|ni3 zen3 me5 qu4 gong1 si1
我坐出租车去公司。|Tôi đi taxi đến công ty.|wo3 zuo4 chu1 zu1 che1 qu4 gong1 si1
我非常喜欢吃包子。|Tôi rất thích ăn bánh bao.|wo3 fei1 chang2 xi3 huan5 chi1 bao1 zi5
你去哪儿？我去超市。|Bạn đi đâu? Tôi đi siêu thị.|ni3 qu4 na3 r5 wo3 qu4 chao1 shi4`, `Đọc số điện thoại|Đọc từng chữ số|一 thường đọc yāo khi đọc số điện thoại.|0912: líng jiǔ yāo èr|0912.
想|S + 想 + V + O|Diễn tả mong muốn, dự định.|我想喝咖啡。|Tôi muốn uống cà phê.
Câu liên động mục đích|S + 去 + nơi + V + O|Động từ thứ hai nêu mục đích đi.|我去超市买东西。|Tôi đi siêu thị mua đồ.
Câu liên động phương thức|S + 坐 + phương tiện + 去 + nơi|Cách thức đi trước hành động đi.|我坐出租车去公司。|Tôi đi taxi đến công ty.
怎么|S + 怎么 + V？|Hỏi cách thức hoặc nguyên nhân.|你怎么去公司？|Bạn đi đến công ty bằng cách nào?`, `F|我 ___ 喝奶茶。（muốn）|想|有|是|想 + hành động mong muốn.
F|你 ___ 去公司？（bằng cách nào）|怎么|什么|谁|怎么 đứng trước động từ hỏi cách thức.
F|我去超市 ___ 牛奶。（mua）|买|怎么|吗|Hành động mua nêu mục đích đi.
O|Tôi muốn đi siêu thị mua đồ.|我 想 去 超市 买 东西|想 trước 去, sau địa điểm là mục đích mua.
O|Tôi đi taxi đến công ty.|我 坐 出租车 去 公司|Phương thức di chuyển trước 去.
O|Bạn đi đâu?|你 去 哪儿|哪儿 thay vị trí địa điểm.
E|我买牛奶去超市。~Tôi đến siêu thị để mua sữa.|我去超市买牛奶。|wo3 qu4 chao1 shi4 mai3 niu2 nai3|Đi địa điểm trước, mục đích sau.
E|你去怎么公司？~Bạn đến công ty bằng cách nào?|你怎么去公司？|ni3 zen3 me5 qu4 gong1 si1|怎么 đứng trước 去.
T|Tôi muốn ăn bánh bao.|我想吃包子。|wo3 xiang3 chi1 bao1 zi5|想 + 吃 + đồ ăn.
T|Bạn muốn uống gì?|你想喝什么？|ni3 xiang3 he1 shen2 me5|什么 vào vị trí tân ngữ.
T|Số điện thoại bạn là bao nhiêu?|你的手机号是多少？|ni3 de5 shou3 ji1 hao4 shi4 duo1 shao5|多少 hỏi con số.
T|Tôi đi siêu thị mua trà sữa.|我去超市买奶茶。|wo3 qu4 chao1 shi4 mai3 nai3 cha2|去 + địa điểm + mục đích.`);
lesson('现在几点？ — Giờ giấc',`现在|xian4 zai4|bây giờ, hiện tại;学校|xue2 xiao4|trường học;点|dian3|giờ, điểm;分|fen1|phút;早上|zao3 shang5|buổi sáng;上午|shang4 wu3|buổi sáng, trước trưa;中午|zhong1 wu3|buổi trưa;下午|xia4 wu3|buổi chiều;晚上|wan3 shang5|buổi tối;起床|qi3 chuang2|thức dậy;上课|shang4 ke4|lên lớp;下课|xia4 ke4|tan học, hết tiết;见|jian4|gặp, thấy;中文班|zhong1 wen2 ban1|lớp tiếng Trung;课|ke4|bài học, tiết học;吧|ba5|nhé, đi;电影院|dian4 ying3 yuan4|rạp chiếu phim;看电影|kan4 dian4 ying3|xem phim;看|kan4|xem, nhìn;事|shi4|việc, chuyện;半|ban4|một nửa;在|zai4|ở, đang;里|li3|bên trong, trong;医院|yi1 yuan4|bệnh viện;店|dian4|cửa hàng;菜|cai4|món ăn, rau;后|hou4|sau, phía sau;每天|mei3 tian1|mỗi ngày;睡觉|shui4 jiao4|ngủ`, `现在几点了？|Bây giờ mấy giờ rồi?|xian4 zai4 ji3 dian3 le5
现在是下午两点半。|Bây giờ là hai giờ rưỡi chiều.|xian4 zai4 shi4 xia4 wu3 liang3 dian3 ban4
我每天早上七点起床。|Tôi thức dậy lúc 7 giờ sáng mỗi ngày.|wo3 mei3 tian1 zao3 shang5 qi1 dian3 qi3 chuang2
我们上午八点上课。|Chúng tôi lên lớp lúc 8 giờ sáng.|wo3 men5 shang4 wu3 ba1 dian3 shang4 ke4
你几点下课？|Bạn tan học (hết tiết) lúc mấy giờ?|ni3 ji3 dian3 xia4 ke4
我们晚上七点去电影院看电影吧。|Tối 7 giờ chúng ta đi rạp xem phim nhé.|wo3 men5 wan3 shang5 qi1 dian3 qu4 dian4 ying3 yuan4 kan4 dian4 ying3 ba5
我明天下午还有课呢。|Chiều mai tôi vẫn còn tiết học đấy.|wo3 ming2 tian1 xia4 wu3 hai2 you3 ke4 ne5
我在医院工作。|Tôi làm việc ở bệnh viện.|wo3 zai4 yi1 yuan4 gong1 zuo4`, `Giờ và phút|Số + 点 + số + 分; 半 = 30 phút|两点 là 2 giờ; dưới 10 phút thường nói 零.|八点零五分 / 两点半|8 giờ 05 / 2 giờ 30.
Buổi trong ngày|上午/中午/下午/晚上 + giờ|Buổi trước giờ cụ thể.|下午三点|3 giờ chiều.
Vị trí của thời gian|S + thời gian + V + O|Thời gian trước động từ hoặc đầu câu.|我早上七点起床。|Tôi dậy lúc 7 giờ sáng.
吧|Câu đề nghị + 吧|Làm lời đề nghị nhẹ nhàng.|我们下午三点见吧。|Gặp nhau lúc 3 giờ chiều nhé.
呢|… + 呢|Nhấn mạnh tình huống hoặc hỏi ngược.|我明天还有课呢。|Ngày mai tôi còn tiết học đấy.
在 chỉ nơi chốn|S + thời gian + 在 + nơi + V + O|Thời gian đứng trước nơi chốn.|我晚上在家学习。|Tối tôi học ở nhà.`, `F|下午 ___ 点半。（2h30 chiều）|两|二十|三个|Hai giờ nói 两点.
F|我们下午三点见 ___！（nhé）|吧|的|个|吧 dùng đề nghị.
F|现在八点 ___ 五分。|零|半|号|Phút dưới 10 thêm 零.
O|Tôi thức dậy lúc 7 giờ sáng.|我 早上 七点 起床|Buổi + giờ đứng trước động từ.|早上七点我起床
O|Chúng tôi lên lớp lúc 8 giờ sáng.|我们 上午 八点 上课|Chủ ngữ + thời gian + hành động.|上午八点我们上课
O|Chúng ta gặp nhau lúc 3 giờ chiều nhé.|我们 下午 三点 见 吧|吧 cuối câu.|下午三点我们见吧
E|我起床早上七点。~Tôi thức dậy lúc 7 giờ sáng.|我早上七点起床。|wo3 zao3 shang5 qi1 dian3 qi3 chuang2|Thời gian không đặt sau động từ kiểu tiếng Việt.|早上七点我起床|zao3 shang5 qi1 dian3 wo3 qi3 chuang2
E|两点半下午。~2 giờ rưỡi chiều.|下午两点半。|xia4 wu3 liang3 dian3 ban4|Buổi trước giờ.
T|Bây giờ mấy giờ rồi?|现在几点了？|xian4 zai4 ji3 dian3 le5|几点 hỏi giờ.
T|Tôi tan học lúc 4 giờ chiều.|我下午四点下课。|wo3 xia4 wu3 si4 dian3 xia4 ke4|Thời gian trước 下课.|下午四点我下课|xia4 wu3 si4 dian3 wo3 xia4 ke4
T|Ngày mai chúng ta đi xem phim nhé.|我们明天去看电影吧。|wo3 men5 ming2 tian1 qu4 kan4 dian4 ying3 ba5|明天 trước 去; 吧 đề nghị.|明天我们去看电影吧|ming2 tian1 wo3 men5 qu4 kan4 dian4 ying3 ba5
T|Tối nay tôi còn có tiết học đấy.|我今天晚上还有课呢。|wo3 jin1 tian1 wan3 shang5 hai2 you3 ke4 ne5|还 trước 有, 呢 cuối câu.|今天晚上我还有课呢|jin1 tian1 wan3 shang5 wo3 hai2 you3 ke4 ne5`);
lesson('我爸爸在医院工作 — Nơi chốn',`房间|fang2 jian1|phòng, căn phòng;外|wai4|ngoài, bên ngoài;只|zhi1|con (lượng từ động vật);小|xiao3|nhỏ;猫|mao1|mèo;没|mei2|chưa, không;看见|kan4 jian4|nhìn thấy;桌子|zhuo1 zi5|bàn, cái bàn;下|xia4|dưới, phía dưới;漂亮|piao4 liang5|đẹp, xinh đẹp;在|zai4|ở, đang;学校|xue2 xiao4|trường học;书店|shu1 dian4|hiệu sách;前|qian2|trước, phía trước;能|neng2|có thể;到|dao4|đến;午饭|wu3 fan4|bữa trưa;饭|fan4|cơm, bữa ăn;病人|bing4 ren2|bệnh nhân;多|duo1|nhiều;医生|yi1 sheng1|bác sĩ;工作|gong1 zuo4|công việc, làm việc;上|shang4|trên, phía trên;狗|gou3|chó;来|lai2|đến`, `我爸爸在医院工作。|Bố tôi làm việc ở bệnh viện.|wo3 ba4 ba5 zai4 yi1 yuan4 gong1 zuo4
我的妈妈是老师，她在学校工作。|Mẹ tôi là giáo viên, bà làm việc ở trường.|wo3 de5 ma1 ma5 shi4 lao3 shi1 ta1 zai4 xue2 xiao4 gong1 zuo4
这只小猫在桌子下。|Con mèo nhỏ này ở dưới bàn.|zhe4 zhi1 xiao3 mao1 zai4 zhuo1 zi5 xia4
房间里有一只小狗。|Trong phòng có một con chó nhỏ.|fang2 jian1 li3 you3 yi4 zhi1 xiao3 gou3
我在书店买书。|Tôi mua sách ở hiệu sách.|wo3 zai4 shu1 dian4 mai3 shu1
你今天能来吗？|Hôm nay bạn có thể đến không?|ni3 jin1 tian1 neng2 lai2 ma5
我们中午十二点吃午饭。|Chúng tôi ăn trưa lúc 12 giờ.|wo3 men5 zhong1 wu3 shi2 er4 dian3 chi1 wu3 fan4
医院有很多病人。|Bệnh viện có nhiều bệnh nhân.|yi1 yuan4 you3 hen3 duo1 bing4 ren2`, `Phương vị từ|N + 上/下/里/外/前/后|Danh từ đứng trước phương vị từ.|桌子下|Dưới bàn.
在 chỉ vị trí|S + 在 + địa điểm + (V + O)|Chỉ vị trí của người/vật hoặc nơi diễn ra hành động.|我爸爸在医院工作。|Bố tôi làm việc ở bệnh viện.
能|S + 能/不能 + V|Khả năng thực tế hoặc điều kiện thực hiện.|你今天能来吗？|Hôm nay bạn có thể đến không?
也 và 都|S + 也/都 + V/Adj|也 = cũng; 都 = đều.|我们都学中文。|Chúng tôi đều học tiếng Trung.
没 + V|S + 没(有) + V + O|Hành động không hoặc chưa xảy ra.|我没看见他。|Tôi không nhìn thấy anh ấy.`, `F|猫在桌子 ___。（dưới bàn）|下|前|外|Phương vị từ sau 桌子.
F|我妈妈 ___ 学校工作。|在|有|是|在 + địa điểm + hành động.
F|你今天 ___ 来吗？（có thể đến）|能|是|有|能 biểu thị khả năng thực tế.
O|Bố tôi làm việc ở bệnh viện.|我爸爸 在 医院 工作|在 + nơi đứng trước 工作.
O|Con mèo ở trong phòng.|小猫 在 房间 里|房间里 là trong phòng.
O|Hôm nay tôi không thể đến trường.|我 今天 不能 到 学校|不能 trước động từ; thời gian trước vị ngữ.|今天我不能到学校
E|猫在下桌子。~Mèo ở dưới bàn.|猫在桌子下。|mao1 zai4 zhuo1 zi5 xia4|Phương vị từ sau danh từ.
E|我学习在学校。~Tôi học ở trường.|我在学校学习。|wo3 zai4 xue2 xiao4 xue2 xi2|在 + địa điểm trước hành động.
T|Bác sĩ làm việc ở bệnh viện.|医生在医院工作。|yi1 sheng1 zai4 yi1 yuan4 gong1 zuo4|S + 在 + địa điểm + V.
T|Tôi không nhìn thấy anh ấy.|我没看见他。|wo3 mei2 kan4 jian4 ta1|没 phủ định hành động đã xảy ra.|我没有看见他|wo3 mei2 you3 kan4 jian4 ta1
T|Trong phòng có một con mèo.|房间里有一只猫。|fang2 jian1 li3 you3 yi4 zhi1 mao1|Nơi chốn + 有 + vật.
T|Hôm nay bạn có thể đến không?|你今天能来吗？|ni3 jin1 tian1 neng2 lai2 ma5|能 + V + 吗.|今天你能来吗|jin1 tian1 ni3 neng2 lai2 ma5`);
lesson('我明天上午在学校学习 — Trật tự câu',`前边|qian2 bian5|phía trước;边|bian1|bên, phía;家|jia1|nhà, gia đình, lượng từ cửa hàng;那个|na4 ge5|cái kia, cái đó;外边|wai4 bian5|bên ngoài;椅子|yi3 zi5|ghế;上|shang4|trên, phía trên;本|ben3|quyển, cuốn;书|shu1|sách;那|na4|kia, đó;学习|xue2 xi2|học tập;做|zuo4|làm;白天|bai2 tian1|ban ngày;读书|du2 shu1|đọc sách, đi học;和|he2|và, cùng;朋友|peng2 you5|bạn, bạn bè;唱|chang4|hát;歌|ge1|bài hát;唱歌|chang4 ge1|hát;好听|hao3 ting1|nghe hay;电视|dian4 shi4|tivi;狗|gou3|chó;玩|wan2|chơi;但是|dan4 shi4|nhưng;希望|xi1 wang4|hy vọng;商店|shang1 dian4|cửa hàng;把|ba3|cái (lượng từ ghế)`, `我明天上午在学校学习中文。|Sáng mai tôi học tiếng Trung ở trường.|wo3 ming2 tian1 shang4 wu3 zai4 xue2 xiao4 xue2 xi2 zhong1 wen2
我今天晚上在家看书。|Tối nay tôi đọc sách ở nhà.|wo3 jin1 tian1 wan3 shang5 zai4 jia1 kan4 shu1
学校前边有一家商店。|Phía trước trường có một cửa hàng.|xue2 xiao4 qian2 bian5 you3 yi4 jia1 shang1 dian4
桌子上有两本书。|Trên bàn có hai quyển sách.|zhuo1 zi5 shang4 you3 liang3 ben3 shu1
电影院前边是一家超市。|Phía trước rạp chiếu phim là một siêu thị.|dian4 ying3 yuan4 qian2 bian5 shi4 yi4 jia1 chao1 shi4
我和朋友去外边玩。|Tôi cùng bạn ra ngoài chơi.|wo3 he2 peng2 you5 qu4 wai4 bian5 wan2
我的哥哥喜欢唱歌，但是唱歌不好听。|Anh tôi thích hát nhưng hát không hay.|wo3 de5 ge1 ge5 xi3 huan5 chang4 ge1 dan4 shi4 chang4 ge1 bu4 hao3 ting1
我每天在家学习。|Tôi học ở nhà mỗi ngày.|wo3 mei3 tian1 zai4 jia1 xue2 xi2`, `Tồn hiện 有|Nơi chốn + 有 + cụm danh từ|Thông báo nơi đó có người hoặc vật.|桌子上有一本书。|Trên bàn có một quyển sách.
Tồn hiện 是|Nơi chốn + 是 + N|Xác định thứ ở vị trí đó là gì.|电影院前边是一家超市。|Phía trước rạp là một siêu thị.
有 và 在|Nơi + 有 + vật; vật + 在 + nơi|有 nói sự tồn tại; 在 chỉ vị trí vật.|我的书在桌子上。|Sách tôi ở trên bàn.
Trật tự câu|S + thời gian + 在 + nơi + V + O|Thời gian trước địa điểm, địa điểm trước hành động.|我明天上午在学校学习。|Sáng mai tôi học ở trường.
和 / 但是|A 和 B; mệnh đề + 但是 + mệnh đề|和 nối danh từ/cùng ai; 但是 biểu thị tương phản.|我喜欢唱歌，但是唱歌不好听。|Tôi thích hát nhưng hát không hay.`, `F|桌子上 ___ 一本书。|有|在|想|有 biểu thị tồn tại.
F|我的书 ___ 桌子上。|在|有|会|在 xác định vị trí vật.
F|我喜欢唱歌，___ 唱歌不好听。|但是|和|的|但是 nối hai mệnh đề tương phản.
O|Sáng mai tôi học tiếng Trung ở trường.|我 明天上午 在学校 学习 中文|Thời gian trước địa điểm.|明天上午我在学校学习中文
O|Phía trước trường có một cửa hàng.|学校前边 有 一家 商店|Nơi + 有 + số lượng + vật.
O|Tôi và bạn đi ra ngoài chơi.|我 和 朋友 去 外边 玩|和 nối hai người, sau 去 + nơi là mục đích.
E|我在学校明天上午学习。~Sáng mai tôi học ở trường.|我明天上午在学校学习。|wo3 ming2 tian1 shang4 wu3 zai4 xue2 xiao4 xue2 xi2|Thời gian trước nơi chốn.|明天上午我在学校学习|ming2 tian1 shang4 wu3 wo3 zai4 xue2 xiao4 xue2 xi2
E|桌子下在一只猫。~Dưới bàn có một con mèo.|桌子下有一只猫。|zhuo1 zi5 xia4 you3 yi4 zhi1 mao1|Thông báo vật tồn tại dùng 有.
T|Sách của tôi ở trên bàn.|我的书在桌子上。|wo3 de5 shu1 zai4 zhuo1 zi5 shang4|Vật xác định + 在 + nơi.
T|Tối nay tôi học ở nhà.|我今天晚上在家学习。|wo3 jin1 tian1 wan3 shang5 zai4 jia1 xue2 xi2|S + thời gian + nơi + V.|今天晚上我在家学习|jin1 tian1 wan3 shang5 wo3 zai4 jia1 xue2 xi2
T|Trên ghế có hai quyển sách.|椅子上有两本书。|yi3 zi5 shang4 you3 liang3 ben3 shu1|Nơi + 有 + lượng từ + vật.
T|Tôi thích hát nhưng hát không hay.|我喜欢唱歌，但是唱歌不好听。|wo3 xi3 huan5 chang4 ge1 dan4 shi4 chang4 ge1 bu4 hao3 ting1|但是 nối ý đối lập.`);
lesson('这儿的苹果真便宜 — Mua sắm',`杯子|bei1 zi5|cốc, ly;售货员|shou4 huo4 yuan2|nhân viên bán hàng;这边|zhe4 bian5|bên này;那边|na4 bian5|bên kia;这些|zhe4 xie1|những cái này;那些|na4 xie1|những cái kia;块|kuai4|tệ (khẩu ngữ), miếng;这儿|zhe4 r5|ở đây, chỗ này;水果|shui3 guo3|hoa quả, trái cây;少|shao3|ít;斤|jin1|cân Trung Quốc (500 gram);苹果|ping2 guo3|quả táo, táo;便宜|pian2 yi5|rẻ;商店|shang1 dian4|cửa hàng;衣服|yi1 fu5|quần áo;见|jian4|gặp, thấy;元|yuan2|tệ (tiền);怎么样|zen3 me5 yang4|thế nào;贵|gui4|đắt;穿|chuan1|mặc;女|nv3|nữ;男|nan2|nam;那儿|na4 r5|ở kia;公斤|gong1 jin1|kilogram, kg;件|jian4|cái, bộ (lượng từ quần áo);角|jiao3|hào;毛|mao2|hào (khẩu ngữ);钱|qian2|tiền`, `这儿的苹果真便宜！|Táo ở đây rẻ thật!|zhe4 r5 de5 ping2 guo3 zhen1 pian2 yi5
这件衣服多少钱？|Bộ quần áo này bao nhiêu tiền?|zhe4 jian4 yi1 fu5 duo1 shao5 qian2
这件衣服五十块。|Bộ quần áo này 50 tệ.|zhe4 jian4 yi1 fu5 wu3 shi2 kuai4
那件衣服太贵了！|Bộ quần áo kia đắt quá!|na4 jian4 yi1 fu5 tai4 gui4 le5
苹果多少钱一斤？|Táo bao nhiêu tiền một cân (500 gram)?|ping2 guo3 duo1 shao5 qian2 yi4 jin1
这本书怎么样？|Quyển sách này thế nào?|zhe4 ben3 shu1 zen3 me5 yang4
这些书是谁的？|Những quyển sách này là của ai?|zhe4 xie1 shu1 shi4 shei2 de5
我的房间不太大。|Phòng tôi không lớn lắm.|wo3 de5 fang2 jian1 bu2 tai4 da4`, `Tiền|元/角/分 (viết); 块/毛/分 (nói)|1 tệ = 10 hào; 一斤 = 500g, 一公斤 = 1kg.|三块五一斤|3,5 tệ mỗi cân 500g.
Hỏi giá|N + 多少钱？|Vật đứng trước 多少钱.|这件衣服多少钱？|Bộ này bao nhiêu tiền?
怎么样|S + 怎么样？|Hỏi nhận xét/tình trạng; 怎么 + V hỏi cách thức.|这本书怎么样？|Quyển sách này thế nào?
很 / 真 / 太…了|很 + Adj; 真 + Adj; 太 + Adj + 了|Miêu tả, cảm thán hoặc mức độ cao; 不太 = không lắm.|这件衣服太贵了！|Bộ quần áo này đắt quá!
Chỉ định|这/那 + lượng từ + N; 这些/那些 + N|Dùng lượng từ phù hợp, 些 cho số nhiều.|这些书 / 那件衣服|Những quyển sách này / Bộ quần áo kia.`, `F|这 ___ 衣服多少钱？|件|本|口|件 lượng từ quần áo.
F|这本书 ___？（thế nào）|怎么样|怎么|哪儿|怎么样 hỏi nhận xét.
F|苹果三块五 ___。（mỗi cân 500g）|一斤|两点|一个人|一斤 = 500g.
O|Những quyển sách này là của ai?|这些 书 是 谁 的|谁的 hỏi sở hữu.
O|Bộ quần áo này đắt quá!|这件 衣服 太 贵 了|太 + tính từ + 了.
O|Táo bao nhiêu tiền một cân?|苹果 多少 钱 一斤|多少钱 là bao nhiêu tiền.
E|这本衣服很贵。~Bộ quần áo này đắt.|这件衣服很贵。|zhe4 jian4 yi1 fu5 hen3 gui4|件 chỉ quần áo, 本 chỉ sách.
E|这本书怎么？~Quyển sách này thế nào?|这本书怎么样？|zhe4 ben3 shu1 zen3 me5 yang4|Dùng 怎么样 hỏi đánh giá.
T|Bộ quần áo kia rẻ thật!|那件衣服真便宜！|na4 jian4 yi1 fu5 zhen1 pian2 yi5|真 trước tính từ.
T|Bộ quần áo này 50 tệ.|这件衣服五十块。|zhe4 jian4 yi1 fu5 wu3 shi2 kuai4|Giá có thể đặt trực tiếp sau vật.|这件衣服五十元|zhe4 jian4 yi1 fu5 wu3 shi2 yuan2
T|Phòng của tôi không lớn lắm.|我的房间不太大。|wo3 de5 fang2 jian1 bu2 tai4 da4|不太 + tính từ.|我房间不太大|wo3 fang2 jian1 bu2 tai4 da4
T|Quyển sách này bao nhiêu tiền?|这本书多少钱？|zhe4 ben3 shu1 duo1 shao5 qian2|Lượng từ 本 và 多少钱.`);
lesson('我读大学呢 — Đang học',`时候|shi2 hou5|lúc, khi;饭店|fan4 dian4|nhà hàng, khách sạn;酒店|jiu3 dian4|khách sạn;饭馆|fan4 guan3|nhà hàng, quán ăn;知道|zhi1 dao5|biết thông tin;正在|zheng4 zai4|đang;找|zhao3|tìm, trả tiền thừa;开车|kai1 che1|lái xe;车|che1|xe;汽车|qi4 che1|ô tô, xe hơi;出租车|chu1 zu1 che1|taxi;公共汽车|gong1 gong4 qi4 che1|xe buýt;公交车|gong1 jiao1 che1|xe buýt;自行车|zi4 xing2 che1|xe đạp;摩托车|mo2 tuo1 che1|xe máy;飞机|fei1 ji1|máy bay;火车|huo3 che1|tàu hỏa;电动车|dian4 dong4 che1|xe điện;骑|qi2|cưỡi, đi xe đạp/xe máy;在|zai4|đang, ở;读|du2|đọc, học;大学|da4 xue2|đại học;高中|gao1 zhong1|THPT, cấp ba;初中|chu1 zhong1|THCS, cấp hai;小学|xiao3 xue2|tiểu học, cấp một;大学生|da4 xue2 sheng1|sinh viên;高中生|gao1 zhong1 sheng1|học sinh THPT;初中生|chu1 zhong1 sheng1|học sinh THCS;小学生|xiao3 xue2 sheng1|học sinh tiểu học;学|xue2|học;学医|xue2 yi1|học y;医学|yi1 xue2|y học;起床|qi3 chuang2|thức dậy;睡觉|shui4 jiao4|ngủ;睡|shui4|ngủ;那里|na4 li3|ở đó;哪里|na3 li3|ở đâu;昨天|zuo2 tian1|hôm qua;问|wen4|hỏi;对|dui4|đối với, với, đúng;说|shuo1|nói;要|yao4|muốn, cần, định, sẽ;小朋友|xiao3 peng2 you5|trẻ em, bạn nhỏ;有空|you3 kong4|rảnh;送|song4|đưa, tiễn, tặng;然后|ran2 hou4|sau đó;帮|bang1|giúp đỡ;开会|kai1 hui4|họp;图书馆|tu2 shu1 guan3|thư viện;难|nan2|khó;生活|sheng1 huo2|cuộc sống;身体|shen1 ti3|cơ thể, sức khỏe;地方|di4 fang5|nơi, địa điểm;回家|hui2 jia1|về nhà`, `我读大学呢。|Tôi đang học đại học.|wo3 du2 da4 xue2 ne5
你什么时候回家？|Khi nào bạn về nhà?|ni3 shen2 me5 shi2 hou5 hui2 jia1
我吃饭的时候不看手机。|Khi ăn cơm tôi không xem điện thoại.|wo3 chi1 fan4 de5 shi2 hou5 bu2 kan4 shou3 ji1
有时候我在学校学习，有时候我在图书馆学习。|Có lúc tôi học ở trường, có lúc học ở thư viện.|you3 shi2 hou5 wo3 zai4 xue2 xiao4 xue2 xi2 you3 shi2 hou5 wo3 zai4 tu2 shu1 guan3 xue2 xi2
我们正在上课呢。|Chúng tôi đang lên lớp.|wo3 men5 zheng4 zai4 shang4 ke4 ne5
我每天骑摩托车去学校。|Tôi đi xe máy đến trường mỗi ngày.|wo3 mei3 tian1 qi2 mo2 tuo1 che1 qu4 xue2 xiao4
我想去中国，我明天要去。|Tôi muốn đi Trung Quốc, ngày mai tôi định đi.|wo3 xiang3 qu4 zhong1 guo2 wo3 ming2 tian1 yao4 qu4
他对我说，他今天没有空。|Anh ấy nói với tôi hôm nay anh ấy không rảnh.|ta1 dui4 wo3 shuo1 ta1 jin1 tian1 mei2 you3 kong4`, `时候|什么时候 / 有时候 / …的时候|Khi nào; đôi khi; lúc hành động diễn ra.|我吃饭的时候不看手机。|Khi ăn cơm tôi không xem điện thoại.
Đang làm|S + 在/正在 + V + O + (呢)|Hành động đang xảy ra; phủ định 没在 + V.|我正在看电视。|Tôi đang xem tivi.
想 và 要|S + 想/要 + V|想 là mong muốn; 要 thường thể hiện dự định rõ hơn hoặc cần.|我要去超市。|Tôi định đi siêu thị.
认识 / 知道 / 会|Quen biết / biết thông tin / biết kỹ năng|Chọn theo loại kiến thức.|我认识他，也知道他的名字。|Tôi quen anh ấy và biết tên anh ấy.
对…说|S + 对 + người + 说 + nội dung|Nói với ai đó.|他对我说：“你好！”|Anh ấy nói với tôi: Xin chào!
Phương tiện|坐 + phương tiện; 骑 + xe máy/xe đạp; 开 + ô tô|Chọn động từ theo cách di chuyển.|我骑摩托车去学校。|Tôi đi xe máy tới trường.`, `F|我们 ___ 上课呢。|正在|知道|是|正在 chỉ hành động đang diễn ra.
F|你 ___ 回家？（khi nào）|什么时候|哪里|怎么样|什么时候 hỏi thời điểm.
F|我 ___ 摩托车去学校。|骑|坐|说|骑 dùng với xe máy/xe đạp.
O|Khi ăn cơm tôi không xem điện thoại.|我 吃饭 的时候 不 看 手机|Cụm …的时候 đứng trước hành động chính.
O|Tôi đang học tiếng Trung.|我 正在 学习 中文|正在 + V + O.
O|Anh ấy nói với tôi rằng hôm nay anh ấy bận.|他 对 我 说 他 今天 很忙|对 + đối tượng nghe trước 说.
E|我看正在电视。~Tôi đang xem tivi.|我正在看电视。|wo3 zheng4 zai4 kan4 dian4 shi4|正在 trước hành động.
E|你回家什么时候？~Khi nào bạn về nhà?|你什么时候回家？|ni3 shen2 me5 shi2 hou5 hui2 jia1|Thời gian hỏi đứng trước động từ.
T|Tôi biết tên của anh ấy.|我知道他的名字。|wo3 zhi1 dao5 ta1 de5 ming2 zi5|知道 dùng biết thông tin.
T|Tôi đang học đại học.|我正在读大学。|wo3 zheng4 zai4 du2 da4 xue2|正在 đọc/đang theo học.|我在读大学~我读大学呢|wo3 zai4 du2 da4 xue2~wo3 du2 da4 xue2 ne5
T|Tôi đi xe buýt đến trường mỗi ngày.|我每天坐公共汽车去学校。|wo3 mei3 tian1 zuo4 gong1 gong4 qi4 che1 qu4 xue2 xiao4|Thời gian trước, phương tiện trước 去.|我每天坐公交车去学校|wo3 mei3 tian1 zuo4 gong1 jiao1 che1 qu4 xue2 xiao4
T|Ngày mai tôi định đi siêu thị.|我明天要去超市。|wo3 ming2 tian1 yao4 qu4 chao1 shi4|要 chỉ dự định.|明天我要去超市|ming2 tian1 wo3 yao4 qu4 chao1 shi4`);
lesson('天气 — Thời tiết và thay đổi',`天气|tian1 qi4|thời tiết;这里|zhe4 li3|ở đây;天|tian1|trời, ngày;下雨|xia4 yu3|mưa, trời mưa;了|le5|rồi (trợ từ);雨|yu3|mưa;有点儿|you3 dian3 r5|hơi, có chút;觉得|jue2 de5|cảm thấy, cho rằng;冷|leng3|lạnh;下|xia4|rơi, xuống, dưới;雪|xue3|tuyết;下雪|xia4 xue3|tuyết rơi;来|lai2|đến;公司|gong1 si1|công ty;生病|sheng1 bing4|bị ốm;看病|kan4 bing4|khám bệnh;病|bing4|bệnh, ốm;一点儿|yi4 dian3 r5|một chút, một ít;药|yao4|thuốc;回|hui2|về, quay lại;再|zai4|lại, thêm, sau đó;喝|he1|uống;热|re4|nóng;水|shui3|nước`, `今天下雨了。|Hôm nay trời mưa rồi.|jin1 tian1 xia4 yu3 le5
这里的天气怎么样？|Thời tiết ở đây thế nào?|zhe4 li3 de5 tian1 qi4 zen3 me5 yang4
我觉得有点儿冷。|Tôi cảm thấy hơi lạnh.|wo3 jue2 de5 you3 dian3 r5 leng3
太热了！|Nóng quá!|tai4 re4 le5
我今天生病了，不能去学校。|Hôm nay tôi bị ốm, không thể đến trường.|wo3 jin1 tian1 sheng1 bing4 le5 bu4 neng2 qu4 xue2 xiao4
我想去医院看病。|Tôi muốn đến bệnh viện khám bệnh.|wo3 xiang3 qu4 yi1 yuan4 kan4 bing4
我想喝一点儿水。|Tôi muốn uống chút nước.|wo3 xiang3 he1 yi4 dian3 r5 shui3
我明天再来。|Ngày mai tôi sẽ đến lại.|wo3 ming2 tian1 zai4 lai2`, `Câu không chủ ngữ|Cụm V/Adj + 了|Có thể lược chủ ngữ khi bối cảnh rõ.|下雨了！|Mưa rồi!
了 cuối câu|S + tình huống/trạng thái + 了|Thông báo thay đổi/tình huống mới, không đồng nghĩa quá khứ.|天冷了。|Trời lạnh rồi.
太…了|太 + Adj + 了|Cảm thán mức độ cao.|太热了！|Nóng quá!
有点儿 và 一点儿|有点儿 + Adj; 一点儿 + N|有点儿 = hơi; 一点儿 = một chút.|我觉得有点儿冷。|Tôi thấy hơi lạnh.
觉得|S + 觉得 + nhận định|Nêu nhận xét chủ quan.|你觉得中文怎么样？|Bạn thấy tiếng Trung thế nào?`, `F|天冷 ___。（trời lạnh rồi）|了|的|吗|了 cuối câu báo thay đổi.
F|我觉得 ___ 冷。|有点儿|一点儿|个|有点儿 trước tính từ chỉ mức độ.
F|我想喝 ___ 水。|一点儿|有点儿|很|一点儿 bổ nghĩa cho danh từ.
O|Tôi cảm thấy hơi lạnh.|我 觉得 有点儿 冷|有点儿 đứng trước 冷.
O|Hôm nay trời mưa rồi.|今天 下雨 了|了 cuối câu báo tình huống mới.
O|Bạn thấy thời tiết ở đây thế nào?|你 觉得 这里的天气 怎么样|觉得 + đối tượng + 怎么样.
E|我一点儿冷。~Tôi hơi lạnh.|我有点儿冷。|wo3 you3 dian3 r5 leng3|有点儿 đứng trước tính từ.
E|我想喝有点儿水。~Tôi muốn uống chút nước.|我想喝一点儿水。|wo3 xiang3 he1 yi4 dian3 r5 shui3|一点儿 + danh từ, 有点儿 + tính từ.
T|Trời nóng rồi.|天热了。|tian1 re4 le5|了 báo trạng thái mới.
T|Lạnh quá!|太冷了！|tai4 leng3 le5|太 + tính từ + 了.
T|Tôi cảm thấy tiếng Trung rất khó.|我觉得中文很难。|wo3 jue2 de5 zhong1 wen2 hen3 nan2|觉得 dẫn nhận định.
T|Ngày mai tôi lại đến.|我明天再来。|wo3 ming2 tian1 zai4 lai2|再 chỉ hành động lặp lại trong tương lai.|明天我再来|ming2 tian1 wo3 zai4 lai2`);
lesson('请给我一杯茶吧 — Gọi món',`再|zai4|lại, thêm, sau đó;问题|wen4 ti2|câu hỏi, vấn đề;卖|mai4|bán;打电话|da3 dian4 hua4|gọi điện thoại;服务员|fu2 wu4 yuan2|nhân viên phục vụ;点菜|dian3 cai4|gọi món;女士|nv3 shi4|quý bà, quý cô;坐|zuo4|ngồi, đi bằng;给|gei3|cho, đưa;杯|bei1|cốc, ly (lượng từ);要|yao4|muốn, cần;早饭|zao3 fan4|bữa sáng;这个|zhe4 ge5|cái này;面包|mian4 bao1|bánh mì;鸡蛋|ji1 dan4|trứng gà;先生|xian1 sheng5|ông, anh, quý ông;出差|chu1 chai1|đi công tác;一半|yi2 ban4|một nửa;可以|ke3 yi3|có thể, được phép;一下|yi2 xia4|một chút, một lần ngắn;等|deng3|đợi, chờ;看|kan4|xem, nhìn`, `请给我一杯茶吧。|Xin cho tôi một cốc trà.|qing3 gei3 wo3 yi4 bei1 cha2 ba5
服务员，我要两个鸡蛋和一杯牛奶。|Nhân viên phục vụ, tôi muốn hai quả trứng và một cốc sữa.|fu2 wu4 yuan2 wo3 yao4 liang3 ge5 ji1 dan4 he2 yi4 bei1 niu2 nai3
我可以坐吗？|Tôi có thể ngồi không?|wo3 ke3 yi3 zuo4 ma5
医院里不可以吃东西。|Trong bệnh viện không được ăn đồ ăn.|yi1 yuan4 li3 bu4 ke3 yi3 chi1 dong1 xi5
我可以再问您一个问题吗？|Tôi có thể hỏi ngài thêm một câu hỏi không?|wo3 ke3 yi3 zai4 wen4 nin2 yi2 ge5 wen4 ti2 ma5
我明天给妈妈打电话。|Ngày mai tôi gọi điện thoại cho mẹ.|wo3 ming2 tian1 gei3 ma1 ma5 da3 dian4 hua4
请等一下。|Xin đợi một chút.|qing3 deng3 yi2 xia4
我想再喝一杯咖啡。|Tôi muốn uống thêm một cốc cà phê.|wo3 xiang3 zai4 he1 yi4 bei1 ka1 fei1`, `可以|S + 可以 + V; 不可以 + V|Cho phép hoặc có thể thực hiện; 可不可以 hỏi chính phản.|我可以坐吗？|Tôi có thể ngồi không?
会 / 能 / 可以|Kỹ năng / khả năng thực tế / cho phép|Có giao thoa nhưng trọng tâm khác nhau.|我会开车，今天不能开车。|Tôi biết lái xe, hôm nay không thể lái.
V + 一下|Động từ + 一下|Hành động ngắn, làm thử hoặc yêu cầu nhẹ nhàng.|请休息一下。|Xin nghỉ một chút.
Hai tân ngữ|A + 给 + B + vật; A + 问 + B + câu hỏi|Người nhận trước vật được nhận.|请给我一杯牛奶。|Xin cho tôi một cốc sữa.
给…打电话|A + 给 + B + 打电话|Gọi điện cho ai.|我给妈妈打电话。|Tôi gọi điện thoại cho mẹ.
在 và 再|在 = ở/đang; 再 = thêm/lại (sau)|Cùng âm zài, khác chữ và nghĩa.|我想再喝一杯茶。|Tôi muốn uống thêm một cốc trà.
多 / 少 + V|多 + V; 少 + V|Làm nhiều hơn hoặc ít hơn.|多看书，少看电视。|Đọc sách nhiều hơn, xem tivi ít hơn.`, `F|请 ___ 我一杯茶。|给|再|在|给 + người nhận + vật.
F|我想 ___ 喝一杯咖啡。（thêm）|再|在|了|再 biểu thị lại hoặc thêm.
F|我 ___ 坐吗？（xin phép）|可以|知道|有|可以 xin phép hoặc hỏi tính khả thi.
O|Xin cho tôi một cốc sữa.|请 给 我 一杯 牛奶|Người nhận đứng trước vật được nhận.
O|Ngày mai tôi gọi điện thoại cho mẹ.|我 明天 给 妈妈 打电话|Thời gian trước 给 + người + 打电话.|明天我给妈妈打电话
O|Tôi muốn xem một chút.|我 想 看 一下|一下 đứng sau động từ.
E|我给一杯茶你。~Tôi đưa bạn một cốc trà.|我给你一杯茶。|wo3 gei3 ni3 yi4 bei1 cha2|Hai tân ngữ: người nhận trước vật nhận.
E|请一下等。~Xin đợi một chút.|请等一下。|qing3 deng3 yi2 xia4|一下 đứng sau động từ.
T|Tôi có thể ngồi không?|我可以坐吗？|wo3 ke3 yi3 zuo4 ma5|可以 + động từ + 吗.|我可不可以坐|wo3 ke3 bu5 ke3 yi3 zuo4
T|Tôi muốn một cốc cà phê.|我要一杯咖啡。|wo3 yao4 yi4 bei1 ka1 fei1|要 có thể đi trực tiếp với danh từ.
T|Tôi có thể hỏi thêm một câu hỏi không?|我可以再问一个问题吗？|wo3 ke3 yi3 zai4 wen4 yi2 ge4 wen4 ti2 ma5|可以 hỏi sự cho phép; 再 đứng trước 问.
T|Đọc sách nhiều hơn, xem tivi ít hơn.|多看书，少看电视。|duo1 kan4 shu1 shao3 kan4 dian4 shi4|多/少 đứng trước động từ.`);
lesson('我看了一部电影 — Hành động đã xảy ra',`看|kan4|xem, nhìn;看见|kan4 jian4|nhìn thấy;听|ting1|nghe;听见|ting1 jian4|nghe thấy;说|shuo1|nói;说话|shuo1 hua4|nói chuyện;写|xie3|viết;读书|du2 shu1|đọc sách, học;学习|xue2 xi2|học tập;上|shang4|lên, trên;上车|shang4 che1|lên xe;上楼|shang4 lou2|lên lầu, lên tầng;上学|shang4 xue2|đi học;上中学|shang4 zhong1 xue2|học trung học;上小学|shang4 xiao3 xue2|học tiểu học;开|kai1|mở, lái, khởi hành;开车|kai1 che1|lái xe;睡觉|shui4 jiao4|ngủ;买|mai3|mua;喝|he1|uống;吃|chi1|ăn;去|qu4|đi;来|lai2|đến;到|dao4|đến;回家|hui2 jia1|về nhà;迟到|chi2 dao4|đến muộn, đi trễ;赶上|gan3 shang4|bắt kịp, kịp;电影|dian4 ying3|phim;汉字|han4 zi4|chữ Hán;汉语|han4 yu3|tiếng Trung;老师|lao3 shi1|giáo viên;同学|tong2 xue2|bạn học;问题|wen4 ti2|câu hỏi, vấn đề;字|zi4|chữ;地方|di4 fang5|nơi, địa điểm;课|ke4|tiết học, bài học;午饭|wu3 fan4|bữa trưa;书|shu1|sách;咖啡|ka1 fei1|cà phê;面包|mian4 bao1|bánh mì;牛奶|niu2 nai3|sữa;家|jia1|nhà, gia đình;女儿|nv3 er2|con gái;儿子|er2 zi5|con trai;中学生|zhong1 xue2 sheng1|học sinh trung học;小学生|xiao3 xue2 sheng1|học sinh tiểu học;有些|you3 xie1|một số, một vài;有的|you3 de5|có người, có cái, có nơi;这些|zhe4 xie1|những cái này;那些|na4 xie1|những cái kia;哪些|na3 xie1|những cái nào;他们|ta1 men5|họ;她们|ta1 men5|họ (nữ);它们|ta1 men5|chúng nó;了|le5|rồi (trợ từ);都|dou1|đều, tất cả;还|hai2|còn, vẫn;也|ye3|cũng;没有|mei2 you3|chưa, không có;不要|bu2 yao4|đừng;正在|zheng4 zai4|đang;已经|yi3 jing1|đã;贵|gui4|đắt;便宜|pian2 yi5|rẻ;冷|leng3|lạnh;晚|wan3|muộn, tối;忙|mang2|bận;早上|zao3 shang5|buổi sáng;上午|shang4 wu3|buổi sáng;中午|zhong1 wu3|buổi trưa;下午|xia4 wu3|buổi chiều;晚上|wan3 shang5|buổi tối;夜里|ye4 li3|ban đêm;今天|jin1 tian1|hôm nay;昨天|zuo2 tian1|hôm qua;去年|qu4 nian2|năm ngoái;今年|jin1 nian2|năm nay;明年|ming2 nian2|năm sau;出租车|chu1 zu1 che1|taxi;警车|jing3 che1|xe cảnh sát;救护车|jiu4 hu4 che1|xe cứu thương;飞机|fei1 ji1|máy bay;火车|huo3 che1|tàu hỏa;汽车|qi4 che1|ô tô;自行车|zi4 xing2 che1|xe đạp;摩托车|mo2 tuo1 che1|xe máy;就|jiu4|thì, liền, ngay;部|bu4|bộ (lượng từ phim)`, `昨天我看了一部电影。|Hôm qua tôi đã xem một bộ phim.|zuo2 tian1 wo3 kan4 le5 yi2 bu4 dian4 ying3
我吃了面包，还喝了牛奶。|Tôi đã ăn bánh mì, còn uống sữa nữa.|wo3 chi1 le5 mian4 bao1 hai2 he1 le5 niu2 nai3
我昨天没去超市。|Hôm qua tôi không đi siêu thị.|wo3 zuo2 tian1 mei2 qu4 chao1 shi4
你吃午饭了吗？|Bạn ăn trưa chưa?|ni3 chi1 wu3 fan4 le5 ma5
他们都来了。|Họ đều đến rồi.|ta1 men5 dou1 lai2 le5
我吃了饭就学习。|Tôi ăn cơm xong thì học ngay.|wo3 chi1 le5 fan4 jiu4 xue2 xi2
不要迟到！|Đừng đến muộn!|bu2 yao4 chi2 dao4
有些学生喜欢看书，有的学生喜欢看电影。|Một số học sinh thích đọc sách, có học sinh thích xem phim.|you3 xie1 xue2 sheng5 xi3 huan5 kan4 shu1 you3 de5 xue2 sheng5 xi3 huan5 kan4 dian4 ying3
我不喝咖啡了。|Tôi không uống cà phê nữa.|wo3 bu4 he1 ka1 fei1 le5
这些书是谁的？|Những quyển sách này là của ai?|zhe4 xie1 shu1 shi4 shei2 de5`, `了 động thái|S + V + 了 + O|Hành động đã xảy ra; không phải cứ quá khứ là thêm 了.|我买了两本书。|Tôi đã mua hai quyển sách.
了 cuối câu|S + tình huống + 了|Báo thay đổi hoặc tình huống mới.|天冷了。|Trời trở lạnh rồi.
不 và 没|不 + V/Adj; 没(有) + V|不 phủ định ý định, thói quen; 没 phủ định hành động đã/chưa xảy ra, thường bỏ 了 động thái.|我昨天没去超市。|Hôm qua tôi không đi siêu thị.
Hỏi đã… chưa|V + O + 了 + 吗？|Trả lời V + 了 hoặc 还没 + V.|你吃饭了吗？|Bạn ăn cơm chưa?
Trình tự 了…就…|V1 + 了 + O1 + 就 + V2 + O2|Việc thứ hai diễn ra sau việc thứ nhất; cũng dùng cho tương lai.|我吃了饭就学习。|Ăn cơm xong tôi học ngay.
Thời lượng|V + 了 + khoảng thời gian|Thêm 了 cuối câu có thể nhấn mạnh còn tiếp tục.|我学汉语学了三年了。|Tôi học tiếng Trung ba năm rồi.
都 và phủ định|都不 / 不都|都不 = tất cả đều không; 不都 = không phải tất cả.|他们都不喜欢喝茶。|Họ đều không thích uống trà.
有些 / 有的|有些 + N; 有的…，有的…|有些 là một số, 有的 phân nhóm.|有的贵，有的便宜。|Có cái đắt, có cái rẻ.
不要|不要 + V|Đừng thực hiện hành động.|不要说话。|Đừng nói chuyện.
Động từ ly hợp|Cụm V–O có thể tách|吃饭, 睡觉, 说话, 开会; có thể chèn thành phần.|我开了一个会。|Tôi đã họp một cuộc họp.`, `F|我昨天 ___ 去公司。（không đi）|没|还|了|没 phủ định hành động đã không xảy ra.
F|他买 ___ 两本书。（đã mua）|了|在|的|了 động thái sau động từ.
F|我吃了饭 ___ 学习。|就|的|吗|了…就… diễn tả trình tự.
O|Hôm qua tôi đã xem một bộ phim.|我 昨天 看 了 一部 电影|Thời gian trước động từ, 了 sau V.|昨天我看了一部电影
O|Họ đều không thích uống trà.|他们 都 不 喜欢 喝茶|都 đứng trước 不 nghĩa tất cả đều không.
O|Bạn ăn trưa chưa?|你 吃 午饭 了 吗|了 + 吗 hỏi hành động đã xảy ra.
E|我昨天没买了书。~Hôm qua tôi không mua sách.|我昨天没买书。|wo3 zuo2 tian1 mei2 mai3 shu1|Phủ định hành động bằng 没 và bỏ 了 động thái.|昨天我没买书~我昨天没有买书|zuo2 tian1 wo3 mei2 mai3 shu1~wo3 zuo2 tian1 mei2 you3 mai3 shu1
E|他们喜欢都喝茶。~Họ đều thích uống trà.|他们都喜欢喝茶。|ta1 men5 dou1 xi3 huan5 he1 cha2|都 đứng trước động từ thích.
T|Tôi đã uống một cốc cà phê.|我喝了一杯咖啡。|wo3 he1 le5 yi4 bei1 ka1 fei1|V + 了 + lượng từ + danh từ.
T|Đừng đến muộn!|不要迟到！|bu2 yao4 chi2 dao4|不要 + động từ.
T|Tôi ăn cơm xong thì học ngay.|我吃了饭就学习。|wo3 chi1 le5 fan4 jiu4 xue2 xi2|了…就… nối hành động.
T|Có người thích đọc sách, có người thích xem phim.|有的人喜欢看书，有的人喜欢看电影。|you3 de5 ren2 xi3 huan5 kan4 shu1 you3 de5 ren2 xi3 huan5 kan4 dian4 ying3|有的…有的… phân nhóm.`);
lesson('首都机场见！ — Hẹn gặp',`爱|ai4|yêu, thích;哪个|na3 ge5|cái nào;年|nian2|năm;几|ji3|mấy, vài;去年|qu4 nian2|năm ngoái;明年|ming2 nian2|năm sau;男朋友|nan2 peng2 you5|bạn trai;好玩儿|hao3 wan2 r5|vui, thú vị;飞机|fei1 ji1|máy bay;机场|ji1 chang3|sân bay;接|jie1|đón, nhận;家人|jia1 ren2|người nhà, gia đình;住|zhu4|sống, ở;首都|shou3 du1|thủ đô;时间|shi2 jian1|thời gian;小时|xiao3 shi2|tiếng đồng hồ, thời lượng;要|yao4|muốn, cần, phải, định;早|zao3|sớm;那|na4|kia, đó, vậy thì;还是|hai2 shi5|hay (câu hỏi lựa chọn), vẫn là;河内|he2 nei4|Hà Nội;见|jian4|gặp, thấy;哪些|na3 xie1|những cái nào`, `首都机场见！|Hẹn gặp tại sân bay Thủ đô (Bắc Kinh)!|shou3 du1 ji1 chang3 jian4
你住在哪儿？我住在河内。|Bạn sống ở đâu? Tôi sống ở Hà Nội.|ni3 zhu4 zai4 na3 r5 wo3 zhu4 zai4 he2 nei4
河内是越南的首都。|Hà Nội là thủ đô của Việt Nam.|he2 nei4 shi4 yue4 nan2 de5 shou3 du1
我每天学两个小时汉语。|Tôi học tiếng Trung hai tiếng mỗi ngày.|wo3 mei3 tian1 xue2 liang3 ge5 xiao3 shi2 han4 yu3
你喜欢哪本书？|Bạn thích quyển sách nào?|ni3 xi3 huan5 na3 ben3 shu1
你喜欢坐飞机还是坐火车？|Bạn thích đi máy bay hay tàu hỏa?|ni3 xi3 huan5 zuo4 fei1 ji1 hai2 shi5 zuo4 huo3 che1
我喜欢喝茶，也喜欢喝咖啡。|Tôi thích uống trà, cũng thích uống cà phê.|wo3 xi3 huan5 he1 cha2 ye3 xi3 huan5 he1 ka1 fei1
明天下午三点我去机场接你吧。|Chiều mai 3 giờ tôi đến sân bay đón bạn nhé.|ming2 tian1 xia4 wu3 san1 dian3 wo3 qu4 ji1 chang3 jie1 ni3 ba5
那我们明天见吧！|Vậy thì ngày mai chúng ta gặp nhau nhé!|na4 wo3 men5 ming2 tian1 jian4 ba5`, `Nối câu với 也 / 还|S + V + O, 也/还 + V + O|Bổ sung hoạt động/đặc điểm cùng chủ ngữ.|我喜欢看书，也喜欢看电影。|Tôi thích đọc sách, cũng thích xem phim.
哪 / 哪个 / 哪些|哪 + lượng từ + N; 哪些 + N|Hỏi đối tượng nào hoặc nhóm đối tượng nào.|你喜欢哪本书？|Bạn thích quyển sách nào?
哪里 / 哪儿|S + 在/住在 + 哪儿/哪里？|Hỏi nơi chốn.|你住在哪儿？|Bạn sống ở đâu?
点 và 小时|两点 = thời điểm; 两个小时 = thời lượng|小时 chỉ khoảng thời gian.|我每天学习两个小时。|Tôi học hai tiếng mỗi ngày.
还是|A 还是 B？|Hỏi lựa chọn; không thêm 吗.|你喜欢喝茶还是喝咖啡？|Bạn thích uống trà hay cà phê?
Hẹn gặp|Thời gian/địa điểm + 见; 那…吧|那 = vậy thì; 吧 làm lời đề nghị nhẹ.|那我们明天见吧！|Vậy ngày mai gặp nhau nhé!`, `F|你喜欢喝茶 ___ 喝咖啡？|还是|和|都|还是 dùng câu hỏi lựa chọn.
F|你住在 ___？|哪儿|哪个|哪些|哪儿 hỏi nơi chốn.
F|我每天学习两个 ___。（hai tiếng）|小时|点|号|小时 là thời lượng.
O|Bạn thích quyển sách nào?|你 喜欢 哪 本 书|哪 + lượng từ + danh từ.
O|Vậy ngày mai chúng ta gặp nhé!|那 我们 明天 见 吧|那 mở lời, 吧 cuối câu.|那明天我们见吧
O|Chiều mai 3 giờ tôi đến sân bay đón bạn.|我 明天下午三点 去 机场 接 你|Thời gian trước nơi đến, mục đích tiếp sau.|明天下午三点我去机场接你
E|你喜欢喝茶还是喝咖啡吗？~Bạn thích trà hay cà phê?|你喜欢喝茶还是喝咖啡？|ni3 xi3 huan5 he1 cha2 hai2 shi5 he1 ka1 fei1|Câu hỏi lựa chọn với 还是 không cần 吗.
E|你住在哪个？~Bạn sống ở đâu?|你住在哪儿？|ni3 zhu4 zai4 na3 r5|哪儿/哪里 hỏi nơi chốn, 哪个 hỏi cái nào.|你住在哪里|ni3 zhu4 zai4 na3 li3
T|Tôi sống ở Hà Nội.|我住在河内。|wo3 zhu4 zai4 he2 nei4|住在 + nơi chốn.
T|Hà Nội là thủ đô của Việt Nam.|河内是越南的首都。|he2 nei4 shi4 yue4 nan2 de5 shou3 du1|是 xác định, 的 biểu thị quan hệ.
T|Tôi biết nói tiếng Anh, cũng biết nói tiếng Trung.|我会说英文，也会说中文。|wo3 hui4 shuo1 ying1 wen2 ye3 hui4 shuo1 zhong1 wen2|也 đứng trước 会 nối hai khả năng.
T|Bạn muốn đi máy bay hay tàu hỏa?|你想坐飞机还是坐火车？|ni3 xiang3 zuo4 fei1 ji1 hai2 shi5 zuo4 huo3 che1|想 + phương án A + 还是 + B.`);
