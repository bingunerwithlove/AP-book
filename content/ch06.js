BOOK.add({
 "id": "ch06",
 "num": 6,
 "title_ja": "システム開発技術",
 "title_vi": "Kỹ thuật phát triển hệ thống",
 "intro": "<p>Chương này đi theo vòng đời phần mềm: mô hình phát triển và V字モデル, 要件定義 (機能・非機能), UML và hướng đối tượng, 結合度 của module, bảng quyết định, các mức test và tiêu chí phủ (網羅), ước lượng bug còn sót, review và bảo trì, cuối cùng là アジャイル (スクラム, XP) và DevOps. Ở 午前, các câu của lĩnh vực này nằm ngay sau phần セキュリティ (các mã đề trên slide chủ yếu là 問45〜問50), trong đó アジャイル xuất hiện 7/10 kỳ — chủ đề ra nhiều nhất của chương. Ở 午後, đây là nền cho câu tự chọn về phát triển hệ thống, ví dụ Observer パターン ở 令和6年度春期 午後 問8.</p>",
 "sections": [
  {
   "idx": 63,
   "t": 5808,
   "title_ja": "第6章 システム開発技術｜要件定義と設計",
   "title_vi": "Mô hình phát triển, V字モデル và yêu cầu chức năng / phi chức năng",
   "body": "<p>Chương 6 nói về cách làm ra hệ thống. Có vài <b>mô hình phát triển</b> chính:</p>\n<table><thead><tr><th>モデル</th><th>Cách tiến hành</th><th>Hợp với</th></tr></thead><tbody>\n<tr><td>ウォーターフォール</td><td>要件定義 → 設計 → 製造 → テスト, tuần tự, đi một lượt</td><td>Dự án lớn, yêu cầu rõ ràng</td></tr>\n<tr><td>プロトタイピング</td><td>Cho xem bản mẫu để xác nhận yêu cầu</td><td>Yêu cầu người dùng còn mơ hồ</td></tr>\n<tr><td>スパイラル</td><td>Lặp thiết kế – làm thử – đánh giá, lớn dần</td><td>Dự án rủi ro lớn</td></tr>\n<tr><td>アジャイル</td><td>Mỗi chu kỳ ngắn (スプリント) làm ra phần mềm chạy được rồi cải tiến</td><td>Yêu cầu thay đổi nhiều</td></tr>\n</tbody></table>\n<p>アジャイル ra 7/10 kỳ — chủ đề nặng ký nhất chương — nên được gom lại ở cuối chương. Với ウォーターフォール, mỗi công đoạn thiết kế có một mức test kiểm chứng tương ứng, gọi là <b>V字モデル</b>: nhánh trái đi xuống là “định nghĩa”, nhánh phải đi lên là “kiểm chứng điều đã định nghĩa ở cùng độ cao”.</p>\n<div class=\"formula\">要件定義 ↔ システムテスト<br>設計 ↔ 結合テスト<br>詳細設計 ↔ 単体テスト</div>\n<p>Yêu cầu chia 2 loại. <b>機能要件</b>: hệ thống <em>làm gì</em> (đăng ký đơn hàng, xuất hoá đơn). <b>非機能要件</b>: làm <em>với chất lượng thế nào</em> — 性能, 信頼性, 使用性, 保守性, セキュリティ, 移行性. <b>使用性</b> là độ dễ dùng: “thao tác được màn hình mới sau tối đa 4 giờ đào tạo” (令和4年度春期 問65), “người dùng học được cách dùng trong vòng 1 giờ” (令和6年度秋期 問48). Đối chiếu: “batch ban đêm xong trong 8 giờ” là 性能, còn “phục hồi trong 144 giờ khi có thảm hoạ” thuộc phía 信頼性. <b>ペルソナ</b> là nhân vật giả định mô tả người dùng điển hình của từng vai trò (令和7年度秋期 問46).</p>",
   "key": [
    "<b>V字モデル</b> ghép 要件定義 ↔ システムテスト, 設計 ↔ 結合テスト, 詳細設計 ↔ 単体テスト — mỗi công đoạn thiết kế được kiểm chứng bởi một mức test tương ứng.",
    "<b>機能要件</b> là hệ thống làm gì; <b>非機能要件</b> là làm với chất lượng thế nào (性能・信頼性・使用性・保守性・セキュリティ・移行性).",
    "“Thao tác được màn hình mới sau tối đa 4 giờ đào tạo” hay “học cách dùng trong 1 giờ” là ví dụ của <b>使用性</b>.",
    "<b>ペルソナ</b> là nhân vật giả định đại diện cho người dùng điển hình của từng vai trò."
   ],
   "terms": [
    [
     "ウォーターフォールモデル",
     "",
     "Mô hình thác nước",
     "Đi tuần tự 要件定義 → 設計 → 製造 → テスト một lượt; hợp dự án lớn, yêu cầu rõ."
    ],
    [
     "プロトタイピング",
     "",
     "Phát triển bằng mẫu thử",
     "Cho người dùng xem bản mẫu để xác nhận yêu cầu khi yêu cầu còn mơ hồ."
    ],
    [
     "スパイラルモデル",
     "",
     "Mô hình xoắn ốc",
     "Lặp thiết kế – làm thử – đánh giá, lớn dần; hợp dự án rủi ro cao."
    ],
    [
     "V字モデル",
     "ブイじモデル",
     "Mô hình chữ V",
     "Ghép mỗi công đoạn thiết kế với một mức kiểm thử tương ứng."
    ],
    [
     "非機能要件",
     "ひきのうようけん",
     "Yêu cầu phi chức năng",
     "Chất lượng: hiệu năng, độ tin cậy, tính dễ dùng, khả năng bảo trì, bảo mật, chuyển đổi."
    ],
    [
     "ペルソナ",
     "",
     "Persona (chân dung người dùng)",
     "Nhân vật giả định đại diện cho người dùng điển hình của từng vai trò."
    ]
   ],
   "images": [
    {
     "src": "img/s0178.jpg",
     "caption": "Bảng 4 mô hình phát triển và tình huống phù hợp; dòng cuối là các cặp tương ứng của V字モデル."
    },
    {
     "src": "img/s0179.jpg",
     "caption": "機能要件 và 非機能要件, ví dụ 使用性 kèm mã đề, định nghĩa ペルソナ."
    }
   ],
   "traps": [
    "Ghép sai V字モデル: theo bài giảng, 要件定義 đi với システムテスト và 詳細設計 đi với 単体テスト — đừng đảo hai đầu.",
    "“Batch ban đêm xong trong 8 giờ” là 性能, “phục hồi trong 144 giờ sau thảm hoạ” thuộc 信頼性 — không phải 使用性 dù cũng là con số giờ.",
    "プロトタイピング hợp khi yêu cầu mơ hồ, スパイラル hợp khi rủi ro lớn — đề hay tráo cột “tình huống phù hợp”."
   ],
   "example": {
    "q": "以下を機能要件、又は非機能要件の性能・信頼性・使用性・移行性に分類せよ。① 受注登録と請求書印刷ができる。② 新人が4時間以内の訓練で操作できる。③ 取引の95％が3秒以内に応答する。④ 災害後144時間以内に業務を再開できる。⑤ 旧システムのデータを週末の間に移行できる。",
    "a": "<ol><li><b>機能要件</b> — mô tả hệ thống <em>làm gì</em>.</li><li><b>使用性</b> — độ dễ học, dễ dùng (令和4年度春期 問65).</li><li><b>性能</b> — tốc độ, thời gian phản hồi.</li><li><b>信頼性</b> — khả năng phục hồi, duy trì hoạt động.</li><li><b>移行性</b> — chuyển đổi từ hệ thống cũ.</li></ol><p>Cách làm nhanh: câu mô tả một <em>chức năng nghiệp vụ</em> → 機能要件; câu là con số về <em>chất lượng</em> (giây, giờ, %) → 非機能要件, rồi xem con số đó đo cái gì.</p>"
   },
   "quiz": [
    {
     "q": "非機能要件のうち使用性に関するものはどれか。",
     "choices": [
      "受注データを登録し、請求書を発行できる",
      "4時間以内のトレーニングで、新しい画面を操作できるようになる",
      "夜間バッチ処理が8時間以内に終了する",
      "災害発生時に、144時間以内に業務を再開できる"
     ],
     "answer": 1,
     "explain": "使用性 là độ dễ học, dễ dùng (令和4年度春期 問65). A là 機能要件, C là 性能, D thuộc 信頼性 — các con số giờ ở C, D dễ làm chọn nhầm, hãy xem con số đó đo cái gì."
    },
    {
     "q": "講義で示されたV字モデルで、要件定義に対応するテストはどれか。",
     "choices": [
      "システムテスト",
      "結合テスト",
      "単体テスト",
      "回帰テスト"
     ],
     "answer": 0,
     "explain": "要件定義 ↔ システムテスト, 設計 ↔ 結合テスト, 詳細設計 ↔ 単体テスト. 回帰テスト là test lại sau khi sửa đổi, không phải một tầng của chữ V."
    }
   ]
  },
  {
   "idx": 64,
   "t": 5890,
   "title_ja": "UML の図",
   "title_vi": "Sơ đồ UML, hướng đối tượng và độ ghép nối module",
   "body": "<p>Đề về <b>UML</b> thường ghép “tên sơ đồ ↔ thứ nó biểu diễn”: ユースケース図 (actor và chức năng hệ thống cung cấp), クラス図 (thuộc tính, thao tác của lớp và quan hệ giữa các lớp), <b>オブジェクト図</b> (quan hệ giữa các instance <em>tại một thời điểm</em>, 令和7年度秋期 問47), <b>シーケンス図</b> (trao đổi message theo thời gian), <b>アクティビティ図</b> (luồng xử lý gồm rẽ nhánh, song song, đồng bộ — ra 3 lần), <b>状態マシン図</b> (trạng thái của một đối tượng thay đổi theo sự kiện). Mẹo: クラス図 giống định nghĩa class trong code, オブジェクト図 giống ảnh chụp bộ nhớ lúc dừng ở breakpoint.</p>\n<p><b>オブジェクト指向</b> gộp dữ liệu và thao tác trên dữ liệu thành đối tượng. <b>カプセル化</b>: che giấu bên trong, chỉ cho dùng qua thao tác đã định. <b>継承</b>: lớp con (サブクラス) thừa hưởng tính chất của lớp cha (スーパークラス). <b>オーバーライド</b>: lớp con định nghĩa lại thao tác thừa hưởng (令和6年度春期 問45). <b>多相性</b>: cùng một lệnh, mỗi đối tượng hành xử khác nhau. <b>集約</b>: quan hệ toàn thể – bộ phận (ô tô và lốp). <b>デザインパターン</b> là các mẫu thiết kế hay gặp; 令和6年度春期 午後 問8 ra <b>Observer</b>: khi trạng thái thay đổi thì thông báo cho các đối tượng đã đăng ký.</p>\n<p>Khi chia chương trình thành module, mức phụ thuộc giữa các module là <b>結合度</b> — càng <b>thấp</b> càng tốt (module độc lập, sửa chỗ này không vỡ chỗ kia). Thứ tự từ tốt nhất tới tệ nhất:</p>\n<div class=\"formula\">データ結合 → スタンプ結合 → 制御結合 → 外部結合 → 共通結合 → 内容結合</div>\n<p>Tốt nhất là <b>データ結合</b>: chỉ truyền đúng các mục dữ liệu cần qua tham số. Tệ nhất là <b>内容結合</b>: tham chiếu thẳng vào bên trong module khác. Ngược với 結合度, <b>モジュール強度</b> càng <b>cao</b> càng tốt, tốt nhất là 機能的強度 (module chỉ làm một chức năng). 結合度 ra liền 3 năm ở kỳ 春期 (令和4・5・6年度春期 問46) — ít nhất phải chắc câu “データ結合 có độ độc lập cao nhất”.</p>",
   "key": [
    "<b>アクティビティ図</b> là luồng xử lý (rẽ nhánh, song song, đồng bộ), <b>シーケンス図</b> là trao đổi message theo thời gian, <b>状態マシン図</b> là trạng thái của một đối tượng thay đổi theo sự kiện, <b>オブジェクト図</b> là quan hệ giữa các instance tại một thời điểm.",
    "<b>オーバーライド</b> là việc サブクラス định nghĩa lại (再定義) thao tác của スーパークラス (令和6年度春期 問45).",
    "<b>結合度</b> càng thấp càng tốt: <b>データ結合</b> (chỉ truyền các mục dữ liệu cần qua tham số) là tốt nhất, <b>内容結合</b> (tham chiếu thẳng vào bên trong module khác) là tệ nhất.",
    "<b>モジュール強度</b> thì ngược lại, càng cao càng tốt; tốt nhất là 機能的強度."
   ],
   "terms": [
    [
     "アクティビティ図",
     "アクティビティず",
     "Sơ đồ hoạt động",
     "Mô tả luồng xử lý gồm rẽ nhánh, xử lý song song, đồng bộ."
    ],
    [
     "シーケンス図",
     "シーケンスず",
     "Sơ đồ tuần tự",
     "Trao đổi message giữa các đối tượng theo trục thời gian."
    ],
    [
     "オブジェクト図",
     "オブジェクトず",
     "Sơ đồ đối tượng",
     "Quan hệ giữa các instance tại một thời điểm."
    ],
    [
     "カプセル化",
     "カプセルか",
     "Đóng gói",
     "Gộp dữ liệu và thao tác, che giấu bên trong, chỉ cho dùng qua thao tác đã định."
    ],
    [
     "オーバーライド",
     "",
     "Ghi đè (override)",
     "Lớp con định nghĩa lại thao tác thừa hưởng từ lớp cha."
    ],
    [
     "データ結合",
     "データけつごう",
     "Ghép nối dữ liệu",
     "Chỉ truyền các mục dữ liệu cần thiết qua tham số — 結合度 thấp nhất (tốt nhất)."
    ]
   ],
   "images": [
    {
     "src": "img/s0180.jpg",
     "caption": "Bảng 6 sơ đồ UML và thứ chúng biểu diễn; アクティビティ図 ra 3 lần."
    },
    {
     "src": "img/s0181.jpg",
     "caption": "Thuật ngữ hướng đối tượng: カプセル化, 継承, オーバーライド, 多相性, 集約; Observer パターン."
    },
    {
     "src": "img/s0182.jpg",
     "caption": "Thứ tự 結合度 từ thấp (データ結合, tốt) đến cao (内容結合, tệ); モジュール強度 thì cao là tốt."
    }
   ],
   "traps": [
    "“Truyền cả cấu trúc dữ liệu rồi chỉ dùng một phần” là スタンプ結合, không phải データ結合.",
    "結合度 thì thấp là tốt, nhưng モジュール強度 thì cao là tốt — đừng đảo chiều.",
    "オーバーライド (lớp con định nghĩa lại thao tác của lớp cha) khác オーバーロード (cùng tên nhưng khác tham số).",
    "クラス図 mô tả cấu trúc lớp; オブジェクト図 mô tả các instance cụ thể tại một thời điểm."
   ],
   "example": {
    "q": "AがBを呼び出す次の例について、結合の種類を答え、独立性が高い順に並べよ。① 顧客コードと金額だけを渡す。② 20項目のレコードを渡しBは2項目を使う。③ 処理を切り替えるフラグを渡す。④ 外部宣言した単一の変数を共有する。⑤ 複数の構造体を含む共通領域を読み書きする。⑥ AがBの内部に直接入り局所変数を変更する。",
    "a": "<p>1 → <b>データ結合</b>, 2 → <b>スタンプ結合</b>, 3 → <b>制御結合</b>, 4 → <b>外部結合</b>, 5 → <b>共通結合</b>, 6 → <b>内容結合</b>. Thứ tự này cũng chính là thứ tự từ độc lập nhất (結合度 thấp) đến kém nhất.</p><p>Lý do: càng xuống dưới, hai module càng phải biết nhiều về nhau (cấu trúc dữ liệu, logic điều khiển, biến dùng chung, thậm chí code bên trong), nên sửa một module dễ làm hỏng module kia. 外部結合 và 共通結合 hay bị đảo: 外部 dùng chung <em>một</em> dữ liệu đơn, còn 共通 dùng chung <em>cả vùng</em> nhiều dữ liệu (cấu trúc) nên tệ hơn.</p>"
   },
   "quiz": [
    {
     "q": "モジュール間の結合度が最も低く、独立性が最も高いものはどれか。",
     "choices": [
      "共通域に定義した複数のデータを参照し合う",
      "相手のモジュールの内部を直接参照する",
      "処理を切り替える制御用の引数を渡す",
      "必要なデータ項目だけを引数で渡す"
     ],
     "answer": 3,
     "explain": "D là データ結合 — tốt nhất. A là 共通結合, B là 内容結合 (tệ nhất), C là 制御結合. Chủ đề này ra 3 năm liền ở 春期 問46."
    },
    {
     "q": "UMLで、分岐や並行処理を含む業務の流れを表す図はどれか。",
     "choices": [
      "シーケンス図",
      "アクティビティ図",
      "状態マシン図",
      "オブジェクト図"
     ],
     "answer": 1,
     "explain": "アクティビティ図 = luồng xử lý, rẽ nhánh, song song, đồng bộ (ra 3 lần). シーケンス図 là trao đổi message theo thời gian, 状態マシン図 là thay đổi trạng thái của một đối tượng, オブジェクト図 là quan hệ giữa các instance tại một thời điểm."
    }
   ]
  },
  {
   "idx": 65,
   "t": 5990,
   "title_ja": "決定表・状態遷移表・CRUD",
   "title_vi": "Bảng quyết định, bảng chuyển trạng thái và ma trận CRUD",
   "body": "<p>Trong thiết kế có 3 loại bảng hay ra đề.</p>\n<p><b>決定表（デシジョンテーブル）</b> liệt kê mọi tổ hợp điều kiện (Y/N) và hành động được thực hiện (X) cho từng tổ hợp (令和5年度春期 問47). Nửa trên là các dòng điều kiện, nửa dưới là các dòng hành động, mỗi cột là một “quy tắc”. Với n điều kiện có/không thì có 2ⁿ cột — vì liệt kê đủ 2ⁿ trường hợp nên bảng quyết định giúp <b>không bỏ sót tổ hợp</b>, rất hợp để thiết kế logic giảm giá, phí, phân quyền… và để sinh test case.</p>\n<p><b>状態遷移表</b>: hàng là trạng thái hiện tại, cột là sự kiện, ô giao nhau là trạng thái kế tiếp (令和3年度春期). Ví dụ máy bán hàng: trạng thái “chờ” + sự kiện “bỏ tiền” → “chờ chọn hàng”.</p>\n<p><b>CRUDマトリクス</b>: bảng chức năng × thực thể (エンティティ), mỗi ô ghi chức năng đó Create (生成), Read (参照), Update (更新), Delete (削除) thực thể nào (令和3年度秋期 問46). CRUD là chữ cái đầu của 4 thao tác.</p>\n<table><thead><tr><th>Chức năng ＼ エンティティ</th><th>顧客</th><th>受注</th><th>商品</th></tr></thead><tbody>\n<tr><td>顧客登録</td><td>C</td><td></td><td></td></tr>\n<tr><td>受注入力</td><td>R</td><td>C</td><td>R</td></tr>\n<tr><td>受注変更</td><td></td><td>RU</td><td>R</td></tr>\n<tr><td>商品マスタ保守</td><td></td><td></td><td>CRUD</td></tr>\n</tbody></table>\n<p>Đọc theo cột: nếu một thực thể không có chữ C ở chức năng nào, nghĩa là không ai tạo ra nó — thiết kế đang thiếu chức năng. Ở bảng trên, 顧客 và 受注 không có chữ D: cần xem có thiếu chức năng xoá không. Đề hay hỏi kiểu “từ ma trận này phát hiện được điều gì”.</p>",
   "key": [
    "<b>決定表</b> (デシジョンテーブル) liệt kê mọi tổ hợp điều kiện Y/N và hành động thực hiện (X) cho từng tổ hợp; n điều kiện nhị phân cho 2ⁿ tổ hợp nên không sót trường hợp.",
    "<b>状態遷移表</b> xác định trạng thái kế tiếp từ (trạng thái hiện tại × sự kiện).",
    "<b>CRUDマトリクス</b> cho biết mỗi chức năng Create/Read/Update/Delete thực thể nào — dùng để phát hiện dữ liệu không ai tạo, không ai xoá hoặc không ai dùng."
   ],
   "terms": [
    [
     "決定表（デシジョンテーブル）",
     "けっていひょう",
     "Bảng quyết định",
     "Bảng tổ hợp điều kiện (Y/N) và hành động (X) tương ứng."
    ],
    [
     "状態遷移表",
     "じょうたいせんいひょう",
     "Bảng chuyển trạng thái",
     "Từ trạng thái hiện tại và sự kiện xác định trạng thái kế tiếp."
    ],
    [
     "CRUDマトリクス",
     "クラッドマトリクス",
     "Ma trận CRUD",
     "Bảng chức năng × thực thể, mỗi ô ghi C/R/U/D."
    ],
    [
     "エンティティ",
     "",
     "Thực thể",
     "Đối tượng dữ liệu được quản lý (khách hàng, đơn hàng, sản phẩm…)."
    ]
   ],
   "images": [
    {
     "src": "img/s0183.jpg",
     "caption": "Định nghĩa 決定表, 状態遷移表, CRUDマトリクス kèm mã đề."
    },
    {
     "src": "img/s0184.jpg",
     "caption": "Đề 演習27: 3 điều kiện giảm giá 3% được áp dụng đồng thời."
    },
    {
     "src": "img/s0185.jpg",
     "caption": "Đáp án 演習27: 2 mũ 3 = 8 tổ hợp; ① Y, ② N, ③ Y → 6%."
    }
   ],
   "traps": [
    "Số tổ hợp của 3 điều kiện Y/N là 2³ = 8, không phải 3 × 2 = 6 hay 3! = 6.",
    "Đọc kỹ ngưỡng: 5万円 không thoả “từ 10万円 trở lên” — điều kiện ② là N.",
    "Đề nói các điều kiện “áp dụng đồng thời” thì cộng dồn các mức giảm (3% + 3%); nếu đề nói chỉ áp dụng mức cao nhất thì cách tính khác."
   ],
   "example": {
    "q": "上得意客なら3％、購入額が10万円以上なら3％、現金払いなら3％を加算して割り引く。条件の組合せは何通りか。上得意客が5万円の品物を現金で買う場合の割引率を求めよ。",
    "a": "<p><b>(1)</b> Mỗi điều kiện chỉ có Y hoặc N → 2 × 2 × 2 = 2³ = <b>8 tổ hợp</b>.</p><p><b>(2)</b> ① khách thân thiết: <b>Y</b>; ② 5万円 &lt; 10万円: <b>N</b>; ③ tiền mặt: <b>Y</b> → 3% + 3% = <b>6%</b> (quy tắc 3 trong bảng).</p><table><thead><tr><th>Quy tắc</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody><tr><td>① 上得意客</td><td>Y</td><td>Y</td><td>Y</td><td>Y</td><td>N</td><td>N</td><td>N</td><td>N</td></tr><tr><td>② 10万円以上</td><td>Y</td><td>Y</td><td>N</td><td>N</td><td>Y</td><td>Y</td><td>N</td><td>N</td></tr><tr><td>③ 現金</td><td>Y</td><td>N</td><td>Y</td><td>N</td><td>Y</td><td>N</td><td>Y</td><td>N</td></tr><tr><td>値引き率</td><td>9%</td><td>6%</td><td>6%</td><td>3%</td><td>6%</td><td>3%</td><td>3%</td><td>0%</td></tr></tbody></table><p>Trong bảng quyết định thật, nửa dưới là các dòng hành động và ghi “X” vào ô được thực hiện; ở đây gộp thành một dòng 値引き率 cho gọn. Viết đủ 8 cột chính là cách bảo đảm không sót tổ hợp nào.</p>"
   },
   "quiz": [
    {
     "q": "Y又はNをとる独立な条件が四つある。決定表の規則の組合せは最大何通りか。",
     "choices": [
      "8",
      "12",
      "16",
      "24"
     ],
     "answer": 2,
     "explain": "2⁴ = 16. 8 là 2³ (nhầm số điều kiện); 24 = 4! là số cách sắp xếp thứ tự, không phải số tổ hợp Y/N; 12 không tương ứng với cách đếm nào đúng."
    },
    {
     "q": "上得意客、10万円以上の購入、現金払いの各条件につき3％ずつ加算して割り引く。上得意客でない客が12万円をクレジットカードで支払うとき、割引率は何％か。",
     "choices": [
      "0%",
      "3%",
      "6%",
      "9%"
     ],
     "answer": 1,
     "explain": "① N (không phải 上得意客), ② Y (12万円 ≥ 10万円), ③ N (thẻ, không phải tiền mặt) → chỉ ② được áp dụng → 3% (quy tắc 6 trong bảng 演習27). Chọn 6% là quên rằng thẻ không phải tiền mặt."
    }
   ]
  },
  {
   "idx": 66,
   "t": 6075,
   "title_ja": "第6章 システム開発技術｜テストと品質",
   "title_vi": "Các mức kiểm thử, hộp đen – hộp trắng và tiêu chí phủ",
   "body": "<p>Test đi từ <b>đơn vị nhỏ đến lớn</b>: <b>単体テスト</b> (từng module) → <b>結合テスト</b> (ghép module) → <b>システムテスト</b> (cả hệ thống có thoả yêu cầu không) → <b>運用テスト・受入れテスト</b> (người dùng kiểm tra bằng luồng nghiệp vụ thật). Mỗi khi sửa đổi thì chạy <b>回帰テスト</b> để chắc chỗ khác không bị ảnh hưởng.</p>\n<p>Khi 結合テスト theo <b>トップダウン</b> (từ module trên xuống), module dưới chưa làm xong được thay bằng <b>スタブ</b> — module giả “bị gọi”, trả về giá trị cố định. Theo <b>ボトムアップ</b>, module trên chưa có được thay bằng <b>ドライバ</b> — module giả “gọi xuống” module cần test. Nhớ: <b>スタブは下、ドライバは上</b>.</p>\n<p><b>ブラックボックステスト</b> chỉ nhìn input/output (đặc tả): <b>同値分割</b> chia input thành các nhóm được xử lý giống nhau rồi thử một giá trị đại diện mỗi nhóm; <b>限界値分析（境界値分析）</b> thử giá trị sát biên — phạm vi hợp lệ 1〜100 thì thử 0, 1, 100, 101, vì lỗi hay nằm ở chỗ viết nhầm <code>&lt;</code> với <code>&lt;=</code>. <b>ホワイトボックステスト</b> nhìn cấu trúc bên trong; tiêu chí phủ (網羅) ra 3/10 kỳ:</p>\n<ul><li><b>命令網羅（C0）</b>: mọi lệnh chạy ít nhất 1 lần.</li><li><b>判定条件網羅（C1, 分岐網羅）</b>: mọi điểm rẽ nhánh đi qua cả 真 và 偽 ít nhất 1 lần.</li><li><b>条件網羅</b>: mỗi điều kiện con trong biểu thức điều kiện nhận cả 真 và 偽.</li></ul>\n<p>Ví dụ trên slide: hai điểm rẽ nhánh nối tiếp “A &gt; 0 thì làm X” và “B = 0 thì làm Y”. Case (A = 1, B = 0) đi qua cả X và Y nên <b>1 case là đủ cho C0</b>. Nhưng C1 cần cả nhánh No của hai điểm rẽ nhánh, nên thêm (A = 0, B = 1) → <b>tối thiểu 2 case</b>. Đề kiểu này luôn hỏi số case <em>tối thiểu</em>.</p>",
   "key": [
    "Trong 結合テスト, <b>トップダウン</b> dùng <b>スタブ</b> thay cho module cấp dưới chưa làm xong, <b>ボトムアップ</b> dùng <b>ドライバ</b> thay cho module cấp trên (スタブは下、ドライバは上).",
    "<b>限界値分析</b> với phạm vi hợp lệ 1〜100 thì thử 0, 1, 100, 101 — giá trị ngay hai bên mỗi biên.",
    "<b>命令網羅（C0）</b> là mọi lệnh chạy ít nhất 1 lần; <b>判定条件網羅（C1）</b> là mọi điểm rẽ nhánh đều đi qua cả nhánh 真 và 偽 ít nhất 1 lần.",
    "Với 2 điểm rẽ nhánh nối tiếp (A &gt; 0 → X, B = 0 → Y), C0 cần tối thiểu 1 case còn C1 cần tối thiểu 2 case."
   ],
   "terms": [
    [
     "スタブ",
     "",
     "Stub (module giả bị gọi)",
     "Thay cho module cấp dưới chưa hoàn thành khi test トップダウン."
    ],
    [
     "ドライバ",
     "",
     "Driver (module giả gọi xuống)",
     "Gọi module cần test, thay cho module cấp trên khi test ボトムアップ."
    ],
    [
     "同値分割",
     "どうちぶんかつ",
     "Phân lớp tương đương",
     "Chia input thành nhóm cùng cách xử lý, thử một giá trị đại diện mỗi nhóm."
    ],
    [
     "限界値分析",
     "げんかいちぶんせき",
     "Phân tích giá trị biên",
     "Thử các giá trị ở ranh giới giữa nhóm hợp lệ và không hợp lệ."
    ],
    [
     "命令網羅（C0）",
     "めいれいもうら",
     "Phủ câu lệnh",
     "Mọi câu lệnh được thực thi ít nhất một lần."
    ],
    [
     "判定条件網羅（C1）",
     "はんていじょうけんもうら",
     "Phủ nhánh (分岐網羅)",
     "Mỗi điểm rẽ nhánh đều đi qua cả kết quả đúng và sai."
    ]
   ],
   "images": [
    {
     "src": "img/s0187.jpg",
     "caption": "Các loại test và vai trò スタブ (thay module dưới) / ドライバ (thay module trên) trong 結合テスト."
    },
    {
     "src": "img/s0188.jpg",
     "caption": "Hộp đen và hộp trắng cùng kỹ thuật tiêu biểu; ví dụ 限界値分析 với phạm vi 1〜100."
    },
    {
     "src": "img/s0189.jpg",
     "caption": "Lưu đồ 2 điểm rẽ nhánh: C0 cần 1 case, C1 cần tối thiểu 2 case."
    }
   ],
   "traps": [
    "Đảo スタブ và ドライバ: スタブ thay module <b>dưới</b> (được gọi), ドライバ thay module <b>trên</b> (gọi xuống).",
    "限界値分析 với 1〜100 mà chỉ thử 1 và 100 là thiếu — phải thử cả 0 và 101 (giá trị không hợp lệ sát biên).",
    "Đề hỏi số case <b>tối thiểu</b>: C0 chỉ cần 1 nếu một case đi qua được mọi lệnh; C1 không đòi đủ 4 tổ hợp.",
    "条件網羅 (mỗi điều kiện con đúng/sai) khác 判定条件網羅 (kết quả của cả điểm rẽ nhánh đúng/sai)."
   ],
   "example": {
    "q": "「A＞0ならXを実行する」に続いて「B＝0ならYを実行する」という独立した二つの判定がある。偽の場合は処理を飛ばして先へ進む。⑴ 命令網羅（C0）、⑵ 判定条件網羅（C1）を満たす最小テストケース数を求めよ。",
    "a": "<table><thead><tr><th>Case</th><th>A &gt; 0</th><th>B = 0</th><th>Lệnh được chạy</th></tr></thead><tbody><tr><td>① A = 1, B = 0</td><td>真</td><td>真</td><td>X, Y</td></tr><tr><td>② A = 0, B = 1</td><td>偽</td><td>偽</td><td>(không có)</td></tr></tbody></table><ol><li><b>C0</b>: chỉ có 2 lệnh X và Y; case ① đi qua cả hai → <b>tối thiểu 1 case</b>.</li><li><b>C1</b>: mỗi điểm rẽ nhánh phải có cả 真 và 偽. Case ① cho 真/真, nên cần thêm một case cho 偽/偽 là case ② → <b>tối thiểu 2 case</b>. Không cần 4 case (đủ mọi tổ hợp) vì C1 không đòi mọi tổ hợp giữa các điểm rẽ nhánh.</li></ol>"
   },
   "quiz": [
    {
     "q": "有効な入力が1以上100以下の整数である。上下限のすぐ内側と外側を確認する限界値分析の組合せはどれか。",
     "choices": [
      "1, 50, 100",
      "0, 1, 100, 101",
      "−1, 0, 101, 102",
      "1, 100"
     ],
     "answer": 1,
     "explain": "Thử ngay hai bên mỗi biên: 0 và 1 (biên dưới), 100 và 101 (biên trên). A trộn với 同値分割 (giá trị đại diện 50); D thiếu các giá trị không hợp lệ sát biên; C lệch khỏi biên một bước."
    },
    {
     "q": "ボトムアップ結合テストで、未完成の上位モジュールの代わりに下位モジュールを呼び出すものはどれか。",
     "choices": [
      "スタブ",
      "テストデータジェネレータ",
      "デバッガ",
      "ドライバ"
     ],
     "answer": 3,
     "explain": "ボトムアップ test từ module dưới lên, nên cần ドライバ đóng vai module trên để gọi xuống. スタブ là bẫy: nó thay module <b>dưới</b> khi test トップダウン. B, C là công cụ hỗ trợ test chứ không thay thế module."
    }
   ]
  },
  {
   "idx": 67,
   "t": 6170,
   "title_ja": "残っているバグを推定する",
   "title_vi": "Ước lượng số bug còn sót: cài lỗi và đường cong tin cậy",
   "body": "<p>Gần cuối giai đoạn test, câu hỏi là “đã đủ chưa?” — tức ước lượng <b>còn bao nhiêu bug</b>. Có 2 cách hay ra đề.</p>\n<p><b>エラー埋込み法</b>: cố ý cài một số lỗi đã biết vào chương trình (người test không biết lỗi nào được cài), rồi test bình thường. Giả định then chốt: lỗi thật được tìm thấy <b>với cùng tỷ lệ</b> như lỗi cài. Nếu mới tìm được 3/4 số lỗi cài thì cũng mới tìm được 3/4 số lỗi thật. Ý tưởng giống cách ước lượng số cá trong hồ: thả một số cá có đánh dấu, lần sau bắt lên thấy tỷ lệ cá đánh dấu bao nhiêu thì suy ra cả đàn.</p>\n<div class=\"formula\">真のエラー総数 ＝ 発見した真のエラー × 埋め込んだ数 ÷ 発見した埋込みエラー<br>残存する真のエラー ＝ 真のエラー総数 − 発見した真のエラー</div>\n<p><b>信頼度成長曲線</b> (thường dùng <b>ゴンペルツ曲線</b>): trục ngang là lượng test đã làm (thời gian, số case), trục dọc là số bug tìm được <em>tích luỹ</em>. Đường cong có dạng chữ S: lúc đầu tăng chậm, giữa chừng tăng vọt, cuối cùng đi ngang. Khi đã <b>đi ngang</b>, nghĩa là có test thêm cũng hầu như không ra bug mới → chất lượng đã <b>収束</b>, có thể cân nhắc kết thúc test (令和6年度春期 問47).</p>\n<p>Đề 令和7年度秋期 問48 (演習28 bên dưới) đặt cả <b>tổng số</b> 56 vào các lựa chọn, trong khi câu hỏi là <b>số còn sót</b>. Hãy tập thói quen đọc lại xem đề cuối cùng hỏi cái gì trước khi chọn.</p>",
   "key": [
    "<b>エラー埋込み法</b> giả định lỗi thật được tìm thấy với cùng tỷ lệ như lỗi cài: 総数 ＝ 発見した真のエラー × 埋め込んだ数 ÷ 発見した埋込みエラー.",
    "Số lỗi còn sót = tổng số ước lượng − số lỗi thật đã tìm thấy; đề hay đặt cả “tổng số” vào lựa chọn để bẫy.",
    "<b>信頼度成長曲線</b> (ゴンペルツ曲線): số bug tích luỹ tăng theo hình chữ S; khi đường cong đi ngang là chất lượng đã hội tụ (収束)."
   ],
   "terms": [
    [
     "エラー埋込み法",
     "エラーうめこみほう",
     "Phương pháp cài lỗi (error seeding)",
     "Cố ý cài lỗi đã biết, từ tỷ lệ tìm thấy suy ra tổng số lỗi thật."
    ],
    [
     "信頼度成長曲線",
     "しんらいどせいちょうきょくせん",
     "Đường cong tăng trưởng độ tin cậy",
     "Số bug tích luỹ theo lượng test, có dạng chữ S."
    ],
    [
     "ゴンペルツ曲線",
     "ゴンペルツきょくせん",
     "Đường cong Gompertz",
     "Đường cong chữ S thường dùng làm mô hình tăng trưởng độ tin cậy."
    ],
    [
     "収束",
     "しゅうそく",
     "Hội tụ",
     "Số bug mới tìm thấy gần như không tăng nữa — có thể cân nhắc kết thúc test."
    ]
   ],
   "images": [
    {
     "src": "img/s0190.jpg",
     "caption": "Công thức エラー埋込み法 và đặc điểm 信頼度成長曲線 (ゴンペルツ曲線, dạng chữ S)."
    },
    {
     "src": "img/s0191.jpg",
     "caption": "Đề 演習28: cài 48 lỗi, tìm được 36 lỗi cài và 42 lỗi thật (令和7年度秋期 問48)."
    },
    {
     "src": "img/s0192.jpg",
     "caption": "Lời giải 演習28: tỷ lệ 0.75 → tổng 56 → còn sót 14; cảnh giác lựa chọn 56."
    }
   ],
   "traps": [
    "Bẫy 56: 56 là tổng số lỗi thật ước lượng; đề hỏi số lỗi <b>còn sót</b> → 56 − 42 = 14 (令和7年度秋期 問48).",
    "Đừng lấy 48 − 36 = 12: đó là số lỗi <b>cài</b> còn sót, không phải lỗi thật.",
    "Đoạn đầu đường cong tăng chậm không có nghĩa là chất lượng tốt; chỉ khi đoạn cuối đi ngang mới là hội tụ."
   ],
   "example": {
    "q": "48個のエラーをあらかじめ埋め込み、テストで埋込みエラー36個と真のエラー42個を発見した。両者の発見率が同じと仮定し、未発見の真のエラー数を推定せよ。",
    "a": "<ol><li><b>Tỷ lệ phát hiện lỗi cài</b> = 36 ÷ 48 = 0.75 (tức 3/4).</li><li><b>Giả định</b> lỗi thật cũng đã được tìm thấy với tỷ lệ 0.75 → tổng số lỗi thật = 42 ÷ 0.75 = <b>56</b>.</li><li><b>Còn sót</b> = 56 − 42 = <b>14 lỗi</b>.</li></ol><div class=\"formula\">Kiểm tra bằng công thức: 42 × 48 ÷ 36 = 2016 ÷ 36 = 56 → 56 − 42 = 14</div><p>Lựa chọn 56 có mặt trong đề thật — đó là <em>tổng số</em>, không phải số <em>còn sót</em>. Cũng đừng trả lời 12 (= 48 − 36, số lỗi cài còn sót).</p>"
   },
   "quiz": [
    {
     "q": "エラーを50個埋め込んだ。テストで埋込みエラー40個と真のエラー60個を発見した。エラー埋込み法で推定される未発見の真のエラー数は幾つか。",
     "choices": [
      "10",
      "12",
      "15",
      "75"
     ],
     "answer": 2,
     "explain": "Tỷ lệ 40 ÷ 50 = 0.8 → tổng lỗi thật = 60 ÷ 0.8 = 75 → còn sót 75 − 60 = 15. 75 là tổng số (bẫy giống đề thật), 10 = 50 − 40 là số lỗi cài còn sót, 12 là nhân nhầm 60 × 0.8 = 48 rồi lấy 60 − 48."
    },
    {
     "q": "同程度の密度でテストを続けているのに、信頼度成長曲線で累積バグ数がほぼ横ばいになった。読み取れる傾向はどれか。",
     "choices": [
      "新たなバグがほとんど発見されず、収束に近づいている",
      "テストが必ず不足している",
      "バグの発見速度が最大になっている",
      "埋め込んだエラーを全て発見した"
     ],
     "answer": 0,
     "explain": "Đường cong chữ S: đầu chậm, giữa tăng vọt (C là đặc điểm của đoạn giữa), cuối đi ngang = hội tụ (令和6年度春期 問47). D lẫn sang エラー埋込み法; B ngược với ý nghĩa của đoạn đi ngang."
    }
   ]
  },
  {
   "idx": 68,
   "t": 6266,
   "title_ja": "レビューと保守",
   "title_vi": "Review, các loại bảo trì và công cụ phát triển",
   "body": "<p><b>Review</b> là tìm lỗi trong sản phẩm (tài liệu, thiết kế, code) <b>trước khi test</b> — lỗi càng phát hiện sớm càng rẻ. <b>ウォークスルー</b>: nhiều người <em>kể cả tác giả</em> cùng “chạy thử trên giấy” sản phẩm để tìm vấn đề (令和4年度秋期 問46). <b>インスペクション</b>: có <b>モデレーター</b> làm người điều phối, phân vai rõ ràng, tiến hành theo thủ tục chính thức. <b>デザインレビュー</b>: review sản phẩm thiết kế ngay trong công đoạn thiết kế (令和7年度春期 問45).</p>\n<p>Hệ thống đã vận hành vẫn phải sửa — gọi là <b>保守</b>, chia 4 loại:</p>\n<table><thead><tr><th>Loại</th><th>Khi nào</th></tr></thead><tbody>\n<tr><td>是正保守</td><td>Sửa lỗi đã phát hiện</td></tr>\n<tr><td>適応保守</td><td>Thích ứng với thay đổi môi trường (cập nhật OS…)</td></tr>\n<tr><td>完全化保守</td><td>Không có lỗi nhưng nâng hiệu năng, khả năng bảo trì</td></tr>\n<tr><td>予防保守</td><td>Sửa lỗi tiềm ẩn trước khi nó xảy ra</td></tr>\n</tbody></table>\n<p>Câu ra 2 lần cùng văn bản (令和4年度春期 問48・令和5年度秋期 問48): “chưa có sự cố gì, nhưng làm lại tài liệu đặc tả để hết lệch với source code” → <b>完全化保守</b>. Mấu chốt: không có lỗi → không phải 是正; môi trường không đổi → không phải 適応.</p>\n<p>Công cụ phát triển: <b>IDE</b> gom editor, compiler, linker, debugger vào một (令和4年度春期 問50・令和5年度秋期 問50, cùng văn bản); <b>ドキュメンテーションジェネレーター</b> sinh tài liệu từ comment đúng định dạng trong source (令和6年度春期 問50); <b>リファクタリング</b> cải thiện cấu trúc bên trong <b>mà không đổi hành vi nhìn từ bên ngoài</b> — không phải thêm chức năng (令和3年度秋期 問48); <b>リバースエンジニアリング</b> trích xuất đặc tả, thiết kế từ chương trình có sẵn; <b>プロビジョニングツール</b> mô tả cấu hình hệ thống rồi tự động dựng server (令和5年度春期 問50).</p>",
   "key": [
    "<b>ウォークスルー</b> là nhiều người kể cả tác giả “chạy thử trên giấy” sản phẩm; <b>インスペクション</b> có モデレーター điều phối, phân vai và theo thủ tục chính thức.",
    "Bốn loại 保守: <b>是正</b> (sửa lỗi đã phát hiện), <b>適応</b> (theo thay đổi môi trường), <b>完全化</b> (không lỗi nhưng nâng hiệu năng, khả năng bảo trì), <b>予防</b> (sửa trước khi lỗi xảy ra).",
    "Làm lại tài liệu đặc tả cho hết lệch với source code là <b>完全化保守</b> (令和4年度春期・令和5年度秋期, cùng văn bản).",
    "<b>リファクタリング</b> cải thiện cấu trúc bên trong mà không đổi hành vi nhìn từ bên ngoài — không thêm chức năng."
   ],
   "terms": [
    [
     "ウォークスルー",
     "",
     "Walkthrough",
     "Nhiều người kể cả tác giả mô phỏng sản phẩm trên bàn để tìm lỗi."
    ],
    [
     "インスペクション",
     "",
     "Inspection (thanh tra chính thức)",
     "Review chính thức do モデレーター điều phối, có phân vai."
    ],
    [
     "完全化保守",
     "かんぜんかほしゅ",
     "Bảo trì hoàn thiện",
     "Không có lỗi nhưng cải thiện hiệu năng, khả năng bảo trì."
    ],
    [
     "適応保守",
     "てきおうほしゅ",
     "Bảo trì thích ứng",
     "Sửa để thích ứng với thay đổi môi trường như OS mới."
    ],
    [
     "リファクタリング",
     "",
     "Refactoring (tái cấu trúc mã)",
     "Cải thiện cấu trúc bên trong mà không đổi hành vi bên ngoài."
    ],
    [
     "プロビジョニングツール",
     "",
     "Công cụ provisioning",
     "Mô tả cấu hình hệ thống rồi tự động dựng, cấu hình server."
    ]
   ],
   "images": [
    {
     "src": "img/s0193.jpg",
     "caption": "Review (ウォークスルー, インスペクション, デザインレビュー) và 4 loại 保守 kèm mã đề."
    },
    {
     "src": "img/s0194.jpg",
     "caption": "Công cụ phát triển: IDE, ドキュメンテーションジェネレーター, リファクタリング, リバースエンジニアリング, プロビジョニングツール."
    }
   ],
   "traps": [
    "“Không có sự cố nhưng làm lại tài liệu đặc tả cho khớp source” không phải 是正保守 (vì không có lỗi) mà là <b>完全化保守</b>.",
    "Sửa vì OS được nâng cấp là 適応保守, không phải 予防保守.",
    "リファクタリング không thêm chức năng, không đổi đặc tả bên ngoài; lựa chọn “thêm chức năng mới” là sai.",
    "リバースエンジニアリング (lấy đặc tả từ chương trình có sẵn) khác リファクタリング (sửa cấu trúc code)."
   ],
   "example": {
    "q": "次の作業を保守の種類ごとに分類せよ。① 売上報告書の集計誤りを修正する。② 旧OSのサポート終了に伴い新OSに対応する。③ 保守性向上のためソースコードに合わせて仕様書を作り直す。④ 2年後に予想されるカウンタの桁あふれを事前に修正する。",
    "a": "<ol><li><b>是正保守</b> — sửa lỗi đã phát hiện.</li><li><b>適応保守</b> — thích ứng với thay đổi môi trường.</li><li><b>完全化保守</b> — không có lỗi, chỉ nâng khả năng bảo trì (令和4年度春期 問48・令和5年度秋期 問48).</li><li><b>予防保守</b> — sửa lỗi tiềm ẩn trước khi nó thành sự cố.</li></ol><p>Câu hỏi tự kiểm: “Đã có lỗi chưa?” Có → 是正. Chưa, nhưng sắp có → 予防. Môi trường thay đổi → 適応. Không lỗi, chỉ làm tốt hơn → 完全化.</p>"
   },
   "quiz": [
    {
     "q": "障害は発生していないが、保守性の向上を目的にソースコードと一致するよう仕様書を作り直した。どの保守に当たるか。",
     "choices": [
      "是正保守",
      "適応保守",
      "完全化保守",
      "予防保守"
     ],
     "answer": 2,
     "explain": "Không có lỗi, không có thay đổi môi trường, chỉ nâng khả năng bảo trì → 完全化保守 (令和4年度春期 問48・令和5年度秋期 問48, cùng văn bản). 是正 cần có lỗi đã phát hiện; 予防 là sửa lỗi tiềm ẩn sắp xảy ra."
    },
    {
     "q": "リファクタリングの説明はどれか。",
     "choices": [
      "外部から見た動作を変えずに、プログラムの内部構造を改善する",
      "既存のプログラムを解析して、仕様や設計を取り出す",
      "プログラムに新しい機能を追加して、使い勝手を高める",
      "ソースコード中の決まった形式のコメントから、ドキュメントを生成する"
     ],
     "answer": 0,
     "explain": "リファクタリング giữ nguyên hành vi bên ngoài (令和3年度秋期 問48). B là リバースエンジニアリング, C sai vì refactoring không thêm chức năng, D là ドキュメンテーションジェネレーター."
    }
   ]
  },
  {
   "idx": 69,
   "t": 6324,
   "title_ja": "第6章 システム開発技術｜アジャイル開発とDevOps",
   "title_vi": "Agile: tuyên ngôn, スクラム và các công cụ",
   "body": "<p>アジャイル ra 7/10 kỳ. Nền tảng tư tưởng là <b>アジャイルソフトウェア開発宣言</b>: vế phải cũng có giá trị, nhưng <b>coi trọng vế trái hơn</b> (令和5年度秋期 問49 hỏi đúng 4 vế trái).</p>\n<table><thead><tr><th>Coi trọng hơn</th><th>…so với (vẫn có giá trị)</th></tr></thead><tbody>\n<tr><td>個人と対話</td><td>プロセスやツール</td></tr>\n<tr><td>動くソフトウェア</td><td>包括的なドキュメント</td></tr>\n<tr><td>顧客との協調</td><td>契約交渉</td></tr>\n<tr><td>変化への対応</td><td>計画に従うこと</td></tr>\n</tbody></table>\n<p>Cách làm tiêu biểu là <b>スクラム</b>, với 3 vai trò: <b>プロダクトオーナー</b> quyết định thứ tự ưu tiên của プロダクトバックログ (làm gì trước), <b>スクラムマスター</b> hỗ trợ mọi người hiểu và thực hành スクラム (người điều phối, không phải sếp), <b>開発者</b> làm ra インクリメント có thể release mỗi sprint.</p>\n<p>Một スプリント (1〜4 tuần, lặp lại) gồm 4 sự kiện theo thứ tự (令和5年度春期 問48): <b>スプリントプランニング</b> (quyết định làm gì) → <b>デイリースクラム</b> (họp ngắn mỗi ngày) → <b>スプリントレビュー</b> (cho ステークホルダー xem thành quả, bàn tiến độ, điều chỉnh phạm vi nếu cần — 令和7年度春期 問50) → <b>スプリントレトロスペクティブ</b> (đội nhìn lại <em>cách làm việc</em>). Review xem <b>sản phẩm</b>, retrospective xem <b>cách làm</b>.</p>\n<p>Công cụ: <b>ユーザーストーリー</b> (chức năng mong muốn, viết ngắn từ góc nhìn người dùng), <b>ベロシティ</b> (lượng việc đội làm được trong 1 sprint, tính bằng tổng story point — 令和4年度春期 問49), <b>バーンダウンチャート</b> (trục dọc lượng việc còn lại, trục ngang thời gian, đường đi xuống bên phải — 令和3年度秋期 問49), <b>プランニングポーカー</b> (cả đội ước lượng bằng thẻ bài), <b>インセプションデッキ</b> (đầu dự án trả lời bộ câu hỏi cố định để thống nhất mục đích, phạm vi — 令和6年度秋期 問49), <b>KPT</b> (Keep・Problem・Try khi nhìn lại; 令和4年度秋期 問50 hỏi mục nào là T).</p>",
   "key": [
    "<b>アジャイルソフトウェア開発宣言</b> coi trọng 個人と対話・動くソフトウェア・顧客との協調・変化への対応 <b>hơn</b> プロセスやツール・包括的なドキュメント・契約交渉・計画に従うこと (vế sau vẫn có giá trị).",
    "<b>プロダクトオーナー</b> quyết định thứ tự ưu tiên của プロダクトバックログ; <b>スクラムマスター</b> hỗ trợ cả đội hiểu và thực hành スクラム; <b>開発者</b> làm ra インクリメント có thể release.",
    "Thứ tự sự kiện là スプリントプランニング → デイリースクラム → スプリントレビュー (xem <b>sản phẩm</b>) → スプリントレトロスペクティブ (xem lại <b>cách làm</b>).",
    "<b>ベロシティ</b> là lượng việc đội làm được trong 1 sprint; <b>バーンダウンチャート</b> là biểu đồ lượng việc còn lại giảm dần; <b>KPT</b> là Keep・Problem・Try."
   ],
   "terms": [
    [
     "プロダクトオーナー",
     "",
     "Product Owner",
     "Quyết định thứ tự ưu tiên các mục trong プロダクトバックログ."
    ],
    [
     "スクラムマスター",
     "",
     "Scrum Master",
     "Hỗ trợ mọi người hiểu lý thuyết và thực hành スクラム; người điều phối."
    ],
    [
     "スプリントレトロスペクティブ",
     "",
     "Sprint Retrospective (nhìn lại sprint)",
     "Cuối sprint, đội nhìn lại cách làm việc để cải tiến."
    ],
    [
     "ベロシティ",
     "",
     "Velocity (tốc độ của đội)",
     "Lượng công việc (tổng story point) đội hoàn thành trong 1 sprint."
    ],
    [
     "バーンダウンチャート",
     "",
     "Biểu đồ burndown",
     "Trục dọc lượng việc còn lại, trục ngang thời gian; đường đi xuống."
    ],
    [
     "インセプションデッキ",
     "",
     "Inception deck",
     "Bộ câu hỏi cố định trả lời ở đầu dự án để thống nhất mục đích, phạm vi."
    ]
   ],
   "images": [
    {
     "src": "img/s0196.jpg",
     "caption": "Bốn cặp giá trị của アジャイルソフトウェア開発宣言 (vế trái được coi trọng hơn)."
    },
    {
     "src": "img/s0197.jpg",
     "caption": "Dòng sự kiện スクラム và 3 vai trò; thứ tự sự kiện (令和5年度春期 問48)."
    },
    {
     "src": "img/s0198.jpg",
     "caption": "Công cụ agile: ユーザーストーリー, ベロシティ, バーンダウンチャート, プランニングポーカー, インセプションデッキ, KPT."
    }
   ],
   "traps": [
    "Tuyên ngôn không nói vế phải là “không cần”: ドキュメント, 契約, 計画 vẫn có giá trị, chỉ là vế trái được coi trọng hơn.",
    "スプリントレビュー (xem sản phẩm, cùng ステークホルダー) khác レトロスペクティブ (đội xem lại cách làm) — và retrospective luôn là sự kiện cuối sprint.",
    "Người quyết định ưu tiên backlog là プロダクトオーナー, không phải スクラムマスター.",
    "Trong KPT, một cải tiến sẽ thử ở lần sau, như “đặt タイムキーパー cho スタンドアップミーティング”, là <b>Try</b>, không phải Problem."
   ],
   "example": {
    "q": "次の振り返りをKPTに分類せよ。① 毎日の会議を15分で終える習慣を続けたい。② デモ環境の故障でレビューが遅れた。③ 次回は会議にタイムキーパーを置く。直近3スプリントの実績が20、24、22ポイントで残りが110ポイントなら、あと何スプリント必要か。",
    "a": "<p><b>(1)</b> (a) → <b>Keep</b> (điều tốt muốn tiếp tục), (b) → <b>Problem</b> (vấn đề đã xảy ra), (c) → <b>Try</b> (cải tiến sẽ thử lần sau). Đề 令和4年度秋期 問50 hỏi đúng kiểu “mục nào là T”, và một cải tiến như (c) chính là Try.</p><p><b>(2)</b> ベロシティ trung bình = (20 + 24 + 22) ÷ 3 = 66 ÷ 3 = 22 point/sprint → 110 ÷ 22 = <b>5 sprint</b>. Vẽ lượng việc còn lại theo thời gian sẽ được バーンダウンチャート: đường đi xuống bên phải và chạm 0 sau khoảng 5 sprint nếu velocity giữ nguyên.</p>"
   },
   "quiz": [
    {
     "q": "スプリント内のイベントを時系列に並べたものはどれか。",
     "choices": [
      "スプリントプランニング → スプリントレビュー → デイリースクラム → スプリントレトロスペクティブ",
      "デイリースクラム → スプリントプランニング → スプリントレトロスペクティブ → スプリントレビュー",
      "スプリントプランニング → デイリースクラム → スプリントレトロスペクティブ → スプリントレビュー",
      "スプリントプランニング → デイリースクラム → スプリントレビュー → スプリントレトロスペクティブ"
     ],
     "answer": 3,
     "explain": "Đúng thứ tự trong 令和5年度春期 問48: lập kế hoạch → họp hằng ngày → review sản phẩm với ステークホルダー → nhìn lại cách làm. C đảo review và retrospective — bẫy phổ biến nhất, vì retrospective luôn là sự kiện cuối cùng của sprint."
    },
    {
     "q": "アジャイルソフトウェア開発宣言で、より高い価値を置くとされているものはどれか。",
     "choices": [
      "変化への対応よりも、計画に従うことに価値をおく",
      "個人と対話よりも、プロセスやツールに価値をおく",
      "包括的なドキュメントよりも、動くソフトウェアに価値をおく",
      "顧客との協調よりも、契約交渉に価値をおく"
     ],
     "answer": 2,
     "explain": "Vế được coi trọng hơn là 個人と対話・動くソフトウェア・顧客との協調・変化への対応 (令和5年度秋期 問49). A, B, D đảo ngược hai vế. Lưu ý tuyên ngôn không nói vế còn lại là vô giá trị."
    }
   ]
  },
  {
   "idx": 70,
   "t": 6429,
   "title_ja": "XP（エクストリームプログラミング）",
   "title_vi": "XP, DevOps và thuật ngữ phát triển Web",
   "body": "<p><b>XP（エクストリームプログラミング）</b> là bộ thực hành cụ thể dành cho developer. <b>テスト駆動開発（TDD）</b>: viết test trước, rồi mới viết code cho test pass (令和4年度秋期 問49). <b>ペアプログラミング</b>: 2 người 1 màn hình — một người viết, người kia review ngay tại chỗ (令和3年度春期・令和7年度春期 問48); lựa chọn “2 người chia nhau làm 2 phần khác nhau” là bẫy. Ngoài ra có <b>リファクタリング</b> và <b>継続的インテグレーション</b> (tích hợp thay đổi thường xuyên, tự động build và test).</p>\n<p><b>DevOps</b>: phát triển (Dev) và vận hành (Ops) hợp tác, tự động hoá để release nhanh và liên tục. Các kỹ thuật đi kèm:</p>\n<ul><li><b>ブルーグリーンデプロイメント</b>: chuẩn bị 2 môi trường production, cập nhật bên đang rảnh rồi chuyển traffic sang; có vấn đề thì chuyển ngược lại ngay (令和7年度春期 問46).</li><li><b>カオスエンジニアリング</b>: cố ý gây sự cố để tìm điểm yếu của hệ thống. 令和7年度春期 問49: trong 5 nguyên tắc, 2 cái được chọn đúng là “thí nghiệm trên 本番環境” và “khoanh nhỏ phạm vi ảnh hưởng (局所化)”.</li><li><b>マイクロサービス</b>: ghép nhiều service nhỏ độc lập; ưu điểm là dễ thay đổi từng service (令和6年度秋期 問47). “Dễ giữ nhất quán dữ liệu” hay “giảm số lần gọi” là ngược với thực tế nên sai.</li><li><b>ローコード開発</b>: ghép linh kiện, template bằng GUI, chỉ viết code ở chỗ cần (令和5年度秋期 問47).</li></ul>\n<p>Thuật ngữ Web: <b>PWA</b> dùng サービスワーカー để mở được khi offline, đồng bộ nền, dùng như app native (令和7年度秋期 問49); <b>レスポンシブWebデザイン</b>: một HTML hiển thị phù hợp mọi kích thước màn hình nhờ CSS メディアクエリ (令和6年度秋期 問50); <b>SPA</b>: thay nội dung màn hình ngay trong một trang (令和5年度春期 午後 問4); <b>WebSocket</b>: server và trình duyệt liên lạc hai chiều liên tục (令和3年度春期 午後 問5); <b>OpenAPI (Swagger)</b>: định dạng mô tả đặc tả Web API (令和7年度春期).</p>",
   "key": [
    "<b>ペアプログラミング</b> là 2 người cùng 1 màn hình, một người viết, người kia review tại chỗ — không phải chia nhau làm các phần khác nhau.",
    "<b>TDD</b> viết test trước rồi mới viết code; <b>継続的インテグレーション</b> tích hợp thay đổi thường xuyên và tự động build, test.",
    "<b>ブルーグリーンデプロイメント</b> chuẩn bị 2 môi trường production và chuyển qua lại nên rollback nhanh; <b>カオスエンジニアリング</b> cố ý gây sự cố trên 本番環境 với phạm vi ảnh hưởng được khoanh nhỏ.",
    "Ưu điểm của <b>マイクロサービス</b> là dễ thay đổi từng service; “dễ giữ nhất quán dữ liệu” hay “giảm số lần gọi” là ngược lại.",
    "<b>PWA</b> dùng サービスワーカー để chạy offline như app native; <b>レスポンシブWebデザイン</b> dùng CSS メディアクエリ để một HTML hiển thị hợp mọi màn hình."
   ],
   "terms": [
    [
     "テスト駆動開発（TDD）",
     "テストくどうかいはつ",
     "Phát triển hướng kiểm thử",
     "Viết test trước, rồi viết code vừa đủ để test pass."
    ],
    [
     "ペアプログラミング",
     "",
     "Lập trình cặp",
     "2 người 1 màn hình: một người viết, một người review ngay."
    ],
    [
     "ブルーグリーンデプロイメント",
     "",
     "Triển khai xanh – lam (blue-green)",
     "Hai môi trường production, cập nhật một bên rồi chuyển traffic; rollback nhanh."
    ],
    [
     "カオスエンジニアリング",
     "",
     "Kỹ thuật hỗn loạn (chaos engineering)",
     "Cố ý gây sự cố trên production với phạm vi nhỏ để tìm điểm yếu."
    ],
    [
     "マイクロサービス",
     "",
     "Kiến trúc microservices",
     "Ghép nhiều service nhỏ độc lập; dễ thay đổi từng service."
    ],
    [
     "PWA",
     "",
     "Progressive Web App",
     "Web app dùng サービスワーカー để chạy offline, đồng bộ nền như app native."
    ]
   ],
   "images": [
    {
     "src": "img/s0199.jpg",
     "caption": "Các thực hành XP: TDD, ペアプログラミング, リファクタリング, 継続的インテグレーション."
    },
    {
     "src": "img/s0200.jpg",
     "caption": "DevOps và kỹ thuật mới: ブルーグリーンデプロイメント, カオスエンジニアリング, マイクロサービス, ローコード開発."
    },
    {
     "src": "img/s0201.jpg",
     "caption": "Thuật ngữ Web: PWA, レスポンシブWebデザイン, SPA, WebSocket, OpenAPI."
    }
   ],
   "traps": [
    "“ペアプログラミング = 2 người chia nhau viết 2 phần khác nhau” là <b>sai</b> — bẫy kinh điển của chủ đề này.",
    "マイクロサービス: lựa chọn “dễ giữ tính nhất quán dữ liệu” hay “giảm số lần gọi giữa các thành phần” là sai — dữ liệu bị phân tán và lời gọi qua mạng còn tăng lên.",
    "カオスエンジニアリング làm thí nghiệm ngay trên <b>本番環境</b> nhưng khoanh vùng ảnh hưởng (局所化) — không phải làm tuỳ tiện, cũng không chỉ ở môi trường test.",
    "レスポンシブWebデザイン dùng 1 HTML + メディアクエリ, không phải chuẩn bị HTML riêng cho PC và smartphone."
   ],
   "example": {
    "q": "次の事例に対応する用語を答えよ。① 二つの本番環境を用意し、検証後に新版へ切り替える。② 影響範囲を限定して障害時の自動回復を検証する。③ 失敗するテストを先に書き、最小限のコードで成功させてからリファクタリングする。④ サービスワーカーのキャッシュでオフライン利用できるWebアプリを提供する。",
    "a": "<ol><li><b>ブルーグリーンデプロイメント</b> — chuyển đổi và rollback gần như tức thời (令和7年度春期 問46).</li><li><b>カオスエンジニアリング</b> — đúng hai nguyên tắc được chấm đúng: thí nghiệm trên 本番環境 và khoanh nhỏ (局所化) phạm vi ảnh hưởng (令和7年度春期 問49).</li><li><b>テスト駆動開発（TDD）</b> — một thực hành của XP (令和4年度秋期 問49).</li><li><b>PWA</b> (令和7年度秋期 問49).</li></ol><p>Để ý: cả 1 và 2 đều đụng tới production, nhưng mục đích khác hẳn — 1 là cách <em>release</em> an toàn, 2 là <em>thí nghiệm</em> để tìm điểm yếu.</p>"
   },
   "quiz": [
    {
     "q": "ペアプログラミングの説明として適切なものはどれか。",
     "choices": [
      "2人1組で、1人がコードを書き、もう1人がその場でレビューする",
      "2人が役割を分担し、それぞれ別の機能を並行して開発する",
      "プログラムを書く前にテストコードを書く",
      "外部から見た動作を変えずに、内部構造を改善する"
     ],
     "answer": 0,
     "explain": "ペアプログラミング = 1 màn hình, một người viết, một người review tức thì (令和3年度春期・令和7年度春期 問48). B là bẫy kinh điển “chia việc”; C là TDD; D là リファクタリング."
    },
    {
     "q": "マイクロサービスアーキテクチャの利点はどれか。",
     "choices": [
      "データの整合性を保ちやすい",
      "サービス間の呼出し回数が減る",
      "システム全体を一つのプログラムとしてまとめてデプロイできる",
      "サービスごとに独立して変更しやすい"
     ],
     "answer": 3,
     "explain": "Mỗi service nhỏ, độc lập nên dễ thay đổi, triển khai riêng (令和6年度秋期 問47). A, B ngược với thực tế (dữ liệu phân tán, gọi qua mạng nhiều hơn) — đúng là các lựa chọn sai trong đề; C là đặc điểm của kiến trúc nguyên khối (monolith)."
    }
   ]
  }
 ]
});
