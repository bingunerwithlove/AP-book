BOOK.add({
 "id": "ch11",
 "num": 11,
 "title_ja": "オリジナル模試と一問一答",
 "title_vi": "Thi thử & tự kiểm tra",
 "intro": "<p>Chương 11 là <b>đề thi thử gốc</b> do tác giả tự soạn cho bài giảng (không phải 過去問): 17 câu 午前 dạng 4択 trải từ テクノロジ đến ストラテジ, một bài 午後 kiểu 問1 (bảo mật) có câu 記述 30字, và <b>一問一答 30 câu</b> để tự gọi lại kiến thức. Số liệu và bối cảnh đều mới, nên đây là phép thử xem bạn có dùng được “khuôn giải” khi gặp đề lạ hay không. Cách học: dừng ở mỗi câu, giải trên giấy rồi mới xem lời giải; sai câu nào thì quay về chương tương ứng (bảng ở mục 模試の振り返り).</p><p>Hãy tự giải câu hỏi ở cuối mỗi mục. Các câu luyện được biên soạn lại, có thể khác số liệu trên slide để bạn tự kiểm tra cách làm.</p>",
 "sections": [
  {
   "idx": 107,
   "t": 9974,
   "title_ja": "第11章 オリジナル模試と一問一答｜午前形式の模試（テクノロジ）",
   "title_vi": "Thi thử A · Số có dấu và hàng đợi",
   "body": "<p>Mở đầu chương 11, tác giả nêu cách làm đề thử: đây là câu hỏi <b>tự soạn, không phải 過去問</b>, cùng dạng 四肢択一 như 午前. Khi màn hình hiện “考える時間”, hãy dừng video và viết ra giấy (câu tính bắt buộc phải động tay); sai câu nào thì quay lại chương ghi ở góc phải trên slide.</p><p><b>問1（基礎理論）</b>: 8 bit 2の補数 <code>1111 0110</code> là bao nhiêu ở hệ 10? ア −9 / イ −10 / ウ 246 / エ −246. Đọc 11110110 dưới dạng số bù hai 8 bit. Bit đầu là 1 nên kết quả âm. Giá trị không dấu là 246. Trừ 256 thu được −10. Nếu chọn 246, bạn đã bỏ qua điều kiện có dấu.</p><table><thead><tr><th>Phương án</th><th>Vì sao đúng / sai</th></tr></thead><tbody><tr><td>ア −9</td><td>Đảo bit (0000 1001 = 9) nhưng quên +1 — đó là cách đọc 1の補数.</td></tr><tr><td><b>イ −10</b></td><td>Đúng: đảo bit → 0000 1001, +1 → 0000 1010 = 10, rồi gắn dấu âm.</td></tr><tr><td>ウ 246</td><td>Đọc như số không dấu — bẫy mà bài giảng nhấn mạnh.</td></tr><tr><td>エ −246</td><td>8 bit 2の補数 chỉ biểu diễn được −128〜127, nên −246 không thể xuất hiện.</td></tr></tbody></table><p><b>問2（待ち行列）</b>: M/M/1, 利用率 tăng từ 50% lên 75%, 平均サービス時間 không đổi; 平均待ち時間 gấp mấy lần? ア 1.5 / イ 2 / ウ 3 / エ 4. Thử đổi sang bài hàng đợi. Khi tải tăng từ 50% lên 75% và thời gian phục vụ không đổi, hệ số chờ đổi từ 1 thành 3. Đáp án là gấp ba (<b>ウ</b>), dù tỷ lệ tải chỉ tăng 1,5 lần.</p><div class=\"formula\">平均待ち時間 = ρ ÷ (1 − ρ) × Ts<br>50%: 0.5 ÷ 0.5 = 1　→　75%: 0.75 ÷ 0.25 = 3　→　3 ÷ 1 = 3倍</div><p>ア 1,5 chỉ là tỷ số 75 ÷ 50 của 利用率 — dừng ngay ở dữ kiện đề cho. イ 2 là tỷ số của thời gian trong hệ thống (待ち + サービス = Ts ÷ (1 − ρ): 2Ts → 4Ts), tức nhầm 待ち時間 với 応答時間. エ 4 là 1 ÷ (1 − 0,75), chỉ nhìn trạng thái sau. Bài học chung: hỏi “gấp mấy lần” thì phải tính <b>cả hai trạng thái</b> rồi mới chia.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-32-107\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Số âm ở 8 bit <b>2の補数</b>: lấy giá trị không dấu trừ 256 (1111 0110 = 246 − 256 = −10), hoặc đảo bit rồi +1.",
    "8 bit 2の補数 chỉ biểu diễn −128〜127, nên phương án như −246 bị loại ngay.",
    "M/M/1: <b>平均待ち時間 = ρ ÷ (1 − ρ) × Ts</b>; 利用率 tăng 1,5 lần (50% → 75%) mà thời gian chờ tăng 3 lần.",
    "Câu hỏi “gấp mấy lần” phải tính giá trị ở cả hai trạng thái rồi chia, không chia thẳng dữ kiện đề cho."
   ],
   "terms": [
    [
     "2の補数",
     "にのほすう",
     "Số bù hai",
     "Số âm −k ở n bit bằng 2ⁿ − k. Ví dụ 253 − 256 = −3 vì bit dấu bằng 1."
    ],
    [
     "1の補数",
     "いちのほすう",
     "Số bù một",
     "Chỉ đảo bit, chưa +1; quên +1 là lý do ra −9 thay vì −10."
    ],
    [
     "待ち行列",
     "まちぎょうれつ",
     "Hàng đợi",
     "Mô hình khách đến xếp hàng chờ quầy; AP dùng M/M/1 (1 quầy, đến và phục vụ ngẫu nhiên)."
    ],
    [
     "利用率",
     "りようりつ",
     "Hệ số sử dụng (ρ)",
     "Tỷ lệ thời gian quầy bận; ρ càng gần 1 thì thời gian chờ càng tăng vọt."
    ],
    [
     "平均待ち時間",
     "へいきんまちじかん",
     "Thời gian chờ trung bình",
     "M/M/1: ρ ÷ (1 − ρ) × Ts; chưa gồm thời gian được phục vụ."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/107.jpg",
     "caption": "Đề 問1: 1111 0110 (8 bit 2の補数) đổi sang hệ 10 — bốn phương án −9, −10, 246, −246."
    },
    {
     "src": "img/s0302.jpg",
     "caption": "Cách làm đề thi thử: câu tự soạn (không phải 過去問), dừng ở “考える時間” để giải trên giấy, sai thì quay về chương ghi trên slide."
    },
    {
     "src": "img/s0304.jpg",
     "caption": "Đáp án 問2: 50% → 0.5 ÷ 0.5 = 1, 75% → 0.75 ÷ 0.25 = 3 → gấp 3; phương án 1.5 chỉ là tỷ số 利用率."
    }
   ],
   "traps": [
    "Đọc 1111 0110 như số không dấu → chọn 246 (ウ).",
    "Đảo bit mà quên +1 → −9 (ア); gắn dấu trừ vào giá trị không dấu → −246 (エ), vượt phạm vi 8 bit.",
    "Lấy luôn tỷ lệ 利用率 75 ÷ 50 = 1,5 làm đáp án (ア của 問2).",
    "Nhầm 待ち時間 với 応答時間 (待ち + サービス): tỷ số của 応答時間 là 2, không phải 3."
   ],
   "example": {
    "q": "<p><b>問1</b> 8ビットの2の補数で表された 1111 0110 を、10進数で表したものはどれか。</p><p>ア −9　イ −10　ウ 246　エ −246</p><p><b>問2</b> M/M/1 の待ち行列モデルで、窓口の利用率が50％から75％に上がった。平均サービス時間は変わらないとき、平均待ち時間は何倍になるか。</p><p>ア 1.5　イ 2　ウ 3　エ 4</p>",
    "a": "<p><b>問1 — 正解：イ（−10）</b></p><p>Bước 1: bit đầu = 1 → số âm. Bước 2: đảo bit → 0000 1001, cộng 1 → 0000 1010 = 10 → giá trị là −10. Kiểm tra nhanh: đọc không dấu 246, trừ 256 = −10 ✓.</p><p>Loại: ア −9 (quên +1), ウ 246 (đọc không dấu), エ −246 (ngoài phạm vi −128〜127).</p><p><b>問2 — 正解：ウ（3倍）</b></p><div class=\"formula\">50%: Tw = 0.5 ÷ (1 − 0.5) × Ts = 1 × Ts<br>75%: Tw = 0.75 ÷ (1 − 0.75) × Ts = 3 × Ts<br>3Ts ÷ 1Ts = 3倍</div><p>Loại: ア 1.5 (tỷ số 利用率), イ 2 (tỷ số 応答時間 Ts ÷ (1 − ρ): 2Ts → 4Ts), エ 4 (chỉ lấy 1 ÷ (1 − 0.75) của trạng thái sau). Ghi nhớ hình ảnh: hàng đợi càng gần kín, chỉ thêm một chút tải là thời gian chờ tăng vọt.</p>"
   },
   "quiz": [
    {
     "q": "8ビットの2の補数で表された 1111 1101 を、10進数で表したものはどれか。",
     "choices": [
      "−3",
      "253",
      "−2",
      "−125"
     ],
     "answer": 0,
     "explain": "Bit đầu = 1 nên là số âm: giá trị không dấu 253 − 256 = −3 (hoặc đảo bit 0000 0010, +1 → 3). 253 là đọc như số không dấu; −2 là quên +1 (cách đọc 1の補数); −125 là đọc theo kiểu “bit dấu + trị tuyệt đối” (111 1101 = 125)."
    },
    {
     "q": "M/M/1の待ち行列モデルで、利用率が0.5から0.8に上がった。平均サービス時間が変わらないとき、平均待ち時間は何倍になるか。",
     "choices": [
      "1.6",
      "2.5",
      "4",
      "5"
     ],
     "answer": 2,
     "explain": "Tw = ρ ÷ (1 − ρ) × Ts: ρ = 0.5 → 1 × Ts; ρ = 0.8 → 0.8 ÷ 0.2 = 4 × Ts → gấp 4. 1,6 là tỷ số 0,8 ÷ 0,5 của 利用率; 2,5 là tỷ số của 応答時間 (Ts ÷ (1 − ρ): 2Ts → 5Ts); 5 là chỉ lấy 1 ÷ (1 − 0,8) ở trạng thái sau."
    }
   ]
  },
  {
   "idx": 108,
   "t": 10080,
   "title_ja": "模試 問3（アルゴリズム）",
   "title_vi": "Thi thử A · Chọn đúng công thức",
   "body": "<p>Ba câu tiếp theo đều là “đếm số bước”, nhưng mỗi câu có một công thức riêng — và các phương án sai chính là <b>công thức của trường hợp bên cạnh</b>.</p><p><b>問3（アルゴリズム）</b>: 2分探索 trên 1,000 dữ liệu đã sắp xếp, số lần so sánh tối đa gần nhất với? ア 10 / イ 32 / ウ 500 / エ 1,000. Mỗi lần so sánh phạm vi còn một nửa; 2¹⁰ = 1,024 ≥ 1,000 nên khoảng 10 lần là thu về 1 phần tử → <b>ア</b>. Với 1.000 phần tử đã sắp, tìm nhị phân cần tối đa khoảng 10 lần so sánh. ウ 500 là trung bình, エ 1,000 là tối đa của 線形探索; イ 32 ≈ √1,000, không phải log₂.</p><p><b>問4（コンピュータ構成）</b>: pipeline 4 tầng, 30 lệnh, không lệnh nào bị dừng — cần bao nhiêu chu kỳ? ア 30 / イ 33 / ウ 34 / エ 120. Đường ống bốn tầng xử lý 30 lệnh liên tục cần 4 + 30 − 1 = 33 chu kỳ (<b>イ</b>): lệnh đầu mất 4 chu kỳ để đi hết ống, sau đó mỗi chu kỳ xong thêm một lệnh (29 lệnh còn lại). ア 30 quên thời gian “đổ đầy” ống; ウ 34 là k + n, quên −1; エ 120 = 4 × 30 là khi không dùng pipeline. Bài 問3 và 問4 đều yêu cầu đếm số bước nhưng cơ chế khác nhau.</p><p><b>問5（システム構成）</b>: 3 thiết bị 稼働率 0.9 mắc song song, chỉ cần 1 máy chạy là hệ thống chạy. ア 0.729 / イ 0.9 / ウ 0.99 / エ 0.999. Ba máy độc lập độ sẵn sàng 0,9, chỉ cần một máy chạy. Xác suất cả ba ngừng là 0,1³. Lấy phần bù được 0,999 (<b>エ</b>). Nếu chọn 0,729, bạn đã giả định phải chạy cả ba (nối tiếp, 0,9³). イ 0,9 là chỉ một máy; ウ 0,99 là chỉ hai máy song song (1 − 0,1²).</p><div class=\"formula\">直列: aⁿ　｜　並列: 1 − (1 − a)ⁿ　｜　パイプライン: k + (n − 1)　｜　2分探索の最大: 2ᵏ ≥ N となる最小の k</div><p>Mẹo: viết công thức ra trước, rồi xem mỗi phương án là “công thức nào” để loại ngay.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-32-108\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "2分探索 tối đa ≈ log₂N lần: tìm k nhỏ nhất với 2ᵏ ≥ N (1,000 → 10).",
    "Pipeline k tầng, n lệnh không bị dừng: <b>k + (n − 1)</b> chu kỳ.",
    "Song song (chỉ cần 1 máy chạy): <b>1 − (1 − a)ⁿ</b>; nối tiếp: <b>aⁿ</b>.",
    "Phương án sai trong bài tính thường là công thức của trường hợp bên cạnh: 線形探索, không pipeline, nối tiếp."
   ],
   "terms": [
    [
     "二分探索",
     "にぶんたんさく",
     "Tìm kiếm nhị phân",
     "Mỗi lần so sánh loại một nửa phạm vi; 1.023 = 2¹⁰ − 1 nên cây quyết định cân bằng có 10 mức."
    ],
    [
     "線形探索",
     "せんけいたんさく",
     "Tìm kiếm tuần tự",
     "So từ đầu đến cuối; trung bình khoảng n/2 lần, tối đa n lần."
    ],
    [
     "パイプライン",
     "",
     "Đường ống lệnh",
     "Chia lệnh thành k tầng và chồng các lệnh lên nhau; n lệnh cần k + (n − 1) chu kỳ."
    ],
    [
     "稼働率",
     "かどうりつ",
     "Độ sẵn sàng",
     "Xác suất hệ thống đang chạy được; nối tiếp nhân aⁿ, song song 1 − (1 − a)ⁿ."
    ],
    [
     "並列システム",
     "へいれつシステム",
     "Hệ thống song song",
     "Chỉ cần một thiết bị chạy là cả hệ chạy; chỉ ngừng khi tất cả cùng ngừng."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/108.jpg",
     "caption": "Đề 問4: pipeline 4 tầng, 30 lệnh, không dừng — các phương án 30, 33, 34, 120."
    },
    {
     "src": "img/s0305.jpg",
     "caption": "Đáp án 問3: mỗi lần chia đôi, 2¹⁰ = 1,024 ≥ 1,000 → khoảng 10 lần; 500 và 1,000 là số lần của 線形探索."
    },
    {
     "src": "img/s0308.jpg",
     "caption": "Đáp án 問5: 1 − (1 − 0.9)³ = 0.999; 0.729 là công thức nối tiếp (0.9³)."
    }
   ],
   "traps": [
    "Chọn 500 hoặc 1,000 vì nhầm với số lần trung bình / tối đa của 線形探索.",
    "Pipeline: quên −1 (34) hoặc quên pipeline luôn (4 × 30 = 120).",
    "Song song mà lại nhân 0,9 × 0,9 × 0,9 = 0,729 (công thức nối tiếp)."
   ],
   "example": {
    "q": "<p><b>問3</b> 整列済みの1,000件のデータを2分探索するとき、最大の比較回数に最も近いものはどれか。</p><p>ア 10　イ 32　ウ 500　エ 1,000</p><p><b>問4</b> 4段のパイプラインで、30個の命令を実行する。全ての命令が停止せずに実行できるとき、必要なサイクル数はどれか。</p><p>ア 30　イ 33　ウ 34　エ 120</p><p><b>問5</b> 稼働率0.9の装置を3台並列に接続したシステムの稼働率はどれか。1台でも稼働していればシステムは稼働する。</p><p>ア 0.729　イ 0.9　ウ 0.99　エ 0.999</p>",
    "a": "<p><b>問3 — 正解：ア</b>. Tìm số mũ nhỏ nhất k sao cho 2ᵏ ≥ 1,000: 2⁹ = 512 (chưa đủ), 2¹⁰ = 1,024 (đủ) → khoảng 10 lần.</p><p><b>問4 — 正解：イ</b></p><div class=\"formula\">k + (n − 1) = 4 + (30 − 1) = 33</div><p>Hình dung dây chuyền: chu kỳ 1–4 lệnh 1 đi qua 4 tầng; từ chu kỳ 5 trở đi mỗi chu kỳ một lệnh ra khỏi ống → lệnh 30 ra ở chu kỳ 4 + 29 = 33.</p><p><b>問5 — 正解：エ</b></p><div class=\"formula\">1 − (1 − 0.9)³ = 1 − 0.001 = 0.999</div><p>Song song: hệ thống chỉ ngừng khi <b>cả ba</b> cùng ngừng (0,1 × 0,1 × 0,1). Sai lầm hay gặp: nhân 0,9³ = 0,729 — đó là nối tiếp, cần cả ba cùng chạy.</p>"
   },
   "quiz": [
    {
     "q": "整列済みの1,023件のデータを2分探索する。中央の要素と比較する回数は最大何回か。",
     "choices": [
      "10",
      "512",
      "1,023",
      "11"
     ],
     "answer": 0,
     "explain": "Mỗi lần so sánh với phần tử giữa loại được một nửa (và cả chính phần tử giữa). 1.023 = 2¹⁰ − 1 nên cây quyết định cân bằng có đúng 10 mức → tối đa 10 lần. 11 là cộng thừa một mức; 512 ≈ n/2 là số lần trung bình của 線形探索; 1,023 là số lần tối đa của 線形探索."
    },
    {
     "q": "稼働率0.8の装置2台を並列に接続したシステムの稼働率はどれか。ここで、少なくとも1台が稼働していればシステムは稼働する。",
     "choices": [
      "0.64",
      "0.8",
      "0.32",
      "0.96"
     ],
     "answer": 3,
     "explain": "Song song: 1 − (1 − 0,8)² = 1 − 0,04 = 0,96. 0,64 = 0,8² là công thức nối tiếp; 0,8 là chỉ một máy; 0,32 = 2 × 0,8 × 0,2 là xác suất “chỉ đúng một máy chạy” — bỏ sót trường hợp cả hai cùng chạy (0,64). Kiểm tra: 0,32 + 0,64 = 0,96."
    }
   ]
  },
  {
   "idx": 109,
   "t": 10182,
   "title_ja": "模試 問6（OS）",
   "title_vi": "Thi thử A · FIFO và phụ thuộc dữ liệu",
   "body": "<p><b>問6（OS）</b>: 3 khung trang, ban đầu trống; tham chiếu 1, 2, 3, 4, 1, 2 với FIFO — có bao nhiêu ページフォールト? ア 3 / イ 4 / ウ 5 / エ 6. Ba khung trống nhận 1, 2, 3, 4, 1, 2 theo FIFO. Sau ba lỗi đầu tiên, 4 đẩy 1 ra. Trang 1 quay lại đẩy 2 ra, trang 2 lại trở thành lỗi (đẩy 3 ra). Tổng cộng 6 lỗi → <b>エ</b>. Slide gọi đây là chuỗi “vừa đuổi xong lại gọi đúng trang đó”, nên lần nào cũng lỗi.</p><table><thead><tr><th>Tham chiếu</th><th>Bộ nhớ (trái = cũ nhất)</th><th>Fault</th></tr></thead><tbody><tr><td>1, 2, 3</td><td>1, 2, 3</td><td>○○○</td></tr><tr><td>4</td><td>2, 3, 4 (đuổi 1)</td><td>○</td></tr><tr><td>1</td><td>3, 4, 1 (đuổi 2)</td><td>○</td></tr><tr><td>2</td><td>4, 1, 2 (đuổi 3)</td><td>○</td></tr></tbody></table><p>ア 3 là chỉ đếm số lần phải thay trang, quên rằng nạp vào khung trống cũng là page fault. イ 4 là đếm mỗi trang khác nhau một lần, như thể 1 và 2 vẫn còn trong bộ nhớ (đó là kết quả của thuật toán tối ưu OPT, không phải FIFO). ウ 5 là kết quả khi bỏ sót một bước — luôn lập bảng như trên.</p><p><b>問7（データベース）</b>: chuyển từ 第2正規形 lên 第3正規形 thì loại bỏ gì? ア 繰返し項目 / イ 主キーの一部に対する関数従属 / ウ 主キー以外の属性の間の関数従属（推移的関数従属）/ エ 外部キー. Đáp án <b>ウ</b>. Đổi sang chuẩn hóa, hãy kiểm tra thuộc tính nào quyết định thuộc tính khác. Nếu khóa quyết định mã phòng và mã phòng quyết định tên phòng, việc tách tên phòng xử lý phụ thuộc bắc cầu ở 3NF. ア là việc của bước lên 1NF, イ (部分関数従属) là việc của bước lên 2NF; エ 外部キー không bị loại bỏ — nó cần để nối các bảng sau khi tách.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-32-109\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "FIFO đuổi trang <b>nạp vào sớm nhất</b>; lần tham chiếu lại (hit) không làm thay đổi thứ tự.",
    "Lần nạp vào khung còn trống cũng tính là <b>ページフォールト</b>.",
    "Thứ tự chuẩn hóa: 1NF bỏ 繰返し項目 → 2NF bỏ 部分関数従属 → 3NF bỏ 推移的関数従属.",
    "外部キー không bị loại bỏ; nó là “sợi dây” nối các bảng sau khi tách."
   ],
   "terms": [
    [
     "先入れ先出し",
     "さきいれさきだし",
     "Vào trước ra trước (FIFO)",
     "Đuổi trang nạp sớm nhất. A vào đầu tiên; lần đọc lại A không thay đổi thứ tự nạp của FIFO."
    ],
    [
     "ページフォールト",
     "",
     "Lỗi trang",
     "Trang cần dùng không có trong bộ nhớ chính nên phải nạp từ bộ nhớ phụ — kể cả khi nạp vào khung còn trống."
    ],
    [
     "部分関数従属",
     "ぶぶんかんすうじゅうぞく",
     "Phụ thuộc hàm bộ phận",
     "Thuộc tính phụ thuộc vào một phần của khóa ghép; loại bỏ khi lên 第2正規形."
    ],
    [
     "推移的関数従属",
     "すいいてきかんすうじゅうぞく",
     "Phụ thuộc hàm bắc cầu",
     "Khóa → A → B với A không phải khóa; loại bỏ khi lên 第3正規形."
    ],
    [
     "外部キー",
     "がいぶキー",
     "Khóa ngoại",
     "Cột tham chiếu khóa chính của bảng khác; nối các bảng sau khi chuẩn hóa."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/109.jpg",
     "caption": "Đáp án 問6: bảng FIFO từng bước — 4 đuổi 1, 1 đuổi 2, 2 đuổi 3, tổng 6 lần ページフォールト."
    },
    {
     "src": "img/s0310.jpg",
     "caption": "Đề 問7: lên 第3正規形 thì loại bỏ gì — 繰返し項目, 部分関数従属, 推移的関数従属 hay 外部キー."
    },
    {
     "src": "img/s0311.jpg",
     "caption": "Đáp án 問7: ア ứng với 1NF, イ với 2NF, ウ với 3NF; 外部キー cần để nối các bảng đã tách."
    }
   ],
   "traps": [
    "Chỉ đếm số lần thay trang (3) mà quên 3 lần nạp vào khung trống.",
    "Nghĩ rằng tham chiếu lại một trang làm nó “trẻ lại” — đó là LRU, không phải FIFO.",
    "Nhầm 2NF với 3NF: 部分関数従属 (phụ thuộc một phần khóa ghép) là của 2NF; 推移的関数従属 mới là của 3NF."
   ],
   "example": {
    "q": "<p><b>問6</b> ページ枠3つ、最初は空。参照順 1, 2, 3, 4, 1, 2 のとき、FIFO方式でのページフォールトの回数はどれか。</p><p>ア 3　イ 4　ウ 5　エ 6</p><p><b>問7</b> 関係を第2正規形から第3正規形にするとき、取り除くものはどれか。</p><p>ア 繰返し項目<br>イ 主キーの一部に対する関数従属<br>ウ 主キー以外の属性の間の関数従属（推移的関数従属）<br>エ 外部キー</p>",
    "a": "<p><b>問6 — 正解：エ（6回）</b></p><p>Lập bảng, ghi trang cũ nhất bên trái: 1, 2, 3 vào 3 khung trống (3 lỗi) → 4: đuổi 1 → [2, 3, 4] → 1: đuổi 2 → [3, 4, 1] → 2: đuổi 3 → [4, 1, 2]. Cả 6 lần tham chiếu đều lỗi.</p><p><b>問7 — 正解：ウ</b></p><p>Ví dụ: 社員(社員番号, 氏名, 部署コード, 部署名) với khóa 社員番号 có 社員番号 → 部署コード → 部署名. Đây là 推移的関数従属 (phụ thuộc giữa hai thuộc tính không phải khóa). Lên 3NF: tách thành 社員(社員番号, 氏名, 部署コード) và 部署(部署コード, 部署名); 部署コード trong bảng 社員 trở thành 外部キー.</p><p>ア bị loại ở bước 1NF, イ ở bước 2NF; エ không bị loại mà còn được tạo ra khi tách bảng.</p>"
   },
   "quiz": [
    {
     "q": "空のページ枠が2個あり、FIFO方式でA、B、A、Cの順に参照する。Cを読み込むときに追い出されるページはどれか。",
     "choices": [
      "B",
      "該当なし",
      "A",
      "AとBの両方"
     ],
     "answer": 2,
     "explain": "FIFO đuổi trang vào sớm nhất. Thứ tự nạp: A rồi B; lần tham chiếu A thứ hai là hit, không làm thay đổi thứ tự → khi nạp C, A bị đuổi. B là đáp án nếu dùng LRU (A vừa được dùng gần đây hơn). “該当なし” sai vì 2 khung đã đầy; “AとBの両方” sai vì C chỉ cần một khung."
    },
    {
     "q": "関係「受注（受注番号、受注日、顧客番号、顧客名）」の主キーは受注番号であり、顧客番号→顧客名の関数従属がある。繰返し項目はない。この関係の正規化の段階として、適切なものはどれか。",
     "choices": [
      "第1正規形であるが、第2正規形ではない",
      "第2正規形であるが、第3正規形ではない",
      "第3正規形である",
      "非正規形である"
     ],
     "answer": 1,
     "explain": "Khóa chính chỉ có 1 thuộc tính (受注番号) nên không thể có 部分関数従属 → đạt 2NF. Nhưng 受注番号 → 顧客番号 → 顧客名 là 推移的関数従属 → chưa đạt 3NF; cần tách 顧客(顧客番号, 顧客名). “Chưa đạt 2NF” sai vì phụ thuộc bộ phận chỉ xảy ra khi khóa gồm nhiều thuộc tính; 非正規形 sai vì không có 繰返し項目."
    }
   ]
  },
  {
   "idx": 110,
   "t": 10268,
   "title_ja": "模試 問8（ネットワーク）",
   "title_vi": "Thi thử A · Mạng và đơn vị",
   "body": "<p><b>問8（ネットワーク）</b>: host 172.16.5.130/25 thuộc mạng có địa chỉ nào? ア 172.16.5.0 / イ 172.16.5.128 / ウ 172.16.5.130 / エ 172.16.5.255. 172.16.5.130/25 có 7 bit host. Chia octet cuối thành hai khối 0–127 và 128–255. Số 130 ở khối sau nên địa chỉ mạng là 172.16.5.128 (<b>イ</b>). Kiểm tra bằng bit: 130 = 1000 0010, AND với mask 1000 0000 → 1000 0000 = 128.</p><table><thead><tr><th>Phương án</th><th>Vì sao sai</th></tr></thead><tbody><tr><td>ア .0</td><td>Đầu khối 0–127 — đúng nếu là /24 hoặc host ở nửa đầu; phản xạ “quen /24”.</td></tr><tr><td>ウ .130</td><td>Chính là địa chỉ host, không phải địa chỉ mạng.</td></tr><tr><td>エ .255</td><td>Broadcast của khối 128–255 (host toàn 1), không phải địa chỉ mạng (host toàn 0).</td></tr></tbody></table><p><b>問9（ネットワーク）</b>: gửi tệp 10 MB qua đường 100 Mbit/s, 伝送効率 80% — mất mấy giây? ア 0.1 / イ 0.8 / ウ 1 / エ 8. Tệp 10 MB có 80 Mbit theo hệ thập phân. Đường 100 Mbit/s, hiệu suất 80%, cho tốc độ thực 80 Mbit/s. Chia ra đúng 1 giây (<b>ウ</b>). Đừng nhân hiệu suất vào dung lượng tệp.</p><div class=\"formula\">thời gian = dữ liệu (bit) ÷ (tốc độ × 伝送効率) = 10 × 8 ÷ (100 × 0.8) = 80 ÷ 80 = 1 秒</div><p>ア 0,1 = 10 ÷ 100: quên đổi byte → bit <b>và</b> quên hiệu suất (slide chỉ rõ). イ 0,8 = 80 ÷ 100: đã ×8 nhưng quên hiệu suất. エ 8 lệch đúng 8 lần so với đáp án — dấu hiệu nhân 8 thêm một lần (đổi đơn vị sai chiều). Mỗi phương án sai ứng với một bước bị bỏ quên, nên hãy viết đủ ba bước: đổi đơn vị → tốc độ thực → chia.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-32-110\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "/n → số bit host = 32 − n; /25 → 7 bit → khối 128 địa chỉ (0–127, 128–255).",
    "Địa chỉ mạng = đầu khối (host toàn 0), broadcast = cuối khối (host toàn 1).",
    "Thời gian truyền = dữ liệu (bit) ÷ (tốc độ × 伝送効率); đổi MB → Mbit bằng ×8 trước.",
    "Hiệu suất làm giảm tốc độ, không làm thay đổi dung lượng tệp."
   ],
   "terms": [
    [
     "伝送効率",
     "でんそうこうりつ",
     "Hiệu suất truyền",
     "Tốc độ thực = tốc độ danh định × 伝送効率. Ví dụ 5 MB bằng 40 Mbit, tốc độ thực 40 × 50% là 20 Mbit/s."
    ],
    [
     "サブネットマスク",
     "",
     "Mặt nạ mạng con",
     "Chỉ ra bao nhiêu bit đầu là phần mạng; /25 = 255.255.255.128."
    ],
    [
     "ネットワークアドレス",
     "",
     "Địa chỉ mạng",
     "Địa chỉ đầu khối, phần host toàn bit 0; không gán cho thiết bị."
    ],
    [
     "ブロードキャストアドレス",
     "",
     "Địa chỉ quảng bá",
     "Địa chỉ cuối khối, phần host toàn bit 1; gửi đến mọi host trong mạng."
    ],
    [
     "ホスト部",
     "ホストぶ",
     "Phần host",
     "32 − độ dài tiền tố; /25 còn 7 bit → khối 2⁷ = 128 địa chỉ."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/110.jpg",
     "caption": "Đề 問9: tệp 10 MB, đường 100 Mbit/s, 伝送効率 80% — các phương án 0.1, 0.8, 1, 8 giây."
    },
    {
     "src": "img/s0312.jpg",
     "caption": "Đáp án 問8: /25 → 7 bit host → khối 128 (0–127, 128–255); 130 thuộc khối sau → mạng 172.16.5.128, broadcast .255."
    },
    {
     "src": "img/s0313.jpg",
     "caption": "Đáp án 問9: 10 MB = 80 Mbit, tốc độ thực 100 × 0.8 = 80 Mbit/s → 1 giây; 0.1 là quên cả ×8 lẫn hiệu suất."
    }
   ],
   "traps": [
    "Chọn 172.16.5.0 vì quen /24; chọn chính địa chỉ host .130 hoặc broadcast .255.",
    "Quên ×8 (byte → bit) hoặc quên ×0,8 (hiệu suất) → 0,1 hay 0,8 giây.",
    "Nhân hiệu suất vào dung lượng tệp thay vì vào tốc độ."
   ],
   "example": {
    "q": "<p><b>問8</b> IPアドレス 172.16.5.130/25 のホストが属するネットワークのアドレスはどれか。</p><p>ア 172.16.5.0　イ 172.16.5.128　ウ 172.16.5.130　エ 172.16.5.255</p><p><b>問9</b> 10Mバイトのファイルを、伝送速度100Mビット/秒、伝送効率80％の回線で送るのにかかる時間は何秒か。</p><p>ア 0.1　イ 0.8　ウ 1　エ 8</p>",
    "a": "<p><b>問8 — 正解：イ</b></p><div class=\"formula\">/25 → ホスト部 32 − 25 = 7ビット → 2⁷ = 128個ずつ<br>第4オクテット: 0〜127 ｜ 128〜255 → 130 は後半<br>ネットワークアドレス 172.16.5.128 ／ ブロードキャスト 172.16.5.255</div><p>Cách bit: 130 = 1000 0010; mask /25 ở octet cuối là 1000 0000; AND → 1000 0000 = 128.</p><p><b>問9 — 正解：ウ</b></p><div class=\"formula\">10 Mバイト × 8 = 80 Mビット<br>実効速度 = 100 × 0.8 = 80 Mビット/秒<br>80 ÷ 80 = 1 秒</div><p>Thứ tự an toàn: đổi đơn vị → tính tốc độ thực → chia. Hiệu suất chỉ áp lên tốc độ, không áp lên dung lượng tệp.</p>"
   },
   "quiz": [
    {
     "q": "伝送速度40Mビット/秒、伝送効率50％の回線で5Mバイトのファイルを送る。Mを10⁶とするとき、転送にかかる時間は何秒か。",
     "choices": [
      "1秒",
      "2秒",
      "0.25秒",
      "0.5秒"
     ],
     "answer": 1,
     "explain": "5 MB × 8 = 40 Mbit; tốc độ thực 40 × 0,5 = 20 Mbit/s → 40 ÷ 20 = 2 giây. 1 giây là quên hiệu suất; 0,25 giây là quên đổi byte → bit (5 ÷ 20); 0,5 giây là nhân hiệu suất vào dung lượng tệp (40 × 0,5 ÷ 40)."
    },
    {
     "q": "IPアドレス 192.168.10.200/26 のホストが属するネットワークのブロードキャストアドレスはどれか。",
     "choices": [
      "192.168.10.192",
      "192.168.10.191",
      "192.168.10.127",
      "192.168.10.255"
     ],
     "answer": 3,
     "explain": "/26 → 6 bit host → khối 64 địa chỉ: 0–63, 64–127, 128–191, 192–255. 200 nằm trong 192–255 → địa chỉ mạng .192, broadcast .255. .192 là địa chỉ mạng (đầu khối, không phải cuối); .191 là broadcast của khối trước; .127 là broadcast nếu nhầm thành /25."
    }
   ]
  },
  {
   "idx": 111,
   "t": 10348,
   "title_ja": "第11章 オリジナル模試と一問一答｜午前形式の模試（セキュリティ〜ストラテジ）",
   "title_vi": "Thi thử A · Đọc điều kiện quyết định",
   "body": "<p><b>問10（セキュリティ）</b>: chữ ký số trên thư A gửi, người nhận B kiểm tra bằng khóa nào? ア Aさんの公開鍵 / イ Aさんの秘密鍵 / ウ Bさんの公開鍵 / エ Bさんの秘密鍵. A ký và B xác minh. Câu hỏi cần khóa công khai của A (<b>ア</b>): chữ ký được tạo bằng 秘密鍵 của người gửi và kiểm tra bằng 公開鍵 của người gửi. イ là khóa dùng để <b>tạo</b> chữ ký, chỉ A giữ; ウ là khóa A dùng khi muốn <b>mã hóa</b> thư gửi cho B (mục đích bảo mật); エ là khóa B dùng để giải mã thư đó. Tóm lại: chữ ký → khóa của người gửi; bảo mật → khóa của người nhận.</p><p><b>問11（セキュリティ）</b>: công nghệ bên nhận phát hiện giả mạo tên miền gửi bằng cách đối chiếu địa chỉ IP của máy chủ gửi với thông tin đăng ký trên DNS của tên miền gửi? ア DKIM / イ OP25B / ウ S/MIME / エ SPF. Nếu máy chủ nhận thư đối chiếu IP máy gửi với thông tin cho phép công bố qua DNS, dấu hiệu này chỉ SPF (<b>エ</b>). DKIM cũng chống giả mạo nhưng kiểm tra bằng <b>chữ ký</b> gắn vào thư; OP25B chặn gửi trực tiếp ra cổng 25 từ bên trong mạng ISP; S/MIME mã hóa và ký nội dung thư phía người dùng. Thuật ngữ giống nhau thì phân biệt bằng “dùng cái gì để kiểm tra”.</p><p><b>問12（システム開発）</b>: cài 20 lỗi, test tìm được 15 lỗi cài và 30 lỗi thật; ước tính số lỗi thật còn lại? ア 5 / イ 10 / ウ 30 / エ 40. Gặp bài ước tính lỗi, 75% lỗi cài sẵn được phát hiện và đã thấy 30 lỗi thật. Tổng thật ước tính 40. Nếu đề hỏi còn lại thì phải trừ 30 để ra 10 (<b>イ</b>).</p><div class=\"formula\">発見率 15 ÷ 20 = 0.75 → 総数 30 ÷ 0.75 = 40 → 残り 40 − 30 = 10</div><p>エ 40 là dừng giữa chừng (tổng), ウ 30 là số đã tìm thấy, ア 5 là số lỗi <b>cài</b> còn sót (20 − 15) — đúng phép tính nhưng sai đối tượng.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-33-111\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Chữ ký số: tạo bằng <b>秘密鍵 của người gửi</b>, kiểm tra bằng <b>公開鍵 của người gửi</b>.",
    "Phân biệt kỹ thuật chống giả mạo người gửi bằng “dùng cái gì để kiểm tra”: SPF = địa chỉ IP, DKIM = chữ ký.",
    "エラー埋込み法: 発見率 = lỗi cài tìm thấy ÷ lỗi cài; tổng lỗi thật = lỗi thật tìm thấy ÷ 発見率; còn lại = tổng − đã tìm.",
    "Đọc lại câu hỏi: hỏi “残っている” thì phải trừ tiếp."
   ],
   "terms": [
    [
     "署名検証",
     "しょめいけんしょう",
     "Xác minh chữ ký",
     "Dùng 公開鍵 của người ký để kiểm tra; phải xác nhận đúng danh tính của bên ký khi lấy khóa công khai (qua chứng thư số)."
    ],
    [
     "秘密鍵",
     "ひみつかぎ",
     "Khóa bí mật",
     "Chỉ chủ sở hữu giữ; dùng để tạo chữ ký hoặc giải mã thư gửi cho mình."
    ],
    [
     "SPF",
     "",
     "Sender Policy Framework",
     "Bên nhận đối chiếu IP máy chủ gửi với danh sách công bố trên DNS của tên miền gửi."
    ],
    [
     "DKIM",
     "",
     "DomainKeys Identified Mail",
     "Bên gửi ký vào thư; bên nhận kiểm tra bằng khóa công khai công bố trên DNS."
    ],
    [
     "エラー埋込み法",
     "エラーうめこみほう",
     "Phương pháp cài lỗi",
     "Cài sẵn lỗi đã biết, dùng tỷ lệ tìm thấy chúng để ước tính tổng số lỗi thật."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/111.jpg",
     "caption": "Đề 問11: kỹ thuật đối chiếu IP máy chủ gửi với thông tin DNS của tên miền gửi — DKIM, OP25B, S/MIME, SPF."
    },
    {
     "src": "img/s0315.jpg",
     "caption": "Đề 問10: B kiểm tra chữ ký số trên thư A gửi bằng khóa nào — khóa công khai/bí mật của A hoặc của B."
    },
    {
     "src": "img/s0318.jpg",
     "caption": "Đáp án 問12: 発見率 15 ÷ 20 = 0.75 → tổng 30 ÷ 0.75 = 40 → còn 40 − 30 = 10; 40 là tổng, 5 là lỗi cài còn sót."
    }
   ],
   "traps": [
    "Chọn khóa của người nhận B vì nghĩ “người kiểm tra dùng khóa của mình” — đó là logic của mã hóa, không phải chữ ký.",
    "Tráo SPF ↔ DKIM (ひっかけ①): SPF kiểm tra bằng IP, DKIM bằng chữ ký.",
    "エラー埋込み: dừng ở tổng 40, hoặc chọn 5 là số lỗi cài còn sót."
   ],
   "example": {
    "q": "<p><b>問10</b> Aさんが送ったメッセージのデジタル署名を、受信者のBさんが検証するときに使う鍵はどれか。</p><p>ア Aさんの公開鍵　イ Aさんの秘密鍵　ウ Bさんの公開鍵　エ Bさんの秘密鍵</p><p><b>問11</b> 電子メールの送信元ドメインの詐称を、受信側で検知する技術のうち、送信サーバのIPアドレスと、送信元ドメインのDNSに登録された情報を照合するものはどれか。</p><p>ア DKIM　イ OP25B　ウ S/MIME　エ SPF</p><p><b>問12</b> テスト前に20個のエラーを埋め込んだ。テストで見つかったのは、埋め込んだエラーが15個、真のエラーが30個だった。残っている真のエラーは何個と推定できるか。</p><p>ア 5　イ 10　ウ 30　エ 40</p>",
    "a": "<p><b>問10 — 正解：ア</b>. A tạo chữ ký bằng 秘密鍵 của A (chỉ A có) → bất kỳ ai, kể cả B, kiểm tra bằng 公開鍵 của A. Kiểm tra thành công nghĩa là thư đúng do A gửi và không bị sửa.</p><p><b>問11 — 正解：エ</b>. “Đối chiếu IP máy chủ gửi với thông tin trên DNS” là SPF. DKIM kiểm tra bằng chữ ký điện tử; OP25B chặn gửi trực tiếp qua cổng 25; S/MIME mã hóa và ký nội dung thư.</p><p><b>問12 — 正解：イ</b></p><div class=\"formula\">発見率 = 15 ÷ 20 = 0.75<br>真のエラー総数 = 30 ÷ 0.75 = 40<br>残り = 40 − 30 = 10</div><p>Ba dòng, ba giá trị: 0.75 → 40 → 10. Phương án エ 40 chính là dòng thứ hai — giá trị dừng giữa chừng.</p>"
   },
   "quiz": [
    {
     "q": "ソフトウェア発行元のデジタル署名を、受信者が検証するときに使う鍵はどれか。",
     "choices": [
      "発行元の公開鍵",
      "受信者の秘密鍵",
      "受信者の公開鍵",
      "発行元の秘密鍵"
     ],
     "answer": 0,
     "explain": "Chữ ký do bên phát hành tạo bằng 秘密鍵 của họ, nên ai cũng kiểm tra được bằng 公開鍵 của bên phát hành; phải xác nhận đúng danh tính của bên ký khi lấy khóa công khai (qua chứng thư số). 発行元の秘密鍵 chỉ bên phát hành giữ, dùng để ký; khóa của người nhận chỉ liên quan khi mã hóa thư gửi cho người nhận."
    },
    {
     "q": "DKIMの説明として、適切なものはどれか。",
     "choices": [
      "送信サーバのIPアドレスを、送信元ドメインのDNSに登録された情報と照合する。",
      "送信側がメールに付けたデジタル署名を、DNSで公開された公開鍵で検証する。",
      "ISPの内部から外部の25番ポートへの直接の送信を遮断する。",
      "利用者がメール本文を暗号化し、デジタル署名を付ける。"
     ],
     "answer": 1,
     "explain": "DKIM: bên gửi ký vào thư, bên nhận lấy 公開鍵 công bố trên DNS của tên miền gửi để kiểm tra. Phương án đối chiếu IP là SPF (bẫy ① tráo khái niệm); chặn cổng 25 là OP25B; mã hóa và ký phía người dùng là S/MIME."
    }
   ]
  },
  {
   "idx": 112,
   "t": 10455,
   "title_ja": "模試 問13（プロジェクトマネジメント）",
   "title_vi": "Thi thử A · Chi phí và giờ ngừng",
   "body": "<p><b>問13（プロジェクトマネジメント）</b>: theo EVM, hiện tại PV = 100万円, EV = 90万円, AC = 120万円. Tình trạng dự án? ア tiến độ vượt, chi phí trong ngân sách / イ tiến độ vượt, chi phí vượt / ウ tiến độ chậm, chi phí trong ngân sách / エ tiến độ chậm, chi phí vượt (nguyên văn tiếng Nhật ở phần bài tập). Với PV = 100, EV = 90, AC = 120, chênh lệch tiến độ SV = EV − PV = −10 và chi phí CV = EV − AC = −30. Dự án vừa chậm vừa tốn hơn giá trị công việc hoàn thành → <b>エ</b>. Tác giả dặn: cả hai đều “lấy EV trừ”, nhớ vậy là không nhầm dấu.</p><div class=\"formula\">SV = EV − PV = 90 − 100 = −10 → 遅れ<br>CV = EV − AC = 90 − 120 = −30 → 予算超過（CPI = 90 ÷ 120 = 0.75）</div><p>ア sai cả hai vế. イ xuất hiện khi trừ ngược PV − EV = +10 rồi hiểu số dương là “vượt tiến độ”. ウ xuất hiện khi trừ ngược AC − EV = +30 rồi hiểu là “còn dư ngân sách”.</p><p><b>問14（サービスマネジメント）</b>: dịch vụ cung cấp 8h–20h mỗi ngày, 25 ngày/tháng; mục tiêu 可用性 ≥ 99.0%. Thời gian ngừng tối đa mỗi tháng? ア 1.2 / イ 2.4 / ウ 3 / エ 7.2. Dịch vụ chạy 8h–20h, 25 ngày mỗi tháng. Khung cam kết là 12 × 25 = 300 giờ. Sẵn sàng 99% cho phép dừng 3 giờ (<b>ウ</b>). Đáp án 7,2 giờ thuộc giả định 24 giờ trong 30 ngày (720 giờ × 1%) — bẫy “không đọc 提供時間帯”. ア 1,2 và イ 2,4 là số nhiễu (1% của 120 giờ, 240 giờ), không khớp với khung thời gian nào của đề.</p><p>Điểm chung của hai câu: đọc kỹ <b>dữ kiện định nghĩa</b> (công thức trừ theo thứ tự nào, giờ cung cấp là bao nhiêu) trước khi bấm máy.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-33-112\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "EVM: <b>SV = EV − PV</b>, <b>CV = EV − AC</b>; cả hai đều lấy EV trừ, âm là xấu (chậm / vượt chi).",
    "SPI = EV ÷ PV, CPI = EV ÷ AC; nhỏ hơn 1 là chậm / vượt chi.",
    "可用性 tính trên <b>thời gian cung cấp dịch vụ đã cam kết</b> (提供時間帯), không phải 24 giờ × 30 ngày.",
    "Thời gian ngừng cho phép = thời gian cung cấp × (1 − mục tiêu 可用性)."
   ],
   "terms": [
    [
     "コスト差異",
     "コストさい",
     "Chênh lệch chi phí (CV)",
     "CV = EV − AC. Giá trị âm cho thấy chi nhiều hơn giá trị công việc đã đạt."
    ],
    [
     "スケジュール差異",
     "スケジュールさい",
     "Chênh lệch tiến độ (SV)",
     "SV = EV − PV; âm là chậm so với kế hoạch."
    ],
    [
     "アーンドバリュー",
     "",
     "Giá trị thu được (EV)",
     "Giá trị ngân sách của phần việc đã thực sự hoàn thành tại thời điểm đo."
    ],
    [
     "コスト効率指数",
     "コストこうりつしすう",
     "Chỉ số hiệu quả chi phí (CPI)",
     "CPI = EV ÷ AC; nhỏ hơn 1 là vượt chi phí."
    ],
    [
     "可用性",
     "かようせい",
     "Tính sẵn sàng",
     "Tỷ lệ thời gian dịch vụ dùng được trên thời gian cung cấp đã cam kết."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/112.jpg",
     "caption": "Đề 問14: dịch vụ 8h–20h, 25 ngày/tháng, 可用性 ≥ 99.0% — các phương án 1.2, 2.4, 3, 7.2 giờ."
    },
    {
     "src": "img/s0320.jpg",
     "caption": "Đáp án 問13: SV = 90 − 100 = −10 (chậm), CV = 90 − 120 = −30 (vượt chi, CPI = 0.75)."
    },
    {
     "src": "img/s0322.jpg",
     "caption": "Đáp án 問14: 12 giờ × 25 ngày = 300 giờ → 1% = 3 giờ; 7.2 là tính theo 24 giờ × 30 ngày."
    }
   ],
   "traps": [
    "Trừ ngược chiều (PV − EV, AC − EV) rồi đọc số dương là “tốt” → chọn イ hoặc ウ.",
    "SLA: tính trên 24 giờ × 30 ngày = 720 giờ → 7,2 giờ (エ).",
    "Nhớ nhầm ngưỡng của CPI / SPI: nhỏ hơn 1 mới là xấu."
   ],
   "example": {
    "q": "<p><b>問13</b> EVMで、現時点のPVが100万円、EVが90万円、ACが120万円であった。このプロジェクトの状況はどれか。</p><p>ア 進捗は計画より進み、コストは予算内<br>イ 進捗は計画より進み、コストは予算超過<br>ウ 進捗は計画より遅れ、コストは予算内<br>エ 進捗は計画より遅れ、コストは予算超過</p><p><b>問14</b> サービスの提供時間は毎日8時〜20時、月25日。可用性の目標が99.0％以上のとき、1か月に許される停止時間は最大何時間か。</p><p>ア 1.2　イ 2.4　ウ 3　エ 7.2</p>",
    "a": "<p><b>問13 — 正解：エ</b></p><div class=\"formula\">SV = EV − PV = 90 − 100 = −10 → 遅れ<br>CV = EV − AC = 90 − 120 = −30 → 予算超過</div><p>Kiểm tra bằng chỉ số: SPI = 90 ÷ 100 = 0.9 &lt; 1 (chậm), CPI = 90 ÷ 120 = 0.75 &lt; 1 (vượt chi). Nghĩa là: theo kế hoạch đến hôm nay phải làm xong phần việc trị giá 100万円 nhưng mới xong 90万円, mà đã tiêu 120万円.</p><p><b>問14 — 正解：ウ</b></p><div class=\"formula\">提供時間 = (20 − 8) 時間 × 25 日 = 300 時間<br>許容停止時間 = 300 × (1 − 0.99) = 3 時間</div><p>Không dùng 24 giờ × 30 ngày = 720 giờ (→ 7.2, phương án エ): thời gian ngoài giờ cung cấp không tính vào 可用性.</p>"
   },
   "quiz": [
    {
     "q": "EVMで、EVが70万円、ACが85万円のとき、コスト差異（CV）は何万円か。",
     "choices": [
      "−15",
      "15",
      "155",
      "0.82"
     ],
     "answer": 0,
     "explain": "CV = EV − AC = 70 − 85 = −15 (âm → vượt chi). +15 là trừ ngược chiều (AC − EV); 155 là cộng nhầm; 0,82 là CPI = EV ÷ AC — một chỉ số khác, không phải chênh lệch."
    },
    {
     "q": "サービスの提供時間は平日の9時〜17時で、月20日である。可用性の目標を99.5％以上とするとき、1か月に許される停止時間は最大何時間か。",
     "choices": [
      "3.6",
      "1.6",
      "0.8",
      "8"
     ],
     "answer": 2,
     "explain": "Thời gian cung cấp = 8 giờ × 20 ngày = 160 giờ; được ngừng 0,5% → 160 × 0,005 = 0,8 giờ. 3,6 là tính theo 24 giờ × 30 ngày = 720 giờ; 1,6 là nhầm mục tiêu thành 99% (1%); 8 là lấy 5% thay vì 0,5%."
    }
   ]
  },
  {
   "idx": 113,
   "t": 10541,
   "title_ja": "模試 問15（企業活動）",
   "title_vi": "Thi thử A · Từ doanh thu tới thị phần",
   "body": "<p><b>問15（企業活動）</b>: 固定費 240万円, 変動費率 0.4 → 損益分岐点売上高? ア 96 / イ 336 / ウ 400 / エ 600. Định phí 240 và biến phí bằng 40% doanh thu. Phần đóng góp là 60%, doanh thu hòa vốn = 240/0,6 = 400 (<b>ウ</b>). Kiểm tra lại 400 − 160 − 240 = 0. エ 600 là chia cho 変動費率 0,4 — slide dặn “phải chia cho 限界利益率”; ア 96 = 240 × 0,4 (nhân thay vì chia); イ 336 = 240 + 96.</p><div class=\"formula\">損益分岐点売上高 = 固定費 ÷ (1 − 変動費率) = 240 ÷ 0.6 = 400</div><p><b>問16（法務）</b>: A社 thuê B社 phát triển chương trình, hợp đồng không quy định quyền tác giả; nhân viên B社 viết theo nhiệm vụ. Bản quyền thuộc về ai? ア A社 / イ B社 / ウ A社とB社の共有 / エ nhân viên B社 đã viết. Đáp án <b>イ</b>: với 委託開発, nếu hợp đồng không ghi thì bản quyền thuộc bên thực sự tạo ra (受託者 = B社); vì nhân viên làm theo nhiệm vụ nên là 職務著作 của B社, không phải của cá nhân. ア là suy nghĩ “ai trả tiền thì sở hữu”; ウ không có quy tắc đồng sở hữu mặc định; エ bỏ qua 職務著作. Muốn A社 sở hữu thì phải ghi việc chuyển nhượng vào hợp đồng.</p><p><b>問17（経営戦略）</b>: trong PPM, 市場成長率 cao và 相対的市場占有率 thấp là? ア 金のなる木 / イ 花形 / ウ 負け犬 / エ 問題児. Trong PPM, tăng trưởng cao nhưng thị phần tương đối thấp là dấu hỏi (<b>エ 問題児</b>): đầu tư mạnh thì có thể thành 花形, không được thì tính rút lui. Đừng gọi sản phẩm là ngôi sao chỉ vì thị trường tăng nhanh. Cần đọc đủ hai trục.</p><table><thead><tr><th></th><th>占有率 cao</th><th>占有率 thấp</th></tr></thead><tbody><tr><td>成長率 cao</td><td>花形</td><td>問題児</td></tr><tr><td>成長率 thấp</td><td>金のなる木</td><td>負け犬</td></tr></tbody></table><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-33-113\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "<b>損益分岐点売上高 = 固定費 ÷ (1 − 変動費率)</b>; mẫu số là 限界利益率, không phải 変動費率.",
    "委託開発 không có điều khoản → bản quyền thuộc <b>bên nhận thầu (受託者)</b>; nhân viên làm theo nhiệm vụ → 職務著作 thuộc công ty.",
    "PPM: cao/cao = 花形; tăng trưởng cao + thị phần thấp = 問題児; thấp/cao = 金のなる木; thấp/thấp = 負け犬."
   ],
   "terms": [
    [
     "損益分岐点売上高",
     "そんえきぶんきてんうりあげだか",
     "Doanh thu hòa vốn",
     "固定費 ÷ (1 − 変動費率). Ví dụ 変動費率 80% thì phần còn lại là 20% nên cần 100/0,2 = 500."
    ],
    [
     "限界利益率",
     "げんかいりえきりつ",
     "Tỷ suất lãi biên",
     "1 − 変動費率: phần doanh thu còn lại để bù định phí; là mẫu số đúng của công thức hòa vốn."
    ],
    [
     "職務著作",
     "しょくむちょさく",
     "Tác phẩm theo nhiệm vụ",
     "Nhân viên tạo ra theo nhiệm vụ của pháp nhân → pháp nhân là tác giả (nếu không có thỏa thuận khác)."
    ],
    [
     "受託者",
     "じゅたくしゃ",
     "Bên nhận thầu",
     "Bên nhận làm phần mềm theo hợp đồng ủy thác; giữ bản quyền khi hợp đồng không quy định."
    ],
    [
     "問題児",
     "もんだいじ",
     "Question mark (PPM)",
     "Tăng trưởng cao, thị phần thấp; cần đầu tư để thành 花形, không thì cân nhắc rút lui."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/113.jpg",
     "caption": "Đề 問16: A社 thuê B社 làm phần mềm, hợp đồng không quy định — bản quyền thuộc A社, B社, đồng sở hữu hay nhân viên?"
    },
    {
     "src": "img/s0323.jpg",
     "caption": "Đề 問15: 固定費 240万円, 変動費率 0.4 → 損益分岐点売上高; các phương án 96, 336, 400, 600."
    },
    {
     "src": "img/s0325.jpg",
     "caption": "Đáp án 問16: không có hợp đồng thì thuộc bên nhận thầu; nhân viên làm theo nhiệm vụ nên là 職務著作 của B社."
    }
   ],
   "traps": [
    "Chia cho 変動費率 thay vì 限界利益率 → 600.",
    "Nghĩ “ai trả tiền thì sở hữu” → A社; hoặc nghĩ nhân viên viết code là tác giả → bỏ qua 職務著作.",
    "Đảo trục PPM: nhầm 金のなる木 (tăng trưởng thấp, thị phần cao) với 問題児 (tăng trưởng cao, thị phần thấp)."
   ],
   "example": {
    "q": "<p><b>問15</b> 固定費が240万円、変動費率が0.4のとき、損益分岐点売上高は何万円か。</p><p>ア 96　イ 336　ウ 400　エ 600</p><p><b>問16</b> A社がB社にプログラムの開発を委託した。契約で著作権の帰属を定めていないとき、そのプログラムの著作権は原則として誰に帰属するか。B社の従業員が職務として作成した。</p><p>ア A社　イ B社　ウ A社とB社の共有　エ 作成したB社の従業員</p><p><b>問17</b> PPMで、市場成長率が高く、相対的市場占有率が低い事業はどれか。</p><p>ア 金のなる木　イ 花形　ウ 負け犬　エ 問題児</p>",
    "a": "<p><b>問15 — 正解：ウ（400万円）</b>. 限界利益率 = 1 − 0.4 = 0.6 → 240 ÷ 0.6 = 400. Kiểm tra: doanh thu 400 → biến phí 400 × 0.4 = 160 → lợi nhuận 400 − 160 − 240 = 0 ✓.</p><p><b>問16 — 正解：イ（B社）</b>. Bước 1 — hợp đồng không quy định → nguyên tắc: bản quyền thuộc bên thực sự tạo ra (bên nhận thầu B社, không phải bên đặt hàng A社). Bước 2 — người viết là nhân viên B社 làm theo nhiệm vụ → 職務著作 → tác giả là B社, không phải cá nhân.</p><p><b>問17 — 正解：エ（問題児）</b>. Đặt hai trục: 成長率 cao (hàng trên), 占有率 thấp (cột phải) → ô 問題児. 花形 = cao/cao, 金のなる木 = thấp/cao, 負け犬 = thấp/thấp.</p>"
   },
   "quiz": [
    {
     "q": "固定費が100万円、変動費率が80％のとき、損益分岐点売上高は何万円か。",
     "choices": [
      "125",
      "180",
      "500",
      "20"
     ],
     "answer": 2,
     "explain": "100 ÷ (1 − 0,8) = 100 ÷ 0,2 = 500. 125 là chia cho 変動費率 0,8; 180 là cộng 100 + 80; 20 là nhân 100 × 0,2 thay vì chia."
    },
    {
     "q": "PPMにおいて、市場成長率が低く、相対的市場占有率が高い事業の一般的な位置付けはどれか。",
     "choices": [
      "多くの投資を必要とし、占有率を上げれば花形になりうる事業",
      "成長率も占有率も高く、競争を維持するための投資も大きい事業",
      "成長率も占有率も低く、撤退を検討する事業",
      "少ない投資で安定した資金を生み、他の事業の資金源となる事業"
     ],
     "answer": 3,
     "explain": "Tăng trưởng thấp + thị phần cao = 金のなる木: thị trường đã chín nên không cần đầu tư nhiều, lại tạo dòng tiền ổn định để nuôi 問題児 và 花形. Phương án 1 là 問題児, phương án 2 là 花形, phương án 3 là 負け犬."
    }
   ]
  },
  {
   "idx": 114,
   "t": 10644,
   "title_ja": "模試の振り返り",
   "title_vi": "Biến câu sai thành bài ôn",
   "body": "<p>17 câu 午前 kết thúc ở đây. Tác giả cho bảng “sai câu nào thì về chương nào” và một nhận xét quan trọng: <b>trong câu tính, các phương án sai gần như luôn có “giá trị dừng giữa chừng” và “giá trị bỏ qua một bước”</b>. Tính đến cuối rồi đọc lại xem đề hỏi gì.</p><table><thead><tr><th>問</th><th>Lĩnh vực</th><th>Quay về</th></tr></thead><tbody><tr><td>1〜6</td><td>基礎理論・アルゴリズム・コンピュータ</td><td>Chương 1, 2</td></tr><tr><td>7</td><td>データベース</td><td>Chương 3</td></tr><tr><td>8・9</td><td>ネットワーク</td><td>Chương 4</td></tr><tr><td>10・11</td><td>セキュリティ</td><td>Chương 5</td></tr><tr><td>12</td><td>システム開発</td><td>Chương 6</td></tr><tr><td>13・14</td><td>マネジメント</td><td>Chương 7</td></tr><tr><td>15〜17</td><td>ストラテジ</td><td>Chương 8</td></tr></tbody></table><p>Nhìn lại 17 câu sẽ thấy quy luật: 問12 có 40 (tổng — dừng giữa chừng), 問9 có 0,1 và 0,8 (bỏ bước đổi đơn vị / hiệu suất), 問4 có 120 (bỏ pipeline), 問14 có 7,2 (bỏ bước đọc giờ cung cấp), 問15 có 600 (chia nhầm mẫu số). Nghĩa là số bạn tính ra <b>có trong phương án</b> chưa chứng minh được nó đúng.</p><p>Cách ôn câu sai: che lời giải rồi viết một dòng chỉ ra bước mình dừng quá sớm. Ví dụ “tìm được tổng số lỗi 40 rồi quên trừ số đã tìm thấy”. Tách lỗi hiểu khái niệm khỏi lỗi tính và lỗi đọc đề. Đổi một dữ kiện rồi tự tính. Nếu đã phát hiện 36 lỗi thật với tỷ lệ 75%, tổng là 48 và còn 12. Khi đổi số vẫn giải được, bạn đã nhớ quy trình.</p><p>Slide đầu của mục này là đáp án 問17 (bảng 4 ô PPM): hãy nhớ vị trí 4 ô đúng như bảng — trục dọc 成長率, trục ngang 占有率.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-33-114\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Sai câu nào thì quay lại đúng chương: 1〜6 → ch1–2, 7 → ch3, 8・9 → ch4, 10・11 → ch5, 12 → ch6, 13・14 → ch7, 15〜17 → ch8.",
    "Trong bài tính, phương án sai thường là <b>giá trị dừng giữa chừng</b> hoặc <b>giá trị bỏ qua một bước</b>.",
    "Tính xong, đọc lại câu hỏi: hỏi tổng hay phần còn lại, bit hay byte, gấp mấy lần hay giá trị mới.",
    "Phân loại lỗi (khái niệm / tính toán / đọc đề) rồi đổi số để tự kiểm tra lại quy trình."
   ],
   "terms": [
    [
     "振り返り",
     "ふりかえり",
     "Nhìn lại kết quả",
     "Tìm đúng bước mình dừng sớm rồi quay về chương tương ứng. Ví dụ: tổng ước tính là 40, đề hỏi phần chưa tìm thấy nên phải trừ tiếp 28."
    ],
    [
     "途中の値",
     "とちゅうのあたい",
     "Giá trị giữa chừng",
     "Kết quả của một bước trung gian (như tổng số lỗi) được đặt sẵn làm phương án sai."
    ],
    [
     "発見率",
     "はっけんりつ",
     "Tỷ lệ phát hiện",
     "Số lỗi cài tìm thấy ÷ số lỗi đã cài; giả định lỗi thật cũng được tìm thấy theo cùng tỷ lệ."
    ],
    [
     "残存エラー数",
     "ざんぞんエラーすう",
     "Số lỗi còn lại",
     "Tổng số lỗi ước tính trừ đi số lỗi thật đã tìm thấy."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/114.jpg",
     "caption": "Bảng 模試の振り返り: sai câu nào thì quay về chương nào; câu tính hầu như luôn có giá trị dừng giữa chừng và giá trị bỏ một bước."
    },
    {
     "src": "img/s0326.jpg",
     "caption": "Đáp án 問17: bảng 4 ô PPM — 成長率 cao + 占有率 thấp là 問題児; đầu tư nâng thị phần thì có thể thành 花形."
    }
   ],
   "traps": [
    "Thấy giá trị mình tính ra có trong phương án là chọn ngay, không đọc lại câu hỏi (chọn 40 thay vì 10).",
    "Chỉ xem đáp án đúng rồi bỏ qua — không biết mình đã rơi vào bẫy nào để lần sau tránh.",
    "Học thuộc đáp án của đề thi thử thay vì quy trình — đổi số là sai."
   ],
   "example": {
    "q": "<p>テスト前に40個のエラーを埋め込んだ。テストの結果、埋め込んだエラーが32個、真のエラーが48個見つかった。</p><p>⑴ 埋め込んだエラーの発見率を求めよ。<br>⑵ 真のエラーの総数を推定せよ。<br>⑶ 残っている真のエラーの数を推定せよ。</p>",
    "a": "<p>⑴ 32 ÷ 40 = <b>0.8</b>.</p><p>⑵ Giả định lỗi thật cũng được tìm thấy với tỷ lệ 0,8: 48 ÷ 0.8 = <b>60</b>.</p><p>⑶ 60 − 48 = <b>12</b>.</p><p>Đây chính là 問12 đổi số. Nếu đề chỉ hỏi ⑶ dạng 4択, các phương án nhiễu sẽ là 60 (tổng — dừng ở ⑵), 8 (lỗi cài còn sót 40 − 32), 48 (số đã tìm thấy) hoặc 38.4 (48 × 0.8 — nhân thay vì chia). Viết đủ ba dòng như trên thì không thể rơi vào giá trị giữa chừng.</p>"
   },
   "quiz": [
    {
     "q": "真のエラーを28個発見した。発見率が70％と推定されるとき、未発見の真のエラーは推定何個か。",
     "choices": [
      "40",
      "12",
      "19.6",
      "8.4"
     ],
     "answer": 1,
     "explain": "Tổng ước tính = 28 ÷ 0,7 = 40; chưa phát hiện = 40 − 28 = 12. 40 là dừng giữa chừng (tổng); 19,6 là nhân 28 × 0,7 thay vì chia; 8,4 = 28 × 0,3 — áp tỷ lệ bỏ sót lên số đã tìm thấy, trong khi 30% là của tổng (40 × 0,3 = 12)."
    },
    {
     "q": "計算問題の誤りの選択肢に関する記述として、模試の振り返りで指摘されたものはどれか。",
     "choices": [
      "計算の途中で止めた値や、手順を一つ飛ばした値が並んでいることが多い。",
      "問題文に出てこない無関係な数値だけが並んでいる。",
      "正解の値を四捨五入した値だけが並んでいる。",
      "正解の値の2倍になる値が必ず一つ並んでいる。"
     ],
     "answer": 0,
     "explain": "Slide 模試の振り返り ghi: câu tính gần như luôn có “giá trị dừng giữa chừng” và “giá trị bỏ qua một bước” trong các phương án (ví dụ 40 ở 問12, 120 ở 問4). Các phương án nhiễu không phải số ngẫu nhiên hay số làm tròn — chúng cố ý khớp với một lỗi quy trình, nên mới dễ bị chọn."
    }
   ]
  },
  {
   "idx": 115,
   "t": 10663,
   "title_ja": "第11章 オリジナル模試と一問一答｜午後形式の模試（問1型）",
   "title_vi": "Thi thử B · Đăng nhập bất thường",
   "body": "<p>Hãy so sánh điều kiện phát sinh khóa tài khoản với tình huống của công ty X. Viết nguyên nhân trong một câu.</p><p><b>Bối cảnh (bài gốc của tác giả)</b>: site thành viên của X社 bị thử đăng nhập hàng loạt trong thời gian ngắn và một số tài khoản bị chiếm. Các cặp ID/mật khẩu dùng để thử bị lộ từ site của công ty khác; người bị chiếm là thành viên <b>dùng lại cùng mật khẩu</b>. X社 xem xét 3 biện pháp: 対策1 khóa ID 30 phút nếu sai 5 lần liên tiếp; 対策2 khi thiết bị hoặc nơi truy cập khác thường thì gửi mã xác nhận đến smartphone đã đăng ký; 対策3 gắn một chuỗi ngẫu nhiên khác nhau cho từng thành viên [b] rồi mới băm mật khẩu để lưu.</p><p><b>設問1</b> (tên tấn công [a]): từ khóa trong 本文 là “cặp ID/mật khẩu bị lộ từ site khác” + “dùng lại mật khẩu” → <b>パスワードリスト攻撃</b>. Không phải ブルートフォース (thử mọi mật khẩu cho một ID), dù “nhiều lần thử trong thời gian ngắn” dễ gây nhầm.</p><p><b>設問2</b> ([b]): chuỗi ngẫu nhiên khác nhau cho từng người, gắn vào trước khi băm → <b>ソルト</b>. Lưu ý: salt bảo vệ khi CSDL băm của chính X社 bị lộ (chống bảng tra sẵn), chứ không chặn được tấn công danh sách này.</p><p><b>設問3</b> (lý do, 30字): điểm mấu chốt là tấn công dùng <b>cặp đúng</b> đã bị lộ. Mỗi ID chỉ cần thử 1 lần: dùng lại mật khẩu thì vào được ngay, không thì sai 1 lần rồi chuyển sang ID khác — không bao giờ đến “5 lần liên tiếp”, nên khóa không kích hoạt. Cách viết: nối <b>cơ chế của biện pháp</b> với <b>đặc điểm của tấn công</b> bằng chính từ ngữ của 本文 (xem bài tập).</p><p>Ngược lại, 対策2 là <b>リスクベース認証</b>: dù mật khẩu đúng đã bị biết, không có smartphone của chính chủ thì vẫn không đăng nhập được → rất hiệu quả với tấn công này. Lỗi hay gặp: viết lý do chỉ bằng hiện tượng (“vì bị đăng nhập trái phép”) mà không chỉ ra vì sao điều kiện khóa không thỏa.</p>",
   "key": [
    "Thấy “cặp ID/mật khẩu bị lộ từ site khác” + “người dùng dùng lại mật khẩu” → <b>パスワードリスト攻撃</b>.",
    "Chuỗi ngẫu nhiên khác nhau cho từng người, gắn vào trước khi băm → <b>ソルト</b>.",
    "Câu 理由 30字: nối <b>cơ chế của biện pháp</b> (khóa khi sai 5 lần liên tiếp) với <b>đặc điểm của tấn công</b> (mỗi ID chỉ thử 1 lần bằng cặp đúng), kết thúc bằng 〜から.",
    "対策2 là <b>リスクベース認証</b>: biết mật khẩu đúng nhưng không có smartphone của chủ tài khoản thì vẫn không đăng nhập được."
   ],
   "terms": [
    [
     "リスクベース認証",
     "",
     "Xác thực theo rủi ro",
     "Mức xác minh thay đổi theo dấu hiệu bất thường của lần đăng nhập."
    ],
    [
     "パスワードリスト攻撃",
     "パスワードリストこうげき",
     "Tấn công danh sách mật khẩu",
     "Dùng cặp ID/mật khẩu bị lộ từ dịch vụ khác để đăng nhập; nhắm vào người dùng lại mật khẩu."
    ],
    [
     "ブルートフォース攻撃",
     "ブルートフォースこうげき",
     "Tấn công vét cạn",
     "Thử lần lượt mọi mật khẩu cho một ID; bị khóa tài khoản chặn hiệu quả."
    ],
    [
     "ソルト",
     "",
     "Salt",
     "Chuỗi ngẫu nhiên khác nhau cho từng người, gắn vào mật khẩu trước khi băm để chống bảng tra sẵn."
    ],
    [
     "アカウントロック",
     "",
     "Khóa tài khoản",
     "Tạm khóa ID khi đăng nhập sai liên tiếp quá số lần quy định."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/115.jpg",
     "caption": "Bản văn bài 午後: ba biện pháp của X社 (khóa sau 5 lần sai, mã xác nhận qua smartphone, chuỗi ngẫu nhiên [b] trước khi băm) và ba 設問."
    },
    {
     "src": "img/s0330.jpg",
     "caption": "Đáp án: a = パスワードリスト攻撃, b = ソルト, 設問3 = 一つのIDに対する試行が1回で済み、ロックされないから; 対策2 là リスクベース認証."
    }
   ],
   "traps": [
    "Trả lời ブルートフォース攻撃 vì thấy “nhiều lần đăng nhập trong thời gian ngắn” — nhưng mỗi ID chỉ bị thử 1 lần bằng cặp đúng.",
    "Viết lý do chỉ bằng hiện tượng (“vì bị đăng nhập trái phép”) mà không nối với điều kiện khóa của 対策1.",
    "Nhầm ソルト với ストレッチング (băm lặp nhiều lần).",
    "Vượt 30字 hoặc không kết thúc bằng 〜から / 〜ため khi đề hỏi 理由."
   ],
   "example": {
    "q": "<p>X社の会員サイトに、短時間に大量のログインが試行され、一部の会員のアカウントにログインされた。試行に使われたIDとパスワードの組は、他社のサイトから流出したものであった。ログインされたのは、そのサイトと同じパスワードを使い回していた会員であった。X社は次の対策を検討した。</p><ul><li>対策1：同じIDで連続5回ログインに失敗したら、そのIDを30分間ロックする。</li><li>対策2：利用者の端末やアクセス元がいつもと違うときに、登録済みのスマートフォンに確認コードを送り、入力を求める。</li><li>対策3：パスワードは、会員ごとに異なるランダムな文字列 [ b ] を付けてからハッシュ値にして保存する。</li></ul><p><b>設問</b> 対策1だけでは、この攻撃を防ぎにくい理由を30字以内で述べよ。</p>",
    "a": "<p><b>解答例：一つのIDに対する試行が1回で済み、ロックされないから</b>（30字以内）</p><p><b>Bước 1 — đọc điều kiện của biện pháp</b>: 対策1 chỉ khóa khi “同じIDで連続5回ログインに失敗”.</p><p><b>Bước 2 — tìm đặc điểm của tấn công trong 本文</b>: “他社のサイトから流出した…組” → kẻ tấn công có sẵn cặp đúng, nên với mỗi ID chỉ thử đúng 1 lần. Người dùng lại mật khẩu thì vào được ngay lần đầu; người không dùng lại thì sai 1 lần rồi kẻ tấn công chuyển sang ID khác. Không có ID nào bị sai 5 lần liên tiếp.</p><p><b>Bước 3 — ghép bằng từ của 本文, kết thúc 〜から</b>: “試行が1回で済み” (đặc điểm) + “ロックされない” (điều kiện của biện pháp không thỏa) → đáp án mẫu.</p><p>Cách viết khác như 「正しい認証情報なら失敗回数が増えないから。」 cũng đúng hướng, nhưng chỉ nói trường hợp đăng nhập thành công; đáp án mẫu nêu “mỗi ID chỉ thử 1 lần” nên bao cả trường hợp thất bại. Hai 設問 còn lại: a = パスワードリスト攻撃, b = ソルト.</p>"
   },
   "quiz": [
    {
     "q": "普段と異なる環境からのログインに限って、追加の本人確認を要求する認証方式はどれか。",
     "choices": [
      "リスクベース認証",
      "増分バックアップ",
      "全アカウントの一斉ロック",
      "シングルサインオン"
     ],
     "answer": 0,
     "explain": "Chỉ khi môi trường khác thường mới yêu cầu xác minh thêm = リスクベース認証 (mức xác minh thay đổi theo dấu hiệu bất thường của lần đăng nhập). シングルサインオン là đăng nhập một lần dùng cho nhiều dịch vụ; 増分バックアップ là sao lưu; khóa đồng loạt mọi tài khoản không phân biệt rủi ro và làm ngừng dịch vụ của người dùng hợp lệ."
    },
    {
     "q": "他社のサイトから流出したIDとパスワードの組を使って、別のサイトへのログインを試みる攻撃はどれか。",
     "choices": [
      "ブルートフォース攻撃",
      "リバースブルートフォース攻撃",
      "辞書攻撃",
      "パスワードリスト攻撃"
     ],
     "answer": 3,
     "explain": "Dùng cặp ID/mật khẩu đã lộ ở nơi khác = パスワードリスト攻撃, khai thác thói quen dùng lại mật khẩu. ブルートフォース thử mọi tổ hợp cho một ID (bị 対策1 chặn); リバースブルートフォース cố định mật khẩu rồi đổi ID; 辞書攻撃 thử các từ có trong từ điển."
    }
   ]
  },
  {
   "idx": 116,
   "t": 10839,
   "title_ja": "第11章 オリジナル模試と一問一答｜一問一答30問",
   "title_vi": "Tự gọi lại kiến thức kỹ thuật",
   "body": "<p>Phần cuối chương 11 là <b>一問一答 30 câu</b>, chia 3 đợt 10 câu: テクノロジ (1–10), DB・NW・セキュリティ (11–20), 開発・マネジメント・ストラテジ (21–30). Cách dùng: đọc câu hỏi trên màn hình, <b>nói to hoặc viết đáp án ra trước</b>, rồi mới xem bảng đáp án. Đây là luyện “gọi lại” (recall) — khó hơn đọc lại nhưng nhớ lâu hơn nhiều.</p><p>Hãy trả lời thành tiếng trước khi đọc dòng tiếp. Tác vụ bị thu hồi CPU về đâu? Nên thống nhất điều gì để tránh vòng chờ khóa? Lọc nhóm bằng mệnh đề nào? Giao thức nào tìm MAC theo IPv4?</p><p>Lần lượt là Ready, thứ tự lấy khóa, HAVING và ARP. Với mỗi câu, nêu thêm một đáp án gần giống và lý do loại nó. Ví dụ WHERE lọc trước bước gom nhóm.</p><p>Mục này gồm câu 1–20 (bảng đầy đủ ở phần bài tập). Những cặp dễ nhầm nên tự kiểm tra thêm:</p><ul><li><b>情報落ち</b> (cộng số rất lớn với số rất nhỏ) ↔ 桁落ち (trừ hai số gần bằng nhau).</li><li><b>フェールセーフ</b> (hỏng thì dừng về phía an toàn) ↔ フェールソフト (thu hẹp chức năng nhưng chạy tiếp).</li><li><b>アクチュエータ</b> (tín hiệu điện → chuyển động) ↔ センサー (đại lượng vật lý → tín hiệu điện).</li><li><b>ロールフォワード</b> (làm lại cập nhật đã commit) ↔ ロールバック (hủy cập nhật chưa commit).</li><li><b>ストレッチング</b> (lặp băm nhiều lần) ↔ ソルト (chuỗi ngẫu nhiên riêng cho từng người).</li><li><b>PSIRT</b> (lỗ hổng của sản phẩm bán ra) ↔ CSIRT (sự cố của hệ thống nội bộ).</li></ul><p>Với câu tính như câu 15 (/27 → 2⁵ − 2 = 30), hãy nói được vì sao trừ 2: địa chỉ mạng và broadcast không gán cho thiết bị. Câu nào không bật ra ngay thì đánh dấu và mở lại chương tương ứng ngay trong ngày.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-34-116\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "一問一答 là luyện <b>gọi lại (recall)</b>: tự nói đáp án trước khi xem; câu nào không ra ngay thì ôn lại chương đó trong ngày.",
    "Học theo cặp dễ nhầm: 情報落ち/桁落ち, フェールセーフ/フェールソフト, ロールフォワード/ロールバック, PSIRT/CSIRT, ストレッチング/ソルト.",
    "Công thức cần thuộc: Tw = ρ ÷ (1 − ρ) × Ts, pipeline k + n − 1, 稼働率 = MTBF ÷ (MTBF + MTTR), số host = 2^(32 − n) − 2.",
    "HAVING lọc <b>sau</b> GROUP BY theo kết quả tổng hợp; WHERE lọc từng dòng <b>trước</b> khi gom nhóm."
   ],
   "terms": [
    [
     "実行可能状態",
     "じっこうかのうじょうたい",
     "Trạng thái sẵn sàng (Ready)",
     "Tác vụ đủ điều kiện chạy, chỉ cần chờ được cấp lượt."
    ],
    [
     "情報落ち",
     "じょうほうおち",
     "Mất thông tin khi cộng",
     "Cộng số có giá trị tuyệt đối rất lớn với số rất nhỏ, phần nhỏ không phản ánh vào kết quả."
    ],
    [
     "偽陽性率",
     "ぎようせいりつ",
     "Tỷ lệ dương tính giả",
     "Trong các mẫu thực tế âm tính, tỷ lệ bị dự đoán nhầm là dương tính: FP ÷ (FP + TN)."
    ],
    [
     "フェールセーフ",
     "",
     "Fail-safe",
     "Khi hỏng, đưa hệ thống về trạng thái an toàn (dừng lại) — ví dụ đèn giao thông chuyển đỏ."
    ],
    [
     "ロールフォワード",
     "",
     "Roll forward",
     "Dùng nhật ký sau cập nhật để làm lại các giao dịch đã commit nhưng chưa ghi xuống đĩa."
    ],
    [
     "サイドチャネル攻撃",
     "サイドチャネルこうげき",
     "Tấn công kênh kề",
     "Đo thời gian xử lý, điện năng tiêu thụ… để suy ra thông tin bí mật như khóa mã."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/116.jpg",
     "caption": "一問一答 1–10 (テクノロジ): 情報落ち, M/M/1, 偽陽性率, cấu trúc LIFO, pipeline, プリエンプション, デッドロック, 稼働率, フェールセーフ, アクチュエータ."
    },
    {
     "src": "img/s0333.jpg",
     "caption": "一問一答 11–20 (DB・NW・セキュリティ): 正規形, mệnh đề SQL, phục hồi, ARP, /27, TCP, サイドチャネル, ストレッチング, PSIRT, DNSSEC."
    },
    {
     "src": "img/s0332.jpg",
     "caption": "Bảng đáp án 1–5: 情報落ち, ρ ÷ (1 − ρ) × Ts, 偽陽性率, スタック（LIFO）, k + n − 1."
    }
   ],
   "traps": [
    "Ready ↔ Waiting: hết time quantum (プリエンプション) → Ready; chờ I/O → Waiting.",
    "フェールセーフ (dừng về phía an toàn) ↔ フェールソフト (thu hẹp chức năng nhưng tiếp tục chạy).",
    "/27: quên trừ 2 (địa chỉ mạng và broadcast) → trả lời 32.",
    "ロールフォワード (làm lại cập nhật đã commit) ↔ ロールバック (hủy cập nhật chưa commit)."
   ],
   "example": {
    "q": "<p>次の1〜20に当てはまる用語・式・数値を答えよ。</p><ul><li>1. 絶対値の大きい数と小さい数の加算で、小さい数が結果に反映されない誤差</li><li>2. M/M/1で、利用率ρのときの平均待ち時間（平均サービス時間をTsとする）</li><li>3. 実際は陰性のもののうち、誤って陽性と予測した割合</li><li>4. 後に入れたデータから先に取り出すデータ構造</li><li>5. k段のパイプラインでn命令を実行するサイクル数</li><li>6. 実行中のタスクがプリエンプションで移る状態</li><li>7. 2つのタスクのデッドロックを防ぐ方法</li><li>8. MTBFとMTTRから稼働率を求める式</li><li>9. 故障したら安全な側に停止させる設計</li><li>10. 電気信号を回転や直進の動きに変える部品</li><li>11. キー以外の属性の間の関数従属を取り除くと、第何正規形になるか</li><li>12. グループにしたあと、集計結果で絞り込むSQLの句</li><li>13. コミット済みで、ディスクに書かれていない更新をやり直す回復</li><li>14. IPアドレスからMACアドレスを調べるプロトコル</li><li>15. /27のネットワークで、機器に割り当てられるアドレスの数</li><li>16. TCPにはあってUDPにはないヘッダーの情報</li><li>17. 処理時間や消費電力を測って秘密の情報を推定する攻撃</li><li>18. パスワードのハッシュ化を何度も繰り返して、解析に時間をかけさせる方法</li><li>19. 自社が販売した製品の脆弱性に対応する組織</li><li>20. 権威DNSサーバがリソースレコードに署名し、改ざんを検知できるようにする仕組み</li></ul>",
    "a": "<table><thead><tr><th>問</th><th>答え</th><th>Giải thích ngắn</th></tr></thead><tbody><tr><td>1</td><td><b>情報落ち</b></td><td>Cộng số rất lớn với số rất nhỏ, phần nhỏ bị làm tròn mất. Khác 桁落ち (trừ hai số gần bằng nhau, mất chữ số có nghĩa).</td></tr><tr><td>2</td><td><b>ρ ÷ (1 − ρ) × Ts</b></td><td>Thời gian chờ trung bình của M/M/1; cộng thêm Ts nữa mới là thời gian trong hệ thống (応答時間).</td></tr><tr><td>3</td><td><b>偽陽性率</b></td><td>FP ÷ (FP + TN): trong các mẫu thực tế âm tính, tỷ lệ bị đoán nhầm là dương tính.</td></tr><tr><td>4</td><td><b>スタック（LIFO）</b></td><td>Vào sau ra trước; キュー mới là FIFO.</td></tr><tr><td>5</td><td><b>k + n − 1</b></td><td>Lệnh đầu cần k chu kỳ, mỗi lệnh sau thêm 1 chu kỳ.</td></tr><tr><td>6</td><td><b>実行可能状態</b></td><td>Bị プリエンプション thu hồi CPU thì về Ready (vẫn chạy được ngay), không phải 待ち状態.</td></tr><tr><td>7</td><td><b>資源の獲得順序を揃える</b></td><td>Mọi task lấy khóa theo cùng một thứ tự cố định thì không thể xảy ra chờ vòng tròn.</td></tr><tr><td>8</td><td><b>MTBF ÷ (MTBF + MTTR)</b></td><td>Thời gian chạy tốt chia cho tổng thời gian (chạy tốt + sửa chữa).</td></tr><tr><td>9</td><td><b>フェールセーフ</b></td><td>Hỏng thì dừng về phía an toàn (đèn giao thông chuyển đỏ). Khác フェールソフト (thu hẹp chức năng nhưng chạy tiếp).</td></tr><tr><td>10</td><td><b>アクチュエータ</b></td><td>Tín hiệu điện → chuyển động; センサー thì ngược lại (đại lượng vật lý → tín hiệu điện).</td></tr><tr><td>11</td><td><b>第3正規形</b></td><td>Loại bỏ 推移的関数従属 (phụ thuộc giữa các thuộc tính không phải khóa).</td></tr><tr><td>12</td><td><b>HAVING</b></td><td>Lọc theo kết quả tổng hợp sau GROUP BY; WHERE lọc từng dòng trước khi gom nhóm.</td></tr><tr><td>13</td><td><b>ロールフォワード</b></td><td>Dùng nhật ký sau cập nhật để làm lại cập nhật đã commit; ロールバック là hủy cập nhật chưa commit.</td></tr><tr><td>14</td><td><b>ARP</b></td><td>Tìm địa chỉ MAC từ địa chỉ IP trong cùng mạng LAN.</td></tr><tr><td>15</td><td><b>30（2⁵ − 2）</b></td><td>/27 → 5 bit host → 32 địa chỉ, trừ địa chỉ mạng và broadcast.</td></tr><tr><td>16</td><td><b>シーケンス番号</b></td><td>TCP dùng để sắp xếp lại thứ tự và phát hiện mất dữ liệu; UDP không có.</td></tr><tr><td>17</td><td><b>サイドチャネル攻撃</b></td><td>Đo thời gian xử lý, điện năng tiêu thụ… để suy ra thông tin bí mật như khóa mã.</td></tr><tr><td>18</td><td><b>ストレッチング</b></td><td>Lặp hàm băm nhiều lần để mỗi lần thử mật khẩu tốn thời gian; khác ソルト.</td></tr><tr><td>19</td><td><b>PSIRT</b></td><td>Đội xử lý lỗ hổng của sản phẩm công ty bán ra; CSIRT xử lý sự cố của hệ thống nội bộ.</td></tr><tr><td>20</td><td><b>DNSSEC</b></td><td>Máy chủ DNS có thẩm quyền ký lên resource record để bên nhận phát hiện giả mạo (không mã hóa).</td></tr></tbody></table><p>Cách chấm: câu nào phải nghĩ quá 5 giây cũng tính là “chưa thuộc” — đánh dấu để ôn lại.</p>"
   },
   "quiz": [
    {
     "q": "実行中のタスクがタイムクウォンタムを使い切った。処理はまだ残っており、入出力待ちもない。このタスクが次に移る状態はどれか。",
     "choices": [
      "実行可能状態（Ready）",
      "待ち状態（Waiting）",
      "終了状態（Terminated）",
      "実行状態（Running）のまま継続する"
     ],
     "answer": 0,
     "explain": "Hết time quantum là プリエンプション: task vẫn có thể chạy ngay nếu được cấp CPU nên quay về hàng Ready, chỉ cần chờ được cấp lượt. Waiting dành cho task đang chờ sự kiện như I/O; Terminated là khi xử lý đã xong; tiếp tục Running sai vì round robin buộc nhường CPU cho task khác."
    },
    {
     "q": "パスワードのハッシュ化を何度も繰り返して、解析に時間をかけさせる方法はどれか。",
     "choices": [
      "ソルト",
      "ストレッチング",
      "ペッパー",
      "レインボーテーブル"
     ],
     "answer": 1,
     "explain": "ストレッチング: lặp băm hàng nghìn lần để mỗi lần thử tốn thời gian. ソルト là chuỗi ngẫu nhiên khác nhau cho từng người (chống bảng tra sẵn); ペッパー là chuỗi bí mật chung lưu tách khỏi CSDL; レインボーテーブル là công cụ tấn công, không phải biện pháp."
    }
   ]
  },
  {
   "idx": 117,
   "t": 10973,
   "title_ja": "一問一答 21〜30（開発・マネジメント・ストラテジ）",
   "title_vi": "Tự gọi lại kiến thức quản lý",
   "body": "<p>Đợt cuối của 一問一答 là 10 câu về 開発・マネジメント・ストラテジ. Cuộc họp nào nhìn lại quy trình sprint? Chỉ số nào lấy EV chia AC? Ai tìm nguyên nhân gốc của sự cố lặp lại? Chỉ số đầu tư nào chiết khấu dòng tiền tương lai rồi trừ vốn ban đầu?</p><p>Đáp án lần lượt là Retrospective, CPI, quản lý vấn đề và NPV. Nếu nhớ tên mà chưa tự nghĩ ra ví dụ, mở lại chương 6–8 rồi mô tả bằng một dự án bạn từng làm.</p><p>Mỗi câu nên gắn với “đối thủ” dễ nhầm của nó:</p><ul><li><b>データ結合</b> (chỉ truyền mục dữ liệu cần thiết qua tham số) ↔ スタンプ結合 (truyền cả cấu trúc dữ liệu).</li><li><b>リファクタリング</b> (giữ nguyên hành vi bên ngoài) ↔ thêm hay sửa chức năng.</li><li><b>スプリントレトロスペクティブ</b> (nhìn lại cách làm của nhóm) ↔ スプリントレビュー (kiểm tra sản phẩm làm ra).</li><li><b>クラッシング</b> (thêm người / tài nguyên, tốn chi phí) ↔ ファストトラッキング (cho các việc chạy song song, tăng rủi ro làm lại).</li><li><b>CPI = EV ÷ AC</b> ↔ SPI = EV ÷ PV; “chia” là chỉ số, “trừ” là chênh lệch (CV, SV).</li><li><b>問題管理</b> (nguyên nhân gốc) ↔ インシデント管理 (khôi phục nhanh).</li><li><b>ウォークスルー法</b>: lần theo luồng dữ liệu từ khi tạo đến khi dùng và các kiểm soát gắn trong đó.</li><li><b>NPV</b> (tổng hiện giá dòng tiền − đầu tư), <b>損益分岐点売上高</b> = 固定費 ÷ (1 − 変動費率), và bản quyền phần mềm thuê ngoài không có hợp đồng thuộc <b>受託者</b> — hai câu cuối chính là 問15, 問16 của đề thử.</li></ul><p>Tác giả kết thúc bằng lời dặn: câu nào trong 30 câu không bật ra ngay thì <b>ôn lại chương đó ngay trong ngày</b>.</p><p><a class=\"btn\" href=\"on-nhanh/index.html#bai-34-117\">Mở phần ôn nhanh và ghi chú</a></p>",
   "key": [
    "Cặp dễ nhầm: クラッシング (thêm người / tài nguyên) ↔ ファストトラッキング (làm song song các việc vốn tuần tự).",
    "スプリントレトロスペクティブ nhìn lại <b>cách làm việc của nhóm</b>; スプリントレビュー kiểm tra <b>sản phẩm</b>.",
    "CPI = EV ÷ AC, SPI = EV ÷ PV: hỏi “chia” là chỉ số (index), hỏi “trừ” là chênh lệch (variance).",
    "Câu nào không trả lời được ngay → ôn lại chương đó trong ngày (ch6 phát triển, ch7 quản lý, ch8 chiến lược)."
   ],
   "terms": [
    [
     "問題管理",
     "もんだいかんり",
     "Quản lý vấn đề",
     "Câu hỏi nhắm vào nguyên nhân lặp lại và ngăn tái diễn — tìm nguyên nhân gốc của sự cố."
    ],
    [
     "データ結合",
     "データけつごう",
     "Kết nối dữ liệu",
     "Chỉ truyền các mục dữ liệu cần thiết qua tham số; mức kết nối giữa module thấp nhất (tốt nhất)."
    ],
    [
     "リファクタリング",
     "",
     "Refactoring",
     "Cải thiện cấu trúc bên trong mà không đổi hành vi nhìn từ bên ngoài."
    ],
    [
     "クラッシング",
     "",
     "Crashing",
     "Thêm nhân lực / tài nguyên vào công việc trên critical path để rút ngắn thời gian, chấp nhận tăng chi phí."
    ],
    [
     "ウォークスルー法",
     "ウォークスルーほう",
     "Phương pháp walk-through (kiểm toán)",
     "Lần theo dòng dữ liệu từ khi phát sinh đến khi sử dụng và các kiểm soát được tích hợp trong đó."
    ],
    [
     "正味現在価値",
     "しょうみげんざいかち",
     "Giá trị hiện tại ròng (NPV)",
     "Tổng hiện giá các dòng tiền tương lai trừ khoản đầu tư; dương thì đáng đầu tư."
    ]
   ],
   "images": [
    {
     "src": "on-nhanh/slides/117.jpg",
     "caption": "一問一答 21–30 (開発・マネジメント・ストラテジ): kết nối module, cải tiến cấu trúc, sự kiện cuối sprint, rút ngắn lịch, EV ÷ AC, nguyên nhân gốc, kỹ thuật kiểm toán, NPV, hòa vốn, bản quyền."
    },
    {
     "src": "img/s0336.jpg",
     "caption": "Bảng đáp án 21–25: データ結合, リファクタリング, スプリントレトロスペクティブ, クラッシング, CPI（コスト効率指数）."
    }
   ],
   "traps": [
    "インシデント管理 (khôi phục nhanh) ↔ 問題管理 (tìm nguyên nhân gốc) — gán nhầm là bẫy ④ của chương 12.",
    "Nếu thay đổi chức năng thì không còn là リファクタリング.",
    "Bản quyền phần mềm thuê ngoài không có hợp đồng thuộc 受託者 (bên làm), không phải 委託者 (bên trả tiền).",
    "NPV phải chiết khấu dòng tiền về hiện tại trước khi trừ đầu tư; cộng thẳng dòng tiền là sai."
   ],
   "example": {
    "q": "<p>次の21〜30に当てはまる用語・式を答えよ。</p><ul><li>21. 必要なデータ項目だけを引数で渡す、最も結合度の低いモジュール結合</li><li>22. 外から見た動作を変えずに、内部の構造を改善すること</li><li>23. スプリントの最後に、チームのやり方を振り返るイベント</li><li>24. クリティカルパス上の作業に要員を追加して、期間を短縮する技法</li><li>25. EVMで、EV ÷ ACで求める指標</li><li>26. インシデントの根本原因を特定し、再発を防ぐプロセス</li><li>27. データの生成から活用までの流れと、組み込まれたコントロールを追跡する監査技法</li><li>28. 将来のキャッシュフローを現在価値に割り引いて合計し、投資額を引いた値</li><li>29. 固定費 ÷ (1 − 変動費率) で求めるもの</li><li>30. 委託開発で契約に定めがないとき、プログラムの著作権が帰属する者</li></ul>",
    "a": "<table><thead><tr><th>問</th><th>答え</th><th>Giải thích ngắn</th></tr></thead><tbody><tr><td>21</td><td><b>データ結合</b></td><td>Chỉ truyền đúng các mục dữ liệu cần qua tham số → 結合度 thấp nhất (tốt nhất). Khác スタンプ結合 (truyền cả cấu trúc dữ liệu).</td></tr><tr><td>22</td><td><b>リファクタリング</b></td><td>Giữ nguyên hành vi bên ngoài, cải thiện cấu trúc bên trong; thường đi kèm test tự động để chắc hành vi không đổi.</td></tr><tr><td>23</td><td><b>スプリントレトロスペクティブ</b></td><td>Cuối sprint, nhóm nhìn lại cách làm việc của mình. Khác スプリントレビュー (kiểm tra sản phẩm).</td></tr><tr><td>24</td><td><b>クラッシング</b></td><td>Thêm nhân lực / tài nguyên vào công việc trên critical path để rút ngắn, chấp nhận tăng chi phí. ファストトラッキング là cho các việc chạy song song.</td></tr><tr><td>25</td><td><b>CPI（コスト効率指数）</b></td><td>EV ÷ AC; nhỏ hơn 1 là vượt chi phí.</td></tr><tr><td>26</td><td><b>問題管理</b></td><td>Xác định nguyên nhân gốc, ngăn tái diễn; インシデント管理 thì ưu tiên khôi phục nhanh.</td></tr><tr><td>27</td><td><b>ウォークスルー法</b></td><td>Kỹ thuật kiểm toán: lần theo luồng dữ liệu từ khi phát sinh đến khi được sử dụng, cùng các kiểm soát gắn trong đó.</td></tr><tr><td>28</td><td><b>NPV（正味現在価値）</b></td><td>Tổng hiện giá các dòng tiền tương lai − khoản đầu tư; dương thì đáng đầu tư.</td></tr><tr><td>29</td><td><b>損益分岐点売上高</b></td><td>固定費 ÷ (1 − 変動費率).</td></tr><tr><td>30</td><td><b>受託者（実際に作成した側）</b></td><td>Hợp đồng không quy định thì bản quyền thuộc bên nhận thầu, không phải bên đặt hàng.</td></tr></tbody></table><p>Tự kiểm tra thêm: với mỗi đáp án, nói thêm một thuật ngữ gần giống và điểm khác nhau (ví dụ クラッシング ↔ ファストトラッキング).</p>"
   },
   "quiz": [
    {
     "q": "毎週月曜日に繰り返し発生するサービス停止について、根本原因を調べて再発を防ぐ活動はどれか。",
     "choices": [
      "サービスカタログ管理",
      "機器の増設だけを行う容量管理",
      "問題管理",
      "インシデント管理"
     ],
     "answer": 2,
     "explain": "Tìm nguyên nhân gốc của sự cố lặp lại để ngăn tái diễn là 問題管理. インシデント管理 ưu tiên khôi phục dịch vụ thật nhanh (gán việc tìm nguyên nhân gốc cho nó là bẫy ④ はみ出し); サービスカタログ管理 quản lý danh mục dịch vụ; 容量管理 chỉ tăng thiết bị mà không xử lý nguyên nhân."
    },
    {
     "q": "クリティカルパス上の作業に要員を追加して、プロジェクトの期間を短縮する技法はどれか。",
     "choices": [
      "ファストトラッキング",
      "リソース平準化",
      "モンテカルロシミュレーション",
      "クラッシング"
     ],
     "answer": 3,
     "explain": "Thêm nhân lực / tài nguyên vào việc trên critical path = クラッシング (tốn thêm chi phí). ファストトラッキング rút ngắn bằng cách cho các việc vốn tuần tự chạy song song; リソース平準化 san đều tải tài nguyên (có thể làm dài lịch); モンテカルロシミュレーション là phân tích rủi ro bằng mô phỏng."
    }
   ]
  }
 ]
});
