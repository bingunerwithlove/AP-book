BOOK.add({
 "id": "ch01",
 "num": 1,
 "title_ja": "基礎理論とアルゴリズム",
 "title_vi": "Lý thuyết cơ sở và thuật toán",
 "intro": "<p>Chương 1 phủ cụm <b>基礎理論</b> mở đầu 午前 (thường gom ở khoảng 問1〜問4) và phần <b>データ構造とアルゴリズム</b> ngay sau đó: biểu diễn số và phép toán bit, logic và カルノー図, xác suất – thống kê, 待ち行列 M/M/1, phát hiện / sửa lỗi, AI・機械学習, rồi stack / queue, cây, băm, sắp xếp, đệ quy và 逆ポーランド記法. Theo thống kê 10 kỳ của giảng viên, AI・機械学習 xuất hiện ở 7/10 kỳ, 待ち行列 5/10, 誤り検出・訂正 4/10, 2進数・ビット演算 và 論理式・カルノー図 mỗi loại 3/10; 整列（ソート） cũng ra 5/10 kỳ. Câu tính toán nhiều nhưng dạng hỏi cố định, và không ít câu được dùng lại gần như nguyên văn (ví dụ カルノー図: 令和4年度秋期 問2 và 令和7年度秋期 問1). Ở 午後, phần thuật toán là nền cho câu 問3 プログラミング — AVL木 từng là chủ đề của 令和5年度秋期 午後 問3.</p>",
 "sections": [
  {
   "idx": 2,
   "t": 160,
   "title_ja": "第1章 基礎理論とアルゴリズム｜数の表し方と論理演算",
   "title_vi": "Biểu diễn số: nhị phân, thập lục phân và số bù 2",
   "body": "<p>Mở đầu 午前 luôn là cụm <b>基礎理論</b> (gom ở khoảng 問1〜問4): biểu diễn số, logic, xác suất và AI. Trong 10 kỳ: AI・機械学習 ra 7 kỳ, 待ち行列 M/M/1 5 kỳ, 誤り検出・訂正 4 kỳ, 2進数・ビット演算 và 論理式・カルノー図 mỗi loại 3 kỳ. Nhiều câu phải tính, nhưng kiểu hỏi lặp lại — thuộc “khuôn giải” là lấy điểm.</p><p><b>2進数 ↔ 16進数:</b> 4 bit nhị phân ứng đúng 1 chữ số hex (0〜9, rồi A = 10 … F = 15), nên chỉ việc cắt từng nhóm 4 bit từ phải sang. Ví dụ 200 = 128 + 64 + 8 = <code>1100 1000</code> → <code>1100</code> = 12 = C, <code>1000</code> = 8 → <b>C8</b> (kiểm tra: 12 × 16 + 8 = 200). n bit biểu diễn được <b>2ⁿ</b> giá trị: 8 bit → 256 giá trị, tức 0〜255 nếu là số không dấu.</p><p><b>Số âm dùng 2の補数:</b> đảo toàn bộ bit rồi cộng 1.</p><div class=\"formula\">+5 = 0000 0101 → đảo bit: 1111 1010 → +1: 1111 1011 = −5<br>Kiểm tra: 0000 0101 + 1111 1011 = 1 0000 0000 → bỏ bit tràn → 0000 0000</div><p>Vì sao máy tính chọn cách này? Vì x + (−x) ra đúng 0 sau khi bỏ bit tràn, nên phép trừ chỉ là “cộng với số bù 2” — dùng chung một mạch cộng. Với 8 bit, phạm vi là <b>−128〜+127</b> (phía âm nhiều hơn 1 giá trị); bit đầu (MSB) bằng 1 nghĩa là số âm.</p><p><b>Đề hỏi thế nào:</b> 令和3年度秋期 午前 問8 hỏi khi cộng hai số thì trường hợp nào chắc chắn không tràn (オーバーフロー). Đáp án: <b>khi hai số khác dấu</b>. Cộng một số dương với một số âm thì kết quả nằm giữa hai số đó, trị tuyệt đối không thể vượt số hạng lớn hơn, nên không ra khỏi phạm vi. Tràn chỉ có thể xảy ra khi hai số cùng dấu, ví dụ 100 + 50 = 150 &gt; +127.</p>",
   "key": [
    "4 bit của <b>2進数</b> ứng đúng 1 chữ số <b>16進数</b>: 200 = 1100 1000 = C8; A = 10, F = 15.",
    "n bit biểu diễn được 2ⁿ giá trị; 8 bit không dấu là 0〜255 (256 giá trị).",
    "<b>2の補数</b> = đảo toàn bộ bit rồi +1; 8 bit biểu diễn −128〜+127, bit đầu bằng 1 là số âm.",
    "Cộng hai số <b>khác dấu</b> thì không bao giờ <b>オーバーフロー</b>; chỉ cộng hai số cùng dấu mới có nguy cơ tràn (令和3年度秋期 午前 問8)."
   ],
   "terms": [
    [
     "2進数",
     "にしんすう",
     "Hệ nhị phân",
     "Biểu diễn số chỉ bằng 0 và 1; mỗi chữ số là 1 bit."
    ],
    [
     "16進数",
     "じゅうろくしんすう",
     "Hệ thập lục phân",
     "Chữ số 0〜9 và A(10)〜F(15); 1 chữ số = 4 bit."
    ],
    [
     "2の補数",
     "にのほすう",
     "Số bù 2",
     "Đảo toàn bộ bit rồi cộng 1; cách biểu diễn số âm chuẩn trong máy tính."
    ],
    [
     "符号ビット",
     "ふごうビット",
     "Bit dấu",
     "Bit đầu tiên (MSB); 1 là số âm, 0 là số không âm."
    ],
    [
     "オーバーフロー",
     "",
     "Tràn số",
     "Kết quả phép tính vượt ra ngoài phạm vi biểu diễn được."
    ]
   ],
   "images": [
    {
     "src": "img/s0007.jpg",
     "caption": "Các chủ đề 基礎理論 và số kỳ xuất hiện trong 10 kỳ, kèm kiểu câu hỏi điển hình của từng chủ đề."
    },
    {
     "src": "img/s0008.jpg",
     "caption": "Bảng đối chiếu 10進・2進・16進: mỗi nhóm 4 bit ứng 1 chữ số hex (200 = 1100 1000 = C8)."
    },
    {
     "src": "img/s0009.jpg",
     "caption": "Cách lập số bù 2 của −5, phạm vi 8 bit −128〜+127 và câu 令和3年度秋期 午前 問8 về tràn số."
    }
   ],
   "traps": [
    "Phạm vi 8 bit 2の補数 là <b>−128〜+127</b>, không phải −127〜+127 (đó là phạm vi của 1の補数 hay dạng dấu + trị tuyệt đối, vốn có cả +0 và −0).",
    "Chỉ đảo bit mà quên +1 là ra <b>1の補数</b>, không phải 2の補数.",
    "Phương án “hai số cùng dấu thì không tràn” là bẫy ngược: chính trường hợp cùng dấu mới có thể tràn."
   ],
   "example": {
    "q": "⑴ 8ビットの2の補数で表した 1110 0111 を10進数で表せ。⑵ 同じ形式で100と50を加算したとき、どのような結果になるか。理由も述べよ。",
    "a": "<p><b>(a)</b> Bit đầu là 1 → số âm. Lấy độ lớn bằng cách lập bù 2 thêm một lần: đảo bit → <code>0001 1000</code>, +1 → <code>0001 1001</code> = 16 + 8 + 1 = 25. Vậy giá trị là <b>−25</b>. Kiểm tra nhanh: đọc như số không dấu thì <code>1110 0111</code> = 231, và 231 − 256 = −25 ✓.</p><p><b>(b)</b> 100 = <code>0110 0100</code>, 50 = <code>0011 0010</code>. Cộng: <code>1001 0110</code>. Bit đầu thành 1 nên máy hiểu là số âm: 150 − 256 = <b>−106</b>. Kết quả đúng là 150, vượt +127 → <b>オーバーフロー</b>. Đúng là trường hợp hai số cùng dấu (cùng dương).</p>"
   },
   "quiz": [
    {
     "q": "8ビットの2の補数で表現できる整数の範囲はどれか。",
     "choices": [
      "−128〜+127",
      "−127〜+127",
      "−127〜+128",
      "0〜255"
     ],
     "answer": 0,
     "explain": "8 bit có 2⁸ = 256 mẫu: 128 mẫu cho −128〜−1 và 128 mẫu cho 0〜+127. −127〜+127 là phạm vi của 1の補数 (có hai số 0), còn 0〜255 là số không dấu."
    },
    {
     "q": "同じビット数の2の補数で表した整数同士を加算するとき、オーバーフローが起こらないことが保証されるのはどの場合か。",
     "choices": [
      "両方とも正の数",
      "両方とも負の数",
      "絶対値が等しい二つの数",
      "正の数と負の数"
     ],
     "answer": 3,
     "explain": "Dương + âm thì kết quả nằm giữa hai số hạng nên luôn trong phạm vi (令和3年度秋期 午前 問8). “Trị tuyệt đối bằng nhau” là bẫy: +64 + 64 = 128 vẫn tràn với 8 bit; chỉ khi khác dấu như +64 + (−64) = 0 mới chắc chắn an toàn."
    }
   ]
  },
  {
   "idx": 3,
   "t": 256,
   "title_ja": "シフト演算：左に1ビットずらすと2倍",
   "title_vi": "Phép dịch bit, mặt nạ AND/OR/XOR và sai số của số dấu phẩy động",
   "body": "<p><b>シフト演算:</b> dịch trái 1 bit = nhân 2, dịch phải 1 bit = chia 2 (bỏ phần dư). Nhờ vậy phép nhân với hằng số tách được thành dịch + cộng — đúng kiểu compiler tối ưu mã:</p><div class=\"formula\">x × 10 = (x &lt;&lt; 3) + (x &lt;&lt; 1) = 8x + 2x</div><p>Đề hay đưa ra các tổ hợp dịch bit và hỏi tổ hợp nào bằng x × 10. <b>論理シフト</b> luôn chèn 0 vào chỗ trống; <b>算術シフト</b> giữ nguyên bit dấu, nên khi dịch phải một số âm thì chèn 1 vào đầu: −8 = <code>1111 1000</code> → dịch phải số học 1 bit → <code>1111 1100</code> = −4.</p><p><b>Phép toán bit có “công dụng” cố định</b> — giống thao tác flag hay permission trong code:</p><table><thead><tr><th>Phép</th><th>Công dụng</th><th>1011 0110 với mặt nạ 0000 1111</th></tr></thead><tbody><tr><td>AND</td><td>Chỉ giữ lại bit ở vị trí mặt nạ = 1 (lấy bit ra, マスク)</td><td>0000 0110</td></tr><tr><td>OR</td><td>Ép bit ở vị trí mặt nạ = 1 thành 1 (bật bit)</td><td>1011 1111</td></tr><tr><td>XOR</td><td>Đảo bit ở vị trí mặt nạ = 1</td><td>1011 1001</td></tr></tbody></table><p>令和5年度春期 午前 問1: với n từ 0 đến 255, biểu thức trả về “số kế tiếp” (sau 255 quay về 0) là <b>(n + 1) AND 255</b>. Lý do: 256 = <code>1 0000 0000</code> chỉ có bit thứ 9 bằng 1; AND với 255 = <code>1111 1111</code> giữ đúng 8 bit thấp nên ra 0 — cùng nguyên lý với địa chỉ IP AND subnet mask để lấy địa chỉ mạng.</p><p><b>浮動小数点数</b> biểu diễn số thực dạng 仮数 × 2の指数乗 với số chữ số hữu hạn, nên sinh 4 loại sai số: <b>丸め誤差</b> (cắt bỏ, làm tròn lên hoặc làm tròn 四捨五入 cho vừa số chữ số), <b>打切り誤差</b> (dừng giữa chừng một phép tính vô hạn), <b>情報落ち</b> (cộng/trừ số trị tuyệt đối rất lớn với số rất nhỏ → số nhỏ bị “nuốt”) và <b>桁落ち</b> (trừ hai số gần bằng nhau → mất chữ số có nghĩa; ví dụ 1.2345678 − 1.2345601 = 0.0000077 chỉ còn 2 chữ số có nghĩa). Đề hay hỏi nhất là 情報落ち và 桁落ち: nhớ theo cặp “tên – tình huống”.</p>",
   "key": [
    "Dịch trái n bit = × 2ⁿ, dịch phải n bit = ÷ 2ⁿ (bỏ dư); x × 10 = (x &lt;&lt; 3) + (x &lt;&lt; 1).",
    "<b>算術シフト</b> giữ bit dấu (dịch phải số âm thì chèn 1), còn <b>論理シフト</b> luôn chèn 0.",
    "AND để lấy bit ra (マスク), OR để bật bit thành 1, XOR để đảo bit; (n + 1) AND 255 làm 255 quay về 0 (令和5年度春期 午前 問1).",
    "<b>情報落ち</b> là số lớn + số rất nhỏ làm số nhỏ biến mất; <b>桁落ち</b> là trừ hai số gần bằng nhau làm mất chữ số có nghĩa.",
    "Chống 情報落ち bằng cách cộng các số có trị tuyệt đối nhỏ trước."
   ],
   "terms": [
    [
     "算術シフト",
     "さんじゅつシフト",
     "Dịch số học",
     "Giữ nguyên bit dấu; dịch phải số âm thì chèn 1 vào bit đầu."
    ],
    [
     "論理シフト",
     "ろんりシフト",
     "Dịch logic",
     "Luôn chèn 0 vào chỗ trống, coi dữ liệu là dãy bit không dấu."
    ],
    [
     "浮動小数点数",
     "ふどうしょうすうてんすう",
     "Số dấu phẩy động",
     "Biểu diễn số thực dạng 仮数 × 2^指数 với số chữ số hữu hạn."
    ],
    [
     "打切り誤差",
     "うちきりごさ",
     "Sai số cắt cụt",
     "Sinh ra khi dừng giữa chừng một phép tính lặp/vô hạn."
    ],
    [
     "情報落ち",
     "じょうほうおち",
     "Mất thông tin (số nhỏ bị nuốt)",
     "Cộng/trừ số trị tuyệt đối rất lớn với số rất nhỏ, số nhỏ không được phản ánh vào kết quả."
    ],
    [
     "桁落ち",
     "けたおち",
     "Mất chữ số có nghĩa",
     "Trừ hai số gần bằng nhau làm số chữ số có nghĩa giảm mạnh."
    ]
   ],
   "images": [
    {
     "src": "img/s0010.jpg",
     "caption": "Quy tắc dịch bit: trái 1 bit = × 2, phải 1 bit = ÷ 2; x × 10 = 8x + 2x; 算術シフト giữ bit dấu."
    },
    {
     "src": "img/s0011.jpg",
     "caption": "Công dụng của AND (lấy bit), OR (bật bit), XOR (đảo bit) và câu 令和5年度春期 午前 問1: (n + 1) AND 255."
    },
    {
     "src": "img/s0012.jpg",
     "caption": "Bảng 4 loại sai số của 浮動小数点数: 丸め誤差, 打切り誤差, 情報落ち, 桁落ち và tình huống phát sinh."
    }
   ],
   "traps": [
    "Dịch phải bỏ phần dư: 7 dịch phải 1 bit = 3, không phải 3.5.",
    "Dịch phải số âm bằng 論理シフト làm mất dấu (−8 = 1111 1000 thành 0111 1100 = 124) — muốn chia 2 số có dấu phải dùng 算術シフト.",
    "Đề hay tráo tên: 情報落ち gắn với <b>cộng</b> số lớn + số rất nhỏ, 桁落ち gắn với <b>trừ</b> hai số gần bằng nhau.",
    "打切り誤差 (dừng phép tính vô hạn giữa chừng) khác 丸め誤差 (làm tròn cho vừa số chữ số)."
   ],
   "example": {
    "q": "⑴ x＝19（符号なし8ビットの0001 0011）とする。xを左に3ビットずらした値と1ビットずらした値の和を求め、10xと比較せよ。⑵ n＝37、255のそれぞれについて、(n＋1) AND 255 の値を求めよ。",
    "a": "<p><b>(1)</b> x &lt;&lt; 3 = <code>1001 1000</code> = 152 (= 19 × 8); x &lt;&lt; 1 = <code>0010 0110</code> = 38 (= 19 × 2). Tổng 152 + 38 = <b>190</b> = 19 × 10 ✓.</p><p><b>(2)</b> n = 37: 38 = <code>0010 0110</code>, AND <code>1111 1111</code> giữ nguyên → <b>38</b>. n = 255: 256 = <code>1 0000 0000</code>, 8 bit thấp toàn 0 → AND 255 → <b>0</b>. Đúng hành vi “số kế tiếp, sau 255 quay về 0”, giống một bộ đếm 8 bit bị tràn.</p>"
   },
   "quiz": [
    {
     "q": "整数nは0以上255以下である。nが255未満ならn＋1、255なら0を返す式はどれか。ANDとORはビットごとの演算とする。",
     "choices": [
      "(n + 1) OR 255",
      "(n + 1) AND 255",
      "(n + 1) AND 256",
      "(n AND 255) + 1"
     ],
     "answer": 1,
     "explain": "(n + 1) AND 255 giữ 8 bit thấp: n = 255 → 256 = 1 0000 0000 → 0 (令和5年度春期 午前 問1). (n + 1) OR 255 luôn ≥ 255; (n + 1) AND 256 chỉ giữ bit thứ 9 nên ra 0 với n &lt; 255 và ra 256 khi n = 255; (n AND 255) + 1 với n = 255 cho 256 chứ không phải 0."
    },
    {
     "q": "浮動小数点演算で、値の近い同符号の二数を減算すると有効桁数が大幅に減る現象はどれか。",
     "choices": [
      "情報落ち",
      "丸め誤差",
      "打切り誤差",
      "桁落ち"
     ],
     "answer": 3,
     "explain": "Trừ hai số gần bằng nhau → 桁落ち. 情報落ち là bẫy kinh điển: nó xảy ra khi cộng/trừ số rất lớn với số rất nhỏ (số nhỏ bị bỏ qua), không phải khi trừ hai số gần bằng nhau."
    }
   ]
  },
  {
   "idx": 4,
   "t": 348,
   "title_ja": "演習1",
   "title_vi": "Bài tập 1 (hex, số bù 2, chống 情報落ち); bảng chân trị và định luật De Morgan",
   "body": "<p><b>演習1</b> ôn lại ba kỹ năng (đề và lời giải đầy đủ ở phần bài tập bên dưới): đổi hex sang thập phân, lập số bù 2 của số âm, và một câu tư duy về 情報落ち. Câu đáng nhớ nhất là (3): cộng 0.0000001 vào 1.0 suốt 1000万 lần thì lần nào cũng là “số lớn + số rất nhỏ” — đúng tình huống 情報落ち, phần nhỏ có thể bị làm tròn mất ở từng bước và sai số tích luỹ dần. Cách chữa: cộng các số nhỏ với nhau trước cho “đủ lớn”, rồi mới cộng vào 1.0. <b>Chỉ đổi thứ tự cộng mà kết quả đã khác</b> — điều không bao giờ xảy ra khi làm toán trên giấy.</p><p><b>論理演算</b> (真 = 1, 偽 = 0):</p><table><thead><tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th><th>A XOR B</th><th>NOT A</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr></tbody></table><p>AND bằng 1 chỉ khi cả hai là 1; OR bằng 1 nếu ít nhất một bên là 1; XOR bằng 1 chỉ khi hai bên <b>khác nhau</b> — OR và XOR chỉ khác nhau ở dòng (1, 1).</p><p><b>ド・モルガンの法則</b>: “đưa NOT vào trong ngoặc thì AND và OR đổi chỗ cho nhau”.</p><div class=\"formula\">NOT (A AND B) = (NOT A) OR (NOT B)<br>NOT (A OR B) = (NOT A) AND (NOT B)</div><p>Dân lập trình dùng nó hằng ngày: <code>!(isAdmin &amp;&amp; isActive)</code> tương đương <code>!isAdmin || !isActive</code>. Trong đề, De Morgan là công cụ biến đổi một biểu thức logic về đúng dạng của một phương án, hoặc để đọc mạch NAND/NOR.</p>",
   "key": [
    "16進 → 10進: nhân từng chữ số với lũy thừa của 16; 3A = 3 × 16 + 10 = 58.",
    "−20 ở dạng 8 bit 2の補数 là 1110 1100 (kiểm tra: 256 − 20 = 236 = 1110 1100).",
    "Chống <b>情報落ち</b>: cộng các số nhỏ với nhau trước rồi mới cộng vào số lớn — thứ tự cộng làm thay đổi kết quả.",
    "<b>XOR</b> bằng 1 khi hai đầu vào khác nhau; AND bằng 1 khi cả hai là 1; OR bằng 1 khi ít nhất một bên là 1.",
    "<b>ド・モルガンの法則</b>: NOT (A AND B) = (NOT A) OR (NOT B) và NOT (A OR B) = (NOT A) AND (NOT B)."
   ],
   "terms": [
    [
     "真理値表",
     "しんりちひょう",
     "Bảng chân trị",
     "Liệt kê đầu ra của biểu thức logic cho mọi tổ hợp đầu vào."
    ],
    [
     "論理積（AND）",
     "ろんりせき",
     "Phép AND (hội)",
     "Bằng 1 chỉ khi mọi đầu vào đều là 1."
    ],
    [
     "論理和（OR）",
     "ろんりわ",
     "Phép OR (tuyển)",
     "Bằng 1 nếu ít nhất một đầu vào là 1."
    ],
    [
     "排他的論理和（XOR）",
     "はいたてきろんりわ",
     "Phép XOR (tuyển loại trừ)",
     "Bằng 1 chỉ khi hai đầu vào khác nhau."
    ],
    [
     "否定（NOT）",
     "ひてい",
     "Phép phủ định",
     "Đảo 0 thành 1 và 1 thành 0."
    ],
    [
     "ド・モルガンの法則",
     "ド・モルガンのほうそく",
     "Định luật De Morgan",
     "Đưa NOT vào trong ngoặc thì AND đổi thành OR và ngược lại."
    ]
   ],
   "images": [
    {
     "src": "img/s0013.jpg",
     "caption": "Đề 演習1: đổi 3A sang hệ 10, biểu diễn −20 bằng 8 bit 2の補数, cách giảm 情報落ち khi cộng 1000万 lần."
    },
    {
     "src": "img/s0014.jpg",
     "caption": "Đáp án 演習1: 3A = 58; −20 = 1110 1100; cộng các số 0.0000001 với nhau trước rồi mới cộng vào 1.0."
    },
    {
     "src": "img/s0015.jpg",
     "caption": "Bảng chân trị AND / OR / XOR / NOT và định luật De Morgan."
    }
   ],
   "traps": [
    "Lập bù 2 mà quên +1: được 1110 1011 — nếu đọc theo 2の補数 thì đó là −21, không phải −20.",
    "Đưa NOT vào trong mà quên đổi toán tử: NOT (A AND B) ≠ (NOT A) AND (NOT B).",
    "Nhầm XOR với OR: hai phép chỉ khác nhau khi cả hai đầu vào bằng 1 (OR = 1, XOR = 0)."
   ],
   "example": {
    "q": "⑴ 16進数3Aを10進数で表せ。⑵ −20を8ビットの2の補数で表せ。⑶ 1.0に0.0000001を1,000万回加えるとき、情報落ちを抑える加算方法を述べよ。",
    "a": "<p><b>(1)</b> Chữ số hàng 16¹ là 3, hàng 16⁰ là A = 10: 3A = 3 × 16 + 10 = <b>58</b>.</p><p><b>(2)</b> 20 = 16 + 4 = <code>0001 0100</code> → đảo bit <code>1110 1011</code> → +1 → <b><code>1110 1100</code></b>. Kiểm tra: <code>1110 1100</code> = 236 = 256 − 20 ✓. Mẹo: số âm −k ở 8 bit chính là 256 − k viết ra nhị phân.</p><p><b>(3)</b> Cộng từng 0.0000001 vào 1.0 thì bước nào cũng là “số lớn + số rất nhỏ” → 情報落ち. Hình dung một máy chỉ giữ 7 chữ số có nghĩa: 1.000000 + 0.0000001 = 1.0000001 cần 8 chữ số → bị làm tròn về 1.000000; cộng 1000万 lần vẫn là 1.0 thay vì 2.0. Cách làm đúng: <b>cộng 1000万 số 0.0000001 với nhau trước</b> (tổng lớn dần đến 1.0), <b>rồi mới cộng vào 1.0</b> → 2.0.</p>"
   },
   "quiz": [
    {
     "q": "NOT (A OR B) と等価な論理式はどれか。",
     "choices": [
      "(NOT A) AND (NOT B)",
      "(NOT A) OR (NOT B)",
      "NOT (A AND B)",
      "A AND B"
     ],
     "answer": 0,
     "explain": "De Morgan: đưa NOT vào trong thì OR đổi thành AND → (NOT A) AND (NOT B). Phương án (NOT A) OR (NOT B) là bẫy “quên đổi toán tử”; nó bằng NOT (A AND B) chứ không phải NOT (A OR B)."
    },
    {
     "q": "8ビットの2の補数で表された 1111 0110 の10進数での値はどれか。",
     "choices": [
      "−9",
      "246",
      "−118",
      "−10"
     ],
     "answer": 3,
     "explain": "Đảo bit → 0000 1001, +1 → 0000 1010 = 10, nên giá trị là −10 (kiểm tra: 246 − 256 = −10). −9 là kết quả nếu quên +1 (đọc theo 1の補数), 246 là đọc như số không dấu, −118 là đọc theo kiểu bit dấu + trị tuyệt đối."
    }
   ]
  },
  {
   "idx": 5,
   "t": 430,
   "title_ja": "カルノー図で論理式をまとめる",
   "title_vi": "Rút gọn biểu thức logic bằng bìa Karnaugh (カルノー図) và mạch đa số",
   "body": "<p><b>カルノー図</b> là bảng 2 chiều giúp rút gọn biểu thức logic bằng mắt thay vì biến đổi đại số. Hàng và cột ghi tổ hợp giá trị của các biến theo thứ tự <b>00, 01, 11, 10</b> (mã Gray: hai ô kề nhau chỉ khác đúng 1 bit); ô nào biểu thức bằng 1 thì ghi 1.</p><ol><li>Gom các ô 1 thành hình chữ nhật gồm <b>1, 2, 4 hoặc 8 ô</b>, càng lớn càng tốt; mép trái – phải, trên – dưới được coi là liền nhau.</li><li>Trong mỗi nhóm, biến nào đổi giá trị thì bỏ, chỉ giữ biến không đổi → được một tích (AND).</li><li>OR các tích lại.</li></ol><p>Vì sao bỏ được? Hai ô kề nhau chỉ khác một biến X, mà P·X + P·¬X = P — biến X “triệt tiêu”. Nhóm 2 ô bỏ được 1 biến, 4 ô bỏ 2 biến, 8 ô bỏ 3 biến.</p><p><b>Ví dụ trên slide</b> (hàng AB, cột CD): cột CD = 11 có 1 ở cả 4 hàng → A, B thay đổi, còn C = 1 và D = 1 cố định → <b>C·D</b>. Ở hàng AB = 11 còn hai ô CD = 00 và 01 → A = 1, B = 1, C = 0, D thay đổi → <b>A·B·¬C</b>. Kết quả:</p><div class=\"formula\">F = C·D + A·B·¬C</div><p><b>Đề hỏi thế nào:</b> cho bìa Karnaugh và hỏi biểu thức nào tương đương. Câu này ra ở 令和4年度秋期 問2 và 令和7年度秋期 問1 với văn bản gần như y hệt — ví dụ điển hình của việc tái sử dụng 過去問. Một dạng gần gũi khác là mạch đa số 3 đầu vào (演習2 bên dưới), từng ra ở 令和5年度秋期 午前 問23.</p>",
   "key": [
    "<b>カルノー図</b> xếp biến theo thứ tự 00, 01, 11, 10 để hai ô kề nhau chỉ khác 1 bit.",
    "Gom ô 1 thành hình chữ nhật 1/2/4/8 ô (mép được nối vòng), giữ biến không đổi trong nhóm, rồi OR các nhóm lại.",
    "Ví dụ trên slide: cột CD = 11 cho C·D, hai ô ở hàng AB = 11 cho A·B·¬C, nên F = C·D + A·B·¬C.",
    "<b>多数決回路</b> 3 đầu vào cho đầu ra 1 ở 4 tổ hợp và F = A·B + B·C + C·A (令和5年度秋期 午前 問23).",
    "Câu カルノー図 gần như trùng văn bản ở 令和4年度秋期 問2 và 令和7年度秋期 問1."
   ],
   "terms": [
    [
     "カルノー図",
     "カルノーず",
     "Bìa Karnaugh",
     "Bảng 2 chiều để gom các ô 1 và rút gọn biểu thức logic."
    ],
    [
     "グレイコード",
     "",
     "Mã Gray",
     "Thứ tự 00, 01, 11, 10: hai giá trị kề nhau chỉ khác 1 bit."
    ],
    [
     "論理式",
     "ろんりしき",
     "Biểu thức logic",
     "Biểu thức kết hợp các biến bằng AND, OR, NOT."
    ],
    [
     "多数決回路",
     "たすうけつかいろ",
     "Mạch đa số",
     "Xuất 1 khi đa số đầu vào bằng 1 (3 đầu vào: từ 2 trở lên)."
    ],
    [
     "否定（¬・上線）",
     "ひてい",
     "Phủ định",
     "¬C hay C có gạch ngang trên đầu (cách viết trong đề) đều nghĩa là NOT C."
    ]
   ],
   "images": [
    {
     "src": "img/s0016.jpg",
     "caption": "Bìa Karnaugh 4 biến: nhóm dọc 4 ô ở cột CD = 11 cho C·D, nhóm ngang 2 ô ở hàng AB = 11 cho A·B·¬C."
    },
    {
     "src": "img/s0017.jpg",
     "caption": "Đề 演習2: mạch đa số 3 người A, B, C — đếm tổ hợp cho đầu ra 1 và viết biểu thức bằng AND, OR."
    },
    {
     "src": "img/s0018.jpg",
     "caption": "Đáp án 演習2: 4 tổ hợp cho đầu ra 1 và biểu thức (A AND B) OR (B AND C) OR (C AND A)."
    }
   ],
   "traps": [
    "Đọc nhầm thứ tự cột thành 00, 01, 10, 11 (thứ tự nhị phân) sẽ gom sai ô; bìa Karnaugh luôn dùng 00, 01, 11, 10.",
    "Nhóm phải là hình chữ nhật có 1, 2, 4 hoặc 8 ô — không có nhóm 3 ô, 6 ô hay hình chữ L.",
    "Quên rằng mép trái và mép phải (cũng như mép trên và mép dưới) là kề nhau.",
    "Mạch đa số “từ 2 người trở lên” gồm cả trường hợp cả 3 cùng bằng 1 → 4 tổ hợp, không phải 3."
   ],
   "example": {
    "q": "3人の投票結果をA、B、Cとし、賛成を1、反対を0とする。2人以上が賛成したときだけ1を出力する。出力が1になる入力の組合せは何通りか。また、出力をANDとORで表せ。",
    "a": "<p><b>(1)</b> 3 đầu vào có 2³ = 8 tổ hợp. Đầu ra 1 khi đúng 2 người bằng 1 (011, 101, 110 — 3 tổ hợp) hoặc cả 3 bằng 1 (111 — 1 tổ hợp) → <b>4 tổ hợp</b>.</p><p><b>(2)</b> Đầu ra bằng 1 khi <em>có ít nhất một cặp</em> cùng bằng 1: cặp (A, B), (B, C) hoặc (C, A):</p><div class=\"formula\">F = (A AND B) OR (B AND C) OR (C AND A) = A·B + B·C + C·A</div><p>Kiểm chứng bằng bìa Karnaugh (hàng A, cột BC = 00, 01, 11, 10): hàng A = 0 chỉ có 1 ở BC = 11; hàng A = 1 có 1 ở BC = 01, 11, 10. Gom 3 nhóm 2 ô: cột BC = 11 (cả hai hàng) → B·C; hàng A = 1 với BC = 01 và 11 → A·C; hàng A = 1 với BC = 11 và 10 → A·B. Thử lại: với 110 thì A·B = 1 → F = 1 ✓; với 100 cả ba tích đều bằng 0 → F = 0 ✓.</p>"
   },
   "quiz": [
    {
     "q": "4変数のカルノー図で、行ABと列CDをともに00、01、11、10の順に並べる。値が1のセルは、CD＝11の列全体と、AB＝11の行のCD＝00、01の2セルだけである。対応する論理式はどれか。¬は否定を表す。",
     "choices": [
      "C·D + A·B",
      "C + A·B·¬D",
      "C·D + A·B·¬C",
      "A·B·C·D + ¬C"
     ],
     "answer": 2,
     "explain": "Nhóm dọc 4 ô → C·D; nhóm ngang 2 ô (A = 1, B = 1, C = 0) → A·B·¬C. “C·D + A·B” là bẫy: A·B phủ cả hàng AB = 11, kể cả ô CD = 10 vốn bằng 0."
    },
    {
     "q": "入力A、B、Cのうち二つ以上が1のときだけ1を出力する多数決回路の論理式はどれか。",
     "choices": [
      "A·B·C",
      "A·B + B·C + C·A",
      "A + B + C",
      "A XOR B XOR C"
     ],
     "answer": 1,
     "explain": "Chỉ cần một cặp bất kỳ cùng bằng 1 → A·B + B·C + C·A. A·B·C chỉ đúng khi cả 3 bằng 1; A + B + C ra 1 dù chỉ một người đồng ý; A XOR B XOR C bằng 1 khi có 1 hoặc 3 đầu vào bằng 1 (parity lẻ) nên sai ở tổ hợp 011."
    }
   ]
  },
  {
   "idx": 6,
   "t": 526,
   "title_ja": "第1章 基礎理論とアルゴリズム｜確率・待ち行列・誤り検出",
   "title_vi": "Xác suất có điều kiện, định lý Bayes và bài toán lấy mẫu không hoàn lại",
   "body": "<p><b>確率</b> = số trường hợp sự kiện xảy ra ÷ tổng số trường hợp có thể. Khi hai sự kiện xảy ra liên tiếp, nhân xác suất của sự kiện thứ nhất với xác suất của sự kiện thứ hai <em>với điều kiện</em> sự kiện thứ nhất đã xảy ra:</p><div class=\"formula\">P(A かつ B) = P(A) × P(B | A)</div><p><b>ベイズの定理</b> dùng công thức đó theo chiều ngược: <b>biết kết quả, suy ra xác suất của từng nguyên nhân</b>.</p><div class=\"formula\">P(原因 | 結果) = P(結果 | 原因) × P(原因) ÷ P(結果)</div><p>Ví dụ: túi 1 có 3 bi đỏ 1 bi trắng, túi 2 có 1 đỏ 3 trắng; chọn ngẫu nhiên một túi rồi rút ra một bi đỏ. Xác suất bi đó từ túi 1? P(đỏ) = ½ × ¾ + ½ × ¼ = ½, nên P(túi 1 | đỏ) = (½ × ¾) ÷ ½ = <b>¾</b>. Bộ lọc thư rác kiểu Naive Bayes làm đúng việc này: thấy từ 「無料」 trong thư (kết quả) → ước lượng khả năng thư là spam (nguyên nhân).</p><p><b>Đề hỏi thế nào:</b> 令和6年度春期 午前 dùng ví dụ rút bi từ túi và hỏi tình huống nào dùng định lý Bayes. Đáp án: <b>từ màu của bi đã rút, suy ra bi được rút từ túi nào</b>. Mấu chốt là chiều hỏi “kết quả → nguyên nhân”.</p><p>Dạng tính toán hay gặp là <b>抜取検査</b> (演習3, cùng thiết lập với 令和4年度秋期 午前 問3): rút mẫu <b>không hoàn lại</b> nên sau mỗi lần rút, cả tử số (số hàng tốt còn lại) lẫn mẫu số (tổng số còn lại) đều giảm 1. Quên điều này là rơi vào đáp án bẫy 0.9³ = 0.729.</p>",
   "key": [
    "<b>確率</b> = số trường hợp thuận lợi ÷ tổng số trường hợp; hai sự kiện liên tiếp thì nhân P(A) × P(B | A).",
    "<b>ベイズの定理</b> suy từ kết quả về nguyên nhân, ví dụ từ màu bi đã rút đoán túi đã rút (令和6年度春期 午前).",
    "Rút <b>không hoàn lại</b> (元に戻さない) thì tử số và mẫu số cùng giảm 1 sau mỗi lần rút.",
    "演習3: 90/100 × 89/99 × 88/98 = 178/245 ≈ 0.727, còn 0.9³ = 0.729 là đáp án bẫy."
   ],
   "terms": [
    [
     "確率",
     "かくりつ",
     "Xác suất",
     "Tỉ lệ số trường hợp sự kiện xảy ra trên tổng số trường hợp có thể."
    ],
    [
     "条件付き確率",
     "じょうけんつきかくりつ",
     "Xác suất có điều kiện",
     "P(B | A): xác suất B xảy ra khi biết A đã xảy ra."
    ],
    [
     "ベイズの定理",
     "ベイズのていり",
     "Định lý Bayes",
     "Tính xác suất của nguyên nhân khi đã biết kết quả."
    ],
    [
     "抜取検査",
     "ぬきとりけんさ",
     "Kiểm tra lấy mẫu",
     "Rút một số sản phẩm trong lô để quyết định chấp nhận hay loại cả lô."
    ],
    [
     "ロット",
     "",
     "Lô hàng",
     "Tập sản phẩm được sản xuất hoặc kiểm tra cùng nhau."
    ],
    [
     "良品・不良品",
     "りょうひん・ふりょうひん",
     "Hàng đạt / hàng lỗi",
     "Trong 演習3: 90 良品 và 10 不良品 trên 100 sản phẩm."
    ]
   ],
   "images": [
    {
     "src": "img/s0020.jpg",
     "caption": "Đề 演習3: lô 100 sản phẩm có 10 hàng lỗi, rút 3 cái, cả 3 đạt thì lô đạt (cùng thiết lập 令和4年度秋期 午前 問3)."
    },
    {
     "src": "img/s0021.jpg",
     "caption": "Đáp án 演習3: 90/100 × 89/99 × 88/98 = 178/245 ≈ 0.727; vì không hoàn lại nên tử và mẫu cùng giảm 1."
    }
   ],
   "traps": [
    "Bỏ qua ý “không hoàn lại” (抜き取る, 元に戻さない) và tính 0.9 × 0.9 × 0.9 = 0.729 — rất gần 0.727 nên dễ được đặt sẵn trong phương án.",
    "Nhầm chiều Bayes: “biết túi, tính xác suất ra bi đỏ” chỉ là xác suất có điều kiện thông thường; Bayes là “biết bi đỏ, đoán túi”."
   ],
   "example": {
    "q": "不良品10個を含む100個のロットから、元に戻さずに3個を無作為に取り出す。全て良品なら合格とする。ロットが合格する確率を分数で求めよ。",
    "a": "<p>Số hàng tốt: 100 − 10 = 90.</p><ul><li>Lần 1: 90 tốt trên 100 → 90/100.</li><li>Lần 2 (đã lấy ra 1 cái tốt): 89 tốt trên 99 → 89/99.</li><li>Lần 3: 88 tốt trên 98 → 88/98.</li></ul><div class=\"formula\">P = 90/100 × 89/99 × 88/98 = 704880 ÷ 970200<br>Rút gọn: 90/100 = 9/10, 88/98 = 44/49 → (9 × 89 × 44) / (10 × 99 × 49)<br>9/99 = 1/11 → (89 × 44) / (10 × 11 × 49); 44/11 = 4 → 356/490 = <b>178/245 ≈ 0.727</b></div><p>Nếu quên giảm tử và mẫu, bạn được (90/100)³ = 0.729 — đó là đáp án của bài toán <em>có hoàn lại</em>, không phải bài này.</p>"
   },
   "quiz": [
    {
     "q": "ベイズの定理を用いて、観測結果から原因の確率を求める例はどれか。",
     "choices": [
      "取り出した玉の色から、どの袋を選んだかの確率を求める",
      "袋Aから赤玉を1個取り出す確率を求める",
      "各袋から1個ずつ取り出し、両方とも赤玉である確率を求める",
      "同じ袋から復元抽出を3回行い、赤玉の個数の期待値を求める"
     ],
     "answer": 0,
     "explain": "Bayes dùng khi biết kết quả (màu bi) và cần suy ra nguyên nhân (túi nào) — đúng ý đáp án 令和6年度春期 午前. Phương án “rút từ túi A thì xác suất ra đỏ” là chiều thuận (nguyên nhân → kết quả), chỉ cần xác suất thông thường."
    },
    {
     "q": "不良品5個を含む製品100個から、元に戻さずに2個を取り出す。2個とも良品である確率を表す式はどれか。",
     "choices": [
      "95/100 × 94/100",
      "(95/100)²",
      "1 − (5/100 × 4/99)",
      "95/100 × 94/99"
     ],
     "answer": 3,
     "explain": "Không hoàn lại → lần 2 còn 94 hàng tốt trên 99: 95/100 × 94/99 ≈ 0.902. (95/100)² là tính như có hoàn lại; 95/100 × 94/100 chỉ giảm tử mà quên giảm mẫu; 1 − (5/100 × 4/99) là phần bù của “cả 2 đều lỗi”, không phải của “cả 2 đều tốt”."
    }
   ]
  },
  {
   "idx": 7,
   "t": 630,
   "title_ja": "平均・分散・正規分布",
   "title_vi": "Phương sai, phân phối chuẩn và hàng đợi M/M/1",
   "body": "<p><b>分散</b> đo độ phân tán: lấy từng giá trị trừ trung bình, bình phương, rồi lấy trung bình; <b>標準偏差</b> (σ) là căn bậc hai của phương sai. Ví dụ dữ liệu 2, 4, 6, 8: trung bình 5, độ lệch −3, −1, 1, 3 → bình phương 9, 1, 1, 9 → phương sai 20 ÷ 4 = 5, σ = √5 ≈ 2.24.</p><p><b>正規分布</b> (hình chuông): khoảng trung bình ± 1σ chứa khoảng 68%, ± 2σ khoảng 95%, ± 3σ khoảng 99.7% dữ liệu. 令和5年度春期 午前 問2 yêu cầu chọn đồ thị phân phối chuẩn có trung bình 60, σ = 10 → đỉnh ở 60 và khoảng 50〜70 chứa khoảng 68% (≈ 2/3).</p><p><b>待ち行列</b> mô tả cảnh khách đến xếp hàng chờ ở quầy ngân hàng — hay request xếp hàng chờ một server. AP chỉ hỏi mô hình <b>M/M/1</b>: 1 quầy, khách đến ngẫu nhiên (phân phối Poisson), thời gian phục vụ theo phân phối mũ, hàng đợi dài không giới hạn.</p><div class=\"formula\">利用率 ρ = 到着率 × 平均サービス時間<br>平均待ち時間 = ρ ÷ (1 − ρ) × 平均サービス時間</div><p>Hình dạng đồ thị mới là thứ cần “cảm”: ρ = 50% → thời gian chờ bằng 1 lần thời gian phục vụ, 80% → 4 lần, 90% → 9 lần. Càng gần 100%, thời gian chờ tăng vọt — lý do người vận hành không để CPU hay quầy phục vụ chạy sát 100%.</p><p><b>Đề hỏi thế nào:</b> gần như chỉ 2 dạng. (1) ρ thay đổi thì thời gian chờ gấp mấy lần: lấy tỉ số của ρ/(1 − ρ) (令和4年度春期 問3 và 令和6年度秋期 問1 cùng văn bản, ρ tăng từ 25% lên 40%). (2) Thời gian chờ đạt một ngưỡng thì ρ bằng bao nhiêu: giải bất phương trình với ρ/(1 − ρ) (令和7年度秋期 問2). Luôn đọc kỹ đề xem “平均待ち時間” có tính cả thời gian phục vụ hay không.</p>",
   "key": [
    "<b>分散</b> là trung bình của (giá trị − trung bình)², còn <b>標準偏差</b> là √分散.",
    "<b>正規分布</b>: ± 1σ ≈ 68%, ± 2σ ≈ 95%, ± 3σ ≈ 99.7% (令和5年度春期 午前 問2: trung bình 60, σ 10 → khoảng 50〜70 chứa ≈ 68%).",
    "<b>M/M/1</b>: ρ = 到着率 × 平均サービス時間 và 平均待ち時間 = ρ/(1 − ρ) × 平均サービス時間.",
    "ρ = 50% → 1 lần, 80% → 4 lần, 90% → 9 lần thời gian phục vụ: càng gần 1, thời gian chờ càng tăng vọt.",
    "Hai dạng đề M/M/1: tỉ số thời gian chờ khi ρ đổi, và tìm ρ để thời gian chờ vượt một ngưỡng."
   ],
   "terms": [
    [
     "分散",
     "ぶんさん",
     "Phương sai",
     "Trung bình của bình phương độ lệch so với giá trị trung bình."
    ],
    [
     "標準偏差",
     "ひょうじゅんへんさ",
     "Độ lệch chuẩn (σ)",
     "Căn bậc hai của phương sai."
    ],
    [
     "正規分布",
     "せいきぶんぷ",
     "Phân phối chuẩn",
     "Phân phối hình chuông, đối xứng quanh giá trị trung bình."
    ],
    [
     "待ち行列",
     "まちぎょうれつ",
     "Hàng đợi (lý thuyết xếp hàng)",
     "Mô hình khách đến – chờ – được phục vụ; AP chỉ hỏi M/M/1."
    ],
    [
     "利用率",
     "りようりつ",
     "Hệ số sử dụng (ρ)",
     "Tỉ lệ thời gian quầy bận = 到着率 × 平均サービス時間."
    ],
    [
     "到着率",
     "とうちゃくりつ",
     "Tần suất đến (λ)",
     "Số khách đến trung bình trong một đơn vị thời gian = 1 ÷ khoảng cách đến trung bình."
    ]
   ],
   "images": [
    {
     "src": "img/s0022.jpg",
     "caption": "Định nghĩa 分散 / 標準偏差, quy tắc 68 – 95 – 99.7 và câu 令和5年度春期 午前 問2."
    },
    {
     "src": "img/s0023.jpg",
     "caption": "Đồ thị M/M/1: thời gian chờ (bội số của thời gian phục vụ) theo ρ — 50%: 1 lần, 80%: 4 lần, 90%: 9 lần; công thức ρ và thời gian chờ."
    },
    {
     "src": "img/s0024.jpg",
     "caption": "Hai dạng đề M/M/1 và các câu 過去問 tương ứng (令和4年度春期 問3, 令和6年度秋期 問1, 令和7年度秋期 問2)."
    }
   ],
   "traps": [
    "平均待ち時間 (chỉ phần xếp hàng) = ρ/(1 − ρ) × Ts, còn thời gian trong hệ thống (chờ + phục vụ, 応答時間) = 1/(1 − ρ) × Ts. Ở ρ = 90% là 9 lần so với 10 lần — đọc kỹ đề hỏi cái nào.",
    "Đề cho 平均到着間隔 (ví dụ 4 phút/người) thì 到着率 là nghịch đảo (0.25 người/phút), đừng nhân thẳng khoảng cách với thời gian phục vụ.",
    "ρ tăng 1.6 lần (25% → 40%) không có nghĩa thời gian chờ tăng 1.6 lần — quan hệ không tuyến tính.",
    "Khoảng 50〜70 (± 1σ) chứa khoảng 68%, không phải 95%; 95% là khoảng 40〜80 (± 2σ)."
   ],
   "example": {
    "q": "窓口をM/M/1とみなす。平均到着間隔は4分、平均サービス時間は3分である。⑴ 利用率、⑵ 平均待ち時間、⑶ 到着からサービス終了までの平均時間を求めよ。",
    "a": "<p><b>(a)</b> 到着率 = 1 ÷ 4 = 0.25 người/phút → ρ = 0.25 × 3 = <b>0.75</b>.</p><p><b>(b)</b> 平均待ち時間 = 0.75 ÷ (1 − 0.75) × 3 = 3 × 3 = <b>9 phút</b>.</p><p><b>(c)</b> 9 + 3 = <b>12 phút</b> (cũng bằng 1 ÷ (1 − 0.75) × 3 = 4 × 3 = 12). Để ý độ nhạy: nếu ρ tăng lên 0.9 (thời gian phục vụ vẫn 3 phút) thì thời gian chờ thành 0.9 ÷ 0.1 × 3 = 27 phút — gấp 3 lần.</p>"
   },
   "quiz": [
    {
     "q": "得点が平均60、標準偏差10の正規分布に従うとき、50点以上70点以下の受験者の割合はおよそ何％か。",
     "choices": [
      "34%",
      "50%",
      "68%",
      "95%"
     ],
     "answer": 2,
     "explain": "50〜70 là trung bình ± 1σ → khoảng 68% (≈ 2/3). 34% chỉ là một nửa khoảng đó (60〜70); 95% là phạm vi ± 2σ (40〜80)."
    },
    {
     "q": "M/M/1待ち行列で利用率が0.8のとき、平均待ち時間は平均サービス時間の何倍か。",
     "choices": [
      "0.8倍",
      "4倍",
      "5倍",
      "8倍"
     ],
     "answer": 1,
     "explain": "ρ/(1 − ρ) = 0.8/0.2 = 4. “5 lần” là 1/(1 − ρ) — thời gian trong hệ thống (chờ + phục vụ), bẫy dành cho người không đọc kỹ chữ 待ち時間."
    }
   ]
  },
  {
   "idx": 8,
   "t": 722,
   "title_ja": "演習4",
   "title_vi": "Bài tập 4 (M/M/1) và tổng quan phát hiện – sửa lỗi bit",
   "body": "<p><b>演習4</b> gói gọn đúng 2 dạng đề M/M/1 (lời giải chi tiết ở phần bài tập): (1) ρ tăng từ 25% lên 40% → thời gian chờ gấp <b>2 lần</b>, dù ρ chỉ tăng 1.6 lần; (2) thời gian chờ ≥ thời gian phục vụ khi ρ từ <b>50%</b> trở lên. Hai đáp số này trùng với đáp án thật của 令和6年度秋期 問1 (2.00) và 令和7年度秋期 問2 (50).</p><p><b>誤り検出・訂正</b>: dữ liệu truyền qua mạng hay lưu trong bộ nhớ có thể bị lật bit. Ta thêm bit dư để phát hiện, thậm chí sửa lỗi:</p><table><thead><tr><th>Phương thức</th><th>Làm được gì</th></tr></thead><tbody><tr><td>パリティビット (1 chiều)</td><td>Thêm 1 bit để số bit 1 là chẵn (偶数パリティ) hoặc lẻ (奇数パリティ). Phát hiện lỗi 1 bit nhưng không biết ở đâu; lỗi 2 bit thì bỏ sót.</td></tr><tr><td>水平垂直パリティ</td><td>Xếp dữ liệu thành lưới, thêm parity cho từng hàng và từng cột → biết vị trí lỗi 1 bit và sửa được.</td></tr><tr><td>ハミング符号</td><td>7 bit gồm 4 bit dữ liệu + 3 bit kiểm tra: sửa lỗi 1 bit, phát hiện lỗi 2 bit.</td></tr><tr><td>CRC</td><td>Chia dữ liệu cho <b>生成多項式</b>, gắn phần dư vào để gửi; bên nhận chia cho cùng đa thức, chia hết thì coi là không lỗi. Mạnh với lỗi chùm (バースト誤り).</td></tr></tbody></table><p>Vì sao parity bỏ sót lỗi 2 bit? Hai bit cùng lật thì số bit 1 thay đổi ±2 hoặc giữ nguyên, tính chẵn/lẻ không đổi. Ngoài thực tế: frame Ethernet dùng CRC (trường FCS) để phát hiện lỗi, còn bộ nhớ ECC dùng mã kiểu Hamming để tự sửa lỗi 1 bit.</p><p><b>Đề hỏi thế nào:</b> chọn mô tả đúng về khả năng của từng phương thức (phát hiện hay sửa, được bao nhiêu bit), hoặc tìm bit lỗi trong lưới 水平垂直パリティ (bài tiếp theo).</p>",
   "key": [
    "演習4: ρ từ 25% lên 40% thì thời gian chờ từ 1/3 lên 2/3 thời gian phục vụ, tức gấp <b>2 lần</b> (令和6年度秋期 問1: 2.00).",
    "Thời gian chờ ≥ thời gian phục vụ ⇔ ρ/(1 − ρ) ≥ 1 ⇔ ρ ≥ 0.5 (令和7年度秋期 問2: 50).",
    "<b>パリティビット</b> chỉ phát hiện lỗi 1 bit, không định vị được và bỏ sót lỗi 2 bit.",
    "<b>水平垂直パリティ</b> sửa được lỗi 1 bit; <b>ハミング符号</b> (4 bit dữ liệu + 3 bit kiểm tra) sửa 1 bit và phát hiện 2 bit.",
    "<b>CRC</b> gắn phần dư khi chia cho <b>生成多項式</b>, hai bên dùng cùng đa thức, và mạnh với <b>バースト誤り</b>."
   ],
   "terms": [
    [
     "パリティビット",
     "",
     "Bit chẵn lẻ (parity)",
     "Bit thêm vào để tổng số bit 1 là chẵn hoặc lẻ."
    ],
    [
     "偶数パリティ",
     "ぐうすうパリティ",
     "Parity chẵn",
     "Chọn bit parity sao cho tổng số bit 1 (kể cả bit parity) là số chẵn."
    ],
    [
     "ハミング符号",
     "ハミングふごう",
     "Mã Hamming",
     "4 bit dữ liệu + 3 bit kiểm tra; sửa lỗi 1 bit, phát hiện lỗi 2 bit."
    ],
    [
     "CRC（巡回冗長検査）",
     "じゅんかいじょうちょうけんさ",
     "Kiểm tra dư vòng",
     "Gắn phần dư của phép chia cho 生成多項式 để phát hiện lỗi."
    ],
    [
     "生成多項式",
     "せいせいたこうしき",
     "Đa thức sinh",
     "Số chia dùng chung cho bên gửi và bên nhận trong CRC."
    ],
    [
     "バースト誤り",
     "バーストあやまり",
     "Lỗi chùm",
     "Nhiều bit liên tiếp bị lỗi cùng lúc."
    ]
   ],
   "images": [
    {
     "src": "img/s0025.jpg",
     "caption": "Đề 演習4: (1) ρ tăng từ 25% lên 40% thì thời gian chờ gấp mấy lần; (2) ρ bao nhiêu thì thời gian chờ ≥ thời gian phục vụ."
    },
    {
     "src": "img/s0026.jpg",
     "caption": "Đáp án 演習4: 0.25/0.75 = 1/3, 0.4/0.6 = 2/3 → 2 lần; ρ/(1 − ρ) ≥ 1 → ρ ≥ 50%."
    },
    {
     "src": "img/s0027.jpg",
     "caption": "Bảng so sánh パリティビット, 水平垂直パリティ, ハミング符号, CRC: phát hiện hay sửa được bao nhiêu bit."
    }
   ],
   "traps": [
    "Trả lời “1.6 lần” (tỉ số 40/25 của ρ) thay vì lấy tỉ số của ρ/(1 − ρ).",
    "パリティ 1 chiều không định vị được lỗi và không phát hiện được lỗi 2 bit.",
    "ハミング符号 sửa được 1 bit (phát hiện được 2 bit) — phương án “sửa được 2 bit” là sai.",
    "CRC: dữ liệu kiểm tra là phần dư nhiều bit, không phải 1 bit; bên nhận chia cho 生成多項式, không phải chia cho dữ liệu kiểm tra."
   ],
   "example": {
    "q": "M/M/1で平均サービス時間は一定とする。⑴ 利用率が25％から40％になると、平均待ち時間は何倍になるか。⑵ 平均待ち時間が平均サービス時間以上になるのは、利用率が何％以上のときか。",
    "a": "<p><b>(1)</b> Thời gian chờ tính theo bội số của thời gian phục vụ Ts là ρ/(1 − ρ):</p><div class=\"formula\">ρ = 0.25: 0.25 ÷ 0.75 = 1/3<br>ρ = 0.40: 0.40 ÷ 0.60 = 2/3<br>(2/3) ÷ (1/3) = <b>2 lần</b></div><p>Ts triệt tiêu khi lấy tỉ số nên không cần biết giá trị cụ thể. ρ chỉ tăng 1.6 lần nhưng thời gian chờ gấp đôi. (Đáp án 令和6年度秋期 問1: 2.00)</p><p><b>(2)</b> Cần ρ/(1 − ρ) × Ts ≥ Ts:</p><div class=\"formula\">ρ ÷ (1 − ρ) ≥ 1 → ρ ≥ 1 − ρ (vì 1 − ρ &gt; 0) → 2ρ ≥ 1 → ρ ≥ 0.5</div><p>→ từ <b>50%</b> trở lên. (Đáp án 令和7年度秋期 問2: 50)</p>"
   },
   "quiz": [
    {
     "q": "M/M/1で、平均サービス時間を変えずに利用率を0.5から0.75に上げると、平均待ち時間は何倍になるか。",
     "choices": [
      "1.5倍",
      "2倍",
      "2.5倍",
      "3倍"
     ],
     "answer": 3,
     "explain": "0.5/0.5 = 1 và 0.75/0.25 = 3 → gấp 3 lần. “1.5 lần” là tỉ số của ρ (0.75/0.5) — đúng cái bẫy tuyến tính hoá."
    },
    {
     "q": "誤り検出・訂正方式に関する記述のうち、適切なものはどれか。",
     "choices": [
      "CRCは生成多項式による除算の余りを検査用データとし、バースト誤りの検出に有効である",
      "垂直パリティだけで誤り位置を特定して訂正できる",
      "通常のハミング符号で任意の2ビット誤りを訂正できる",
      "水平垂直パリティなら任意の2ビット誤りを必ず訂正できる"
     ],
     "answer": 0,
     "explain": "Mô tả CRC là đúng. Parity 1 chiều chỉ phát hiện, không định vị; ハミング符号 sửa 1 bit (phát hiện 2 bit); 水平垂直パリティ chỉ sửa được lỗi 1 bit."
    }
   ]
  },
  {
   "idx": 9,
   "t": 831,
   "title_ja": "水平垂直パリティで誤りの位置を突き止める",
   "title_vi": "Định vị bit lỗi bằng parity ngang – dọc; phân biệt đúng/sai về CRC",
   "body": "<p>Hình trên slide: 16 bit dữ liệu xếp thành lưới 4 hàng × 4 cột, mỗi hàng và mỗi cột có thêm 1 bit <b>偶数パリティ</b>. Bên nhận đếm số bit 1 của từng hàng, từng cột (tính cả bit parity) và tìm chỗ ra số <b>lẻ</b>:</p><table><thead><tr><th></th><th>Cột 1</th><th>Cột 2</th><th>Cột 3</th><th>Cột 4</th><th>Parity</th><th>Số bit 1</th></tr></thead><tbody><tr><td>Hàng 1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>4 (chẵn)</td></tr><tr><td>Hàng 2</td><td>0</td><td>1</td><td><b>1</b></td><td>0</td><td>1</td><td><b>3 (lẻ)</b></td></tr><tr><td>Hàng 3</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>4 (chẵn)</td></tr><tr><td>Hàng 4</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>2 (chẵn)</td></tr><tr><td>Parity</td><td>0</td><td>0</td><td>0</td><td>0</td><td></td><td></td></tr><tr><td>Số bit 1</td><td>2</td><td>2</td><td><b>3 (lẻ)</b></td><td>2</td><td></td><td></td></tr></tbody></table><p>Chỉ hàng 2 và cột 3 lệch → bit tại giao điểm (hàng 2, cột 3) bị lỗi; đảo nó từ 1 về 0 là khôi phục được dữ liệu gốc. Giống đọc toạ độ: hàng lệch cho biết y, cột lệch cho biết x.</p><p>Nếu <b>2 bit</b> cùng lỗi ở hai hàng và hai cột khác nhau, sẽ có 2 hàng và 2 cột lệch → 4 giao điểm ứng viên, không biết 2 điểm nào thật sự lỗi; còn nếu 2 bit lỗi nằm cùng một hàng thì parity của hàng đó lại chẵn. Vì vậy phương thức này chỉ <b>sửa được 1 bit</b>. Câu hỏi “sửa được tối đa mấy bit?” ra ở 令和3年度秋期 問4 và 令和5年度秋期 問4 với cùng một hình — đáp án 1 bit.</p><p><b>CRC</b> (令和7年度秋期 問4): đáp án đúng là <b>bên gửi dùng 生成多項式 tạo dữ liệu kiểm tra và gắn vào dữ liệu để gửi</b>. Các phương án sai chỉ đổi đúng một cụm từ: “dữ liệu kiểm tra là giá trị 1 bit” (thực ra là phần dư nhiều bit), “bên nhận chia cho dữ liệu kiểm tra” (thực ra chia cho 生成多項式), “hai bên dùng 生成多項式 khác nhau” (thực ra dùng cùng một đa thức).</p>",
   "key": [
    "<b>水平垂直パリティ</b>: tìm hàng và cột có số bit 1 lẻ (với 偶数パリティ); bit ở giao điểm là bit lỗi, đảo lại là sửa xong.",
    "Phương thức này chỉ sửa được <b>1 bit</b> vì lỗi 2 bit tạo nhiều giao điểm ứng viên (令和3年度秋期 問4・令和5年度秋期 問4).",
    "<b>CRC</b>: bên gửi tạo dữ liệu kiểm tra bằng <b>生成多項式</b> và gắn vào; bên nhận chia cho cùng đa thức, dư 0 là không lỗi (令和7年度秋期 問4).",
    "Các phương án sai về CRC chỉ khác một cụm từ: “1ビット”, “検査用データで割る”, “異なる生成多項式”."
   ],
   "terms": [
    [
     "水平垂直パリティ",
     "すいへいすいちょくパリティ",
     "Parity ngang – dọc",
     "Thêm parity cho cả hàng và cột của lưới dữ liệu để định vị và sửa lỗi 1 bit."
    ],
    [
     "誤り検出",
     "あやまりけんしゅつ",
     "Phát hiện lỗi",
     "Biết là có lỗi nhưng chưa chắc biết vị trí."
    ],
    [
     "誤り訂正",
     "あやまりていせい",
     "Sửa lỗi",
     "Xác định được vị trí bit lỗi và đảo lại."
    ],
    [
     "検査用データ",
     "けんさようデータ",
     "Dữ liệu kiểm tra",
     "Phần thêm vào để kiểm tra lỗi; trong CRC là phần dư khi chia cho 生成多項式."
    ],
    [
     "剰余",
     "じょうよ",
     "Phần dư (余り)",
     "CRC gửi kèm phần dư; bên nhận chia lại, dư 0 thì coi là không lỗi."
    ]
   ],
   "images": [
    {
     "src": "img/s0028.jpg",
     "caption": "Lưới 4×4 với 偶数パリティ: bên nhận thấy hàng 2 và cột 3 lẻ → bit tại giao điểm bị lỗi."
    },
    {
     "src": "img/s0029.jpg",
     "caption": "Câu 令和7年度秋期 問4 về CRC: phát biểu đúng và 3 phát biểu sai, mỗi câu chỉ đổi một cụm từ."
    }
   ],
   "traps": [
    "Lỗi 2 bit không sửa được; có trường hợp còn không phát hiện được (ví dụ 4 bit lỗi ở 4 góc một hình chữ nhật làm mọi parity vẫn chẵn).",
    "CRC: “dữ liệu kiểm tra là 1 bit” là mô tả của parity, không phải CRC.",
    "CRC: bên nhận chia cho 生成多項式, không chia cho dữ liệu kiểm tra; hai bên phải dùng cùng một đa thức."
   ],
   "example": {
    "q": "次の16ビットのデータには水平垂直の偶数パリティが付いている。各行の末尾は行パリティ、最下段は列パリティである。誤りが1ビットだけあるとき、その位置と正しい値を答えよ。<pre>1 1 0 0 │ 0<br>0 1 0 1 │ 0<br>1 1 1 1 │ 1<br>0 0 1 0 │ 1<br>─────────<br>0 0 0 0</pre>",
    "a": "<p>Đếm số bit 1 (tính cả parity):</p><ul><li>Hàng 1: 1+1+0+0+0 = 2 (chẵn); Hàng 2: 0+1+0+1+0 = 2 (chẵn); <b>Hàng 3: 1+1+1+1+1 = 5 (lẻ)</b>; Hàng 4: 0+0+1+0+1 = 2 (chẵn).</li><li>Cột 1: 1+0+1+0+0 = 2; <b>Cột 2: 1+1+1+0+0 = 3 (lẻ)</b>; Cột 3: 0+0+1+1+0 = 2; Cột 4: 0+1+1+0+0 = 2.</li></ul><p>Giao điểm hàng 3 – cột 2 là bit lỗi: nhận được 1, giá trị đúng là <b>0</b>. Sau khi sửa, hàng 3 là 1 0 1 1 với parity 1 (tổng 4, chẵn) ✓ và cột 2 có tổng 2 ✓.</p>"
   },
   "quiz": [
    {
     "q": "4行4列のデータに水平垂直の偶数パリティを付けた。1ビットの誤りがあり、3行目と1列目だけでパリティが一致しない。正しい訂正方法はどれか。",
     "choices": [
      "3行目の全ビットを反転する",
      "3行目と1列目の交点を反転する",
      "1列目のパリティビットだけを反転する",
      "誤り位置を特定できないので再送を要求する"
     ],
     "answer": 1,
     "explain": "Một hàng và một cột lệch → lỗi 1 bit ở giao điểm, đảo bit đó là sửa xong. “Không xác định được vị trí” là đặc điểm của parity 1 chiều, không phải của 水平垂直パリティ."
    },
    {
     "q": "CRCに関する記述のうち、適切なものはどれか。",
     "choices": [
      "検査用データは1の個数の偶奇を示す1ビットである",
      "受信データを検査用データで割って余りを調べる",
      "送信側と受信側で異なる生成多項式を使う",
      "送信側は生成多項式を用いて検査用データを作り、データに付加して送る"
     ],
     "answer": 3,
     "explain": "Đúng ý đáp án 令和7年度秋期 問4: 「送信側は、生成多項式を使って検査用データを作り、データに付加して送る」. Ba phương án còn lại mỗi câu đổi một chi tiết: 1 bit (đó là parity), chia cho 検査用データ (phải chia cho 生成多項式), hai đa thức khác nhau (phải là cùng một đa thức)."
    }
   ]
  },
  {
   "idx": 10,
   "t": 891,
   "title_ja": "第1章 基礎理論とアルゴリズム｜AI・機械学習",
   "title_vi": "Học máy: 3 kiểu học, deep learning và hiện tượng 過学習 (overfitting)",
   "body": "<p>Mảng AI gần như kỳ nào cũng có câu, và trọng tâm là <b>機械学習</b>. Cách phân loại cơ bản là theo <b>dữ liệu được cho như thế nào</b>:</p><table><thead><tr><th>Loại</th><th>Dữ liệu học</th><th>Ví dụ</th></tr></thead><tbody><tr><td>教師あり学習</td><td>Có nhãn đáp án (ラベル)</td><td>Phân loại ảnh chó/mèo (分類), dự báo doanh số (回帰)</td></tr><tr><td>教師なし学習</td><td>Không có nhãn</td><td>Gom nhóm khách hàng giống nhau (クラスタリング), 主成分分析</td></tr><tr><td>強化学習</td><td>Phần thưởng (報酬) cho hành động</td><td>Thử – sai để tối đa phần thưởng: game, robot</td></tr></tbody></table><p><b>ディープラーニング</b> là học bằng mạng nơ-ron nhiều tầng mô phỏng mạch thần kinh của não. Mẹo đọc đề: thấy các cụm 「多層」, 「神経回路（ニューラルネットワーク）」, 「パラメータを調整」 thì đó là mô tả ディープラーニング.</p><p>Thuật ngữ ra nhiều nhất là <b>過学習</b>: mô hình khớp hoàn hảo với 訓練データ nhưng dự đoán sai với dữ liệu mới. Trên đồ thị slide, đường đỏ cố uốn qua từng điểm nên lệch khỏi xu hướng chung, còn đường xanh đơn giản lại dự đoán tốt hơn. Giống người học thuộc lòng đáp án đề cũ: làm lại đúng đề đó thì 100 điểm, đổi cách hỏi là trượt.</p><p><b>Cách khắc phục:</b> tăng dữ liệu huấn luyện (ví dụ データ拡張: xoay, lật, thêm nhiễu vào ảnh gốc), làm mô hình đơn giản hơn, hoặc 正則化 (phạt độ phức tạp).</p><p><b>Đề hỏi thế nào:</b> định nghĩa 過学習 ở trên gắn với 令和4年度秋期 問4; 令和7年度春期 問3 hỏi cách khắc phục — đáp án là <b>gia công dữ liệu huấn luyện gốc để tăng lượng dữ liệu</b> (元の訓練データに加工を施して、データの量を増やす). Các phương án sai: dùng luôn 訓練データ làm dữ liệu test, làm mô hình phức tạp hơn, hạ 汎化性能. <b>汎化性能</b> là khả năng dự đoán đúng dữ liệu chưa từng thấy — thứ ta muốn tăng, không phải hạ.</p>",
   "key": [
    "<b>教師あり学習</b> dùng dữ liệu có nhãn (分類・回帰), <b>教師なし学習</b> dùng dữ liệu không nhãn (クラスタリング), <b>強化学習</b> học bằng 報酬 qua thử – sai.",
    "<b>ディープラーニング</b> là mạng nơ-ron nhiều tầng; từ khoá nhận diện trong đề là 多層, 神経回路 và パラメータを調整.",
    "<b>過学習</b> là trạng thái chính xác cao với 訓練データ nhưng kém với dữ liệu chưa biết (令和4年度秋期 問4).",
    "Khắc phục 過学習 bằng cách tăng dữ liệu (gia công dữ liệu gốc — 令和7年度春期 問3), đơn giản hoá mô hình hoặc 正則化.",
    "<b>汎化性能</b> là năng lực với dữ liệu chưa biết, nên phương án “hạ 汎化性能” luôn sai."
   ],
   "terms": [
    [
     "教師あり学習",
     "きょうしありがくしゅう",
     "Học có giám sát",
     "Học từ dữ liệu có nhãn đáp án; dùng cho phân loại và hồi quy."
    ],
    [
     "教師なし学習",
     "きょうしなしがくしゅう",
     "Học không giám sát",
     "Tìm nhóm/cấu trúc trong dữ liệu không nhãn, ví dụ クラスタリング."
    ],
    [
     "強化学習",
     "きょうかがくしゅう",
     "Học tăng cường",
     "Học hành động tối ưu qua thử – sai để nhận 報酬 lớn nhất."
    ],
    [
     "ディープラーニング",
     "",
     "Học sâu",
     "Học bằng mạng nơ-ron nhiều tầng mô phỏng mạch thần kinh của não."
    ],
    [
     "過学習",
     "かがくしゅう",
     "Quá khớp (overfitting)",
     "Khớp quá mức với dữ liệu huấn luyện, dự đoán kém với dữ liệu mới."
    ],
    [
     "汎化性能",
     "はんかせいのう",
     "Khả năng tổng quát hoá",
     "Độ chính xác với dữ liệu chưa từng dùng để học."
    ]
   ],
   "images": [
    {
     "src": "img/s0031.jpg",
     "caption": "Bảng 3 kiểu học máy (教師あり・教師なし・強化学習) với dữ liệu dùng để học và ví dụ; định nghĩa ディープラーニング."
    },
    {
     "src": "img/s0032.jpg",
     "caption": "Đồ thị 過学習: đường đỏ uốn qua từng điểm huấn luyện, đường xanh là mô hình vừa phải; cách khắc phục và câu 令和7年度春期 問3."
    }
   ],
   "traps": [
    "“モデルをより複雑にする” làm 過学習 nặng thêm — ngược với cách khắc phục.",
    "“訓練データをテストにも使う” chỉ che giấu 過学習 (điểm test cao giả tạo), không giải quyết được gì.",
    "クラスタリング (gom nhóm, không nhãn) thuộc 教師なし学習; đừng nhầm với 分類 (có nhãn) của 教師あり学習.",
    "強化学習 học từ 報酬, không học từ 正解ラベル."
   ],
   "example": {
    "q": "次の各例を教師あり学習、教師なし学習、強化学習に分類せよ。<br>① 過去の売上と気温から翌日の売上を予測する。<br>② 購買履歴から類似した顧客をまとめる。<br>③ 囲碁AIが自己対戦を行い、勝利に対する報酬から学ぶ。<br>④ 迷惑メールと通常メールのラベル付きデータでフィルタを作る。",
    "a": "<ol><li><b>教師あり学習</b> (回帰): dữ liệu quá khứ có sẵn “đáp án” là doanh số thực tế.</li><li><b>教師なし学習</b> (クラスタリング): không có nhãn nhóm cho trước, máy tự tìm nhóm.</li><li><b>強化学習</b>: học từ 報酬 (thắng/thua) qua thử – sai.</li><li><b>教師あり学習</b> (分類): mỗi email đã có nhãn đáp án.</li></ol><p>Mẹo: tự hỏi “dữ liệu có nhãn đáp án không?” → có: 教師あり; không: 教師なし; học từ phần thưởng: 強化学習.</p>"
   },
   "quiz": [
    {
     "q": "機械学習で過学習を抑えるための対策として、適切なものはどれか。",
     "choices": [
      "訓練データをそのままテストに使う",
      "訓練データに更に適合するようモデルを複雑にする",
      "元の訓練データを適切に加工してデータ量を増やす",
      "モデルの汎化性能を下げる"
     ],
     "answer": 2,
     "explain": "Đúng đáp án 令和7年度春期 問3: 「元の訓練データに加工を施して、データの量を増やす」 (データ拡張) giúp mô hình thấy nhiều biến thể hơn, tránh “học thuộc”. Làm mô hình phức tạp hơn khiến 過学習 nặng hơn; dùng 訓練データ để test chỉ che giấu vấn đề; 汎化性能 là thứ cần tăng."
    },
    {
     "q": "教師なし学習の例はどれか。",
     "choices": [
      "正解ラベル付きの画像から犬と猫を分類する",
      "過去の売上実績を正解データとして翌月の売上を予測する",
      "行動の結果に応じて報酬を与え、試行錯誤によって最適な行動を学習させる",
      "購買履歴から購買傾向が似た顧客をグループに分ける"
     ],
     "answer": 3,
     "explain": "Gom nhóm khách hàng mà không có nhãn cho trước = クラスタリング = 教師なし学習. Phân loại chó/mèo và dự báo doanh số là 教師あり学習; học bằng phần thưởng là 強化学習."
    }
   ]
  },
  {
   "idx": 11,
   "t": 971,
   "title_ja": "交差検証：データを入れ替えて評価する",
   "title_vi": "Kiểm định chéo (交差検証), ma trận nhầm lẫn và đường cong ROC",
   "body": "<p><b>交差検証</b> (k-fold cross validation): chia dữ liệu thành k nhóm, lấy 1 nhóm để đánh giá, phần còn lại để học, rồi xoay vòng nhóm đánh giá cho đến khi nhóm nào cũng được dùng đánh giá một lần; lấy trung bình k kết quả (slide minh hoạ k = 5). <b>Mục đích: đánh giá 汎化性能 của mô hình</b> — mô hình làm tốt đến đâu với dữ liệu nó chưa học. Đây là đáp án của 令和6年度秋期 問2; các phương án còn lại mô tả 正則化 (thêm ペナルティ項), アンサンブル学習 (kết hợp nhiều mô hình) và マルチタスク学習 (học nhiều nhiệm vụ cùng lúc) — đều là kỹ thuật có thật, nên phải phân biệt bằng <b>từ khoá mục đích</b>.</p><p>Mô hình phân loại 2 lớp được đánh giá bằng <b>混同行列</b>:</p><table><thead><tr><th></th><th>Dự đoán: dương tính (陽性)</th><th>Dự đoán: âm tính (陰性)</th></tr></thead><tbody><tr><td>Thực tế: dương tính</td><td>真陽性 TP</td><td>偽陰性 FN</td></tr><tr><td>Thực tế: âm tính</td><td>偽陽性 FP</td><td>真陰性 TN</td></tr></tbody></table><div class=\"formula\">真陽性率（再現率）= TP ÷ (TP + FN) … mẫu số: số thực tế dương<br>偽陽性率 = FP ÷ (FP + TN) … mẫu số: số thực tế âm<br>適合率 = TP ÷ (TP + FP) … mẫu số: số dự đoán dương<br>正解率 = (TP + TN) ÷ 全体</div><p>Liên hệ với giám sát hệ thống: 真陽性率 = trong các sự cố thật, bao nhiêu % đã bắn alert; 偽陽性率 = trong các lúc bình thường, bao nhiêu % bị báo động nhầm; 適合率 = trong các alert đã bắn, bao nhiêu % là sự cố thật. Luôn tự hỏi: <b>mẫu số là phía “thực tế” hay phía “dự đoán”?</b></p><p><b>ROC曲線</b> có trục ngang là 偽陽性率, trục đứng là 真陽性率. 令和5年度春期 問3 hỏi đúng tổ hợp trục này; 令和7年度秋期 hỏi ý nghĩa của 偽陽性率.</p>",
   "key": [
    "<b>交差検証</b> chia dữ liệu thành k nhóm và xoay vòng nhóm đánh giá; mục đích là đánh giá <b>汎化性能</b> (令和6年度秋期 問2).",
    "<b>真陽性率（再現率）</b> = TP/(TP + FN), mẫu số là số thực tế dương.",
    "<b>偽陽性率</b> = FP/(FP + TN), mẫu số là số thực tế âm.",
    "<b>適合率</b> = TP/(TP + FP), mẫu số là số dự đoán dương.",
    "<b>ROC曲線</b> có trục ngang là 偽陽性率 và trục đứng là 真陽性率 (令和5年度春期 問3)."
   ],
   "terms": [
    [
     "交差検証",
     "こうさけんしょう",
     "Kiểm định chéo",
     "Xoay vòng phần dữ liệu đánh giá để đo 汎化性能 của mô hình."
    ],
    [
     "混同行列",
     "こんどうぎょうれつ",
     "Ma trận nhầm lẫn",
     "Bảng 2×2 đối chiếu thực tế và dự đoán: TP, FN, FP, TN."
    ],
    [
     "真陽性率（再現率）",
     "しんようせいりつ（さいげんりつ）",
     "Tỉ lệ dương tính thật (recall)",
     "TP ÷ (TP + FN): bắt được bao nhiêu phần trong số dương tính thật."
    ],
    [
     "偽陽性率",
     "ぎようせいりつ",
     "Tỉ lệ dương tính giả",
     "FP ÷ (FP + TN): trong số âm tính thật, bao nhiêu bị báo nhầm là dương."
    ],
    [
     "適合率",
     "てきごうりつ",
     "Độ chính xác (precision)",
     "TP ÷ (TP + FP): trong số dự đoán dương, bao nhiêu là đúng."
    ],
    [
     "ROC曲線",
     "アールオーシーきょくせん",
     "Đường cong ROC",
     "Trục ngang 偽陽性率, trục đứng 真陽性率."
    ]
   ],
   "images": [
    {
     "src": "img/s0033.jpg",
     "caption": "Kiểm định chéo 5 lần: mỗi lần một nhóm khác (màu đỏ) làm dữ liệu đánh giá; lấy trung bình 5 lần để đo 汎化性能."
    },
    {
     "src": "img/s0034.jpg",
     "caption": "混同行列 (TP, FN, FP, TN), công thức 真陽性率, 偽陽性率, 適合率, 正解率 và trục của ROC曲線."
    },
    {
     "src": "img/s0036.jpg",
     "caption": "Đáp án 演習5: 真陽性率 0.75, 偽陽性率 0.10, 適合率 ≈ 0.83 — chú ý mẫu số của từng chỉ số."
    }
   ],
   "traps": [
    "Nhầm 適合率 (mẫu số = số dự đoán dương) với 真陽性率 (mẫu số = số thực tế dương).",
    "Đảo trục ROC曲線: trục ngang là 偽陽性率, không phải 真陽性率.",
    "交差検証 với 正則化 / アンサンブル学習 / マルチタスク学習 đều là kỹ thuật có thật — chọn theo mục đích “đánh giá 汎化性能”.",
    "偽陽性 là thực tế âm nhưng dự đoán dương (báo động nhầm); thực tế dương mà dự đoán âm là 偽陰性."
   ],
   "example": {
    "q": "迷惑メール40通と通常メール60通を調べた。迷惑メールのうち30通、通常メールのうち6通を迷惑メールと判定した。迷惑メールを陽性とし、真陽性率、偽陽性率、適合率を求めよ。",
    "a": "<p>Lập 混同行列 trước:</p><ul><li>TP (thư rác, bị đánh dấu rác) = 30; FN (thư rác, bị bỏ lọt) = 40 − 30 = 10.</li><li>FP (thư thường, bị đánh dấu rác) = 6; TN (thư thường, đúng là thường) = 60 − 6 = 54.</li></ul><div class=\"formula\">(1) 真陽性率 = 30 ÷ 40 = <b>0.75</b><br>(2) 偽陽性率 = 6 ÷ 60 = <b>0.10</b><br>(3) 適合率 = 30 ÷ (30 + 6) = 30 ÷ 36 ≈ <b>0.83</b></div><p>(1)(2) chia cho số <em>thực tế</em> (40 thư rác, 60 thư thường); (3) chia cho số <em>dự đoán là rác</em> (36 thư). Thêm: 正解率 = (30 + 54) ÷ 100 = 0.84.</p>"
   },
   "quiz": [
    {
     "q": "ROC曲線の横軸と縦軸の組合せはどれか。",
     "choices": [
      "横軸は真陽性率、縦軸は偽陽性率",
      "横軸は適合率、縦軸は再現率",
      "横軸は偽陽性率、縦軸は真陽性率",
      "横軸は正解率、縦軸は適合率"
     ],
     "answer": 2,
     "explain": "ROC曲線 = trục ngang 偽陽性率, trục đứng 真陽性率 (令和5年度春期 問3). Phương án đảo trục là bẫy phổ biến nhất; cặp 適合率 – 再現率 là của đường Precision – Recall, không phải ROC."
    },
    {
     "q": "実際に陽性の50件のうち40件、実際に陰性の150件のうち15件を陽性と判定した。偽陽性率は幾らか。",
     "choices": [
      "0.10",
      "0.27",
      "0.73",
      "0.80"
     ],
     "answer": 0,
     "explain": "偽陽性率 = FP ÷ (FP + TN) = 15 ÷ 150 = 0.10. 0.80 là 真陽性率 (40/50), 0.73 là 適合率 (40/55), 0.27 là 15/55 — lấy nhầm mẫu số là số dự đoán dương."
    }
   ]
  },
  {
   "idx": 12,
   "t": 1108,
   "title_ja": "生成AI と、AIの活用の用語",
   "title_vi": "Thuật ngữ AI tạo sinh và ứng dụng AI: fine-tuning, edge AI, hallucination",
   "body": "<p>Đề gần đây bắt đầu hỏi thuật ngữ <b>生成AI</b>. Các thuật ngữ nên nắm, kèm câu đã ra:</p><table><thead><tr><th>Thuật ngữ</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td>ファインチューニング</td><td>Cho mô hình nền tảng (基盤モデル) đã học sẵn học thêm bằng dữ liệu riêng để chuyên biệt hoá cho nghiệp vụ (令和6年度秋期 問71)</td></tr><tr><td>プロンプトエンジニアリング</td><td>Tinh chỉnh cách viết câu lệnh (プロンプト) để có đầu ra mong muốn — không học lại mô hình</td></tr><tr><td>転移学習</td><td>Tái sử dụng mô hình đã học ở lĩnh vực này cho một lĩnh vực khác</td></tr><tr><td>エッジAI</td><td>Học trên cloud, thiết bị đầu cuối (エッジ: camera, cảm biến) chạy 推論 (令和7年度春期 問71)</td></tr><tr><td>ハルシネーション</td><td>AI tạo sinh đưa ra nội dung nghe có lý nhưng sai sự thật</td></tr></tbody></table><p>Ví von cho dễ nhớ: mô hình nền tảng giống một kỹ sư mới vào công ty đã giỏi kiến thức chung. ファインチューニング là đào tạo thêm cho người đó quy trình riêng của công ty (thay đổi “bên trong” — tham số của mô hình); プロンプトエンジニアリング là viết ticket rõ ràng hơn cho chính người đó (không đổi gì bên trong).</p><p>Với エッジAI, điểm đề hay xoáy là phân biệt <b>学習</b> và <b>推論</b>: việc học (tốn tài nguyên) thường làm trên cloud; thiết bị đầu cuối chỉ làm <b>推論</b> — dùng mô hình đã học để nhận dạng/phân loại dữ liệu thực tế ngay tại chỗ, nhờ vậy phản hồi nhanh và giảm lượng dữ liệu phải gửi lên mạng. 令和7年度春期 問71 định nghĩa đúng như vậy: 推論 = xử lý nhận dạng dữ liệu bằng mô hình đã học.</p><p>ハルシネーション là lý do mọi đầu ra của AI tạo sinh cần được con người kiểm chứng trước khi dùng. Vấn đề bản quyền (著作権) của AI tạo sinh được học ở 第8章.</p>",
   "key": [
    "<b>ファインチューニング</b> là cho 基盤モデル học thêm bằng dữ liệu riêng để chuyên biệt hoá cho nghiệp vụ (令和6年度秋期 問71).",
    "<b>プロンプトエンジニアリング</b> chỉ cải thiện câu lệnh, không thay đổi mô hình.",
    "<b>転移学習</b> là tái sử dụng mô hình đã học ở lĩnh vực này cho lĩnh vực khác.",
    "<b>エッジAI</b>: học trên cloud, thiết bị đầu cuối làm <b>推論</b> — nhận dạng dữ liệu bằng mô hình đã học (令和7年度春期 問71).",
    "<b>ハルシネーション</b> là khi AI tạo sinh đưa ra nội dung có vẻ hợp lý nhưng sai sự thật."
   ],
   "terms": [
    [
     "ファインチューニング",
     "",
     "Tinh chỉnh (fine-tuning)",
     "Học bổ sung cho mô hình đã học sẵn bằng dữ liệu riêng để chuyên biệt hoá."
    ],
    [
     "プロンプトエンジニアリング",
     "",
     "Kỹ thuật viết prompt",
     "Thiết kế câu lệnh để AI cho đầu ra mong muốn, không học lại mô hình."
    ],
    [
     "転移学習",
     "てんいがくしゅう",
     "Học chuyển giao",
     "Dùng lại mô hình đã học ở lĩnh vực A cho lĩnh vực B."
    ],
    [
     "エッジAI",
     "",
     "AI biên (edge AI)",
     "Chạy suy luận ngay trên thiết bị đầu cuối (camera, cảm biến) thay vì trên cloud."
    ],
    [
     "推論",
     "すいろん",
     "Suy luận (inference)",
     "Dùng mô hình đã học để nhận dạng/phân loại dữ liệu thực tế."
    ],
    [
     "ハルシネーション",
     "",
     "Ảo giác (hallucination)",
     "AI tạo sinh tạo ra nội dung nghe có lý nhưng không đúng sự thật."
    ]
   ],
   "images": [
    {
     "src": "img/s0037.jpg",
     "caption": "Bảng thuật ngữ 生成AI: ファインチューニング, プロンプトエンジニアリング, 転移学習, エッジAI, ハルシネーション kèm câu 過去問."
    }
   ],
   "traps": [
    "エッジAI: thiết bị đầu cuối làm 推論, không phải 学習 — phương án “học ở phía thiết bị, suy luận trên cloud” là đảo ngược.",
    "ファインチューニング thay đổi tham số mô hình (học thêm); プロンプトエンジニアリング thì không.",
    "ハルシネーション (đầu ra sai sự thật) khác 過学習 (khớp quá mức với dữ liệu huấn luyện)."
   ],
   "example": {
    "q": "各事例に当てはまる用語を答えよ。<br>① 工場のカメラが学習済みモデルを使って現場で良否を判定する。<br>② 既存のLLMに社内資料を追加学習させる。<br>③ チャットボットが実在しない法令を事実として引用する。",
    "a": "<ol><li><b>エッジAI</b>; việc camera đang làm là <b>推論</b> (không phải 学習).</li><li><b>ファインチューニング</b>: học bổ sung cho mô hình nền tảng bằng dữ liệu riêng.</li><li><b>ハルシネーション</b>.</li></ol>"
   },
   "quiz": [
    {
     "q": "エッジAIの利用例はどれか。",
     "choices": [
      "端末で大量のデータを学習し、推論は全てクラウドで行う",
      "クラウドで学習したモデルを端末に配置し、端末上で推論する",
      "生成AIがもっともらしい誤情報を出力する",
      "学習済みモデルに自社データを追加学習させて業務に特化する"
     ],
     "answer": 1,
     "explain": "エッジAI: học ở cloud, suy luận ở thiết bị (令和7年度春期 問71). Phương án A đảo ngược vai trò; C là ハルシネーション; D là ファインチューニング."
    },
    {
     "q": "学習済みの基盤モデルに自社独自のデータを追加学習させ、特定の業務に適応させる手法はどれか。",
     "choices": [
      "プロンプトエンジニアリング",
      "ハルシネーション",
      "エッジAI",
      "ファインチューニング"
     ],
     "answer": 3,
     "explain": "Học bổ sung bằng dữ liệu riêng = ファインチューニング (令和6年度秋期 問71). プロンプトエンジニアリング dễ gây nhầm nhưng nó chỉ chỉnh câu lệnh, không học thêm."
    }
   ]
  },
  {
   "idx": 13,
   "t": 1145,
   "title_ja": "第1章 基礎理論とアルゴリズム｜データ構造とアルゴリズム",
   "title_vi": "Stack và queue (LIFO / FIFO); bài tập thứ tự xuất từ stack",
   "body": "<p>Hai cấu trúc dữ liệu cơ bản nhất:</p><table><thead><tr><th>Cấu trúc</th><th>Thứ tự lấy ra</th><th>Ví dụ đời thường</th><th>Ứng dụng</th></tr></thead><tbody><tr><td>スタック</td><td>Vào sau ra trước (LIFO: Last In First Out)</td><td>Chồng đĩa: đặt lên trên, lấy từ trên</td><td>Gọi hàm (call stack), tính 逆ポーランド記法</td></tr><tr><td>キュー</td><td>Vào trước ra trước (FIFO: First In First Out)</td><td>Hàng chờ thanh toán</td><td>Hàng đợi in, 待ち行列</td></tr></tbody></table><p>Thao tác với stack: <b>PUSH</b> (đặt vào) và <b>POP</b> (lấy ra). Dân lập trình gặp stack mỗi khi đọc stack trace: hàm được gọi sau cùng nằm trên đỉnh và return trước tiên; nút “Back” của trình duyệt cũng là một stack. Còn message queue phục vụ theo thứ tự đến là FIFO.</p><p><b>Đề hỏi thế nào:</b> dạng kinh điển là “dữ liệu đến theo thứ tự cố định, PUSH/POP xen kẽ tuỳ ý — thứ tự xuất nào làm được / không làm được?” (演習6, 令和7年度春期 問5). Với A, B, C có 3! = 6 hoán vị; làm được 5, chỉ <b>C → A → B là không thể</b>. Muốn C ra đầu tiên thì A và B phải đang nằm trong stack, B đè lên A — nên sau C bắt buộc là B, không thể là A.</p><p>Mẹo làm nhanh: thay vì thử từng hoán vị, hãy tìm cái <b>không</b> làm được rồi trừ khỏi tổng. Quy tắc để soi: khi một phần tử X được xuất ra, mọi phần tử đến trước X mà chưa xuất (đang nằm trong stack) phải ra theo thứ tự <b>ngược</b> với thứ tự đến.</p>",
   "key": [
    "<b>スタック</b> là LIFO (後入れ先出し) với thao tác PUSH/POP; dùng cho gọi hàm và tính 逆ポーランド記法.",
    "<b>キュー</b> là FIFO (先入れ先出し); dùng cho hàng đợi in và 待ち行列.",
    "A, B, C đi qua một stack thì làm được 5 trong 6 thứ tự, chỉ C, A, B là không thể (令和7年度春期 問5).",
    "Sau khi X ra, các phần tử đến trước X còn trong stack phải ra theo thứ tự ngược với lúc vào."
   ],
   "terms": [
    [
     "スタック",
     "",
     "Ngăn xếp (stack)",
     "Vào sau ra trước (LIFO); thao tác PUSH/POP."
    ],
    [
     "キュー",
     "",
     "Hàng đợi (queue)",
     "Vào trước ra trước (FIFO)."
    ],
    [
     "後入れ先出し（LIFO）",
     "あといれさきだし",
     "Vào sau ra trước",
     "Last In First Out — đặc tính của stack."
    ],
    [
     "先入れ先出し（FIFO）",
     "さきいれさきだし",
     "Vào trước ra trước",
     "First In First Out — đặc tính của queue."
    ],
    [
     "プッシュ／ポップ",
     "",
     "Đẩy vào / lấy ra",
     "PUSH đặt dữ liệu lên đỉnh stack, POP lấy dữ liệu ở đỉnh ra."
    ]
   ],
   "images": [
    {
     "src": "img/s0039.jpg",
     "caption": "So sánh スタック (LIFO, chồng đĩa) và キュー (FIFO, hàng chờ thanh toán) cùng ứng dụng của từng loại."
    },
    {
     "src": "img/s0040.jpg",
     "caption": "Đề 演習6: A, B, C lần lượt đến, mỗi dữ liệu PUSH và POP đúng 1 lần — có bao nhiêu thứ tự xuất (令和7年度春期 問5)."
    },
    {
     "src": "img/s0041.jpg",
     "caption": "Đáp án 演習6: 5 thứ tự làm được kèm thao tác; C, A, B là thứ tự duy nhất không thể."
    }
   ],
   "traps": [
    "Sau khi C ra đầu tiên, B đang nằm trên A — nên thứ tự C, A, B không thể; C, B, A thì được.",
    "Đề có thể chỉ viết 後入れ先出し / 先入れ先出し mà không ghi LIFO / FIFO — phải tự nối với スタック / キュー.",
    "Nếu dữ liệu đi qua キュー thì chỉ có duy nhất một thứ tự xuất (đúng thứ tự vào); đừng áp dụng cách đếm của stack."
   ],
   "example": {
    "q": "A、B、Cの順で到着するデータを一つのスタックにそれぞれ1回PUSHし、1回POPする。PUSHとPOPのタイミングを自由に選べるとき、出力順は何通りあるか。",
    "a": "<p>Có 3! = 6 hoán vị. Thử từng cái:</p><ul><li><b>A B C</b>: PUSH A, POP A, PUSH B, POP B, PUSH C, POP C ✓</li><li><b>A C B</b>: PUSH A, POP A, PUSH B, PUSH C, POP C, POP B ✓</li><li><b>B A C</b>: PUSH A, PUSH B, POP B, POP A, PUSH C, POP C ✓</li><li><b>B C A</b>: PUSH A, PUSH B, POP B, PUSH C, POP C, POP A ✓</li><li><b>C B A</b>: PUSH A, PUSH B, PUSH C, rồi POP 3 lần ✓</li><li><b>C A B</b>: để C ra trước phải PUSH A, PUSH B, PUSH C rồi POP C. Lúc này đỉnh stack là B (B nằm trên A), nên phần tử ra tiếp theo bắt buộc là B ✗</li></ul><p>Đáp án: <b>5 thứ tự</b>. Trong phòng thi chỉ cần phát hiện C A B không làm được rồi lấy 6 − 1 = 5.</p>"
   },
   "quiz": [
    {
     "q": "A、B、C、Dの順に到着するデータを、一つのスタックにそれぞれ1回ずつ入れて取り出す。PUSHとPOPを任意に組み合わせても得られない出力順はどれか。",
     "choices": [
      "B, A, D, C",
      "C, B, D, A",
      "D, A, B, C",
      "A, C, D, B"
     ],
     "answer": 2,
     "explain": "D ra đầu tiên thì A, B, C đều đã ở trong stack theo thứ tự A (đáy), B, C (đỉnh) → phần tử tiếp theo bắt buộc là C, không thể là A. Ba phương án còn lại đều làm được, ví dụ C, B, D, A: PUSH A, B, C, POP C, POP B, PUSH D, POP D, POP A."
    },
    {
     "q": "後入れ先出し（LIFO）の性質をもち、サブルーチン呼出し時に戻り番地の管理に使われるデータ構造はどれか。",
     "choices": [
      "スタック",
      "キュー",
      "ヒープ",
      "ハッシュ表"
     ],
     "answer": 0,
     "explain": "Call stack lưu địa chỉ trở về: hàm được gọi sau thì return trước → スタック. キュー là FIFO; ヒープ là cây để lấy nhanh max/min; ハッシュ表 dùng để tra cứu theo khoá."
    }
   ]
  },
  {
   "idx": 14,
   "t": 1234,
   "title_ja": "木構造：2分探索木",
   "title_vi": "Cây nhị phân tìm kiếm, AVL, heap, thứ tự duyệt cây và bảng băm (ハッシュ)",
   "body": "<p><b>2分探索木</b> (BST) có quy tắc ở <em>mọi</em> nút: con cháu bên trái &lt; nút &lt; con cháu bên phải. Tìm kiếm bắt đầu từ gốc: nhỏ hơn thì sang trái, lớn hơn thì sang phải. Cây cân bằng thì số lần so sánh chỉ khoảng log₂n (1 triệu phần tử ≈ 20 lần).</p><p><b>Xoá nút có 2 con:</b> đưa <b>giá trị nhỏ nhất của cây con phải</b> (hoặc lớn nhất của cây con trái) lên thay chỗ trống thì quy tắc không bị phá. 令和6年度秋期 問5: xoá 12 ở gốc → đưa 13 (nhỏ nhất bên phải) lên gốc, 14 (con của 13) lên thế chỗ cũ của 13.</p><p>Nhược điểm: chèn dữ liệu theo thứ tự đã sắp xếp thì cây lệch hẳn một bên, chậm như danh sách liên kết. <b>AVL木</b> dùng phép quay để giữ chênh lệch chiều cao hai cây con ở mọi nút ≤ 1 — chủ đề của câu 令和5年度秋期 午後 問3 và 令和7年度春期 午前 問6. <b>ヒープ</b> là cây nhị phân hoàn chỉnh mà nút cha luôn ≥ (hoặc ≤) con, nên lấy ngay được max/min ở gốc (nền tảng của priority queue và ヒープソート). Cây nhị phân hoàn chỉnh lưu được trong mảng: con trái của A[i] là A[2i], con phải là A[2i+1].</p><p><b>3 thứ tự duyệt cây:</b> 先行順 (行きがけ) gốc → trái → phải; <b>中間順 (通りがけ)</b> trái → gốc → phải — duyệt BST theo thứ tự này cho dãy tăng dần; 後行順 (帰りがけ) trái → phải → gốc.</p><p><b>ハッシュ</b> tính vị trí lưu trực tiếp từ khoá, thường là h(x) = x mod n. Hai khoá khác nhau rơi vào cùng vị trí gọi là <b>衝突 (シノニム)</b>; a và b xung đột ⇔ a mod n = b mod n ⇔ <b>a − b là bội của n</b> (令和4年度秋期 問5 và 令和6年度秋期 問6 cùng văn bản). Không có xung đột thì dù dữ liệu nhiều đến đâu cũng chỉ cần 1 lần tính — đồ thị “thời gian tìm kiếm không đổi theo số dữ liệu” (令和5年度春期 問19).</p>",
   "key": [
    "<b>2分探索木</b>: trái &lt; nút &lt; phải ở mọi nút; cây cân bằng tìm kiếm mất khoảng log₂n lần so sánh.",
    "Xoá nút có 2 con: đưa giá trị nhỏ nhất của cây con phải (hoặc lớn nhất của cây con trái) lên — 令和6年度秋期 問5: xoá 12 thì đưa 13 lên.",
    "<b>AVL木</b> giữ chênh lệch chiều cao ≤ 1 bằng phép quay; <b>ヒープ</b> có cha ≥ (hoặc ≤) con nên lấy max/min tức thì.",
    "<b>中間順（通りがけ順）</b> duyệt 2分探索木 cho dãy tăng dần.",
    "<b>ハッシュ</b> h(x) = x mod n: a, b xung đột ⇔ a − b là bội của n; không xung đột thì thời gian tìm kiếm không đổi."
   ],
   "terms": [
    [
     "2分探索木",
     "にぶんたんさくぎ",
     "Cây nhị phân tìm kiếm (BST)",
     "Ở mọi nút: con cháu trái < nút < con cháu phải."
    ],
    [
     "AVL木",
     "エーブイエルぎ",
     "Cây AVL",
     "BST tự cân bằng: chênh lệch chiều cao hai cây con ở mọi nút ≤ 1."
    ],
    [
     "ヒープ",
     "",
     "Heap",
     "Cây nhị phân hoàn chỉnh, cha luôn ≥ (hoặc ≤) con; gốc là max (hoặc min)."
    ],
    [
     "中間順（通りがけ順）",
     "ちゅうかんじゅん（とおりがけじゅん）",
     "Duyệt trung thứ tự (in-order)",
     "Trái → gốc → phải; với BST cho dãy tăng dần."
    ],
    [
     "ハッシュ関数",
     "ハッシュかんすう",
     "Hàm băm",
     "Tính vị trí lưu từ khoá, ví dụ h(x) = x mod n."
    ],
    [
     "衝突（シノニム）",
     "しょうとつ",
     "Xung đột băm (collision)",
     "Hai khoá khác nhau cho cùng giá trị băm; các khoá đó gọi là シノニム."
    ]
   ],
   "images": [
    {
     "src": "img/s0042.jpg",
     "caption": "2分探索木 gốc 12: khi xoá 12, đưa 13 (nhỏ nhất của cây con phải) lên gốc và 14 lên chỗ của 13 (令和6年度秋期 問5)."
    },
    {
     "src": "img/s0043.jpg",
     "caption": "AVL木, ヒープ, 3 thứ tự duyệt (行きがけ・通りがけ・帰りがけ) và cách lưu cây nhị phân hoàn chỉnh trong mảng."
    },
    {
     "src": "img/s0044.jpg",
     "caption": "Hàm băm h(x) = x mod n, điều kiện xung đột “a − b là bội của n” và các câu 過去問 liên quan."
    }
   ],
   "traps": [
    "Khi xoá nút có 2 con, đưa thẳng con trái hay con phải lên sẽ phá quy tắc BST; phải lấy min của cây con phải (hoặc max của cây con trái).",
    "ヒープ không phải BST: giữa con trái và con phải không có quan hệ lớn nhỏ, duyệt 中間順 không cho dãy tăng dần.",
    "Điều kiện xung đột là “a − b là bội của n” — không phải “a + b là bội của n”, còn “a và b cùng là bội của n” chỉ là một trường hợp riêng.",
    "Đừng nhầm tên: 行きがけ = 先行順, 通りがけ = 中間順, 帰りがけ = 後行順."
   ],
   "example": {
    "q": "二分探索木の根は12である。左の子8の子は4と10、右の子16の子は13と20で、13には右の子14がある。⑴ 中間順で列挙せよ。⑵ 右部分木の最小値で12を置き換えて削除した後の木を示せ。⑶ 別のハッシュ表で h(x)＝x mod 7 とするとき、15、22、31、36のうち格納位置が重なるキーを答えよ。",
    "a": "<p><b>(1)</b> Trái → gốc → phải: <b>4, 8, 10, 12, 13, 14, 16, 20</b> — tăng dần, đúng tính chất của BST.</p><p><b>(2)</b> Nhỏ nhất của cây con phải: đi từ 16 sang trái hết mức → 13. Đưa 13 lên gốc; 14 (con phải của 13) lên thế chỗ 13, thành con trái của 16. Cây mới: gốc 13; trái 8 (4, 10); phải 16 (14, 20). Kiểm tra 中間順: 4, 8, 10, 13, 14, 16, 20 vẫn tăng dần ✓.</p><p><b>(3)</b> 15 mod 7 = 1, 22 mod 7 = 1, 31 mod 7 = 3, 36 mod 7 = 1 → <b>15, 22, 36</b> xung đột (cùng vị trí 1). Kiểm tra bằng hiệu: 22 − 15 = 7, 36 − 15 = 21, 36 − 22 = 14 — đều là bội của 7 ✓; còn 31 − 15 = 16 không phải bội của 7.</p>"
   },
   "quiz": [
    {
     "q": "ハッシュ表の格納位置を h(x)＝x mod n で求める。異なるキーa、bの格納位置が同じになるための必要十分条件はどれか。",
     "choices": [
      "a＋bがnの倍数",
      "a−bがnの倍数",
      "a×bがnの倍数",
      "aもbもnの倍数"
     ],
     "answer": 1,
     "explain": "Cùng số dư khi chia cho n ⇔ hiệu chia hết cho n (令和4年度秋期 問5・令和6年度秋期 問6). “a và b đều là bội của n” chỉ là một trường hợp riêng (cùng dư 0), không phải điều kiện cần và đủ."
    },
    {
     "q": "二分探索木で二つの子をもつ節を削除する。右部分木から代わりの節を取り出す場合、どの節を選べばよいか。",
     "choices": [
      "削除する節の左の子",
      "常に削除する節の右の子",
      "右部分木の最小値をもつ節",
      "右部分木の最大値をもつ節"
     ],
     "answer": 2,
     "explain": "Min của cây con phải lớn hơn mọi nút bên trái và nhỏ hơn mọi nút còn lại bên phải → đặt vào chỗ trống vẫn đúng quy tắc (令和6年度秋期 問5: xoá 12, đưa 13 lên). Max của cây con phải lớn hơn các nút phải còn lại nên sai; đưa thẳng một nút con lên thì trong trường hợp tổng quát không giữ được quy tắc."
    }
   ]
  },
  {
   "idx": 15,
   "t": 1343,
   "title_ja": "探索と整列の計算量",
   "title_vi": "Độ phức tạp của tìm kiếm và sắp xếp; nhận diện thuật toán sort; bài tập quicksort",
   "body": "<p>Học thuật toán tìm kiếm / sắp xếp luôn đi kèm <b>計算量</b> (độ phức tạp):</p><table><thead><tr><th>Thuật toán</th><th>Trung bình</th><th>Ghi chú</th></tr></thead><tbody><tr><td>線形探索</td><td>n</td><td>Dò từ đầu, trung bình (n + 1)/2 lần so sánh</td></tr><tr><td>2分探索</td><td>log₂n</td><td>Dữ liệu phải đã sắp xếp; so với phần tử giữa, thu hẹp còn một nửa</td></tr><tr><td>バブル・選択・挿入ソート</td><td>n²</td><td>Đơn giản; 挿入ソート nhanh khi dữ liệu gần như đã sắp xếp</td></tr><tr><td>クイックソート</td><td>n log n</td><td>Trường hợp xấu nhất là n²</td></tr><tr><td>マージ・ヒープソート</td><td>n log n</td><td>Kể cả trường hợp xấu nhất vẫn n log n</td></tr></tbody></table><p>Cảm nhận độ lớn với n = 1 triệu: 線形探索 trung bình khoảng 500 nghìn lần so sánh, 2分探索 chỉ khoảng 20 lần; sort n² cỡ 10¹² bước, còn n log n chỉ cỡ 2 × 10⁷.</p><p><b>Đề hay cho mô tả hoặc trạng thái giữa chừng rồi hỏi là thuật toán nào.</b> Nhận diện bằng “một thao tác cơ bản”:</p><ul><li>So sánh 2 phần tử <b>kề nhau</b>, ngược thứ tự thì đổi chỗ (giá trị lớn “nổi” dần về cuối) → <b>バブルソート</b> (令和3年度秋期 問5・令和6年度春期 問7).</li><li>Chọn <b>giá trị nhỏ nhất</b> trong phần chưa sắp, đổi với phần tử đầu → <b>選択ソート</b>.</li><li><b>Chèn</b> từng phần tử vào đúng chỗ trong phần đã sắp → <b>挿入ソート</b>.</li><li>Chia thành nhóm nhỏ hơn / lớn hơn <b>基準値</b> → <b>クイックソート</b>.</li><li>Chia đôi, sắp từng nửa rồi <b>trộn</b> (併合) → <b>マージソート</b>.</li><li>Sắp các dãy con cách nhau <b>một khoảng</b>, thu hẹp dần khoảng cách → <b>シェルソート</b>.</li></ul><p>Dạng tính tay hay gặp: lần theo từng bước phân chia của クイックソート đúng quy tắc đề cho (演習7, 令和5年度春期 問7).</p>",
   "key": [
    "<b>線形探索</b> trung bình (n + 1)/2 lần so sánh, tức O(n); <b>2分探索</b> là O(log n) nhưng cần dữ liệu <b>整列済み</b>.",
    "バブル・選択・挿入ソート là O(n²); クイックソート trung bình O(n log n) nhưng xấu nhất O(n²); マージ・ヒープソート xấu nhất vẫn O(n log n).",
    "Nhận diện sort qua thao tác: kề nhau → バブル, chọn min → 選択, chèn → 挿入, 基準値 → クイック, chia đôi rồi trộn → マージ, khoảng cách thu hẹp dần → シェル.",
    "演習7 (令和5年度春期 問7): dãy 2, 3, 5, 4, 1 sau lần chia thứ 2 là 1, 2, 3, 5, 4 — lần chia thứ 2 không làm đổi thứ tự."
   ],
   "terms": [
    [
     "計算量",
     "けいさんりょう",
     "Độ phức tạp tính toán",
     "Mức tăng số bước xử lý theo số dữ liệu n, ví dụ n², n log n."
    ],
    [
     "線形探索",
     "せんけいたんさく",
     "Tìm kiếm tuyến tính",
     "Dò lần lượt từ đầu; trung bình (n + 1)/2 lần so sánh."
    ],
    [
     "2分探索",
     "にぶんたんさく",
     "Tìm kiếm nhị phân",
     "So với phần tử giữa của dãy đã sắp xếp và bỏ đi một nửa sau mỗi lần."
    ],
    [
     "整列（ソート）",
     "せいれつ",
     "Sắp xếp",
     "Xếp dữ liệu theo thứ tự tăng (昇順) hoặc giảm (降順)."
    ],
    [
     "基準値（ピボット）",
     "きじゅんち",
     "Giá trị chốt (pivot)",
     "Giá trị dùng để chia nhóm nhỏ hơn / lớn hơn trong クイックソート."
    ],
    [
     "併合",
     "へいごう",
     "Trộn (merge)",
     "Ghép hai dãy đã sắp thành một dãy đã sắp — bước chính của マージソート."
    ]
   ],
   "images": [
    {
     "src": "img/s0045.jpg",
     "caption": "Bảng 計算量: 線形探索 n, 2分探索 log₂n, các sort đơn giản n², クイック / マージ / ヒープ n log n."
    },
    {
     "src": "img/s0046.jpg",
     "caption": "Bảng nhận diện 6 thuật toán sắp xếp qua thao tác cơ bản; câu 令和3年度秋期 問5・令和6年度春期 問7."
    },
    {
     "src": "img/s0048.jpg",
     "caption": "Đáp án 演習7: lần chia 1 với chốt 2, lần chia 2 với chốt 3 → 1, 2, 3, 5, 4."
    }
   ],
   "traps": [
    "2分探索 chỉ dùng được khi dữ liệu đã được sắp xếp.",
    "クイックソート xấu nhất là O(n²) (ví dụ dữ liệu đã sắp sẵn mà luôn chọn chốt ở đầu); “xấu nhất vẫn n log n” là マージソート / ヒープソート.",
    "Mô tả của 挿入ソート (chèn vào phần đã sắp) và 選択ソート (chọn min rồi đổi chỗ) rất hay bị tráo cho nhau.",
    "Lần chia thứ 2 của 演習7 không làm thay đổi dãy — đừng nghĩ mỗi lần chia nhất định phải đổi thứ tự."
   ],
   "example": {
    "q": "2、3、5、4、1をクイックソートで昇順に並べる。各部分列の先頭を基準値とし、小さい群、基準値、大きい群の順に並べ、各群内の相対順序は保つ。2回目の分割直後の配列を示せ。",
    "a": "<p><b>Lần chia 1</b> — nhóm 2, 3, 5, 4, 1 với chốt 2:</p><div class=\"formula\">nhỏ hơn 2: [1] | chốt 2 | lớn hơn 2: [3, 5, 4] → 1, 2, 3, 5, 4</div><p>Nhóm [1] chỉ có 1 phần tử nên không cần chia. <b>Lần chia 2</b> — nhóm [3, 5, 4] với chốt 3:</p><div class=\"formula\">nhỏ hơn 3: [không có] | chốt 3 | lớn hơn 3: [5, 4] → toàn dãy: 1, 2, 3, 5, 4</div><p>Đáp án: <b>1, 2, 3, 5, 4</b>. Lần chia 2 không làm dãy thay đổi nên nhiều người hoang mang — cứ viết đúng từng bước theo quy tắc là không bị lung lay. (Phải đến lần chia 3 với nhóm [5, 4] mới ra 1, 2, 3, 4, 5.)</p>"
   },
   "quiz": [
    {
     "q": "隣り合う要素を比較し、逆順なら交換する操作を繰り返して、大きな値を配列の末尾に移す整列法はどれか。",
     "choices": [
      "バブルソート",
      "選択ソート",
      "挿入ソート",
      "クイックソート"
     ],
     "answer": 0,
     "explain": "So sánh cặp kề nhau rồi đổi chỗ = バブルソート (令和3年度秋期 問5・令和6年度春期 問7). 選択ソート chọn min rồi đổi với đầu dãy; 挿入ソート chèn vào phần đã sắp; クイックソート chia theo 基準値."
    },
    {
     "q": "最悪の場合でも時間計算量がともに O(n log n) となる組合せはどれか。",
     "choices": [
      "クイックソートとマージソート",
      "バブルソートと挿入ソート",
      "クイックソートとヒープソート",
      "マージソートとヒープソート"
     ],
     "answer": 3,
     "explain": "マージソート và ヒープソート giữ O(n log n) kể cả khi xấu nhất. クイックソート trung bình O(n log n) nhưng xấu nhất O(n²) — đó là bẫy trong hai phương án có chứa nó; バブル và 挿入 là O(n²)."
    }
   ]
  },
  {
   "idx": 16,
   "t": 1481,
   "title_ja": "再帰と逆ポーランド記法",
   "title_vi": "Đệ quy (再帰) và ký pháp Ba Lan ngược (逆ポーランド記法)",
   "body": "<p><b>再帰</b>: hàm tự gọi chính nó. Bắt buộc phải có <b>điều kiện dừng</b>, nếu không sẽ gọi mãi đến tràn stack. Ví dụ giai thừa (令和7年度春期 問7):</p><div class=\"formula\">fact(n): n = 0 thì trả về 1; ngược lại trả về n × fact(n − 1)<br>fact(3) = 3 × fact(2) = 3 × 2 × fact(1) = 3 × 2 × 1 × fact(0) = 3 × 2 × 1 × 1 = 6</div><p>Chú ý giá trị trả về ở điều kiện dừng là <b>1 chứ không phải 0</b> — nếu là 0 thì mọi tích đều thành 0. Mỗi lần gọi được đẩy lên call stack và lần lượt quay lui khi chạm điều kiện dừng: đây chính là ứng dụng “gọi hàm” của スタック ở bài trước.</p><p><b>逆ポーランド記法 (後置記法)</b>: viết toán tử <b>sau</b> các toán hạng, không cần ngoặc. A + B × C (nhân làm trước) viết thành <b>A B C × +</b> (令和6年度秋期 問3). Máy tính ưa cách viết này vì chỉ cần quét từ trái sang phải với một stack:</p><ol><li>Gặp số → PUSH.</li><li>Gặp toán tử → POP 2 lần, tính, PUSH kết quả.</li><li>Hết biểu thức → giá trị còn lại trên stack là kết quả.</li></ol><p>Thứ tự toán hạng: phần tử POP ra <b>sau</b> (nằm dưới) đứng bên trái, phần tử POP ra trước (nằm trên) đứng bên phải — với − và ÷ thì là “dưới − trên”, “dưới ÷ trên”.</p><p><b>Đề hỏi thế nào:</b> đổi trung tố ↔ hậu tố, hoặc tính giá trị biểu thức hậu tố với số cụ thể (演習8, 令和5年度秋期 問3: A B C D − × + với A = 16, B = 8, C = 4, D = 2 cho kết quả 32, tức A + B × (C − D)).</p>",
   "key": [
    "<b>再帰</b> cần điều kiện dừng; fact(0) = 1 (không phải 0) và fact(n) = n × fact(n − 1) (令和7年度春期 問7).",
    "<b>逆ポーランド記法</b> viết toán tử sau toán hạng: A + B × C → A B C × + (令和6年度秋期 問3).",
    "Tính bằng スタック: gặp số thì PUSH; gặp toán tử thì POP 2 số, tính “dưới op trên”, rồi PUSH kết quả.",
    "演習8: A B C D − × + = A + B × (C − D) = 16 + 8 × 2 = 32 (令和5年度秋期 問3)."
   ],
   "terms": [
    [
     "再帰",
     "さいき",
     "Đệ quy",
     "Hàm tự gọi chính nó; bắt buộc có điều kiện dừng."
    ],
    [
     "階乗",
     "かいじょう",
     "Giai thừa",
     "n! = n × (n − 1) × … × 1, với 0! = 1."
    ],
    [
     "逆ポーランド記法（後置記法）",
     "ぎゃくポーランドきほう（こうちきほう）",
     "Ký pháp Ba Lan ngược (hậu tố)",
     "Viết toán tử sau toán hạng, ví dụ A B +."
    ],
    [
     "中置記法",
     "ちゅうちきほう",
     "Ký pháp trung tố",
     "Cách viết thông thường, toán tử ở giữa: A + B."
    ],
    [
     "演算子",
     "えんざんし",
     "Toán tử",
     "Ký hiệu phép toán như +, −, ×, ÷."
    ]
   ],
   "images": [
    {
     "src": "img/s0049.jpg",
     "caption": "Đệ quy fact(n) (令和7年度春期 問7) và 逆ポーランド記法: A + B × C → A B C × + (令和6年度秋期 問3), cách tính bằng stack."
    },
    {
     "src": "img/s0050.jpg",
     "caption": "Đề 演習8: tính A B C D − × + với A = 16, B = 8, C = 4, D = 2 (令和5年度秋期 問3)."
    }
   ],
   "traps": [
    "Với − và ÷ phải tính “phần tử dưới op phần tử trên”: gặp − khi stack là …, 4, 2 thì tính 4 − 2, không phải 2 − 4.",
    "A + B × C là A B C × +, không phải A B + C × (cái đó là (A + B) × C).",
    "Điều kiện dừng của giai thừa trả về 1; phương án trả về 0 làm mọi kết quả bằng 0.",
    "Ký pháp Ba Lan (前置記法, toán tử đứng trước: + A B) khác 逆ポーランド記法 (後置記法, toán tử đứng sau: A B +)."
   ],
   "example": {
    "q": "A＝16、B＝8、C＝4、D＝2のとき、逆ポーランド記法の式 A B C D − × ＋ の値を求めよ。",
    "a": "<p>Quét từ trái sang phải (stack viết từ đáy → đỉnh):</p><div class=\"formula\">Đọc A, B, C, D → PUSH 4 lần → [16, 8, 4, 2]<br>Đọc − → POP 2, POP 4 → 4 − 2 = 2 → [16, 8, 2]<br>Đọc × → POP 2, POP 8 → 8 × 2 = 16 → [16, 16]<br>Đọc + → POP 16, POP 16 → 16 + 16 = 32 → [32]</div><p>Kết quả: <b>32</b>. Đổi về trung tố để kiểm tra: A + B × (C − D) = 16 + 8 × (4 − 2) = 16 + 16 = 32 ✓. Lưu ý ở bước “−”: số nằm dưới (4) trừ số nằm trên (2).</p>"
   },
   "quiz": [
    {
     "q": "中置式 (A＋B) × (C−D) を逆ポーランド記法で表したものはどれか。",
     "choices": [
      "A B C D + − ×",
      "× + A B − C D",
      "A B + C D − ×",
      "A B + × C D −"
     ],
     "answer": 2,
     "explain": "(A + B) → A B +, (C − D) → C D −, rồi nhân → A B + C D − ×. “× + A B − C D” là 前置記法 (ký pháp Ba Lan, toán tử đứng trước); “A B C D + − ×” tương ứng A × (B − (C + D))."
    },
    {
     "q": "関数f(n)は、n＝0なら1、それ以外ならn × f(n−1)を返す。f(4)の値はどれか。",
     "choices": [
      "24",
      "10",
      "120",
      "0"
     ],
     "answer": 0,
     "explain": "f(4) = 4 × 3 × 2 × 1 × f(0) = 24 × 1 = 24. 0 là kết quả nếu điều kiện dừng trả về 0; 10 là nhầm sang tổng 4 + 3 + 2 + 1; 120 là 5!."
    }
   ]
  }
 ]
});
