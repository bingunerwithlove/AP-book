BOOK.add({
 "id": "ch12",
 "num": 12,
 "title_ja": "ひっかけ大全と150分の使い方",
 "title_vi": "Chiến thuật ôn thi",
 "intro": "<p>Chương cuối gồm hai phần. <b>ひっかけ大全</b>: tác giả xem lại các phương án sai của 10 kỳ 午前 và rút ra 5 kiểu tạo phương án sai, kèm các lỗi mất điểm ở 午後 theo 採点講評 令和7年度秋期. <b>150分の使い方</b>: cách chia thời gian cho 科目A / 科目B và cách ôn 過去問 đến ngày thi. Tập phát hiện một từ sai trong đáp án và xây dựng nhịp làm bài có thời gian rà soát.</p>",
 "sections": [
  {
   "idx": 118,
   "t": 11041,
   "title_ja": "第12章 ひっかけ大全と150分の使い方｜ひっかけ大全",
   "title_vi": "Nhận ra bẫy tráo khái niệm",
   "body": "<p>Tác giả xem lại các phương án <b>sai</b> của 10 kỳ 午前 và thấy gần như tất cả thuộc một trong 5 kiểu. Năm kiểu nhiễu trong bài là đổi tên gần nghĩa, đảo chiều hoặc chủ thể, khẳng định quá mức, gán sai vai trò và dừng tính giữa chừng. Khi đọc phương án, đừng hỏi “nghe có đúng không?” mà hỏi “nó có rơi vào kiểu nào trong 5 kiểu không?”. Hãy tìm từ nhỏ nhất khiến một đáp án sai.</p><table><thead><tr><th>Kiểu</th><th>Nội dung</th></tr></thead><tbody><tr><td>① 似た用語の説明にすり替える</td><td>Mô tả đúng, nhưng là của thuật ngữ khác</td></tr><tr><td>② 向き・持ち主を入れ替える</td><td>Người gửi ↔ người nhận, nguồn ↔ đích, cấp trên ↔ cấp dưới</td></tr><tr><td>③ 言い過ぎ・逆にする</td><td>「必ず」「いかなる場合も」「〜せずに」「下げる」</td></tr><tr><td>④ 役割をはみ出させる</td><td>Giao cho người / quy trình việc không phải của họ</td></tr><tr><td>⑤ 計算の途中や単位でずらす</td><td>Giá trị giữa chừng, tổng và phần còn lại, bit và byte, giờ cung cấp</td></tr></tbody></table><p><b>① すり替え</b> — kiểu nhiều nhất. Câu văn tự nó đúng, nhưng là định nghĩa của từ “hàng xóm”: hỏi ライトスルー mà phương án nói “chỉ ghi vào cache” (đó là ライトバック); hỏi SPF mà nói “xác nhận người gửi bằng chữ ký số” (DKIM). Đề ghi PSIRT xử lý sự cố nội bộ chung. Đổi PSIRT thành CSIRT sẽ khớp vai trò trong ngữ cảnh này. Cách phòng: học thuật ngữ theo cặp, như các bảng so sánh trong bài giảng.</p><p><b>② 入れ替え</b> — giữ nguyên câu, chỉ đảo chiều hoặc đổi chủ sở hữu. Với câu chữ ký, chỉ cần đổi “người gửi” thành “người nhận” là đáp án đã khác. Tương tự: NAPT ở gói trả lời ghi lại <b>đích</b> (không phải nguồn); kiểm thử tích hợp top-down dùng <b>スタブ</b> thay module cấp dưới (không phải ドライバ); センサー đổi đại lượng vật lý → tín hiệu điện (アクチュエータ ngược lại). Luôn tự hỏi: “của ai, theo chiều nào?” rồi thử đảo lại xem câu nào mới đúng.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-35-118\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Phương án sai của 午前 gần như luôn thuộc 1 trong 5 kiểu: すり替え, 入れ替え, 言い過ぎ・逆, 役割のはみ出し, 計算のずらし.",
    "Đọc phương án với câu hỏi “nó rơi vào kiểu nào?” thay vì “nghe có vẻ đúng không?”.",
    "① <b>すり替え</b>: câu mô tả đúng nhưng của thuật ngữ khác (PSIRT↔CSIRT, ライトスルー↔ライトバック, SPF↔DKIM) → học thuật ngữ theo cặp.",
    "② <b>入れ替え</b>: chỉ đổi chiều hoặc chủ sở hữu (khóa của người gửi ↔ người nhận, 送信元 ↔ 宛先, スタブ ↔ ドライバ) → luôn hỏi “của ai, chiều nào”."
   ],
   "terms": [
    [
     "すり替え",
     "すりかえ",
     "Đánh tráo thuật ngữ",
     "Phương án mô tả đúng nhưng là của thuật ngữ gần giống. Ghi xuống ngay là write-through, hoãn ghi là write-back — từ chỉ thời điểm tạo ra khác biệt."
    ],
    [
     "入れ替え",
     "いれかえ",
     "Đảo chiều / đổi chủ thể",
     "Giữ nguyên câu, chỉ đổi người gửi ↔ người nhận, nguồn ↔ đích, trên ↔ dưới."
    ],
    [
     "ライトバック方式",
     "ライトバックほうしき",
     "Write-back",
     "Chỉ ghi vào cache, ghi ngược xuống bộ nhớ chính khi block bị thay ra."
    ],
    [
     "PSIRT",
     "",
     "Product Security Incident Response Team",
     "Đội xử lý lỗ hổng của sản phẩm do công ty bán ra; CSIRT xử lý sự cố của hệ thống nội bộ."
    ],
    [
     "スタブ",
     "",
     "Stub",
     "Module giả thay cho module cấp dưới chưa xong trong kiểm thử top-down; ドライバ là module giả cấp trên dùng trong bottom-up."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/118.jpg",
     "caption": "ひっかけ①: thuật ngữ bị hỏi, mô tả trong phương án sai và mô tả đó thực ra là của thuật ngữ nào (PSIRT→CSIRT, ライトスルー→ライトバック, SOA→ERP…)."
    },
    {
     "src": "img/s0338.jpg",
     "caption": "Bảng 5 kiểu tạo phương án sai của 午前: すり替え, 入れ替え, 言い過ぎ・逆, 役割のはみ出し, 計算のずらし."
    },
    {
     "src": "img/s0340.jpg",
     "caption": "ひっかけ②: đảo chiều / đổi chủ — khóa kiểm tra chữ ký, NAPT ở gói trả lời, スタブ và ドライバ, センサー và アクチュエータ, IaaS → PaaS."
    }
   ],
   "traps": [
    "① すり替え — PSIRT mà mô tả “ứng phó sự cố của hệ thống quản lý tồn kho nội bộ” là CSIRT; SOA mà “quản lý tập trung quy trình nghiệp vụ” là ERP; オブジェクトストレージ mà “cấu trúc thư mục phân cấp” là ファイルストレージ.",
    "① すり替え — ライトスルー mà “chỉ ghi vào cache” là ライトバック; リバースプロキシ mà “chuyển tiếp truy cập từ PC nội bộ ra ngoài” là proxy thường (フォワードプロキシ); SPF mà “xác nhận người gửi bằng chữ ký số” là DKIM.",
    "② 入れ替え — kiểm tra chữ ký bằng 公開鍵 của người gửi (không phải khóa của người nhận, không phải 秘密鍵 của người gửi); NAPT ở gói trả lời ghi lại địa chỉ và cổng <b>đích</b> (không phải nguồn).",
    "② 入れ替え — kiểm thử top-down dùng スタブ thay module cấp dưới (không phải ドライバ); センサー đổi đại lượng vật lý → tín hiệu điện (mô tả ngược chiều là sai); IaaS → PaaS bớt việc cập nhật middleware, nhưng giám sát job nghiệp vụ vẫn là của người dùng vì đó là ứng dụng."
   ],
   "example": {
    "q": "<p>次の記述のうち、適切なものはどれか。</p><p>ア ライトスルー方式では、書込みはキャッシュメモリだけに行い、主記憶への反映は後で行う。<br>イ デジタル署名の検証には、署名者である送信者の公開鍵を用いる。<br>ウ NAPTでは、外部から戻ってきた応答パケットの送信元IPアドレスと送信元ポート番号を、内部の端末のものに書き換える。<br>エ トップダウンテストでは、未完成の下位モジュールの代わりにドライバを用いる。</p>",
    "a": "<p><b>正解：イ</b></p><p>Gắn nhãn từng phương án theo 5 kiểu:</p><ul><li><b>ア</b> — ① すり替え: “chỉ ghi vào cache, phản ánh xuống bộ nhớ chính sau” là ライトバック. ライトスルー ghi vào cả cache và bộ nhớ chính cùng lúc.</li><li><b>イ</b> — đúng: chữ ký tạo bằng 秘密鍵 của người gửi, kiểm tra bằng 公開鍵 của người gửi.</li><li><b>ウ</b> — ② 入れ替え: gói trả lời đi vào có <b>đích</b> là IP:port toàn cục của router; NAPT đổi <b>đích</b> về IP:port riêng của máy nội bộ. Đổi “nguồn” là việc làm với gói đi ra.</li><li><b>エ</b> — ② 入れ替え: top-down thay module <b>cấp dưới</b> chưa xong bằng <b>スタブ</b>; ドライバ là module giả gọi từ trên xuống, dùng trong bottom-up.</li></ul><p>Mẹo: thấy phương án có “chiều” (gửi / nhận, nguồn / đích, trên / dưới) thì tự hỏi “nếu đảo lại thì câu nào mới đúng?”.</p>"
   },
   "quiz": [
    {
     "q": "キャッシュメモリのライトバック方式の説明はどれか。",
     "choices": [
      "主記憶とキャッシュに必ず同時に書く",
      "変更した内容の主記憶への書戻しを必要時まで遅らせる",
      "光ディスク専用の方式である",
      "キャッシュを使わず、主記憶だけに書き込む"
     ],
     "answer": 1,
     "explain": "Write-back: chỉ ghi vào cache (đánh dấu đã sửa), đến khi block bị thay ra — tức khi cần — mới ghi ngược xuống bộ nhớ chính. “Ghi đồng thời cả hai” là ライトスルー — bẫy ① すり替え; “không dùng cache” và “chỉ dành cho đĩa quang” đều sai bản chất. Ghi xuống ngay là write-through; từ chỉ thời điểm ghi tạo ra khác biệt."
    },
    {
     "q": "NAPTを利用する環境で、外部のサーバから内部の端末へ戻ってくる応答パケットに対して、NAPTが書き換えるものはどれか。",
     "choices": [
      "送信元IPアドレスと送信元ポート番号",
      "宛先MACアドレスだけ",
      "送信元IPアドレスだけ",
      "宛先IPアドレスと宛先ポート番号"
     ],
     "answer": 3,
     "explain": "Gói đi ra: NAPT đổi địa chỉ + cổng nguồn (riêng → toàn cục). Gói trả lời đi vào: đích đang là IP:port toàn cục của router → NAPT đổi <b>đích</b> về IP:port riêng của máy nội bộ. Chọn “nguồn” là bẫy ② đảo chiều; MAC do tầng liên kết xử lý ở từng chặng, không phải chức năng của NAPT; chỉ đổi IP mà không đổi cổng thì không phân biệt được nhiều máy nội bộ."
    }
   ]
  },
  {
   "idx": 119,
   "t": 11126,
   "title_ja": "ひっかけ③：言い過ぎ・逆にする",
   "title_vi": "Kiểm tra phạm vi của phát biểu",
   "body": "<p>Mục này đi tiếp 3 kiểu còn lại. <b>③ 言い過ぎ・逆にする</b>: Từ “luôn luôn” hoặc “trong mọi trường hợp” là tín hiệu cần kiểm tra giả định — tác giả dặn gặp 「いかなる場合も」「必ず」 thì nghi trước. Không tự động loại đáp án chỉ vì thấy từ mạnh. Hãy tìm một phản ví dụ hợp lệ trong điều kiện của đề. Khó thấy hơn là kiểu <b>đảo đúng một chữ</b>: フェールソフト là “thu hẹp chức năng rồi chạy tiếp”, nhưng phương án viết 「機能を縮退させることなく稼働を継続する」 — chỉ thêm 「なく」 là thành sai. Vì thế phải nhớ định nghĩa đến từng từ khóa, không chỉ “đại ý”.</p><p><b>④ 役割をはみ出させる</b>: với đề quản lý, câu hỏi đầu tiên là “người / quy trình này đứng ở vị trí nào?”. Kiểm toán viên theo dõi cải tiến là phù hợp. Nếu đổi thành chỉ thị cải tiến, tự lập kế hoạch cải tiến, hoặc trực tiếp xây dựng và vận hành biện pháp rồi tự đánh giá, tính độc lập bị ảnh hưởng. Động từ mới là phần quyết định. Cùng kiểu: giao cho インシデント管理 việc tìm nguyên nhân gốc, giao cho スクラムマスター việc xếp ưu tiên backlog.</p><p><b>⑤ 計算の途中や単位でずらす</b>: bên cạnh đáp án gần như luôn có giá trị dừng giữa chừng hoặc bỏ một bước. Các cặp cần tự hỏi: tổng hay phần còn lại; “chỉ một” hay “ít nhất một”; đếm từ đâu (phần tử thứ 10 từ cuối là cuối − 9); bit hay byte; giờ cung cấp hay 24 giờ; 変動費率 hay 限界利益率; và số liệu nào đề cho mà không cần dùng. Tính xong, <b>đọc lại câu hỏi</b> một lần nữa rồi mới chọn.</p><p>Ba kiểu này cùng ①② ở mục trước tạo thành “bộ lọc” cho mọi phương án: đọc từng phương án và gắn nhãn ①〜⑤ — phương án không gắn được nhãn nào thường là đáp án.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-35-119\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "③ <b>言い過ぎ</b>: từ tuyệt đối (必ず, いかなる場合も) là tín hiệu cần nghi rồi tìm phản ví dụ; khó hơn là một chữ phủ định đảo nghĩa (「縮退させることなく」).",
    "④ <b>はみ出し</b>: hỏi trước “người / quy trình này có vai trò gì”; kiểm toán viên chỉ khuyến nghị và theo dõi, không chỉ thị hay lập kế hoạch cải tiến.",
    "⑤ <b>ずらし</b>: phương án sai là giá trị giữa chừng, bỏ một bước, lệch đơn vị (bit/byte ×8, 24h × 30 ngày, 変動費率) → tính xong đọc lại câu hỏi.",
    "Học định nghĩa đúng đến từng từ khóa nhỏ: chỉ một chữ 「なく」 cũng biến câu đúng thành sai."
   ],
   "terms": [
    [
     "言い過ぎ",
     "いいすぎ",
     "Khẳng định quá mức",
     "Dùng từ tuyệt đối (必ず, いかなる場合も, 常に). Ví dụ: nếu tác vụ hoàn toàn tuần tự, thêm máy chưa chắc giảm thời gian thực hiện."
    ],
    [
     "役割のはみ出し",
     "やくわりのはみだし",
     "Vượt vai trò",
     "Gán cho một người / quy trình việc của người / quy trình khác."
    ],
    [
     "フェールソフト",
     "",
     "Fail-soft",
     "Khi hỏng một phần, thu hẹp chức năng (縮退) nhưng vẫn tiếp tục chạy."
    ],
    [
     "システム監査人",
     "システムかんさにん",
     "Kiểm toán viên hệ thống",
     "Đánh giá độc lập, đưa khuyến nghị và theo dõi cải tiến; không tự lập kế hoạch hay chỉ thị cải tiến."
    ],
    [
     "プロダクトオーナー",
     "",
     "Product Owner",
     "Người quyết định thứ tự ưu tiên của プロダクトバックログ, chịu trách nhiệm tối đa hóa giá trị sản phẩm."
    ],
    [
     "MTU",
     "",
     "Maximum Transmission Unit",
     "Kích thước tối đa của gói IP trên một đường truyền (Ethernet 1,500 byte), không gồm header Ethernet."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/119.jpg",
     "caption": "ひっかけ④: vai trò thật và phương án “vượt vai trò” — システム監査人, インシデント管理, スクラムマスター, デジタルフォレンジックス, 派遣先."
    },
    {
     "src": "img/s0341.jpg",
     "caption": "ひっかけ③: nội dung đúng và phương án nói quá / đảo nghĩa — 生成AI, 予備調査, 過学習, フェールソフト, DNSSEC, DX認定."
    },
    {
     "src": "img/s0343.jpg",
     "caption": "ひっかけ⑤: giá trị bị “đẩy lệch” trong bài tính — tổng thay vì còn lại, một máy hay ít nhất một máy, đếm thứ tự, bit/byte, SLA, hòa vốn, MTU."
    }
   ],
   "traps": [
    "③ 言い過ぎ — 予備調査 「必ず現地に赴いて実施する」 (thực tế có thể nắm nghiệp vụ qua tài liệu); 生成AI 「学習に使ったならいかなる場合も侵害になる」 (chỉ khi giống tác phẩm có sẵn mới có thể vi phạm); DX認定 「成果目標を既に達成していること」 (tiêu chí là công bố định hướng và chiến lược).",
    "③ 逆 — フェールソフト 「機能を縮退させることなく稼働を継続する」 (đúng là thu hẹp chức năng rồi chạy tiếp); giải quyết 過学習 bằng 「モデルをより複雑にする」 (ngược: thêm dữ liệu hoặc đơn giản hóa mô hình); DNSSEC 「通信を暗号化してゾーン情報の漏えいを防ぐ」 (thực chất là phát hiện giả mạo phản hồi, không mã hóa).",
    "④ はみ出し — システム監査人 「改善の実施を指示する」「改善計画を策定する」; インシデント管理 「根本原因を特定する」 (việc của 問題管理); スクラムマスター 「バックログの優先順位を決める」 (việc của プロダクトオーナー); デジタルフォレンジックス 「リアルタイムに不正を検出する」 (việc của giám sát); 派遣先 「事前に面接して労働者を選ぶ」.",
    "⑤ ずらし — エラー埋込み法 chọn tổng (56 trong ví dụ của bài giảng) thay vì số còn lại; “chỉ một máy chạy” lại dùng công thức “ít nhất một máy”; địa chỉ thứ 10 từ cuối của /26 lấy cuối − 10 (đúng là cuối − 9); băng thông video, số xử lý client-server lệch 8 lần do bit/byte; SLA tính 24 giờ × 30 ngày; hòa vốn chia cho 変動費率; dữ liệu trong gói trừ cả header Ethernet (MTU là giới hạn của gói IP)."
   ],
   "example": {
    "q": "<p><b>⑴</b> システム監査人の行動として、適切なものはどれか。</p><p>ア 監査で指摘した事項について改善計画を策定し、被監査部門に改善の実施を指示する。<br>イ 予備調査は、いかなる場合も必ず現地に赴いて実施する。<br>ウ 監査報告後、指摘事項に対する改善状況をモニタリングする。<br>エ 監査対象システムの運用を自ら担当し、その結果を評価する。</p><p><b>⑵</b> 稼働率がともに0.9の装置A、Bがある。AとBのうち、どちらか一方だけが稼働している確率はどれか。</p><p>ア 0.09　イ 0.18　ウ 0.81　エ 0.99</p>",
    "a": "<p><b>⑴ 正解：ウ</b></p><ul><li>ア — ④ はみ出し: lập kế hoạch và chỉ thị cải tiến là việc của bộ phận được kiểm toán và ban lãnh đạo; kiểm toán viên chỉ khuyến nghị (勧告) rồi theo dõi.</li><li>イ — ③ 言い過ぎ: 予備調査 có thể nắm nội dung nghiệp vụ qua tài liệu, phỏng vấn; “いかなる場合も必ず” là sai.</li><li>ウ — đúng: theo dõi tình trạng cải tiến (フォローアップ) là vai trò của kiểm toán viên.</li><li>エ — ④ はみ出し: tự vận hành rồi tự đánh giá thì mất tính độc lập.</li></ul><p><b>⑵ 正解：イ</b></p><div class=\"formula\">Aだけ: 0.9 × 0.1 = 0.09<br>Bだけ: 0.1 × 0.9 = 0.09<br>一方だけ = 0.09 + 0.09 = 0.18</div><p>ア 0.09 chỉ tính một chiều (A chạy, B hỏng); ウ 0.81 là cả hai cùng chạy; エ 0.99 là “ít nhất một máy” (並列) — đều là ⑤ ずらし. Kiểm tra: 0.18 + 0.81 + 0.01 (cả hai hỏng) = 1 ✓.</p>"
   },
   "quiz": [
    {
     "q": "「プロセッサを2台にすると、処理は常に2倍の速さになる」という主張を検討するとき、まず確認すべきことはどれか。",
     "choices": [
      "逐次実行が必要な処理の割合",
      "「常に」と書かれているかだけ",
      "ディスクの空き容量だけ",
      "プロセッサのクロック周波数が同じかどうかだけ"
     ],
     "answer": 0,
     "explain": "Phần bắt buộc chạy tuần tự không được tăng tốc (định luật Amdahl), nên thêm CPU chỉ nhanh gấp 2 khi 100% có thể song song hóa. Nếu tác vụ hoàn toàn tuần tự, thêm máy chưa chắc giảm thời gian thực hiện — đó là phản ví dụ cho chữ 「常に」. Chỉ nhìn chữ 「常に」 là loại máy móc, chưa chứng minh được; dung lượng đĩa hay xung nhịp không quyết định giới hạn của song song hóa."
    },
    {
     "q": "スクラムにおいて、プロダクトバックログの項目の優先順位を最終的に決める役割はどれか。",
     "choices": [
      "スクラムマスター",
      "開発者",
      "プロダクトオーナー",
      "ステークホルダー"
     ],
     "answer": 2,
     "explain": "Thứ tự ưu tiên của backlog do プロダクトオーナー quyết định. スクラムマスター hỗ trợ nhóm hiểu và thực hành Scrum — gán việc xếp ưu tiên cho họ là bẫy ④ はみ出し; 開発者 ước lượng và thực hiện công việc; ステークホルダー góp ý nhưng không quyết định."
    }
   ]
  },
  {
   "idx": 120,
   "t": 11206,
   "title_ja": "午後のひっかけ：採点講評が指摘した失点",
   "title_vi": "Khi câu trả lời đúng kỹ thuật vẫn thiếu ý",
   "body": "<p>Ở 午後, bẫy không nằm trong đề mà nằm ở <b>độ lệch của cách trả lời</b>. Tác giả tổng hợp các lỗi mất điểm điển hình từ 採点講評 (nhận xét chấm thi chính thức) của 令和7年度秋期:</p><table><thead><tr><th>Lĩnh vực</th><th>Lỗi bị chỉ ra (tóm tắt)</th></tr></thead><tbody><tr><td>問1 セキュリティ</td><td>Chỉ viết phát hiện về kỹ thuật, không viết tác dụng răn đe tâm lý (心理的な抑止)</td></tr><tr><td>問3 アルゴリズム</td><td>Sai chỉ số phần tử của mảng hai chiều</td></tr><tr><td>問5 ネットワーク</td><td>Hỏi cách chống オープンリレー lại trả lời OP25B</td></tr><tr><td>問6 データベース</td><td>Hỏi hành động khi xóa (削除時のアクション) lại viết tên thuộc tính; quên gạch dưới khóa chính</td></tr><tr><td>問7 組込み</td><td>Hỏi nguyên nhân lại viết tình trạng trước khi nguyên nhân xảy ra</td></tr><tr><td>問9 PM</td><td>Hỏi mục đích lại viết phương tiện (「可視化する」…)</td></tr></tbody></table><p>Điểm chung: <b>điều 設問 hỏi</b> (nguyên nhân hay tình trạng, mục đích hay phương tiện) và <b>hình thức câu trả lời</b> bị lệch nhau. Hỏi nguyên nhân mà kể lại hiện tượng, hỏi mục tiêu mà nêu phương tiện, hỏi hành động mà chỉ đưa tên thuộc tính đều khiến câu trả lời lệch yêu cầu. So động từ trong đáp án với động từ của đề.</p><p>Áp dụng kỹ thuật chương 9: trước khi viết, gạch chân loại câu hỏi rồi chọn đuôi câu tương ứng — 理由 / 原因 → 「〜ため」「〜から」; 目的 → 「〜を防ぐため」「〜できるようにするため」; 方法 / アクション → động từ 「〜する」. Nếu đề hỏi mục đích của phân tách nhiệm vụ, “chia người nhập và người duyệt” là cách làm. “Ngăn một người tự tạo rồi tự phê duyệt giao dịch sai” mới nêu rõ mục đích.</p><p>Riêng 問5: オープンリレー là máy chủ mail chuyển tiếp thư từ ngoài ra ngoài cho bất kỳ ai — biện pháp nằm ở cấu hình máy chủ mail (giới hạn relay, xác thực khi gửi); OP25B là biện pháp của ISP chặn gửi ra cổng 25. Cùng chủ đề email nhưng khác đối tượng — một kiểu ① すり替え xuất hiện ở 午後.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-35-120\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Bẫy 午後 nằm ở <b>độ lệch giữa điều được hỏi và hình thức câu trả lời</b>, không phải ở kiến thức thiếu.",
    "Hỏi 原因 → viết cơ chế gây ra, không kể lại hiện tượng; hỏi 目的 → viết điều muốn đạt / muốn ngăn (〜ため), không viết phương tiện.",
    "Hỏi アクション → viết động tác, không viết tên thuộc tính; nhớ gạch dưới 主キー khi đề yêu cầu.",
    "Trước khi viết, gạch chân loại câu hỏi của 設問 rồi chọn đuôi câu tương ứng (kỹ thuật chương 9)."
   ],
   "terms": [
    [
     "採点講評",
     "さいてんこうひょう",
     "Nhận xét chấm bài",
     "Báo cáo chỉ ra lỗi hay gặp của thí sinh. Ví dụ: 12 giây là hiện tượng, tăng worker là biện pháp; câu giải thích cơ chế gây chậm mới là nguyên nhân."
    ],
    [
     "オープンリレー",
     "",
     "Open relay",
     "Máy chủ mail chuyển tiếp thư từ bên ngoài đến bên ngoài cho bất kỳ ai — bị lợi dụng để phát tán spam."
    ],
    [
     "OP25B",
     "",
     "Outbound Port 25 Blocking",
     "ISP chặn thư gửi trực tiếp từ mạng của mình ra cổng 25 bên ngoài; khác với chống オープンリレー."
    ],
    [
     "抑止",
     "よくし",
     "Răn đe",
     "Làm người định vi phạm từ bỏ ý định trước khi hành động (ví dụ thông báo rằng log đang được kiểm tra)."
    ],
    [
     "目的と手段",
     "もくてきとしゅだん",
     "Mục đích và phương tiện",
     "Mục đích là điều muốn đạt hay muốn ngăn; phương tiện là cách làm. Hỏi 目的 thì không trả lời bằng 手段."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/120.jpg",
     "caption": "Lỗi mất điểm ở 午後 theo 採点講評 令和7年度秋期 (問1, 3, 5, 6, 7, 9): điều 設問 hỏi và hình thức câu trả lời bị lệch nhau."
    }
   ],
   "traps": [
    "Hỏi 原因 mà viết tình trạng trước khi nguyên nhân xảy ra (令和7年度秋期 問7).",
    "Hỏi 目的 mà viết phương tiện như 「可視化する」 (問9).",
    "Hỏi biện pháp chống オープンリレー mà trả lời OP25B (問5) — nhầm thuật ngữ cùng lĩnh vực email.",
    "Hỏi tác dụng của biện pháp mà chỉ viết “phát hiện về kỹ thuật”, bỏ ý “răn đe tâm lý” (問1)."
   ],
   "example": {
    "q": "<p>Y社では、従業員による顧客情報の不正な持出しを防ぐため、顧客情報へのアクセスログを全て取得し、情報システム部が毎週点検することにした。さらに、ログを取得・点検していることを全従業員に周知した。</p><p><b>設問</b> 本文中の「ログを取得・点検していることを全従業員に周知した」について、その目的を25字以内で述べよ。</p>",
    "a": "<p><b>解答例：不正をしても発覚すると思わせ、抑止するため</b>（21字）</p><p><b>Bước 1 — loại câu hỏi</b>: 目的 → đuôi 「〜ため」.</p><p><b>Bước 2 — tách vai trò trong 本文</b>: <b>lấy và kiểm tra log</b> là phát hiện về kỹ thuật, làm được cả khi không thông báo; <b>thông báo cho toàn bộ nhân viên</b> chỉ thêm một tác dụng — tâm lý: người định gian lận nghĩ rằng sẽ bị phát hiện nên từ bỏ.</p><p><b>Bước 3 — viết bằng từ khóa</b> 抑止, kết thúc 〜ため.</p><p>Đáp án mất điểm điển hình: 「ログを点検するため」 (phương tiện, không phải mục đích); 「不正を検知するため」 (chỉ là phát hiện kỹ thuật — đúng lỗi mà 採点講評 問1 chỉ ra).</p>"
   },
   "quiz": [
    {
     "q": "「処理が遅くなった原因を答えよ」という設問に対する解答のうち、原因を表しているものはどれか。",
     "choices": [
      "一つのワーカーに要求が集中したため",
      "応答に12秒かかった",
      "ワーカーを追加する",
      "利用者から苦情が寄せられた"
     ],
     "answer": 0,
     "explain": "Nguyên nhân là cơ chế gây chậm: yêu cầu dồn vào một worker. “Mất 12 giây” là hiện tượng (状況), “thêm worker” là biện pháp (手段), “bị khách phàn nàn” là hậu quả. Chỉ phương án đầu đúng hình thức 原因 và kết thúc bằng 〜ため."
    },
    {
     "q": "プロジェクトの進捗をダッシュボードで共有する施策について、「この施策の目的を答えよ」という設問への解答として、最も適切なものはどれか。",
     "choices": [
      "進捗をダッシュボードで可視化する",
      "遅延の兆候を早期に把握し、対策を打てるようにするため",
      "ダッシュボードの作成に2日かかった",
      "ダッシュボードツールを導入する"
     ],
     "answer": 1,
     "explain": "目的 phải nêu điều muốn đạt: nắm sớm dấu hiệu trễ để kịp đối phó, kết thúc bằng 〜ため. “可視化する” và “導入する” là phương tiện — đúng lỗi mà 採点講評 問9 chỉ ra; “mất 2 ngày” là tình trạng, không liên quan đến mục đích."
    }
   ]
  },
  {
   "idx": 121,
   "t": 11232,
   "title_ja": "第12章 ひっかけ大全と150分の使い方｜150分の使い方と、試験までの勉強",
   "title_vi": "Hai lượt làm bài và phần dự phòng",
   "body": "<p><b>午前（科目A）</b>: Trong đề mẫu 150 phút, 80 câu phần A tương ứng gần 1,9 phút mỗi câu. Theo thống kê 10 kỳ của tác giả, câu tính chiếm khoảng 13 câu mỗi kỳ (16%), khoảng 67 câu còn lại là chọn thuật ngữ hay cách nghĩ. Từ đó có kế hoạch 3 lượt:</p><table><thead><tr><th>Thời gian</th><th>Việc làm</th></tr></thead><tbody><tr><td>Lượt 1 (~90 phút)</td><td>Làm từ đầu; câu thuật ngữ trả lời trong 1 phút; câu tính có vẻ quá 2 phút thì đánh dấu, bỏ qua</td></tr><tr><td>Lượt 2 (~40 phút)</td><td>Quay lại các câu tính đã bỏ, giải trên giấy</td></tr><tr><td>Cuối (~20 phút)</td><td>Xem lại câu phân vân, kiểm tra quên điền</td></tr></tbody></table><p>Đạt 60点 = 48/80 câu: lấy chắc phần thuật ngữ thì dù rơi vài câu tính vẫn tới. Lượt đầu làm nhanh câu chắc chắn, đánh dấu phép tính có thể vượt 2 phút. Lượt sau quay lại theo khả năng lấy điểm.</p><p><b>午後（科目B）</b>: Phần B dùng nhịp 3 phút chọn bài, khoảng 27 phút mỗi bài và 10 phút rà soát. Cụ thể: 3 phút đầu xem 設問 để chọn 4 bài trong các lĩnh vực đã định sẵn; mỗi bài đọc 設問 → 本文, điền 空欄・記号 trước; kẹt một 設問 5 phút thì bỏ qua. 60点 chia cho 5 bài (問1 + 4 bài chọn, mỗi bài 20 điểm) là 12 điểm mỗi bài — chỉ cần khoảng 60% mỗi bài; chưa viết hoàn hảo câu 記述 thì lấy chắc phần điền chỗ trống vẫn đạt. Kiểm tra giới hạn ký tự, dấu âm, đơn vị và ô bỏ trống. Đây là cách chia thời gian luyện tập của tác giả.</p><p><b>Ôn đến ngày thi</b>: trong 207 câu được ra lại gần nguyên văn ở 10 kỳ gần nhất, năm gốc nhiều nhất là 2019 (45 câu); 2023 chỉ 8 câu, 2024 chỉ 1 câu. Đề cũ 3–8 năm trước dễ được ra lại hơn đề 1–2 năm gần nhất → làm 過去問 của IPA ít nhất 5 năm (10 kỳ), lùi về cả kỳ cũ. Đừng thuộc đáp án: với mỗi phương án, nói được “sai ở đâu”. 午後: mỗi lĩnh vực định chọn làm ít nhất 3 kỳ, so với 解答例 để thấy đáp án lấy từ đâu trong 本文.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-36-121\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "午前: 80 câu / 150 phút ≈ 1,9 phút mỗi câu; lượt 1 (~90 phút) câu thuật ngữ ≤ 1 phút, câu tính quá 2 phút thì đánh dấu bỏ qua; lượt 2 (~40 phút) giải câu tính; ~20 phút cuối rà soát.",
    "Đạt 60点 = 48/80 câu: lấy chắc khoảng 67 câu thuật ngữ / khái niệm là đủ dù mất vài câu tính.",
    "午後: 3 phút chọn bài, ~27 phút mỗi bài, kẹt 5 phút thì bỏ qua, 10 phút cuối kiểm tra; mỗi bài chỉ cần khoảng 12/20 điểm.",
    "Ôn 過去問 午前 lùi về các kỳ cũ (3–8 năm trước được ra lại nhiều nhất, 2019 dẫn đầu với 45 câu); với từng phương án phải nói được sai ở đâu."
   ],
   "terms": [
    [
     "見直し",
     "みなおし",
     "Rà soát bài",
     "Khung thời gian cuối để xem lại câu phân vân và ô bỏ trống. 150 × 60 / 80 = 112,5 giây là trung bình, nên dành nhiều hơn cho phép tính."
    ],
    [
     "科目A・科目B",
     "かもくエー・かもくビー",
     "Môn A / Môn B",
     "Tên gọi từ khi thi theo CBT (2026): 午前 → 科目A, 午後 → 科目B; thời gian, số câu và hình thức không đổi."
    ],
    [
     "合格ライン",
     "ごうかくライン",
     "Ngưỡng đỗ",
     "60 điểm: 科目A = 48/80 câu; 科目B = trung bình 12/20 điểm mỗi bài."
    ],
    [
     "再出題",
     "さいしゅつだい",
     "Ra lại đề cũ",
     "Câu 午前 dùng lại gần nguyên văn từ đề cũ; tác giả đếm được 207 câu trong 10 kỳ."
    ],
    [
     "時間配分",
     "じかんはいぶん",
     "Phân bổ thời gian",
     "Chia 150 phút thành các lượt có mục tiêu rõ: làm nhanh, giải câu tính, rà soát."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/121.jpg",
     "caption": "午後（科目B）150 phút: 3 phút chọn bài, ~27 phút mỗi bài, kẹt 5 phút thì bỏ qua, 10 phút cuối kiểm tra; mục tiêu trung bình 12 điểm mỗi bài."
    },
    {
     "src": "img/s0347.jpg",
     "caption": "Năm gốc của 207 câu được ra lại (10 kỳ): 2019 nhiều nhất với 45 câu, 2023 có 8 câu, 2024 có 1 câu → ôn cả 過去問 cũ."
    }
   ],
   "traps": [
    "Sa lầy ở một câu tính đầu đề → thiếu giờ cho các câu thuật ngữ dễ phía sau.",
    "Chỉ làm đề 1–2 năm gần nhất; số liệu của tác giả cho thấy đề 3–8 năm trước được ra lại nhiều hơn.",
    "Học thuộc đáp án 過去問 thay vì lý do sai của từng phương án → đề lệch một chữ là không nhận ra.",
    "午後: quên đánh dấu bài đã chọn hoặc để trống ô trả lời — kiểm tra trong 10 phút cuối."
   ],
   "example": {
    "q": "<p>午前試験（科目A）は150分で80問である。1周目を約90分、2周目を約40分、見直しを約20分とする計画を立てた。</p><p>⑴ 合格ラインの60点に必要な正答数は何問か。<br>⑵ 1周目で計算問題13問を飛ばし、残りの67問を90分で解くとき、1問当たりの平均時間は約何秒か。<br>⑶ 2周目の40分で、飛ばした計算問題13問を解くとき、1問当たりの平均時間は約何分か。</p>",
    "a": "<p>⑴ 80 × 0.6 = <b>48問</b>.</p><p>⑵ 90 × 60 ÷ 67 = 5,400 ÷ 67 ≈ <b>約81秒</b>. Nếu câu thuật ngữ xong trong 1 phút như tác giả khuyên, mỗi câu dư khoảng 20 giây → 67 câu dư khoảng 23 phút làm “vùng đệm”.</p><p>⑶ 40 ÷ 13 ≈ <b>約3分</b> cho mỗi câu tính — gấp khoảng 1,6 lần mức trung bình 1,9 phút, đủ để viết ra giấy cẩn thận.</p><p>Ý nghĩa: chia lượt giúp các câu dễ không bị “mất giờ” vì một câu tính khó ở đầu đề.</p>"
   },
   "quiz": [
    {
     "q": "150分で80問を解くとき、1問当たりの平均時間は何秒か。",
     "choices": [
      "90",
      "150",
      "112.5",
      "1.9"
     ],
     "answer": 2,
     "explain": "150 × 60 ÷ 80 = 112,5 giây (≈ 1,9 phút). 1,9 là đúng con số nhưng theo đơn vị phút — bẫy ⑤ lệch đơn vị; 90 giây là tính với 120 phút; 150 là lấy nhầm con số 150 của đề. Đây là trung bình, nên dành nhiều hơn cho phép tính và làm câu thuật ngữ trong 1 phút."
    },
    {
     "q": "午後試験で、問1（必須）と選択した4問の計5問を解く。各問20点満点で、合格ラインが60点のとき、1問当たり平均何点を取ればよいか。",
     "choices": [
      "12",
      "15",
      "20",
      "6"
     ],
     "answer": 0,
     "explain": "60 ÷ 5 = 12 điểm mỗi bài, tức khoảng 60% của 20 điểm. 15 là chia cho 4 (quên 問1 bắt buộc); 20 là điểm tối đa — không cần đúng hết; 6 là hiểu nhầm “60%” thành 6 điểm."
    }
   ]
  },
  {
   "idx": 122,
   "t": 11352,
   "title_ja": "この講義のまとめ",
   "title_vi": "Khép sách và tự giải thích",
   "body": "<p>Tác giả gói toàn bộ bài giảng vào ba câu: <b>計算は型で解く</b> (giải bài tính theo khuôn), <b>用語は似たものとの違いで覚える</b> (nhớ thuật ngữ qua điểm khác với từ gần giống), <b>午後は本文から答えを作る</b> (đáp án 午後 dựng từ bản văn).</p><table><thead><tr><th>Chương</th><th>Điều quan trọng nhất</th></tr></thead><tbody><tr><td>1–4</td><td>Bài tính giải theo khuôn (M/M/1, 稼働率, キャッシュ, サブネット, 伝送時間)</td></tr><tr><td>5</td><td>Thuật ngữ đi kèm “nó có tác dụng với cái gì”; phân biệt với từ giống bằng một câu</td></tr><tr><td>6–8</td><td>Mô tả thuật ngữ chính xác đến từng từ khóa</td></tr><tr><td>9–10</td><td>Đáp án 午後 nằm trong 本文; khớp cách hỏi với hình thức trả lời</td></tr><tr><td>11–12</td><td>Biến 5 kiểu tạo phương án sai thành “con mắt” khi đọc</td></tr></tbody></table><p>Biến bảng này thành bài tự kiểm tra. Chọn một công thức và giải thích từng biến. Chọn một cặp thuật ngữ dễ nhầm và đặt hai tình huống khác nhau. Chọn một câu phần B rồi chỉ ra câu văn làm bằng chứng. Đây là ba kỹ năng cần luyện xen kẽ.</p><p>Mỗi buổi có thể dành 5 phút làm lại câu sai, 10 phút học một bài và 5 phút giải thích không nhìn tài liệu. Hôm sau mở mục Ôn tập, ưu tiên những câu còn sai. Có thể dùng danh sách chapter trong phần mô tả video để xem lại riêng phần yếu.</p><p>Bài giảng nhắc lịch 令和8年度前期 theo IPA: 科目A từ 28/10 đến 10/11/2026, 科目B từ 24/11 đến 6/12/2026. Với lịch các kỳ sau và mọi thay đổi (từ 2026 thi theo CBT: 午前 → 科目A, 午後 → 科目B), hãy luôn kiểm tra thông tin mới nhất trên trang IPA.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-36-122\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Ba trụ cột: <b>計算は型で解く</b>, <b>用語は似たものとの違いで覚える</b>, <b>午後は本文から答えを作る</b>.",
    "Chương 1–4: công thức (M/M/1, 稼働率, キャッシュ, サブネット, 伝送時間) phải giải được cả khi đổi số.",
    "Chương 5–8: mỗi thuật ngữ nhớ kèm “nó có tác dụng với cái gì” và câu phân biệt với từ gần giống, chính xác đến từng từ khóa.",
    "Chương 9–12: 午後 lấy đáp án từ 本文 và khớp hình thức câu hỏi; 午前 đọc phương án bằng con mắt “5 kiểu ひっかけ”."
   ],
   "terms": [
    [
     "総復習",
     "そうふくしゅう",
     "Ôn tổng hợp",
     "Dùng số mới giúp tách hiểu cơ chế khỏi ghi nhớ đáp án."
    ],
    [
     "型",
     "かた",
     "Khuôn giải",
     "Trình tự cố định cho một dạng bài tính (ví dụ k + n − 1, 1 − (1 − a)ⁿ), áp dụng được với mọi số liệu."
    ],
    [
     "似た用語",
     "にたようご",
     "Thuật ngữ gần giống",
     "Cặp dễ nhầm như フェールセーフ / フェールソフト; nhớ bằng điểm khác nhau."
    ],
    [
     "本文",
     "ほんぶん",
     "Bản văn đề 午後",
     "Phần mô tả tình huống; đáp án 記述 được dựng từ từ ngữ có trong đó."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/122.jpg",
     "caption": "この講義のまとめ: điều quan trọng nhất của từng nhóm chương — tính theo khuôn, thuật ngữ theo điểm khác biệt, 午後 từ 本文, 5 kiểu phương án sai."
    }
   ],
   "traps": [
    "Ôn bằng cách đọc lại tiêu đề hay ghi chú — cảm giác quen thuộc không chứng minh được bạn giải được khi đổi số.",
    "Nhớ vị trí đáp án đúng của đề luyện thay vì lý do.",
    "Dùng lịch thi cũ: luôn kiểm tra thông tin mới nhất của IPA."
   ],
   "example": {
    "q": "<p>次の⑴〜⑶に取り組むとき、この講義のまとめにある三つの方針（A 計算は型で解く、B 用語は似たものとの違いで覚える、C 午後は本文から答えを作る）のうち、最も関係の深いものをそれぞれ答えよ。また、⑴の値を求めよ。</p><p>⑴ 稼働率0.95の装置2台を直列に接続したシステムの稼働率を求める。<br>⑵ フェールセーフとフェールソフトの違いを問う選択肢を見分ける。<br>⑶ 午後の設問で、対策が攻撃に有効な理由を30字以内で述べる。</p>",
    "a": "<p>⑴ <b>A</b>: khuôn nối tiếp aⁿ → 0.95 × 0.95 = <b>0.9025</b>. (Song song thì 1 − 0.05² = 0.9975 — đừng lẫn hai khuôn.)</p><p>⑵ <b>B</b>: フェールセーフ = hỏng thì dừng về phía an toàn; フェールソフト = thu hẹp chức năng nhưng vẫn chạy. Nhớ bằng điểm khác nhau, không nhớ riêng từng định nghĩa.</p><p>⑶ <b>C</b>: nối cơ chế của biện pháp với đặc điểm của tấn công bằng từ ngữ trong 本文, kết thúc 「〜から」 (như bài 午後 ở chương 11).</p>"
   },
   "quiz": [
    {
     "q": "計算問題の解法を理解したかを確かめるための練習として、最も適切なものはどれか。",
     "choices": [
      "正解の選択肢の位置を覚える",
      "数値を変えて解き、各手順の理由を説明する",
      "見出しだけを読み直す",
      "解説を繰り返し読んで覚える"
     ],
     "answer": 1,
     "explain": "Đổi số rồi tự giải và giải thích lý do từng bước giúp tách hiểu cơ chế khỏi ghi nhớ đáp án. Nhớ vị trí đáp án và đọc lại tiêu đề chỉ tạo cảm giác quen; đọc lời giải nhiều lần vẫn là ôn thụ động — slide chương 12 khuyên tự nói được mỗi phương án sai ở đâu thay vì đọc giải thích."
    },
    {
     "q": "この講義が午前対策として勧めた、選択肢の読み方として最も適切なものはどれか。",
     "choices": [
      "正しそうな選択肢を直感で選び、残りは読まない",
      "最も長い選択肢を正解とみなす",
      "「必ず」と書かれた選択肢は常に誤りとみなす",
      "各選択肢が、誤りの選択肢の5つの作り方に当てはまらないかを確かめる"
     ],
     "answer": 3,
     "explain": "Thông điệp của chương 11–12: đọc từng phương án và kiểm tra nó có rơi vào 5 kiểu tạo phương án sai không. Chọn theo trực giác hay theo độ dài không có cơ sở; “cứ có 「必ず」 là sai” bản thân lại là một kiểu nói quá — tác giả chỉ bảo hãy nghi trước rồi tìm phản ví dụ."
    }
   ]
  }
 ]
});
