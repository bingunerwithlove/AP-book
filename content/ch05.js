BOOK.add({
 "id": "ch05",
 "num": 5,
 "title_ja": "情報セキュリティ",
 "title_vi": "Bảo mật thông tin",
 "intro": "<p>Chương này gồm 4 mảng: cần bảo vệ cái gì (CIA, các đặc tính bổ sung, quản lý rủi ro), các thủ đoạn tấn công (Web, mật khẩu, kill chain, malware), mã hoá – chữ ký – xác thực, và các kỹ thuật phòng thủ cùng tổ chức – chế độ (WAF, ゼロトラスト, SPF/DKIM, DNSSEC, CSIRT/PSIRT, SBOM…). Theo phân tích 10 kỳ của bài giảng, 午前 có 100 câu bảo mật — khoảng 10 câu mỗi kỳ, nhiều nhất trong mọi lĩnh vực; ở 午後, 問1 (bắt buộc, 20 điểm) lần nào cũng là bảo mật, gần đây là サプライチェーン攻撃 (令和7年度 春期・秋期), ゼロトラスト (令和6年度春期) và quản lý mật khẩu (令和6年度秋期). Câu 午前 về bảo mật đặc biệt hay được ra lại gần như nguyên văn, nên hãy học theo cặp “thuật ngữ ↔ chống được cái gì, khác gì từ na ná”.</p>",
 "sections": [
  {
   "idx": 51,
   "t": 4734,
   "title_ja": "第5章 情報セキュリティ｜守るものと、攻撃の手口",
   "title_vi": "Bảo vệ cái gì: 7 đặc tính an toàn thông tin và quản lý rủi ro",
   "body": "<p>Trước khi học tấn công, phải biết mình <b>bảo vệ cái gì</b>. Theo JIS Q 27000:2019, an toàn thông tin là giữ được 3 đặc tính gọi tắt là <b>CIA</b>: <b>機密性</b> (Confidentiality – người không được phép thì không xem được; ví dụ phân quyền, mã hoá), <b>完全性</b> (Integrity – dữ liệu chính xác, không bị 改ざん; ví dụ hash, chữ ký số) và <b>可用性</b> (Availability – người được phép dùng được đúng lúc cần; ví dụ dự phòng, backup, chống DDoS).</p>\n<p>Thêm 4 đặc tính nữa: <b>真正性</b> – thực thể đúng là cái nó tự xưng (không phải なりすまし); <b>責任追跡性</b> – truy được ai đã làm gì (nhờ log); <b>否認防止</b> – chứng minh được hành vi để sau này không chối được (nhờ chữ ký số); <b>信頼性</b> – hành vi và kết quả nhất quán đúng như dự định. 令和7年度秋期 問41 hỏi đúng cặp định nghĩa của 真正性 và 信頼性 — hai từ na ná nhau, nên hãy học thuộc kèm câu định nghĩa.</p>\n<p>Phần thứ hai là quy trình xử lý rủi ro. <b>リスクアセスメント</b> chỉ gồm 3 bước: tìm ra rủi ro, đo độ lớn, rồi so với tiêu chí để quyết định có cần xử lý không (令和4年度秋期 問41). Độ lớn ấy (リスクレベル) được biểu diễn bằng tổ hợp <em>hậu quả</em> và <em>khả năng xảy ra</em> (令和4年度春期 問43). <b>リスク対応</b> là bước <b>sau</b>, không nằm trong assessment.</p>\n<div class=\"formula\">リスクアセスメント ＝ リスク特定 → リスク分析 → リスク評価　⇒ sau đó mới đến リスク対応</div>\n<p>Có 4 cách リスク対応: <b>回避</b> – bỏ hẳn hoạt động gây rủi ro (không cung cấp dịch vụ nguy hiểm); <b>低減</b> – giảm xác suất hoặc thiệt hại (phần mềm chống malware, đào tạo); <b>移転（共有）</b> – để bên khác gánh (bảo hiểm, thuê ngoài); <b>保有（受容）</b> – chấp nhận, không làm gì (thiệt hại nhỏ). Đề rất hay cho một ví dụ rồi hỏi nó thuộc cách nào.</p>",
   "key": [
    "Ba đặc tính cơ bản là <b>機密性・完全性・可用性</b> (CIA); JIS Q 27000:2019 bổ sung <b>真正性・責任追跡性・否認防止・信頼性</b> thành 7 đặc tính.",
    "<b>真正性</b> là 「エンティティが主張するとおりのものである」, còn <b>信頼性</b> là 「意図した動作と結果が一貫している」 — 令和7年度秋期 問41 hỏi đúng cặp này.",
    "<b>リスクアセスメント</b> chỉ gồm リスク特定 → リスク分析 → リスク評価; <b>リスク対応</b> là bước tách riêng, làm sau.",
    "Bốn cách リスク対応 là <b>回避</b> (bỏ hoạt động), <b>低減</b> (giảm xác suất/thiệt hại), <b>移転（共有）</b> (bảo hiểm, thuê ngoài) và <b>保有（受容）</b> (chấp nhận)."
   ],
   "terms": [
    [
     "機密性",
     "きみつせい",
     "Tính bí mật (confidentiality)",
     "Chỉ người được phép mới xem, dùng được thông tin."
    ],
    [
     "完全性",
     "かんぜんせい",
     "Tính toàn vẹn (integrity)",
     "Thông tin chính xác, không bị sửa đổi trái phép (改ざん)."
    ],
    [
     "可用性",
     "かようせい",
     "Tính sẵn sàng (availability)",
     "Người được phép dùng được thông tin khi cần."
    ],
    [
     "真正性",
     "しんせいせい",
     "Tính xác thực (authenticity)",
     "Thực thể đúng là cái mà nó tự xưng, không phải giả mạo."
    ],
    [
     "否認防止",
     "ひにんぼうし",
     "Chống chối bỏ (non-repudiation)",
     "Chứng minh được một hành vi để sau này không thể phủ nhận."
    ],
    [
     "リスクアセスメント",
     "",
     "Đánh giá rủi ro (tổng thể)",
     "Gồm リスク特定 → リスク分析 → リスク評価; không bao gồm リスク対応."
    ]
   ],
   "images": [
    {
     "src": "img/s0146.jpg",
     "caption": "Tổng quan chương: 午前 khoảng 10 câu bảo mật mỗi kỳ (nhiều nhất), 午後 問1 bắt buộc và các chủ đề 問1 gần đây."
    },
    {
     "src": "img/s0147.jpg",
     "caption": "Bảng 7 đặc tính theo JIS Q 27000:2019 kèm mã đề — chú ý câu định nghĩa của 真正性 và 信頼性."
    },
    {
     "src": "img/s0148.jpg",
     "caption": "Luồng リスクマネジメント: assessment gồm 3 bước, リスク対応 nằm ngoài; bảng 4 cách đối phó kèm ví dụ."
    }
   ],
   "traps": [
    "Ghép tráo định nghĩa: 「エンティティが主張するとおりのものである」 là <b>真正性</b>, không phải 信頼性; 「意図した動作と結果が一貫している」 mới là <b>信頼性</b>.",
    "Lựa chọn nói リスクアセスメント bao gồm cả リスク対応 là sai — assessment chỉ có 特定・分析・評価.",
    "Mua bảo hiểm là <b>移転</b>, không phải 低減 (xác suất bị tấn công không hề giảm); biết rủi ro mà không làm gì là <b>保有</b>.",
    "責任追跡性 (truy vết ai làm gì, nhờ log) khác 否認防止 (chứng minh để không chối được, nhờ chữ ký số)."
   ],
   "example": {
    "q": "次の対策を回避、低減、移転、保有に分類せよ。① 改修費が高い旧Webサービスを廃止する。② 情報漏えいに備えてサイバー保険に加入する。③ マルウェア対策ソフトを導入し、社員教育を行う。④ プリンター故障の損失は小さいため、追加対策をせず受け入れる。",
    "a": "<ol><li><b>回避</b> — loại bỏ chính hoạt động sinh ra rủi ro.</li><li><b>移転（共有）</b> — thiệt hại tài chính được chuyển cho công ty bảo hiểm gánh; bản thân xác suất bị tấn công không giảm.</li><li><b>低減</b> — giảm xác suất bị nhiễm và giảm khả năng nhân viên bị lừa.</li><li><b>保有（受容）</b> — biết rủi ro nhưng chấp nhận vì chi phí đối phó lớn hơn thiệt hại.</li></ol><p>Mẹo: tự hỏi “rủi ro còn không, và ai gánh?” — mất hẳn → 回避; nhỏ đi → 低減; còn nguyên nhưng bên khác trả tiền → 移転; còn nguyên và tự gánh → 保有.</p>"
   },
   "quiz": [
    {
     "q": "講義で扱うJIS Q 27000:2019の用語で、真正性の定義はどれか。",
     "choices": [
      "意図した動作と結果が一貫している",
      "エンティティが、主張するとおりのものである",
      "認可された者が、必要なときに情報を使える",
      "ある行為をしたことを、後から否定できないように証明できる"
     ],
     "answer": 1,
     "explain": "真正性 = đúng là cái nó tự xưng (đối lập với なりすまし). A là 信頼性 — đúng cặp dễ nhầm mà 令和7年度秋期 問41 khai thác; C là 可用性; D là 否認防止."
    },
    {
     "q": "リスクアセスメントに含まれない活動はどれか。",
     "choices": [
      "リスク特定",
      "リスク分析",
      "リスク評価",
      "リスク対応"
     ],
     "answer": 3,
     "explain": "リスクアセスメント = リスク特定 → リスク分析 → リスク評価 (令和4年度秋期 問41). リスク対応 (回避・低減・移転・保有) là bước tiếp theo, dựa trên kết quả đánh giá, nên không thuộc assessment."
    }
   ]
  },
  {
   "idx": 52,
   "t": 4834,
   "title_ja": "Web アプリケーションへの攻撃",
   "title_vi": "Tấn công ứng dụng Web: trộn lệnh vào dữ liệu đầu vào",
   "body": "<p>Hầu hết tấn công ứng dụng Web có chung một mẫu: chương trình ghép chuỗi người dùng nhập vào thành một <b>lệnh</b> (câu SQL, HTML, lệnh shell…), nên kẻ tấn công chỉ cần <b>trộn lệnh vào input</b> là input biến thành code. Vì vậy cách chống luôn là tách bạch “dữ liệu” với “lệnh” ngay tại chỗ dữ liệu được dùng — và mỗi tấn công có biện pháp của riêng nó.</p>\n<table><thead><tr><th>攻撃</th><th>Trộn gì / thủ đoạn</th><th>対策</th></tr></thead><tbody>\n<tr><td>SQLインジェクション</td><td>Một phần câu SQL, ví dụ <code>' OR '1'='1</code></td><td>プレースホルダ（バインド機構）</td></tr>\n<tr><td>クロスサイトスクリプティング（XSS）</td><td>Script, chạy trên trình duyệt của người dùng khác</td><td>出力時のエスケープ</td></tr>\n<tr><td>CSRF</td><td>Khiến người đang đăng nhập gửi request ngoài ý muốn</td><td>Kiểm tra トークン</td></tr>\n<tr><td>OSコマンドインジェクション</td><td>Lệnh của OS</td><td>Không dùng chức năng khởi động shell</td></tr>\n<tr><td>ディレクトリトラバーサル</td><td><code>../</code> để leo ngược thư mục, đọc file không công khai</td><td>Không cho tên file chứa đường dẫn</td></tr>\n<tr><td>クリックジャッキング</td><td>Phủ trang trong suốt để lừa click</td><td>X-Frame-Options</td></tr>\n</tbody></table>\n<p>Ví dụ プレースホルダ: thay vì ghép chuỗi <code>\"SELECT * FROM users WHERE id='\" + input + \"'\"</code>, ta viết <code>SELECT * FROM users WHERE id = ?</code> rồi gắn input vào sau. DB đã phân tích cú pháp câu lệnh từ trước, nên input chỉ còn là một giá trị, không thể đổi cấu trúc câu SQL. Còn エスケープ của XSS là đổi <code>&lt;</code> thành <code>&amp;lt;</code>… khi xuất ra HTML, để trình duyệt hiển thị chứ không chạy.</p>\n<p>Trong đề, bẫy kinh điển là <b>ghép lệch</b> tấn công với biện pháp: 令和7年度春期 問42 hỏi biện pháp chống OSコマンドインジェクション và đặt “dùng プレースホルダ của SQL” làm lựa chọn sai. Khi đọc đáp án, hãy tự hỏi: biện pháp này có chặn đúng loại lệnh bị trộn vào không?</p>",
   "key": [
    "Mỗi tấn công có biện pháp riêng: SQLインジェクション → <b>プレースホルダ（バインド機構）</b>, XSS → <b>出力時のエスケープ</b>, OSコマンドインジェクション → <b>không dùng chức năng khởi động shell</b>.",
    "CSRF chống bằng kiểm tra <b>トークン</b>, ディレクトリトラバーサル (<code>../</code>) chống bằng cách không cho tên file chứa đường dẫn, クリックジャッキング chống bằng <b>X-Frame-Options</b>.",
    "Bẫy kinh điển là ghép tấn công với biện pháp của tấn công khác — 令和7年度春期 問42 đặt プレースホルダ làm lựa chọn sai cho OSコマンドインジェクション.",
    "Khi đọc log: thấy <code>;</code> hay <code>|</code> nối lệnh OS (cat, ls…) là OSコマンドインジェクション, thấy <code>' OR</code> hay <code>UNION SELECT</code> là SQLインジェクション, thấy thẻ &lt;script&gt; là XSS, thấy <code>../</code> là ディレクトリトラバーサル."
   ],
   "terms": [
    [
     "SQLインジェクション",
     "",
     "SQL injection",
     "Trộn một phần câu SQL vào input để thao tác DB trái phép; chống bằng プレースホルダ."
    ],
    [
     "クロスサイトスクリプティング（XSS）",
     "",
     "Cross-site scripting",
     "Trộn script vào input để chạy trên trình duyệt người dùng khác; chống bằng エスケープ khi xuất."
    ],
    [
     "CSRF",
     "",
     "Giả mạo request liên trang",
     "Khiến người dùng đang đăng nhập gửi request ngoài ý muốn; chống bằng kiểm tra トークン."
    ],
    [
     "OSコマンドインジェクション",
     "",
     "OS command injection",
     "Trộn lệnh OS vào input để server thực thi; chống bằng cách không dùng chức năng gọi shell."
    ],
    [
     "ディレクトリトラバーサル",
     "",
     "Directory traversal",
     "Dùng ../ leo ngược thư mục để đọc file không công khai."
    ],
    [
     "プレースホルダ（バインド機構）",
     "",
     "Placeholder / bind variable",
     "Cố định cấu trúc câu SQL trước, input chỉ được gắn vào như một giá trị."
    ]
   ],
   "images": [
    {
     "src": "img/s0149.jpg",
     "caption": "Bảng 6 tấn công Web: thủ đoạn và biện pháp tương ứng — học theo từng hàng ngang."
    },
    {
     "src": "img/s0150.jpg",
     "caption": "演習24: dòng log chứa ;cat%20/etc/passwd (令和7年度春期 問36)."
    },
    {
     "src": "img/s0151.jpg",
     "caption": "Lời giải 演習24: dấu ; tách lệnh, cat /etc/passwd là lệnh OS → OSコマンドインジェクション."
    }
   ],
   "traps": [
    "Biện pháp bị tráo: プレースホルダ chỉ chống SQLインジェクション; với OSコマンドインジェクション phải là 「シェルを起動できる機能を使わない」 (令和7年度春期 問42).",
    "XSS chống bằng エスケープ <b>khi xuất</b> (出力時); mã hoá đường truyền bằng TLS không ngăn được XSS.",
    "CSRF lợi dụng phiên đăng nhập của nạn nhân — biện pháp là kiểm tra トークン, không phải エスケープ."
   ],
   "example": {
    "q": "Webサーバのログを監査したところ、利用者名として受け取った文字列の一部がOSへの命令として解釈されるおそれが判明した。該当する脆弱性の名称と、アプリケーション側の対策を一つ答えよ。",
    "a": "Đây là <b>OSコマンドインジェクション</b>. Dữ liệu do người dùng nhập có thể bị hiểu thành lệnh hệ điều hành. Ưu tiên API chuyên dụng không gọi shell và kiểm tra giá trị đầu vào theo danh sách hợp lệ."
   },
   "quiz": [
    {
     "q": "OSコマンドインジェクションの防止に最も有効な対策はどれか。",
     "choices": [
      "SQL文の組立てにプレースホルダを利用する",
      "Webページへの出力時に特殊文字をエスケープする",
      "外部から受け取った値をOSのシェルに渡さない（シェルを起動できる機能を使わない）",
      "レスポンスヘッダーにX-Frame-Optionsを設定する"
     ],
     "answer": 2,
     "explain": "OSコマンドインジェクション trộn lệnh OS vào input, nên cách chống gốc rễ là không để input đi tới shell (令和7年度春期 問42). A là biện pháp của SQLインジェクション — đúng là lựa chọn sai từng xuất hiện trong đề thật; B là của XSS; D là của クリックジャッキング."
    },
    {
     "q": "銀行サイトにログイン中の利用者が別サイトを閲覧した際、本人の意図しない振込要求がブラウザから送信された。この事象と対策の組合せはどれか。",
     "choices": [
      "XSS — 出力時のエスケープ",
      "CSRF — トークンの確認",
      "クリックジャッキング — プレースホルダ",
      "ディレクトリトラバーサル — X-Frame-Options"
     ],
     "answer": 1,
     "explain": "Lợi dụng phiên đăng nhập của nạn nhân để gửi request ngoài ý muốn là CSRF: server nhúng một トークン bí mật vào form và kiểm tra nó, request giả từ site khác không có token nên bị từ chối. Các lựa chọn còn lại đều ghép lệch tấn công với biện pháp."
    }
   ]
  },
  {
   "idx": 53,
   "t": 4933,
   "title_ja": "パスワードを狙う攻撃",
   "title_vi": "Tấn công nhắm vào mật khẩu, thiết bị và con người",
   "body": "<p>Các tấn công mật khẩu được đặt tên theo <b>cái gì cố định, cái gì thay đổi</b>. <b>ブルートフォース攻撃</b> thử mọi chuỗi có thể cho một ID; <b>辞書攻撃</b> chỉ thử danh sách từ hay dùng; <b>リバースブルートフォース攻撃</b> làm ngược lại – cố định một mật khẩu phổ biến (như 123456) rồi đổi ID liên tục, nên né được cơ chế khoá tài khoản theo số lần sai của từng ID. <b>パスワードリスト攻撃</b> dùng cặp ID/mật khẩu bị lộ từ site khác để thử đăng nhập site này (令和6年度秋期 問40) – chỉ thành công vì người dùng <b>dùng lại</b> mật khẩu (使い回し).</p>\n<p><b>レインボーテーブル攻撃</b> nhắm vào file hash mật khẩu bị đánh cắp: kẻ tấn công dùng bảng tính sẵn, quản lý cặp 平文 ↔ ハッシュ値 dưới dạng chuỗi (chain), để tra ngược từ hash ra mật khẩu gốc rất nhanh (令和4年度春期 問42・令和5年度秋期 問36, cùng văn bản). Phía lưu trữ chống bằng 2 kỹ thuật: <b>ソルト</b> – thêm một chuỗi khác nhau cho từng user trước khi hash, nên cùng mật khẩu vẫn ra hash khác và bảng tính sẵn trở nên vô dụng; <b>ストレッチング</b> – lặp hàm hash rất nhiều lần, khiến mỗi lần đoán tốn thời gian gấp bội (令和7年度春期 問44 hỏi mô tả của ストレッチング).</p>\n<p><b>サイドチャネル攻撃</b> không phá thuật toán mà <b>quan sát chính thiết bị</b>: đo thời gian xử lý, điện năng tiêu thụ, sóng điện từ phát ra khi thiết bị đang mã hoá để suy ra khoá bí mật. Ra 4/10 kỳ và đáp án đúng luôn là “đo đại lượng vật lý”; các lựa chọn sai là giải bằng toán (線形解読法, 差分解読法), thử hết (総当たり) hay nhìn trộm qua vai (ショルダーハッキング).</p>\n<p>Nhắm vào con người: <b>ソーシャルエンジニアリング</b> lợi dụng kẽ hở tâm lý (nhìn trộm, gọi điện giả danh, lục thùng rác); <b>標的型攻撃</b> nhắm một tổ chức cụ thể bằng mail giả dạng công việc kèm malware; <b>水飲み場型攻撃</b> sửa đổi site mà mục tiêu hay xem rồi phục sẵn ở đó.</p>",
   "key": [
    "<b>パスワードリスト攻撃</b> dùng cặp ID/mật khẩu bị lộ từ site khác — chỉ hiệu quả vì người dùng dùng lại mật khẩu (使い回し).",
    "<b>レインボーテーブル攻撃</b> tra bảng chuỗi 平文 ↔ ハッシュ値 để tìm mật khẩu từ hash; phía lưu trữ chống bằng <b>ソルト</b> (mỗi user một chuỗi riêng) và <b>ストレッチング</b> (lặp hash nhiều lần).",
    "<b>サイドチャネル攻撃</b> đo đại lượng vật lý (thời gian xử lý, điện năng, sóng điện từ); lựa chọn “giải bằng toán học” hay “nhìn trộm” đều sai.",
    "<b>標的型攻撃</b> nhắm một tổ chức cụ thể; <b>水飲み場型攻撃</b> cài bẫy ở site mà mục tiêu hay truy cập."
   ],
   "terms": [
    [
     "パスワードリスト攻撃",
     "",
     "Tấn công danh sách mật khẩu (credential stuffing)",
     "Thử cặp ID/mật khẩu bị lộ từ site khác lên một site khác."
    ],
    [
     "リバースブルートフォース攻撃",
     "",
     "Brute force ngược",
     "Cố định mật khẩu, thay ID liên tục để né cơ chế khoá tài khoản."
    ],
    [
     "レインボーテーブル攻撃",
     "",
     "Tấn công bảng cầu vồng (rainbow table)",
     "Dùng bảng chuỗi 平文 – ハッシュ値 tính sẵn để tìm mật khẩu gốc từ hash."
    ],
    [
     "ソルト／ストレッチング",
     "",
     "Salt / Stretching",
     "Salt: thêm chuỗi riêng cho từng user trước khi hash; Stretching: lặp hash nhiều lần."
    ],
    [
     "サイドチャネル攻撃",
     "",
     "Tấn công kênh kề (side-channel)",
     "Đo thời gian xử lý, điện năng, sóng điện từ của thiết bị để suy ra khoá bí mật."
    ],
    [
     "水飲み場型攻撃",
     "みずのみばがたこうげき",
     "Tấn công kiểu hố nước (watering hole)",
     "Sửa đổi site mà mục tiêu hay truy cập rồi chờ nạn nhân vào."
    ]
   ],
   "images": [
    {
     "src": "img/s0152.jpg",
     "caption": "Bảng tấn công mật khẩu: so sánh cái gì cố định, cái gì thay đổi; ソルト và ストレッチング ở cuối slide."
    },
    {
     "src": "img/s0153.jpg",
     "caption": "Tấn công vào vật lý, con người, thiết bị; dòng cuối liệt kê các lựa chọn bẫy của サイドチャネル攻撃."
    }
   ],
   "traps": [
    "パスワードリスト攻撃 (cặp ID/mật khẩu bị lộ) ≠ 辞書攻撃 (danh sách từ thông dụng) ≠ ブルートフォース攻撃 (thử mọi chuỗi).",
    "「線形解読法」「差分解読法」 (phân tích mật mã bằng toán) hay 「ショルダーハッキング」 (nhìn trộm qua vai) <b>không phải</b> サイドチャネル攻撃.",
    "ソルト là thêm chuỗi khác nhau cho mỗi user; ストレッチング là lặp hash nhiều lần — đề hỏi một cái thì cái kia thường nằm sẵn trong lựa chọn sai."
   ],
   "example": {
    "q": "他社サービスから認証情報が漏えいした。自社サービスでの被害を抑えるため、利用者へ勧める対策と、運営側で追加できる認証対策を一つずつ挙げ、それぞれの効果を説明せよ。",
    "a": "Người dùng nên thay mật khẩu đã dùng lại và dùng mật khẩu riêng cho từng dịch vụ. Phía vận hành có thể bật xác thực đa yếu tố. Khi đó, chỉ biết mật khẩu chưa đủ để đăng nhập."
   },
   "quiz": [
    {
     "q": "社員がパスワードを入力する際の、のぞき見による情報漏えいを防ぐ対策はどれか。",
     "choices": [
      "画面や手元を他人から見えにくい配置にする",
      "ファイルサーバの空き容量を増やす",
      "バックアップの実行時刻を変更する",
      "メールの添付容量を制限する"
     ],
     "answer": 0,
     "explain": "のぞき見 là nhìn trộm. Điều chỉnh vị trí màn hình, che bàn phím và hạn chế người đứng phía sau giúp ngăn lộ thông tin ngay khi nhập."
    },
    {
     "q": "パスワードの保存時に用いるストレッチングの説明はどれか。",
     "choices": [
      "利用者ごとに異なる文字列をパスワードに付加してからハッシュ化する",
      "一定回数ログインに失敗したアカウントをロックする",
      "パスワードを共通鍵暗号で暗号化し、鍵を別の場所に保管する",
      "ハッシュ化を何度も繰り返し、1回の試行にかかる時間を長くする"
     ],
     "answer": 3,
     "explain": "ストレッチング = lặp hash nhiều lần (令和7年度春期 問44). A là ソルト — lựa chọn dễ nhầm nhất; B là khoá tài khoản (chống thử trực tuyến, không bảo vệ được file hash bị lộ); C là mã hoá, lộ khoá là giải ngược được nên không phải cách lưu mật khẩu chuẩn."
    },
    {
     "q": "サイドチャネル攻撃の説明はどれか。",
     "choices": [
      "暗号処理中の処理時間や消費電力、電磁波などを測定して、秘密鍵を推定する",
      "平文と暗号文の組を大量に集め、線形近似を利用して鍵を推定する",
      "利用者がパスワードを入力する様子を、肩越しにのぞき見る",
      "考えられる全ての鍵を順番に試して、暗号文を解読する"
     ],
     "answer": 0,
     "explain": "サイドチャネル攻撃 đo đại lượng vật lý rò rỉ ra khi thiết bị xử lý mã hoá — 4/10 kỳ đáp án đều là ý này. B là 線形解読法 (giải bằng toán), C là ショルダーハッキング, D là 総当たり — đều là bẫy quen thuộc."
    }
   ]
  },
  {
   "idx": 54,
   "t": 5016,
   "title_ja": "攻撃の段階と、マルウェア",
   "title_vi": "Các giai đoạn tấn công (サイバーキルチェーン) và mã độc",
   "body": "<p><b>サイバーキルチェーン</b> chia một cuộc tấn công có chủ đích thành 7 giai đoạn. Biết mô hình này giúp bên phòng thủ nhận ra kẻ địch đang ở bước nào và chặn càng sớm càng tốt.</p>\n<div class=\"formula\">偵察 → 武器化 → 配送 → エクスプロイト → インストール → 遠隔操作 → 目的の実行</div>\n<p>Ví dụ một vụ 標的型攻撃: kẻ tấn công đọc SNS, thông tin công khai để tìm nhân viên phòng kế toán (<b>偵察</b>); tạo file Word kèm mã độc (<b>武器化</b>); gửi mail giả hoá đơn (<b>配送</b>); nạn nhân mở file, mã tấn công lợi dụng lỗ hổng trên PC để chạy (<b>エクスプロイト</b>); malware được cài vào máy (<b>インストール</b>); máy bị điều khiển từ xa qua C&amp;Cサーバ (<b>遠隔操作</b>); cuối cùng dữ liệu bị lấy cắp hay mã hoá (<b>目的の実行</b>).</p>\n<p>Dạng câu hỏi: cho một hành vi, hỏi thuộc giai đoạn nào — đã ra 2 lần: “điều tra mục tiêu qua SNS” là 偵察 (令和4年度春期 問37), “lợi dụng lỗ hổng trên PC mục tiêu để chạy công cụ tấn công” là エクスプロイト (令和7年度秋期 問36).</p>\n<p>Thuật ngữ mã độc đi kèm: <b>ボットネット</b> là mạng lưới rất nhiều thiết bị bị chiếm, nhận lệnh từ xa từ <b>C&amp;Cサーバ</b> (令和5年度春期 問36). <b>ランサムウェア</b> mã hoá dữ liệu rồi đòi tiền chuộc; biện pháp giảm thiệt hại được chấm đúng là backup vào <b>WORM</b> ストレージ — ghi một lần rồi không sửa được, nên ransomware cũng không mã hoá đè lên được (令和5年度秋期 問43). Backup vào thư mục chia sẻ trên mạng là sai, vì PC bị nhiễm truy cập được thư mục đó và mã hoá luôn bản backup. <b>ダークネット</b> là dải địa chỉ IP có thể định tuyến tới nhưng không được dùng; gói tin bay tới đó hầu như đều là quét tìm mục tiêu, nên được dùng để quan sát xu hướng tấn công (令和6年度秋期 問38).</p>",
   "key": [
    "<b>サイバーキルチェーン</b> chia tấn công thành 7 giai đoạn: 偵察 → 武器化 → 配送 → エクスプロイト → インストール → 遠隔操作 → 目的の実行.",
    "Điều tra mục tiêu qua SNS là <b>偵察</b>; lợi dụng lỗ hổng trên PC mục tiêu để chạy mã tấn công là <b>エクスプロイト</b>.",
    "Chống ランサムウェア bằng backup vào <b>WORM</b> ストレージ (ghi một lần, không sửa được); backup lên thư mục chia sẻ trên mạng sẽ bị mã hoá theo.",
    "<b>ダークネット</b> là dải IP không dùng — gói tin đến đó hầu như chắc chắn là quét/tấn công, nên dùng để quan sát xu hướng tấn công."
   ],
   "terms": [
    [
     "サイバーキルチェーン",
     "",
     "Chuỗi tấn công mạng (cyber kill chain)",
     "Mô hình chia tấn công có chủ đích thành 7 giai đoạn."
    ],
    [
     "偵察",
     "ていさつ",
     "Trinh sát",
     "Giai đoạn đầu: thu thập thông tin về tổ chức, người mục tiêu qua SNS, thông tin công khai."
    ],
    [
     "エクスプロイト",
     "",
     "Khai thác lỗ hổng (exploit)",
     "Lợi dụng lỗ hổng trên máy mục tiêu để chạy mã tấn công."
    ],
    [
     "C&Cサーバ",
     "シーアンドシーサーバ",
     "Máy chủ ra lệnh và điều khiển",
     "Server ra lệnh từ xa cho các máy bị chiếm (ボットネット)."
    ],
    [
     "WORM",
     "",
     "Ghi một lần, đọc nhiều lần",
     "Write Once Read Many: dữ liệu đã ghi không sửa, xoá được — hợp để giữ backup chống ransomware."
    ],
    [
     "ダークネット",
     "",
     "Darknet (dải IP không dùng)",
     "Không gian địa chỉ IP chưa dùng; gói tin tới đó thường là quét tìm mục tiêu."
    ]
   ],
   "images": [
    {
     "src": "img/s0154.jpg",
     "caption": "7 giai đoạn サイバーキルチェーン, ví dụ 偵察 và エクスプロイト kèm mã đề; ボットネット, ランサムウェア (WORM), ダークネット."
    }
   ],
   "traps": [
    "Backup lên thư mục chia sẻ (共有フォルダ) trên mạng không an toàn trước ransomware — nó bị mã hoá cùng lúc. Đáp án đúng là WORM.",
    "武器化 là chuẩn bị công cụ <b>ở phía kẻ tấn công</b>; エクスプロイト là mã chạy <b>trên máy nạn nhân</b> nhờ lỗ hổng — đừng nhầm hai bước này.",
    "ダークネット trong đề AP là dải IP chưa dùng, không phải “dark web” (các site ẩn danh trên mạng)."
   ],
   "example": {
    "q": "不審なメールの受信、端末での不正プログラムの実行、外部への不審な通信、顧客データの流出が報告された。各段階で確認すべき記録を挙げ、被害拡大を防ぐ初動を説明せよ。",
    "a": "Đối chiếu nhật ký cổng thư, cảnh báo bảo vệ thiết bị, nhật ký kết nối và lịch sử truy cập dữ liệu theo thời gian. Cô lập máy bị ảnh hưởng, thông báo nhóm ứng cứu, bảo toàn bằng chứng và đánh giá phạm vi trước khi khôi phục."
   },
   "quiz": [
    {
     "q": "サイバーキルチェーンにおいて、公開情報から対象組織の情報を調べる段階はどれか。",
     "choices": [
      "配送",
      "武器化",
      "エクスプロイト",
      "偵察"
     ],
     "answer": 3,
     "explain": "Thu thập thông tin về mục tiêu là giai đoạn đầu tiên, 偵察 (令和4年度春期 問37). 武器化 là tạo công cụ tấn công, 配送 là gửi tới nạn nhân (mail…), エクスプロイト là lợi dụng lỗ hổng trên máy nạn nhân để chạy mã."
    },
    {
     "q": "ランサムウェアによる被害を抑え、データの復旧に備える対策として最も有効なものはどれか。",
     "choices": [
      "WORMストレージにバックアップを取得する",
      "業務PCからアクセスできるネットワーク上の共有フォルダにバックアップを取得する",
      "重要なファイルをパスワード付きZIPにして保存する",
      "PCのディスクをRAID1でミラーリングする"
     ],
     "answer": 0,
     "explain": "WORM không ghi đè được nên ransomware không mã hoá được bản backup (令和5年度秋期 問43). B: thư mục chia sẻ mà PC nhiễm truy cập được sẽ bị mã hoá cùng lúc; C: ransomware vẫn mã hoá được cả file ZIP; D: RAID1 ghi đồng thời nên dữ liệu bị mã hoá cũng được nhân đôi."
    }
   ]
  },
  {
   "idx": 55,
   "t": 5055,
   "title_ja": "第5章 情報セキュリティ｜暗号・署名・認証",
   "title_vi": "Mã hoá khoá chung, khoá công khai và chữ ký số",
   "body": "<p>Có 2 kiểu mã hoá. <b>共通鍵暗号</b> dùng <b>cùng một khoá</b> để mã hoá và giải mã (復号) — nhanh, tiêu biểu là AES — nhưng mỗi cặp người liên lạc cần một khoá riêng và phải tìm cách trao khoá an toàn. <b>公開鍵暗号</b> dùng <b>cặp khoá</b>: khoá công khai (公開鍵) công bố cho mọi người, khoá bí mật (秘密鍵) chỉ chủ sở hữu giữ — chậm, tiêu biểu là RSA và 楕円曲線暗号 (楕円曲線暗号 đạt độ an toàn như RSA với khoá ngắn hơn, 令和5年度秋期 問37).</p>\n<div class=\"formula\">n người liên lạc từng đôi một:<br>共通鍵暗号: n(n−1)/2 khoá (bằng số cặp)<br>公開鍵暗号: 2n khoá (mỗi người 1 cặp) — đáp án của 令和6年度春期 問38</div>\n<p>Thực tế người ta kết hợp ưu điểm của cả hai: <b>ハイブリッド暗号</b> — dữ liệu được mã hoá bằng khoá chung (nhanh), chỉ riêng khoá chung đó được mã hoá bằng khoá công khai của người nhận rồi gửi kèm. TLS hoạt động theo kiểu này.</p>\n<p>Dùng khoá nào là do <b>mục đích</b> quyết định:</p>\n<ul><li><b>Giữ bí mật</b>: mã hoá bằng <b>khoá công khai của người nhận</b> → chỉ người nhận (có khoá bí mật) giải được.</li><li><b>デジタル署名</b>: người gửi ký bằng <b>khoá bí mật của mình</b>, người nhận kiểm tra (検証) bằng <b>khoá công khai của người gửi</b>. Vì chỉ chính chủ có khoá bí mật nên chứng minh được “đúng người này tạo ra” (令和5年度春期 問38).</li></ul>\n<p>Khi ký, người ta không mã hoá cả thông điệp mà tính <b>giá trị băm (ダイジェスト)</b> của nó rồi mã hoá giá trị đó bằng khoá bí mật. Người nhận tự tính lại hash của thông điệp nhận được và so với giá trị khôi phục từ chữ ký bằng khoá công khai: <b>khớp</b> nghĩa là đúng người gửi <b>và</b> nội dung không bị 改ざん.</p>",
   "key": [
    "<b>共通鍵暗号</b> nhanh (AES) nhưng n người cần n(n−1)/2 khoá; <b>公開鍵暗号</b> chậm (RSA, 楕円曲線暗号) nhưng chỉ cần 2n khoá (mỗi người 1 cặp).",
    "Mã hoá để giữ bí mật dùng <b>khoá công khai của người nhận</b>; chữ ký số dùng <b>khoá bí mật của người gửi</b> để ký và <b>khoá công khai của người gửi</b> để kiểm tra.",
    "<b>ハイブリッド暗号</b> (như TLS) mã hoá dữ liệu bằng khoá chung, còn khoá chung thì được mã hoá bằng khoá công khai của người nhận.",
    "Chữ ký số mã hoá <b>giá trị băm</b> (ダイジェスト) của thông điệp chứ không phải cả thông điệp; hash khớp nghĩa là xác nhận được người gửi và không bị 改ざん."
   ],
   "terms": [
    [
     "共通鍵暗号",
     "きょうつうかぎあんごう",
     "Mã hoá khoá chung (đối xứng)",
     "Mã hoá và giải mã dùng cùng một khoá; nhanh; ví dụ AES."
    ],
    [
     "公開鍵暗号",
     "こうかいかぎあんごう",
     "Mã hoá khoá công khai (bất đối xứng)",
     "Dùng cặp khoá công khai/bí mật; chậm; ví dụ RSA, 楕円曲線暗号."
    ],
    [
     "ハイブリッド暗号",
     "",
     "Mã hoá lai",
     "Dữ liệu mã hoá bằng khoá chung, khoá chung mã hoá bằng khoá công khai của người nhận."
    ],
    [
     "デジタル署名",
     "デジタルしょめい",
     "Chữ ký số",
     "Ký bằng khoá bí mật người gửi, kiểm tra bằng khoá công khai người gửi."
    ],
    [
     "楕円曲線暗号",
     "だえんきょくせんあんごう",
     "Mã hoá đường cong elliptic",
     "Một loại 公開鍵暗号, an toàn tương đương RSA với độ dài khoá ngắn hơn."
    ],
    [
     "復号",
     "ふくごう",
     "Giải mã",
     "Đưa bản mã về bản rõ (平文); đồng âm với 複合 (phức hợp) nhưng trong đề luôn viết 復号."
    ]
   ],
   "images": [
    {
     "src": "img/s0156.jpg",
     "caption": "So sánh 共通鍵暗号 và 公開鍵暗号: khoá, tốc độ, ví dụ và số khoá cho n người (n(n−1)/2 so với 2n)."
    },
    {
     "src": "img/s0157.jpg",
     "caption": "Sơ đồ dùng khoá: mã hoá bằng khoá công khai của người nhận; ký bằng khoá bí mật của người gửi."
    }
   ],
   "traps": [
    "Mã hoá để gửi bí mật mà chọn “khoá công khai của người <b>gửi</b>” là sai — chỉ khoá công khai của người nhận mới bảo đảm chỉ người nhận giải được.",
    "Kiểm tra chữ ký dùng khoá <b>công khai</b> của <b>người gửi</b>, không phải khoá bí mật của người nhận (令和5年度春期 問38).",
    "Đếm khoá: nhầm n(n−1)/2 (共通鍵) với 2n (公開鍵), hoặc tính n(n−1) mà quên chia 2."
   ],
   "example": {
    "q": "BobはAliceが作成したメッセージMとデジタル署名Sを受信した。Bobは誰のどの鍵を使って署名を検証するか。Mが途中で改変された場合の結果と、署名だけでMの秘密を保てるかを説明せよ。",
    "a": "Bob dùng khóa công khai đã xác thực của Alice và chức năng xác minh chữ ký của thư viện chuẩn để kiểm tra cặp M và S. Nếu nội dung bị sửa thì chữ ký gốc không còn xác minh được. Muốn giữ bí mật nội dung, phải bảo vệ thêm bằng mã hóa."
   },
   "quiz": [
    {
     "q": "RSAを用いたデジタル署名を検証するとき、受信者はどの鍵を使うか。",
     "choices": [
      "受信者の秘密鍵",
      "受信者の公開鍵",
      "送信者の秘密鍵",
      "送信者の公開鍵"
     ],
     "answer": 3,
     "explain": "Người gửi ký bằng khoá bí mật của mình, nên chỉ khoá công khai của người gửi kiểm tra được (令和5年度春期 問38). Khoá của người nhận dùng cho mã hoá giữ bí mật, không liên quan tới kiểm tra chữ ký; khoá bí mật của người gửi thì người nhận không có."
    },
    {
     "q": "50人が共通鍵暗号で通信する。各2人の組に異なる鍵を一つずつ用意するとき、必要な鍵の総数は幾つか。",
     "choices": [
      "100",
      "1225",
      "2450",
      "2500"
     ],
     "answer": 1,
     "explain": "Số cặp = 50 × 49 ÷ 2 = 1225. 2450 là quên chia 2 (cặp A–B và B–A dùng chung một khoá), 2500 là n², còn 100 = 2n là số khoá nếu dùng 公開鍵暗号."
    }
   ]
  },
  {
   "idx": 56,
   "t": 5143,
   "title_ja": "ハッシュ関数の性質",
   "title_vi": "Hàm băm, PKI – chứng chỉ số và các phương thức xác thực",
   "body": "<p><b>ハッシュ関数</b> biến dữ liệu độ dài bất kỳ thành giá trị độ dài cố định (SHA-256 cho ra 256 bit); chỉ cần đổi 1 ký tự là hash thay đổi hoàn toàn. Hàm băm dùng cho bảo mật phải “khó” theo 3 nghĩa: <b>原像計算困難性</b> (= <b>一方向性</b>) – từ hash không tìm ra thông điệp gốc; <b>第2原像計算困難性</b> – cho trước một thông điệp, không tìm được thông điệp <em>khác</em> cùng hash; <b>衝突発見困難性</b> – không tìm được <em>bất kỳ</em> 2 thông điệp nào cùng hash. Hash <b>không phải mã hoá</b>: không có khoá nào để giải ngược.</p>\n<p><b>PKI (公開鍵基盤)</b> trả lời câu hỏi “khoá công khai này có đúng là của người đó không?”. <b>認証局 (CA)</b> xác minh chủ sở hữu rồi ký lên khoá công khai cùng thông tin chủ sở hữu, phát hành <b>デジタル証明書</b>: サーバ証明書 chứng minh Web server là thật (dùng trong TLS), <b>コードサイニング証明書</b> xác nhận nhà phát hành phần mềm (令和7年度秋期 問37). Khi khoá bí mật bị lộ…, chứng chỉ bị vô hiệu trước hạn — gọi là <b>失効</b>. <b>CRL</b> là danh sách số serial của chứng chỉ đã 失効 trong thời hạn hiệu lực (令和7年度秋期 問39); <b>OCSP</b> hỏi trực tuyến tình trạng 失効 của chứng chỉ ngay lúc cần (令和4年度秋期 問38・令和7年度春期 問38).</p>\n<p>Về xác thực: <b>多要素認証</b> kết hợp ít nhất 2 loại <em>khác nhau</em> trong 知識 (mật khẩu), 所持 (smartphone, thẻ IC), 生体 (vân tay). <b>チャレンジレスポンス認証</b>: server gửi số ngẫu nhiên (challenge) khác nhau mỗi lần, client trả về giá trị tính từ mật khẩu và challenge — mật khẩu không bao giờ chạy trên mạng nên bị nghe lén vẫn an toàn (令和4年度春期 問38). <b>リスクベース認証</b> chỉ đòi xác thực thêm khi đăng nhập từ môi trường bất thường; 3Dセキュア2.0 áp dụng ý này cho thanh toán thẻ (令和6年度春期 問35). <b>SAML</b> là đặc tả trao đổi thông tin xác thực, cấp quyền giữa các hệ thống, dùng cho シングルサインオン (令和4年度春期 問36・令和6年度秋期 問37).</p>",
   "key": [
    "<b>原像計算困難性</b> chính là <b>一方向性</b> (không suy ngược từ hash ra bản gốc); <b>第2原像計算困難性</b> là không tìm được thông điệp khác cùng hash với một thông điệp cho trước; <b>衝突発見困難性</b> là không tìm được bất kỳ cặp nào cùng hash.",
    "<b>CRL</b> là danh sách số serial của chứng chỉ bị 失効 trong thời hạn hiệu lực; <b>OCSP</b> hỏi trực tuyến tình trạng 失効 của một chứng chỉ.",
    "<b>多要素認証</b> phải kết hợp từ 2 loại khác nhau trong 知識・所持・生体 — hai mật khẩu vẫn chỉ là một yếu tố.",
    "<b>チャレンジレスポンス認証</b> không gửi mật khẩu qua mạng; <b>SAML</b> chuyển kết quả xác thực giữa các hệ thống (SSO) qua trình duyệt, mật khẩu không được gửi tới cloud."
   ],
   "terms": [
    [
     "原像計算困難性",
     "げんぞうけいさんこんなんせい",
     "Khó tìm ảnh gốc (preimage resistance)",
     "Tức 一方向性: từ giá trị băm không tìm được thông điệp gốc."
    ],
    [
     "CRL（証明書失効リスト）",
     "しょうめいしょしっこうリスト",
     "Danh sách thu hồi chứng chỉ",
     "Danh sách số serial của chứng chỉ bị vô hiệu trước hạn."
    ],
    [
     "OCSP",
     "",
     "Giao thức kiểm tra trạng thái chứng chỉ trực tuyến",
     "Hỏi trực tuyến xem một chứng chỉ có bị 失効 hay không."
    ],
    [
     "多要素認証",
     "たようそにんしょう",
     "Xác thực đa yếu tố",
     "Kết hợp ít nhất 2 loại khác nhau: 知識・所持・生体."
    ],
    [
     "チャレンジレスポンス認証",
     "チャレンジレスポンスにんしょう",
     "Xác thực thách thức – phản hồi",
     "Trả về giá trị tính từ mật khẩu và số ngẫu nhiên server gửi; mật khẩu không đi trên mạng."
    ],
    [
     "SAML",
     "サムル",
     "Ngôn ngữ đánh dấu xác nhận bảo mật (SAML)",
     "Đặc tả trao đổi thông tin xác thực, cấp quyền giữa các hệ thống; dùng cho シングルサインオン."
    ]
   ],
   "images": [
    {
     "src": "img/s0158.jpg",
     "caption": "Ba tính chất 困難性 của hàm băm — chú ý 原像計算困難性 = 一方向性, và hash không phải mã hoá."
    },
    {
     "src": "img/s0159.jpg",
     "caption": "PKI: CA, サーバ証明書, コードサイニング証明書, CRL, OCSP kèm mã đề."
    },
    {
     "src": "img/s0160.jpg",
     "caption": "Các phương thức xác thực: 多要素, チャレンジレスポンス, リスクベース, 3Dセキュア2.0, SAML."
    }
   ],
   "traps": [
    "「CRLには全ての証明書の有効期限が載っている」 là sai — CRL chỉ liệt kê số serial của chứng chỉ đã bị 失効.",
    "Mật khẩu + câu hỏi bí mật (cả hai đều là 知識) <b>không phải</b> 多要素認証.",
    "Hash không phải mã hoá: lựa chọn kiểu “dùng khoá để khôi phục dữ liệu gốc từ hash” là sai.",
    "Trong SAML, mật khẩu không được gửi sang cloud; thứ đi qua trình duyệt là kết quả xác thực (SAMLアサーション)."
   ],
   "example": {
    "q": "社内認証サーバのアカウントを使ってクラウド上のSaaSにログインする。SAMLによるシングルサインオンでの認証の流れを説明し、利用者のパスワードがどこに送られるかを答えよ。",
    "a": "<ol><li>Trình duyệt truy cập SaaS. SaaS chưa biết người dùng này nên <b>chuyển hướng</b> trình duyệt tới máy chủ xác thực nội bộ.</li><li>Nhân viên nhập ID/mật khẩu cho <b>máy chủ xác thực nội bộ</b> — mật khẩu chỉ đi tới đây.</li><li>Máy chủ nội bộ xác thực thành công, phát hành kết quả xác thực có chữ ký số (SAMLアサーション) và trả về trình duyệt.</li><li>Trình duyệt chuyển kết quả đó tới SaaS.</li><li>SaaS kiểm tra chữ ký, tin kết quả và cho đăng nhập.</li></ol><p>Đây chính là chuyển động được chấm đúng ở 令和6年度秋期: kết quả xác thực ở server nội bộ được chuyển <b>qua trình duyệt của người dùng</b> tới cloud. Các lựa chọn mô tả mật khẩu được gửi tới cloud đều sai.</p>"
   },
   "quiz": [
    {
     "q": "配布元が信頼できる経路で公開したハッシュ値と、ダウンロードしたファイルのハッシュ値が異なった。適切な対応はどれか。",
     "choices": [
      "利用を中止し、配布元とファイルの完全性を再確認する",
      "ファイル名が同じならそのまま実行する",
      "確認用の値をダウンロードした値で上書きする",
      "ファイルの拡張子だけを変更して使う"
     ],
     "answer": 0,
     "explain": "Giá trị đối chiếu khác nhau có thể do tệp tải lỗi, nhầm phiên bản hoặc đã bị sửa. Hãy dừng sử dụng và xác minh lại nguồn cùng tính toàn vẹn trước khi chạy."
    },
    {
     "q": "証明書失効リスト（CRL）の説明はどれか。",
     "choices": [
      "有効期限が切れた証明書だけを載せた一覧である",
      "全ての証明書の有効期限を載せた一覧である",
      "有効期限内に失効した証明書のシリアル番号の一覧である",
      "証明書の失効状態をオンラインで1件ずつ問い合わせるプロトコルである"
     ],
     "answer": 2,
     "explain": "CRL = danh sách số serial của chứng chỉ bị 失効 trước hạn (令和7年度秋期 問39). B là lựa chọn sai mà bài giảng nhắc tới: CRL không chứa hạn dùng của mọi chứng chỉ. A sai vì chứng chỉ hết hạn tự nhiên không cần đưa vào CRL; D là OCSP."
    },
    {
     "q": "ハッシュ関数の原像計算困難性の説明はどれか。",
     "choices": [
      "ハッシュ値から、元のメッセージを見つけることが困難である",
      "あるメッセージと同じハッシュ値になる、別のメッセージを見つけることが困難である",
      "同じハッシュ値になる2つのメッセージを見つけることが困難である",
      "秘密鍵がなければ、ハッシュ値を元のメッセージに戻すことができない"
     ],
     "answer": 0,
     "explain": "原像計算困難性 = 一方向性. B là 第2原像計算困難性, C là 衝突発見困難性 — hai tính chất có thật nên rất dễ chọn nhầm. D sai vì hàm băm không dùng khoá, không có chuyện “giải ngược bằng khoá”."
    }
   ]
  },
  {
   "idx": 57,
   "t": 5259,
   "title_ja": "演習25",
   "title_vi": "Bài tập 25: chọn đúng khoá và đếm số khoá",
   "body": "<p>Bài tập này gói toàn bộ quy tắc dùng khoá vào một câu: <b>暗号化は「受け取る人」の鍵、署名は「送る人」の鍵</b> — mã hoá dùng khoá của người <b>nhận</b>, chữ ký dùng khoá của người <b>gửi</b>. Đừng học thuộc máy móc; hãy suy từ mục đích:</p>\n<ul><li><b>Mã hoá</b> nhằm để <em>chỉ người nhận</em> đọc được → khoá giải mã phải là thứ chỉ người nhận có, tức khoá bí mật của người nhận → nên khoá dùng để mã hoá là <b>khoá công khai của người nhận</b>.</li><li><b>Chữ ký</b> nhằm chứng minh <em>chỉ người gửi</em> tạo ra được → phải ký bằng thứ chỉ người gửi có, tức <b>khoá bí mật của người gửi</b> → ai cũng kiểm tra được bằng <b>khoá công khai của người gửi</b>.</li></ul>\n<p>Phần đếm khoá: với 共通鍵暗号, mỗi <em>cặp</em> người cần một khoá riêng, nên số khoá bằng số cách chọn 2 người trong n người: nC2 = n(n−1)/2. Với 公開鍵暗号, mỗi người chỉ cần 1 cặp (2 khoá) dùng chung cho mọi đối tác, nên tổng là 2n.</p>\n<table><thead><tr><th>Số người n</th><th>共通鍵 n(n−1)/2</th><th>公開鍵 2n</th></tr></thead><tbody><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>5</td><td>10</td><td>10</td></tr><tr><td>10</td><td>45</td><td>20</td></tr><tr><td>100</td><td>4950</td><td>200</td></tr></tbody></table>\n<p>Số khoá chung tăng theo bình phương của n, còn khoá công khai chỉ tăng tuyến tính — đó là lý do thực tế phải dùng 公開鍵暗号 để trao khoá chung (ハイブリッド暗号).</p>",
   "key": [
    "Mã hoá để giữ bí mật dùng <b>khoá công khai của người nhận</b> — chỉ khoá bí mật của người nhận giải được.",
    "Chữ ký do <b>người gửi</b> tạo bằng khoá bí mật của mình, và ai cũng kiểm tra được bằng khoá công khai của người gửi.",
    "n người dùng 共通鍵暗号 cần <b>n(n−1)/2</b> khoá (10 người → 45), dùng 公開鍵暗号 cần <b>2n</b> khoá (10 người → 20)."
   ],
   "terms": [
    [
     "秘密鍵",
     "ひみつかぎ",
     "Khoá bí mật (private key)",
     "Chỉ chủ sở hữu giữ; dùng để giải mã thư gửi cho mình và để ký."
    ],
    [
     "公開鍵",
     "こうかいかぎ",
     "Khoá công khai (public key)",
     "Công bố cho mọi người; dùng để mã hoá gửi cho chủ khoá và để kiểm tra chữ ký của chủ khoá."
    ],
    [
     "検証",
     "けんしょう",
     "Kiểm tra (verify)",
     "Dùng khoá công khai của người gửi để xác nhận chữ ký đúng và dữ liệu không bị sửa."
    ],
    [
     "組合せ",
     "くみあわせ",
     "Tổ hợp",
     "Số cặp từ n người là nC2 = n(n−1)/2, chính là số khoá chung cần thiết."
    ]
   ],
   "images": [
    {
     "src": "img/s0161.jpg",
     "caption": "Đề 演習25: khoá dùng để mã hoá, ký, kiểm tra và số khoá chung cho 10 người."
    },
    {
     "src": "img/s0162.jpg",
     "caption": "Đáp án 演習25 và câu cần nhớ: mã hoá dùng khoá của người nhận, chữ ký dùng khoá của người gửi."
    }
   ],
   "traps": [
    "Ở (1), chọn khoá của A (người gửi) là sai: mã hoá bằng khoá công khai của A thì chỉ A giải được, còn mã hoá bằng khoá bí mật của A thì ai có khoá công khai của A cũng đọc được.",
    "Ở (4), trả lời 90 (= 10 × 9) là quên chia 2 — cặp A–B và B–A dùng chung một khoá.",
    "Trả lời 20 cho (4) là nhầm sang số khoá của 公開鍵暗号."
   ],
   "example": {
    "q": "① AがB宛てのメールを暗号化する。② Aが署名する。③ Bがその署名を検証する。それぞれ誰のどの鍵を使うか。④ 10人が2人ごとに別の共通鍵を使うとき、必要な鍵は幾つか。",
    "a": "<ol><li><b>Khoá công khai của B.</b> Người giải mã phải là B, nên khoá giải mã là khoá bí mật của B → khoá mã hoá là khoá công khai cùng cặp với nó.</li><li><b>Khoá bí mật của A.</b> Chỉ A có khoá này, nên chữ ký tạo bằng nó chứng minh được người gửi.</li><li><b>Khoá công khai của A.</b> Ai cũng lấy được, nên B (và bất kỳ ai) kiểm tra được chữ ký của A.</li><li>Mỗi cặp người cần một khoá: số cặp = 10 × 9 ÷ 2 = <b>45 khoá</b>. (Nếu dùng 公開鍵暗号: mỗi người 1 cặp → 2 × 10 = 20 khoá.)</li></ol><div class=\"formula\">暗号化は「受け取る人」の鍵、署名は「送る人」の鍵</div>"
   },
   "quiz": [
    {
     "q": "AがBだけに読めるようファイルを暗号化し、Aが送信したことをBが検証できるよう署名する。使用する鍵の組合せはどれか。",
     "choices": [
      "暗号化はAの公開鍵、署名はBの秘密鍵",
      "暗号化はAの秘密鍵、署名はBの公開鍵",
      "暗号化はBの公開鍵、署名はAの秘密鍵",
      "暗号化はBの秘密鍵、署名はAの公開鍵"
     ],
     "answer": 2,
     "explain": "Mã hoá dùng khoá của người nhận (khoá công khai của B, chỉ khoá bí mật của B giải được); chữ ký dùng khoá của người gửi (khoá bí mật của A, kiểm tra bằng khoá công khai của A). Các lựa chọn khác đảo người hoặc đảo loại khoá; D còn vô lý vì A không thể có khoá bí mật của B."
    },
    {
     "q": "20人が相互に通信する。2人ごとに一つの共通鍵をもつ場合と、各人が公開鍵と秘密鍵を一つずつもつ場合の鍵の総数はそれぞれ幾つか。",
     "choices": [
      "190と40",
      "380と40",
      "190と20",
      "400と40"
     ],
     "answer": 0,
     "explain": "共通鍵: 20 × 19 ÷ 2 = 190 (số cặp). 公開鍵: mỗi người 2 khoá → 2 × 20 = 40. 380 là quên chia 2, 400 là n², còn 20 là chỉ đếm mỗi người 1 khoá."
    }
   ]
  },
  {
   "idx": 58,
   "t": 5321,
   "title_ja": "第5章 情報セキュリティ｜守る技術",
   "title_vi": "Kỹ thuật phòng thủ: firewall, DMZ, WAF và ゼロトラスト",
   "body": "<p>Cách phòng thủ mạng cơ bản là đặt <b>ファイアウォール</b> ở ranh giới giữa mạng nội bộ và Internet, chỉ cho qua truyền thông được phép dựa trên <b>địa chỉ IP và số cổng</b>. Server phải công khai ra ngoài (Web, mail, DNS bên ngoài) được đặt ở <b>DMZ</b> — vùng đệm tách khỏi mạng nội bộ. Nếu server trong DMZ bị chiếm, kẻ tấn công vẫn chưa vào thẳng được mạng nội bộ. <b>IDS</b> phát hiện truyền thông bất thường, <b>IPS</b> phát hiện và chặn luôn.</p>\n<p>Nhưng tấn công ứng dụng Web (SQLインジェクション, XSS…) đi qua cổng 443 hợp lệ, nằm trong <b>nội dung</b> HTTP — firewall chỉ nhìn IP/cổng nên không chặn được. Đó là việc của <b>WAF</b>, thiết bị đọc nội dung request. Câu “WAF có hiệu quả với tấn công nào” ra 2 lần cùng văn bản (令和4年度秋期 問42・令和6年度春期 問41): đáp án là tấn công nhắm lỗ hổng API của dịch vụ REST API; các lựa chọn về tấn công DNS hay mail là sai. <b>SIEM</b> thu thập log của nhiều thiết bị, phân tích tương quan để tìm dấu hiệu tấn công (令和7年度秋期 午後 問1).</p>\n<p>Về tư tưởng: <b>境界防御</b> tin tưởng bên trong và chỉ giữ ở ranh giới — như toà nhà chỉ có bảo vệ ở cửa, lọt qua cửa rồi thì đi đâu cũng được. Khi テレワーク và cloud phổ biến, ranh giới trong/ngoài mờ đi, nên ra đời <b>ゼロトラスト</b>: không tin bất cứ thứ gì kể cả bên trong, mỗi lần truy cập đều xác thực và cấp quyền. <b>多層防御</b> là chồng nhiều lớp biện pháp (lối vào, bên trong, lối ra). <b>need-to-know の原則</b> là chỉ cấp quyền truy cập thông tin cần cho công việc (最小権限).</p>\n<p>午後 問1 rất hay dùng chủ đề này: 令和6年度春期 là chuyển từ 境界型防御 sang ゼロトラスト; ở 令和7年度秋期, “境界防御” và “need-to-know” chính là đáp án điền chỗ trống (bài này được giải chi tiết ở chương 10).</p>",
   "key": [
    "<b>ファイアウォール</b> lọc theo địa chỉ IP và số cổng; server công khai đặt ở <b>DMZ</b> để nếu bị chiếm cũng không vào thẳng được mạng nội bộ.",
    "<b>WAF</b> xem <b>nội dung</b> HTTP nên chặn được SQLインジェクション, XSS, tấn công lỗ hổng REST API — tấn công DNS hay mail không thuộc phạm vi của WAF.",
    "<b>ゼロトラスト</b> không tin bất cứ thứ gì (kể cả bên trong), xác thực và cấp quyền ở mỗi lần truy cập; <b>境界防御</b> tin bên trong nên yếu khi bị xâm nhập.",
    "<b>need-to-know の原則</b> là chỉ cấp quyền truy cập thông tin cần cho công việc (最小権限)."
   ],
   "terms": [
    [
     "DMZ",
     "",
     "Vùng phi quân sự (vùng đệm)",
     "Vùng giữa Internet và mạng nội bộ, đặt Web/mail/DNS công khai."
    ],
    [
     "WAF",
     "ワフ",
     "Tường lửa ứng dụng Web",
     "Kiểm tra nội dung truyền thông HTTP để chặn tấn công ứng dụng Web."
    ],
    [
     "IDS／IPS",
     "",
     "Hệ thống phát hiện / ngăn chặn xâm nhập",
     "IDS phát hiện truyền thông bất thường, IPS phát hiện và chặn luôn."
    ],
    [
     "SIEM",
     "シーム",
     "Quản lý thông tin và sự kiện bảo mật",
     "Thu thập log của nhiều thiết bị, phân tích tương quan để tìm dấu hiệu tấn công."
    ],
    [
     "ゼロトラスト",
     "",
     "Zero trust",
     "Không tin bên trong lẫn bên ngoài; xác thực, cấp quyền ở mỗi lần truy cập."
    ],
    [
     "need-to-knowの原則",
     "ニードトゥノウのげんそく",
     "Nguyên tắc cần mới được biết",
     "Chỉ cho truy cập thông tin cần thiết cho công việc."
    ]
   ],
   "images": [
    {
     "src": "img/s0164.jpg",
     "caption": "Sơ đồ ranh giới mạng Internet – firewall – DMZ / mạng nội bộ, và bảng vai trò firewall, DMZ, IDS/IPS, WAF, SIEM."
    },
    {
     "src": "img/s0165.jpg",
     "caption": "So sánh 境界防御, ゼロトラスト, 多層防御, need-to-know và hai đề 午後 問1 liên quan."
    }
   ],
   "traps": [
    "Firewall (lọc IP/cổng) không chặn được SQLインジェクション hay XSS vì các tấn công này đi qua cổng 80/443 hợp lệ — cần WAF.",
    "Câu “WAF có hiệu quả với tấn công nào” (ra 2 lần cùng văn bản): đáp án là tấn công lỗ hổng REST API; các lựa chọn về DNS hay mail là bẫy.",
    "多層防御 (chồng nhiều lớp) khác ゼロトラスト (không tin, xác minh mỗi lần) — hai khái niệm hay đi cùng nhau nhưng không phải một."
   ],
   "example": {
    "q": "公開Webサーバ、外部からメールを受信するサーバ、顧客データベース、社員用PCをDMZと社内ネットワークに振り分けよ。業務上必要な通信だけを許可する方針で、許可する通信の例を示せ。",
    "a": "<ol><li><b>DMZ</b>: Web server công khai, mail server (và DNS server công khai nếu có) — những server mà người ngoài phải truy cập trực tiếp.</li><li><b>Mạng nội bộ</b>: DB khách hàng, PC nhân viên — không cho bên ngoài truy cập trực tiếp.</li><li><b>Luồng cho phép</b> (tối thiểu): Internet → DMZ chỉ các cổng cần thiết (443 tới Web, 25 tới mail); Internet → mạng nội bộ: chặn; DMZ → mạng nội bộ: chặn, chỉ mở đúng luồng cần (ví dụ Web server → cổng của DB); mạng nội bộ → DMZ/Internet: cho phép theo nhu cầu.</li></ol><p>Ý nghĩa: nếu Web server bị chiếm, kẻ tấn công vẫn bị firewall chặn ở đường DMZ → nội bộ. Tuy nhiên firewall chỉ nhìn IP/cổng — SQLインジェクション gửi qua cổng 443 hợp lệ vẫn lọt, nên cần thêm WAF trước Web server.</p>"
   },
   "quiz": [
    {
     "q": "WAFによる防御が最も適しているものはどれか。",
     "choices": [
      "DNSサーバに対するDNSリフレクション攻撃",
      "SMTPサーバの第三者中継を悪用したメールの大量送信",
      "REST APIサービスに対する、APIの脆弱性を狙った攻撃",
      "電子メールにマルウェアを添付して送る標的型攻撃"
     ],
     "answer": 2,
     "explain": "WAF kiểm tra nội dung giao tiếp HTTP nên bảo vệ được ứng dụng Web và Web API (令和4年度秋期 問42・令和6年度春期 問41, cùng văn bản). Các lựa chọn về DNS và mail là giao thức khác, không đi qua WAF — đúng kiểu bẫy của đề thật."
    },
    {
     "q": "ゼロトラストの考え方に該当するものはどれか。",
     "choices": [
      "社内・社外を区別せず何も信頼しないで、アクセスのたびに認証・認可を行う",
      "社内ネットワークは安全とみなし、境界のファイアウォールで外部からの攻撃を防ぐ",
      "入口・内部・出口など、複数の層で対策を重ねる",
      "業務に必要な情報にだけアクセス権を与える"
     ],
     "answer": 0,
     "explain": "B là 境界防御 (yếu khi bị xâm nhập), C là 多層防御, D là need-to-know の原則 — đều là khái niệm có thật nên dễ chọn nhầm; chỉ A mô tả ゼロトラスト."
    }
   ]
  },
  {
   "idx": 59,
   "t": 5411,
   "title_ja": "通信を暗号化する技術",
   "title_vi": "Mã hoá đường truyền (TLS/IPsec/L2TP) và bảo vệ email",
   "body": "<p>Các kỹ thuật mã hoá đường truyền nên học kèm <b>tầng</b> mà chúng hoạt động, vì đề hỏi cả vị trí trên dưới trong mô hình OSI (令和7年度春期 問43).</p>\n<table><thead><tr><th>Kỹ thuật</th><th>Tầng</th><th>Nội dung</th></tr></thead><tbody>\n<tr><td>TLS</td><td>Trên トランスポート層</td><td>Mã hoá HTTPS, mail; xác thực server bằng サーバ証明書 (có thể dùng cả クライアント証明書)</td></tr>\n<tr><td>IPsec</td><td>ネットワーク層</td><td>AH (xác thực) và ESP (mã hoá); với IPv6 dùng qua 拡張ヘッダー (令和3年度秋期 問43・令和6年度春期 問42)</td></tr>\n<tr><td>L2TP</td><td>データリンク層</td><td>Tạo đường hầm VPN; kết hợp với IPsec để mã hoá</td></tr>\n<tr><td>SSH</td><td>アプリケーション層</td><td>Mã hoá thao tác từ xa</td></tr>\n</tbody></table>\n<p>Nhóm thứ hai là chống <b>mail giả mạo</b>, gần như kỳ nào cũng có. <b>SPF</b>: server nhận tra DNS của domain người gửi xem <b>địa chỉ IP</b> của server vừa gửi tới có nằm trong danh sách đăng ký không (令和4年度秋期 問44・令和6年度春期 問43). <b>DKIM</b>: server gửi gắn <b>chữ ký số</b> vào mail, server nhận lấy khoá công khai trên DNS để kiểm tra (令和5年度秋期 問44・令和7年度秋期 問45). Mẹo nhớ: <b>SPF = IP, DKIM = chữ ký</b>; mỗi loại đã ra 2 lần cùng văn bản. <b>DMARC</b> cho phía gửi công bố trên DNS chính sách xử lý mail trượt SPF/DKIM.</p>\n<p>Chống spam ở phía gửi: <b>OP25B</b> — ISP chặn PC trong mạng của mình gửi thẳng tới cổng 25 của mail server bên ngoài; người dùng hợp lệ gửi qua <b>サブミッションポート (587)</b>, nơi xác thực bằng SMTP-AUTH trước khi nhận (令和5年度春期 問44). <b>S/MIME</b> mã hoá và ký nội dung mail, là phương án thay cho PPAP (ZIP có mật khẩu) (令和5年度秋期 午後 問1). Ở 午後 令和7年度秋期, 採点講評 ghi nhận nhiều thí sinh làm sai câu hỏi về xử lý chống <b>オープンリレー</b> (mail server chuyển tiếp mail cho bất kỳ ai) — phải phân biệt thật rõ các biện pháp có tên na ná nhau.</p>",
   "key": [
    "TLS chạy ở trên <b>トランスポート層</b>, IPsec ở <b>ネットワーク層</b> (AH: xác thực, ESP: mã hoá), L2TP ở <b>データリンク層</b> — thứ tự từ trên xuống là TLS → IPsec → L2TP (令和7年度春期 問43).",
    "<b>SPF</b> đối chiếu <b>địa chỉ IP</b> của server gửi với IP đăng ký trong DNS của domain gửi; <b>DKIM</b> kiểm tra <b>chữ ký số</b> gắn vào mail bằng khoá công khai trên DNS.",
    "<b>OP25B</b> chặn PC trong ISP gửi thẳng tới cổng 25 bên ngoài; <b>サブミッションポート (587)</b> nhận mail sau khi xác thực bằng SMTP-AUTH.",
    "<b>S/MIME</b> mã hoá và ký nội dung mail — phương án thay thế cho PPAP (ZIP có mật khẩu)."
   ],
   "terms": [
    [
     "TLS",
     "",
     "Bảo mật tầng giao vận",
     "Mã hoá HTTPS, mail ở trên tầng giao vận; xác thực server bằng サーバ証明書."
    ],
    [
     "IPsec",
     "アイピーセック",
     "Bảo mật IP",
     "Mã hoá ở tầng mạng; gồm AH (xác thực) và ESP (mã hoá)."
    ],
    [
     "SPF",
     "",
     "Sender Policy Framework",
     "Đối chiếu IP của server gửi với IP đăng ký trong DNS của domain người gửi."
    ],
    [
     "DKIM",
     "ディーキム",
     "DomainKeys Identified Mail",
     "Server gửi ký số lên mail; server nhận kiểm tra bằng khoá công khai trên DNS."
    ],
    [
     "OP25B",
     "",
     "Chặn cổng 25 chiều đi (Outbound Port 25 Blocking)",
     "ISP chặn PC trong mạng gửi thẳng ra cổng 25 bên ngoài để chống spam."
    ],
    [
     "S/MIME",
     "エスマイム",
     "Chuẩn mã hoá, ký số email",
     "Mã hoá và ký số nội dung email giữa người gửi và người nhận."
    ]
   ],
   "images": [
    {
     "src": "img/s0166.jpg",
     "caption": "Bảng TLS/IPsec/L2TP/SSH theo tầng — dòng cuối: thứ tự từ trên xuống TLS → IPsec → L2TP."
    },
    {
     "src": "img/s0167.jpg",
     "caption": "Kỹ thuật bảo vệ mail: SPF (IP), DKIM (chữ ký), DMARC, OP25B, サブミッションポート, S/MIME."
    }
   ],
   "traps": [
    "SPF và DKIM bị tráo: “kiểm tra chữ ký số” là DKIM, “đối chiếu địa chỉ IP” là SPF.",
    "IPsec không ở tầng giao vận, TLS không ở tầng mạng; L2TP tự nó không mã hoá nên thường đi kèm IPsec.",
    "OP25B (chặn cổng 25 chiều đi từ ISP) khác サブミッションポート 587 (nhận mail sau SMTP-AUTH) — hai thứ thường dùng thành cặp nhưng vai trò khác nhau."
   ],
   "example": {
    "q": "次の説明に当てはまる技術をSPF、DKIM、DMARC、OP25B、サブミッションポートから選べ。① 送信元IPをDNSの情報と照合する。② DNSの公開鍵でメールの署名を検証する。③ 認証に失敗したメールの取扱方針をDNSで公開する。④ ISPが外部宛ての25番ポートへの直接送信を制限する。⑤ 認証後に587番ポートでメールを投稿する。",
    "a": "<p>1 → <b>SPF</b> (đối chiếu <em>địa chỉ IP</em>), 2 → <b>DKIM</b> (kiểm tra <em>chữ ký số</em>), 3 → <b>DMARC</b> (chính sách khi SPF/DKIM thất bại), 4 → <b>OP25B</b>, 5 → <b>サブミッションポート</b>.</p><p>4 và 5 là một cặp: ISP chặn cổng 25 chiều đi để spam từ PC nhiễm malware không gửi thẳng ra ngoài được, còn người dùng hợp lệ chuyển sang gửi qua cổng 587 có xác thực. SPF lẫn DKIM đều dựa vào DNS, nên phân biệt bằng thứ được kiểm tra: IP hay chữ ký.</p>"
   },
   "quiz": [
    {
     "q": "講義の階層モデルで、TLS、IPsec、L2TPを上位層から順に並べたものはどれか。",
     "choices": [
      "IPsec → TLS → L2TP",
      "TLS → L2TP → IPsec",
      "L2TP → IPsec → TLS",
      "TLS → IPsec → L2TP"
     ],
     "answer": 3,
     "explain": "TLS ở trên tầng giao vận, IPsec ở tầng mạng, L2TP ở tầng liên kết dữ liệu → TLS → IPsec → L2TP (令和7年度春期 問43). C là thứ tự đúng nhưng đọc từ dưới lên — đọc kỹ đề hỏi chiều nào."
    },
    {
     "q": "送信元ドメインがDNSで公開する情報と、接続元メールサーバのIPアドレスを照合する仕組みはどれか。",
     "choices": [
      "DKIM",
      "SPF",
      "DMARC",
      "S/MIME"
     ],
     "answer": 1,
     "explain": "SPF = kiểm tra IP (令和4年度秋期 問44・令和6年度春期 問43). DKIM kiểm tra chữ ký số bằng khoá công khai trên DNS — đây là bẫy chính; DMARC là chính sách xử lý khi SPF/DKIM thất bại; S/MIME mã hoá và ký nội dung mail giữa người dùng."
    }
   ]
  },
  {
   "idx": 60,
   "t": 5493,
   "title_ja": "DNS を守る技術",
   "title_vi": "Bảo vệ DNS, thiết bị, Web và tìm lỗ hổng",
   "body": "<p><b>DNSキャッシュポイズニング</b> làm cache DNS server nhớ một phản hồi giả, dẫn người dùng tới site giả. Phản hồi giả phải khớp <b>ID truy vấn</b> và <b>cổng nguồn</b> và về trước phản hồi thật, nên biện pháp là <b>random hoá ID và số cổng nguồn</b> để xác suất đoán trúng cực thấp (令和6年度秋期 問42). <b>DNSSEC</b>: DNS server có thẩm quyền ký số lên resource record, cache server kiểm tra bằng khoá công khai (3/10 kỳ: 令和5年度秋期 問45・令和6年度春期 問37・令和6年度秋期 問44). Đây là chữ ký nên bảo vệ <b>完全性</b>; lựa chọn “mã hoá truyền thông để chống rò rỉ thông tin zone” là sai. <b>オープンリゾルバ</b> là DNS server trả lời truy vấn của bất kỳ ai — bị lợi dụng cho DNSリフレクション攻撃: giả địa chỉ nguồn là nạn nhân để lượng lớn phản hồi dội về nạn nhân (令和4年度秋期 問36).</p>\n<p>Bảo vệ thiết bị và Web: <b>セキュアブート</b> kiểm tra chữ ký số của OS, driver khi khởi động và chỉ chạy cái hợp lệ (令和5年度秋期 問42); <b>TPM</b> là chip bảo mật trên PC để tạo khoá và xử lý mã hoá (令和5年度春期 問41); <b>セキュアOS</b> dùng 強制アクセス制御, giới hạn được cả admin (令和5年度春期 問37). Cookie có <b>Secure属性</b> chỉ được gửi qua https (令和7年度春期 問41). Khi logout phải vô hiệu session ID ở phía server. <b>VDI (tách trình duyệt)</b>: xem Web bên ngoài bằng trình duyệt trên VDI server đặt ở DMZ, PC chỉ nhận thông tin màn hình nên malware chưa biết không tải xuống PC được (令和4年度春期 問44).</p>\n<p>Tìm và điều tra lỗ hổng: <b>ファジング</b> (3/10 kỳ) đưa hàng loạt dữ liệu dễ gây lỗi vào rồi quan sát hành vi bất thường; <b>ペネトレーションテスト</b> thử xâm nhập thật từ góc nhìn kẻ tấn công; khi ポートスキャン UDP mà nhận “ICMP port unreachable” thì cổng đang đóng (令和7年度秋期 問43). <b>デジタルフォレンジックス</b> thu thập, kiểm tra, phân tích, báo cáo chứng cứ sau sự cố, ví dụ phân tích đĩa server để khôi phục log bị xoá (令和5年度春期 問42・令和7年度秋期 問44).</p>",
   "key": [
    "Chống DNSキャッシュポイズニング bằng random hoá ID truy vấn và cổng nguồn; <b>DNSSEC</b> ký số bản ghi để phát hiện 改ざん — bảo vệ 完全性, không mã hoá.",
    "Cookie có <b>Secure属性</b> chỉ được gửi qua https; <b>セキュアブート</b> kiểm tra chữ ký OS, driver khi khởi động; <b>TPM</b> là chip tạo khoá và xử lý mã hoá.",
    "<b>ファジング</b> đưa lượng lớn dữ liệu bất thường vào để tìm lỗ hổng — khác 負荷テスト (đo năng lực xử lý).",
    "<b>デジタルフォレンジックス</b> là thu thập, bảo toàn, phân tích chứng cứ sau sự cố (như khôi phục log bị xoá); phát hiện thời gian thực là việc của SIEM."
   ],
   "terms": [
    [
     "DNSキャッシュポイズニング",
     "",
     "Đầu độc cache DNS",
     "Cho cache server nhớ phản hồi giả để dẫn người dùng tới site giả."
    ],
    [
     "DNSSEC",
     "ディーエヌエスセック",
     "Mở rộng bảo mật DNS",
     "Ký số bản ghi DNS; cache server kiểm tra bằng khoá công khai để phát hiện giả mạo."
    ],
    [
     "オープンリゾルバ",
     "",
     "Open resolver",
     "DNS server trả lời truy vấn từ bất kỳ ai; bị lợi dụng cho DNSリフレクション攻撃."
    ],
    [
     "セキュアブート",
     "",
     "Khởi động an toàn (secure boot)",
     "Khi khởi động, kiểm tra chữ ký số của OS, driver và chỉ chạy cái hợp lệ."
    ],
    [
     "ファジング",
     "",
     "Fuzzing",
     "Nhập hàng loạt dữ liệu dễ gây lỗi rồi quan sát hành vi để tìm lỗ hổng."
    ],
    [
     "デジタルフォレンジックス",
     "",
     "Điều tra số (digital forensics)",
     "Thu thập, kiểm tra, phân tích, báo cáo chứng cứ số của sự cố."
    ]
   ],
   "images": [
    {
     "src": "img/s0168.jpg",
     "caption": "DNS: biện pháp chống キャッシュポイズニング, DNSSEC (là chữ ký, không mã hoá), オープンリゾルバ."
    },
    {
     "src": "img/s0169.jpg",
     "caption": "Bảo vệ thiết bị và Web: セキュアブート, TPM, セキュアOS, cookie Secure属性, xử lý logout, VDI."
    },
    {
     "src": "img/s0170.jpg",
     "caption": "Tìm và điều tra lỗ hổng: ファジング, ペネトレーションテスト, ポートスキャン, デジタルフォレンジックス."
    }
   ],
   "traps": [
    "“DNSSEC mã hoá truyền thông để chống rò rỉ thông tin zone” là <b>sai</b>: DNSSEC là chữ ký (完全性), không mã hoá.",
    "Secure属性 (chỉ gửi qua https) khác thuộc tính hạn dùng (Expires) hay đường dẫn (Path) — đề đặt chúng cạnh nhau để gây nhầm.",
    "“Đo năng lực xử lý bằng lượng lớn request” là 負荷テスト, “thử danh sách mật khẩu” là tấn công — không phải ファジング.",
    "“Phát hiện gian lận theo thời gian thực” là SIEM/giám sát, không phải デジタルフォレンジックス."
   ],
   "example": {
    "q": "次の活動を負荷テスト、デジタルフォレンジックス、SIEMに分類せよ。① 処理件数を変えて応答時間を測定する。② 障害調査のため、保全したディスクの複製を解析する。③ 複数のシステムのログを関連付けて異常を通知する。",
    "a": "① 負荷テスト đo đáp ứng theo tải. ② デジタルフォレンジックス xử lý bằng chứng sau sự cố. ③ SIEM tổng hợp và phân tích tương quan nhật ký để cảnh báo."
   },
   "quiz": [
    {
     "q": "DNSSECの説明として適切なものはどれか。",
     "choices": [
      "DNSの通信を暗号化して、ゾーン情報の漏えいを防ぐ",
      "権威DNSサーバがリソースレコードにデジタル署名し、キャッシュDNSサーバが公開鍵で検証する",
      "問合せのIDや送信元ポート番号をランダムにして、偽の応答を受け入れにくくする",
      "誰からの問合せにも応答するDNSサーバを禁止する"
     ],
     "answer": 1,
     "explain": "DNSSEC = chữ ký số trên bản ghi, kiểm tra bằng khoá công khai (3/10 kỳ). A là lựa chọn sai điển hình (DNSSEC không mã hoá); C là một biện pháp khác chống キャッシュポイズニング, không phải DNSSEC; D nói về オープンリゾルバ."
    },
    {
     "q": "複数の機器のログを集約し、相関分析によって異常を検知する仕組みはどれか。",
     "choices": [
      "負荷テスト",
      "静的解析",
      "SIEM",
      "バックアップ"
     ],
     "answer": 2,
     "explain": "SIEM gom và liên hệ các sự kiện từ nhiều nguồn. Ví dụ, nhóm vận hành có thể đối chiếu nhật ký VPN với nhật ký xác thực để phát hiện truy cập bất thường."
    },
    {
     "q": "ファジングの説明はどれか。",
     "choices": [
      "大量のリクエストを送り、システムの処理能力の限界を測る",
      "流出したパスワードのリストを使ってログインを試す",
      "問題を起こしそうなデータを大量に入力し、挙動を観察して脆弱性を見つける",
      "サーバのディスクを解析して、削除されたログを復元する"
     ],
     "answer": 2,
     "explain": "ファジング = đưa dữ liệu bất thường vào với số lượng lớn để tìm lỗ hổng (3/10 kỳ). A là 負荷テスト, B là パスワードリスト攻撃, D là デジタルフォレンジックス."
    }
   ]
  },
  {
   "idx": 61,
   "t": 5599,
   "title_ja": "第5章 情報セキュリティ｜組織の体制と、脆弱性情報",
   "title_vi": "Tổ chức ứng phó sự cố (CSIRT/PSIRT) và tên gọi thông tin lỗ hổng",
   "body": "<p>Khi có sự cố, ai xử lý? <b>CSIRT</b> là đội ứng phó sự cố bảo mật của <b>chính tổ chức</b> — các hệ thống nội bộ như quản lý tồn kho, quản lý bán hàng. <b>PSIRT</b> (P = Product) xử lý lỗ hổng và sự cố liên quan tới <b>sản phẩm công ty đã làm ra và bán</b>. 令和7年度秋期 hỏi PSIRT phụ trách việc nào: đáp án là “sản phẩm đã bán cho khách hàng và sự cố phát sinh khi sử dụng”; còn hệ thống quản lý tồn kho, bán hàng là hệ thống nội bộ nên thuộc CSIRT. <b>JPCERT/CC</b> là tổ chức độc lập với cơ quan chính phủ hay doanh nghiệp cụ thể, tiếp nhận báo cáo sự cố trong nước và điều phối việc ứng phó.</p>\n<p>Tên gọi thông tin lỗ hổng toàn chữ cái na ná nhau, nên phân biệt bằng <b>ý nghĩa</b>:</p>\n<ul><li><b>CVE</b>: mã định danh cho <em>từng</em> lỗ hổng cụ thể (令和5年度春期 問40・令和6年度秋期 問41), ví dụ lỗ hổng Log4Shell của Log4j là CVE-2021-44228.</li><li><b>CVSS</b>: chấm điểm <em>mức nghiêm trọng</em> theo 3 tiêu chí 基本・現状・環境 (令和3年度秋期 問41).</li><li><b>CWE</b>: phân loại <em>kiểu</em> lỗ hổng (SQLインジェクション là một kiểu).</li><li><b>JVN</b>: cổng thông tin lỗ hổng và biện pháp trong nước do JPCERT/CC và IPA vận hành (令和4年度秋期 問40).</li><li><b>SBOM</b>: bảng kê thành phần phần mềm — gồm những component, thư viện nào, phiên bản nào, phụ thuộc ra sao (令和6年度秋期 問43・令和7年度春期 問40).</li></ul>\n<p>Hãy hình dung SBOM như nhãn thành phần trên bao bì thực phẩm: khi một thư viện bị công bố lỗ hổng mới (như Log4j năm 2021), công ty có SBOM chỉ cần tra là biết ngay sản phẩm nào đang dùng phiên bản lỗi. Vì vậy SBOM là biện pháp then chốt trước サプライチェーン攻撃; ngoài 2 lần ở 午前, nó còn là đáp án điền chỗ trống ở 午後 問1 令和7年度秋期.</p>",
   "key": [
    "<b>CSIRT</b> xử lý sự cố của hệ thống <b>trong tổ chức</b>; <b>PSIRT</b> (P = Product) xử lý lỗ hổng, sự cố của <b>sản phẩm công ty đã bán cho khách hàng</b>.",
    "<b>JPCERT/CC</b> độc lập với cơ quan chính phủ hay doanh nghiệp cụ thể, tiếp nhận báo cáo sự cố trong nước và điều phối ứng phó.",
    "<b>CVE</b> là số định danh từng lỗ hổng, <b>CVSS</b> là điểm mức nghiêm trọng (基本・現状・環境), <b>CWE</b> là phân loại kiểu lỗ hổng.",
    "<b>SBOM</b> là bảng kê thành phần phần mềm (thư viện, phiên bản, phụ thuộc), giúp biết ngay phần mềm nào bị ảnh hưởng khi có lỗ hổng mới — biện pháp quan trọng chống サプライチェーン攻撃."
   ],
   "terms": [
    [
     "CSIRT",
     "シーサート",
     "Đội ứng phó sự cố bảo mật máy tính",
     "Xử lý sự cố bảo mật trong tổ chức (hệ thống nội bộ)."
    ],
    [
     "PSIRT",
     "ピーサート",
     "Đội ứng phó sự cố bảo mật sản phẩm",
     "Xử lý lỗ hổng, sự cố của sản phẩm công ty đã bán."
    ],
    [
     "CVE",
     "",
     "Mã định danh lỗ hổng",
     "Mã duy nhất cho từng lỗ hổng cụ thể (ví dụ CVE-2021-44228)."
    ],
    [
     "CVSS",
     "",
     "Hệ thống chấm điểm mức nghiêm trọng lỗ hổng",
     "Đánh giá mức nghiêm trọng theo 3 tiêu chí 基本・現状・環境."
    ],
    [
     "CWE",
     "",
     "Bảng phân loại kiểu lỗ hổng",
     "Phân loại các kiểu (type) điểm yếu của phần mềm."
    ],
    [
     "SBOM",
     "エスボム",
     "Bảng kê thành phần phần mềm",
     "Danh sách component, phiên bản, quan hệ phụ thuộc cấu thành phần mềm."
    ]
   ],
   "images": [
    {
     "src": "img/s0172.jpg",
     "caption": "Tên gọi thông tin lỗ hổng: CVE (mã định danh), CVSS (điểm nghiêm trọng), CWE (kiểu), JVN (cổng thông tin), SBOM (bảng kê thành phần)."
    }
   ],
   "traps": [
    "Hệ thống quản lý tồn kho, bán hàng là hệ thống <b>nội bộ</b> → CSIRT phụ trách, không phải PSIRT.",
    "CVE (số định danh), CVSS (điểm nghiêm trọng), CWE (phân loại kiểu): tên giống nhau, hãy chọn theo nghĩa.",
    "JPCERT/CC không trực thuộc một cơ quan chính phủ cụ thể và cũng không phải đội nội bộ của một công ty."
   ],
   "example": {
    "q": "X社は家庭用ルータを販売し、社内で販売管理システムを運用している。① 販売済みルータの脆弱性の報告、② 社内サーバのマルウェア感染を扱うチームはそれぞれ何か。③ 脆弱性の深刻度を表す指標、④ 影響を受けるライブラリを含む製品を特定するための一覧を答えよ。",
    "a": "<ol><li><b>PSIRT</b> — lỗ hổng của <em>sản phẩm đã bán</em> cho khách hàng.</li><li><b>CSIRT</b> — sự cố của <em>hệ thống nội bộ</em>.</li><li><b>CVSS</b> — chấm điểm mức nghiêm trọng (基本・現状・環境); bản thân lỗ hổng được gọi bằng số <b>CVE</b>.</li><li><b>SBOM</b> — tra bảng kê thành phần của từng sản phẩm là biết ngay sản phẩm nào chứa OpenSSL phiên bản lỗi.</li></ol><p>Nếu cần phối hợp với các tổ chức khác trong nước (ví dụ nhiều nhà sản xuất cùng dùng thư viện lỗi), đầu mối điều phối là <b>JPCERT/CC</b>.</p>"
   },
   "quiz": [
    {
     "q": "PSIRTが担当する事例はどれか。",
     "choices": [
      "自社の在庫管理システムで発生したインシデント",
      "自社の販売管理システムへの不正アクセス",
      "顧客に販売した自社製品の脆弱性と、その利用で発生したインシデント",
      "国内の組織から報告されたインシデントの対応の調整"
     ],
     "answer": 2,
     "explain": "PSIRT = Product: sản phẩm đã bán cho khách và sự cố khi dùng sản phẩm đó (令和7年度秋期). A, B là hệ thống nội bộ → CSIRT; D là vai trò của JPCERT/CC."
    },
    {
     "q": "SBOMの説明として適切なものはどれか。",
     "choices": [
      "ソフトウェアを構成するコンポーネント、バージョン、依存関係の一覧",
      "製品に含まれる個々の脆弱性を識別する番号",
      "脆弱性の深刻度を、基本・現状・環境の3つの基準で評価する手法",
      "脆弱性の種類（タイプ）を識別するための体系"
     ],
     "answer": 0,
     "explain": "SBOM = Software Bill of Materials, bảng kê thành phần (令和6年度秋期 問43・令和7年度春期 問40). B là CVE, C là CVSS, D là CWE — ba cái tên chữ cái na ná nhau, phân biệt bằng nghĩa."
    }
   ]
  },
  {
   "idx": 62,
   "t": 5686,
   "title_ja": "国のガイドラインと制度",
   "title_vi": "Hướng dẫn, chế độ của nhà nước và biện pháp về con người – tổ chức",
   "body": "<p>Đề cũng hỏi tên các guideline và chế độ của nhà nước:</p>\n<ul><li><b>サイバーセキュリティ経営ガイドライン</b> (経済産業省・IPA): dành cho lãnh đạo — 3 nguyên tắc người lãnh đạo cần nhận thức và 10 hạng mục quan trọng cần chỉ thị cho người phụ trách (令和3年度春期).</li><li><b>情報セキュリティ早期警戒パートナーシップ</b>: khi bên thứ ba phát hiện lỗ hổng, JPCERT/CC thông báo cho nhà phát triển và <b>cùng nhà phát triển điều chỉnh lịch công bố</b> (令和3年度秋期 問38) — nhà phát triển không tự ý công bố một mình.</li><li><b>ISMAP</b>: đánh giá và đăng ký các dịch vụ cloud đáp ứng tiêu chuẩn bảo mật mà chính phủ yêu cầu (令和5年度春期 問39).</li><li><b>CRYPTREC暗号リスト</b>: gồm 3 danh sách 電子政府推奨暗号リスト, 推奨候補暗号リスト, 運用監視暗号リスト (令和7年度春期 問35).</li></ul>\n<p>Bảo mật không chỉ là kỹ thuật mà còn là con người và tổ chức. <b>セキュリティクリアランス</b> là đánh giá mức độ phù hợp của người dự kiến xử lý bí mật quan trọng (令和7年度春期 問39) — khác với <b>クリアデスク</b> (dọn tài liệu, thiết bị trên bàn khi rời chỗ) và <b>アクセス権の棚卸し</b> (định kỳ xoá tài khoản, quyền không còn cần).</p>\n<p>Gian lận nội bộ được cho là dễ xảy ra khi hội đủ 3 yếu tố <b>動機・機会・正当化</b> — gọi là <b>不正のトライアングル</b> (cách nghĩ của IPA「組織における内部不正防止ガイドライン」). Ví dụ: thông báo cho mọi người rằng log đang được ghi lại sẽ tạo cảm giác “có thể bị phát hiện”, trở thành rào cản tâm lý khiến người ta từ bỏ ý định. 午後 問1 令和7年度秋期 có câu yêu cầu viết lý do này và tỷ lệ trả lời đúng hơi thấp — hãy nhớ cả <em>lý do</em>, không chỉ tên gọi.</p>",
   "key": [
    "<b>サイバーセキュリティ経営ガイドライン</b> (経済産業省・IPA) gồm 3 nguyên tắc lãnh đạo cần nhận thức và 10 hạng mục quan trọng cần chỉ thị cho người phụ trách.",
    "Theo <b>情報セキュリティ早期警戒パートナーシップ</b>, lỗ hổng do bên thứ ba phát hiện được JPCERT/CC thông báo cho nhà phát triển và điều chỉnh lịch công bố cùng nhà phát triển.",
    "<b>ISMAP</b> đánh giá, đăng ký dịch vụ cloud đạt chuẩn bảo mật của chính phủ; <b>CRYPTREC暗号リスト</b> gồm 3 danh sách (電子政府推奨・推奨候補・運用監視).",
    "<b>不正のトライアングル</b> = 動機・機会・正当化; thông báo rằng log đang được ghi tạo rào cản tâm lý “có thể bị phát hiện”.",
    "<b>セキュリティクリアランス</b> là đánh giá tính phù hợp của người sẽ xử lý bí mật quan trọng — khác クリアデスク và アクセス権の棚卸し."
   ],
   "terms": [
    [
     "サイバーセキュリティ経営ガイドライン",
     "サイバーセキュリティけいえいガイドライン",
     "Hướng dẫn quản trị an ninh mạng dành cho lãnh đạo",
     "Của 経済産業省 và IPA: 3 nguyên tắc và 10 hạng mục quan trọng."
    ],
    [
     "ISMAP",
     "イスマップ",
     "Chế độ đánh giá bảo mật dịch vụ cloud của chính phủ",
     "Đánh giá và đăng ký dịch vụ cloud đáp ứng tiêu chuẩn bảo mật của chính phủ."
    ],
    [
     "CRYPTREC暗号リスト",
     "クリプトレックあんごうリスト",
     "Danh sách mật mã CRYPTREC",
     "Ba danh sách: 電子政府推奨暗号, 推奨候補暗号, 運用監視暗号."
    ],
    [
     "セキュリティクリアランス",
     "",
     "Thẩm tra an ninh (security clearance)",
     "Đánh giá tính phù hợp của cá nhân sẽ được giao xử lý bí mật quan trọng."
    ],
    [
     "不正のトライアングル",
     "ふせいのトライアングル",
     "Tam giác gian lận",
     "Gian lận nội bộ dễ xảy ra khi đủ 3 yếu tố: 動機・機会・正当化."
    ],
    [
     "アクセス権の棚卸し",
     "アクセスけんのたなおろし",
     "Rà soát quyền truy cập",
     "Định kỳ xoá tài khoản, quyền không còn cần thiết."
    ]
   ],
   "images": [
    {
     "src": "img/s0173.jpg",
     "caption": "Guideline và chế độ: サイバーセキュリティ経営ガイドライン, 早期警戒パートナーシップ, ISMAP, CRYPTREC暗号リスト."
    },
    {
     "src": "img/s0174.jpg",
     "caption": "Biện pháp con người – tổ chức: クリアデスク, セキュリティクリアランス, アクセス権の棚卸し, 不正のトライアングル."
    },
    {
     "src": "img/s0176.jpg",
     "caption": "Đáp án 演習26 và từ dễ nhầm với từng đáp án (DKIM, CSIRT, パスワードリスト攻撃, ファイアウォール)."
    }
   ],
   "traps": [
    "Lựa chọn “nhà phát triển tự mình công bố lỗ hổng ngay” là sai — lịch công bố được JPCERT/CC điều chỉnh cùng nhà phát triển.",
    "セキュリティクリアランス khác クリアデスク (dọn bàn) và khác việc xoá tài khoản thừa (アクセス権の棚卸し).",
    "Hỏi vì sao thông báo việc ghi log làm giảm gian lận: ý chính là <b>rào cản tâm lý vì sợ bị phát hiện</b>, không phải để điều tra nhanh hơn sau sự cố."
   ],
   "example": {
    "q": "次の説明に対応する用語を答えよ。① メールの接続元IPを送信元ドメインのDNS情報と照合する仕組み、② 自社製品の脆弱性対応組織、③ 組織内のインシデント対応チーム、④ ソフトウェアの構成部品と依存関係の一覧、⑤ Webアプリケーションを保護するためにHTTP通信を検査する仕組み。",
    "a": "① SPF đối chiếu IP máy gửi. ② PSIRT phụ trách sản phẩm. ③ CSIRT ứng phó sự cố của tổ chức. ④ SBOM liệt kê thành phần và phụ thuộc. ⑤ WAF kiểm tra yêu cầu web."
   },
   "quiz": [
    {
     "q": "講義で扱った情報セキュリティ早期警戒パートナーシップで、第三者からソフトウェアの脆弱性の届出があった場合の対応はどれか。",
     "choices": [
      "発見者が直ちにインターネット上で脆弱性を公表する",
      "JPCERT/CCが開発者に通知し、公表の日程を開発者と調整する",
      "開発者が単独で公表の時期を決め、JPCERT/CCには報告しない",
      "ISMAPに登録されたクラウド事業者が修正プログラムを配布する"
     ],
     "answer": 1,
     "explain": "JPCERT/CC thông báo cho nhà phát triển và điều chỉnh lịch công bố cùng họ (令和3年度秋期 問38). A, C là công bố đơn phương — đúng điều chế độ này muốn tránh; D trộn sang ISMAP (đánh giá dịch vụ cloud), không liên quan."
    },
    {
     "q": "セキュリティクリアランスに当たるものはどれか。",
     "choices": [
      "離席時に書類や記録媒体を施錠保管する",
      "不要なアカウントと権限を定期的に削除する",
      "操作ログを記録することを社員に周知する",
      "重要な秘密を扱う職務への配置前に本人の適性を評価する"
     ],
     "answer": 3,
     "explain": "セキュリティクリアランス = đánh giá tính phù hợp của cá nhân sẽ xử lý bí mật quan trọng (令和7年度春期 問39). A là クリアデスク, B là アクセス権の棚卸し, C là biện pháp răn đe gian lận nội bộ — đều là biện pháp có thật nên dễ chọn nhầm."
    }
   ]
  }
 ]
});
