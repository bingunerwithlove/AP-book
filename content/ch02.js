BOOK.add({
 "id": "ch02",
 "num": 2,
 "title_ja": "コンピュータシステム",
 "title_vi": "Hệ thống máy tính",
 "intro": "<p>Chương 2 đi từ bên trong máy tính ra ngoài: CPU và bộ nhớ (clock, CPI, MIPS, pipeline, cache), hệ điều hành (trạng thái tác vụ, lập lịch, deadlock, bộ nhớ ảo và thay trang), độ tin cậy và hiệu năng (稼働率, RAID, định luật Amdahl, ảo hoá và cloud), rồi phần cứng và đa phương tiện (mạch logic, linh kiện, hệ nhúng, dung lượng âm thanh/video, UI). Đây là phần テクノロジ có nhiều bài tính toán của 午前: theo thống kê của bài giảng trên 10 kỳ gần đây, 論理回路 ra 8/10 kỳ, tính 稼働率 ra 7/10 kỳ, còn 仮想記憶, thiết kế độ tin cậy (フェールセーフ…) và 耐タンパ性 mỗi chủ đề ra 5/10 kỳ. Kiến thức chương này cũng là nền cho 午後 nếu bạn chọn câu システムアーキテクチャ hoặc 組込みシステム開発. Chương có 9 bài 演習 (演習9〜17) — hãy tự giải trên giấy trước khi bấm xem lời giải.</p>",
 "sections": [
  {
   "idx": 17,
   "t": 1574,
   "title_ja": "第2章 コンピュータシステム｜CPUとメモリ",
   "title_vi": "Chương 2 · CPU và bộ nhớ: xung nhịp, CPI và MIPS",
   "body": "<p>CPU làm việc theo nhịp của <b>クロック</b> — một tín hiệu xung đều đặn như chiếc máy đếm nhịp. Số xung trong 1 giây là <b>クロック周波数</b>: 1GHz = 10⁹ xung/giây, tức mỗi chu kỳ xung (クロックサイクル) dài 1 ns. Mỗi lệnh cần một số xung nhất định; số xung trung bình cho một lệnh gọi là <b>CPI</b> (Cycles Per Instruction). Từ đó suy ra thời gian thực hiện một lệnh và năng lực xử lý tính bằng <b>MIPS</b> (triệu lệnh mỗi giây):</p><div class=\"formula\">1命令の実行時間 = CPI ÷ クロック周波数 = CPI × クロックサイクル時間<br>MIPS = 1秒間に実行できる命令数 ÷ 10⁶ = クロック周波数 ÷ CPI ÷ 10⁶</div><p>Đề 令和5年度春期: CPU 1.25GHz thực hiện 10億 lệnh mỗi giây, hỏi CPI. Một giây có 1.25 × 10⁹ = 12.5億 xung; chia cho 10億 lệnh được <b>CPI = 1.25</b>.</p><p>Khi máy có nhiều loại lệnh với thời gian khác nhau, đề cho bảng <b>命令ミックス</b> (thời gian thực hiện và <b>出現頻度</b> của từng loại). Bài giảng chốt quy trình 3 bước: ① tính thời gian trung bình có trọng số theo tần suất → ② lấy 1 giây chia cho thời gian đó để ra số lệnh mỗi giây → ③ chia cho 10⁶ để ra MIPS. Giống như tính latency trung bình của một API khi biết tỷ lệ request rơi vào từng endpoint: endpoint nào chiếm nhiều request thì \"nặng ký\" hơn trong phép trung bình.</p><p>Cẩn thận đơn vị kiểu Nhật: 1万 = 10⁴, 1億 = 10⁸ (100 triệu), 10億 = 10⁹ (1 tỷ); ナノ秒 = 10⁻⁹ giây, マイクロ秒 = 10⁻⁶ giây. Mẹo kiểm tra nhanh: số lệnh chạy được trong 1 µs chính bằng số MIPS.</p>",
   "key": [
    "<b>CPI</b> là số クロック trung bình cho một lệnh; thời gian một lệnh = CPI ÷ <b>クロック周波数</b>.",
    "<b>MIPS</b> = số lệnh thực hiện trong 1 giây ÷ 10⁶; nếu thời gian trung bình một lệnh là t giây thì MIPS = 1 ÷ t ÷ 10⁶.",
    "Bài <b>命令ミックス</b> giải theo 3 bước: ① trung bình có trọng số theo <b>出現頻度</b> → ② 1 giây ÷ thời gian đó → ③ ÷ 10⁶.",
    "Đổi đơn vị Nhật cho chắc: 1億 = 10⁸, 10億 = 10⁹, nên 1.25GHz = 12.5億 xung mỗi giây."
   ],
   "terms": [
    [
     "クロック周波数",
     "クロックしゅうはすう",
     "Tần số xung nhịp",
     "Số xung clock trong 1 giây (Hz); 1GHz = 10⁹ xung/giây."
    ],
    [
     "CPI",
     "",
     "Số chu kỳ cho mỗi lệnh",
     "Cycles Per Instruction: trung bình mỗi lệnh tốn bao nhiêu xung clock."
    ],
    [
     "MIPS",
     "ミップス",
     "Triệu lệnh mỗi giây",
     "Million Instructions Per Second: số lệnh thực hiện trong 1 giây chia cho 10⁶."
    ],
    [
     "命令ミックス",
     "めいれいミックス",
     "Hỗn hợp lệnh",
     "Bảng thời gian thực hiện và tần suất của từng loại lệnh, dùng để tính thời gian trung bình."
    ],
    [
     "出現頻度",
     "しゅつげんひんど",
     "Tần suất xuất hiện",
     "Tỷ lệ xuất hiện của mỗi loại lệnh; là trọng số khi tính trung bình."
    ]
   ],
   "images": [
    {
     "src": "img/s0053.jpg",
     "caption": "Đề 演習9: bảng 命令ミックス gồm 3 loại lệnh (演算・転送・分岐) với thời gian thực hiện và tần suất; hỏi máy đạt bao nhiêu MIPS."
    },
    {
     "src": "img/s0054.jpg",
     "caption": "Lời giải 演習9: trung bình có trọng số 20 ns → 1 giây ÷ 20 ns = 5 × 10⁷ lệnh = 50 MIPS, kèm quy trình 3 bước."
    }
   ],
   "traps": [
    "Lấy trung bình cộng đơn giản (10 + 20 + 40) ÷ 3 ≈ 23.3 ns thay vì trung bình có trọng số → ra khoảng 43 MIPS, sai.",
    "Chia ngược khi tính CPI: CPI = số xung ÷ số lệnh = 12.5億 ÷ 10億 = 1.25; lấy 10億 ÷ 12.5億 = 0.8 là số lệnh mỗi xung, không phải CPI.",
    "Quên bước ③ (chia 10⁶) hoặc nhầm đơn vị 億/万 khiến kết quả lệch 10 hay 100 lần — đề thường cài sẵn các lựa chọn lệch như vậy."
   ],
   "example": {
    "q": "命令の種類ごとの実行時間と出現頻度は、演算命令が10ナノ秒で50％、転送命令が20ナノ秒で25％、分岐命令が40ナノ秒で25％である。このコンピュータの処理性能は何MIPSか。",
    "a": "<p><b>Bước 1 – Thời gian trung bình có trọng số:</b></p><div class=\"formula\">10 × 0.5 + 20 × 0.25 + 40 × 0.25 = 5 + 5 + 10 = 20 ナノ秒</div><p><b>Bước 2 – Số lệnh trong 1 giây:</b></p><div class=\"formula\">1秒 ÷ 20ナノ秒 = 1 ÷ (20 × 10⁻⁹) = 5 × 10⁷ 命令/秒</div><p><b>Bước 3 – Đổi sang MIPS:</b> 5 × 10⁷ ÷ 10⁶ = <b>50 MIPS</b>.</p><p>Kiểm tra nhanh: 20 ns một lệnh ⇒ trong 1 µs (= 1000 ns) chạy được 50 lệnh ⇒ 50 triệu lệnh mỗi giây.</p>"
   },
   "quiz": [
    {
     "q": "クロック周波数1.25GHzのCPUが毎秒平均10億命令を実行する。平均CPIは幾らか。",
     "choices": [
      "0.8",
      "1.25",
      "2.5",
      "12.5"
     ],
     "answer": 1,
     "explain": "1 giây có 1.25 × 10⁹ = 12.5億 クロック; CPI = 12.5億 ÷ 10億 = 1.25 (đề 令和5年度春期). 0.8 là phép chia ngược (lệnh ÷ xung); 12.5 là do nhầm 10億 thành 1億."
    },
    {
     "q": "クロック周波数2GHz、平均CPIが4のCPUの処理性能は何MIPSか。",
     "choices": [
      "8 MIPS",
      "50 MIPS",
      "500 MIPS",
      "8,000 MIPS"
     ],
     "answer": 2,
     "explain": "Số lệnh mỗi giây = 2 × 10⁹ ÷ 4 = 5 × 10⁸ → ÷ 10⁶ = 500 MIPS. 8,000 là nhân 2000 × 4 thay vì chia; 50 là lệch 10 lần do nhầm số mũ."
    }
   ]
  },
  {
   "idx": 18,
   "t": 1673,
   "title_ja": "パイプライン：命令を重ねて流す",
   "title_vi": "Pipeline: cho các lệnh chạy gối đầu; kỹ thuật tăng tốc CPU và cache",
   "body": "<p><b>パイプライン</b> chia việc thực thi một lệnh thành nhiều tầng (取出し → 解読 → 実行 → メモリ → 書込み) và cho lệnh sau vào tầng đầu ngay khi lệnh trước vừa rời đi — giống dây chuyền lắp ráp trong nhà máy. Mỗi lệnh vẫn cần k chu kỳ, nhưng khi dây chuyền đã đầy thì cứ mỗi chu kỳ lại có một lệnh hoàn thành.</p><div class=\"formula\">k段のパイプラインで n 個の命令を実行するサイクル数 = k + (n − 1)</div><p>Lệnh đầu tiên mất trọn k chu kỳ; n − 1 lệnh còn lại mỗi lệnh xong muộn hơn lệnh trước đúng 1 chu kỳ. Slide: 5 tầng × 5 lệnh → 5 + 4 = 9 chu kỳ (chạy tuần tự mất 25). Đề 令和5年度春期 問9: 5 tầng, 20 lệnh → 5 + 19 = 24 chu kỳ. Khi dòng chảy bị rối — do lệnh rẽ nhánh (分岐命令), phải chờ kết quả lệnh trước, hoặc tranh chấp tài nguyên — gọi là <b>ハザード</b>.</p><p>Các kỹ thuật tăng tốc CPU được hỏi theo kiểu ghép tên với mô tả:</p><ul><li><b>投機実行</b>: dự đoán hướng rẽ nhánh và chạy trước khi kết quả rẽ nhánh được xác định (令和5年度秋期 問9).</li><li><b>スーパースカラ</b>: có nhiều pipeline, phần cứng cho nhiều lệnh chạy đồng thời.</li><li><b>VLIW</b>: <em>lúc biên dịch</em>, gom các thao tác chạy song song được thành một lệnh rất dài (令和4年度春期 問8・令和7年度秋期 問8, cùng lời văn).</li><li><b>ヘテロジニアスマルチコア</b>: một CPU trộn các loại core khác nhau, như core hiệu năng cao + core tiết kiệm điện trên smartphone (令和5年度秋期 問8).</li><li><b>GPU</b>: rất nhiều bộ tính làm phép toán ma trận song song → hợp huấn luyện deep learning (令和4年度秋期 問8). <b>RISC</b> có ít lệnh đơn giản nên hợp pipeline; <b>CISC</b> có nhiều lệnh phức tạp.</li></ul><p><b>記憶階層</b>: càng gần CPU càng nhanh, nhỏ và đắt — レジスタ → キャッシュメモリ (SRAM) → 主記憶 (DRAM) → 補助記憶 (SSD・HDD). Dữ liệu CPU cần đã có sẵn trong cache gọi là <b>ヒット</b>; thời gian truy cập trung bình tính theo trọng số ヒット率:</p><div class=\"formula\">実効アクセス時間 = ヒット率 × キャッシュの時間 + (1 − ヒット率) × 主記憶の時間</div><p>Khi ghi dữ liệu: <b>ライトスルー</b> ghi đồng thời vào cache và 主記憶 nên 主記憶 luôn mới nhất (令和4年度秋期 問9・令和5年度春期 問10). <b>ライトバック</b> chỉ ghi vào cache, đến khi khối đó bị đẩy ra mới ghi ngược về 主記憶 — nhanh hơn nhưng tạm thời hai bên lệch nhau, giống sửa file ở máy local rồi lát nữa mới sync lên server.</p>",
   "key": [
    "Số chu kỳ của <b>パイプライン</b> k tầng chạy n lệnh là <b>k + (n − 1)</b>; 5 tầng, 20 lệnh → 24 chu kỳ.",
    "<b>ハザード</b> là khi pipeline bị rối do 分岐命令, phụ thuộc dữ liệu hoặc tranh chấp tài nguyên; <b>投機実行</b> giảm thiệt hại do rẽ nhánh.",
    "<b>VLIW</b> gom lệnh song song lúc <b>コンパイル</b>, còn <b>スーパースカラ</b> chạy song song nhờ nhiều pipeline phần cứng.",
    "<b>ライトスルー</b> giữ 主記憶 luôn khớp với cache; <b>ライトバック</b> chỉ ghi về 主記憶 khi khối bị đẩy khỏi cache."
   ],
   "terms": [
    [
     "パイプライン",
     "",
     "Đường ống lệnh (pipeline)",
     "Chia lệnh thành các tầng và cho các lệnh chạy gối đầu; khi đầy, mỗi chu kỳ xong một lệnh."
    ],
    [
     "投機実行",
     "とうきじっこう",
     "Thực thi suy đoán",
     "Dự đoán hướng rẽ nhánh và chạy trước khi điều kiện rẽ nhánh được xác định."
    ],
    [
     "VLIW",
     "",
     "Lệnh từ rất dài",
     "Very Long Instruction Word: trình biên dịch gom nhiều thao tác song song thành một lệnh dài."
    ],
    [
     "ヘテロジニアスマルチコア",
     "",
     "Đa nhân không đồng nhất",
     "Một CPU trộn nhiều loại core khác nhau, ví dụ core hiệu năng cao và core tiết kiệm điện."
    ],
    [
     "ライトスルー",
     "",
     "Ghi xuyên (write-through)",
     "Ghi đồng thời vào cache và bộ nhớ chính; bộ nhớ chính luôn mới nhất."
    ],
    [
     "ライトバック",
     "",
     "Ghi trễ (write-back)",
     "Chỉ ghi vào cache; khi khối bị thay ra mới ghi ngược về bộ nhớ chính."
    ]
   ],
   "images": [
    {
     "src": "img/s0055.jpg",
     "caption": "Sơ đồ pipeline 5 tầng × 5 lệnh: xong trong 9 chu kỳ thay vì 25; công thức k + (n − 1) và đề 令和5年度春期 問9 (24 chu kỳ)."
    },
    {
     "src": "img/s0056.jpg",
     "caption": "Bảng thuật ngữ tăng tốc CPU: 投機実行, スーパースカラ, VLIW, マルチコア, GPU, RISC/CISC kèm mã câu đề đã ra."
    },
    {
     "src": "img/s0057.jpg",
     "caption": "Tháp 記憶階層 (レジスタ → キャッシュ → 主記憶 → 補助記憶), công thức 実効アクセス時間 và so sánh ライトスルー / ライトバック."
    }
   ],
   "traps": [
    "Tính số chu kỳ pipeline thành k × n (5 × 20 = 100) hoặc k + n (25); đúng phải là k + n − 1 = 24.",
    "VLIW: việc gom lệnh song song do <b>コンパイラ</b> làm lúc biên dịch; mô tả \"phần cứng tự phát hiện lúc chạy\" là スーパースカラ.",
    "Tráo mô tả ライトスルー và ライトバック: \"chỉ ghi vào cache, ghi về 主記憶 khi bị đẩy ra\" là ライトバック, và khi đó 主記憶 <em>không</em> phải lúc nào cũng mới nhất."
   ],
   "example": {
    "q": "5段のパイプラインで、1段の処理に1サイクル（2ナノ秒）かかる。ハザードなしで20命令を処理する。⑴ サイクル数、⑵ 実行時間、⑶ パイプラインを使わない場合の時間と高速化率を求めよ。",
    "a": "<p><b>(1)</b> k + (n − 1) = 5 + 19 = <b>24 chu kỳ</b>.</p><p><b>(2)</b> 24 × 2 = <b>48 ナノ秒</b>.</p><p><b>(3)</b> Không pipeline: mỗi lệnh 5 chu kỳ × 20 lệnh = 100 chu kỳ = 200 ナノ秒. Tỷ lệ: 200 ÷ 48 ≈ <b>4.2 lần</b>.</p><p>Nhận xét: khi n rất lớn, k + (n − 1) ≈ n nên tốc độ tiến dần tới k lần (ở đây là 5 lần) — giới hạn lý thuyết của pipeline k tầng khi không có ハザード.</p>"
   },
   "quiz": [
    {
     "q": "4段のパイプラインで10命令を実行する。各段は1サイクルで、ハザードはない。必要なサイクル数は幾らか。",
     "choices": [
      "13",
      "14",
      "40",
      "10"
     ],
     "answer": 0,
     "explain": "k + (n − 1) = 4 + 9 = 13. 14 là k + n (quên trừ 1); 40 là k × n như khi không có pipeline."
    },
    {
     "q": "用語と説明の組合せのうち、適切なものはどれか。",
     "choices": [
      "VLIWでは実行時にCPUが並列実行可能な命令を選ぶ",
      "ライトバックでは常にキャッシュと主記憶に同時に書き込む",
      "投機実行では分岐先を予測し、分岐結果が確定する前に実行する",
      "ライトスルーでは追い出し時だけ主記憶に書き戻す"
     ],
     "answer": 2,
     "explain": "投機実行 đúng định nghĩa (令和5年度秋期 問9). VLIW gom lệnh song song lúc biên dịch, còn \"tự phát hiện lúc chạy\" là スーパースカラ. Hai mô tả ライトバック và ライトスルー đã bị tráo cho nhau."
    }
   ]
  },
  {
   "idx": 19,
   "t": 1780,
   "title_ja": "演習10",
   "title_vi": "Bài tập 10: thời gian truy cập hiệu dụng của cache; thuật ngữ bộ nhớ",
   "body": "<p>Bài tập cache có hai chiều: <b>tính xuôi</b> (biết ヒット率 → tìm 実効アクセス時間) và <b>tính ngược</b> (biết 実効アクセス時間 → tìm ヒット率). Cả hai dùng cùng một công thức trung bình có trọng số:</p><div class=\"formula\">実効アクセス時間 = h × キャッシュの時間 + (1 − h) × 主記憶の時間　(h: ヒット率)</div><p>Hai mẹo: (1) khi đề chỉ cho tỷ lệ (\"キャッシュは主記憶の1/30\"), đặt thời gian 主記憶 = 1 thì kết quả chính là \"bằng bao nhiêu lần 主記憶\"; (2) khi tính ngược, đặt ẩn h rồi giải phương trình bậc nhất. Theo slide, câu (1) của 演習10 đã ra 2 lần và câu (2) ra 1 lần với lời văn gần như y nguyên. Trong mô hình của đề, khi trượt (miss) chỉ tính thời gian truy cập 主記憶.</p><p>Phần sau của đoạn giảng là các thuật ngữ quanh 主記憶・補助記憶, gần như kỳ nào cũng có:</p><table><thead><tr><th>用語</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><b>メモリインタリーブ</b></td><td>Chia 主記憶 thành nhiều bank và truy cập song song để tăng tốc (令和3年度秋期 問9)</td></tr><tr><td><b>DMA</b></td><td>Truyền dữ liệu giữa bộ nhớ và thiết bị vào/ra <em>không qua CPU</em> (令和7年度春期 問9)</td></tr><tr><td><b>ユニファイドメモリ</b></td><td>Dùng một phần 主記憶 làm vùng hiển thị màn hình (フレームバッファ) (令和5年度秋期 問11・令和7年度秋期 問9, cùng lời văn)</td></tr><tr><td><b>ウェアレベリング</b></td><td>San đều số lần ghi giữa các block của フラッシュメモリ để kéo dài tuổi thọ (令和5年度春期 問11・秋期 問10)</td></tr><tr><td><b>フラッシュメモリ</b></td><td>Tắt nguồn không mất dữ liệu; trước khi ghi lại phải xoá theo đơn vị block (令和4年度秋期 問22)</td></tr></tbody></table><p>Liên hệ thực tế: SSD chính là フラッシュメモリ, và firmware của SSD làm ウェアレベリング để không block nào \"mòn\" trước. DMA giống việc giao cho đơn vị vận chuyển chở hàng thẳng từ kho tới khách, còn CPU (giám đốc) rảnh tay làm việc khác. ユニファイドメモリ cùng ý tưởng với \"unified memory\" trên máy Mac dùng chip Apple: GPU dùng chung RAM thay vì có VRAM riêng.</p>",
   "key": [
    "Tính <b>実効アクセス時間</b> bằng trung bình có trọng số theo <b>ヒット率</b>; khi đề chỉ cho tỷ lệ, đặt thời gian 主記憶 = 1.",
    "Bài toán ngược: đặt ヒット率 = h rồi giải h × キャッシュ + (1 − h) × 主記憶 = 実効アクセス時間.",
    "<b>DMA</b> truyền dữ liệu giữa bộ nhớ và I/O không qua CPU; <b>メモリインタリーブ</b> chia bộ nhớ thành bank để truy cập song song.",
    "<b>ウェアレベリング</b> san đều số lần ghi giữa các block của <b>フラッシュメモリ</b>; <b>ユニファイドメモリ</b> dùng một phần 主記憶 cho hiển thị."
   ],
   "terms": [
    [
     "実効アクセス時間",
     "じっこうアクセスじかん",
     "Thời gian truy cập hiệu dụng",
     "Thời gian truy cập trung bình có tính tới xác suất trúng/trượt cache."
    ],
    [
     "ヒット率",
     "ヒットりつ",
     "Tỷ lệ trúng (hit rate)",
     "Xác suất dữ liệu cần đọc có sẵn trong cache."
    ],
    [
     "メモリインタリーブ",
     "",
     "Xen kẽ bộ nhớ (memory interleave)",
     "Chia bộ nhớ chính thành nhiều bank và truy cập song song."
    ],
    [
     "DMA",
     "",
     "Truy cập bộ nhớ trực tiếp",
     "Direct Memory Access: truyền dữ liệu giữa bộ nhớ và thiết bị I/O mà không qua CPU."
    ],
    [
     "ユニファイドメモリ",
     "",
     "Bộ nhớ hợp nhất (unified memory)",
     "Dùng một phần bộ nhớ chính làm bộ nhớ hiển thị (frame buffer)."
    ],
    [
     "ウェアレベリング",
     "",
     "Cân bằng hao mòn (wear leveling)",
     "Phân bổ đều số lần ghi giữa các block để kéo dài tuổi thọ flash."
    ]
   ],
   "images": [
    {
     "src": "img/s0058.jpg",
     "caption": "Đề 演習10: (1) cache nhanh gấp 30 lần, ヒット率 95% → 実効アクセス時間 bằng mấy lần 主記憶; (2) tìm ヒット率 khi 主記憶 60 ns, cache 10 ns, hiệu dụng 15 ns."
    },
    {
     "src": "img/s0059.jpg",
     "caption": "Lời giải 演習10: 0.95 × 1/30 + 0.05 ≈ 0.0817 → khoảng 0.08 lần; 60 − 50h = 15 → h = 0.9."
    },
    {
     "src": "img/s0060.jpg",
     "caption": "Bảng thuật ngữ quanh 主記憶・補助記憶: メモリインタリーブ, DMA, ユニファイドメモリ, ウェアレベリング, フラッシュメモリ."
    }
   ],
   "traps": [
    "Quên số hạng trượt (1 − h) × 主記憶: chỉ tính 0.95 × 1/30 ≈ 0.03 là sai; đúng ≈ 0.08 vì 5% lần trượt đóng góp tới 0.05.",
    "Tính ngược mà đảo vai trò, viết h × 60 + (1 − h) × 10 = 15 → h = 0.1 — sai; ヒット率 phải nhân với thời gian của <b>cache</b>.",
    "DMA bị mô tả thành \"CPU điều khiển từng lần truyền\" — sai; điểm cốt lõi là <b>CPUを介さずに</b> (không qua CPU).",
    "ウェアレベリング không phải xoá hay nén dữ liệu; nó là san đều số lần ghi giữa các block."
   ],
   "example": {
    "q": "⑴ キャッシュのアクセス時間が主記憶の1/30で、ヒット率が95％のとき、実効アクセス時間は主記憶の約何倍か。⑵ 主記憶60ナノ秒、キャッシュ10ナノ秒で、実効アクセス時間が15ナノ秒のとき、ヒット率は幾らか。いずれもミス時の合計時間を主記憶のアクセス時間とする。",
    "a": "<p><b>(1)</b> Đặt thời gian 主記憶 = 1 ⇒ cache = 1/30.</p><div class=\"formula\">0.95 × 1/30 + 0.05 × 1 ≈ 0.0317 + 0.05 = 0.0817 → <b>約0.08倍</b></div><p>Phần trúng chỉ đóng góp khoảng 0.03, phần trượt (5%) lại đóng góp 0.05 — chính 5% miss chiếm phần lớn thời gian. Vì thế tăng ヒット率 thêm vài phần trăm cũng cải thiện rõ rệt.</p><p><b>(2)</b> Đặt ヒット率 = h:</p><div class=\"formula\">h × 10 + (1 − h) × 60 = 15<br>10h + 60 − 60h = 15<br>60 − 50h = 15 → 50h = 45 → <b>h = 0.9</b></div><p>Thử lại: 0.9 × 10 + 0.1 × 60 = 9 + 6 = 15 ナノ秒 — khớp đề.</p>"
   },
   "quiz": [
    {
     "q": "キャッシュヒット時は10ナノ秒、ミス時は合計80ナノ秒かかる。ヒット率90％のとき、実効アクセス時間は幾らか。",
     "choices": [
      "9 ナノ秒",
      "17 ナノ秒",
      "45 ナノ秒",
      "73 ナノ秒"
     ],
     "answer": 1,
     "explain": "0.9 × 10 + 0.1 × 80 = 9 + 8 = 17 ナノ秒. 73 là đảo ヒット率 (0.1 × 10 + 0.9 × 80); 9 là quên phần trượt; 45 là trung bình cộng đơn giản (10 + 80) ÷ 2."
    },
    {
     "q": "DMAの説明として適切なものはどれか。",
     "choices": [
      "主記憶を複数のバンクに分け、並列にアクセスして高速化する",
      "主記憶の一部を画面表示用のフレームバッファとして使う",
      "書込み回数をブロック間で均等にして寿命を延ばす",
      "CPUを介さずに、メモリと入出力装置の間でデータを転送する"
     ],
     "answer": 3,
     "explain": "DMA (Direct Memory Access) chuyển dữ liệu giữa bộ nhớ và I/O mà không qua CPU (令和7年度春期 問9). Các lựa chọn còn lại lần lượt là メモリインタリーブ, ユニファイドメモリ và ウェアレベリング."
    }
   ]
  },
  {
   "idx": 20,
   "t": 1889,
   "title_ja": "量子コンピュータ",
   "title_vi": "Máy tính lượng tử",
   "body": "<p>Máy tính thông thường lưu mỗi bit ở trạng thái 0 <em>hoặc</em> 1. <b>量子ビット</b> (qubit) có thể ở trạng thái <b>重ね合わせ</b> (chồng chập) của 0 và 1 cùng lúc; chỉ khi đo (測定) thì trạng thái mới \"chốt\" thành 0 hoặc 1. Nhờ đó n qubit có thể mang chồng chập của 2ⁿ trạng thái, và thuật toán được thiết kế khéo léo sẽ khai thác điều này.</p><p><b>量子ゲート方式</b> tính toán bằng các \"cổng\" tác động lên qubit — tương tự mạch logic của máy tính thường — tận dụng 重ね合わせ và <b>エンタングルメント</b> (vướng víu lượng tử: trạng thái các qubit gắn chặt với nhau) để giải nhanh <em>một số bài toán đặc thù</em> (令和6年度春期 問9). Nó không làm mọi chương trình chạy nhanh hơn.</p><p><b>量子超越性</b>: máy tính lượng tử thực hiện được phép tính mà máy tính thông thường không thể giải trong thời gian thực tế (令和6年度秋期 問9).</p><p>Đề ra dạng chọn mô tả đúng, nên kỹ năng chính là loại được lựa chọn sai. Ví dụ trên slide: \"tính toán bằng hệ nhị phân rồi xuất kết quả nhị phân\" (đó là máy tính thông thường) và \"hoạt động ở nhiệt độ cao trên 100°C\". Thực tế, nhiều máy tính lượng tử phải được làm lạnh tới nhiệt độ cực thấp mới chạy được. Bài giảng cũng nhắc lựa chọn kiểu \"thiết bị nhỏ gọn\" là sai.</p>",
   "key": [
    "<b>量子ビット</b> có thể ở trạng thái <b>重ね合わせ</b> của 0 và 1; khi đo mới xác định thành 0 hoặc 1.",
    "<b>量子ゲート方式</b> dùng 重ね合わせ và <b>エンタングルメント</b> để giải nhanh một số bài toán đặc thù, không phải mọi bài toán.",
    "<b>量子超越性</b> là việc máy lượng tử thực hiện được phép tính mà máy thường không giải nổi trong thời gian thực tế.",
    "Lựa chọn sai điển hình: \"tính và xuất kết quả bằng nhị phân\", \"chạy ở nhiệt độ cao trên 100°C\" — máy lượng tử thực tế thường cần làm lạnh cực sâu."
   ],
   "terms": [
    [
     "量子ビット",
     "りょうしビット",
     "Qubit (bit lượng tử)",
     "Có thể ở trạng thái chồng chập của 0 và 1; khi đo mới thành 0 hoặc 1."
    ],
    [
     "重ね合わせ",
     "かさねあわせ",
     "Chồng chập",
     "Trạng thái qubit đồng thời mang khả năng là 0 và là 1."
    ],
    [
     "エンタングルメント",
     "",
     "Vướng víu lượng tử",
     "Trạng thái các qubit liên kết với nhau; đo một qubit ảnh hưởng tới kết quả của qubit kia."
    ],
    [
     "量子ゲート方式",
     "りょうしゲートほうしき",
     "Phương thức cổng lượng tử",
     "Tính toán bằng các cổng tác động lên qubit, tận dụng chồng chập và vướng víu."
    ],
    [
     "量子超越性",
     "りょうしちょうえつせい",
     "Ưu thế lượng tử",
     "Máy lượng tử làm được phép tính mà máy thường không thể làm trong thời gian thực tế."
    ]
   ],
   "images": [
    {
     "src": "img/s0061.jpg",
     "caption": "Tóm tắt 量子ビット, 量子ゲート方式 (令和6年度春期 問9), 量子超越性 (令和6年度秋期 問9) và ví dụ lựa chọn sai (nhị phân, trên 100°C)."
    }
   ],
   "traps": [
    "\"2進数で演算して2進数で出力する\" là mô tả máy tính thông thường, không phải đặc trưng của máy tính lượng tử.",
    "\"100°C以上の高温で動く\" là sai; thực tế nhiều máy lượng tử phải làm lạnh tới nhiệt độ cực thấp.",
    "量子超越性 không có nghĩa \"nhanh hơn với mọi bài toán\" — chỉ là có phép tính mà máy thường không làm nổi trong thời gian thực tế."
   ],
   "example": null,
   "quiz": [
    {
     "q": "量子超越性の説明として、適切なものはどれか。",
     "choices": [
      "古典コンピュータでは現実的な時間内に解けない特定の計算を量子コンピュータで実行できること",
      "室温で動作することで消費電力が減ること",
      "2進数の入力を高速に2進数で出力すること",
      "既存の全てのプログラムが高速になること"
     ],
     "answer": 0,
     "explain": "Đúng định nghĩa đã ra ở 令和6年度秋期 問9. Lựa chọn 2 sai vì nhiều máy lượng tử cần làm lạnh cực sâu; lựa chọn 3 là mô tả máy tính thường; lựa chọn 4 sai vì lợi thế chỉ có ở một số bài toán đặc thù."
    },
    {
     "q": "量子ビットの性質として適切なものはどれか。",
     "choices": [
      "常に0又は1で、切替えだけが高速である",
      "0、1、2の三つの値を記憶する",
      "測定後も必ず元の重ね合わせを保つ",
      "0と1の重ね合わせをとることができ、計算基底で測定すると0又は1が得られる"
     ],
     "answer": 3,
     "explain": "Qubit mang chồng chập của 0 và 1; phép đo làm trạng thái chốt lại thành 0 hoặc 1, nên lựa chọn 3 sai. Lựa chọn 1 là mô tả bit thông thường."
    }
   ]
  },
  {
   "idx": 21,
   "t": 1917,
   "title_ja": "第2章 コンピュータシステム｜OSとソフトウェア",
   "title_vi": "Chương 2 · OS và phần mềm: trạng thái tác vụ và lập lịch CPU",
   "body": "<p>OS lần lượt cấp CPU cho nhiều <b>タスク</b> (process/thread). Mỗi タスク luôn ở một trong ba trạng thái:</p><ul><li><b>実行状態</b> (running): đang dùng CPU.</li><li><b>実行可能状態</b> (ready): đủ điều kiện chạy, chỉ chờ CPU rảnh.</li><li><b>待ち状態</b> (waiting): đang chờ sự kiện như I/O hoàn tất; CPU có rảnh cũng không chạy được.</li></ul><p>Khi タスク ưu tiên cao hơn xuất hiện và giành CPU khỏi タスク đang chạy, đó là <b>プリエンプション</b>. タスク bị ngắt quay về <b>実行可能状態</b>, không phải 待ち状態, vì nó không chờ I/O — chỉ bị \"chen hàng\". Đề 令和7年度春期 hỏi đúng đích đến của chuyển trạng thái này. Các chuyển trạng thái chuẩn: 実行可能 → 実行 (được cấp CPU), 実行 → 待ち (phát lệnh I/O), 待ち → 実行可能 (I/O xong), 実行 → 実行可能 (hết lượt hoặc bị preempt). Không có đường 待ち → 実行 trực tiếp.</p><p>Chọn タスク nào được CPU là <b>スケジューリング</b>:</p><table><thead><tr><th>方式</th><th>Cách chọn</th><th>Đặc điểm</th></tr></thead><tbody><tr><td>到着順</td><td>Đến trước chạy trước</td><td>Đơn giản; job đứng sau một job dài phải chờ lâu</td></tr><tr><td>ラウンドロビン</td><td>Mỗi タスク chạy một lượng thời gian cố định (タイムクウォンタム) rồi nhường lượt</td><td>Công bằng, hợp xử lý tương tác (対話型)</td></tr><tr><td>優先度順</td><td>Ưu tiên cao chạy trước</td><td>タスク ưu tiên thấp có thể bị chờ mãi (飢餓)</td></tr><tr><td>処理時間順</td><td>Thời gian xử lý ngắn chạy trước</td><td>Thời gian chờ trung bình nhỏ nhất, nhưng タスク dài có thể bị chờ mãi</td></tr></tbody></table><p>Đề 令和6年度秋期 問16 hỏi phương thức dễ khiến một タスク bị chờ mãi nhất: đáp án là <b>処理時間順</b> — nếu job ngắn liên tục đến thì job dài không bao giờ tới lượt. Cách chống tình trạng <b>飢餓</b> (starvation) này là <b>エージング</b>: chờ càng lâu thì độ ưu tiên càng được nâng lên.</p>",
   "key": [
    "タスク có 3 trạng thái: <b>実行状態</b> (đang dùng CPU), <b>実行可能状態</b> (chờ CPU), <b>待ち状態</b> (chờ I/O hay sự kiện).",
    "Bị <b>プリエンプション</b> (giành CPU) thì タスク về <b>実行可能状態</b>, không phải 待ち状態 (令和7年度春期).",
    "<b>処理時間順</b> cho thời gian chờ trung bình nhỏ nhất nhưng タスク dài có thể bị chờ mãi — đáp án của 令和6年度秋期 問16.",
    "<b>ラウンドロビン</b> chia CPU theo lượt thời gian cố định nên công bằng, hợp xử lý tương tác.",
    "Chống <b>飢餓</b> bằng <b>エージング</b>: tăng độ ưu tiên theo thời gian chờ."
   ],
   "terms": [
    [
     "実行可能状態",
     "じっこうかのうじょうたい",
     "Trạng thái sẵn sàng (ready)",
     "Có thể chạy ngay khi được cấp CPU."
    ],
    [
     "待ち状態",
     "まちじょうたい",
     "Trạng thái chờ (waiting)",
     "Đang chờ I/O hoặc sự kiện; dù CPU rảnh cũng không chạy được."
    ],
    [
     "プリエンプション",
     "",
     "Giành quyền CPU (preemption)",
     "OS tước CPU khỏi tác vụ đang chạy để giao cho tác vụ ưu tiên cao hơn."
    ],
    [
     "ラウンドロビン",
     "",
     "Xoay vòng (round robin)",
     "Mỗi tác vụ chạy một lượng thời gian cố định rồi nhường lượt cho tác vụ kế tiếp."
    ],
    [
     "飢餓",
     "きが",
     "Đói tài nguyên (starvation)",
     "Một tác vụ mãi không được cấp CPU vì luôn có tác vụ khác được chọn trước."
    ],
    [
     "エージング",
     "",
     "Lão hoá (aging)",
     "Tăng dần độ ưu tiên theo thời gian chờ để tránh 飢餓."
    ]
   ],
   "images": [
    {
     "src": "img/s0063.jpg",
     "caption": "Bảng 4 phương thức スケジューリング (到着順, ラウンドロビン, 優先度順, 処理時間順) và cách chống 飢餓 bằng エージング."
    }
   ],
   "traps": [
    "Chọn \"待ち状態\" cho タスク bị preempt là sai; 待ち状態 chỉ dành cho タスク đang chờ I/O hoặc sự kiện.",
    "Chọn phương thức \"tăng độ ưu tiên theo thời gian chờ\" cho câu hỏi \"dễ bị chờ mãi nhất\" — đó chính là エージング, phương thức <em>chống</em> chờ mãi.",
    "Nghĩ ラウンドロビン gây chờ mãi: mỗi vòng mọi タスク đều được một lượt, nên không có 飢餓."
   ],
   "example": {
    "q": "実行中のタスクTについて、次の各事象の直後の状態を答えよ。① Tが同期式のディスク読込みを要求した。② 読込みが完了したがCPUはまだ割り当てられていない。③ Tが実行を再開した後、高優先度タスクにCPUを奪われた。",
    "a": "<ol><li>(a) Phát lệnh I/O → phải chờ đĩa → <b>待ち状態</b>.</li><li>(b) I/O xong → T đủ điều kiện chạy nhưng phải chờ được cấp CPU → <b>実行可能状態</b> (không nhảy thẳng sang 実行状態).</li><li>(c) Bị タスク ưu tiên cao hơn giành CPU → <b>実行可能状態</b>. T không chờ I/O nên không phải 待ち状態 — đây chính là điểm đề 令和7年度春期 kiểm tra.</li></ol>"
   },
   "quiz": [
    {
     "q": "優先度に基づくプリエンプティブなスケジューリングで、実行中のタスクが高優先度のタスクにCPUを奪われた。元のタスクはどの状態に移るか。",
     "choices": [
      "実行状態",
      "待ち状態",
      "実行可能状態",
      "終了して再ロードを待つ状態"
     ],
     "answer": 2,
     "explain": "タスク bị ngắt vẫn đủ điều kiện chạy, chỉ thiếu CPU → 実行可能状態. 待ち状態 dành cho タスク chờ I/O hay sự kiện, là lựa chọn bẫy hay gặp."
    },
    {
     "q": "短いジョブが次々と到着するとき、処理時間の長い特定のタスクがいつまでも実行されないおそれのある方式はどれか。",
     "choices": [
      "処理時間の短い順",
      "到着順",
      "ラウンドロビン",
      "待ち時間に応じて優先度を上げるエージング"
     ],
     "answer": 0,
     "explain": "Nếu タスク ngắn liên tục đến, タスク dài không bao giờ được chọn (令和6年度秋期 問16). 到着順 và ラウンドロビン đều bảo đảm mọi タスク tới lượt; エージング là cách chống chờ mãi."
    }
   ]
  },
  {
   "idx": 22,
   "t": 1997,
   "title_ja": "演習11：ターンアラウンドタイム",
   "title_vi": "Bài tập 11: thời gian quay vòng (turnaround); loại trừ tương hỗ và semaphore",
   "body": "<p><b>ターンアラウンドタイム</b> của một job = thời điểm kết thúc − thời điểm đến (到着時刻). Nó gồm cả thời gian xếp hàng chờ lẫn thời gian xử lý thật. Khi <b>ジョブの多重度</b> = 1 (mỗi lúc chỉ chạy một job), cách chắc ăn nhất là vẽ <b>ガントチャート</b> ra giấy: trục thời gian nằm ngang, tô từng đoạn job chiếm CPU, rồi đọc thời điểm kết thúc của job cần tìm.</p><div class=\"formula\">ターンアラウンドタイム = 終了時刻 − 到着時刻 = 待ち時間 + 処理時間</div><p>Nửa sau đoạn giảng chuyển sang <b>排他制御</b>. Nếu hai タスク cùng lúc dùng một tài nguyên chung (biến, file, bus…), dữ liệu có thể hỏng — như hai người cùng ghi đè một ô trong file Excel dùng chung. Cần cơ chế để khi một bên đang dùng thì bên kia phải chờ.</p><p>Trong リアルタイムOS, chức năng dùng cho 排他制御 là <b>セマフォ</b> — một bộ đếm số tài nguyên còn trống:</p><ul><li>Trước khi dùng: giảm 1 (thao tác P). Nếu bộ đếm đang là 0 thì phải chờ cho tới khi có chỗ trống.</li><li>Dùng xong: tăng 1 (thao tác V); タスク đang chờ được chạy tiếp.</li></ul><p>Semaphore khởi tạo bằng 1 về cơ bản đóng vai trò một \"khoá\" (mutex/lock) quen thuộc trong lập trình đa luồng. Đề 令和4年度春期 và 令和7年度秋期 ra cùng một bài: hai cảm biến nối chung một bus, hai タスク đọc chúng sao cho không truy cập bus cùng lúc — cần chức năng nào của RTOS? Cả hai lần đáp án đều là <b>セマフォ</b>.</p>",
   "key": [
    "<b>ターンアラウンドタイム</b> = 終了時刻 − 到着時刻, gồm cả thời gian chờ và thời gian xử lý.",
    "Bài lập lịch job: luôn vẽ <b>ガントチャート</b> trên giấy rồi mới đọc kết quả.",
    "<b>排他制御</b> ngăn hai タスク dùng đồng thời một tài nguyên chung; trong RTOS dùng <b>セマフォ</b>.",
    "<b>セマフォ</b> đếm số tài nguyên trống: dùng thì −1, trả thì +1, bằng 0 thì phải chờ."
   ],
   "terms": [
    [
     "ターンアラウンドタイム",
     "",
     "Thời gian quay vòng (turnaround time)",
     "Từ lúc job đến (được gửi) tới lúc job kết thúc."
    ],
    [
     "ジョブの多重度",
     "ジョブのたじゅうど",
     "Mức đa chương của job",
     "Số job chạy đồng thời; bằng 1 nghĩa là chạy lần lượt từng job."
    ],
    [
     "ガントチャート",
     "",
     "Biểu đồ Gantt",
     "Biểu diễn khoảng thời gian chiếm CPU của từng job trên trục thời gian."
    ],
    [
     "排他制御",
     "はいたせいぎょ",
     "Điều khiển loại trừ tương hỗ",
     "Khi một tác vụ đang dùng tài nguyên chung thì tác vụ khác phải chờ."
    ],
    [
     "セマフォ",
     "",
     "Semaphore",
     "Bộ đếm tài nguyên trống: P giảm 1 (bằng 0 thì chờ), V tăng 1."
    ]
   ],
   "images": [
    {
     "src": "img/s0064.jpg",
     "caption": "Đề 演習11: bảng 3 job A, B, C với thời điểm đến và thời gian xử lý; 多重度 1, chạy theo thứ tự đến."
    },
    {
     "src": "img/s0065.jpg",
     "caption": "Lời giải 演習11: A 0〜5, B 5〜10, C 10〜13 → turnaround của C = 13 − 3 = 10 giây (chờ 7 + xử lý 3)."
    }
   ],
   "traps": [
    "Tính turnaround từ mốc 0 (ra 13 giây) thay vì từ lúc job đến (3 giây) — phải trừ 到着時刻.",
    "Nhầm turnaround với 待ち時間 (7 giây) hoặc với 処理時間 (3 giây).",
    "Đừng nhầm セマフォ với các chức năng RTOS khác như イベントフラグ (báo sự kiện) hay メールボックス (truyền dữ liệu); chức năng điển hình cho 排他制御 là セマフォ."
   ],
   "example": {
    "q": "ジョブA、B、Cの（到着時刻、処理時間）は秒単位で（0，5）、（2，5）、（3，3）である。多重度1で到着順に実行するとき、Cの到着から終了までの時間は何秒か。",
    "a": "<p><b>Bước 1 – Vẽ ガントチャート theo thứ tự đến:</b></p><table><thead><tr><th>Thời gian (秒)</th><th>0〜5</th><th>5〜10</th><th>10〜13</th></tr></thead><tbody><tr><td>CPU chạy</td><td>A</td><td>B</td><td>C</td></tr></tbody></table><ul><li>A đến lúc 0, CPU rảnh → chạy 0〜5.</li><li>B đến lúc 2 nhưng CPU bận → chờ tới 5, chạy 5〜10.</li><li>C đến lúc 3 → chờ tới 10, chạy 10〜13.</li></ul><p><b>Bước 2 – Tính:</b> ターンアラウンドタイム của C = 13 − 3 = <b>10 秒</b>.</p><p>Kiểm tra: C chờ 10 − 3 = 7 giây + xử lý 3 giây = 10 giây. (Tương tự: A = 5 − 0 = 5 giây, B = 10 − 2 = 8 giây.)</p>"
   },
   "quiz": [
    {
     "q": "ジョブA、B、Cの（到着時刻、処理時間）は秒単位で（0，5）、（2，5）、（3，3）である。CPUが空くたびに待ちジョブのうち処理時間が最短のものを選び、途中で中断しない。Cのターンアラウンドタイムは何秒か。",
     "choices": [
      "10 秒",
      "8 秒",
      "5 秒",
      "13 秒"
     ],
     "answer": 2,
     "explain": "Lúc 0 chỉ có A nên A chạy 0〜5. Lúc 5, B (5 giây) và C (3 giây) cùng chờ → chọn C: 5〜8. Turnaround của C = 8 − 3 = 5 giây. 10 giây là kết quả của 到着順 (đề gốc); 8 là thời điểm kết thúc, chưa trừ thời điểm đến."
    },
    {
     "q": "RTOS上の二つのタスクが同じバスに接続されたセンサーを読み取る。バスへの同時アクセスを防ぐ機能はどれか。",
     "choices": [
      "ウォッチドッグタイマー",
      "DMA",
      "ラウンドロビン",
      "セマフォ"
     ],
     "answer": 3,
     "explain": "セマフォ quản lý quyền dùng tài nguyên chung (bus): タスク lấy semaphore (−1) trước khi dùng bus và trả lại (+1) sau khi dùng; タスク kia thấy 0 thì chờ (令和4年度春期・令和7年度秋期). ウォッチドッグタイマー phát hiện treo; DMA truyền dữ liệu không qua CPU; ラウンドロビン là cách lập lịch, không ngăn truy cập đồng thời vào tài nguyên."
    }
   ]
  },
  {
   "idx": 23,
   "t": 2085,
   "title_ja": "デッドロック：お互いを待って止まる",
   "title_vi": "Deadlock: chờ lẫn nhau rồi đứng im; bộ nhớ ảo và thay trang",
   "body": "<p><b>デッドロック</b>: タスクA giữ 資源1 và chờ 資源2, trong khi タスクB giữ 資源2 và chờ 資源1. Không bên nào nhả ra nên cả hai đứng im mãi — như hai xe đối đầu trên cây cầu một làn, hay hai transaction DB khoá chéo hai bản ghi.</p><p>Cách phòng tránh đề hỏi: <b>mọi タスク giành tài nguyên theo cùng một thứ tự</b>. Nếu ai cũng lấy 資源1 rồi mới tới 資源2 thì タスク nào lấy được 資源1 trước chắc chắn cũng lấy được 資源2, vòng chờ không thể hình thành (令和4年度秋期 問16・令和7年度秋期 問18, lời văn y hệt). Lựa chọn sai: \"thay đổi độ ưu tiên\", \"đảo ngược thứ tự giành tài nguyên\".</p><p><b>仮想記憶</b> (ページング方式): chia chương trình thành các ページ kích thước cố định, chỉ đặt những trang đang cần vào 主記憶, nhờ đó chạy được chương trình lớn hơn 主記憶.</p><ul><li><b>ページフォルト</b>: trang được tham chiếu không có trong 主記憶 → đọc từ 補助記憶 vào (ページイン).</li><li>主記憶 đầy thì phải đẩy một trang ra (ページアウト); chọn trang nào là việc của thuật toán thay trang.</li><li><b>スラッシング</b>: 主記憶 quá thiếu nên page in/out xảy ra liên tục, CPU gần như chỉ chờ đĩa và năng lực xử lý sụt mạnh (令和3年度秋期 問16・令和6年度秋期 問17) — giống server swap liên tục khi cạn RAM.</li></ul><table><thead><tr><th>方式</th><th>Trang bị đẩy ra</th></tr></thead><tbody><tr><td>FIFO</td><td>Trang vào 主記憶 sớm nhất</td></tr><tr><td>LRU (Least Recently Used)</td><td>Trang lâu nhất không được tham chiếu</td></tr><tr><td>LFU (Least Frequently Used)</td><td>Trang có số lần tham chiếu ít nhất</td></tr></tbody></table><p>Các tên này dùng cả cho việc thay khối cache. Đề 令和7年度秋期 問19 cho bảng có hai cột ロード時刻 và 最終参照時刻: chọn khối có <b>最終参照時刻</b> cũ nhất là LRU, còn chọn theo <b>ロード時刻</b> cũ nhất là FIFO.</p>",
   "key": [
    "<b>デッドロック</b> được phòng tránh bằng cách cho mọi タスク giành tài nguyên theo <b>cùng một thứ tự</b>.",
    "<b>ページフォルト</b> = trang cần dùng không có trong 主記憶 → ページイン từ 補助記憶; đầy thì ページアウト một trang.",
    "<b>スラッシング</b> = 主記憶 thiếu nên page in/out dồn dập, năng lực xử lý giảm đột ngột.",
    "<b>LRU</b> đẩy trang có 最終参照時刻 cũ nhất, <b>FIFO</b> đẩy trang có ロード時刻 cũ nhất, <b>LFU</b> đẩy trang dùng ít lần nhất."
   ],
   "terms": [
    [
     "デッドロック",
     "",
     "Bế tắc (deadlock)",
     "Các tác vụ giữ tài nguyên và chờ tài nguyên của nhau, không bên nào tiến được."
    ],
    [
     "仮想記憶",
     "かそうきおく",
     "Bộ nhớ ảo",
     "Chỉ nạp các trang cần thiết vào bộ nhớ chính để chạy chương trình lớn hơn bộ nhớ chính."
    ],
    [
     "ページフォルト",
     "",
     "Lỗi trang (page fault)",
     "Trang được tham chiếu không có trong bộ nhớ chính, phải nạp từ bộ nhớ phụ."
    ],
    [
     "スラッシング",
     "",
     "Thrashing",
     "Page in/out xảy ra liên tục do thiếu bộ nhớ chính, hiệu năng giảm mạnh."
    ],
    [
     "LFU",
     "",
     "Ít được dùng thường xuyên nhất",
     "Least Frequently Used: đẩy ra trang có số lần tham chiếu ít nhất."
    ]
   ],
   "images": [
    {
     "src": "img/s0066.jpg",
     "caption": "Sơ đồ デッドロック: タスクA giữ 資源1 chờ 資源2, タスクB giữ 資源2 chờ 資源1; cách phòng tránh và lựa chọn sai."
    },
    {
     "src": "img/s0067.jpg",
     "caption": "仮想記憶: ページング方式, ページフォルト (ページイン), ページアウト và スラッシング (令和3年度秋期 問16・令和6年度秋期 問17)."
    },
    {
     "src": "img/s0068.jpg",
     "caption": "Bảng FIFO / LRU / LFU; cùng tên được dùng cho thay khối cache (令和7年度秋期 問19: 最終参照時刻 cũ nhất → LRU)."
    }
   ],
   "traps": [
    "Cách tránh デッドロック \"thay đổi độ ưu tiên\" hay \"đảo thứ tự giành tài nguyên\" là sai; đáp án là thống nhất thứ tự cho <b>tất cả</b> タスク.",
    "Nhầm LRU (最終参照時刻 cũ nhất) với FIFO (ロード時刻 cũ nhất) khi bảng có cả hai cột.",
    "スラッシング không phải \"phân mảnh bộ nhớ\" (đó là フラグメンテーション) mà là page in/out diễn ra liên tục."
   ],
   "example": {
    "q": "キャッシュの各ブロックの（ロード時刻、最終参照時刻）は、Aが（10，40）、Bが（20，25）、Cが（5，35）である。新しいブロックを読み込むとき、LRUとFIFOでそれぞれどのブロックを置き換えるか。",
    "a": "<ul><li><b>LRU</b> nhìn cột 最終参照時刻 và chọn giá trị cũ nhất: B (25) → thay <b>B</b>.</li><li><b>FIFO</b> nhìn cột ロード時刻 và chọn khối nạp sớm nhất: C (5) → thay <b>C</b>.</li></ul><p>Đề cố tình cho cả hai cột để thử xem bạn có nhầm hai phương thức không. C được nạp sớm nhất nhưng vừa được dùng lúc 35, nên LRU giữ C lại.</p>"
   },
   "quiz": [
    {
     "q": "二つのタスクが資源1と資源2を排他的に利用する。デッドロックを防止する方法はどれか。",
     "choices": [
      "優先度が高いタスクから資源を確保する",
      "全てのタスクで資源1、資源2の順に確保する",
      "一方は資源1、資源2の順に、他方は逆順に確保する",
      "CPUのクロック周波数を上げる"
     ],
     "answer": 1,
     "explain": "Thứ tự giống nhau thì không thể có vòng chờ: ai giữ 資源1 trước cũng sẽ lấy được 資源2 (令和4年度秋期 問16・令和7年度秋期 問18). Thứ tự ngược nhau chính là công thức tạo ra デッドロック; độ ưu tiên hay tốc độ CPU không phá được vòng chờ."
    },
    {
     "q": "主記憶不足でページインとページアウトが頻発し、処理能力が急激に低下する現象はどれか。",
     "choices": [
      "フラグメンテーション",
      "ページフォルト",
      "デッドロック",
      "スラッシング"
     ],
     "answer": 3,
     "explain": "スラッシング (令和3年度秋期 問16・令和6年度秋期 問17). ページフォルト chỉ là một lần trang không có trong bộ nhớ; khi page fault xảy ra liên tục tới mức hệ thống gần như đứng thì mới là スラッシング."
    }
   ]
  },
  {
   "idx": 24,
   "t": 2174,
   "title_ja": "演習12：LRU でページを置き換える",
   "title_vi": "Bài tập 12: thay trang bằng LRU",
   "body": "<p>Bài thay trang luôn có ba dữ kiện: số <b>ページ枠</b> (khung trang), chuỗi tham chiếu và thuật toán. Cách làm không bao giờ sai là lập bảng từng bước; mỗi dòng ghi các trang đang có trong 主記憶 <b>xếp theo thứ tự vừa dùng</b> (bài giảng xếp trang mới dùng nhất ở bên trái).</p><ol><li>Trang cần dùng <b>đã có</b> trong 主記憶 → không có ページフォルト; chỉ chuyển trang đó lên đầu (mới dùng nhất).</li><li>Trang <b>chưa có</b> và còn khung trống → ページフォルト, đặt trang vào đầu.</li><li>Trang chưa có và đã hết khung → ページフォルト; với LRU đẩy trang <b>ở cuối</b> (lâu nhất không dùng) rồi đặt trang mới vào đầu.</li></ol><p>Điểm hay nhầm: trong LRU, lần tham chiếu trúng <b>cũng làm thay đổi thứ tự</b>. Ở 演習12, việc dùng lại trang 1 ở bước 4 \"cứu\" trang 1 khỏi bị đẩy ra ở bước 5 (trang 2 bị đẩy thay). Với FIFO thì khác: lần trúng không thay đổi gì, chỉ thứ tự nạp vào mới quan trọng — nên với cùng một chuỗi, hai thuật toán có thể cho số lỗi trang khác nhau.</p><p>Ba lần lỗi trang đầu tiên (khung còn trống) là không tránh được nhưng vẫn phải đếm. Mẹo của bài giảng: chỉ cần viết bảng \"thứ tự vừa dùng\" là sẽ không bao giờ phân vân nên đẩy trang nào.</p>",
   "key": [
    "Lập bảng \"thứ tự vừa dùng\" cho từng lần tham chiếu; với <b>LRU</b> luôn đẩy trang ở cuối bảng.",
    "Trong LRU, một lần trúng (không có ページフォルト) vẫn đưa trang đó lên vị trí mới dùng nhất.",
    "Các lỗi trang khi khung còn trống (3 lần đầu) vẫn được đếm là <b>ページフォルト</b>.",
    "Đáp án 演習12: 6 lần ページフォルト, cuối cùng 主記憶 chứa các trang 2, 4, 5."
   ],
   "terms": [
    [
     "ページ枠",
     "ページわく",
     "Khung trang (page frame)",
     "Ô trong bộ nhớ chính chứa được đúng một trang."
    ],
    [
     "ページ置換えアルゴリズム",
     "ページおきかえアルゴリズム",
     "Thuật toán thay trang",
     "Quy tắc chọn trang bị đẩy ra khi bộ nhớ chính đầy (FIFO, LRU, LFU)."
    ],
    [
     "LRU",
     "",
     "Ít được dùng gần đây nhất",
     "Least Recently Used: đẩy ra trang lâu nhất không được tham chiếu."
    ],
    [
     "FIFO",
     "",
     "Vào trước ra trước",
     "First In First Out: đẩy ra trang được nạp vào bộ nhớ chính sớm nhất."
    ],
    [
     "最終参照時刻",
     "さいしゅうさんしょうじこく",
     "Thời điểm tham chiếu cuối",
     "Lần gần nhất trang/khối được dùng; LRU chọn giá trị cũ nhất."
    ]
   ],
   "images": [
    {
     "src": "img/s0069.jpg",
     "caption": "Đề 演習12: 3 khung trang, ban đầu trống, chuỗi tham chiếu 1, 2, 3, 1, 4, 2, 5 — đếm số ページフォルト theo LRU và các trang còn lại."
    },
    {
     "src": "img/s0070.jpg",
     "caption": "Lời giải 演習12 (slide mới hiện 3 dòng đầu): bảng 主記憶 xếp theo thứ tự vừa dùng (trái = mới nhất); đáp án 6 lần, trang 2・4・5."
    }
   ],
   "traps": [
    "Quên cập nhật thứ tự khi trúng: nếu ở bước 4 không đưa trang 1 lên đầu, bạn sẽ đẩy nhầm trang 1 ở bước 5 thay vì trang 2 (thực chất là đang làm FIFO).",
    "Không đếm 3 lỗi trang đầu tiên (khi khung còn trống) → ra 3 lần, sai.",
    "Áp dụng FIFO thay vì LRU → ra 5 lần (còn 3, 4, 5) — lựa chọn sai rất dễ được cài vào đề."
   ],
   "example": {
    "q": "空のページ枠が3個あり、参照順は1、2、3、1、4、2、5である。LRUを使うとき、ページフォールトの回数と最後に主記憶に残るページを答えよ。",
    "a": "<table><thead><tr><th>Bước</th><th>参照</th><th>主記憶 (trái = mới dùng nhất)</th><th>フォルト</th><th>Ghi chú</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td>○</td><td>Khung trống</td></tr><tr><td>2</td><td>2</td><td>2, 1</td><td>○</td><td>Khung trống</td></tr><tr><td>3</td><td>3</td><td>3, 2, 1</td><td>○</td><td>Khung trống, giờ đã đầy</td></tr><tr><td>4</td><td>1</td><td>1, 3, 2</td><td>−</td><td>Trúng; đưa 1 lên đầu</td></tr><tr><td>5</td><td>4</td><td>4, 1, 3</td><td>○</td><td>Đẩy 2 (cuối bảng = lâu nhất không dùng)</td></tr><tr><td>6</td><td>2</td><td>2, 4, 1</td><td>○</td><td>Đẩy 3</td></tr><tr><td>7</td><td>5</td><td>5, 2, 4</td><td>○</td><td>Đẩy 1</td></tr></tbody></table><p>Số ページフォルト = <b>6 lần</b> (mọi bước trừ bước 4). Cuối cùng 主記憶 chứa <b>2, 4, 5</b>.</p>"
   },
   "quiz": [
    {
     "q": "空のページ枠が3個ある。1、2、3、1、4、1、2の順に参照するとき、LRUによるページフォールトは何回か。",
     "choices": [
      "4回",
      "5回",
      "6回",
      "7回"
     ],
     "answer": 1,
     "explain": "Lỗi ở 1, 2, 3 (khung trống); 1 trúng → thứ tự 1, 3, 2; 4 lỗi, đẩy 2 → 4, 1, 3; 1 trúng → 1, 4, 3; 2 lỗi, đẩy 3 → 2, 1, 4. Tổng 5 lần. Nếu dùng FIFO sẽ ra 6 lần (trang 1 bị đẩy ở bước 5 dù vừa được dùng)."
    },
    {
     "q": "空のページ枠が3個ある。1、2、3、1、4、2、5の順に参照するとき、FIFOによるページフォールトは何回か。",
     "choices": [
      "5回",
      "6回",
      "7回",
      "4回"
     ],
     "answer": 0,
     "explain": "FIFO: 1, 2, 3 lỗi; 1 trúng (thứ tự nạp không đổi); 4 lỗi, đẩy 1 (nạp sớm nhất) → 2, 3, 4; 2 trúng; 5 lỗi, đẩy 2 → 3, 4, 5. Tổng 5 lần. LRU cho 6 lần với cùng chuỗi — luôn kiểm tra đề hỏi phương thức nào."
    }
   ]
  },
  {
   "idx": 25,
   "t": 2257,
   "title_ja": "記憶管理とソフトウェアの用語",
   "title_vi": "Thuật ngữ quản lý bộ nhớ và phần mềm: phân mảnh, compiler, OSS, Git",
   "body": "<p>Phần này toàn câu \"chọn mô tả đúng\"; với mỗi thuật ngữ hãy gắn một hình ảnh cụ thể:</p><table><thead><tr><th>用語</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><b>フラグメンテーション</b></td><td>Sau nhiều lần cấp phát/giải phóng, vùng trống bị cắt vụn: tổng dung lượng trống đủ nhưng không có vùng liên tục đủ lớn (令和4年度春期 問18). Như bãi xe còn nhiều chỗ lẻ nhưng không có chỗ liền cho xe buýt.</td></tr><tr><td><b>ガーベジコレクション</b></td><td>Thu hồi vùng heap không còn dùng để tái sử dụng (令和3年度春期 問18) — chính là GC của Java, C#, Go.</td></tr><tr><td><b>ベストフィット</b></td><td>Cấp vùng trống <em>nhỏ nhất</em> thoả yêu cầu. Vì lấy vùng vừa khít nên phần dư rất nhỏ, sinh nhiều mẩu trống vụn không dùng được (令和7年度秋期 問5).</td></tr><tr><td><b>再入可能</b>（リエントラント）</td><td>Nhiều タスク gọi đồng thời vẫn cho kết quả đúng (令和4年度春期 問6): mỗi lần gọi dùng vùng dữ liệu riêng (biến cục bộ trên stack), không ghi vào biến dùng chung.</td></tr><tr><td><b>コンパイラ</b>の処理順</td><td>字句解析 → 構文解析 → 意味解析 → 最適化 → コード生成. 令和6年度秋期 問20 hỏi bước ngay trước コード生成: <b>最適化</b>.</td></tr><tr><td><b>プロファイラ</b></td><td>Thu thập số lần gọi và thời gian chạy của từng hàm để cải thiện hiệu năng (令和6年度春期 問19).</td></tr></tbody></table><p>OSS: <b>GPL</b> theo tư tưởng <b>コピーレフト</b> — sửa đổi rồi phân phối thì phải công khai mã nguồn. <b>BSD・MIT・Apache</b> không bắt công khai mã nguồn, chỉ cần giữ thông báo bản quyền và điều khoản. <b>Git</b> là công cụ quản lý phiên bản <b>phân tán</b>: mỗi developer có bản sao đầy đủ của repository kèm toàn bộ lịch sử, nên xem được lịch sử cả khi không kết nối repository trung tâm (令和3年度秋期 問18・令和6年度秋期 問19, cùng lời văn). <b>Docker</b> là OSS để xây dựng, chạy và quản lý môi trường ảo hoá kiểu container (令和5年度春期 問20).</p>",
   "key": [
    "<b>フラグメンテーション</b>: tổng vùng trống đủ nhưng bị chia vụn nên không cấp được vùng lớn liên tục.",
    "<b>ベストフィット</b> chọn vùng trống nhỏ nhất đủ dùng nên để lại nhiều mẩu trống rất nhỏ.",
    "<b>再入可能</b> (リエントラント) nghĩa là được nhiều タスク gọi đồng thời vẫn cho kết quả đúng.",
    "Thứ tự xử lý của コンパイラ: 字句解析 → 構文解析 → 意味解析 → <b>最適化</b> → コード生成.",
    "<b>GPL</b> bắt công khai mã nguồn khi phân phối bản sửa đổi (コピーレフト); <b>Git</b> là quản lý phiên bản phân tán, máy nào cũng có toàn bộ lịch sử."
   ],
   "terms": [
    [
     "フラグメンテーション",
     "",
     "Phân mảnh bộ nhớ",
     "Vùng trống bị chia vụn; tổng đủ nhưng không cấp được vùng lớn liên tục."
    ],
    [
     "ガーベジコレクション",
     "",
     "Thu gom rác (GC)",
     "Tự động thu hồi vùng heap không còn được dùng để tái sử dụng."
    ],
    [
     "ベストフィット",
     "",
     "Best fit",
     "Cấp vùng trống nhỏ nhất thoả yêu cầu; dễ để lại nhiều mẩu trống nhỏ."
    ],
    [
     "再入可能",
     "さいにゅうかのう",
     "Tái nhập (reentrant)",
     "Nhiều tác vụ gọi đồng thời vẫn cho kết quả đúng cho từng tác vụ."
    ],
    [
     "字句解析",
     "じくかいせき",
     "Phân tích từ vựng",
     "Bước đầu tiên của compiler: tách mã nguồn thành các token."
    ],
    [
     "コピーレフト",
     "",
     "Copyleft",
     "Bản phái sinh phải phân phối theo cùng điều kiện, kèm công khai mã nguồn (GPL)."
    ]
   ],
   "images": [
    {
     "src": "img/s0071.jpg",
     "caption": "Bảng thuật ngữ: フラグメンテーション, ガーベジコレクション, ベストフィット, 再入可能, thứ tự xử lý của コンパイラ, プロファイラ."
    },
    {
     "src": "img/s0072.jpg",
     "caption": "Giấy phép OSS (GPL so với BSD・MIT・Apache) và công cụ: Git (phân tán), Docker (container)."
    }
   ],
   "traps": [
    "Giấy phép BSD/MIT bị viết thành \"bắt buộc công khai mã nguồn\" — đó là đặc điểm của GPL.",
    "Mô tả Git là \"quản lý tập trung, phải kết nối server mới xem được lịch sử\" — sai; đó là kiểu tập trung như Subversion.",
    "ベストフィット bị mô tả là \"ít sinh mảnh vụn\" — ngược lại, nó để lại nhiều mẩu trống rất nhỏ.",
    "Bước ngay trước コード生成 là 最適化, không phải 意味解析."
   ],
   "example": {
    "q": "空き領域がアドレス順に30KB、15KB、50KB、20KBある。18KBを割り当てるとき、ベストフィットとファーストフィットで選ぶ領域と、その領域の残りの大きさをそれぞれ答えよ。",
    "a": "<ul><li><b>ベストフィット</b>: trong các vùng ≥ 18KB (30, 50, 20) chọn vùng nhỏ nhất → <b>20KB</b>, còn dư <b>2KB</b>.</li><li><b>ファーストフィット</b>: duyệt từ đầu, vùng đầu tiên ≥ 18KB là <b>30KB</b>, còn dư 12KB.</li></ul><p>Mẩu 2KB gần như không dùng lại được — đó chính là lý do đề nói ベストフィット \"để lại nhiều vùng trống nhỏ\", dẫn tới フラグメンテーション.</p>"
   },
   "quiz": [
    {
     "q": "一般的な最適化コンパイラの処理順で、コード生成の直前に行う処理はどれか。",
     "choices": [
      "字句解析",
      "構文解析",
      "意味解析",
      "最適化"
     ],
     "answer": 3,
     "explain": "Thứ tự: 字句解析 → 構文解析 → 意味解析 → 最適化 → コード生成 (令和6年度秋期 問20). 意味解析 là bẫy vì nó đứng ngay trước 最適化."
    },
    {
     "q": "OSSのライセンスに関する記述として適切なものはどれか。",
     "choices": [
      "GPLのソフトウェアを改変して配布するときは、受領者が対応するソースコードを入手できるようにする",
      "MITライセンスの部品を含む商用製品は全ソースコードの公開が必要である",
      "BSDライセンスでは商用利用が禁止されている",
      "全てのOSSで有料配布が禁止されている"
     ],
     "answer": 0,
     "explain": "Khi phân phối bản sửa đổi theo GPL, cần bảo đảm người nhận có thể lấy mã nguồn tương ứng theo điều kiện của giấy phép. MIT và BSD cho phép sử dụng thương mại khi tuân thủ các điều kiện liên quan."
    }
   ]
  },
  {
   "idx": 26,
   "t": 2324,
   "title_ja": "第2章 コンピュータシステム｜信頼性と性能",
   "title_vi": "Chương 2 · Độ tin cậy và hiệu năng: tỷ lệ khả dụng, MTBF/MTTR, nối tiếp – song song",
   "body": "<p>Theo thống kê của bài giảng, tính <b>稼働率</b> là bài tính toán ra nhiều nhất: 7/10 kỳ gần đây. 稼働率 là tỷ lệ thời gian hệ thống hoạt động được.</p><ul><li><b>MTBF</b> (平均故障間隔): thời gian chạy trung bình giữa hai lần hỏng.</li><li><b>MTTR</b> (平均修復時間): thời gian dừng trung bình cho mỗi lần sửa.</li></ul><div class=\"formula\">稼働率 = MTBF ÷ (MTBF + MTTR)</div><p>Ví dụ: trung bình chạy 990 giờ thì hỏng, sửa mất 10 giờ → 990 ÷ 1000 = 0.99. Đề 令和4年度秋期: MTBF và MTTR cùng tăng 1.5 lần thì 稼働率 thay đổi ra sao? Tử và mẫu cùng nhân 1.5 nên 稼働率 <b>không đổi</b>.</p><p>Khi ghép nhiều thiết bị, cách tính phụ thuộc kiểu nối:</p><ul><li><b>直列</b>: chỉ cần một thiết bị dừng là cả hệ dừng → nhân các 稼働率.</li><li><b>並列</b>: chỉ dừng khi <em>tất cả</em> cùng dừng → lấy 1 trừ tích các xác suất dừng.</li></ul><div class=\"formula\">直列：A × B<br>並列：1 − (1 − A) × (1 − B)<br>Hai thiết bị 0.9 → 直列 0.81 (giảm), 並列 1 − 0.1 × 0.1 = 0.99 (tăng)</div><p>Kết quả khớp trực giác: nối tiếp càng nhiều khâu thì hệ càng dễ chết (như chuỗi microservice gọi nối tiếp — một service sập là request lỗi), còn song song (dự phòng) làm hệ bền hơn. Với sơ đồ phức tạp: gộp các khối song song bên trong trước, rồi nhân nối tiếp ra ngoài.</p>",
   "key": [
    "<b>稼働率</b> = MTBF ÷ (MTBF + MTTR); MTBF và MTTR cùng nhân k lần thì 稼働率 không đổi.",
    "<b>直列</b>: nhân các 稼働率; <b>並列</b>: 1 − tích các xác suất dừng (1 − 稼働率).",
    "Đọc kỹ đề: \"chỉ một bên chạy\" (一方だけ) khác \"ít nhất một bên chạy\" (少なくとも一方) — cái sau mới là 稼働率 của hệ song song.",
    "Sơ đồ phức tạp: gộp phần song song bên trong trước, sau đó nhân nối tiếp."
   ],
   "terms": [
    [
     "稼働率",
     "かどうりつ",
     "Tỷ lệ khả dụng (availability)",
     "Tỷ lệ thời gian hệ thống hoạt động được trên tổng thời gian."
    ],
    [
     "MTBF",
     "",
     "Thời gian trung bình giữa các lần hỏng",
     "平均故障間隔: thời gian chạy liên tục trung bình giữa hai lần hỏng."
    ],
    [
     "MTTR",
     "",
     "Thời gian sửa chữa trung bình",
     "平均修復時間: thời gian dừng trung bình cho mỗi lần sửa."
    ],
    [
     "直列システム",
     "ちょくれつシステム",
     "Hệ nối tiếp",
     "Mọi thiết bị đều phải chạy; 稼働率 = tích các 稼働率."
    ],
    [
     "並列システム",
     "へいれつシステム",
     "Hệ song song",
     "Chỉ dừng khi tất cả cùng dừng; 稼働率 = 1 − tích các xác suất dừng."
    ]
   ],
   "images": [
    {
     "src": "img/s0074.jpg",
     "caption": "Sơ đồ nối tiếp và song song với 2 thiết bị 0.9: 直列 0.81, 並列 0.99 và công thức tổng quát."
    },
    {
     "src": "img/s0075.jpg",
     "caption": "Đề 演習13: (1) hai máy in 0.7 và 0.6, xác suất chỉ một máy chạy (令和4年度春期 問15); (2) A, B song song rồi nối tiếp C."
    },
    {
     "src": "img/s0076.jpg",
     "caption": "Lời giải 演習13: 0.28 + 0.18 = 0.46; 0.99 × 0.95 = 0.9405 và lưu ý không cộng trường hợp cả hai chạy (0.42)."
    }
   ],
   "traps": [
    "Câu \"どちらか一方だけが稼働\" (chỉ một trong hai chạy): không được cộng trường hợp cả hai cùng chạy (0.42); cộng vào sẽ ra 0.88 = 稼働率 song song, đúng lựa chọn bẫy.",
    "Tính song song bằng cách nhân 0.9 × 0.9 hoặc cộng 0.9 + 0.9 — sai; phải là 1 − (1 − 0.9) × (1 − 0.9).",
    "MTBF và MTTR cùng tăng 1.5 lần: 稼働率 không đổi (không phải tăng 1.5 lần hay giảm)."
   ],
   "example": {
    "q": "各装置の稼働は独立とする。⑴ 稼働率0.7と0.6のプリンターのうち、ちょうど1台だけが稼働する確率を求めよ。⑵ 稼働率0.9のA、Bを並列にし、稼働率0.95のCを直列に接続したシステムの稼働率を求めよ。",
    "a": "<p><b>(1)</b> \"Chỉ một máy chạy\" gồm hai trường hợp loại trừ nhau:</p><table><thead><tr><th>Trường hợp</th><th>Máy 0.7</th><th>Máy 0.6</th><th>Xác suất</th></tr></thead><tbody><tr><td>Chỉ máy 0.7 chạy</td><td>chạy (0.7)</td><td>dừng (0.4)</td><td>0.7 × 0.4 = 0.28</td></tr><tr><td>Chỉ máy 0.6 chạy</td><td>dừng (0.3)</td><td>chạy (0.6)</td><td>0.3 × 0.6 = 0.18</td></tr><tr><td>Cả hai chạy</td><td>chạy (0.7)</td><td>chạy (0.6)</td><td>0.42 (không tính)</td></tr><tr><td>Cả hai dừng</td><td>dừng (0.3)</td><td>dừng (0.4)</td><td>0.12 (không tính)</td></tr></tbody></table><div class=\"formula\">0.7 × (1 − 0.6) + (1 − 0.7) × 0.6 = 0.28 + 0.18 = <b>0.46</b></div><p>Kiểm tra: 0.28 + 0.18 + 0.42 + 0.12 = 1.00. Nếu đề hỏi \"ít nhất một máy chạy\" thì đáp án là 1 − 0.12 = 0.88.</p><p><b>(2)</b> Gộp phần song song trước, rồi nhân nối tiếp:</p><div class=\"formula\">A, B song song = 1 − (1 − 0.9) × (1 − 0.9) = 1 − 0.01 = 0.99<br>Toàn hệ = 0.99 × 0.95 = 0.9405 ≈ <b>0.94</b></div>"
   },
   "quiz": [
    {
     "q": "MTBFが450時間、MTTRが50時間のとき、稼働率は幾らか。",
     "choices": [
      "0.1",
      "0.89",
      "0.9",
      "9.0"
     ],
     "answer": 2,
     "explain": "450 ÷ (450 + 50) = 0.9. 0.1 là tỷ lệ dừng; 0.89 là 1 − 50 ÷ 450 (chia nhầm mẫu); 9.0 là MTBF ÷ MTTR."
    },
    {
     "q": "稼働率0.8の装置2台を並列にし、稼働率0.9の装置1台を直列に接続する。各装置が独立に稼働するとき、システムの稼働率は幾らか。",
     "choices": [
      "0.576",
      "0.864",
      "0.96",
      "0.72"
     ],
     "answer": 1,
     "explain": "Song song: 1 − 0.2 × 0.2 = 0.96; nối tiếp: 0.96 × 0.9 = 0.864. 0.576 = 0.8 × 0.8 × 0.9 (coi cả ba nối tiếp); 0.96 là quên nhân thiết bị nối tiếp; 0.72 = 0.8 × 0.9 (bỏ qua dự phòng)."
    }
   ]
  },
  {
   "idx": 27,
   "t": 2481,
   "title_ja": "信頼性設計の5つの言葉",
   "title_vi": "5 thuật ngữ thiết kế độ tin cậy; cấu hình dự phòng và RAID",
   "body": "<p>Theo bài giảng, nhóm thuật ngữ này ra 5/10 kỳ, luôn ở dạng chọn mô tả đúng. Cách nhớ: tự hỏi \"triết lý này xử lý sự cố bằng cách nào?\"</p><table><thead><tr><th>用語</th><th>Ý tưởng</th><th>Ví dụ</th></tr></thead><tbody><tr><td><b>フォールトアボイダンス</b></td><td>Ngay từ đầu không để hỏng: nâng chất lượng linh kiện, kiểm tra kỹ</td><td>Linh kiện chất lượng cao, kiểm tra</td></tr><tr><td><b>フォールトトレランス</b></td><td>Hỏng vẫn giữ nguyên chức năng nhờ đa trọng hoá (多重化)</td><td>Nhân đôi hệ thống, RAID</td></tr><tr><td><b>フェールソフト</b></td><td>Cô lập phần hỏng, <em>thu hẹp chức năng</em> nhưng vẫn tiếp tục chạy</td><td>Dừng một số server, chạy chế độ suy giảm (縮退運転)</td></tr><tr><td><b>フェールセーフ</b></td><td>Hỏng thì dừng về phía <em>an toàn</em></td><td>Đèn giao thông hỏng thì chuyển sang đỏ</td></tr><tr><td><b>フールプルーフ</b></td><td>Người dùng thao tác sai cũng không gây nguy hiểm</td><td>Interlock: nắp mở thì máy không chạy</td></tr></tbody></table><p>Lựa chọn sai thường đánh tráo một phần câu chữ, ví dụ フェールソフト bị viết thành \"vẫn chạy mà <em>không</em> thu hẹp chức năng\".</p><p><b>冗長構成</b> (cấu hình dự phòng): chuẩn bị sẵn thiết bị dự phòng. <b>ホットスタンバイ</b>: máy dự phòng đã khởi động sẵn và chờ; khi tín hiệu \"tôi còn sống\" (<b>ハートビート</b>) gửi định kỳ từ hệ đang chạy (現用系) bị ngắt thì chuyển sang ngay (令和4年度春期 問13). <b>コールドスタンバイ</b>: máy dự phòng để tắt, chuyển đổi mất thời gian.</p><p><b>RAID</b>: RAID0 = ストライピング (nhanh, không có dự phòng); RAID1 = ミラーリング (ghi cùng dữ liệu lên 2 đĩa); <b>RAID5</b> = phân tán dữ liệu và パリティ trên các đĩa, hỏng 1 đĩa vẫn khôi phục được, dung lượng hữu dụng ít hơn số đĩa đúng 1 đĩa.</p><div class=\"formula\">RAID5 の実効容量 = (台数 − 1) × 1台の容量</div><p>Đề 令和4年度春期 問11: 6 đĩa 8TB, trong đó 1 đĩa làm <b>ホットスペア</b> (đĩa dự phòng chờ sẵn, không chứa dữ liệu) → RAID5 gồm 5 đĩa → (5 − 1) × 8 = 32TB.</p>",
   "key": [
    "<b>フェールソフト</b> = thu hẹp chức năng nhưng tiếp tục chạy; <b>フェールセーフ</b> = dừng về phía an toàn.",
    "<b>フォールトトレランス</b> = đa trọng hoá để giữ nguyên chức năng; <b>フォールトアボイダンス</b> = không để hỏng ngay từ đầu.",
    "<b>フールプルーフ</b> chống thao tác sai của con người (ví dụ interlock).",
    "<b>ホットスタンバイ</b>: máy dự phòng chạy sẵn, chuyển khi mất <b>ハートビート</b>; <b>コールドスタンバイ</b>: máy dự phòng tắt, chuyển chậm.",
    "Dung lượng <b>RAID5</b> = (số đĩa − 1) × dung lượng 1 đĩa; nhớ loại <b>ホットスペア</b> ra trước."
   ],
   "terms": [
    [
     "フォールトトレランス",
     "",
     "Chịu lỗi (fault tolerance)",
     "Có thành phần hỏng vẫn giữ được chức năng nhờ đa trọng hoá."
    ],
    [
     "フェールソフト",
     "",
     "Fail-soft",
     "Cô lập phần hỏng, thu hẹp chức năng nhưng tiếp tục hoạt động."
    ],
    [
     "フェールセーフ",
     "",
     "Fail-safe",
     "Khi hỏng thì chuyển về trạng thái an toàn (dừng an toàn)."
    ],
    [
     "フールプルーフ",
     "",
     "Fool-proof",
     "Thiết kế để thao tác sai của người dùng không gây nguy hiểm."
    ],
    [
     "ホットスタンバイ",
     "",
     "Dự phòng nóng",
     "Máy dự phòng chạy sẵn, chuyển đổi ngay khi máy chính hỏng."
    ],
    [
     "ホットスペア",
     "",
     "Đĩa dự phòng nóng",
     "Đĩa lắp sẵn chờ thay đĩa hỏng; không tính vào dung lượng RAID."
    ]
   ],
   "images": [
    {
     "src": "img/s0077.jpg",
     "caption": "Bảng 5 thuật ngữ thiết kế độ tin cậy kèm ví dụ (đèn giao thông chuyển đỏ, interlock…) và các kỳ đã ra."
    },
    {
     "src": "img/s0078.jpg",
     "caption": "冗長構成 và RAID: ホットスタンバイ / コールドスタンバイ, RAID0/1/5 và ví dụ 令和4年度春期 問11 → 32TB."
    }
   ],
   "traps": [
    "フェールソフト bị đánh tráo thành \"tiếp tục chạy mà không thu hẹp chức năng\" — sai.",
    "Nhầm フェールセーフ (dừng về phía an toàn) với フェールソフト (vẫn chạy nhưng giảm chức năng).",
    "Bài RAID5 có ホットスペア: tính (6 − 1) × 8 = 40TB là sai — phải bỏ đĩa ホットスペア trước rồi mới trừ 1 đĩa cho パリティ: (5 − 1) × 8 = 32TB."
   ],
   "example": {
    "q": "容量8Tバイトのディスクが6台ある。1台をホットスペアとし、残りの5台でRAID5を構成する。データを格納できる実効容量は何Tバイトか。",
    "a": "<ol><li>Loại ホットスペア: ổ này chỉ chờ thay thế, không chứa dữ liệu → RAID5 gồm 6 − 1 = 5 ổ.</li><li>RAID5 dành tương đương 1 ổ cho パリティ (phân tán trên tất cả các ổ) → dữ liệu dùng 5 − 1 = 4 ổ.</li><li>Dung lượng: 4 × 8 = <b>32Tバイト</b>.</li></ol><p>Ý nghĩa: khi 1 ổ trong RAID5 hỏng, dữ liệu được tính lại từ パリティ và ghi lên ホットスペア (rebuild) mà không cần người thay ổ ngay lập tức.</p>"
   },
   "quiz": [
    {
     "q": "故障した部分を切り離し、機能を縮小してシステムの運転を続ける設計思想はどれか。",
     "choices": [
      "フェールソフト",
      "フェールセーフ",
      "フォールトアボイダンス",
      "フールプルーフ"
     ],
     "answer": 0,
     "explain": "Thu hẹp chức năng nhưng vẫn chạy = フェールソフト (ví dụ 縮退運転). フェールセーフ là dừng về phía an toàn; フォールトアボイダンス là không để hỏng ngay từ đầu; フールプルーフ là chống thao tác sai."
    },
    {
     "q": "同容量のディスクで構成するRAID5の説明はどれか。",
     "choices": [
      "2台に同一データを書き込む",
      "データを分散するが冗長性はない",
      "データとパリティを分散し、1台の故障から復旧できる。実効容量は全台数から1台を引いた分である",
      "任意の2台が同時に故障しても復旧できる"
     ],
     "answer": 2,
     "explain": "Lựa chọn 1 là RAID1, lựa chọn 2 là RAID0. RAID5 chỉ chịu được 1 đĩa hỏng; chịu được 2 đĩa hỏng cùng lúc là RAID6 (2 パリティ)."
    }
   ]
  },
  {
   "idx": 28,
   "t": 2558,
   "title_ja": "性能を上げる方法と、性能の計算",
   "title_vi": "Cách tăng hiệu năng và tính hiệu năng: scale-out/scale-up, định luật Amdahl",
   "body": "<p>Có hai hướng tăng năng lực xử lý:</p><ul><li><b>スケールアウト</b>: tăng <em>số lượng</em> server (thêm node phía sau load balancer). Hợp với xử lý chủ yếu là đọc (参照中心), dễ phân tán (令和5年度秋期 問13). Nếu ghi dữ liệu nhiều, các server phải đồng bộ với nhau để giữ tính nhất quán (整合性), tốn công lớn — nên xử lý ghi nhiều <em>không</em> hợp với scale-out.</li><li><b>スケールアップ</b>: tăng sức mạnh của <em>một</em> máy (CPU, bộ nhớ). Ngược với scale-out là <b>スケールイン</b> (giảm số server) (令和3年度秋期 問12・令和5年度春期 問13). Giảm cấu hình một máy thì gọi là スケールダウン.</li></ul><p>Giới hạn của xử lý song song được mô tả bởi <b>アムダールの法則</b>: chỉ cần còn phần không song song hoá được, thì dù tăng số bộ xử lý bao nhiêu, tốc độ cũng có trần (令和4年度春期 問12).</p><div class=\"formula\">高速化率 = 1 ÷ {(1 − r) + r ÷ n}　(r: tỷ lệ song song hoá được, n: số bộ xử lý)<br>Trần khi n → ∞: 1 ÷ (1 − r)</div><p>Hiểu công thức: coi thời gian chạy ban đầu là 1. Phần tuần tự (1 − r) giữ nguyên, chỉ phần song song r được chia cho n; tỷ lệ tăng tốc = thời gian cũ ÷ thời gian mới. Ví dụ đời thực: một job CI có 10% bước buộc phải chạy tuần tự (checkout, cài dependency) thì thêm bao nhiêu runner cũng không nhanh quá 10 lần.</p>",
   "key": [
    "<b>スケールアウト</b> = tăng số server, hợp xử lý chủ yếu đọc; xử lý ghi nhiều khó vì phải giữ 整合性 giữa các server.",
    "<b>スケールアップ</b> = tăng cấu hình một máy; <b>スケールイン</b> = giảm số server.",
    "<b>アムダールの法則</b>: 高速化率 = 1 ÷ {(1 − r) + r ÷ n}, trần là 1 ÷ (1 − r).",
    "Với r = 0.9, 10 bộ xử lý chỉ nhanh khoảng 5.3 lần; tăng vô hạn bộ xử lý cũng chỉ tới 10 lần."
   ],
   "terms": [
    [
     "スケールアウト",
     "",
     "Mở rộng ngang (scale out)",
     "Tăng số lượng server để chia tải."
    ],
    [
     "スケールアップ",
     "",
     "Mở rộng dọc (scale up)",
     "Nâng CPU, bộ nhớ của một máy."
    ],
    [
     "スケールイン",
     "",
     "Thu hẹp ngang (scale in)",
     "Giảm số lượng server."
    ],
    [
     "アムダールの法則",
     "アムダールのほうそく",
     "Định luật Amdahl",
     "Phần không song song hoá được quyết định giới hạn tăng tốc."
    ],
    [
     "高速化率",
     "こうそくかりつ",
     "Tỷ lệ tăng tốc",
     "Thời gian chạy ban đầu chia cho thời gian chạy sau khi cải tiến."
    ]
   ],
   "images": [
    {
     "src": "img/s0079.jpg",
     "caption": "Các cách tăng hiệu năng (スケールアウト, スケールアップ, スケールイン) kèm mã đề và công thức アムダールの法則."
    },
    {
     "src": "img/s0080.jpg",
     "caption": "Đề 演習14: r = 0.9 với 10 bộ xử lý thì nhanh mấy lần; và tỷ lệ tăng tốc không thể vượt qua."
    },
    {
     "src": "img/s0081.jpg",
     "caption": "Lời giải 演習14: 1 ÷ 0.19 ≈ 5.26 (khoảng 5.3 lần); trần 1 ÷ 0.1 = 10 lần."
    }
   ],
   "traps": [
    "Nghĩ 10 bộ xử lý thì nhanh 10 lần — sai; với r = 0.9 chỉ khoảng 5.3 lần.",
    "Chọn スケールアウト cho xử lý ghi dữ liệu nhiều — không phù hợp vì tốn công giữ 整合性 giữa các server.",
    "Nhầm スケールイン (giảm số máy) với スケールダウン (giảm cấu hình một máy)."
   ],
   "example": {
    "q": "並列化できる割合が0.9の処理について、⑴ プロセッサ10台での高速化率、⑵ 台数を限りなく増やしたときの高速化率の上限を求めよ。",
    "a": "<p><b>(1)</b> Coi thời gian ban đầu = 1. Sau khi song song hoá với 10 bộ xử lý:</p><div class=\"formula\">Thời gian mới = (1 − 0.9) + 0.9 ÷ 10 = 0.1 + 0.09 = 0.19<br>高速化率 = 1 ÷ 0.19 ≈ 5.26 → <b>約5.3倍</b></div><p><b>(2)</b> Khi n → ∞, 0.9 ÷ n → 0 nên chỉ còn phần tuần tự 0.1:</p><div class=\"formula\">上限 = 1 ÷ 0.1 = <b>10倍</b></div><p>Nhận xét: 10 bộ xử lý mà chỉ nhanh khoảng 5.3 lần; trần 10 lần do 10% phần tuần tự quyết định, không phụ thuộc số bộ xử lý.</p>"
   },
   "quiz": [
    {
     "q": "処理の80％を並列化できる。アムダールの法則によると、4台のプロセッサでの高速化率は何倍か。",
     "choices": [
      "2.5倍",
      "3.2倍",
      "4倍",
      "5倍"
     ],
     "answer": 0,
     "explain": "Thời gian mới = 0.2 + 0.8 ÷ 4 = 0.4 → 1 ÷ 0.4 = 2.5 lần. 5 lần là trần 1 ÷ 0.2 (khi số bộ xử lý vô hạn); 3.2 = 4 × 0.8 là cách tính sai; 4 lần là tưởng tăng tuyến tính."
    },
    {
     "q": "参照処理が中心のWebシステムで、サーバの台数を増やして処理能力を高めることを何というか。",
     "choices": [
      "スケールアップ",
      "スケールイン",
      "スケールダウン",
      "スケールアウト"
     ],
     "answer": 3,
     "explain": "Thêm số lượng server = スケールアウト, hợp với xử lý chủ yếu đọc (令和5年度秋期 問13). スケールアップ là tăng cấu hình một máy; スケールイン là giảm số server; スケールダウン là giảm cấu hình một máy."
    }
   ]
  },
  {
   "idx": 29,
   "t": 2645,
   "title_ja": "仮想化・クラウドの基盤技術",
   "title_vi": "Công nghệ nền của ảo hoá và cloud; tính số yêu cầu xử lý được mỗi giây",
   "body": "<p>Thuật ngữ cloud gần như kỳ nào cũng có; với kỹ sư IT, cái khó chỉ là nhận ra chúng qua mô tả tiếng Nhật:</p><table><thead><tr><th>用語</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><b>ハイパーバイザー型</b></td><td>Phần mềm ảo hoá chạy trên server vật lý, trên đó chạy nhiều ゲストOS (mỗi máy ảo có OS riêng).</td></tr><tr><td><b>コンテナ型</b></td><td>Dùng chung kernel của ホストOS, chỉ đóng gói ứng dụng và thư viện cần thiết; không có ゲストOS nên nhẹ, khởi động nhanh (令和3年度秋期 問14・令和4年度秋期 問12). Ví dụ: Docker.</td></tr><tr><td><b>IaC</b></td><td>Infrastructure as Code: viết cấu hình server, mạng… thành code và áp dụng tự động, giảm thao tác tay (令和5年度秋期 問14・令和7年度秋期 問12). Ví dụ: Terraform, Ansible.</td></tr><tr><td><b>SAN</b></td><td>Mạng tốc độ cao chuyên dụng (ファイバチャネル…) nối server với storage (令和5年度秋期 問12).</td></tr><tr><td><b>オブジェクトストレージ</b></td><td>Lưu dữ liệu kèm metadata thành một \"object\", truy cập bằng định danh duy nhất (令和6年度秋期 問13・令和7年度春期 問10). Ví dụ: Amazon S3.</td></tr></tbody></table><p>Lựa chọn sai điển hình: \"quản lý bằng thư mục phân cấp\" là mô tả <b>ファイルストレージ</b>, không phải オブジェクトストレージ.</p><p>Bài tính toán của phần này (演習15) dạy một tư duy quan trọng: hệ thống gồm nhiều khâu (server, mạng) thì năng lực tổng thể bị quyết định bởi <b>khâu chậm nhất</b> (ボトルネック) — như đường ống nước, lưu lượng bằng đoạn hẹp nhất. Hãy tính riêng mỗi khâu xử lý được bao nhiêu yêu cầu mỗi giây rồi lấy giá trị nhỏ nhất. Đặc biệt chú ý đơn vị: tốc độ mạng thường cho bằng <b>ビット/秒</b>, còn lượng dữ liệu cho bằng <b>バイト</b> (1バイト = 8ビット).</p>",
   "key": [
    "<b>コンテナ型</b> dùng chung kernel của ホストOS, không có ゲストOS nên nhẹ; <b>ハイパーバイザー型</b> chạy nhiều ゲストOS.",
    "<b>IaC</b> là mô tả cấu hình hạ tầng bằng code và áp dụng tự động.",
    "<b>オブジェクトストレージ</b> = dữ liệu + metadata, truy cập bằng ID duy nhất; \"thư mục phân cấp\" là ファイルストレージ.",
    "Năng lực xử lý tổng thể = giá trị nhỏ nhất giữa các khâu (server, mạng); nhớ chia 8 khi đổi ビット sang バイト."
   ],
   "terms": [
    [
     "ハイパーバイザー型",
     "ハイパーバイザーがた",
     "Ảo hoá kiểu hypervisor",
     "Phần mềm ảo hoá chạy trên phần cứng, mỗi máy ảo có ゲストOS riêng."
    ],
    [
     "コンテナ型",
     "コンテナがた",
     "Ảo hoá kiểu container",
     "Dùng chung kernel của ホストOS, chỉ đóng gói ứng dụng và thư viện."
    ],
    [
     "IaC",
     "",
     "Hạ tầng dưới dạng mã",
     "Infrastructure as Code: viết cấu hình hạ tầng thành code và áp dụng tự động."
    ],
    [
     "SAN",
     "",
     "Mạng lưu trữ",
     "Storage Area Network: mạng chuyên dụng tốc độ cao nối server với storage."
    ],
    [
     "オブジェクトストレージ",
     "",
     "Lưu trữ đối tượng",
     "Lưu dữ liệu kèm metadata, truy cập bằng định danh duy nhất."
    ]
   ],
   "images": [
    {
     "src": "img/s0082.jpg",
     "caption": "Bảng thuật ngữ ảo hoá và cloud: ハイパーバイザー型, コンテナ型, IaC, SAN, オブジェクトストレージ kèm mã đề."
    },
    {
     "src": "img/s0083.jpg",
     "caption": "Đề 演習15: mỗi yêu cầu tốn 100万 lệnh và 2 × 10⁵ バイト; server 100 MIPS, mạng 8 × 10⁷ ビット/秒."
    },
    {
     "src": "img/s0084.jpg",
     "caption": "Lời giải 演習15: server 100 件/秒, mạng 50 件/秒 → năng lực 50 件/秒; chú ý chênh 8 lần giữa bit và byte."
    }
   ],
   "traps": [
    "Quên đổi bit sang byte ở phần mạng: 8 × 10⁷ ÷ (2 × 10⁵) = 400 件 — đúng lựa chọn sai mà bài giảng cảnh báo.",
    "Lấy tổng hoặc trung bình năng lực các khâu (100 và 50 → 150 hay 75) — sai; phải lấy khâu chậm nhất (50).",
    "Mô tả コンテナ型 là \"mỗi container có ゲストOS riêng\" — sai; đó là ハイパーバイザー型."
   ],
   "example": {
    "q": "検索1件当たり平均100万命令を実行し、平均2×10⁵バイトを転送する。サーバは100MIPS、回線は8×10⁷ビット/秒であり、両者は並行して動作できる。1秒間に処理できる検索要求は最大何件か。",
    "a": "<p><b>Bước 1 – Server:</b> 100 MIPS = 100 × 10⁶ = 10⁸ lệnh/giây.</p><div class=\"formula\">10⁸ 命令/秒 ÷ 10⁶ 命令/件 = 100 件/秒</div><p><b>Bước 2 – Mạng:</b> đổi đơn vị trước: 8 × 10⁷ ビット/秒 ÷ 8 = 10⁷ バイト/秒.</p><div class=\"formula\">10⁷ バイト/秒 ÷ (2 × 10⁵ バイト/件) = 50 件/秒</div><p><b>Bước 3 – Khâu chậm nhất quyết định:</b> min(100, 50) = <b>50 件/秒</b>.</p><p>Nếu quên chia 8: 8 × 10⁷ ÷ (2 × 10⁵) = 400 件 → lựa chọn bẫy. Câu này đã ra 2 lần (令和4年度秋期・令和6年度秋期) với cùng con số.</p>"
   },
   "quiz": [
    {
     "q": "1件の処理に2×10⁶命令と10⁵バイトの通信が必要である。サーバは200MIPS、回線は1.6×10⁸ビット/秒である。両者が並行して動作するとき、毎秒の最大処理件数は幾らか。",
     "choices": [
      "200",
      "1,600",
      "100",
      "150"
     ],
     "answer": 2,
     "explain": "Server: 2 × 10⁸ ÷ (2 × 10⁶) = 100 件/秒. Mạng: 1.6 × 10⁸ ÷ 8 = 2 × 10⁷ バイト/秒 ÷ 10⁵ = 200 件/秒. Khâu chậm nhất là server → 100. 1,600 là quên chia 8; 150 là lấy trung bình; 200 là chỉ nhìn phần mạng."
    },
    {
     "q": "コンテナ型仮想化の説明として適切なものはどれか。",
     "choices": [
      "物理サーバ上の仮想化ソフトで、複数のゲストOSを動かす",
      "ホストOSのカーネルを共有し、アプリケーションと必要なライブラリだけをまとめて動かす",
      "システムの構成や設定をコードとして書き、自動で適用する",
      "専用の高速ネットワークでサーバとストレージをつなぐ"
     ],
     "answer": 1,
     "explain": "コンテナ型 dùng chung kernel của ホストOS và không có ゲストOS (令和3年度秋期 問14・令和4年度秋期 問12). Các lựa chọn còn lại lần lượt là ハイパーバイザー型, IaC và SAN."
    }
   ]
  },
  {
   "idx": 30,
   "t": 2767,
   "title_ja": "第2章 コンピュータシステム｜ハードウェアとマルチメディア",
   "title_vi": "Chương 2 · Phần cứng và đa phương tiện: mạch logic, bộ cộng, flip-flop",
   "body": "<p>Theo thống kê của bài giảng, <b>論理回路</b> ra 8/10 kỳ — chủ đề xuất hiện nhiều nhất của mảng phần cứng. Trước hết thuộc hình dạng 6 ký hiệu: AND (cả hai 1 → 1), OR (một trong hai 1 → 1), NOT (đảo), NAND (phủ định của AND), NOR (phủ định của OR), XOR (khác nhau → 1). Quy tắc nhìn hình: có <b>vòng tròn nhỏ</b> ở đầu ra là phủ định.</p><table><thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>NAND</th><th>NOR</th><th>XOR</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr></tbody></table><p><b>NAND là cổng vạn năng</b>: chỉ dùng NAND có thể tạo ra NOT, AND, OR.</p><div class=\"formula\">NOT A = A NAND A　(đưa cùng một tín hiệu vào cả hai đầu)<br>A AND B = NOT (A NAND B)<br>A OR B = (NOT A) NAND (NOT B)　(định luật De Morgan)</div><p>Đề 令和5年度春期 問21 cho mạch ghép nhiều NAND và hỏi biểu thức đầu ra: dùng <b>ド・モルガンの法則</b> (NOT (X AND Y) = NOT X OR NOT Y) gỡ dần các phủ định là ra biểu thức gọn.</p><p><b>半加算器</b> cộng hai bit A, B: 1 + 1 = 10₂ nên chữ số của hàng là 0 và nhớ (桁上がり) 1. Vì vậy 桁上がり = A AND B, 和 = A XOR B (令和3年度秋期 問22). <b>全加算器</b> cộng thêm số nhớ từ hàng dưới, ghép từ 2 半加算器 và 1 cổng OR.</p><p><b>フリップフロップ</b>: nối đầu ra quay ngược về đầu vào (ví dụ hai NAND nối chéo = RSフリップフロップ) tạo mạch nhớ được 1 bit (令和3年度春期・令和5年度秋期 問22). <b>SRAM</b> dùng cho cache được làm từ flip-flop nên nhanh, không cần refresh. <b>DRAM</b> của 主記憶 lưu bằng điện tích trong tụ điện; điện tích rò dần theo thời gian nên cần <b>リフレッシュ</b> định kỳ.</p>",
   "key": [
    "Có vòng tròn ở đầu ra là phủ định: <b>NAND</b> = NOT AND, <b>NOR</b> = NOT OR; <b>XOR</b> ra 1 khi hai đầu vào khác nhau.",
    "Chỉ với NAND tạo được NOT (A NAND A), AND và OR; mạch nhiều NAND thì gỡ bằng <b>ド・モルガンの法則</b>.",
    "<b>半加算器</b>: 桁上がり = A AND B, 和 = A XOR B; <b>全加算器</b> = 2 半加算器 + OR.",
    "<b>フリップフロップ</b> nhớ 1 bit và là thành phần của <b>SRAM</b> (cache); <b>DRAM</b> dùng tụ điện nên cần <b>リフレッシュ</b>.",
    "Bài <b>タイミングチャート</b>: cắt dọc theo từng thời điểm, chuyển thành 真理値表 rồi so với bảng cổng."
   ],
   "terms": [
    [
     "NAND",
     "ナンド",
     "Cổng NAND",
     "Phủ định của AND: chỉ ra 0 khi cả hai đầu vào là 1; là cổng vạn năng."
    ],
    [
     "NOR",
     "ノア",
     "Cổng NOR",
     "Phủ định của OR: chỉ ra 1 khi cả hai đầu vào là 0."
    ],
    [
     "半加算器",
     "はんかさんき",
     "Bộ cộng bán phần",
     "Cộng 2 bit: 桁上がり = AND, 和 = XOR."
    ],
    [
     "フリップフロップ",
     "",
     "Flip-flop",
     "Mạch có hồi tiếp, lưu được 1 bit; thành phần của SRAM."
    ],
    [
     "リフレッシュ",
     "",
     "Làm tươi (refresh)",
     "Nạp lại điện tích định kỳ cho DRAM để dữ liệu không mất."
    ],
    [
     "タイミングチャート",
     "",
     "Giản đồ thời gian",
     "Biểu đồ dạng sóng thể hiện giá trị tín hiệu theo thời gian."
    ]
   ],
   "images": [
    {
     "src": "img/s0086.jpg",
     "caption": "Ký hiệu 6 cổng logic (AND, OR, NOT, NAND, NOR, XOR) và cách tạo NOT・AND・OR chỉ bằng NAND; đề 令和5年度春期 問21."
    },
    {
     "src": "img/s0087.jpg",
     "caption": "半加算器, 全加算器, RSフリップフロップ; SRAM dùng flip-flop, DRAM tích điện trong tụ nên cần refresh."
    },
    {
     "src": "img/s0088.jpg",
     "caption": "Đề 演習16: bảng giá trị A, B, Y ở 4 thời điểm — xác định cổng nào; dạng タイミングチャート ra 3/10 kỳ."
    }
   ],
   "traps": [
    "Nhầm 半加算器: 和 là XOR (không phải OR) vì 1 + 1 cho chữ số 0; 桁上がり là AND.",
    "Nhầm SRAM với DRAM: loại cần リフレッシュ là DRAM (tụ điện); SRAM (flip-flop) nhanh, dùng cho cache.",
    "Nhìn hình cổng mà bỏ sót vòng tròn phủ định → đọc NAND thành AND, NOR thành OR."
   ],
   "example": {
    "q": "時刻1、2、3、4の順に、入力Aは0,0,1,1、入力Bは0,1,0,1、出力Yは1,0,0,0と変化した。回路はAND、OR、NAND、NOR、XORのどれか。",
    "a": "<p><b>Bước 1 – Cắt dọc theo từng thời điểm, viết thành 真理値表:</b></p><table><thead><tr><th>A</th><th>B</th><th>Y</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></tbody></table><p><b>Bước 2 – So với bảng cổng:</b> Y = 1 chỉ khi A và B đều bằng 0. OR cho 0, 1, 1, 1; đảo lại là 1, 0, 0, 0 → trùng cột NOR.</p><p><b>Đáp án: NOR</b> (OR の否定).</p><p>Mẹo: có đủ 4 tổ hợp đầu vào là xác định được cổng ngay. Nhớ \"dấu hiệu\" của từng cổng: AND chỉ ra 1 ở (1,1); NOR chỉ ra 1 ở (0,0); NAND chỉ ra 0 ở (1,1); OR chỉ ra 0 ở (0,0); XOR ra 1 khi hai đầu vào khác nhau.</p>"
   },
   "quiz": [
    {
     "q": "NAND回路の二つの入力に同じ信号Aを与えたとき、出力はどれか。",
     "choices": [
      "A",
      "NOT A",
      "常に0",
      "常に1"
     ],
     "answer": 1,
     "explain": "A NAND A = NOT (A AND A) = NOT A. Đây là cách tạo cổng NOT chỉ bằng NAND."
    },
    {
     "q": "2ビットの入力A、Bを加算する半加算器の桁上がりと和の組合せはどれか。",
     "choices": [
      "桁上がり = A OR B, 和 = A AND B",
      "桁上がり = A XOR B, 和 = A AND B",
      "桁上がり = A AND B, 和 = A OR B",
      "桁上がり = A AND B, 和 = A XOR B"
     ],
     "answer": 3,
     "explain": "1 + 1 = 10₂: có nhớ 1 chỉ khi cả hai bit là 1 → AND; chữ số của hàng là 1 khi đúng một bit là 1 → XOR (令和3年度秋期 問22). Lựa chọn 3 sai ở trường hợp 1 + 1 (OR cho 1, nhưng chữ số đúng là 0)."
    }
   ]
  },
  {
   "idx": 31,
   "t": 2881,
   "title_ja": "電子部品・センサー・アクチュエーター",
   "title_vi": "Linh kiện điện tử, cảm biến, cơ cấu chấp hành; timer, FPGA, SoC, chống can thiệp",
   "body": "<table><thead><tr><th>部品</th><th>Chức năng</th></tr></thead><tbody><tr><td><b>ダイオード</b></td><td>Chỉ cho dòng điện chạy một chiều (整流 – chỉnh lưu) (令和4年度秋期 問21)</td></tr><tr><td><b>コンデンサ</b></td><td>Tích điện; chặn dòng một chiều, cho dòng xoay chiều đi qua (令和3年度春期)</td></tr><tr><td><b>MOSトランジスタ</b></td><td>Cấu trúc kim loại – màng oxit – bán dẫn; phần tử cơ bản của mạch tích hợp (令和5年度秋期 問21)</td></tr><tr><td><b>センサー</b></td><td>Đổi đại lượng vật lý (nhiệt độ, gia tốc…) thành tín hiệu điện; LiDAR đo khoảng cách bằng phản xạ tia laser (令和5年度春期 問23)</td></tr><tr><td><b>アクチュエーター</b></td><td>Ngược lại: đổi tín hiệu điện thành chuyển động quay, tịnh tiến… — tiêu biểu là motor (令和4年度秋期 問20・令和6年度秋期 問23)</td></tr><tr><td><b>インバーター</b></td><td>Đổi điện một chiều thành xoay chiều; dùng điều khiển tốc độ motor trong điều hoà, xe điện (令和6年度春期 問20)</td></tr></tbody></table><p>Bẫy kinh điển: lựa chọn <b>đảo mô tả センサー và アクチュエーター</b>. Cách nhớ: センサー là \"giác quan\" (thế giới → điện), アクチュエーター là \"cơ bắp\" (điện → chuyển động).</p><p>Tính toán hệ nhúng: timer đếm theo clock đã <b>分周</b> (chia tần); chu kỳ = 1 ÷ tần số. Đề 令和7年度秋期 問23: clock 16MHz chia 32 → 0.5MHz → mỗi lần đếm 2 µs; đếm từ 150 về 0 → 150 × 2 = 300 µs. D/A変換: điện áp ra = điện áp cho 1 bit × giá trị đầu vào (令和7年度春期 問18). <b>ウォッチドッグタイマー</b>: không được xoá trong thời gian quy định thì coi là bất thường và reset (令和3年度秋期 問21).</p><p><b>FPGA</b>: mạch tích hợp ghi lại được mạch logic bao nhiêu lần cũng được, kể cả sau khi đã gắn lên bo mạch (令和4年度春期 問20・令和5年度秋期 問20); mạch được mô tả bằng ngôn ngữ <b>HDL</b> (令和7年度春期 問20). <b>SoC</b> (System on a Chip): tích hợp hệ thống vốn gồm nhiều chip (CPU, bộ nhớ…) lên <em>một chip</em> (令和3年度春期・令和6年度秋期 問22) — khác với việc đặt nhiều chip vào <em>một package</em> (SiP). <b>耐タンパ性</b>: tính chất khó bị phân tích, sửa đổi trái phép từ bên trong, ví dụ cố tháo chip thì mạch bên trong bị phá, gắn thiết bị đọc tín hiệu thì dữ liệu bị xoá (令和4年度春期 問23・令和6年度秋期 問24). Theo bài giảng, 耐タンパ性 ra 5/10 kỳ (tính cả mảng bảo mật).</p>",
   "key": [
    "<b>センサー</b>: đại lượng vật lý → tín hiệu điện; <b>アクチュエーター</b>: tín hiệu điện → chuyển động; đề hay đảo hai mô tả này.",
    "<b>ダイオード</b> cho dòng chạy một chiều (整流); <b>インバーター</b> đổi điện một chiều thành xoay chiều.",
    "Timer: chu kỳ = 1 ÷ tần số sau <b>分周</b>; 16MHz ÷ 32 = 0.5MHz → 2 µs mỗi lần đếm → 150 lần = 300 µs.",
    "<b>FPGA</b> ghi lại được mạch logic sau khi gắn lên bo mạch, mô tả bằng <b>HDL</b>; <b>SoC</b> là cả hệ thống trên một chip.",
    "<b>耐タンパ性</b> = khó bị phân tích/sửa trái phép (tháo ra thì mạch hỏng, dò tín hiệu thì dữ liệu bị xoá)."
   ],
   "terms": [
    [
     "アクチュエーター",
     "",
     "Cơ cấu chấp hành (actuator)",
     "Đổi tín hiệu điện thành chuyển động như quay, tịnh tiến (ví dụ motor)."
    ],
    [
     "分周",
     "ぶんしゅう",
     "Chia tần",
     "Chia tần số clock đầu vào cho một số nguyên để tạo clock chậm hơn."
    ],
    [
     "ウォッチドッグタイマー",
     "",
     "Watchdog timer",
     "Không được xoá trong thời gian quy định thì coi là bất thường và reset hệ thống."
    ],
    [
     "FPGA",
     "",
     "Mảng cổng lập trình được",
     "Field Programmable Gate Array: ghi lại mạch logic được sau khi gắn lên bo mạch."
    ],
    [
     "SoC",
     "",
     "Hệ thống trên một chip",
     "System on a Chip: tích hợp CPU, bộ nhớ… vốn là nhiều chip lên một chip duy nhất."
    ],
    [
     "耐タンパ性",
     "たいタンパせい",
     "Khả năng chống can thiệp",
     "Khó bị phân tích, sửa đổi trái phép phần bên trong."
    ]
   ],
   "images": [
    {
     "src": "img/s0090.jpg",
     "caption": "Bảng linh kiện: ダイオード, コンデンサ, MOSトランジスタ, センサー (LiDAR), アクチュエーター, インバーター kèm mã đề."
    },
    {
     "src": "img/s0091.jpg",
     "caption": "Tính toán hệ nhúng: timer chia tần (令和7年度秋期 問23 → 300 µs), D/A変換, ウォッチドッグタイマー."
    },
    {
     "src": "img/s0092.jpg",
     "caption": "FPGA, HDL, SoC, 耐タンパ性 và các kỳ đã ra."
    }
   ],
   "traps": [
    "Đảo mô tả センサー và アクチュエーター — bẫy kinh điển.",
    "SoC là tích hợp lên <b>một chip</b>; \"nhiều chip trong một package\" là khái niệm khác (SiP).",
    "Timer: quên chia tần (dùng thẳng 16MHz → 150 × 0.0625 µs ≈ 9.4 µs) hoặc nhân thay vì chia.",
    "インバーター trong câu linh kiện điện là \"một chiều → xoay chiều\"; đừng nhầm với \"xoay chiều → một chiều\" (chỉnh lưu) hay cổng NOT (cũng được gọi là inverter trong mạch logic)."
   ],
   "example": {
    "q": "マイコンのタイマは16MHzのクロックを32分周して動作する。初期値150から0まで150回カウントダウンするのに何マイクロ秒かかるか。",
    "a": "<ol><li>Tần số sau khi chia: 16MHz ÷ 32 = 0.5MHz.</li><li>Chu kỳ một lần đếm: 1 ÷ (0.5 × 10⁶) = 2 × 10⁻⁶ 秒 = 2 µs.</li><li>Từ 150 về 0 là 150 lần đếm → 150 × 2 µs = <b>300 µs</b> (300マイクロ秒).</li></ol>"
   },
   "quiz": [
    {
     "q": "アクチュエータの働きはどれか。",
     "choices": [
      "電流を一方向だけに流す",
      "直流を交流に変換する",
      "温度や加速度を電気信号に変換する",
      "電気信号を回転や直線運動に変換する"
     ],
     "answer": 3,
     "explain": "アクチュエーター = điện → chuyển động (motor là ví dụ tiêu biểu). Lựa chọn 3 là センサー (bẫy đảo mô tả kinh điển); lựa chọn 1 là ダイオード; lựa chọn 2 là インバーター."
    },
    {
     "q": "耐タンパ性を高める仕組みはどれか。",
     "choices": [
      "チップの不正な分解を検知すると内部回路が破壊される",
      "基板への実装後に論理回路を書き換えられる",
      "CPUやメモリを一つのチップに集積する",
      "一定時間内にクリアされないとシステムをリセットする"
     ],
     "answer": 0,
     "explain": "耐タンパ性 là khó bị phân tích, sửa đổi trái phép từ bên trong (令和4年度春期 問23・令和6年度秋期 問24). Các lựa chọn còn lại lần lượt là FPGA, SoC và ウォッチドッグタイマー."
    }
   ]
  },
  {
   "idx": 32,
   "t": 2987,
   "title_ja": "音と画像のデータ量",
   "title_vi": "Dung lượng dữ liệu âm thanh và hình ảnh",
   "body": "<p>Số hoá âm thanh gồm hai bước: <b>標本化</b> (lấy mẫu – đo biên độ sóng âm bao nhiêu lần mỗi giây = <b>サンプリング周波数</b>) và <b>量子化</b> (mỗi lần đo biểu diễn bằng bao nhiêu bit = <b>量子化ビット数</b>). Vì vậy dung lượng là một phép nhân:</p><div class=\"formula\">Âm thanh (ビット) = サンプリング周波数 × 量子化ビット数 × チャンネル数 × 秒数<br>Video (ビット/秒) = 横 × 縦 × 1画素のビット数 × フレーム数/秒</div><p>Ví dụ quen thuộc: CD audio 44.1kHz × 16 bit × 2 kênh (stereo) ≈ 1.41 Mbps. Mono là 1 kênh, stereo là 2 kênh.</p><p><b>標本化定理</b> (định lý lấy mẫu): lấy mẫu với tần số ít nhất gấp đôi tần số cao nhất của tín hiệu gốc thì tái tạo được tín hiệu gốc. Đề 令和7年度秋期 問25: âm thanh đến 20kHz → cần lấy mẫu ≥ 40kHz → <b>chu kỳ</b> lấy mẫu tối đa = 1 ÷ 40,000 = 25 µs. Chú ý đề hỏi <em>chu kỳ</em> chứ không phải tần số: tần số càng cao thì chu kỳ càng ngắn, nên \"tần số tối thiểu 40kHz\" tương ứng \"chu kỳ tối đa 25 µs\".</p><p>Theo bài giảng, lỗi mất điểm nhiều nhất là quy đổi <b>ビット ↔ バイト</b> (8 lần): đề hỏi kバイト thì phải chia 8; băng thông đường truyền thì thường hỏi theo ビット/秒. Cũng đọc kỹ đề quy ước 1kバイト = 1000 hay 1024 バイト.</p>",
   "key": [
    "Âm thanh: <b>サンプリング周波数 × 量子化ビット数</b> × số kênh × số giây (đơn vị bit).",
    "Video không nén: 横 × 縦 × ビット数/画素 × フレーム数/秒 (bit mỗi giây).",
    "<b>標本化定理</b>: lấy mẫu ≥ 2 lần tần số cao nhất; 20kHz → ≥ 40kHz → chu kỳ ≤ 25 µs.",
    "Luôn kiểm tra đơn vị: 1バイト = 8ビット; sai đơn vị là lệch đúng 8 lần, và đề luôn có lựa chọn bẫy lệch 8 lần."
   ],
   "terms": [
    [
     "サンプリング周波数",
     "サンプリングしゅうはすう",
     "Tần số lấy mẫu",
     "Số lần đo tín hiệu trong 1 giây (Hz)."
    ],
    [
     "量子化ビット数",
     "りょうしかビットすう",
     "Số bit lượng tử hoá",
     "Số bit dùng để biểu diễn giá trị của mỗi lần lấy mẫu."
    ],
    [
     "標本化定理",
     "ひょうほんかていり",
     "Định lý lấy mẫu",
     "Lấy mẫu với tần số ít nhất gấp 2 lần tần số cao nhất thì tái tạo được tín hiệu gốc."
    ],
    [
     "フレームレート",
     "",
     "Tốc độ khung hình",
     "Số khung hình mỗi giây (fps) của video."
    ],
    [
     "画素",
     "がそ",
     "Điểm ảnh (pixel)",
     "Đơn vị nhỏ nhất của ảnh; màu 24 bit nghĩa là 3 byte mỗi điểm ảnh."
    ]
   ],
   "images": [
    {
     "src": "img/s0093.jpg",
     "caption": "Công thức dung lượng âm thanh và video; 標本化定理 và đề 令和7年度秋期 問25 (20kHz → chu kỳ tối đa 25 µs)."
    },
    {
     "src": "img/s0094.jpg",
     "caption": "Đề 演習17: (1) âm thanh mono 40kHz, 16 bit trong 1 giây; (2) băng thông video 800×600, 24 bit, 30 fps không nén (令和6年度秋期 問26)."
    },
    {
     "src": "img/s0095.jpg",
     "caption": "Lời giải 演習17: 80kバイト; 345,600,000 ビット/秒 ≈ 350Mビット/秒; nhầm bit/byte là nguyên nhân mất điểm nhiều nhất."
    }
   ],
   "traps": [
    "Quên chia 8: 640,000 ビット không phải 640kバイト; đúng là 80kバイト.",
    "Video: chia 8 khi đề hỏi ビット/秒 → ra khoảng 43.2M rồi chọn nhầm lựa chọn lệch 8 lần.",
    "Đề hỏi chu kỳ (周期) mà trả lời bằng tần số, hoặc dùng 20kHz thay vì 40kHz → 50 µs (sai)."
   ],
   "example": {
    "q": "⑴ 40kHz、16ビットのモノラル音声1秒分は何kバイトか。1kバイトを1,000バイトとする。⑵ 800×600画素、24ビットカラー、毎秒30フレームの動画を無圧縮で配信するために必要な伝送速度を求めよ。",
    "a": "<p><b>(1)</b></p><div class=\"formula\">40,000 回/秒 × 16 ビット × 1 チャンネル × 1 秒 = 640,000 ビット<br>640,000 ÷ 8 = 80,000 バイト = <b>80kバイト</b></div><p><b>(2)</b></p><div class=\"formula\">1 khung = 800 × 600 = 480,000 画素 × 24 ビット = 11,520,000 ビット<br>× 30 フレーム/秒 = 345,600,000 ビット/秒 ≈ <b>350Mビット/秒</b></div><p>Băng thông tính bằng ビット/秒 nên không chia 8. Nếu chia nhầm sẽ ra khoảng 43.2M — lựa chọn bẫy lệch 8 lần.</p>"
   },
   "quiz": [
    {
     "q": "50kHz、16ビットで標本化・量子化したステレオ音声を10秒間、無圧縮で記録する。データ量は何kバイトか。1kバイトは1,000バイトとする。",
     "choices": [
      "200kバイト",
      "1,000kバイト",
      "2,000kバイト",
      "16,000kバイト"
     ],
     "answer": 2,
     "explain": "50,000 × 16 × 2 × 10 = 16,000,000 ビット ÷ 8 = 2,000,000 バイト = 2,000kバイト. 16,000k là quên chia 8; 1,000k là quên nhân 2 kênh; 200k là quên nhân 10 giây."
    },
    {
     "q": "標本化定理から、最高周波数20kHzの音声に必要な標本化周波数を40kHz以上とする。標本化周期の上限はどれか。",
     "choices": [
      "25マイクロ秒",
      "50マイクロ秒",
      "20マイクロ秒",
      "40マイクロ秒"
     ],
     "answer": 0,
     "explain": "Cần lấy mẫu ít nhất 2 × 20kHz = 40kHz → chu kỳ tối đa 1 ÷ 40,000 = 25 µs (令和7年度秋期 問25). 50 µs là dùng 20kHz, quên nhân 2."
    }
   ]
  },
  {
   "idx": 33,
   "t": 3082,
   "title_ja": "UI とマルチメディアの用語",
   "title_vi": "Thuật ngữ UI và đa phương tiện",
   "body": "<p>Đánh giá khả năng sử dụng (ユーザビリティ評価) chia làm hai nhóm, và đề hay hỏi ghép cặp:</p><ul><li><b>思考発話法</b> (think-aloud): mời <em>người dùng thật</em> vừa thao tác vừa nói ra những gì đang nghĩ (\"nút này để làm gì nhỉ?…\"), người quan sát ghi lại chỗ vướng (令和4年度春期 問24・令和7年度春期 問22). → Có người dùng tham gia.</li><li><b>ヒューリスティック評価</b>: <em>chuyên gia</em> dựa vào kinh nghiệm và các nguyên tắc (heuristics) để đánh giá giao diện; người dùng không tham gia.</li></ul><p>Theo bài giảng, câu ghép cặp này đã ra 2 lần với lời văn giống hệt. Tiếp theo là tên thành phần màn hình và định dạng ảnh:</p><table><thead><tr><th>用語</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><b>ハンバーガーメニュー</b></td><td>Biểu tượng ba gạch ngang, bấm vào thì menu hiện ra (令和7年度秋期 問24)</td></tr><tr><td><b>カルーセル</b></td><td>Trong một vùng hiển thị cố định, lần lượt chuyển ngang các ảnh/nội dung (令和6年度秋期 問25)</td></tr><tr><td><b>SVG</b></td><td>Định dạng ảnh mô tả hình vẽ bằng XML (ảnh vector, phóng to không vỡ) (令和3年度春期・令和7年度春期 問23)</td></tr><tr><td><b>レイトレーシング</b></td><td>Kỹ thuật CG lần theo tia sáng từ điểm nhìn, tính cả phản xạ và xuyên thấu để vẽ ảnh chân thực (令和4年度春期 問25)</td></tr></tbody></table><p>Với kỹ sư web, đây đều là thứ quen thuộc: ハンバーガーメニュー trên giao diện mobile, slider ở trang chủ, icon SVG nhúng trong HTML. Điểm cần luyện là nhận ra chúng qua <em>mô tả tiếng Nhật</em> trong đề.</p>",
   "key": [
    "<b>思考発話法</b>: người dùng vừa thao tác vừa nói ra suy nghĩ (có người dùng tham gia).",
    "<b>ヒューリスティック評価</b>: chuyên gia đánh giá theo kinh nghiệm và nguyên tắc (không có người dùng).",
    "<b>ハンバーガーメニュー</b> là icon ba gạch; <b>カルーセル</b> là chuyển ngang nội dung trong một vùng cố định.",
    "<b>SVG</b> là ảnh vector mô tả bằng XML; <b>レイトレーシング</b> vẽ CG bằng cách lần theo tia sáng."
   ],
   "terms": [
    [
     "思考発話法",
     "しこうはつわほう",
     "Phương pháp nói to suy nghĩ (think-aloud)",
     "Người dùng vừa thao tác vừa nói ra suy nghĩ để tìm vấn đề khả dụng."
    ],
    [
     "ヒューリスティック評価",
     "ヒューリスティックひょうか",
     "Đánh giá heuristic",
     "Chuyên gia đánh giá giao diện theo kinh nghiệm, nguyên tắc; không cần người dùng."
    ],
    [
     "カルーセル",
     "",
     "Carousel",
     "Chuyển lần lượt ảnh/nội dung theo chiều ngang trong một vùng hiển thị cố định."
    ],
    [
     "SVG",
     "",
     "Đồ hoạ vector co giãn",
     "Scalable Vector Graphics: định dạng ảnh mô tả hình vẽ bằng XML."
    ],
    [
     "レイトレーシング",
     "",
     "Dò tia (ray tracing)",
     "Lần theo tia sáng từ điểm nhìn, tính phản xạ, xuyên thấu để vẽ ảnh CG."
    ]
   ],
   "images": [
    {
     "src": "img/s0096.jpg",
     "caption": "Bảng thuật ngữ UI và đa phương tiện: ヒューリスティック評価, 思考発話法, ハンバーガーメニュー, カルーセル, SVG, レイトレーシング."
    }
   ],
   "traps": [
    "Đảo hai phương pháp: \"chuyên gia đánh giá theo kinh nghiệm\" là ヒューリスティック評価; \"người dùng nói ra suy nghĩ khi thao tác\" là 思考発話法.",
    "SVG là ảnh vector dạng XML, không phải định dạng ảnh bitmap nén như JPEG hay PNG."
   ],
   "example": null,
   "quiz": [
    {
     "q": "利用者に操作中の考えを声に出してもらい、使い勝手の問題点を調べる方法はどれか。",
     "choices": [
      "ヒューリスティック評価",
      "思考発話法",
      "カードソート",
      "A/Bテスト"
     ],
     "answer": 1,
     "explain": "思考発話法 có người dùng tham gia (令和4年度春期 問24・令和7年度春期 問22). ヒューリスティック評価 do chuyên gia thực hiện, không có người dùng; カードソート là cho người dùng phân nhóm thẻ để thiết kế cấu trúc thông tin; A/Bテスト so sánh hai phương án bằng số liệu thực tế."
    },
    {
     "q": "図形をXMLで記述する画像形式はどれか。",
     "choices": [
      "JPEG",
      "PNG",
      "GIF",
      "SVG"
     ],
     "answer": 3,
     "explain": "SVG (Scalable Vector Graphics) mô tả hình bằng XML nên phóng to không vỡ (令和3年度春期・令和7年度春期 問23). JPEG, PNG, GIF đều là ảnh bitmap."
    }
   ]
  }
 ]
});
