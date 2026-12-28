BOOK.add({
 "id": "ch03",
 "num": 3,
 "title_ja": "データベース",
 "title_vi": "Cơ sở dữ liệu",
 "intro": "<p>Chương 3 gồm bốn mảng: <b>関係モデルと正規化</b> (bảng, khóa, phụ thuộc hàm, E-R図), <b>SQL</b> (JOIN, GROUP BY/HAVING, truy vấn con, DDL, hàm cửa sổ), <b>トランザクションと障害回復</b> (ACID, khóa, 2相コミット, rollback/roll forward) và <b>NoSQL・データ分析基盤</b>. Theo bài giảng, phần 午前 có khoảng 5 câu mỗi kỳ, hay gặp nhất là 障害回復, SQL, NoSQL và データモデル; còn ở 午後, 問6 (データベース) kỳ nào cũng ra. Kiến thức chương này dùng được cho cả hai buổi thi, nên hãy tự làm lại 演習18–20 trên giấy trước khi xem lời giải.</p>",
 "sections": [
  {
   "idx": 34,
   "t": 3114,
   "title_ja": "第3章 データベース｜関係モデルと正規化",
   "title_vi": "Mô hình quan hệ: bảng, khóa và phụ thuộc hàm",
   "body": "<p><b>関係データベース</b> lưu mọi dữ liệu dưới dạng bảng. Đề thi dùng thuật ngữ tiếng Nhật nên cần thuộc các cặp tên gọi: <b>表</b> = <b>関係</b> (リレーション, relation); <b>行</b> = <b>タプル</b> — một bản ghi; <b>列</b> = <b>属性</b> — một hạng mục dữ liệu, mọi giá trị trong cùng cột có cùng kiểu.</p><p><b>Các loại khóa.</b> Tổ hợp cột <em>tối thiểu</em> đủ để xác định duy nhất một dòng gọi là <b>候補キー</b> (khóa ứng viên). Chọn một trong số đó làm <b>主キー</b> (khóa chính): không được trùng và không được để trống (<b>NULL</b>). \"Tối thiểu\" nghĩa là bỏ bất kỳ cột nào thì không còn xác định duy nhất nữa: {社員番号, 氏名} cũng xác định được từng nhân viên nhưng thừa 氏名, nên không phải 候補キー. <b>外部キー</b> (khóa ngoại) là cột tham chiếu tới 候補キー của bảng khác. Ví dụ 注文.顧客番号 tham chiếu 顧客.顧客番号, nên không thể ghi vào đơn hàng một mã khách không tồn tại trong bảng 顧客 — đó là <b>参照制約</b> (ràng buộc tham chiếu). Câu chọn mô tả đúng về 外部キー đã ra ở 令和5年度秋期 問27.</p><p><b>関数従属</b> (phụ thuộc hàm) X → Y: biết giá trị của X thì giá trị của Y được xác định duy nhất, ví dụ 社員番号 → 氏名. Đây là \"ngôn ngữ\" để nói về chuẩn hóa, với hai loại phụ thuộc cần loại bỏ:</p><ul><li><b>部分関数従属</b>: cột chỉ phụ thuộc vào <em>một phần</em> của khóa chính ghép. Bảng 受講(学生番号, 科目コード, 学生氏名, 成績) có khóa {学生番号, 科目コード}, nhưng 学生氏名 chỉ cần 学生番号 là đủ.</li><li><b>推移的関数従属</b>: 主キー → A → B, tức B được quyết định gián tiếp qua một cột A không phải khóa, ví dụ 社員番号 → 部門コード → 部門名.</li></ul><p>Chuẩn hóa (bài tiếp theo) chính là lần lượt tách hai loại phụ thuộc này ra thành bảng riêng.</p>",
   "key": [
    "<b>候補キー</b> là tổ hợp cột tối thiểu xác định duy nhất một dòng; một trong số đó được chọn làm <b>主キー</b>, và 主キー không được NULL, không được trùng.",
    "<b>外部キー</b> tham chiếu tới 候補キー của bảng khác; giá trị của nó phải tồn tại ở bảng được tham chiếu (<b>参照制約</b>).",
    "<b>関数従属</b> X → Y nghĩa là biết X thì Y được xác định duy nhất (社員番号 → 氏名).",
    "<b>部分関数従属</b> là phụ thuộc vào một phần của khóa ghép; <b>推移的関数従属</b> là khóa → cột không khóa → cột khác."
   ],
   "terms": [
    [
     "関係（リレーション）",
     "かんけい",
     "Quan hệ (bảng)",
     "Tên gọi chính thức của bảng trong mô hình quan hệ; 行 = タプル, 列 = 属性."
    ],
    [
     "候補キー",
     "こうほキー",
     "Khóa ứng viên",
     "Tổ hợp cột tối thiểu xác định duy nhất một dòng."
    ],
    [
     "主キー",
     "しゅキー",
     "Khóa chính",
     "候補キー được chọn làm đại diện; không NULL, không trùng."
    ],
    [
     "外部キー",
     "がいぶキー",
     "Khóa ngoại",
     "Cột tham chiếu 候補キー của bảng khác (chịu 参照制約)."
    ],
    [
     "関数従属",
     "かんすうじゅうぞく",
     "Phụ thuộc hàm",
     "X → Y: biết X thì Y được xác định duy nhất."
    ],
    [
     "推移的関数従属",
     "すいいてきかんすうじゅうぞく",
     "Phụ thuộc hàm bắc cầu",
     "Khóa → A → B: B phụ thuộc gián tiếp qua cột không phải khóa."
    ]
   ],
   "images": [
    {
     "src": "img/s0098.jpg",
     "caption": "Bảng thuật ngữ cơ bản: 表・行・列 và ba loại khóa 主キー, 候補キー, 外部キー (令和5年度秋期 問27)."
    },
    {
     "src": "img/s0099.jpg",
     "caption": "Định nghĩa 関数従属, 部分関数従属 và 推移的関数従属 — nền tảng cho chuẩn hóa."
    }
   ],
   "traps": [
    "外部キー <b>có thể trùng</b> và có thể là <b>NULL</b> (nếu không khai báo NOT NULL); chỉ 主キー mới bắt buộc duy nhất và không NULL. Lựa chọn kiểu “外部キーは NULL を許さない” là sai điển hình.",
    "外部キー tham chiếu <b>候補キー</b> (thường là 主キー) của bảng khác — không phải “cột bất kỳ”, và cũng không phải chỉ mục (インデックス) để tăng tốc tìm kiếm.",
    "Đừng đảo chiều mũi tên: 社員番号 → 氏名 đúng, nhưng 氏名 → 社員番号 sai (có thể có người trùng tên)."
   ],
   "example": {
    "q": "受講（学生番号，科目コード，学生氏名，科目名，成績）の主キーは学生番号と科目コードの組である。学生氏名は学生番号だけで、科目名は科目コードだけで決まる。主な関数従属を列挙し、部分関数従属を示せ。",
    "a": "<p><b>Bước 1 — viết các phụ thuộc:</b></p><ul><li>学生番号 → 学生氏名</li><li>科目コード → 科目名</li><li>{学生番号, 科目コード} → 成績 (điểm của một sinh viên ở một môn)</li></ul><p><b>Bước 2 — so với khóa chính:</b> hai phụ thuộc đầu chỉ dùng <em>một phần</em> của khóa ghép → là <b>部分関数従属</b>. 成績 cần cả hai cột → là phụ thuộc hàm đầy đủ (<b>完全関数従属</b>), không có vấn đề gì.</p><p><b>Kết luận:</b> bảng này chưa đạt 第2正規形. Ở bài sau ta sẽ tách 学生(学生番号, 学生氏名) và 科目(科目コード, 科目名) ra thành bảng riêng, bảng 受講 chỉ còn (学生番号, 科目コード, 成績).</p>"
   },
   "quiz": [
    {
     "q": "関係データベースの外部キーの説明として適切なものはどれか。",
     "choices": [
      "各行を一意に識別し、重複とNULLを許さない主キー",
      "参照先の候補キーの値を参照する列。許可されている場合はNULLも格納できる",
      "検索を高速化するための索引",
      "候補キーのうち主キーに選ばれなかったもの"
     ],
     "answer": 1,
     "explain": "Khóa ngoại là cột tham chiếu tới 候補キー của bảng khác và chịu ràng buộc tham chiếu (参照制約). A là định nghĩa 主キー — bẫy hay gặp nhất, vì khóa ngoại được phép trùng và có thể NULL. C là インデックス; D là 代替キー (khóa thay thế)."
    },
    {
     "q": "受注（受注番号，顧客番号，顧客名）の主キーは受注番号である。受注番号→顧客番号、顧客番号→顧客名が成り立つ。顧客番号を介する受注番号から顧客名への従属を何というか。",
     "choices": [
      "部分関数従属",
      "完全関数従属",
      "推移的関数従属",
      "多値従属"
     ],
     "answer": 2,
     "explain": "顧客名 được quyết định gián tiếp qua 顧客番号 (cột không phải khóa) → 推移的関数従属. Không thể là 部分関数従属 vì khóa chính chỉ có một cột, không có “một phần khóa”. 多値従属 thuộc về chuẩn hóa bậc cao hơn, không liên quan ở đây."
    }
   ]
  },
  {
   "idx": 35,
   "t": 3189,
   "title_ja": "正規化の3段階",
   "title_vi": "Chuẩn hóa 3 bậc: 第1・第2・第3正規形 (bài tập 18)",
   "body": "<p><b>正規化</b> (chuẩn hóa) là tách bảng sao cho mỗi sự thật chỉ được lưu ở đúng một chỗ. Lý do rất thực tế: nếu tên sản phẩm được chép vào mọi dòng chi tiết đơn hàng thì đổi tên phải sửa hàng trăm dòng, sót một dòng là dữ liệu mâu thuẫn; sản phẩm chưa ai đặt thì không có chỗ để đăng ký; xóa đơn hàng cuối cùng là mất luôn thông tin sản phẩm. Ba hiện tượng này gọi chung là <b>更新時異状</b> (bất thường khi cập nhật).</p><table><thead><tr><th>Bậc</th><th>Điều kiện</th><th>Việc phải làm</th></tr></thead><tbody><tr><td><b>非正規形</b></td><td>Còn nhóm lặp (繰返し項目) trong một dòng</td><td>—</td></tr><tr><td><b>第1正規形</b></td><td>Không còn nhóm lặp, mỗi ô chỉ 1 giá trị</td><td>Tách nhóm lặp thành nhiều dòng</td></tr><tr><td><b>第2正規形</b></td><td>第1正規形 + không có 部分関数従属</td><td>Tách cột phụ thuộc vào <em>một phần</em> khóa chính ra bảng riêng</td></tr><tr><td><b>第3正規形</b></td><td>第2正規形 + không có 推移的関数従属</td><td>Tách phụ thuộc <em>giữa các cột không phải khóa</em> ra bảng riêng</td></tr></tbody></table><p>Mẹo nhận diện nhanh: nếu khóa chính chỉ có <b>một cột</b> thì không thể tồn tại 部分関数従属, nên bảng đạt 第1正規形 là tự động đạt 第2正規形 — chỉ còn phải soi 推移的関数従属. Ở 令和7年度春期 問26, thao tác đưa bảng từ 第2正規形 lên 第3正規形 có đáp án là phân rã phụ thuộc hàm giữa các thuộc tính không phải khóa — đúng dòng cuối của bảng trên.</p><p>Sau khi tách, các bảng vẫn liên kết với nhau qua 外部キー, nên JOIN lại là khôi phục được bảng ban đầu, không mất thông tin.</p>",
   "key": [
    "<b>第1正規形</b>: mỗi ô chỉ một giá trị, không còn 繰返し項目.",
    "<b>第2正規形</b>: loại bỏ <b>部分関数従属</b> bằng cách tách các cột phụ thuộc vào một phần khóa ghép.",
    "<b>第3正規形</b>: loại bỏ <b>推移的関数従属</b> bằng cách tách phụ thuộc giữa các cột không phải khóa (令和7年度春期 問26).",
    "Khóa chính chỉ có một cột thì không thể có 部分関数従属, nên chỉ cần kiểm tra 推移的関数従属.",
    "Mục đích của chuẩn hóa là bỏ dư thừa để tránh <b>更新時異状</b> khi sửa, thêm, xóa dữ liệu."
   ],
   "terms": [
    [
     "正規化",
     "せいきか",
     "Chuẩn hóa",
     "Tách bảng để mỗi sự thật chỉ lưu một chỗ, tránh bất thường khi cập nhật."
    ],
    [
     "非正規形",
     "ひせいきけい",
     "Dạng chưa chuẩn hóa",
     "Bảng còn nhóm lặp (繰返し項目) trong một dòng."
    ],
    [
     "第1正規形",
     "だいいちせいきけい",
     "Dạng chuẩn 1 (1NF)",
     "Mỗi ô chỉ chứa một giá trị, không còn nhóm lặp."
    ],
    [
     "第2正規形",
     "だいにせいきけい",
     "Dạng chuẩn 2 (2NF)",
     "1NF và không có phụ thuộc vào một phần khóa chính."
    ],
    [
     "第3正規形",
     "だいさんせいきけい",
     "Dạng chuẩn 3 (3NF)",
     "2NF và không có phụ thuộc bắc cầu qua cột không phải khóa."
    ],
    [
     "更新時異状",
     "こうしんじいじょう",
     "Bất thường khi cập nhật",
     "Mâu thuẫn hoặc mất dữ liệu khi sửa, thêm, xóa do lưu trùng lặp."
    ]
   ],
   "images": [
    {
     "src": "img/s0100.jpg",
     "caption": "Ba bậc chuẩn hóa và bảng “bậc – điều kiện – thứ cần loại bỏ” (令和7年度春期 問26)."
    },
    {
     "src": "img/s0102.jpg",
     "caption": "Đáp án 演習18: bảng đang ở 第2正規形; tách bảng 商品 ra để đạt 第3正規形."
    }
   ],
   "traps": [
    "Thấy khóa ghép là vội kết luận “có 部分関数従属”. Phải kiểm tra từng cột: trong 演習18 không cột nào được quyết định chỉ bởi 受注番号 hay chỉ bởi 項番.",
    "Đảo thứ tự thao tác: tách 部分関数従属 là bước 1NF → 2NF; tách phụ thuộc giữa các cột không phải khóa mới là bước 2NF → 3NF.",
    "Khi tách phải giữ cột khóa ở lại bảng gốc làm 外部キー (商品コード vẫn ở trong 受注明細), nếu không sẽ mất liên kết giữa hai bảng."
   ],
   "example": {
    "q": "受注明細（受注番号，項番，商品コード，商品名，数量）の主キーは受注番号と項番の組である。部分関数従属はなく、商品コードから商品名が決まる。⑴ 現在の最高の正規形を答えよ。⑵ 第3正規形への分解を示せ。",
    "a": "<p><b>(1) Kiểm tra lần lượt từng bậc:</b></p><ol><li>Mỗi ô một giá trị, không có nhóm lặp → đạt <b>第1正規形</b>.</li><li>Có cột nào chỉ phụ thuộc vào <em>một phần</em> khóa không? Chỉ biết 受注番号 thì chưa biết là dòng nào (một đơn có nhiều dòng); chỉ biết 項番 (1, 2, 3…) thì càng không. Vậy 商品コード, 商品名, 数量 đều cần cả cặp {受注番号, 項番} → không có 部分関数従属 → đạt <b>第2正規形</b>.</li><li>Nhưng có chuỗi {受注番号, 項番} → 商品コード → 商品名: 商品名 phụ thuộc gián tiếp qua 商品コード (cột không phải khóa) → có <b>推移的関数従属</b> → <b>chưa</b> đạt 第3正規形.</li></ol><p>⇒ Đáp án (1): <b>第2正規形</b>.</p><p><b>(2)</b> Tách phụ thuộc 商品コード → 商品名 ra bảng riêng:</p><div class=\"formula\">受注明細(受注番号, 項番, 商品コード, 数量)<br>商品(商品コード, 商品名)</div><p>商品コード ở lại trong 受注明細 và trở thành <b>外部キー</b> tham chiếu bảng 商品. Giờ đổi tên một sản phẩm chỉ cần sửa đúng một dòng trong bảng 商品.</p>"
   },
   "quiz": [
    {
     "q": "第2正規形の表を第3正規形にするための操作はどれか。",
     "choices": [
      "繰返し項目を別の行にする",
      "主キーの一部だけに従属する列を分離する",
      "複合主キーの列を一つにまとめる",
      "非キー属性を介した推移的関数従属を別表に分離する"
     ],
     "answer": 3,
     "explain": "2NF → 3NF là loại bỏ 推移的関数従属, tức phụ thuộc giữa các cột không phải khóa (令和7年度春期 問26). A là bước đưa về 1NF, B là bước 1NF → 2NF — bẫy “thao tác đúng nhưng sai bậc”. C không phải là thao tác chuẩn hóa."
    },
    {
     "q": "社員（社員番号，氏名，部門コード，部門名）の唯一の候補キーは社員番号であり、各項目は単一値で、部門コード→部門名が成り立つ。満たす最も高い正規形はどれか。",
     "choices": [
      "第3正規形",
      "第2正規形",
      "第1正規形",
      "非正規形"
     ],
     "answer": 1,
     "explain": "Khóa chính chỉ một cột nên không thể có 部分関数従属 → đạt 第2正規形. Nhưng 社員番号 → 部門コード → 部門名 là 推移的関数従属 nên chưa đạt 第3正規形. Cách sửa: tách 部門(部門コード, 部門名) ra bảng riêng."
    }
   ]
  },
  {
   "idx": 36,
   "t": 3293,
   "title_ja": "E-R図と多重度",
   "title_vi": "Sơ đồ E-R, đại số quan hệ, chỉ mục và view",
   "body": "<p><b>E-R図</b> vẽ cấu trúc dữ liệu: hình chữ nhật là <b>エンティティ</b> (thực thể), đường nối là <b>リレーションシップ</b> (mối quan hệ), ký hiệu ở đầu đường nối thể hiện <b>多重度</b>: 1対1, 1対多, 多対多. Đề hay dùng ký pháp của <b>UMLのクラス図</b>: <code>1</code> = đúng 1, <code>0..1</code> = 0 hoặc 1, <code>1..*</code> = từ 1 trở lên, <code>*</code> = từ 0 trở lên.</p><p>Quan hệ <b>多対多</b> không thể chuyển thẳng thành bảng (một ô không chứa được nhiều giá trị). Cách chuẩn là chèn một <b>連関エンティティ</b> (thực thể liên kết) vào giữa để tách thành hai quan hệ 1対多: 学生 1—* <b>履修</b>(学籍番号, 講義番号, 成績) *—1 講義. Khi cần lưu lịch sử, ví dụ nhân viên thuộc phòng ban nào trong giai đoạn nào, cũng chèn một entity lịch sử <b>所属履歴</b> giữa 社員 và 部門 — mẫu này đã ra ở 令和5年度春期 問29.</p><p><b>関係代数</b> là các phép toán trên bảng; mỗi phép tương ứng một phần của SQL:</p><table><thead><tr><th>Phép</th><th>Ý nghĩa</th><th>Trong SQL</th></tr></thead><tbody><tr><td><b>選択</b></td><td>Lấy các <em>dòng</em> thỏa điều kiện</td><td>WHERE</td></tr><tr><td><b>射影</b></td><td>Lấy các <em>cột</em> được chỉ định</td><td>Danh sách cột sau SELECT</td></tr><tr><td><b>結合</b></td><td>Nối 2 bảng qua cột chung</td><td>JOIN</td></tr><tr><td><b>和・差・共通</b></td><td>Hợp, hiệu, giao tập dòng của 2 bảng cùng cấu trúc cột</td><td>UNION, EXCEPT, INTERSECT</td></tr></tbody></table><p>Vẽ biểu đồ Venn là thấy ngay <b>R ∩ S = R − (R − S)</b> (令和7年度春期 問28): R − S là phần chỉ có ở R; lấy R bỏ phần đó đi thì còn lại phần có ở cả hai.</p><p><b>インデックス</b> (chỉ mục): <b>B+木インデックス</b> giữ khóa theo thứ tự nên mạnh với tìm theo khoảng (以上・以下, 前方一致 như 'DB%'); <b>ハッシュインデックス</b> băm giá trị nên chỉ nhanh với so sánh bằng (=), không dùng được cho khoảng. <b>ビュー</b> là bảng ảo định nghĩa bằng câu SELECT trên bảng thật; tên cột của view có thể đặt khác bảng gốc (令和7年度秋期 問28). View <b>cập nhật được</b> khi tạo từ một bảng và không dùng tổng hợp hay DISTINCT (令和5年度秋期 問28), vì khi đó mỗi dòng của view ứng với đúng một dòng của bảng gốc.</p>",
   "key": [
    "Quan hệ <b>多対多</b> phải tách bằng <b>連関エンティティ</b> thành hai quan hệ 1対多 (学生—履修—講義); muốn lưu lịch sử thì chèn entity lịch sử (社員—所属履歴—部門).",
    "Cần đọc thành thạo 多重度 kiểu UML: <code>1</code>, <code>0..1</code>, <code>1..*</code>, <code>*</code>.",
    "<b>選択</b> lấy dòng (WHERE), <b>射影</b> lấy cột (SELECT), <b>結合</b> là JOIN; và R ∩ S = R − (R − S).",
    "<b>ハッシュインデックス</b> chỉ hợp với tìm kiếm bằng (=); tìm theo khoảng, 以上/以下, 前方一致 thì dùng <b>B+木インデックス</b>.",
    "View cập nhật được khi tạo từ một bảng và không có tổng hợp (GROUP BY, SUM…) hay DISTINCT."
   ],
   "terms": [
    [
     "エンティティ",
     "",
     "Thực thể",
     "Đối tượng cần quản lý dữ liệu (学生, 講義…), vẽ bằng hình chữ nhật trong E-R図."
    ],
    [
     "多重度",
     "たじゅうど",
     "Bội số (cardinality)",
     "Số đối tượng tương ứng ở mỗi đầu quan hệ: 1, 0..1, 1..*, *."
    ],
    [
     "連関エンティティ",
     "れんかんエンティティ",
     "Thực thể liên kết",
     "Entity chèn vào giữa quan hệ 多対多 để tách thành hai quan hệ 1対多."
    ],
    [
     "選択",
     "せんたく",
     "Phép chọn",
     "Lấy ra các dòng thỏa điều kiện (tương ứng WHERE)."
    ],
    [
     "射影",
     "しゃえい",
     "Phép chiếu",
     "Lấy ra các cột được chỉ định (tương ứng danh sách cột của SELECT)."
    ],
    [
     "ハッシュインデックス",
     "",
     "Chỉ mục băm",
     "Tìm theo giá trị bằng rất nhanh, nhưng không dùng được cho tìm theo khoảng."
    ]
   ],
   "images": [
    {
     "src": "img/s0103.jpg",
     "caption": "E-R図: tách quan hệ 多対多 学生—講義 bằng 連関エンティティ 履修; chú giải 1, *, 1..*, 0..1."
    },
    {
     "src": "img/s0104.jpg",
     "caption": "Bảng 関係代数 (選択・射影・結合・集合演算) đối chiếu với SQL, và công thức R ∩ S = R − (R − S)."
    },
    {
     "src": "img/s0105.jpg",
     "caption": "B+木 và ハッシュインデックス, điều kiện để view cập nhật được, kèm số câu đề thi."
    }
   ],
   "traps": [
    "選択 và 射影 hay bị đảo: 選択 lấy <b>dòng</b>, 射影 lấy <b>cột</b> (hình dung “chiếu” bảng lên một số cột).",
    "Câu ハッシュインデックス: các lựa chọn “từ 1万円 trở lên”, “trong tháng này”, “bắt đầu bằng DB” đều là tìm theo khoảng nên không hợp với hash; chỉ “bằng một giá trị cụ thể” mới đúng.",
    "View dùng GROUP BY/集計関数 hoặc DISTINCT thì một dòng của view không ứng với một dòng bảng gốc → không cập nhật qua view được."
   ],
   "example": {
    "q": "各部門には1人以上の社員がおり、社員はある時点で一つの部門に所属する。全社員について所属履歴を残す。「部門 1 —— a 所属履歴 b —— 1 社員」のa、bに入る多重度を答えよ。",
    "a": "<p><b>Bước 1</b>: Mỗi dòng 所属履歴 nói về đúng 1 nhân viên và đúng 1 phòng ban → đầu phía 部門 và đầu phía 社員 đều là <code>1</code> (đã cho sẵn).</p><p><b>Bước 2 — tìm a</b> (nhìn từ <em>một</em> 部門 sang 所属履歴): phòng ban luôn có ít nhất 1 nhân viên nên có ít nhất 1 dòng lịch sử, và theo thời gian có thể có nhiều → <b>a = 1..*</b>.</p><p><b>Bước 3 — tìm b</b> (nhìn từ <em>một</em> 社員 sang 所属履歴): nhân viên luôn thuộc một phòng ban nên có ít nhất 1 dòng lịch sử; chuyển phòng nhiều lần thì có nhiều dòng → <b>b = 1..*</b>.</p><p>Mẹo: con số ở đầu nào thì trả lời câu hỏi “<em>một</em> đối tượng ở đầu bên kia ứng với bao nhiêu đối tượng ở đầu này?”, rồi xét cả giá trị nhỏ nhất (0 hay 1) và lớn nhất (1 hay nhiều).</p>"
   },
   "quiz": [
    {
     "q": "各検索対象列にハッシュインデックスがある。最も効果的に利用できる検索はどれか。",
     "choices": [
      "売上金額が1万円以上",
      "売上日が今月中",
      "商品名が「DB」で始まる",
      "利用者IDが「1001」と等しい"
     ],
     "answer": 3,
     "explain": "Hash chỉ tìm nhanh khi so sánh bằng với một giá trị cụ thể → 利用者ID = '1001'. Ba lựa chọn còn lại đều là tìm theo khoảng (以上, trong tháng, 前方一致): giá trị băm không giữ thứ tự nên vô dụng, phải dùng B+木インデックス. Đây đúng là câu 令和5年度秋期 問26 và 令和7年度秋期 問27."
    },
    {
     "q": "和両立な関係R、Sについて、常に R ∩ S と等しい式はどれか。",
     "choices": [
      "R − (R − S)",
      "R − (S − R)",
      "(R − S) ∪ (S − R)",
      "S − (R − S)"
     ],
     "answer": 0,
     "explain": "R − S là phần chỉ có ở R; bỏ phần đó khỏi R thì còn phần chung → R ∩ S (令和7年度春期 問28). B: S − R không chứa dòng nào của R nên R − (S − R) = R. D tương tự cho ra S. C là “phần chỉ thuộc một bên” (hiệu đối xứng), ngược hẳn với giao."
    }
   ]
  },
  {
   "idx": 37,
   "t": 3409,
   "title_ja": "第3章 データベース｜SQL",
   "title_vi": "Cú pháp SQL cơ bản và phép nối INNER / LEFT OUTER JOIN",
   "body": "<p>Một câu truy vấn SQL đầy đủ có dạng:</p><div class=\"formula\">SELECT 列, 集計関数(列)<br>FROM 表 [INNER | LEFT OUTER] JOIN 表 ON 結合条件<br>WHERE 行の条件<br>GROUP BY グループにする列<br>HAVING グループの条件<br>ORDER BY 並べる列 [ASC | DESC]</div><p>Thứ tự <em>thực thi logic</em> khác thứ tự viết: <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b>. Từ đó suy ra điểm quan trọng nhất: <b>WHERE</b> lọc <em>dòng</em> trước khi gom nhóm, còn <b>HAVING</b> lọc <em>nhóm</em> sau khi đã tính tổng hợp. Điều kiện kiểu “môn có điểm trung bình từ 60 trở lên” dùng kết quả của AVG nên phải viết ở HAVING.</p><p>Từ đây bài giảng dùng hai bảng mẫu (lương tính bằng 万円). Bảng <b>部署</b>: D1 営業, D2 開発, D3 総務. Bảng <b>社員</b>:</p><table><thead><tr><th>社員番号</th><th>氏名</th><th>部署コード</th><th>給与</th></tr></thead><tbody><tr><td>S1</td><td>青木</td><td>D1</td><td>30</td></tr><tr><td>S2</td><td>井上</td><td>D1</td><td>25</td></tr><tr><td>S3</td><td>上田</td><td>D2</td><td>40</td></tr><tr><td>S4</td><td>江藤</td><td>NULL</td><td>28</td></tr></tbody></table><p>Chú ý hai “điểm lệch” cố ý: 江藤 chưa thuộc phòng nào (部署コード = NULL), còn 総務 chưa có nhân viên nào.</p><ul><li><b>INNER JOIN</b> (内部結合) chỉ giữ dòng có cặp tương ứng ở cả hai bảng: 青木・井上 (営業), 上田 (開発) = <b>3 dòng</b>. 江藤 biến mất vì NULL không bằng giá trị nào; 総務 cũng không xuất hiện.</li><li><b>社員 LEFT OUTER JOIN 部署</b> (左外部結合) giữ mọi dòng của bảng bên trái: 3 dòng trên + 江藤 với 部署名 = NULL = <b>4 dòng</b>.</li><li><b>部署 LEFT OUTER JOIN 社員</b> thì bảng trái là 部署: 営業 2 dòng, 開発 1 dòng + 総務 với các cột phía 社員 = NULL = <b>4 dòng</b>.</li></ul><p>Dạng bài kinh điển “tìm phòng ban không có nhân viên”, “tìm linh kiện không có tồn kho” được giải bằng <b>外部結合</b> rồi lọc các dòng mà phía bên phải là NULL (xem câu SQL ở ví dụ bên dưới).</p>",
   "key": [
    "Thứ tự thực thi logic là <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b>.",
    "<b>WHERE</b> lọc dòng trước khi gom nhóm; <b>HAVING</b> lọc nhóm bằng kết quả tổng hợp (AVG, COUNT…).",
    "<b>INNER JOIN</b> chỉ giữ dòng khớp ở cả hai bảng; <b>LEFT OUTER JOIN</b> giữ toàn bộ bảng bên trái, chỗ không khớp điền NULL.",
    "Tìm “cái không có” (phòng ban không có nhân viên…) = 外部結合 + <code>IS NULL</code> ở phía bảng bên phải."
   ],
   "terms": [
    [
     "内部結合",
     "ないぶけつごう",
     "Nối trong (INNER JOIN)",
     "Chỉ giữ các dòng có giá trị khớp ở cả hai bảng."
    ],
    [
     "左外部結合",
     "ひだりがいぶけつごう",
     "Nối ngoài trái (LEFT OUTER JOIN)",
     "Giữ mọi dòng bảng trái; không khớp thì các cột bảng phải là NULL."
    ],
    [
     "集計関数",
     "しゅうけいかんすう",
     "Hàm tổng hợp",
     "COUNT, SUM, AVG, MAX, MIN — tính một giá trị cho mỗi nhóm."
    ],
    [
     "HAVING句",
     "ハビングく",
     "Mệnh đề HAVING",
     "Điều kiện lọc nhóm sau GROUP BY, được dùng hàm tổng hợp."
    ]
   ],
   "images": [
    {
     "src": "img/s0107.jpg",
     "caption": "Khung SQL cơ bản và thứ tự thực thi FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY."
    },
    {
     "src": "img/s0108.jpg",
     "caption": "Hai bảng mẫu 社員 / 部署 dùng cho cả phần SQL — để ý 江藤 có 部署コード = NULL."
    },
    {
     "src": "img/s0109.jpg",
     "caption": "Kết quả INNER JOIN (3 dòng) và hai kiểu LEFT OUTER JOIN (đều 4 dòng nhưng khác nội dung)."
    }
   ],
   "traps": [
    "Viết hàm tổng hợp trong WHERE (<code>WHERE AVG(点数) &gt;= 60</code>) là sai — WHERE chạy trước khi có nhóm.",
    "LEFT OUTER JOIN giữ bảng <b>bên trái</b>: đổi vế là đổi kết quả (社員 bên trái → còn 江藤; 部署 bên trái → còn 総務).",
    "Dòng có cột nối là NULL (江藤) không khớp với dòng nào, kể cả dòng cũng có NULL — vì NULL = NULL không cho ra TRUE."
   ],
   "example": {
    "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>部署コードの等値結合で、① 社員と部署の内部結合、② 社員を左にした左外部結合、③ 部署を左にした左外部結合の結果はそれぞれ何行か。社員がいない部署を抽出するSQLも示せ。",
    "a": "<ol><li>Ghép từng nhân viên với phòng ban cùng mã: 青木–営業, 井上–営業, 上田–開発. 江藤 (NULL) không khớp, 総務 không có ai → <b>3 dòng</b>.</li><li>Giữ đủ 4 nhân viên; 江藤 không có cặp nên 部署名 = NULL → <b>4 dòng</b>.</li><li>Giữ đủ 3 phòng ban: 営業 khớp 2 người (2 dòng), 開発 1 dòng, 総務 không khớp → 1 dòng với các cột 社員 = NULL → <b>4 dòng</b>.</li><li>Lấy kết quả của câu 3 rồi chỉ giữ các dòng mà phía 社員 là NULL:<div class=\"formula\">SELECT 部署.部署名<br>FROM 部署 LEFT OUTER JOIN 社員<br>&nbsp;&nbsp;ON 部署.部署コード = 社員.部署コード<br>WHERE 社員.社員番号 IS NULL</div>Kết quả: <b>総務</b>. (社員番号 là khóa chính nên không bao giờ NULL ở dòng thật; nó chỉ NULL ở dòng “không khớp” do 外部結合 sinh ra.)</li></ol>"
   },
   "quiz": [
    {
     "q": "科目ごとの平均点を求め、平均が60点以上の科目だけを抽出する。適切な指定はどれか。",
     "choices": [
      "GROUP BY 科目 の後に HAVING AVG(点数) >= 60 を指定する",
      "GROUP BY の前に WHERE AVG(点数) >= 60 を指定する",
      "SELECT 句だけに AVG(点数) >= 60 を指定する",
      "ORDER BY AVG(点数) >= 60 を指定する"
     ],
     "answer": 0,
     "explain": "Điều kiện dùng kết quả tổng hợp của nhóm → HAVING. WHERE chạy trước GROUP BY nên chưa có AVG để so sánh (viết vậy là lỗi). SELECT và ORDER BY không dùng để lọc nhóm."
    },
    {
     "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次の結合の結果は何行か。また、社員側の列が全てNULLとなるのはどの行か。<pre>部署 LEFT OUTER JOIN 社員 ON 部署.部署コード = 社員.部署コード</pre>",
     "choices": [
      "3行、該当行なし",
      "4行、江藤の行",
      "4行、総務の行",
      "5行、江藤と総務の行"
     ],
     "answer": 2,
     "explain": "Bảng trái là 部署 nên giữ đủ 3 phòng ban: 営業 ×2, 開発 ×1, 総務 không khớp → 1 dòng với cột 社員 = NULL → 4 dòng. Dòng 江藤 chỉ xuất hiện khi 社員 ở bên trái. 5 dòng là kết quả của FULL OUTER JOIN (giữ cả hai phía)."
    }
   ]
  },
  {
   "idx": 38,
   "t": 3492,
   "title_ja": "集計：GROUP BY と HAVING",
   "title_vi": "GROUP BY / HAVING, NULL và truy vấn con (IN, EXISTS)",
   "body": "<p>Hãy “chạy tay” câu SQL sau trên bảng 社員 mẫu (青木 D1 30, 井上 D1 25, 上田 D2 40, 江藤 NULL 28):</p><div class=\"formula\">SELECT 部署コード, COUNT(*), AVG(給与)<br>FROM 社員<br>WHERE 部署コード IS NOT NULL<br>GROUP BY 部署コード<br>HAVING AVG(給与) &gt;= 30</div><ol><li><b>WHERE</b>: loại 江藤 vì 部署コード là NULL. Kiểm tra NULL phải dùng <code>IS NULL</code> / <code>IS NOT NULL</code>; viết <code>= NULL</code> thì điều kiện không bao giờ đúng (kết quả so sánh là UNKNOWN).</li><li><b>GROUP BY</b>: D1 = {30, 25} → 2 người, trung bình 27.5; D2 = {40} → 1 người, trung bình 40.</li><li><b>HAVING</b>: chỉ giữ nhóm có trung bình ≥ 30 → kết quả là 1 dòng <b>D2, 1, 40</b>; D1 bị loại ở bước này.</li></ol><p>Phân biệt <b>COUNT(*)</b> = số dòng, còn <b>COUNT(列)</b> = số dòng mà cột đó <em>không</em> NULL. Trên bảng 社員: COUNT(*) = 4 nhưng COUNT(部署コード) = 3.</p><p><b>副問合せ</b> (truy vấn con) là SQL lồng trong SQL. Loại thường chạy một lần rồi dùng kết quả: <code>WHERE 給与 &gt; (SELECT AVG(給与) FROM 社員)</code> — trung bình 4 người là 123 ÷ 4 = 30.75, nên chỉ có <b>上田</b> (40). Loại <b>相関副問合せ</b> (truy vấn con tương quan) tham chiếu cột của truy vấn ngoài, nên được chạy lại <em>cho từng dòng</em> của truy vấn ngoài:</p><div class=\"formula\">SELECT 部署名 FROM 部署<br>WHERE NOT EXISTS (SELECT * FROM 社員<br>&nbsp;&nbsp;WHERE 社員.部署コード = 部署.部署コード)</div><p><b>EXISTS</b> chỉ hỏi “truy vấn trong có ít nhất 1 dòng không?”. Phòng ban không có nhân viên nào thì NOT EXISTS đúng → kết quả là <b>総務</b>. Đề từng hỏi đếm số dòng kết quả của NOT EXISTS (令和5年度秋期) và đếm nhà cung cấp bằng DISTINCT với truy vấn con “lợi nhuận lớn hơn trung bình” (令和4年度秋期 問28). Bí quyết của bài giảng: đem <b>từng dòng</b> của truy vấn ngoài thế vào truy vấn trong để kiểm tra — làm vậy thì bài nào cũng giải được.</p>",
   "key": [
    "Kiểm tra NULL bằng <code>IS NULL</code> / <code>IS NOT NULL</code>, không bao giờ bằng <code>= NULL</code>.",
    "<b>COUNT(*)</b> đếm mọi dòng; <b>COUNT(列)</b> bỏ qua các dòng có cột đó là NULL.",
    "<b>相関副問合せ</b> chạy lại truy vấn trong cho từng dòng của truy vấn ngoài; <b>EXISTS</b> chỉ xét có hay không có dòng.",
    "Giải bài SQL bằng cách “chạy tay” từng bước theo thứ tự WHERE → GROUP BY → HAVING → SELECT."
   ],
   "terms": [
    [
     "副問合せ",
     "ふくといあわせ",
     "Truy vấn con (subquery)",
     "Câu SELECT lồng bên trong một câu SQL khác."
    ],
    [
     "相関副問合せ",
     "そうかんふくといあわせ",
     "Truy vấn con tương quan",
     "Truy vấn con tham chiếu cột của truy vấn ngoài, chạy lại cho từng dòng."
    ],
    [
     "EXISTS述語",
     "イグジスツじゅつご",
     "Vị từ EXISTS",
     "TRUE nếu truy vấn con trả về ít nhất 1 dòng."
    ],
    [
     "NULL",
     "ナル",
     "Giá trị rỗng / chưa xác định",
     "Không bằng giá trị nào (kể cả NULL); phải kiểm tra bằng IS NULL."
    ]
   ],
   "images": [
    {
     "src": "img/s0110.jpg",
     "caption": "Chạy tay GROUP BY / HAVING: WHERE loại dòng NULL, D1 (trung bình 27.5) bị HAVING loại, chỉ còn D2."
    },
    {
     "src": "img/s0111.jpg",
     "caption": "Hai kiểu 副問合せ: so với lương trung bình (30.75 → 上田) và NOT EXISTS tương quan (→ 総務)."
    }
   ],
   "traps": [
    "<code>WHERE 部署コード = NULL</code> không lấy được dòng nào — phải viết <code>IS NULL</code>.",
    "<code>COUNT(部署コード)</code> = 3 chứ không phải 4 vì dòng NULL không được đếm. AVG, SUM cũng bỏ qua NULL chứ không coi NULL là 0.",
    "<code>NOT IN</code> với truy vấn con có trả về NULL: <code>WHERE 部署コード NOT IN (SELECT 部署コード FROM 社員)</code> cho kết quả <b>rỗng</b> vì so sánh với NULL là UNKNOWN. NOT EXISTS không gặp vấn đề này."
   ],
   "example": {
    "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次のSQLで得られる部署名を答えよ。<pre>SELECT 部署名 FROM 部署 WHERE NOT EXISTS (SELECT * FROM 社員 WHERE 社員.部署コード = 部署.部署コード)</pre>",
    "a": "<p>Lấy lần lượt từng dòng của bảng ngoài (部署) thế vào truy vấn trong:</p><table><thead><tr><th>Dòng 部署</th><th>Truy vấn trong trả về</th><th>NOT EXISTS</th></tr></thead><tbody><tr><td>D1 営業</td><td>青木, 井上</td><td>FALSE → loại</td></tr><tr><td>D2 開発</td><td>上田</td><td>FALSE → loại</td></tr><tr><td>D3 総務</td><td>Không có dòng nào (江藤 là NULL nên không khớp với 'D3')</td><td>TRUE → lấy</td></tr></tbody></table><p>Kết quả: <b>総務</b> (1 dòng). Nếu đề hỏi “số dòng của kết quả” thì đáp án là 1.</p>"
   },
   "quiz": [
    {
     "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次のSQLの実行結果はどれか。<pre>SELECT 部署コード, COUNT(*), AVG(給与) FROM 社員 WHERE 部署コード IS NOT NULL GROUP BY 部署コード HAVING AVG(給与) >= 30</pre>",
     "choices": [
      "2行（D1, 2, 27.5）と（D2, 1, 40）",
      "1行（D1, 2, 27.5）",
      "3行（D1、D2、NULLの各グループ）",
      "1行（D2, 1, 40）"
     ],
     "answer": 3,
     "explain": "WHERE loại 江藤 (NULL) → nhóm D1 (trung bình 27.5) và D2 (trung bình 40) → HAVING ≥ 30 chỉ giữ D2. Lựa chọn A quên HAVING; C quên rằng WHERE đã loại dòng NULL trước khi gom nhóm."
    },
    {
     "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次のSQLで抽出される社員は誰か。<pre>SELECT 氏名 FROM 社員 WHERE 給与 > (SELECT AVG(給与) FROM 社員 WHERE 部署コード = 'D1')</pre>",
     "choices": [
      "上田",
      "青木, 上田",
      "青木, 上田, 江藤",
      "青木, 井上, 上田, 江藤"
     ],
     "answer": 2,
     "explain": "Truy vấn con tính lương trung bình của D1 = (30 + 25) ÷ 2 = 27.5. Truy vấn ngoài lọc 給与 &gt; 27.5 trên <em>toàn bộ</em> bảng: 青木 30, 上田 40, 江藤 28 → 3 người. Bẫy: bỏ sót 江藤 vì nghĩ “phòng ban NULL thì bị loại” — điều kiện ngoài chỉ xét 給与 nên 江藤 vẫn được lấy."
    }
   ]
  },
  {
   "idx": 39,
   "t": 3568,
   "title_ja": "演習19",
   "title_vi": "Bài tập 19 (SQL) và DDL: CREATE / ALTER TABLE, ON DELETE CASCADE",
   "body": "<p>Phần đầu của đoạn này là <b>演習19</b> (lời giải chi tiết ở ví dụ bên dưới): ba câu SQL trên bảng 社員 kiểm tra đúng ba điểm vừa học — COUNT(列) bỏ qua NULL, HAVING lọc nhóm, và IN với truy vấn con.</p><p>Phần sau chuyển sang các câu lệnh định nghĩa bảng — <b>DDL</b> (Data Definition Language), khác với <b>DML</b> (INSERT, UPDATE, DELETE, SELECT) là nhóm thao tác trên dữ liệu:</p><table><thead><tr><th>Câu lệnh</th><th>Công dụng</th></tr></thead><tbody><tr><td><b>CREATE TABLE</b></td><td>Tạo bảng; gắn ràng buộc bằng PRIMARY KEY, FOREIGN KEY … REFERENCES</td></tr><tr><td><b>ALTER TABLE</b></td><td>Thay đổi định nghĩa bảng: thêm/xóa cột… (令和7年度秋期 午後 問6, chỗ trống f là ALTER)</td></tr><tr><td><b>ON DELETE CASCADE</b></td><td>Xóa dòng được tham chiếu thì các dòng tham chiếu tới nó cũng tự động bị xóa (令和5年度春期 問30・令和7年度春期 問27)</td></tr><tr><td><b>ON DELETE RESTRICT</b></td><td>Còn dòng tham chiếu thì từ chối lệnh xóa</td></tr><tr><td><b>ON DELETE SET NULL</b></td><td>Đặt 外部キー của các dòng tham chiếu về NULL</td></tr></tbody></table><p>Ví dụ: xóa một đơn hàng thì các dòng chi tiết của đơn đó cũng phải biến mất — khai báo CASCADE ở khóa ngoại của bảng chi tiết:</p><div class=\"formula\">CREATE TABLE 注文明細 (<br>&nbsp;&nbsp;注文番号 INTEGER,<br>&nbsp;&nbsp;明細番号 INTEGER,<br>&nbsp;&nbsp;商品コード CHAR(5),<br>&nbsp;&nbsp;数量 INTEGER,<br>&nbsp;&nbsp;PRIMARY KEY (注文番号, 明細番号),<br>&nbsp;&nbsp;FOREIGN KEY (注文番号) REFERENCES 注文 (注文番号)<br>&nbsp;&nbsp;&nbsp;&nbsp;ON DELETE CASCADE<br>);<br>ALTER TABLE 注文明細 ADD 備考 VARCHAR(100);</div><p>Lưu ý vị trí: CASCADE được khai báo ở bảng <em>tham chiếu</em> (注文明細) nhưng phát huy tác dụng khi xóa dòng ở bảng <em>được tham chiếu</em> (注文). Ở 午後 cũng từng có câu mà đáp án chính là chữ CASCADE.</p>",
   "key": [
    "Đáp án <b>演習19</b>: COUNT(部署コード) = 3; GROUP BY + HAVING COUNT(*) &gt;= 2 → D1, 30; IN với truy vấn con '営業' → 青木, 井上.",
    "<b>CREATE TABLE</b> tạo bảng, <b>ALTER TABLE</b> sửa định nghĩa bảng (thêm cột) — đều là DDL; INSERT/UPDATE/DELETE/SELECT là DML.",
    "<b>ON DELETE CASCADE</b> xóa dây chuyền các dòng tham chiếu; <b>RESTRICT</b> từ chối xóa; <b>SET NULL</b> đặt khóa ngoại về NULL.",
    "GROUP BY gom mọi dòng NULL vào một nhóm riêng (nhóm của 江藤)."
   ],
   "terms": [
    [
     "DDL",
     "",
     "Ngôn ngữ định nghĩa dữ liệu",
     "CREATE, ALTER, DROP — tạo, sửa, xóa cấu trúc bảng."
    ],
    [
     "DML",
     "",
     "Ngôn ngữ thao tác dữ liệu",
     "SELECT, INSERT, UPDATE, DELETE — thao tác trên các dòng."
    ],
    [
     "参照制約",
     "さんしょうせいやく",
     "Ràng buộc tham chiếu",
     "Giá trị khóa ngoại phải tồn tại ở bảng được tham chiếu."
    ],
    [
     "ON DELETE CASCADE",
     "",
     "Xóa dây chuyền",
     "Xóa dòng được tham chiếu thì dòng tham chiếu tới nó cũng bị xóa tự động."
    ]
   ],
   "images": [
    {
     "src": "img/s0112.jpg",
     "caption": "Đề 演習19: ba câu SQL (COUNT, GROUP BY + HAVING, IN với truy vấn con) trên bảng 社員."
    },
    {
     "src": "img/s0113.jpg",
     "caption": "Đáp án 演習19: 3 / D1, 30 / 青木 và 井上."
    },
    {
     "src": "img/s0114.jpg",
     "caption": "Bảng DDL: CREATE TABLE, ALTER TABLE và ba kiểu ON DELETE (CASCADE, RESTRICT, SET NULL)."
    }
   ],
   "traps": [
    "Nhóm NULL: GROUP BY vẫn tạo một nhóm cho 江藤 (部署コード NULL), nhưng nhóm này chỉ có 1 người nên bị HAVING COUNT(*) &gt;= 2 loại — đừng quên là nó tồn tại.",
    "Thêm cột là <b>ALTER TABLE</b>, không phải UPDATE (sửa giá trị trong các dòng) hay INSERT (thêm dòng).",
    "Đừng đảo CASCADE và RESTRICT: CASCADE = xóa theo; RESTRICT = không cho xóa."
   ],
   "example": {
    "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次の三つのSQLの実行結果をそれぞれ答えよ。<pre>① SELECT COUNT(部署コード) FROM 社員<br>② SELECT 部署コード, MAX(給与) FROM 社員 GROUP BY 部署コード HAVING COUNT(*) >= 2<br>③ SELECT 氏名 FROM 社員 WHERE 部署コード IN (SELECT 部署コード FROM 部署 WHERE 部署名 = '営業')</pre>",
    "a": "<p><b>(1)</b> COUNT(列) chỉ đếm các dòng mà cột đó không NULL: D1, D1, D2 → <b>3</b> (江藤 không được đếm). Nếu là COUNT(*) thì ra 4.</p><p><b>(2)</b> GROUP BY 部署コード tạo 3 nhóm: D1 = {青木 30, 井上 25} (2 người), D2 = {上田 40} (1 người), NULL = {江藤 28} (1 người). HAVING COUNT(*) &gt;= 2 chỉ giữ D1; MAX(給与) của D1 là 30 (青木) → <b>D1, 30</b>.</p><p><b>(3)</b> Truy vấn con chạy trước: phòng có 部署名 = '営業' → trả về {D1}. Truy vấn ngoài trở thành <code>WHERE 部署コード IN ('D1')</code> → <b>青木, 井上</b>.</p>"
   },
   "quiz": [
    {
     "q": "注文を削除したとき、その注文を参照する注文明細も自動的に削除する。注文明細の外部キーに何を指定するか。",
     "choices": [
      "ON DELETE SET NULL",
      "ON DELETE CASCADE",
      "ON DELETE RESTRICT",
      "CHECK制約"
     ],
     "answer": 1,
     "explain": "CASCADE = xóa dây chuyền. SET NULL chỉ đặt khóa ngoại về NULL (dòng chi tiết vẫn còn, thành dòng “mồ côi”); RESTRICT từ chối xóa đơn hàng khi còn chi tiết; CHECK là ràng buộc miền giá trị, không liên quan đến việc xóa."
    },
    {
     "q": "既存の表に列を追加するSQL文はどれか。",
     "choices": [
      "INSERT",
      "UPDATE",
      "CREATE TABLE",
      "ALTER TABLE"
     ],
     "answer": 3,
     "explain": "Thêm cột là thay đổi định nghĩa bảng → ALTER TABLE … ADD (DDL). INSERT thêm <em>dòng</em>, UPDATE sửa giá trị trong dòng (đều là DML), CREATE TABLE tạo bảng mới. Đây đúng là chỗ trống ở 令和7年度秋期 午後 問6."
    }
   ]
  },
  {
   "idx": 40,
   "t": 3680,
   "title_ja": "ウィンドウ関数と OLAP",
   "title_vi": "Hàm cửa sổ, OLAP và truy vấn đệ quy",
   "body": "<p>Đề 午後 gần đây có ra <b>ウィンドウ関数</b> (hàm cửa sổ). So với GROUP BY: GROUP BY <em>gộp</em> mỗi nhóm thành 1 dòng; còn hàm cửa sổ <em>giữ nguyên mọi dòng</em> và gắn thêm cho từng dòng một giá trị tính trong nhóm của nó — thứ hạng, tổng lũy kế…</p><div class=\"formula\">SELECT 氏名, 部署コード, 給与,<br>&nbsp;&nbsp;RANK() OVER (PARTITION BY 部署コード ORDER BY 給与 DESC) AS 順位<br>FROM 社員</div><p><b>PARTITION BY</b> chia nhóm (vai trò giống GROUP BY nhưng không gộp dòng), <b>ORDER BY</b> trong OVER là thứ tự sắp xếp <em>bên trong</em> mỗi nhóm. Với bảng 社員, kết quả vẫn đủ 4 dòng: 青木 hạng 1 và 井上 hạng 2 trong D1, 上田 hạng 1 trong D2, 江藤 hạng 1 trong nhóm NULL. Bỏ PARTITION BY thì xếp hạng trên toàn bảng. Thay RANK() bằng <code>SUM(給与) OVER (ORDER BY 社員番号)</code> sẽ được tổng lũy kế 30, 55, 95, 123.</p><p>Những phép này phục vụ <b>OLAP</b> (Online Analytical Processing — phân tích dữ liệu theo nhiều chiều, đối lập với OLTP là xử lý giao dịch hằng ngày): xếp hạng doanh số theo chi nhánh, lũy kế theo tháng… 令和5年度秋期 午後 問6 (hệ thống quản lý tồn kho) đã ra câu SQL dùng hàm cửa sổ phục vụ OLAP.</p><p>Ngoài ra còn <b>再帰的な問合せ</b> (<code>WITH RECURSIVE</code>) để lần theo cấu trúc phân cấp như bảng cấu thành linh kiện (部品表): lấy cấp đầu tiên, rồi lặp lại việc nối với chính kết quả vừa có cho tới khi không còn dòng mới — đã ra ở 令和6年度秋期 午後 問6. Lời khuyên của bài giảng: gặp cú pháp lạ cũng đừng hoảng, đề luôn giải thích cú pháp; chỉ cần áp đúng định nghĩa vào dữ liệu là làm được.</p>",
   "key": [
    "<b>ウィンドウ関数</b> giữ nguyên các dòng và gắn thứ hạng/lũy kế cho từng dòng; GROUP BY thì gộp mỗi nhóm thành 1 dòng.",
    "<b>PARTITION BY</b> là cách chia nhóm, còn <b>ORDER BY</b> trong OVER là thứ tự bên trong nhóm.",
    "<b>OLAP</b> là phân tích nhiều chiều; hàm cửa sổ là công cụ SQL tiêu biểu cho OLAP (令和5年度秋期 午後 問6).",
    "<code>WITH RECURSIVE</code> dùng để duyệt cấu trúc phân cấp như 部品表 (令和6年度秋期 午後 問6)."
   ],
   "terms": [
    [
     "ウィンドウ関数",
     "",
     "Hàm cửa sổ",
     "Tính thứ hạng, lũy kế trong nhóm mà không gộp dòng (RANK() OVER …)."
    ],
    [
     "OLAP",
     "オーラップ",
     "Xử lý phân tích trực tuyến",
     "Phân tích dữ liệu lớn theo nhiều chiều (thời gian, sản phẩm, khu vực…)."
    ],
    [
     "再帰的な問合せ",
     "さいきてきなといあわせ",
     "Truy vấn đệ quy",
     "WITH RECURSIVE: lặp lại truy vấn để lần theo cấu trúc cây/phân cấp."
    ],
    [
     "部品表",
     "ぶひんひょう",
     "Bảng cấu thành linh kiện (BOM)",
     "Quan hệ cha–con nhiều cấp giữa sản phẩm và linh kiện."
    ]
   ],
   "images": [
    {
     "src": "img/s0115.jpg",
     "caption": "Hàm cửa sổ RANK() OVER (PARTITION BY … ORDER BY …), OLAP và WITH RECURSIVE, kèm các câu 午後 問6."
    }
   ],
   "traps": [
    "Tưởng hàm cửa sổ gộp dòng như GROUP BY nên đếm sai số dòng kết quả — hàm cửa sổ không làm giảm số dòng.",
    "Quên PARTITION BY thì thứ hạng tính trên toàn bảng (井上 thành hạng 4 thay vì hạng 2).",
    "Khi có giá trị bằng nhau: RANK() cho 1, 1, 3 (bỏ hạng 2); DENSE_RANK() cho 1, 1, 2; ROW_NUMBER() luôn đánh 1, 2, 3."
   ],
   "example": {
    "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>各社員の氏名と RANK() OVER (PARTITION BY 部署コード ORDER BY 給与 DESC) による順位を示せ。次の集約結果とは何が異なるか。<pre>SELECT 部署コード, MAX(給与) FROM 社員 GROUP BY 部署コード</pre>",
    "a": "<p><b>Bước 1 — chia partition theo 部署コード</b>: D1 = {青木 30, 井上 25}, D2 = {上田 40}, NULL = {江藤 28}.</p><p><b>Bước 2 — xếp giảm dần theo 給与 trong từng partition</b>:</p><table><thead><tr><th>氏名</th><th>部署コード</th><th>給与</th><th>順位</th></tr></thead><tbody><tr><td>青木</td><td>D1</td><td>30</td><td>1</td></tr><tr><td>井上</td><td>D1</td><td>25</td><td>2</td></tr><tr><td>上田</td><td>D2</td><td>40</td><td>1</td></tr><tr><td>江藤</td><td>NULL</td><td>28</td><td>1</td></tr></tbody></table><p><b>Bước 3 — so sánh</b>: hàm cửa sổ trả về <b>4 dòng</b> (giữ từng nhân viên). Câu GROUP BY chỉ trả về <b>3 dòng</b> (D1 30, D2 40, NULL 28) vì mỗi nhóm bị gộp thành 1 dòng và mất thông tin từng người.</p>"
   },
   "quiz": [
    {
     "q": "ウィンドウ関数の説明はどれか。",
     "choices": [
      "GROUP BYと同様に各グループを1行に集約する",
      "指定列を取り出す射影を行う",
      "元の行を保ちながら、グループ内の順位や累計を各行に付ける",
      "共通列で二表を結合し、一致しない列にNULLを入れる"
     ],
     "answer": 2,
     "explain": "Đặc trưng của hàm cửa sổ là “không gộp dòng” và tính toán trong cửa sổ (partition) của từng dòng. A mô tả GROUP BY, B là 射影, D là 外部結合."
    },
    {
     "q": "<div class=\"jpdata\">社員（氏名・部署コード・給与）<br>青木 D1 30　井上 D1 25　上田 D2 40　江藤 NULL 28<br>部署（部署コード・部署名）<br>D1 営業　D2 開発　D3 総務</div>次のSQLの結果の行数と井上の順位の組合せはどれか。<pre>SELECT 氏名, RANK() OVER (PARTITION BY 部署コード ORDER BY 給与 DESC) FROM 社員</pre>",
     "choices": [
      "4行、2位",
      "3行、2位",
      "4行、4位",
      "2行、2位"
     ],
     "answer": 0,
     "explain": "Hàm cửa sổ giữ đủ 4 dòng. Trong partition D1 (青木 30, 井上 25), 井上 hạng 2. “Hạng 4” là kết quả khi quên PARTITION BY (xếp trên toàn bảng: 40, 30, 28, 25); “3 dòng” là nhầm với GROUP BY."
    }
   ]
  },
  {
   "idx": 41,
   "t": 3719,
   "title_ja": "第3章 データベース｜トランザクションと障害回復",
   "title_vi": "Transaction: ACID, khóa, MVCC và 2相コミット",
   "body": "<p><b>トランザクション</b> là một chuỗi thao tác CSDL được xử lý như một đơn vị — ví dụ chuyển khoản = trừ tài khoản A + cộng tài khoản B. Nó phải thỏa bốn tính chất <b>ACID</b>:</p><table><thead><tr><th>Tính chất</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><b>原子性</b> (Atomicity)</td><td>Hoặc làm hết, hoặc không làm gì — không có chuyện đã trừ A mà chưa cộng B</td></tr><tr><td><b>一貫性</b> (Consistency)</td><td>Trước và sau khi thực hiện, dữ liệu vẫn nhất quán (ràng buộc được giữ, tổng tiền không đổi)</td></tr><tr><td><b>独立性</b> (Isolation)</td><td>Chạy đồng thời vẫn cho kết quả như chạy lần lượt</td></tr><tr><td><b>耐久性</b> (Durability)</td><td>Đã COMMIT thì kết quả không mất dù có sự cố</td></tr></tbody></table><p>令和4年度秋期 問30 hỏi cái <em>không</em> thuộc ACID: đáp án là <b>可用性</b> — một yếu tố của an toàn thông tin, không phải của transaction.</p><p><b>Điều khiển đồng thời.</b> Hai transaction cùng cập nhật một dữ liệu có thể làm mất cập nhật của bên kia (lost update — xem ví dụ). Cách chặn là <b>ロック</b>: <b>共有ロック</b> cho nhiều bên cùng đọc, bên muốn ghi phải chờ; <b>専有ロック</b> (còn gọi 排他ロック) chỉ cho một transaction đọc/ghi. Tuân thủ <b>2相ロック</b> — giai đoạn chỉ xin khóa, rồi giai đoạn chỉ nhả khóa; đã bắt đầu nhả thì không xin khóa mới — thì kết quả bảo đảm giống như chạy tuần tự. Đơn vị khóa (<b>粒度</b>) càng nhỏ thì càng nhiều transaction chạy song song được, nhưng chi phí quản lý khóa càng tăng. <b>MVCC</b> (多版同時実行制御) giữ nhiều phiên bản của cùng một dữ liệu: bên đọc đọc phiên bản cũ đã commit nên không phải chờ bên đang ghi (令和7年度秋期 問29).</p><p><b>2相コミット</b> dùng cho transaction trải trên nhiều CSDL. Pha 1: <b>調停者</b> (coordinator) hỏi mọi <b>参加者</b> “commit được không?” và tất cả trả lời “được”. Pha 2: 調停者 gửi quyết định commit (hoặc rollback) cho tất cả. Điểm yếu: nếu 調停者 sập <b>ngay trước khi gửi quyết định</b>, các 参加者 đã hứa “được” nên không thể tự rollback hay tự commit, chỉ biết chờ (令和6年度秋期 問27).</p>",
   "key": [
    "ACID gồm <b>原子性・一貫性・独立性・耐久性</b>; <b>可用性</b> không thuộc ACID (令和4年度秋期 問30).",
    "<b>共有ロック</b> cho đọc chung, <b>専有ロック</b> độc chiếm; tuân thủ <b>2相ロック</b> thì kết quả tương đương chạy tuần tự.",
    "<b>MVCC</b> giữ nhiều phiên bản dữ liệu để bên đọc không phải chờ bên ghi (令和7年度秋期 問29).",
    "<b>2相コミット</b>: pha 1 hỏi “commit được không”, pha 2 gửi quyết định; 調停者 sập ngay trước pha 2 thì 参加者 bị treo (令和6年度秋期 問27)."
   ],
   "terms": [
    [
     "原子性",
     "げんしせい",
     "Tính nguyên tử",
     "Transaction hoặc thực hiện toàn bộ, hoặc không thực hiện gì."
    ],
    [
     "独立性",
     "どくりつせい",
     "Tính cô lập",
     "Chạy đồng thời cho kết quả như chạy tuần tự."
    ],
    [
     "専有ロック",
     "せんゆうロック",
     "Khóa độc quyền (exclusive lock)",
     "Chỉ một transaction được đọc/ghi dữ liệu đang bị khóa (còn gọi 排他ロック)."
    ],
    [
     "2相ロック",
     "にそうロック",
     "Khóa hai pha",
     "Tách pha xin khóa và pha nhả khóa; bảo đảm kết quả như chạy tuần tự."
    ],
    [
     "MVCC",
     "",
     "Điều khiển đồng thời đa phiên bản",
     "多版同時実行制御: bên đọc đọc phiên bản cũ đã commit nên không chờ bên ghi."
    ],
    [
     "2相コミット",
     "にそうコミット",
     "Commit hai pha",
     "Điều phối commit/rollback đồng loạt cho transaction phân tán."
    ]
   ],
   "images": [
    {
     "src": "img/s0117.jpg",
     "caption": "Bảng ACID (原子性・一貫性・独立性・耐久性) và câu “không thuộc ACID: 可用性” (令和4年度秋期 問30)."
    },
    {
     "src": "img/s0118.jpg",
     "caption": "So sánh 共有ロック, 専有ロック, 2相ロック và MVCC (令和7年度秋期 問29)."
    },
    {
     "src": "img/s0119.jpg",
     "caption": "Sơ đồ 2相コミット và điểm yếu: 調停者 hỏng ngay trước khi gửi quyết định (令和6年度秋期 問27)."
    }
   ],
   "traps": [
    "Lựa chọn “可用性” nghe giống ACID nhưng là yếu tố của an toàn thông tin (機密性・完全性・可用性) — không thuộc ACID.",
    "2相ロック (khóa) và 2相コミット (transaction phân tán) là hai thứ khác nhau dù cùng có chữ “2相”.",
    "2相コミット chỉ bị treo khi 参加者 đã trả lời “được” mà chưa nhận quyết định. Sự cố xảy ra trước khi trả lời thì 参加者 vẫn tự rollback được.",
    "Khóa càng mịn (粒度 nhỏ) thì song song càng cao nhưng chi phí quản lý khóa càng lớn — đề có thể đảo quan hệ này."
   ],
   "example": {
    "q": "在庫は10個である。T1は3個、T2は5個を出庫する。ロックせずにT1読込み、T2読込み、T1書込み、T2書込みの順で処理した。最終在庫と本来の在庫を求めよ。読込み前に専有ロックを取得すると処理はどう変わるか。",
    "a": "<ol><li>T1 đọc được 10, T2 cũng đọc được 10.</li><li>T1 ghi 10 − 3 = 7.</li><li>T2 ghi 10 − 5 = 5 (tính từ giá trị cũ 10 và ghi đè lên kết quả của T1).</li></ol><p>Kết quả là <b>5</b>, trong khi đúng ra phải là 10 − 3 − 5 = <b>2</b>: cập nhật của T1 bị mất (<b>lost update</b>) — vi phạm 独立性.</p><p>Với 専有ロック: T1 khóa X trước khi đọc, T2 muốn đọc X phải chờ. T1 ghi 7, commit và nhả khóa; lúc đó T2 mới đọc được 7 và ghi 7 − 5 = <b>2</b>. Kết quả đúng bằng khi chạy lần lượt T1 → T2.</p>"
   },
   "quiz": [
    {
     "q": "トランザクションのACID特性に含まれないものはどれか。",
     "choices": [
      "原子性",
      "一貫性",
      "耐久性",
      "可用性"
     ],
     "answer": 3,
     "explain": "ACID = 原子性 (A), 一貫性 (C), 独立性 (I), 耐久性 (D). 可用性 là một yếu tố của an toàn thông tin — đúng đáp án của 令和4年度秋期 問30."
    },
    {
     "q": "2相コミットで、障害のため参加者がコミットかロールバックかを自分だけでは決定できない状況はどれか。",
     "choices": [
      "調停者が第1相の問合せを送る前に停止した",
      "第1相で参加者の一つが応答しなかったため調停者が中止を通知した",
      "全参加者がコミット可能と答えた後、決定の通知前に調停者が停止した",
      "全参加者がコミット決定を受信した後に調停者が停止した"
     ],
     "answer": 2,
     "explain": "Khi đã trả lời “được”, 参加者 phải giữ trạng thái sẵn sàng và làm theo quyết định của 調停者 — không được tự ý rollback hay commit, nên bị treo (令和6年度秋期 問27). A: chưa ai hứa gì nên tự rollback được. B: 調停者 không nhận đủ câu trả lời nên quyết định rollback. D: quyết định đã đến nơi."
    }
   ]
  },
  {
   "idx": 42,
   "t": 3828,
   "title_ja": "障害回復の2つの操作",
   "title_vi": "Khôi phục sự cố: rollback, roll forward, checkpoint (bài tập 20)",
   "body": "<p>Khi hệ thống sập, <b>障害回復</b> đưa CSDL về trạng thái đúng dựa vào <b>ログ</b> (nhật ký, còn gọi ジャーナル) — nơi ghi ảnh trước và ảnh sau của mọi cập nhật. Chỉ có hai thao tác:</p><table><thead><tr><th>Thao tác</th><th>Dùng thông tin</th><th>Mục đích</th></tr></thead><tbody><tr><td><b>ロールバック</b> (後退復帰)</td><td><b>更新前情報</b> (ảnh trước)</td><td>Hủy cập nhật của transaction <em>chưa commit</em></td></tr><tr><td><b>ロールフォワード</b> (前進復帰)</td><td><b>更新後情報</b> (ảnh sau)</td><td>Làm lại cập nhật <em>đã commit</em> nhưng chưa kịp ghi xuống đĩa</td></tr></tbody></table><p>Vì sao có cập nhật “đã commit mà chưa nằm trên đĩa”? Để chạy nhanh, DBMS giữ dữ liệu đã sửa trong bộ đệm (buffer) và chỉ ghi xuống đĩa theo đợt. Thời điểm ghi toàn bộ bộ đệm xuống đĩa là <b>チェックポイント</b>: transaction commit trước checkpoint thì kết quả đã an toàn trên đĩa, không cần làm gì (令和6年度秋期 問31). Ngược lại, lúc ghi, bộ đệm có thể chứa cả cập nhật của transaction chưa commit — chúng cũng xuống đĩa, nên sau sự cố phải hủy bằng rollback. Để log luôn đủ cho việc khôi phục, DBMS tuân theo <b>WAL</b> (ログ先行書込み): ghi log xuống đĩa <em>trước</em> dữ liệu.</p><p>Quy tắc 2 bước của bài giảng: <b>① Đã commit trước sự cố chưa?</b> Chưa → ロールバック. <b>② Nếu đã commit thì commit sau checkpoint không?</b> Sau → ロールフォワード; trước → không làm gì. Dạng bài này ra ở <b>6/10 kỳ</b> (令和3年度秋期, 令和4年度春期・秋期, 令和5年度秋期, 令和6年度春期・秋期) — xem lời giải 演習20 bên dưới.</p><p>Bổ sung kiến thức chuẩn: với <b>媒体障害</b> (hỏng đĩa), dữ liệu trên đĩa mất hết nên phải nạp lại bản sao lưu (バックアップ) rồi ロールフォワード bằng 更新後情報 ghi từ sau thời điểm sao lưu.</p>",
   "key": [
    "<b>ロールバック</b> dùng <b>更新前情報</b> để hủy cập nhật chưa commit; <b>ロールフォワード</b> dùng <b>更新後情報</b> để làm lại cập nhật đã commit.",
    "Transaction commit trước <b>チェックポイント</b> thì không cần làm gì (令和6年度秋期 問31).",
    "Thứ tự phán đoán: ① đã commit trước sự cố chưa → ② commit trước hay sau checkpoint.",
    "<b>WAL</b> (ログ先行書込み): luôn ghi log xuống đĩa trước dữ liệu.",
    "Hỏng đĩa (<b>媒体障害</b>): nạp lại バックアップ rồi ロールフォワード."
   ],
   "terms": [
    [
     "ロールバック",
     "",
     "Rollback (後退復帰)",
     "Dùng ảnh trước (更新前情報) để hủy cập nhật của transaction chưa commit."
    ],
    [
     "ロールフォワード",
     "",
     "Roll forward (前進復帰)",
     "Dùng ảnh sau (更新後情報) để làm lại cập nhật đã commit."
    ],
    [
     "チェックポイント",
     "",
     "Điểm kiểm tra (checkpoint)",
     "Thời điểm ghi toàn bộ cập nhật trong bộ đệm xuống đĩa."
    ],
    [
     "ログ先行書込み",
     "ログせんこうかきこみ",
     "Ghi log trước (WAL)",
     "Ghi log xuống đĩa trước khi ghi dữ liệu."
    ],
    [
     "媒体障害",
     "ばいたいしょうがい",
     "Sự cố phương tiện lưu trữ",
     "Hỏng đĩa; khôi phục bằng バックアップ + ロールフォワード."
    ]
   ],
   "images": [
    {
     "src": "img/s0120.jpg",
     "caption": "Hai thao tác khôi phục: ロールバック (更新前情報) và ロールフォワード (更新後情報), cùng チェックポイント và WAL."
    },
    {
     "src": "img/s0121.jpg",
     "caption": "Đề 演習20: dòng thời gian T1–T5, checkpoint (nét đứt) và thời điểm sự cố (vạch đỏ)."
    },
    {
     "src": "img/s0122.jpg",
     "caption": "Đáp án 演習20 và thứ tự phán đoán: ① đã commit chưa → ② commit sau checkpoint không."
    }
   ],
   "traps": [
    "T5 bắt đầu <b>sau</b> checkpoint và chưa commit vẫn phải ロールバック: bộ đệm có thể được ghi xuống đĩa bất cứ lúc nào, không chỉ lúc checkpoint.",
    "Đừng ghép nhầm log: rollback dùng 更新<b>前</b>情報, roll forward dùng 更新<b>後</b>情報.",
    "Transaction “vắt qua” checkpoint rồi mới commit (T2) vẫn phải ロールフォワード, vì phần cập nhật sau checkpoint có thể chưa lên đĩa."
   ],
   "example": {
    "q": "チェックポイント時に確定済みの更新は全て反映されたとする。T1はその前に完了、T2はその前に開始しその後にコミット、T3はその後に開始してコミットした。T4はその前、T5はその後に開始し、両方とも障害時に未コミットだった。各取引について、処理不要、ロールフォワード、ロールバックのいずれかを選べ。",
    "a": "<p>Áp quy tắc 2 bước — ① đã commit trước sự cố chưa? ② nếu rồi, commit sau checkpoint không?</p><table><thead><tr><th>Tx</th><th>① Commit?</th><th>② Sau CP?</th><th>Xử lý</th><th>Lý do</th></tr></thead><tbody><tr><td>T1</td><td>Có</td><td>Không</td><td><b>Không làm gì</b></td><td>Checkpoint đã ghi kết quả xuống đĩa</td></tr><tr><td>T2</td><td>Có</td><td>Có</td><td><b>ロールフォワード</b></td><td>Phần cập nhật sau checkpoint có thể chưa lên đĩa</td></tr><tr><td>T3</td><td>Có</td><td>Có</td><td><b>ロールフォワード</b></td><td>Như T2</td></tr><tr><td>T4</td><td>Không</td><td>—</td><td><b>ロールバック</b></td><td>Cập nhật trước checkpoint đã bị ghi xuống đĩa, phải hủy</td></tr><tr><td>T5</td><td>Không</td><td>—</td><td><b>ロールバック</b></td><td>Bộ đệm có thể đã được ghi xuống đĩa nên vẫn phải hủy</td></tr></tbody></table>"
   },
   "quiz": [
    {
     "q": "直近のチェックポイント後にコミットし、更新がまだデータファイルに反映されていない取引をどう回復するか。",
     "choices": [
      "更新前情報でロールバックする",
      "更新後情報でロールフォワードする",
      "チェックポイントで反映済みなので何もしない",
      "更新前情報でロールフォワードする"
     ],
     "answer": 1,
     "explain": "Đã commit nhưng commit sau checkpoint → kết quả có thể chưa lên đĩa → làm lại bằng 更新後情報 (ロールフォワード). C chỉ đúng với transaction commit trước checkpoint. D ghép sai cặp log – thao tác."
    },
    {
     "q": "チェックポイント後に開始し、障害時に未コミットの取引がデータファイルに残した変更をどう扱うか。",
     "choices": [
      "ロールバックする",
      "チェックポイント後の開始なので何もしない",
      "ロールフォワードする",
      "バックアップを読み込んで変更を再適用する"
     ],
     "answer": 0,
     "explain": "Chưa commit thì luôn ロールバック, bất kể bắt đầu khi nào: cập nhật trong bộ đệm có thể đã được ghi xuống đĩa trước khi sự cố xảy ra. B là bẫy kinh điển (trường hợp T5 của 演習20). D là cách xử lý 媒体障害."
    }
   ]
  },
  {
   "idx": 43,
   "t": 3940,
   "title_ja": "NoSQL と BASE 特性",
   "title_vi": "NoSQL, BASE, định lý CAP và nền tảng phân tích dữ liệu",
   "body": "<p><b>NoSQL</b> là nhóm CSDL không dùng mô hình bảng quan hệ, phù hợp với dữ liệu khổng lồ và có hình dạng không cố định. Bốn loại cần phân biệt (loại nào cũng đã ra đề):</p><table><thead><tr><th>Loại</th><th>Cách giữ dữ liệu</th><th>Ví dụ dùng</th></tr></thead><tbody><tr><td><b>キーバリュー型</b></td><td>1 khóa ↔ 1 giá trị (令和6年度春期 問29)</td><td>Session, cache</td></tr><tr><td><b>ドキュメント型</b></td><td>Lưu nguyên cấu trúc phân cấp như JSON; hợp với dữ liệu không đoán trước được các mục (令和5年度春期 問26)</td><td>Danh mục sản phẩm mỗi loại một bộ thuộc tính</td></tr><tr><td><b>列指向（ワイドカラム）型</b></td><td>Mỗi dòng có thể có tập cột tùy ý (令和7年度春期 問24)</td><td>Log, dữ liệu cảm biến</td></tr><tr><td><b>グラフ型</b></td><td>Node và quan hệ, biểu diễn mối liên kết (令和3年度春期)</td><td>Quan hệ bạn bè SNS, gợi ý</td></tr></tbody></table><p>NoSQL thường theo triết lý <b>BASE</b> thay cho ACID: ưu tiên luôn phục vụ được (<b>可用性</b>), chấp nhận dữ liệu giữa các node tạm thời lệch nhau; nếu không có sự cố thì cập nhật <em>rồi sẽ</em> lan tới mọi node — gọi là <b>結果整合性</b> (eventual consistency). Đây chính là mô tả đúng ở 令和7年度秋期 問26. Cơ sở lý thuyết là <b>CAP定理</b>: một hệ phân tán không thể đồng thời thỏa cả 一貫性 (C), 可用性 (A) và 分断耐性 (P — vẫn chạy khi mạng bị chia cắt); chọn A và P thì phải bỏ C (令和4年度春期 問26).</p><p><b>Nền tảng phân tích dữ liệu</b>: <b>データウェアハウス</b> tích lũy dữ liệu từ quá khứ đến hiện tại theo thời gian để phân tích; <b>データマート</b> là phần cắt ra từ đó cho một bộ phận hay mục đích cụ thể; dạng thiết kế hay dùng là <b>スタースキーマ</b> — <b>ファクトテーブル</b> (dữ liệu giao dịch như doanh số) ở giữa, xung quanh là các <b>ディメンジョンテーブル</b> (ngày, sản phẩm…) làm “góc nhìn” phân tích (令和6年度春期 問28). <b>データレイク</b> lưu dữ liệu thô nguyên dạng phát sinh, chưa qua xử lý (令和3年度春期); <b>データマイニング</b> là tìm quy luật, tương quan ẩn trong lượng dữ liệu lớn (令和4年度春期 問30).</p>",
   "key": [
    "Bốn loại NoSQL: <b>キーバリュー型</b>, <b>ドキュメント型</b> (JSON), <b>列指向（ワイドカラム）型</b>, <b>グラフ型</b>.",
    "<b>BASE</b> ưu tiên 可用性 và chấp nhận <b>結果整合性</b> — cập nhật rồi sẽ đến mọi node (令和7年度秋期 問26).",
    "<b>CAP定理</b>: không thể có đủ C, A, P cùng lúc; chọn A + P thì phải bỏ 一貫性 (令和4年度春期 問26).",
    "<b>スタースキーマ</b> = ファクトテーブル ở giữa + ディメンジョンテーブル xung quanh; <b>データレイク</b> = dữ liệu thô chưa xử lý."
   ],
   "terms": [
    [
     "結果整合性",
     "けっかせいごうせい",
     "Nhất quán cuối cùng",
     "Cập nhật không đến ngay mọi node nhưng rồi sẽ nhất quán nếu không có sự cố."
    ],
    [
     "CAP定理",
     "キャップていり",
     "Định lý CAP",
     "Hệ phân tán không thể đồng thời có đủ nhất quán, sẵn sàng và chịu phân mảnh mạng."
    ],
    [
     "データウェアハウス",
     "",
     "Kho dữ liệu",
     "Tích lũy dữ liệu lịch sử theo thời gian để phân tích."
    ],
    [
     "スタースキーマ",
     "",
     "Lược đồ hình sao",
     "Bảng sự kiện (fact) ở giữa, các bảng chiều (dimension) xung quanh."
    ],
    [
     "データレイク",
     "",
     "Hồ dữ liệu",
     "Lưu dữ liệu thô nguyên dạng phát sinh, chưa xử lý."
    ],
    [
     "データマイニング",
     "",
     "Khai phá dữ liệu",
     "Tìm quy luật, tương quan ẩn trong lượng dữ liệu lớn."
    ]
   ],
   "images": [
    {
     "src": "img/s0123.jpg",
     "caption": "Bốn loại NoSQL kèm số câu đề, BASE (結果整合性) và định lý CAP."
    },
    {
     "src": "img/s0124.jpg",
     "caption": "Thuật ngữ nền tảng phân tích: データウェアハウス, スタースキーマ, データマート, データレイク, データマイニング."
    }
   ],
   "traps": [
    "BASE không bảo đảm đọc ở node nào cũng ra giá trị mới nhất ngay lập tức — lựa chọn “mọi node luôn nhất quán tức thời” là nhất quán mạnh, không phải BASE.",
    "Ba yếu tố của CAP là 一貫性・可用性・分断耐性; 耐久性 là chữ D của ACID, không thuộc CAP.",
    "データマート là phần cắt ra từ データウェアハウス cho một bộ phận; nơi chứa dữ liệu thô chưa xử lý là データレイク — đừng đảo."
   ],
   "example": {
    "q": "次の用途に適したNoSQLのデータモデルを答えよ。① セッションIDでの検索、② 商品ごとに異なる属性をもつJSONの格納、③ SNSでの友人の友人の探索、④ 機器ごとに異なる列をもつセンサー記録の管理。",
    "a": "<ul><li>(a) Chỉ cần tra 1 khóa → 1 giá trị → <b>キーバリュー型</b>.</li><li>(b) Cấu trúc phân cấp, các mục không đoán trước được → <b>ドキュメント型</b>.</li><li>(c) Bản chất là duyệt các mối liên kết giữa các node → <b>グラフ型</b>.</li><li>(d) Mỗi dòng có tập cột tùy ý → <b>列指向（ワイドカラム）型</b>.</li></ul><p>Cách nhớ: nhìn vào “hình dạng” của dữ liệu và cách truy cập — khóa đơn, tài liệu lồng nhau, mạng liên kết, hay dòng có tập cột thay đổi.</p>"
   },
   "quiz": [
    {
     "q": "NoSQLで用いられるBASEの考え方に合う説明はどれか。",
     "choices": [
      "一連の処理を全て行うか全く行わない",
      "全ての更新を常に全ノードへ即時反映する",
      "データを表で管理しSQLで操作する",
      "可用性を重視し、更新が止まり通信が正常なら最終的に各ノードの値が一致する"
     ],
     "answer": 3,
     "explain": "BASE = Basically Available, Soft state, Eventually consistent: ưu tiên 可用性 và chấp nhận 結果整合性 (令和7年度秋期 問26). A là 原子性 của ACID; B là nhất quán mạnh — chính là thứ BASE hy sinh; C mô tả CSDL quan hệ."
    },
    {
     "q": "CAP定理によると、ネットワーク分断時にも可用性を優先する分散データベースでは、どの性質を常に保証することができないか。",
     "choices": [
      "一貫性",
      "可用性",
      "分断耐性",
      "耐久性"
     ],
     "answer": 0,
     "explain": "Ba yếu tố C, A, P không thể có đủ cùng lúc; chọn A và P thì bỏ C (一貫性) — 令和4年度春期 問26. 耐久性 là chữ D của ACID, không nằm trong CAP."
    }
   ]
  }
 ]
});
