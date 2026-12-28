BOOK.add({
 "id": "ch10",
 "num": 10,
 "title_ja": "過去問の実況",
 "title_vi": "Giải đề thực tế",
 "intro": "<p>Theo dõi hai bài của kỳ thu 2025 (令和7年度秋期). Hãy thử tự viết câu lý do ở câu 1 và tự tính ô bảng ở câu 3 trước khi mở đáp án.</p><p><b>問1 情報セキュリティ</b> (bắt buộc) kể về Z社 và các công ty con: 5 câu hỏi gồm 2 câu 記号, 1 câu 字句, 2 câu 記述 — phần lớn 20 điểm nằm ở các ô thuật ngữ của chương 5. <b>問3 プログラミング</b> về 最長共通部分列 bằng 動的計画法: tính tay → điền bảng → ô trống chương trình → 計算量, và được 採点講評 ghi là bài có tỷ lệ đúng cao. Đề gốc công khai trên trang IPA; nếu có thể, hãy mở song song khi học chương này.</p>",
 "sections": [
  {
   "idx": 99,
   "t": 9144,
   "title_ja": "第10章 過去問の実況｜令和7年度秋期 午後 問1",
   "title_vi": "Đề thu 2025, câu 1 về mạng công ty",
   "body": "<p>Bài giảng giải 問1 từ 設問 đầu đến cuối như đang thi thật. Có 5 câu hỏi: 2 câu 記号, 1 câu 字句, 2 câu 記述. Quy trình: đọc 設問 trước, quyết định cần tìm gì, rồi mới vào 本文.</p><p><b>Tình huống.</b> Z社 là hãng sản xuất máy công nghiệp, lập nhóm với các công ty con như L社. Công ty Z và các công ty con dùng hệ thống chung qua VPN: 共通業務システム đặt ở セグメントG trong mạng nội bộ của Z社, các công ty khác truy cập qua インターネットVPN. Các hệ thống riêng do từng đơn vị quản lý: 個別業務システム chỉ dùng được bên trong từng công ty, bên ngoài không truy cập được. 共通 do Z社 vận hành, 個別 do 情報システム部 của từng công ty vận hành. Dịch vụ được phát triển bên ngoài: mọi 業務システム đều thuê phát triển ngoài nhóm — câu này về sau dẫn tới ソフトウェアサプライチェーン攻撃, và đọc 設問 trước thì bạn sẽ để ý tới nó. Tách đề thành ba cột gồm tài sản, đơn vị phụ trách và ranh giới kết nối.</p><p><b>Biện pháp hiện tại.</b> 対策1: theo tư duy ［a］, chặn tấn công từ Internet bằng firewall ở lối vào. 対策2: phần mềm chống mã độc. 対策3: kiểm tra thông tin lỗ hổng hằng ngày và vá. 対策4: 脆弱性診断 khi đưa hệ thống vào dùng. Trong hội thoại, ［a］ xuất hiện lần nữa: “vì bảo vệ thiết bị bên trong theo tư duy ［a］ nên một khi bị xâm nhập vào trong, 業務システム dễ bị tấn công”, và “sau khi đưa vào thì không 診断 nữa, có thể chưa xử lý các lỗ hổng tìm thấy sau đó”. Tóm lại: giữ cổng, còn bên trong thì tin tưởng.</p><p>Khoanh vùng nơi thay đổi quản trị có ảnh hưởng toàn nhóm. Kết nối được bảo vệ trên đường truyền chưa nói gì về quyền của người dùng sau khi vào được mạng nội bộ.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-30-99\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Đọc 設問 trước: 問1 có 5 câu hỏi — 2 câu 記号, 1 câu 字句, 2 câu 記述.",
    "<b>共通業務システム</b>: セグメントG của Z社, truy cập qua インターネットVPN, Z社 vận hành; <b>個別業務システム</b>: chỉ dùng trong từng công ty, do 情報システム部 công ty đó vận hành.",
    "Câu “mọi 業務システム đều 委託 phát triển ngoài nhóm” là manh mối cho <b>ソフトウェアサプライチェーン攻撃</b> ở các 設問 sau.",
    "［a］ được mô tả hai lần: chặn ở firewall lối vào, và “bị xâm nhập vào trong là dễ bị tấn công”."
   ],
   "terms": [
    [
     "子会社",
     "こがいしゃ",
     "Công ty con",
     "Như L社 trong đề; truy cập 共通業務システム của Z社 qua VPN. Kênh kết nối không tự xác minh mọi hành động ở hai đầu."
    ],
    [
     "インターネットVPN",
     "",
     "VPN qua Internet",
     "Tạo kênh mã hóa giữa các mạng qua Internet; bảo vệ đường truyền nhưng không kiểm soát việc người dùng làm sau khi vào mạng."
    ],
    [
     "セグメント",
     "",
     "Phân đoạn mạng",
     "Một vùng mạng tách riêng; 共通業務システム nằm ở セグメントG trong mạng nội bộ của Z社."
    ],
    [
     "委託",
     "いたく",
     "Thuê ngoài",
     "Giao việc phát triển cho công ty bên ngoài nhóm — gốc của rủi ro chuỗi cung ứng phần mềm."
    ],
    [
     "脆弱性診断",
     "ぜいじゃくせいしんだん",
     "Đánh giá lỗ hổng",
     "Kiểm tra hệ thống để tìm lỗ hổng; 対策4 chỉ làm một lần khi đưa vào sử dụng."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/99.jpg",
     "caption": "本文①: cấu trúc nhóm Z社 — 共通業務システム ở セグメントG qua VPN, 個別業務システム trong từng công ty, toàn bộ phát triển thuê ngoài."
    },
    {
     "src": "img/s0280.jpg",
     "caption": "本文②: 対策1〜4 hiện tại, ô ［a］ và hai câu hội thoại nêu điểm yếu."
    }
   ],
   "traps": [
    "Coi VPN là “bên trong đã an toàn” — VPN chỉ bảo vệ đường truyền, không kiểm soát việc người dùng làm sau khi vào mạng.",
    "Đọc lướt câu “phát triển thuê ngoài nhóm” vì tưởng là thông tin nền — nó là gốc của các 設問 về サプライチェーン."
   ],
   "example": {
    "q": "Z社グループの業務システムについて、本文から読み取れる内容で次の表の①〜⑤を埋めよ。<table><thead><tr><th></th><th>設置場所・利用範囲</th><th>運用</th><th>開発</th></tr></thead><tbody><tr><td>共通業務システム</td><td>（ ① ）</td><td>（ ② ）</td><td>（ ⑤ ）</td></tr><tr><td>個別業務システム</td><td>（ ③ ）</td><td>（ ④ ）</td><td>（ ⑤ ）</td></tr></tbody></table>",
    "a": "<ul><li>① Z社の内部ネットワークのセグメントGにあり、グループ各社からインターネットVPN経由で利用する</li><li>② Z社</li><li>③ 各社の中だけから利用する（社外からはアクセスできない）</li><li>④ 各社の情報システム部</li><li>⑤ 全てグループ外に開発を委託</li></ul><p>Đây là kỹ thuật “ba cột” cho bài bảo mật: tài sản nằm đâu, ai phụ trách, nối với nhau qua ranh giới nào. Bảng này trả lời trước cho các 設問 sau: ô ⑤ dẫn tới SBOM và câu 懸念 ở 設問3(3); cột “vận hành” (②, ④) là căn cứ để loại phương án ウ ở 設問3(1) — chuyển 個別 vào セグメントG nhưng vẫn để từng công ty quản lý thì 統制 không mạnh hơn.</p>"
   },
   "quiz": [
    {
     "q": "本社と子会社のネットワークをVPNで接続している。この記述だけから判断できることはどれか。",
     "choices": [
      "子会社の内部ネットワークへの不正侵入は起こらない",
      "全利用者を無条件に信頼できる",
      "ネットワーク間に通信経路がある",
      "委託先に関する全てのリスクを解消した"
     ],
     "answer": 2,
     "explain": "Dữ kiện VPN chỉ cho biết giữa hai mạng có một kênh kết nối (được bảo vệ). Kênh kết nối không tự xác minh mọi hành động ở hai đầu, nên không thể suy ra “không bị xâm nhập” hay “tin được mọi người dùng” — chính giả định này là điểm yếu mà 問1 khai thác. Rủi ro bên nhận ủy thác là chuyện hoàn toàn khác."
    },
    {
     "q": "本文の「業務システムは全てグループ外に開発を委託している」という記述が、後の設問で関係してくる攻撃として、最も適切なものはどれか。",
     "choices": [
      "DNSキャッシュポイズニング",
      "DDoS攻撃",
      "SQLインジェクション",
      "ソフトウェアサプライチェーン攻撃"
     ],
     "answer": 3,
     "explain": "Phần mềm do bên ngoài phát triển, dùng thư viện của bên thứ ba → kẻ tấn công có thể xâm nhập qua chuỗi cung ứng phần mềm. Bài giảng nhấn mạnh đọc 設問 trước thì sẽ để ý câu này; 対策9・10 và 設問3 đều xoay quanh ソフトウェアサプライチェーン攻撃. Ba phương án còn lại không liên quan tới việc thuê ngoài."
    }
   ]
  },
  {
   "idx": 100,
   "t": 9240,
   "title_ja": "設問1 a：境界防御",
   "title_vi": "Tìm giả định tin cậy bị bỏ sót",
   "body": "<p><b>設問1 a.</b> Đáp án: <b>ク 境界防御</b>. Câu mô tả “bảo vệ lối vào, bên trong được tin cậy” tương ứng bảo vệ vành đai. Căn cứ trong 本文 là cụm 「入口となるファイアウォールで」 và câu hội thoại “bị xâm nhập vào trong là dễ bị tấn công”. ゼロトラスト thì ngược lại: Zero trust yêu cầu kiểm tra truy cập theo danh tính và ngữ cảnh, kể cả trong mạng nội bộ. 多層防御 là bảo vệ bằng nhiều lớp, không khớp với tình trạng “chỉ giữ cổng”. 解答群 cố tình xếp các khái niệm gần nhau, nên phải chọn bằng từ ngữ của 本文.</p><p><b>Biện pháp bổ sung.</b> 対策5: xác thực ID và mật khẩu cho mọi 業務システム, thêm nguyên tắc ［b］ để không cấp quyền thừa. 対策6: 多要素認証 cho hệ thống xử lý thông tin mật. 対策7: cấm dùng mật khẩu ［c］ của tài khoản quản trị thiết bị mạng — loại thường giống nhau theo từng model (trả lời 5字以内). 対策8: giám sát truy cập, ghi log và phân tích log bằng ［d］ để phát hiện dấu hiệu tấn công sớm.</p><p>Đọc ô trống cùng động từ xung quanh. <b>b = ウ need-to-know</b>: chỉ cho truy cập thông tin cần cho công việc → khớp “không cấp quyền thừa”. Quyền chỉ đủ để làm nhiệm vụ gợi nguyên tắc đặc quyền tối thiểu; trong 解答群 này, từ diễn đạt ý đó là need-to-know. <b>d = カ SIEM</b>: thu thập log từ nhiều thiết bị, phân tích tương quan để phát hiện dấu hiệu. <b>c = 初期</b>: mật khẩu mặc định khi xuất xưởng, thường giống nhau theo model; không đổi thì kẻ tấn công chỉ cần tra model là vào được. Hệ thống nhạy cảm yêu cầu thêm yếu tố xác minh gợi xác thực đa yếu tố (対策6, không phải ô trống). Các từ không chọn: CASB (giám sát, kiểm soát việc dùng cloud), MDM (quản lý thiết bị di động), RASP (phát hiện tấn công bên trong ứng dụng).</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-30-100\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "a = <b>ク 境界防御</b>: căn cứ là 「入口となるファイアウォールで」 và “bị xâm nhập vào trong là dễ bị tấn công”.",
    "b = <b>ウ need-to-know</b> (chỉ cho truy cập thông tin cần cho công việc); d = <b>カ SIEM</b> (thu thập và phân tích tương quan log).",
    "c = <b>初期</b> (初期パスワード): giống nhau theo model, không đổi thì chỉ cần tra model là bị xâm nhập.",
    "ゼロトラスト ngược với 境界防御; 多層防御 là nhiều lớp — ba khái niệm này hay được xếp cạnh nhau trong 解答群."
   ],
   "terms": [
    [
     "境界防御",
     "きょうかいぼうぎょ",
     "Bảo vệ vành đai",
     "Mô hình này dựa vào ranh giới mạng: chặn ở lối vào, tin tưởng bên trong. Zero trust còn kiểm tra truy cập bên trong."
    ],
    [
     "ゼロトラスト",
     "",
     "Zero trust",
     "Không mặc định tin bất kỳ truy cập nào, kể cả từ bên trong; xác minh theo danh tính và ngữ cảnh mỗi lần."
    ],
    [
     "多層防御",
     "たそうぼうぎょ",
     "Phòng thủ nhiều lớp",
     "Kết hợp nhiều lớp bảo vệ để một lớp bị vượt qua vẫn còn lớp khác."
    ],
    [
     "need-to-know",
     "",
     "Nguyên tắc “cần mới biết”",
     "Chỉ cho truy cập thông tin cần cho công việc; không cấp quyền thừa."
    ],
    [
     "SIEM",
     "",
     "Quản lý thông tin và sự kiện bảo mật",
     "Thu thập log từ nhiều thiết bị, phân tích tương quan để phát hiện dấu hiệu tấn công."
    ],
    [
     "初期パスワード",
     "しょきパスワード",
     "Mật khẩu mặc định",
     "Được đặt sẵn khi xuất xưởng, thường giống nhau theo model — phải đổi trước khi dùng."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/100.jpg",
     "caption": "本文③: 対策5〜8 và các ô ［b］［c］［d］; ô c trả lời bằng 字句 5字以内."
    },
    {
     "src": "img/s0281.jpg",
     "caption": "設問1 a: toàn bộ 解答群 và lý do chọn 境界防御 thay vì ゼロトラスト hay 多層防御."
    },
    {
     "src": "img/s0283.jpg",
     "caption": "Đáp án b need-to-know, d SIEM, c 初期; ý nghĩa của CASB, MDM, RASP không được chọn."
    }
   ],
   "traps": [
    "Chọn ゼロトラスト vì là từ “hiện đại” — đề hỏi tư duy <em>hiện tại</em> của Z社 (giữ cổng, tin bên trong), tức 境界防御.",
    "Chọn 多層防御 vì Z社 có cả firewall lẫn phần mềm chống mã độc — nhưng 本文 nói rõ chỉ bảo vệ ở lối vào và tin tưởng bên trong.",
    "Nhầm SIEM (phân tích tương quan log) với CASB (kiểm soát dùng cloud) hay RASP (phát hiện tấn công trong ứng dụng)."
   ],
   "example": {
    "q": "〔本文（要約）〕対策5：全ての業務システムにIDとパスワードによる認証を導入する。加えて、［ b ］の原則に従い、各従業員に過剰な権限を与えない。<br>対策7：ネットワーク機器の管理用アカウントについて、特に、機器の型番ごとに共通であることが多い［ c ］パスワードの利用を禁止する。<br>対策8：アクセスの監視とログの記録を行う。ログを［ d ］で分析して、攻撃の予兆検知や早期発見を図る。<br>〔設問〕［ b ］、［ d ］に入れる適切な字句を解答群の中から選び、記号で答えよ。また、［ c ］に入れる適切な字句を5字以内で答えよ。<br>解答群　ア CASB　イ MDM　ウ need-to-know　エ RASP　オ SBOM　カ SIEM　キ SLCP　ク 境界防御　ケ サンドボックス　コ ゼロトラスト　サ 多層防御",
    "a": "<p><b>解答例：</b> b ウ（need-to-know）、d カ（SIEM）、c 初期</p><ul><li><b>b</b>: động từ quanh ô là 「過剰な権限を与えない」 → nguyên tắc chỉ cho truy cập thứ cần cho công việc → need-to-know.</li><li><b>d</b>: 「ログを…で分析」「予兆検知」「早期発見」 → công cụ gom và phân tích tương quan log → SIEM. CASB là cho cloud, RASP nằm trong ứng dụng.</li><li><b>c</b>: 「型番ごとに共通であることが多い」 → mật khẩu cài sẵn khi xuất xưởng → 初期 (2字, trong giới hạn 5字).</li></ul><p>Cả ba ô đều giải bằng kiến thức thuật ngữ của chương 5 cộng với vài chữ quanh ô — đây là phần điểm phải lấy chắc và nhanh.</p>"
   },
   "quiz": [
    {
     "q": "社内と社外の境界で通信を制御し、内部を信頼する考え方はどれか。",
     "choices": [
      "ゼロトラスト",
      "境界防御",
      "多層防御",
      "完全性"
     ],
     "answer": 1,
     "explain": "境界防御 dựa vào ranh giới mạng: kiểm soát ở cổng, tin tưởng bên trong. ゼロトラスト thì kiểm tra cả truy cập bên trong; 多層防御 là chồng nhiều lớp bảo vệ — bẫy hay gặp vì nghe gần giống; 完全性 là một tính chất của thông tin (integrity), không phải mô hình phòng thủ."
    },
    {
     "q": "「ログを［ d ］で分析して、攻撃の予兆検知や早期発見を図る」の［ d ］に入れる字句として、最も適切なものはどれか。",
     "choices": [
      "CASB",
      "MDM",
      "RASP",
      "SIEM"
     ],
     "answer": 3,
     "explain": "SIEM gom log của nhiều thiết bị và phân tích tương quan để phát hiện dấu hiệu tấn công — đúng đáp án カ của đề. CASB là giám sát, kiểm soát việc dùng cloud; MDM là quản lý thiết bị di động; RASP là cơ chế phát hiện tấn công bên trong ứng dụng."
    }
   ]
  },
  {
   "idx": 101,
   "t": 9345,
   "title_ja": "本文④：対策9・10と、空欄 e",
   "title_vi": "Tại sao cần danh mục thành phần?",
   "body": "<p><b>本文④.</b> 対策9: tùy mức độ quan trọng, chạy 脆弱性診断 định kỳ với chu kỳ 3 tháng đến 1 năm. Nhưng 部長 chỉ ra (下線③) rằng để chống ソフトウェアサプライチェーン攻撃 thì ngoài 対策9 còn việc phải làm. Vì thế có 対策10: lập danh sách ［e］ gồm tên, phiên bản, công ty phát triển của các sản phẩm phần mềm và thư viện dùng trong 業務システム. Theo thuật ngữ chương 5, <b>e = オ SBOM</b> — danh mục linh kiện, phiên bản và quan hệ phụ thuộc của phần mềm.</p><p>Đánh giá định kỳ cho biết kết quả ở thời điểm kiểm tra. Khi nhận cảnh báo mới về một thư viện, nhóm còn cần biết sản phẩm nào đang dùng nó, phiên bản nào và do ai cung cấp. SBOM hỗ trợ truy ngược danh sách này. Đến đây 設問1 và 設問2 đã xong: cả 5 ô đều giải bằng kiến thức thuật ngữ (a ク, b ウ, c 初期, d カ, e オ).</p><p><b>設問3(1)</b>: chọn biện pháp <em>không phù hợp</em> để tăng cường 統制 toàn nhóm và giảm rủi ro hay thiệt hại của tấn công chuỗi cung ứng. Đáp án <b>ウ</b>: chuyển toàn bộ 個別業務システム vào セグメントG nhưng 情報システム部 của từng công ty vẫn quản lý. Chỉ gom chỗ đặt máy, còn quản lý vẫn “mỗi công ty tự lo” → 統制 không mạnh hơn. Hơn nữa, đưa hệ thống vốn chỉ dùng trong một công ty lên mạng nội bộ chung của nhóm thì khi bị xâm nhập, phạm vi ảnh hưởng còn rộng hơn. Hội thoại trong 本文 nói Z社 sẽ đứng ra tăng cường thay vì giao cho từng công ty — ウ đi ngược điều đó. Còn ア, イ, エ đều chuẩn hóa quy tắc, quy trình cho cả nhóm (phân tích từng phương án ở bài tập mẫu bên dưới).</p><p>Nếu câu hỏi nhấn “toàn tập đoàn”, chọn biện pháp tạo quy tắc và luồng báo cáo chung. Để từng đơn vị tự quyết mà không có chuẩn phối hợp sẽ đi ngược mục tiêu ấy.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-30-101\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "e = <b>オ SBOM</b>: danh mục tên, phiên bản, nhà phát triển của phần mềm và thư viện đang dùng.",
    "脆弱性診断 định kỳ (3 tháng〜1 năm) chỉ là ảnh chụp tại một thời điểm; SBOM giúp tra ngay hệ thống nào đang dùng thư viện vừa lộ lỗ hổng.",
    "設問3(1) đáp án <b>ウ</b>: gom chỗ đặt nhưng quản lý vẫn do từng công ty → không tăng 統制, lại mở rộng ảnh hưởng khi bị xâm nhập.",
    "Từ khóa 「グループ全体の統制」: phương án đúng là phương án chuẩn hóa quy tắc, quy trình cho cả nhóm (ア・イ・エ)."
   ],
   "terms": [
    [
     "SBOM",
     "",
     "Danh mục thành phần phần mềm",
     "Software Bill of Materials: tên, phiên bản, quan hệ phụ thuộc của thành phần. Giúp khoanh vùng ứng dụng cần đánh giá khi lộ lỗ hổng, chưa trực tiếp khắc phục sự cố."
    ],
    [
     "ソフトウェアサプライチェーン攻撃",
     "",
     "Tấn công chuỗi cung ứng phần mềm",
     "Xâm nhập qua thư viện, sản phẩm hay bên nhận phát triển để tấn công hệ thống đích."
    ],
    [
     "統制",
     "とうせい",
     "Kiểm soát, quản trị",
     "Đặt quy tắc chung và giám sát việc tuân thủ trong toàn nhóm công ty."
    ],
    [
     "委託先",
     "いたくさき",
     "Bên nhận ủy thác",
     "Công ty bên ngoài nhận phát triển; cần thẩm định biện pháp bảo mật trước khi giao việc."
    ],
    [
     "ライブラリ",
     "",
     "Thư viện phần mềm",
     "Thành phần dùng chung; lỗ hổng ở một thư viện lan sang mọi sản phẩm dùng nó."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/101.jpg",
     "caption": "設問3(1): bốn phương án ア〜エ — tìm biện pháp KHÔNG tăng cường 統制 toàn nhóm."
    },
    {
     "src": "img/s0284.jpg",
     "caption": "本文④: 対策9 (診断 định kỳ 3 tháng〜1 năm), lời chỉ ra của 部長 ở 下線③ và 対策10 với ô ［e］."
    },
    {
     "src": "img/s0287.jpg",
     "caption": "Đáp án 設問3(1) là ウ: chỉ gom chỗ đặt, quản lý vẫn do từng công ty, lại mở rộng ảnh hưởng khi bị xâm nhập."
    }
   ],
   "traps": [
    "Câu hỏi là 「適切でないもの」: chọn nhầm một biện pháp hợp lý vì quên đề hỏi phương án KHÔNG phù hợp.",
    "Thấy “gom vào セグメントG” là tưởng tập trung hóa = tăng kiểm soát; phải đọc tiếp “各社の情報システム部が引き続き管理”.",
    "Nhầm SBOM với SIEM (phân tích log) hay SLCP (khung quy trình vòng đời phần mềm) vì cùng bắt đầu bằng S."
   ],
   "example": {
    "q": "グループ全体の統制を強化し、サプライチェーン攻撃のリスク又は被害を低減する施策として、適切でないものはどれか。<br>ア　開発を委託する前に、委託先のセキュリティ対策を審査する。<br>イ　インシデントが起きたときの報告と対応のフローを定める。<br>ウ　各社の個別業務システムを全てセグメントGに移し、各社の情報システム部が引き続き管理する。<br>エ　各社のネットワーク機器の設定ポリシーを、強固なものに統一する。",
    "a": "<p><b>Đáp án: ウ</b></p><ul><li><b>ア</b> — đúng hướng: thẩm định bên nhận ủy thác trước khi giao việc chặn rủi ro ngay ở đầu chuỗi cung ứng, và là tiêu chuẩn chung cho cả nhóm.</li><li><b>イ</b> — đúng hướng: luồng báo cáo, xử lý sự cố thống nhất giúp giảm thiệt hại khi sự cố xảy ra ở bất kỳ công ty nào.</li><li><b>ウ</b> — không phù hợp: chỉ đổi chỗ đặt, người quản lý vẫn là từng công ty nên 統制 không tăng; hệ thống vốn tách riêng nay nằm trên mạng chung, bị xâm nhập thì lan rộng hơn.</li><li><b>エ</b> — đúng hướng: thống nhất chính sách cấu hình ở mức chặt là chuẩn hóa toàn nhóm.</li></ul><p>Cách tìm nhanh: gạch chân hai vế của câu hỏi (「グループ全体の統制を強化」 và 「リスク又は被害を低減」) rồi kiểm từng phương án có đáp ứng cả hai hay không.</p>"
   },
   "quiz": [
    {
     "q": "SBOMにライブラリ名とバージョンを記録する主な目的はどれか。",
     "choices": [
      "影響を受ける製品の範囲を特定する",
      "CPUの稼働時間を延ばす",
      "修正プログラムを自動適用する",
      "脆弱性を含むライブラリの通信を自動的に遮断する"
     ],
     "answer": 0,
     "explain": "Thông tin tên và phiên bản giúp khoanh vùng ứng dụng nào phải đánh giá khi một thư viện bị công bố lỗ hổng. SBOM là danh mục, nó không tự vá (修正プログラムを自動適用) hay tự chặn kết nối — đó là hai bẫy “làm quá vai trò” của SBOM."
    },
    {
     "q": "対策10「業務システムなどで使うソフトウェア製品とライブラリの、名称・バージョン・開発会社などの一覧［ e ］を作る」の［ e ］に入れる字句として、最も適切なものはどれか。",
     "choices": [
      "SIEM",
      "SLCP",
      "SBOM",
      "CASB"
     ],
     "answer": 2,
     "explain": "Danh sách thành phần phần mềm kèm phiên bản và nhà phát triển là SBOM (đáp án オ của đề). SIEM phân tích log; SLCP là khung chung về quy trình vòng đời phần mềm; CASB giám sát, kiểm soát việc dùng dịch vụ cloud."
    }
   ]
  },
  {
   "idx": 102,
   "t": 9447,
   "title_ja": "設問3(2)：内部不正の抑止（30字以内）",
   "title_vi": "Viết lý do răn đe trong 30 ký tự",
   "body": "<p><b>設問3(2)</b> chính là câu đã luyện ở 演習38 của chương 9. Từ cần chú ý là 周知, nghĩa là thông báo để mọi người cùng biết. Hãy viết một câu lý do, sau đó mới xem mẫu. Cho nhân viên biết log đang được ghi thì họ sẽ nghĩ “làm gian lận cũng sẽ bị phát hiện”. 解答例: 「不正の発覚リスクが高いことが心理的障壁になるから」. Theo 採点講評, tỷ lệ đúng của câu này hơi thấp; IPA nhắc rằng ngoài phát hiện bằng kỹ thuật còn có biện pháp tâm lý làm nhỏ 不正のトライアングル.</p><p><b>設問3(3)</b> (35字以内): chỉ với 対策9 (脆弱性診断 định kỳ), 部長 lo ngại điều gì, xét theo góc độ đối phó lỗ hổng? Gợi ý lớn nhất là mạch 本文: ngay sau lời chỉ ra đó, 対策10 quyết định lập SBOM. Vậy hãy hỏi ngược: <em>không có SBOM thì không làm được gì?</em> 解答例: 「脆弱性が発見された際に影響範囲を迅速に判断できないこと」. 診断 định kỳ cách nhau 3 tháng〜1 năm; nếu giữa hai lần có lỗ hổng của một thư viện được công bố, không thể biết ngay hệ thống nào đang dùng thư viện đó. Có SBOM thì chỉ cần tra danh sách. Câu hỏi là 懸念 nên kết bằng 「こと」. 採点講評: kẻ tấn công lợi dụng thông tin lỗ hổng được cập nhật hằng ngày, nên cần cơ chế phản ứng nhanh.</p><p><b>Nhìn lại 問1:</b> trong 20 điểm, phần lớn là ô trống và câu chọn, chỉ có 2 câu 記述. Thuộc thuật ngữ chương 5 là lấy được phần lớn điểm trong thời gian ngắn, rồi dành thời gian còn lại cho hai câu 記述 — và cả hai đều được dựng từ mạch 本文 (周知, 対策10), không cần kiến thức ngoài đề.</p>",
   "key": [
    "設問3(2) 解答例 <b>「不正の発覚リスクが高いことが心理的障壁になるから」</b>: nêu ý nghĩa của 周知 và kết bằng から.",
    "設問3(3) 解答例 <b>「脆弱性が発見された際に影響範囲を迅速に判断できないこと」</b>: suy ngược từ việc 対策10 lập SBOM; 懸念 → kết bằng こと.",
    "Hai câu 記述 đều dựng từ mạch 本文 (周知, 対策10) chứ không từ kiến thức bên ngoài.",
    "問1 có 20 điểm, phần lớn là ô thuật ngữ và câu chọn — thuộc thuật ngữ chương 5 là lấy được nhiều điểm nhanh."
   ],
   "terms": [
    [
     "抑止",
     "よくし",
     "Răn đe",
     "Thông báo khả năng bị phát hiện tạo tác động tâm lý trước khi sự việc xảy ra."
    ],
    [
     "内部不正",
     "ないぶふせい",
     "Gian lận nội bộ",
     "Hành vi sai trái của người bên trong tổ chức, như mang dữ liệu ra ngoài."
    ],
    [
     "不正のトライアングル",
     "ふせいのトライアングル",
     "Tam giác gian lận",
     "Ba yếu tố 動機・機会・正当化; khi đủ cả ba thì gian lận dễ xảy ra."
    ],
    [
     "心理的障壁",
     "しんりてきしょうへき",
     "Rào cản tâm lý",
     "Cảm giác e ngại khiến người ta dừng hành vi sai trước khi làm."
    ],
    [
     "影響範囲",
     "えいきょうはんい",
     "Phạm vi ảnh hưởng",
     "Những hệ thống, sản phẩm bị tác động khi một thư viện có lỗ hổng."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/102.jpg",
     "caption": "設問3(3): lo ngại của 部長 (35字以内); gợi ý — 対策10 lập SBOM, vậy không có SBOM thì vướng gì?"
    },
    {
     "src": "img/s0288.jpg",
     "caption": "設問3(2): câu gạch chân về 周知, đáp án mẫu và liên hệ với 演習38 ở chương 9."
    },
    {
     "src": "img/s0290.jpg",
     "caption": "Đáp án 設問3(3) kết bằng 「こと」 và nhận xét 採点講評 về phản ứng nhanh với thông tin lỗ hổng."
    }
   ],
   "traps": [
    "Viết 「ログで不正を検知できるから」 — đó là phát hiện sau sự việc, không nói tới 周知 và tác động tâm lý.",
    "Ở 設問3(3), viết biện pháp (“lập SBOM”) thay vì điều lo ngại; 懸念 phải nêu điều xấu và kết bằng 「こと」.",
    "Viết chung chung “脆弱性診断 không đủ” mà thiếu ý “không xác định nhanh được phạm vi ảnh hưởng khi phát hiện lỗ hổng”."
   ],
   "example": {
    "q": "〔本文（下線部）〕業務システムやインターネットへのアクセスログが記録されていることを、グループ各社の従業員に周知し、データの持出しなどの内部不正を抑止する。<br>〔設問〕下線部について、アクセスログの記録を従業員に周知することが内部不正の抑止につながる理由を、30字以内で答えよ。（令和7年度秋期 午後 問1 設問3(2)）",
    "a": "<p><b>解答例：不正の発覚リスクが高いことが心理的障壁になるから</b>（24字）</p><p>Dựng câu bằng 「本文の言葉」 theo ba bước:</p><ol><li><b>Đuôi câu</b>: 設問 hỏi 理由 → kết bằng 「から」.</li><li><b>Từ khóa</b>: câu gạch chân nói 「周知」 chứ không chỉ 「記録」. Vậy tác dụng phải đến từ việc nhân viên <em>biết</em> có log → “làm gì cũng có thể bị phát hiện” → 「不正の発覚リスクが高い」.</li><li><b>Kết quả</b>: 抑止 là ngăn trước khi xảy ra → nhận thức ấy trở thành 「心理的障壁」.</li></ol><p><b>Tự chấm</b> câu bạn vừa gõ: (1) có ý “bị phát hiện, bị nhìn thấy” không? (2) có tác động tâm lý <em>trước khi</em> làm không? (3) có kết bằng から và dài ít nhất 24字 không? Cách viết khác như 「発覚を恐れ、従業員が不正を思いとどまるから」 (21字) vẫn giữ được hai ý chính. Ngược lại 「ログで不正を検知できるから」 (13字) chỉ là phát hiện sau sự việc, thiếu ý 周知 và quá ngắn.</p>"
   },
   "quiz": [
    {
     "q": "アクセスログが記録されていることを従業員に周知することによる効果のうち、事後の検知とは異なる抑止効果はどれか。",
     "choices": [
      "記録媒体の容量が増える",
      "不正が行われた後に、ログから行為者を特定できる",
      "ログの件数が増える",
      "不正を考えた人が発覚を恐れて思いとどまる"
     ],
     "answer": 3,
     "explain": "Thông báo khả năng bị phát hiện tạo tác động tâm lý <em>trước khi</em> sự việc xảy ra — đó là 抑止. Phương án “tìm ra người làm từ log sau khi gian lận” là bẫy: đó là phát hiện sau sự việc (事後の検知), đúng loại câu trả lời bị 採点講評 cho là thiếu. Dung lượng hay số dòng log chẳng liên quan."
    },
    {
     "q": "部長が、対策9（重要度に応じた3か月から1年の周期での定期的な脆弱性診断）だけでは不十分と考えた理由（懸念）として、最も適切なものはどれか。",
     "choices": [
      "脆弱性が発見された際に、影響範囲を迅速に判断できないこと",
      "脆弱性診断の費用が年々増加すること",
      "診断中に業務システムを停止しなければならないこと",
      "委託先が開発したソフトウェアは診断の対象にできないこと"
     ],
     "answer": 0,
     "explain": "Giữa hai lần 診断 cách nhau tới 3 tháng〜1 năm, nếu lỗ hổng của một thư viện được công bố thì không biết ngay hệ thống nào bị ảnh hưởng — nên 対策10 lập SBOM. Đây là 解答例 của 設問3(3). Chi phí, việc dừng hệ thống hay phạm vi 診断 không được nhắc trong 本文 và không khớp với việc lập SBOM."
    }
   ]
  },
  {
   "idx": 103,
   "t": 9576,
   "title_ja": "第10章 過去問の実況｜令和7年度秋期 午後 問3",
   "title_vi": "Đề thu 2025, câu 3 về dãy con chung",
   "body": "<p>Tiếp theo là 問3 (プログラミング) cùng kỳ, đề tài <b>最長共通部分列</b> (LCS). 部分列 là dãy lấy ra một số phần tử mà không đổi thứ tự, được lấy cách quãng. Một dãy con giữ nguyên thứ tự nhưng cho phép bỏ qua phần tử. Ví dụ AC là dãy con của ABC dù A và C không liền nhau. Dãy con của cả hai dãy gọi là 共通部分列, và dãy dài nhất trong số đó là 最長共通部分列: LCS tìm dãy dài nhất thỏa điều kiện này trong cả hai chuỗi. 本文 cho biết nó được dùng để đo mức giống nhau của trình tự base trong DNA. Với ABCBDAB và BDCABA, BCBA cùng xuất hiện theo đúng thứ tự ở cả hai (BDAB cũng vậy), nên độ dài LCS là 4.</p><p>本文 ký hiệu LCSL(n, k) là độ dài LCS của n phần tử đầu của X và k phần tử đầu của Y, rồi đưa ra quan hệ đệ quy ba trường hợp — chìa khóa của cả bài:</p><table><thead><tr><th>Trường hợp</th><th>LCSL(n, k)</th></tr></thead><tbody><tr><td>(1) phần tử thứ n của X = phần tử thứ k của Y (đuôi giống)</td><td>LCSL(n − 1, k − 1) + 1</td></tr><tr><td>(2) đuôi khác nhau</td><td>giá trị lớn hơn trong LCSL(n, k − 1) và LCSL(n − 1, k)</td></tr><tr><td>(3) n = 0 hoặc k = 0</td><td>0</td></tr></tbody></table><p>Vì sao? Đuôi giống thì gắn phần tử đó vào cuối dãy chung của hai dãy đã bỏ đuôi, nên +1. Đuôi khác thì ít nhất một trong hai đuôi không dùng được: bỏ đuôi của một bên rồi lấy trường hợp lớn hơn. Một bên rỗng thì chẳng có gì chung.</p><p><b>設問1</b> yêu cầu tính tay LCS của ACBCDC và CDBDCA: đáp án 4, ví dụ CBDC. Tìm được dãy dài 4 mới chứng minh đáp án ít nhất là 4. Điền bảng để chứng minh không có dãy dài hơn — tìm tay rất khó khẳng định không có dãy dài 5, nên cách chắc chắn là điền hết bảng của 設問2 và đọc giá trị góc dưới phải.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-31-103\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "<b>部分列</b>: giữ nguyên thứ tự, được bỏ cách quãng; <b>最長共通部分列</b> là dãy con chung dài nhất của hai dãy.",
    "LCSL(n, k): đuôi giống → LCSL(n − 1, k − 1) + 1; đuôi khác → max(LCSL(n, k − 1), LCSL(n − 1, k)); một bên rỗng → 0.",
    "設問1: LCS(ACBCDC, CDBDCA) = 4 (ví dụ CBDC); tìm tay chỉ chứng minh ≥ 4, điền bảng mới chứng minh đúng bằng 4."
   ],
   "terms": [
    [
     "最長共通部分列",
     "さいちょうきょうつうぶぶんれつ",
     "Dãy con chung dài nhất",
     "Dãy con chung dài nhất của hai dãy (LCS); dùng đo độ giống nhau, ví dụ trình tự DNA."
    ],
    [
     "部分列",
     "ぶぶんれつ",
     "Dãy con",
     "Lấy phần tử theo đúng thứ tự, được bỏ cách quãng; không đảo thứ tự và không dùng lại một vị trí."
    ],
    [
     "再帰",
     "さいき",
     "Đệ quy",
     "Định nghĩa một giá trị bằng chính nó với đầu vào nhỏ hơn, như LCSL(n − 1, k − 1)."
    ],
    [
     "場合分け",
     "ばあいわけ",
     "Chia trường hợp",
     "Ba trường hợp của LCSL: đuôi giống, đuôi khác, một bên rỗng."
    ],
    [
     "塩基配列",
     "えんきはいれつ",
     "Trình tự base (DNA)",
     "Ứng dụng của LCS được nêu trong 本文: đo mức giống nhau của hai trình tự."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/103.jpg",
     "caption": "Quan hệ đệ quy ba trường hợp của LCSL(n, k) — chìa khóa để giải mọi 設問 của 問3."
    },
    {
     "src": "img/s0292.jpg",
     "caption": "Định nghĩa 部分列 và 最長共通部分列 với ví dụ ABCBDAB, BDCABA (độ dài 4)."
    },
    {
     "src": "img/s0295.jpg",
     "caption": "Đáp án 設問1 là 4: vị trí của C, B, D, C trong từng dãy, và vì sao cần bảng để chứng minh không có dãy dài 5."
    }
   ],
   "traps": [
    "Nhầm 部分列 (được cách quãng) với chuỗi con liền nhau — với LCS, AC là dãy con của ABC.",
    "Ở trường hợp đuôi khác, lấy ô chéo LCSL(n − 1, k − 1) thay vì giá trị lớn hơn giữa ô trái và ô trên.",
    "Tìm tay được một dãy dài 4 rồi kết luận ngay mà chưa chứng minh không có dãy dài 5."
   ],
   "example": {
    "q": "列 A C B C D C と、列 C D B D C A の最長共通部分列の長さを答えよ。",
    "a": "<p><b>Đáp án: 4</b> (ví dụ C B D C)</p><p>Dãy thứ nhất: C ở vị trí 2, B ở 3, D ở 5, C ở 6; dãy thứ hai: C ở 1, B ở 3, D ở 4, C ở 5 → CBDC xuất hiện đúng thứ tự ở cả hai, nên LCS ≥ 4.</p><p>Để chứng minh không có dãy dài 5, điền bảng LCSL theo ba trường hợp (hàng = dãy thứ nhất, cột = dãy thứ hai):</p><table><thead><tr><th>n＼k</th><th>0</th><th>1 C</th><th>2 D</th><th>3 B</th><th>4 D</th><th>5 C</th><th>6 A</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1 A</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>2 C</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>3 B</td><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td>4 C</td><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td></tr><tr><td>5 D</td><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>3</td></tr><tr><td>6 C</td><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td>4</td><td><b>4</b></td></tr></tbody></table><p>Góc dưới phải bằng 4 → đáp án 4. Mẹo kiểm tra: giá trị trong bảng chỉ tăng thêm tối đa 1 mỗi bước sang phải hoặc xuống dưới.</p>"
   },
   "quiz": [
    {
     "q": "文字列ABCDの部分列はどれか。",
     "choices": [
      "ABDC",
      "ACD",
      "DAC",
      "CCA"
     ],
     "answer": 1,
     "explain": "ACD giữ đúng thứ tự A → C → D và chỉ bỏ B — dãy con được phép bỏ B nhưng không đảo thứ tự và không tái dùng một vị trí. ABDC và DAC đảo thứ tự; CCA dùng C hai lần trong khi ABCD chỉ có một C."
    },
    {
     "q": "LCSL(n, k)の再帰的な関係において、Xのn番目の要素とYのk番目の要素が異なる場合のLCSL(n, k)はどれか。",
     "choices": [
      "LCSL(n − 1, k − 1) + 1",
      "LCSL(n − 1, k − 1)",
      "0",
      "LCSL(n, k − 1)とLCSL(n − 1, k)の大きい方"
     ],
     "answer": 3,
     "explain": "Đuôi khác nhau thì ít nhất một đuôi không nằm trong dãy chung, nên bỏ đuôi của một bên và lấy trường hợp lớn hơn. 「+1」 là trường hợp đuôi giống; 0 là khi một bên rỗng; còn chỉ lấy ô chéo thì có thể bỏ sót dãy chung dài hơn."
    }
   ]
  },
  {
   "idx": 104,
   "t": 9722,
   "title_ja": "設問2：表を埋める",
   "title_vi": "Điền bảng quy hoạch động",
   "body": "<p><b>設問2</b>: điền ô trống trong bảng của 本文. Hàng dọc là các ký tự của X = ABCBDAB (n = 0〜7), hàng ngang là Y = BDCABA (k = 0〜6), mỗi ô ghi giá trị LCSL. Gọi D[i,j] là độ dài LCS của i ký tự đầu chuỗi X và j ký tự đầu chuỗi Y. Nếu một bên rỗng, kết quả bằng 0 — vì thế hàng 0 và cột 0 toàn là 0. Khi hai ký tự cuối trùng, nối thêm chúng vào đáp án của hai tiền tố ngắn hơn.</p><p>Trùng ký tự thì lấy ô chéo trên trái cộng 1. Khác ký tự thì lấy số lớn hơn giữa ô trên và ô trái. Mỗi ô chỉ phụ thuộc ba ô đã điền (左上・左・上), nên cứ điền từ trái sang phải, từ trên xuống dưới.</p><p><b>ア = LCSL(3, 4)</b>: X đến C, Y đến A. Ở hàng 3, cột 3 là C trùng C → ô trái trên 1 + 1 = 2. Sang cột 4 (A) thì C ≠ A → max(ô trái 2, ô trên 1) = <b>2</b>. <b>イ = LCSL(7, 5)</b>: hàng 7 là B, cột 5 là B — trùng → ô trái trên LCSL(6, 4) = 3, cộng 1 = <b>4</b>. Góc dưới phải LCSL(7, 6) = 4, khớp với độ dài 4 mà 本文 đã nêu. Điền xong, luôn đối chiếu với giá trị có sẵn trong 本文 — đó là cách 検算 mà bài giảng khuyên.</p><p>Hãy mở bảng LCS và chọn một ô và giải thích bằng hai ký tự ở đầu hàng, đầu cột.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-31-104\">Thực hành điền bảng LCS</a></p><details><summary>Đối chiếu lời giải</summary><p>D[3,4] = 2, D[7,5] = 4. Kết quả cuối D[7,6] = 4.</p></details>",
   "key": [
    "Hàng 0 và cột 0 toàn 0; ký tự hàng = ký tự cột → <b>左上 + 1</b>; khác → <b>max(左, 上)</b>.",
    "Ô ア = LCSL(3, 4) bằng 2 vì C ≠ A nên lấy max(2, 1); ô イ = LCSL(7, 5) bằng 4 vì B = B nên lấy LCSL(6, 4) + 1 = 3 + 1.",
    "Điền xong, so góc dưới phải (4) với độ dài LCS trong 本文 để <b>検算</b>."
   ],
   "terms": [
    [
     "動的計画法",
     "どうてきけいかくほう",
     "Quy hoạch động",
     "Lưu kết quả của bài toán con vào bảng để mỗi ô chỉ tính một lần; nối ký tự trùng vào dãy chung của hai tiền tố ngắn hơn."
    ],
    [
     "マス",
     "",
     "Ô trong bảng",
     "Mỗi ô LCSL(n, k) được tính từ ba ô 左上・左・上."
    ],
    [
     "左上",
     "ひだりうえ",
     "Ô chéo trên trái",
     "LCSL(n − 1, k − 1): dùng khi ký tự của hàng và cột giống nhau, rồi cộng 1."
    ],
    [
     "検算",
     "けんざん",
     "Kiểm tra lại phép tính",
     "So kết quả bảng với giá trị đã biết trong 本文 (ở đây là độ dài 4)."
    ],
    [
     "初期値",
     "しょきち",
     "Giá trị khởi tạo",
     "Hàng 0 và cột 0 bằng 0 vì một bên là dãy rỗng."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/104.jpg",
     "caption": "設問2: quy tắc điền ô (giống → 左上 + 1, khác → max(左, 上)) và hai ô cần tìm ア, イ."
    },
    {
     "src": "img/s0297.jpg",
     "caption": "Bảng đáp án của bài giảng, hàng 1〜3: ア = 2 ở hàng C, cột A."
    }
   ],
   "traps": [
    "Ký tự khác nhau mà vẫn lấy ô chéo 左上 hoặc cộng 1 — phải lấy giá trị lớn hơn giữa 左 và 上.",
    "Đếm lệch hàng, cột vì quên hàng 0, cột 0: LCSL(3, 4) là hàng của ký tự thứ 3 (C) và cột của ký tự thứ 4 (A).",
    "Không đối chiếu góc dưới phải với độ dài 4 trong 本文 nên không phát hiện lỗi điền giữa chừng."
   ],
   "example": {
    "q": "X = A B C B D A B を縦（n = 0〜7）に、Y = B D C A B A を横（k = 0〜6）に並べ、各マスにLCSL(n, k)の値を書いた表を作る。0行目と0列目は全て0である。表中の［ ア ］＝LCSL(3, 4)、［ イ ］＝LCSL(7, 5) に入れる適切な数値を答えよ。",
    "a": "<p><b>Đáp án: ア = 2, イ = 4</b></p><table><thead><tr><th>n＼k</th><th>0</th><th>1 B</th><th>2 D</th><th>3 C</th><th>4 A</th><th>5 B</th><th>6 A</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1 A</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>2 B</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td></tr><tr><td>3 C</td><td>0</td><td>1</td><td>1</td><td>2</td><td><b>ア 2</b></td><td>2</td><td>2</td></tr><tr><td>4 B</td><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td></tr><tr><td>5 D</td><td>0</td><td>1</td><td>2</td><td>2</td><td>2</td><td>3</td><td>3</td></tr><tr><td>6 A</td><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>4</td></tr><tr><td>7 B</td><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td><b>イ 4</b></td><td>4</td></tr></tbody></table><ul><li><b>ア</b>: hàng C, cột A — khác nhau → max(ô trái LCSL(3, 3) = 2, ô trên LCSL(2, 4) = 1) = 2.</li><li><b>イ</b>: hàng B, cột B — giống nhau → ô trái trên LCSL(6, 4) = 3, cộng 1 = 4.</li></ul><p>Kiểm tra: góc dưới phải LCSL(7, 6) = 4, đúng bằng độ dài LCS (BCBA, BDAB) mà 本文 nêu.</p>"
   },
   "quiz": [
    {
     "q": "最長共通部分列の長さを求める表で、末尾の文字が等しく、左上のマスの値は3である。現在のマスの値は幾つか。",
     "choices": [
      "2",
      "3",
      "4",
      "5"
     ],
     "answer": 2,
     "explain": "Đuôi giống thì nối ký tự đó vào dãy chung của hai tiền tố ngắn hơn: 3 + 1 = 4. Giữ nguyên 3 là quên cộng; 5 là cộng thêm cả ô trái hoặc ô trên — mỗi bước chỉ tăng tối đa 1."
    },
    {
     "q": "X = ABCBDAB、Y = BDCABA の表で、［ イ ］＝LCSL(7, 5) を求めるときに参照するマスはどれか。",
     "choices": [
      "LCSL(6, 4)",
      "LCSL(7, 4)",
      "LCSL(6, 5)",
      "LCSL(7, 6)"
     ],
     "answer": 0,
     "explain": "Ký tự thứ 7 của X là B, ký tự thứ 5 của Y cũng là B → trường hợp giống → dùng ô chéo trên trái LCSL(6, 4) = 3, cộng 1 = 4. LCSL(7, 4) (ô trái) và LCSL(6, 5) (ô trên) chỉ dùng khi ký tự khác nhau; LCSL(7, 6) nằm bên phải, được tính sau."
    }
   ]
  },
  {
   "idx": 105,
   "t": 9826,
   "title_ja": "設問3：プログラムの空欄",
   "title_vi": "Đổi giữa độ dài và chỉ số",
   "body": "<p><b>設問3</b>: ô trống trong chương trình 擬似言語. Mảng S, T đánh số từ 0, nên ký tự thứ n là S[n − 1] — điểm khác với công thức đệ quy của 本文 (đếm từ 1). Dòng i trong bảng mô tả i ký tự, còn mảng chuỗi đánh số từ 0. Vì vậy cần so X[i−1] với Y[j−1] (trong đề là S[n − 1] và T[k − 1]). Bảng lcsl có (s + 1) hàng × (t + 1) cột, hàng 0 và cột 0 đã được khởi tạo bằng 0.</p><div class=\"formula\">for (n を 1 から s まで 1 ずつ増やす)<br>　for (k を 1 から t まで 1 ずつ増やす)<br>　　if (S[n − 1] が T[k − 1] と等しい)<br>　　　lcsl[n, k] ← ［ ウ ］<br>　　elseif (lcsl[n, k − 1] が lcsl[n − 1, k] より大きい)<br>　　　lcsl[n, k] ← ［ エ ］<br>　　else<br>　　　lcsl[n, k] ← ［ オ ］<br>　　endif<br>　endfor<br>endfor<br>return ［ カ ］</div><p>Khối if là trường hợp đuôi giống. elseif và else là khi ký tự khác nhau, chia theo việc ô trái có lớn hơn ô trên hay không:</p><ul><li><b>ウ</b> = lcsl[n − 1, k − 1] + 1 (左上 + 1)</li><li><b>エ</b> = lcsl[n, k − 1] (ô trái lớn hơn → lấy ô trái)</li><li><b>オ</b> = lcsl[n − 1, k] (ngược lại → lấy ô trên)</li><li><b>カ</b> = lcsl[s, t] (góc dưới phải)</li></ul><p>Bảng lcsl đánh số từ 0 đến s, nên trả về lcsl[s, t] chứ không phải lcsl[s − 1, t − 1]. Đừng trừ 1 thêm lần nữa ở chỗ trả về độ dài cuối. 採点講評 ghi nhận lỗi 要素番号 của mảng hai chiều lcsl xuất hiện rải rác. Nguyên tắc: mảng ký tự đếm từ 0, còn bảng bắt đầu chứa dữ liệu từ hàng 1 — luôn ý thức độ lệch 1 này.</p><p>Ví dụ i = 3, j = 4 tương ứng C và A. Hai ký tự khác nhau nên D[3,4] = max(D[2,4], D[3,3]) = max(1,2) = 2. Bảng có thêm hàng và cột khởi tạo.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-31-105\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Mảng S, T đếm từ 0 → ký tự thứ n là <b>S[n − 1]</b>; bảng lcsl có hàng 0, cột 0 nên chỉ số của bảng không trừ 1.",
    "Bốn ô trống: ウ = lcsl[n − 1, k − 1] + 1, エ = lcsl[n, k − 1] (ô trái), オ = lcsl[n − 1, k] (ô trên), カ = <b>lcsl[s, t]</b> (góc dưới phải).",
    "採点講評: lỗi 要素番号 của mảng hai chiều lcsl xuất hiện rải rác — thử lại bằng một ô cụ thể như (3, 4)."
   ],
   "terms": [
    [
     "添字",
     "そえじ",
     "Chỉ số mảng",
     "Mảng ký tự S, T bắt đầu từ 0 nên ký tự thứ n là S[n − 1]; 7 và 5 là độ dài tiền tố, chỉ số cuối của từng tiền tố phải trừ 1."
    ],
    [
     "二次元配列",
     "にじげんはいれつ",
     "Mảng hai chiều",
     "lcsl[n, k] có (s + 1) hàng × (t + 1) cột, hàng 0 và cột 0 khởi tạo bằng 0."
    ],
    [
     "戻り値",
     "もどりち",
     "Giá trị trả về",
     "Ở đây là lcsl[s, t], ô góc dưới phải của bảng."
    ],
    [
     "代入",
     "だいにゅう",
     "Phép gán",
     "Ký hiệu 「←」 trong 擬似言語, ví dụ lcsl[n, k] ← lcsl[n − 1, k]."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/105.jpg",
     "caption": "設問3: chương trình với các ô ［ウ］〜［カ］; mảng S, T đếm từ 0, lcsl có (s + 1) × (t + 1) ô."
    },
    {
     "src": "img/s0299.jpg",
     "caption": "Đáp án ウ〜カ và nhận xét 採点講評 về lỗi 要素番号 của mảng hai chiều lcsl."
    }
   ],
   "traps": [
    "Viết カ = lcsl[s − 1, t − 1] vì quen “phần tử cuối là n − 1” — bảng có hàng 0 nên góc dưới phải là lcsl[s, t].",
    "So sánh S[n] với T[k] trong khi mảng đếm từ 0 — đúng phải là S[n − 1] và T[k − 1].",
    "Đảo エ và オ: điều kiện elseif là “ô trái lớn hơn ô trên”, nên エ là ô trái lcsl[n, k − 1]."
   ],
   "example": {
    "q": "次のプログラム中の［ ウ ］〜［ カ ］に入れる適切な字句を答えよ。ここで、配列S、Tの要素番号は0から始まり、lcslは(s + 1)行(t + 1)列の二次元配列で、0行目と0列目は0で初期化されている。<div class=\"formula\">for (n を 1 から s まで 1 ずつ増やす)<br>　for (k を 1 から t まで 1 ずつ増やす)<br>　　if (S[n − 1] が T[k − 1] と等しい)<br>　　　lcsl[n, k] ← ［ ウ ］<br>　　elseif (lcsl[n, k − 1] が lcsl[n − 1, k] より大きい)<br>　　　lcsl[n, k] ← ［ エ ］<br>　　else<br>　　　lcsl[n, k] ← ［ オ ］<br>　　endif<br>　endfor<br>endfor<br>return ［ カ ］</div>",
    "a": "<p><b>解答例：</b> ウ lcsl[n − 1, k − 1] + 1　エ lcsl[n, k − 1]　オ lcsl[n − 1, k]　カ lcsl[s, t]</p><ol><li>Dòng if so S[n − 1] với T[k − 1] = ký tự thứ n và thứ k → trường hợp đuôi giống → 左上 + 1 (ウ).</li><li>elseif: ô trái lcsl[n, k − 1] lớn hơn ô trên → lấy ô trái (エ); else → lấy ô trên lcsl[n − 1, k] (オ). Khi hai ô bằng nhau, lấy ô nào cũng ra cùng giá trị.</li><li>Vòng lặp chạy tới n = s, k = t, nên kết quả nằm ở lcsl[s, t] (カ).</li></ol><p>Thử lại bằng một ô: n = 3, k = 4 so S[2] = C với T[3] = A → khác → max(lcsl[3, 3] = 2, lcsl[2, 4] = 1) = 2, khớp ア của 設問2.</p>"
   },
   "quiz": [
    {
     "q": "配列X、Yの要素番号は0から始まる。先頭から7文字と5文字の最長共通部分列を求めるマスD[7,5]では、どの文字を比較するか。",
     "choices": [
      "X[6]とY[4]",
      "X[7]とY[5]",
      "X[8]とY[6]",
      "X[5]とY[7]"
     ],
     "answer": 0,
     "explain": "7 và 5 là độ dài tiền tố. Chỉ số cuối của từng tiền tố phải trừ 1 vì mảng đếm từ 0: X[6] và Y[4] (cả hai là B). X[7] và Y[5] là bẫy quên trừ 1 — đúng loại lỗi 要素番号 mà 採点講評 nêu."
    },
    {
     "q": "このプログラムの［ カ ］（returnで返す値）に入れる字句として、適切なものはどれか。ここで、lcslは(s + 1)行(t + 1)列で、0行目と0列目は0で初期化されている。",
     "choices": [
      "lcsl[s − 1, t − 1]",
      "lcsl[s, t]",
      "lcsl[s + 1, t + 1]",
      "lcsl[0, 0]"
     ],
     "answer": 1,
     "explain": "Bảng có hàng 0〜s và cột 0〜t; độ dài LCS của toàn bộ hai dãy nằm ở góc dưới phải lcsl[s, t]. lcsl[s − 1, t − 1] là bẫy trừ 1 thừa; lcsl[s + 1, t + 1] vượt ra ngoài mảng; lcsl[0, 0] luôn bằng 0."
    }
   ]
  },
  {
   "idx": 106,
   "t": 9936,
   "title_ja": "設問4：計算量",
   "title_vi": "Tính chi phí từ số ô",
   "body": "<p><b>設問4</b>: 「図4のプログラムの時間計算量を、sとtを用いてO(［キ］)で表せ」. Vòng ngoài chạy s lần, vòng trong t lần, phần xử lý bên trong (so sánh ký tự, gán một giá trị) tốn thời gian hằng số → tổng cộng s × t lần → đáp án <b>O(st)</b>. Chuỗi dài s và t tạo s × t ô cần tính. Mỗi ô chỉ so sánh ký tự rồi lấy một giá trị hoặc cộng 1. Thời gian O(s × t), bộ nhớ của bảng đầy đủ O(s × t).</p><p>Vì sao không dùng thẳng công thức đệ quy? 本文 viết: tính theo đệ quy nguyên dạng thì cùng một phép tính bị lặp đi lặp lại nhiều lần, nên kém hiệu quả. Ví dụ LCSL(n − 1, k − 1) bị gọi lại từ cả nhánh LCSL(n, k − 1) lẫn nhánh LCSL(n − 1, k). Lưu kết quả vào bảng và tính mỗi ô đúng một lần chính là 動的計画法 — cùng tư tưởng với memoization (メモ化) trong lập trình thực tế.</p><p>Với hai chuỗi ví dụ, cần 7 × 6 = 42 lần cập nhật và lưu 8 × 7 = 56 ô gồm biên. Nếu chỉ cần độ dài, có thể giữ hàng trước và hàng hiện tại. Muốn truy vết dãy cụ thể thì cần thêm thông tin.</p><p>Theo 採点講評, 問3 kỳ này là bài có tỷ lệ đúng toàn thể cao. Nắm thuật toán ở chương 1 và đã luyện điền bảng bằng tay thì hoàn toàn có thể nhắm điểm tối đa.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-31-106\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Hai vòng for lồng nhau, thân vòng tốn thời gian hằng số → s × t lần → <b>O(st)</b>.",
    "Đệ quy nguyên dạng lặp lại cùng một phép tính nhiều lần; <b>動的計画法</b> lưu vào bảng để mỗi ô chỉ tính một lần.",
    "Cả hai chuỗi dài gấp đôi → số ô gấp 4; với ví dụ 7 × 6 = 42 ô cần tính."
   ],
   "terms": [
    [
     "時間計算量",
     "じかんけいさんりょう",
     "Độ phức tạp thời gian",
     "Số bước tính theo kích thước đầu vào, biểu diễn bằng ký pháp O; ở đây O(st). Chuỗi dài gấp đôi: (2s)(2t) = 4st ô."
    ],
    [
     "オーダ記法",
     "オーダきほう",
     "Ký pháp O lớn",
     "Chỉ giữ bậc tăng trưởng chính, bỏ hằng số và bậc thấp: 3st + 5 → O(st)."
    ],
    [
     "二重ループ",
     "にじゅうループ",
     "Vòng lặp lồng hai tầng",
     "Vòng ngoài s lần × vòng trong t lần = st lần chạy thân vòng."
    ],
    [
     "メモ化",
     "メモか",
     "Ghi nhớ kết quả",
     "Lưu kết quả đã tính để không tính lại; cùng tư tưởng với 動的計画法."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/106.jpg",
     "caption": "設問4: hai vòng for lồng nhau → O(st); 動的計画法 tính mỗi ô một lần thay cho đệ quy lặp lại."
    }
   ],
   "traps": [
    "Viết O(s + t) vì nghĩ mỗi chuỗi chỉ duyệt một lần — hai vòng lồng nhau nên là tích s × t.",
    "Cho rằng đệ quy nguyên dạng cũng là O(st) — không lưu kết quả thì cùng một ô bị tính lại rất nhiều lần."
   ],
   "example": {
    "q": "図4のプログラム（二重のforループで、内側の処理は定数時間で終わる）の時間計算量を、sとtを用いてO(［ キ ］)で表せ。また、s = 7、t = 6 のとき、内側の処理は何回実行されるか答えよ。",
    "a": "<p><b>Đáp án: キ = st; 42 lần.</b></p><div class=\"formula\">Vòng ngoài: n = 1〜s → s lần<br>Vòng trong: k = 1〜t → t lần cho mỗi n<br>Tổng: s × t lần × (hằng số) → O(st)<br>s = 7, t = 6 → 7 × 6 = 42 lần</div><p>Hàng 0 và cột 0 chỉ khởi tạo, không nằm trong vòng lặp, nên không tính vào 42 lần. Bảng lưu (7 + 1) × (6 + 1) = 56 ô, nhưng chỉ 42 ô được tính bằng vòng lặp.</p>"
   },
   "quiz": [
    {
     "q": "二つの文字列の長さをそれぞれ2倍にする。初期化用の行と列を除き、LCSの表で計算するマスの数はどうなるか。",
     "choices": [
      "変わらない",
      "2倍になる",
      "4倍になる",
      "8倍になる"
     ],
     "answer": 2,
     "explain": "Số ô mới là (2s)(2t) = 4st, chưa tính hàng và cột biên — nên gấp 4 lần. “2倍” là bẫy khi chỉ nghĩ tới một chiều; thời gian chạy cũng tăng 4 lần vì O(st)."
    },
    {
     "q": "長さsの列と長さtの列の最長共通部分列の長さを、表を用いる動的計画法で求めるプログラムの時間計算量はどれか。",
     "choices": [
      "O(s + t)",
      "O(st)",
      "O(max(s, t))",
      "O(s²t²)"
     ],
     "answer": 1,
     "explain": "Bảng có s × t ô, mỗi ô tính trong thời gian hằng số → O(st), đúng đáp án ［キ］ của 設問4. O(s + t) hay O(max(s, t)) là khi chỉ duyệt mỗi dãy một lần; O(s²t²) là đếm thừa."
    }
   ]
  }
 ]
});
