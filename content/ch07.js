BOOK.add({
 "id": "ch07",
 "num": 7,
 "title_ja": "マネジメント",
 "title_vi": "Quản lý: dự án, dịch vụ IT và kiểm toán hệ thống",
 "intro": "<p>Chương 7 gồm ba mảng <b>プロジェクトマネジメント</b>, <b>サービスマネジメント</b> và <b>システム監査・内部統制</b>. Ở 午前, chúng chiếm khoảng 問51〜問60 và kỳ nào cũng ra theo đúng thứ tự đó; ở 午後, chúng là ba câu tự chọn 問9〜問11.</p><p>Ba mảng này cần ít kiến thức kỹ thuật, chủ yếu là đọc đúng đề, nên nhiều người chọn chúng ở 午後 (cách chọn câu xem chương 9). Các dạng tính cần luyện tay: đường găng, EVM, giá trị tiền kỳ vọng, tính khả dụng và số người trực ca — chương này có lời giải từng bước cho tất cả.</p>",
 "sections": [
  {
   "idx": 71,
   "t": 6522,
   "title_ja": "第7章 マネジメント｜プロジェクトマネジメント",
   "title_vi": "Quản lý dự án: PMBOK, WBS, sơ đồ mũi tên và đường găng",
   "body": "<p><b>PMBOK</b> là bộ kiến thức chuẩn quốc tế về quản lý dự án, và đề AP dùng đúng thuật ngữ của nó. Hình dung một dự án thay hệ thống kế toán:</p><ul><li><b>プロジェクト憲章</b> (project charter): văn bản chính thức <em>cho phép</em> dự án bắt đầu, ghi mục tiêu, sản phẩm bàn giao (成果物), ai là PM và PM có quyền hạn gì (令和5年度春期 問51・令和7年度春期 問51).</li><li><b>スコープ記述書</b>: ghi sản phẩm, yêu cầu và cả <b>除外事項</b> — những việc dự án <em>không</em> làm (令和5年度秋期 問51).</li><li><b>WBS</b>: chia phạm vi thành cây nhiều tầng; tầng thấp nhất là <b>ワークパッケージ</b>, đủ nhỏ để ước lượng chi phí, thời gian và giao người làm (令和6年度秋期 問52).</li><li><b>ステークホルダー</b>: mọi cá nhân, tổ chức ảnh hưởng đến hoặc chịu ảnh hưởng của dự án. <b>PMBOK 第7版</b> nhìn thành quả dự án theo <em>giá trị</em>, sắp xếp thành 12 nguyên tắc và 8 パフォーマンス領域.</li></ul><p>Dạng đề đã ra 2 lần với cùng câu chữ (令和4年度秋期 問51・令和6年度秋期 問51): chọn ví dụ của <b>スコープの管理</b>. Đáp án: “vì hệ thống liên kết bị hoãn nên tách phần việc liên kết sang một dự án khác” — đó là thay đổi <em>làm gì / không làm gì</em>. Còn “xin thêm ngân sách” là quản lý chi phí, “đổi người phụ trách” là quản lý nguồn lực.</p><p><b>アローダイアグラム</b> (sơ đồ mũi tên): mũi tên là công việc, số ngày ghi trên mũi tên; vòng tròn là <b>結合点</b> (mốc). Mũi tên nét đứt là <b>ダミー作業</b>: thời gian 0, chỉ biểu diễn quan hệ trước–sau. <b>最早結合点時刻</b> tính từ trái sang phải; mốc có nhiều mũi tên đi vào thì phải chờ tất cả xong, nên lấy giá trị <b>lớn nhất</b> — giống một job CI khai báo nhiều <code>needs</code>, phải chờ job chậm nhất. Đường tốn nhiều ngày nhất từ đầu đến cuối là <b>クリティカルパス</b> (đường găng): việc trên đường này trễ 1 ngày thì cả dự án trễ 1 ngày.</p>",
   "key": [
    "<b>プロジェクト憲章</b> là văn bản chính thức phê duyệt (認可) dự án, ghi mục tiêu, sản phẩm, PM và quyền hạn của PM.",
    "<b>スコープ記述書</b> ghi cả 除外事項 (việc không làm); <b>WBS</b> chia phạm vi theo tầng và tầng thấp nhất là <b>ワークパッケージ</b>.",
    "Ví dụ của <b>スコープの管理</b> là tách/thêm/bớt phần việc; xin thêm ngân sách là quản lý コスト, đổi người là quản lý 資源.",
    "Trong <b>アローダイアグラム</b>, <b>ダミー作業</b> có thời gian 0 và chỉ biểu diễn thứ tự; mốc có nhiều mũi tên vào thì 最早結合点時刻 lấy giá trị lớn nhất.",
    "<b>クリティカルパス</b> là đường dài nhất; việc trên đường này trễ bao nhiêu thì cả dự án trễ bấy nhiêu."
   ],
   "terms": [
    [
     "プロジェクト憲章",
     "プロジェクトけんしょう",
     "Điều lệ dự án (project charter)",
     "Văn bản chính thức cho phép dự án bắt đầu; ghi mục tiêu, sản phẩm, PM và quyền hạn."
    ],
    [
     "スコープ記述書",
     "スコープきじゅつしょ",
     "Bản mô tả phạm vi",
     "Ghi sản phẩm, yêu cầu và 除外事項 (những việc không làm)."
    ],
    [
     "ワークパッケージ",
     "",
     "Gói công việc",
     "Tầng thấp nhất của WBS, đơn vị để ước lượng và giao việc."
    ],
    [
     "ダミー作業",
     "ダミーさぎょう",
     "Công việc giả",
     "Mũi tên nét đứt, thời gian 0, chỉ biểu diễn quan hệ trước–sau."
    ],
    [
     "最早結合点時刻",
     "さいそうけつごうてんじこく",
     "Thời điểm sớm nhất tại mốc",
     "Tính từ mốc đầu; nhiều mũi tên đi vào thì lấy giá trị lớn nhất."
    ],
    [
     "クリティカルパス",
     "",
     "Đường găng",
     "Đường dài nhất từ đầu đến cuối; quyết định tổng thời gian dự án."
    ]
   ],
   "images": [
    {
     "src": "img/s0203.jpg",
     "caption": "Bảng thuật ngữ PMBOK: プロジェクト憲章, スコープ記述書, WBS, ステークホルダー, PMBOK第7版 và ví dụ スコープの管理, kèm số câu đề cũ."
    },
    {
     "src": "img/s0204.jpg",
     "caption": "Sơ đồ mũi tên mẫu: A, B, C, D, E, F và mũi tên ダミー nét đứt từ mốc 3 xuống mốc 4; dùng tiếp cho 演習29."
    }
   ],
   "traps": [
    "Phương án “xin thêm ngân sách” hay “thay người phụ trách” được viết như thể là スコープの管理 — thực ra là quản lý コスト và 資源.",
    "Bỏ quên ダミー: tuy 0 ngày nhưng nó vẫn truyền thời điểm của mốc trước sang mốc sau (ở 演習29, nó kéo mốc ④ lên 8).",
    "Ở mốc hợp nhánh lấy giá trị nhỏ nhất — sai; phải chờ việc xong muộn nhất nên lấy lớn nhất."
   ],
   "example": {
    "q": "プロジェクトのスコープ管理に当たるものはどれか。<br>ア　不足が予想される予算を追加確保した。<br>イ　退職した担当者を交代させた。<br>ウ　連携先の開発延期に伴い、連携作業を別プロジェクトに分離した。<br>エ　遅れを取り戻すため後続作業の一部を並行実施した。",
    "a": "<p><b>Đáp án: ウ</b>.</p><p>スコープ là ranh giới “dự án này làm những việc gì”. ウ cắt phần việc liên kết ra khỏi dự án hiện tại → phạm vi thay đổi → スコープの管理.</p><ul><li>ア: thêm tiền → quản lý chi phí (コスト).</li><li>イ: thay người → quản lý nguồn lực (資源).</li><li>エ: làm chồng việc để kịp tiến độ → quản lý lịch trình (スケジュール), chính là ファストトラッキング ở bài sau.</li></ul>"
   },
   "quiz": [
    {
     "q": "プロジェクト憲章に記載する事項はどれか。",
     "choices": [
      "全ワークパッケージと個々の担当者",
      "目的、主要成果物、任命したプロジェクトマネージャとその権限",
      "週ごとのEV、PV、ACの測定結果",
      "発生したインシデントと復旧手順"
     ],
     "answer": 1,
     "explain": "プロジェクト憲章 là văn bản chính thức cho phép (認可) dự án: mục tiêu, 成果物, PM và quyền hạn (令和5年度春期 問51・令和7年度春期 問51). Danh sách ワークパッケージ là nội dung của WBS, được lập sau khi đã có phạm vi; số liệu EV/PV/AC là báo cáo tiến độ, không phải điều lệ."
    },
    {
     "q": "アローダイアグラムの結合点⑤に入る二つの作業の最早終了時刻は11日目と12日目である。⑤の最早結合点時刻は何日目か。",
     "choices": [
      "11",
      "23",
      "クリティカルパスが不明なので決められない",
      "12"
     ],
     "answer": 3,
     "explain": "Các việc đi ra từ ⑤ chỉ bắt đầu được khi mọi việc đi vào đã xong, nên lấy giá trị lớn nhất: 12. Lấy 11 (nhỏ nhất) là bẫy phổ biến; cộng 11 + 12 là sai bản chất; và 最早結合点時刻 được tính trước, chính nó dùng để tìm クリティカルパス chứ không phụ thuộc vào đường găng."
    }
   ]
  },
  {
   "idx": 72,
   "t": 6630,
   "title_ja": "演習29：クリティカルパス",
   "title_vi": "Bài tập 29: Tìm đường găng (クリティカルパス)",
   "body": "<p>Đề 午前 hay bắt tính tay <b>所要日数</b> (tổng số ngày) và <b>クリティカルパス</b> từ một sơ đồ mũi tên. Quy trình 3 bước:</p><ol><li><b>Tính tiến</b>: mốc đầu = 0; đi sang phải, 最早結合点時刻 của mỗi mốc = thời điểm của mốc trước + số ngày của mũi tên. Mốc có nhiều mũi tên vào → lấy <b>max</b>. <b>ダミー</b> cũng là một mũi tên đi vào (0 ngày) — đừng bỏ sót.</li><li><b>Đọc kết quả</b>: 最早結合点時刻 của mốc cuối chính là tổng số ngày của dự án.</li><li><b>Tìm đường găng</b>: lần ngược từ mốc cuối, mỗi bước đi theo mũi tên đã “quyết định” giá trị max. Cách kiểm tra chắc chắn: liệt kê mọi đường đi rồi cộng ngày — đường dài nhất là クリティカルパス.</li></ol><p>Kiến thức bổ sung (chuẩn sách giáo khoa): tính lùi từ mốc cuối và lấy <b>min</b> ta được <b>最遅結合点時刻</b> (thời điểm muộn nhất cho phép). <b>余裕日数</b> của một việc = 最遅 của mốc sau − 最早 của mốc trước − số ngày của việc; việc có 余裕 = 0 nằm trên đường găng. Trong sơ đồ của 演習29, mọi mốc đều có 最早 = 最遅, nhưng việc C (余裕 3 ngày) và E (余裕 1 ngày) vẫn không găng — vì vậy hãy xét theo <em>công việc</em>, đừng chỉ nhìn mốc.</p><p>Áp vào thực tế: muốn kéo sớm deadline của một đợt release, chỉ tăng tốc các việc nằm trên đường găng mới có tác dụng; làm nhanh việc ngoài đường găng không rút ngắn được dự án.</p>",
   "key": [
    "Tổng thời gian dự án = 最早結合点時刻 của mốc cuối; ở 演習29 là <b>14日</b>.",
    "Đường găng của 演習29 là <b>A→B→(ダミー)→D→F</b> (3 + 5 + 0 + 4 + 2 = 14).",
    "<b>ダミー作業</b> có 0 ngày nhưng mang thời điểm 8 của mốc ③ sang mốc ④ — đây là chỗ hay bị bỏ sót nhất.",
    "Việc ngoài đường găng có <b>余裕日数</b>: C có 3 ngày, E có 1 ngày; trễ trong phạm vi đó không làm trễ dự án."
   ],
   "terms": [
    [
     "所要日数",
     "しょようにっすう",
     "Số ngày cần thiết",
     "Tổng thời gian dự án = 最早結合点時刻 của mốc cuối."
    ],
    [
     "最遅結合点時刻",
     "さいちけつごうてんじこく",
     "Thời điểm muộn nhất tại mốc",
     "Tính lùi từ mốc cuối; nhiều mũi tên đi ra thì lấy giá trị nhỏ nhất."
    ],
    [
     "余裕日数",
     "よゆうにっすう",
     "Số ngày dư (float)",
     "Số ngày một việc có thể trễ mà không làm trễ dự án; bằng 0 trên đường găng."
    ],
    [
     "結合点",
     "けつごうてん",
     "Mốc (nút)",
     "Vòng tròn trong アローダイアグラム, nơi các công việc nối với nhau."
    ]
   ],
   "images": [
    {
     "src": "img/s0204.jpg",
     "caption": "Sơ đồ dùng cho 演習29 (đã xuất hiện ở bài trước): chú ý mũi tên ダミー từ mốc 3 xuống mốc 4."
    },
    {
     "src": "img/s0205.jpg",
     "caption": "Đề 演習29: số ngày của A〜F, hai đường đi và vị trí ダミー."
    },
    {
     "src": "img/s0206.jpg",
     "caption": "Đáp án 演習29: 14 ngày, A→B→(ダミー)→D→F. Slide chỉ hiện 2 dòng đầu của bảng 最早結合点時刻; bảng đầy đủ nằm trong lời giải bên dưới."
    }
   ],
   "traps": [
    "Chọn đường A→B→E→F (13 ngày) vì không để ý ダミー — đường găng thật đi qua ダミー sang D (14 ngày).",
    "Ở mốc ④ lấy 5 (từ C) thay vì 8 (từ ダミー) → tính ra tổng 11 ngày, sai.",
    "Nghĩ rằng việc nối giữa hai mốc găng thì cũng găng — E và C nối các mốc có 最早 = 最遅 nhưng vẫn có 余裕."
   ],
   "example": {
    "q": "<div class=\"jpdata\">各作業の日数はA＝3、B＝5、C＝2、D＝4、E＝3、F＝2。Aの後にBとCを開始する。DはBとCの両方を、EはBを待つ。FはDとEの両方が完了してから開始する。</div>プロジェクト全体の所要日数とクリティカルパスを求めよ。アローダイアグラムではBの終点からDの始点へ所要時間0のダミー作業を設ける。",
    "a": "<p><b>Bước 1 – tính 最早結合点時刻 từ trái sang phải:</b></p><div class=\"formula\">① = 0<br>② = ① + A(3) = 3<br>③ = ② + B(5) = 8<br>④ = max(② + C(2) = 5, ③ + ダミー(0) = 8) = 8 ← chỗ ダミー phát huy tác dụng<br>⑤ = max(③ + E(3) = 11, ④ + D(4) = 12) = 12<br>⑥ = ⑤ + F(2) = 14</div><p><b>Bước 2 – tổng thời gian:</b> mốc cuối ⑥ = <b>14 ngày</b>.</p><p><b>Bước 3 – lần ngược tìm đường găng:</b> ⑥ ← F ← ⑤; ⑤ lấy 12 từ D ← ④; ④ lấy 8 từ ダミー ← ③; ③ ← B ← ② ← A ← ①. Vậy クリティカルパス = <b>A→B→(ダミー)→D→F</b>.</p><p><b>Kiểm tra bằng cách liệt kê mọi đường:</b></p><div class=\"formula\">A→B→E→F = 3 + 5 + 3 + 2 = 13<br>A→C→D→F = 3 + 2 + 4 + 2 = 11<br>A→B→ダミー→D→F = 3 + 5 + 0 + 4 + 2 = 14 ← dài nhất</div><p>Ý nghĩa: E có thể trễ 1 ngày, C có thể trễ 3 ngày mà dự án vẫn xong trong 14 ngày; còn A, B, D, F trễ 1 ngày là cả dự án trễ 1 ngày.</p>"
   },
   "quiz": [
    {
     "q": "<div class=\"jpdata\">各作業の日数はA＝3、B＝5、C＝2、D＝4、E＝3、F＝2。Aの後にBとCを開始する。DはBとCの両方を、EはBを待つ。FはDとEの両方が完了してから開始する。</div>Eだけが3日から5日に延びた場合、全体の所要日数は何日か。",
     "choices": [
      "15日",
      "14日",
      "16日",
      "13日"
     ],
     "answer": 0,
     "explain": "⑤ = max(③ 8 + E 5 = 13, ④ 8 + D 4 = 12) = 13 → ⑥ = 13 + 2 = 15. E chỉ có 1 ngày 余裕 nên trễ 2 ngày thì dự án trễ 1 ngày, và đường găng chuyển thành A→B→E→F. Chọn 16 là quên rằng 1 ngày đã được 余裕 hấp thụ."
    },
    {
     "q": "<div class=\"jpdata\">各作業の日数はA＝3、B＝5、C＝2、D＝4、E＝3、F＝2。Aの後にBとCを開始する。DはBとCの両方を、EはBを待つ。FはDとEの両方が完了してから開始する。</div>Cだけが2日から4日に延びた場合、全体への影響はどれか。",
     "choices": [
      "2日遅れて16日になる",
      "1日遅れて15日になる",
      "クリティカルパスがA→C→D→Fになる",
      "Cには3日の余裕があるので14日のままである"
     ],
     "answer": 3,
     "explain": "④ = max(3 + 4 = 7, 8 + 0 = 8) = 8, không đổi → tổng vẫn 14 ngày. 余裕 của C = 最遅(④) 8 − 最早(②) 3 − 2 = 3 ngày, nên chỉ khi C dài hơn 5 ngày dự án mới bị trễ."
    }
   ]
  },
  {
   "idx": 73,
   "t": 6713,
   "title_ja": "スケジュールを短縮する方法",
   "title_vi": "Rút ngắn tiến độ (クラッシング, ファストトラッキング, CCPM) và EVM",
   "body": "<p>Khi dự án chậm, có hai cách kéo lại tiến độ mà đề rất hay bắt phân biệt:</p><ul><li><b>クラッシング</b>: đổ thêm nguồn lực (thêm người) vào các việc <em>trên đường găng</em> để rút ngắn chúng. Đánh đổi: <b>chi phí tăng</b> (令和4年度春期 問52・令和7年度春期 問53).</li><li><b>ファストトラッキング</b>: cho các việc vốn làm tuần tự <em>chồng lên nhau</em> để chạy song song. Ví dụ là đáp án đúng trong đề (令和6年度秋期 問54): module nào thiết kế xong thì bắt đầu lập trình module đó ngay, không chờ thiết kế toàn bộ. Đánh đổi: nếu việc trước thay đổi thì việc sau phải làm lại (<b>手戻り</b>).</li><li><b>CCPM</b> (クリティカルチェーン法): bỏ phần dự phòng mà từng việc tự cộng vào ước lượng, gom lại thành <b>バッファ</b> chung để quản lý tập trung; <b>合流バッファ</b> đặt ở chỗ đường không găng nhập vào; có tính cả việc tranh chấp nguồn lực (令和5年度春期 問52). Theo bài giảng, CCPM còn là chủ đề một câu 午後 kỳ 令和7年度春期.</li></ul><p><b>EVM</b> đo cùng lúc tiến độ và chi phí bằng <b>出来高</b> (giá trị phần việc đã làm, quy theo ngân sách). Ba con số: <b>PV</b> = ngân sách của phần việc <em>dự định</em> xong đến hôm nay; <b>EV</b> = ngân sách của phần việc <em>thực tế</em> đã xong; <b>AC</b> = tiền thực tế đã chi. Mọi phép so sánh đều lấy EV làm gốc:</p><div class=\"formula\">SV = EV − PV (âm → chậm tiến độ)　　CV = EV − AC (âm → vượt ngân sách)<br>SPI = EV ÷ PV　　CPI = EV ÷ AC (nhỏ hơn 1 → xấu)<br>EAC (dự báo tổng chi phí khi xong) = BAC ÷ CPI (nếu hiệu suất chi phí hiện tại tiếp diễn)</div><p>Mẹo nhớ: tử số luôn là <b>EV</b>; chữ S (schedule) so với kế hoạch PV, chữ C (cost) so với tiền thật AC. Theo bài giảng, EVM ra 4/10 kỳ; ví dụ 令和5年度秋期 問52: EV − PV âm → tiến độ chậm hơn kế hoạch.</p>",
   "key": [
    "<b>クラッシング</b> là thêm nguồn lực vào việc trên đường găng, đổi lại tốn thêm chi phí.",
    "<b>ファストトラッキング</b> là chồng các việc tuần tự để làm song song, đổi lại tăng rủi ro 手戻り.",
    "<b>CCPM</b> gom phần dự phòng của từng việc thành バッファ chung; 合流バッファ đặt ở điểm đường không găng nhập vào.",
    "SV = EV − PV và CV = EV − AC (âm là xấu); SPI = EV ÷ PV và CPI = EV ÷ AC (dưới 1 là xấu) — tử số luôn là EV.",
    "Nếu hiệu suất chi phí hiện tại tiếp diễn thì EAC = BAC ÷ CPI."
   ],
   "terms": [
    [
     "クラッシング",
     "",
     "Crashing (tăng nguồn lực)",
     "Thêm người, tài nguyên cho việc trên đường găng; chi phí tăng."
    ],
    [
     "ファストトラッキング",
     "",
     "Fast tracking (làm chồng)",
     "Chạy song song các việc vốn tuần tự; rủi ro phải làm lại."
    ],
    [
     "出来高",
     "できだか",
     "Giá trị thu được (EV)",
     "Ngân sách tương ứng với phần việc thực tế đã hoàn thành."
    ],
    [
     "計画価値",
     "けいかくかち",
     "Giá trị kế hoạch (PV)",
     "Ngân sách của phần việc dự định hoàn thành đến thời điểm đo."
    ],
    [
     "実コスト",
     "じつコスト",
     "Chi phí thực tế (AC)",
     "Số tiền thực tế đã chi đến thời điểm đo."
    ],
    [
     "完成時総予算",
     "かんせいじそうよさん",
     "Tổng ngân sách khi hoàn thành (BAC)",
     "Ngân sách được duyệt cho toàn bộ dự án."
    ]
   ],
   "images": [
    {
     "src": "img/s0207.jpg",
     "caption": "Ba cách rút ngắn lịch: クラッシング (tốn tiền), ファストトラッキング (rủi ro làm lại), CCPM (バッファ, 合流バッファ)."
    },
    {
     "src": "img/s0208.jpg",
     "caption": "Đồ thị EVM với ba đường PV, EV, AC; SV = EV − PV âm là chậm; công thức SV, CV, SPI, CPI."
    },
    {
     "src": "img/s0210.jpg",
     "caption": "Đáp án 演習30: SPI = CPI = 0.8; EAC = 100 ÷ 0.8 = 125万円, hoặc 50 + 60 ÷ 0.8 = 125万円."
    }
   ],
   "traps": [
    "Đảo hai khái niệm: “thêm người” là クラッシング, “làm chồng” là ファストトラッキング. Thêm người vào việc <em>không</em> nằm trên đường găng thì không rút ngắn được dự án.",
    "Lấy PV hoặc AC làm tử số — tử số của SPI và CPI luôn là EV.",
    "Thấy SV âm mà tưởng là thiếu/dư ngân sách — SV nói về tiến độ, CV mới nói về chi phí."
   ],
   "example": {
    "q": "完成時総予算（BAC）は100万円、現時点でPV＝50万円、EV＝40万円、AC＝50万円である。SPIとCPIを求め、状況を説明せよ。現在のコスト効率が続く場合の完成時総コスト（EAC）も求めよ。",
    "a": "<p><b>(1)</b></p><div class=\"formula\">SPI = EV ÷ PV = 40 ÷ 50 = 0.8<br>CPI = EV ÷ AC = 40 ÷ 50 = 0.8</div><p>Cả hai đều nhỏ hơn 1 → <b>tiến độ chậm và chi phí vượt ngân sách</b> (SV = 40 − 50 = −10万円, CV = 40 − 50 = −10万円).</p><p><b>(2)</b> Cách 1 – dùng công thức:</p><div class=\"formula\">EAC = BAC ÷ CPI = 100 ÷ 0.8 = 125万円</div><p>Cách 2 – hiểu bản chất: phần việc còn lại, tính theo ngân sách, là BAC − EV = 100 − 40 = 60万円. Với CPI 0.8 (mỗi 1 yên ngân sách thực tế tốn 1.25 yên), phần còn lại sẽ tốn 60 ÷ 0.8 = 75万円. Cộng với 50万円 đã chi: 50 + 75 = <b>125万円</b> — trùng với cách 1.</p>"
   },
   "quiz": [
    {
     "q": "ファストトラッキングの例はどれか。",
     "choices": [
      "クリティカルパス上の作業に開発者を2人増員する",
      "全体の設計完了を待たず、設計済みのモジュールから実装を始める",
      "余裕時間をプロジェクト末尾のバッファにまとめる",
      "一部機能を次期開発に移して範囲を縮小する"
     ],
     "answer": 1,
     "explain": "Làm chồng các việc vốn tuần tự = ファストトラッキング (đúng như đề 令和6年度秋期 問54), rủi ro là 手戻り khi thiết kế thay đổi. Thêm người là クラッシング; gom dự phòng là CCPM; thu hẹp phạm vi là thay đổi スコープ."
    },
    {
     "q": "PV＝80万円、EV＝100万円、AC＝120万円である。進捗とコストの状況はどれか。",
     "choices": [
      "計画より遅く、コスト超過",
      "計画より遅く、コスト効率は良い",
      "計画より早く、コスト超過",
      "計画より早く、コスト効率は良い"
     ],
     "answer": 2,
     "explain": "SPI = 100 ÷ 80 = 1.25 &gt; 1 → nhanh hơn kế hoạch; CPI = 100 ÷ 120 ≈ 0.83 &lt; 1 → tốn hơn ngân sách. Bẫy: thấy AC (120) lớn hơn PV (80) rồi kết luận “chậm và vượt chi” — phải so cả PV và AC với EV."
    }
   ]
  },
  {
   "idx": 74,
   "t": 6855,
   "title_ja": "リスクへの対応",
   "title_vi": "Ứng phó rủi ro và giá trị tiền kỳ vọng (EMV)",
   "body": "<p>Trong PMBOK, <b>リスク</b> là sự kiện bất định có thể xảy ra trong tương lai — không chỉ <b>脅威</b> (ảnh hưởng xấu) mà còn có <b>好機</b> (ảnh hưởng tốt). Mỗi loại có 4 chiến lược ứng phó, xếp theo cặp tương ứng:</p><table><thead><tr><th>脅威 (rủi ro xấu)</th><th>好機 (cơ hội)</th></tr></thead><tbody><tr><td><b>回避</b>: đổi kế hoạch để loại bỏ hẳn rủi ro (vd. bỏ công nghệ chưa kiểm chứng)</td><td><b>活用</b>: làm cho cơ hội chắc chắn xảy ra (vd. giao người giỏi nhất để về đích sớm)</td></tr><tr><td><b>転嫁 (移転)</b>: chuyển tác động sang bên thứ ba (mua bảo hiểm, hợp đồng trọn gói)</td><td><b>共有</b>: chia sẻ với đối tác có khả năng nắm bắt cơ hội tốt hơn</td></tr><tr><td><b>軽減</b>: giảm xác suất hoặc tác động (làm prototype, tăng test)</td><td><b>強化</b>: <em>tăng</em> xác suất hoặc tác động của cơ hội (令和3年度春期)</td></tr><tr><td><b>受容</b>: chấp nhận, chuẩn bị dự phòng</td><td><b>受容</b>: đón nhận nếu cơ hội đến, không chủ động theo đuổi</td></tr></tbody></table><p><b>コンティンジェンシー計画</b> là biện pháp được <em>quyết định trước</em> để thực hiện <em>khi</em> rủi ro thực sự xảy ra (令和4年度春期 問54) — giống runbook xử lý sự cố được viết sẵn trước khi có sự cố.</p><p>Khi so sánh các phương án bằng tiền, dùng <b>期待金額価値 (EMV)</b>: lấy số tiền của từng kết quả nhân với xác suất rồi cộng lại; nếu có chi phí đầu tư thì trừ đi. Sơ đồ nhánh dùng để tính gọi là <b>デシジョンツリー</b>; chọn phương án có EMV lớn nhất. Dạng tính này ra ở 令和6年度春期 問54 và 令和7年度秋期 問54. Điểm then chốt: <em>luôn trừ khoản đầu tư rồi mới so sánh</em> — chỉ nhìn kỳ vọng doanh thu rất dễ chọn nhầm.</p>",
   "key": [
    "Rủi ro gồm cả <b>脅威</b> và <b>好機</b>; 脅威 có 回避・転嫁・軽減・受容, 好機 có 活用・共有・強化・受容.",
    "<b>強化</b> là tăng xác suất hoặc tác động của <em>cơ hội</em>; đừng nhầm với 軽減 (giảm rủi ro xấu).",
    "<b>コンティンジェンシー計画</b> là biện pháp quyết định trước, thực hiện khi rủi ro xảy ra.",
    "<b>期待金額価値</b> = Σ(số tiền × xác suất) − đầu tư; chọn phương án có giá trị lớn nhất."
   ],
   "terms": [
    [
     "脅威",
     "きょうい",
     "Mối đe dọa",
     "Rủi ro có ảnh hưởng xấu đến dự án."
    ],
    [
     "好機",
     "こうき",
     "Cơ hội",
     "Rủi ro có ảnh hưởng tốt; chiến lược 活用・共有・強化・受容."
    ],
    [
     "転嫁",
     "てんか",
     "Chuyển giao rủi ro",
     "Chuyển tác động của rủi ro cho bên thứ ba, ví dụ mua bảo hiểm."
    ],
    [
     "コンティンジェンシー計画",
     "コンティンジェンシーけいかく",
     "Kế hoạch dự phòng",
     "Hành động định sẵn, thực hiện khi rủi ro xảy ra."
    ],
    [
     "期待金額価値",
     "きたいきんがくかち",
     "Giá trị tiền kỳ vọng (EMV)",
     "Tổng của (số tiền × xác suất) trên các kết quả có thể xảy ra."
    ],
    [
     "デシジョンツリー",
     "",
     "Cây quyết định",
     "Sơ đồ nhánh để tính EMV của từng phương án."
    ]
   ],
   "images": [
    {
     "src": "img/s0211.jpg",
     "caption": "Chiến lược ứng phó cho 脅威 và 好機, định nghĩa コンティンジェンシー計画 và 期待金額価値, kèm số câu đề cũ."
    },
    {
     "src": "img/s0213.jpg",
     "caption": "Đáp án 演習31: 新規開発 32億円 lớn hơn 既存改修 27億円 — nhớ trừ đầu tư trước khi so sánh."
    }
   ],
   "traps": [
    "So sánh chỉ bằng kỳ vọng doanh thu (92 so với 47 ở 演習31) mà quên trừ đầu tư — chênh lệch thật chỉ là 5億円; với số liệu khác, kết luận có thể đảo ngược.",
    "Nhầm 強化 (dành cho 好機) với 軽減 (dành cho 脅威); và nhầm “mua bảo hiểm” là 軽減 — mua bảo hiểm là 転嫁.",
    "コンティンジェンシー計画 không phải biện pháp làm ngay để giảm rủi ro (đó là 軽減), mà là kế hoạch sẵn sàng thực hiện khi rủi ro xảy ra."
   ],
   "example": {
    "q": "需要大の確率は0.6、需要小は0.4とする。新規開発の投資額は60億円、売上は需要大で120億円、需要小で50億円である。既存改修は投資額20億円、売上は順に55億円、35億円である。期待売上から投資額を引いた値を比較し、有利な案とその金額を答えよ。",
    "a": "<div class=\"formula\">新規開発: 120 × 0.6 + 50 × 0.4 = 72 + 20 = 92 → 92 − 60 = 32億円<br>既存改修: 55 × 0.6 + 35 × 0.4 = 33 + 14 = 47 → 47 − 20 = 27億円</div><p><b>Đáp án: 新規開発, 32億円.</b></p><p>Nhận xét: nếu chỉ nhìn kỳ vọng doanh thu (92 so với 47) thì 新規開発 có vẻ vượt trội gần gấp đôi, nhưng sau khi trừ đầu tư thì chênh lệch chỉ còn 32 − 27 = 5億円. Đề thật hay đặt bẫy ở đúng bước trừ đầu tư này, nên hãy viết đủ cả hai bước.</p>"
   },
   "quiz": [
    {
     "q": "需要が大きい確率は0.6、小さい確率は0.4である。案Aは投資50億円で売上が順に100、40億円、案Bは投資15億円で売上が55、30億円である。投資額を引いた期待金額価値が大きい案とその金額はどれか。",
     "choices": [
      "案A, 76億円",
      "案A, 26億円",
      "案B, 30億円",
      "案B, 45億円"
     ],
     "answer": 2,
     "explain": "案A: 100 × 0.6 + 40 × 0.4 = 60 + 16 = 76 → 76 − 50 = 26. 案B: 55 × 0.6 + 30 × 0.4 = 33 + 12 = 45 → 45 − 15 = 30. Vậy chọn 案B (30億円). Nếu quên trừ đầu tư sẽ chọn nhầm 案A vì 76 &gt; 45."
    },
    {
     "q": "好機の発生確率やプラスの影響を高めるリスク対応戦略はどれか。",
     "choices": [
      "強化",
      "軽減",
      "転嫁",
      "回避"
     ],
     "answer": 0,
     "explain": "強化 (enhance) = tăng xác suất hoặc tác động của 好機 (令和3年度春期). 軽減 là giảm xác suất/tác động của 脅威 — ngược chiều; 転嫁 và 回避 cũng là chiến lược dành cho 脅威."
    }
   ]
  },
  {
   "idx": 75,
   "t": 6970,
   "title_ja": "第7章 マネジメント｜サービスマネジメント",
   "title_vi": "Quản lý dịch vụ IT: các quy trình và tính khả dụng trong SLA",
   "body": "<p><b>サービスマネジメント</b> là quản lý để cung cấp dịch vụ IT một cách ổn định (chuẩn: <b>JIS Q 20000-1</b>; tập thực hành tốt: <b>ITIL</b>). Các quy trình chính:</p><table><thead><tr><th>プロセス</th><th>Mục đích</th></tr></thead><tbody><tr><td>インシデント管理</td><td>Khôi phục dịch vụ bị gián đoạn <b>nhanh nhất có thể</b>; dùng cách tạm thời (回避策) cũng được</td></tr><tr><td>問題管理</td><td>Tìm <b>nguyên nhân gốc</b> của インシデント và ngăn tái diễn</td></tr><tr><td>変更管理</td><td>Đánh giá ảnh hưởng, phê duyệt rồi thực hiện thay đổi với rủi ro thấp</td></tr><tr><td>リリース・展開管理</td><td>Triển khai chắc chắn thay đổi đã được duyệt lên môi trường production</td></tr><tr><td>サービスレベル管理</td><td>Thỏa thuận <b>SLA</b> với khách hàng, giám sát và báo cáo mức đạt</td></tr><tr><td>構成管理</td><td>Ghi lại chính xác các <b>CI</b> (構成品目) và quan hệ giữa chúng</td></tr></tbody></table><p>Ví dụ ca trực: 2 giờ sáng DB chết — restart cho dịch vụ chạy lại là việc của インシデント管理; tuần sau ngồi phân tích vì sao bộ nhớ rò rỉ rồi sửa tận gốc là 問題管理. Câu hỏi gần như kỳ nào cũng có: “hoạt động của 問題管理 là gì” → <b>xác định nguyên nhân gốc</b> (令和4年度秋期 問55・令和7年度秋期 問56).</p><p>Trong SLA, mục tiêu <b>可用性</b> thường được ghi bằng %:</p><div class=\"formula\">可用性 = (サービス提供時間 − 停止時間) ÷ サービス提供時間</div><p>Bước quan trọng nhất là tính đúng <b>tổng thời gian cung cấp dịch vụ</b> trước: dịch vụ có thể chỉ chạy 7時〜22時, chỉ một số ngày trong tháng, và thời gian dừng theo kế hoạch (計画停止) thường <em>không</em> tính vào thời gian cung cấp — luôn kiểm tra từng điều kiện và theo đúng định nghĩa trong đề.</p>",
   "key": [
    "<b>インシデント管理</b> khôi phục nhanh (dùng 回避策 cũng được); <b>問題管理</b> tìm nguyên nhân gốc và ngăn tái diễn.",
    "<b>サービスレベル管理</b> thỏa thuận SLA với khách hàng rồi giám sát, báo cáo mức đạt.",
    "可用性 = (提供時間 − 停止時間) ÷ 提供時間; luôn tính tổng 提供時間 theo đúng điều kiện của đề trước.",
    "Chuẩn của hệ thống quản lý dịch vụ là <b>JIS Q 20000-1</b>; ITIL là tập thực hành tốt."
   ],
   "terms": [
    [
     "インシデント管理",
     "インシデントかんり",
     "Quản lý sự cố",
     "Khôi phục dịch vụ nhanh nhất, chấp nhận giải pháp tạm thời."
    ],
    [
     "問題管理",
     "もんだいかんり",
     "Quản lý vấn đề",
     "Tìm nguyên nhân gốc của sự cố và ngăn tái diễn."
    ],
    [
     "回避策",
     "かいひさく",
     "Giải pháp tạm (workaround)",
     "Cách tạm thời để dịch vụ chạy lại khi chưa sửa tận gốc."
    ],
    [
     "構成品目",
     "こうせいひんもく",
     "Hạng mục cấu hình (CI)",
     "Phần cứng, phần mềm, tài liệu… được quản lý trong 構成管理."
    ],
    [
     "サービスレベル合意書",
     "サービスレベルごういしょ",
     "Thỏa thuận mức dịch vụ (SLA)",
     "Văn bản thống nhất nội dung và mục tiêu dịch vụ với khách hàng."
    ],
    [
     "可用性",
     "かようせい",
     "Tính khả dụng",
     "Tỷ lệ thời gian dịch vụ không bị dừng trên tổng thời gian cung cấp."
    ]
   ],
   "images": [
    {
     "src": "img/s0215.jpg",
     "caption": "Các quy trình chính của サービスマネジメント và mục đích; chuẩn JIS Q 20000-1, ITIL."
    },
    {
     "src": "img/s0216.jpg",
     "caption": "Công thức 可用性 trong SLA và đề 令和7年度春期 問55; 計画停止 thường không tính vào thời gian cung cấp."
    },
    {
     "src": "img/s0218.jpg",
     "caption": "Đáp án 演習32: 300 giờ cung cấp, được phép dừng 1.5 giờ, thực tế dừng 2.1 giờ → cần ít hơn 0.6 giờ."
    }
   ],
   "traps": [
    "Phương án “tìm và loại bỏ nguyên nhân gốc” được gán cho インシデント管理 — sai, đó là 問題管理; インシデント管理 ưu tiên khôi phục nhanh.",
    "Tính thời gian cung cấp theo 24 giờ × 30 ngày trong khi đề chỉ cung cấp 7時〜22時, 20 ngày mỗi tháng.",
    "Đưa 計画停止 vào thời gian cung cấp hoặc vào thời gian dừng khi đề định nghĩa khác."
   ],
   "example": {
    "q": "可用性の目標は99.5％以上で、サービス提供時間は7時から22時までの月20日間である。実績が99.3％だった月に目標を達成するには、停止時間を最低何時間短縮する必要があったか。",
    "a": "<div class=\"formula\">① Thời gian cung cấp mỗi tháng = (22 − 7) × 20 = 15 × 20 = 300 giờ<br>② Thời gian dừng cho phép = 300 × (100 − 99.5)% = 300 × 0.5% = 1.5 giờ<br>③ Thời gian dừng thực tế = 300 × (100 − 99.3)% = 300 × 0.7% = 2.1 giờ<br>④ Cần giảm = 2.1 − 1.5 = 0.6 giờ</div><p><b>Đáp án: 0.6 giờ</b> (36 phút). Cách nhanh: chênh lệch 可用性 là 99.5 − 99.3 = 0.2% → 300 × 0.2% = 0.6 giờ.</p>"
   },
   "quiz": [
    {
     "q": "問題管理に該当する活動はどれか。",
     "choices": [
      "サービスを直ちに復旧するためサーバを再起動する",
      "顧客と可用性の目標を合意する",
      "繰り返し発生するインシデントの根本原因を特定し、解消策を検討する",
      "承認済みの修正プログラムを本番環境に配布する"
     ],
     "answer": 2,
     "explain": "問題管理 = tìm nguyên nhân gốc, ngăn tái diễn (令和4年度秋期 問55・令和7年度秋期 問56). Khởi động lại để chạy ngay là インシデント管理; thỏa thuận mục tiêu là サービスレベル管理; triển khai bản vá là リリース・展開管理."
    },
    {
     "q": "サービス提供時間は1日9時から21時まで、月25日間である。提供時間中の停止が月に合計1.5時間のとき、可用性は幾らか。",
     "choices": [
      "99.25%",
      "99.5%",
      "99.75%",
      "99.9%"
     ],
     "answer": 1,
     "explain": "Thời gian cung cấp = 12 × 25 = 300 giờ → (300 − 1.5) ÷ 300 = 0.995 = 99.5%. 99.75% là kết quả nếu tính nhầm 24 giờ × 25 ngày = 600 giờ — đúng cái bẫy “không đọc kỹ khung giờ cung cấp”."
    }
   ]
  },
  {
   "idx": 76,
   "t": 7116,
   "title_ja": "事業継続：RTO・RPO・RLO",
   "title_vi": "Liên tục kinh doanh: RTO・RPO・RLO, sao lưu và tính số người trực ca",
   "body": "<p>Khi thảm họa làm dịch vụ dừng, mục tiêu khôi phục được đặt bằng 3 chỉ số:</p><ul><li><b>RTO</b> (目標復旧時間): kể từ lúc gián đoạn, <em>trong bao lâu</em> phải khôi phục.</li><li><b>RPO</b> (目標復旧時点): dữ liệu phải khôi phục về được <em>thời điểm nào</em> — tức chấp nhận mất tối đa bao nhiêu dữ liệu. RPO quyết định <b>chu kỳ backup</b>.</li><li><b>RLO</b> (目標復旧レベル): khôi phục đến <em>mức nào</em>, ví dụ phục vụ bao nhiêu % người dùng (令和6年度秋期 問55).</li></ul><p>Ví dụ 令和4年度春期 問55: RTO 3 giờ, RPO “12 giờ trước” → chỉ cần khôi phục được dữ liệu của 12 giờ trước, nên backup <b>tối đa 12 giờ một lần</b> là đủ. Con số 3 giờ của RTO không liên quan đến chu kỳ backup — đừng nhầm hai chỉ số.</p><p>Ba kiểu backup (câu mô tả 差分 đã ra nguyên văn hai lần: 令和3年度春期・令和5年度秋期 問57):</p><table><thead><tr><th>方式</th><th>Lưu gì</th><th>Khôi phục</th></tr></thead><tbody><tr><td>フルバックアップ</td><td>Toàn bộ dữ liệu</td><td>Chỉ cần bản full mới nhất; nhưng lưu lâu</td></tr><tr><td>差分バックアップ</td><td>Mọi thay đổi kể từ lần <b>full</b> gần nhất</td><td>Full + bản 差分 <b>mới nhất</b></td></tr><tr><td>増分バックアップ</td><td>Thay đổi kể từ lần backup <b>gần nhất</b> (full hoặc 増分)</td><td>Full + <b>tất cả</b> các bản 増分 sau đó, theo thứ tự</td></tr></tbody></table><p>So sánh kiểu dev: 増分 giống chuỗi commit — mỗi lần lưu nhỏ và nhanh, nhưng khôi phục phải “replay” từng cái; 差分 giống diff so với tag release — mỗi ngày phình to dần nhưng khôi phục chỉ cần 2 bản.</p><p>Phần này còn có dạng tính <b>số người trực ca</b> (演習33): đếm tổng số lượt người cần trong một chu kỳ, chia cho số lượt mỗi người được làm, rồi <b>luôn làm tròn lên</b>.</p>",
   "key": [
    "<b>RTO</b> là trong bao lâu phải khôi phục; <b>RPO</b> là khôi phục về dữ liệu của thời điểm nào (quyết định chu kỳ backup); <b>RLO</b> là khôi phục đến mức nào.",
    "RPO “12 giờ trước” nghĩa là backup ít nhất 12 giờ một lần; RTO không quyết định chu kỳ backup.",
    "<b>差分</b> lưu thay đổi từ lần full gần nhất, khôi phục bằng full + 差分 mới nhất; <b>増分</b> lưu thay đổi từ lần backup gần nhất, khôi phục bằng full + mọi 増分.",
    "Bài toán số người trực ca: tổng lượt cần ÷ số lượt mỗi người, và <b>luôn làm tròn lên</b>."
   ],
   "terms": [
    [
     "目標復旧時間",
     "もくひょうふっきゅうじかん",
     "RTO",
     "Thời gian tối đa từ lúc gián đoạn đến lúc khôi phục."
    ],
    [
     "目標復旧時点",
     "もくひょうふっきゅうじてん",
     "RPO",
     "Thời điểm mà dữ liệu cần khôi phục về; quyết định chu kỳ backup."
    ],
    [
     "目標復旧レベル",
     "もくひょうふっきゅうレベル",
     "RLO",
     "Mức độ dịch vụ cần đạt được khi khôi phục."
    ],
    [
     "差分バックアップ",
     "さぶんバックアップ",
     "Sao lưu vi sai",
     "Lưu mọi thay đổi kể từ lần full gần nhất."
    ],
    [
     "増分バックアップ",
     "ぞうぶんバックアップ",
     "Sao lưu gia tăng",
     "Lưu thay đổi kể từ lần backup gần nhất."
    ],
    [
     "事業継続計画",
     "じぎょうけいぞくけいかく",
     "Kế hoạch liên tục kinh doanh (BCP)",
     "Kế hoạch duy trì và khôi phục nghiệp vụ trọng yếu khi có thảm họa."
    ]
   ],
   "images": [
    {
     "src": "img/s0219.jpg",
     "caption": "RTO・RPO・RLO và ví dụ 令和4年度春期 問55: RPO 12 giờ trước → backup tối đa 12 giờ một lần."
    },
    {
     "src": "img/s0220.jpg",
     "caption": "So sánh フル・差分・増分バックアップ: lưu những gì và khôi phục thế nào."
    },
    {
     "src": "img/s0222.jpg",
     "caption": "Đáp án 演習33: 21 ca × 2 người = 42 lượt; 42 ÷ 5 = 8.4 → làm tròn lên 9 người."
    }
   ],
   "traps": [
    "Dùng RTO (3 giờ) để quyết định chu kỳ backup — chu kỳ backup do RPO quyết định.",
    "Tráo mô tả 差分 và 増分: “thay đổi từ lần full gần nhất” là 差分; “thay đổi từ lần backup gần nhất” là 増分.",
    "Làm tròn xuống trong bài số người (8.4 → 8): 8 người chỉ làm được 40 lượt, thiếu 2 lượt."
   ],
   "example": {
    "q": "24時間365日、1日3交替で運用し、各勤務帯に最低2人を配置する。1人の勤務は7日間で最大5回とする。必要な人数の最小値を求めよ。",
    "a": "<div class=\"formula\">① Số ca trong 7 ngày = 3 ca × 7 ngày = 21 ca<br>② Tổng lượt người cần = 21 ca × 2 người = 42 lượt<br>③ Số người = 42 ÷ 5 = 8.4 → làm tròn lên = 9 người</div><p><b>Đáp án: 9 người.</b> Kiểm tra: 8 người × 5 lượt = 40 lượt &lt; 42 (thiếu 2 lượt); 9 người × 5 lượt = 45 lượt ≥ 42 (đủ). Vì sao lấy chu kỳ 7 ngày? Vì giới hạn làm việc được cho theo “7 ngày”, nên đếm đúng trong chu kỳ đó; con số 365 ngày chỉ cho biết hệ thống chạy liên tục, không cần đưa vào phép tính.</p>"
   },
   "quiz": [
    {
     "q": "RTOは2時間、RPOは障害発生の6時間前である。定期バックアップだけでデータを復旧する場合、RPOを満たすための取得間隔の上限について適切な説明はどれか。",
     "choices": [
      "RTOと合わせて必ず2時間とする",
      "RTOとRPOを足して8時間とする",
      "1日1回で十分である",
      "6時間以内とする"
     ],
     "answer": 3,
     "explain": "RPO “6 giờ trước” nghĩa là chấp nhận mất tối đa 6 giờ dữ liệu → backup ít nhất 6 giờ một lần. RTO là thời gian khôi phục, không quyết định chu kỳ backup; cộng RTO với RPO không có ý nghĩa."
    },
    {
     "q": "日曜日にフルバックアップ、月曜から木曜まで毎日増分バックアップを取得した。金曜朝の障害後、木曜終了時の状態に戻すために必要なものはどれか。",
     "choices": [
      "日曜のフルと月曜から木曜の増分を順に適用する",
      "日曜のフルと木曜の増分だけを適用する",
      "木曜の増分だけを使う",
      "月曜から木曜の増分だけを使う"
     ],
     "answer": 0,
     "explain": "Mỗi bản 増分 chỉ chứa thay đổi kể từ lần backup ngay trước, nên phải áp bản full rồi lần lượt mọi bản 増分. “Full + bản mới nhất” là cách khôi phục của 差分バックアップ."
    }
   ]
  },
  {
   "idx": 77,
   "t": 7231,
   "title_ja": "可用性とファシリティの用語",
   "title_vi": "Thuật ngữ khả dụng, cơ sở hạ tầng (ファシリティ) và vận hành trên cloud",
   "body": "<p>Phần này là các thuật ngữ ngắn nhưng hay ra:</p><ul><li><b>MTRS</b> (平均サービス回復時間): thời gian trung bình từ khi dịch vụ dừng đến khi khôi phục — chỉ số về <b>保守性</b> (tính bảo trì), càng ngắn càng tốt (令和4年度春期 問56).</li><li><b>FTA</b> (故障の木解析): bắt đầu từ sự kiện <em>không mong muốn</em> ở đỉnh (vd. “hệ thống dừng”), phân nhánh xuống các nguyên nhân bằng cổng AND/OR thành hình cây; tính được <b>xác suất xảy ra</b> (令和7年度秋期 問55). Hướng đi: từ trên xuống.</li><li><b>FMEA</b>: ngược lại, xuất phát từ <b>chế độ hỏng của từng linh kiện</b> rồi phân tích ảnh hưởng lên toàn hệ thống — hướng đi: từ dưới lên.</li></ul><p>Thuật ngữ cơ sở hạ tầng (<b>ファシリティ</b>) của data center: <b>UPS</b> cấp điện tạm thời khi mất điện; <b>液浸冷却</b> nhúng cả server vào chất lỏng để làm mát — xuất hiện gần đây vì server cho AI tạo sinh tỏa nhiệt rất lớn (令和7年度秋期 問57); <b>GHGプロトコルのスコープ1</b> là phát thải khí nhà kính <em>trực tiếp</em> do chính doanh nghiệp đốt nhiên liệu (令和6年度春期 問57). Bổ sung: スコープ2 là phát thải gián tiếp từ điện, nhiệt mua vào; スコープ3 là các phát thải gián tiếp khác trong chuỗi giá trị.</p><p><b>Trách nhiệm vận hành khi lên cloud</b> (cùng một câu đã ra hai lần: 令和5年度春期 問57・令和7年度春期 問56):</p><table><thead><tr><th>Dịch vụ</th><th>Nhà cung cấp quản lý</th><th>Còn lại cho người dùng</th></tr></thead><tbody><tr><td>IaaS</td><td>Phần cứng, mạng, ảo hóa</td><td>OS, middleware, ứng dụng</td></tr><tr><td>PaaS</td><td>Phạm vi của IaaS + OS, middleware</td><td>Ứng dụng (vd. giám sát job batch nghiệp vụ)</td></tr><tr><td>SaaS</td><td>Đến cả ứng dụng</td><td>Quản lý người dùng, dữ liệu</td></tr></tbody></table><p>Vì vậy chuyển server lên IaaS thì không còn phải bật/tắt server vật lý hay kiểm tra đèn báo lỗi phần cứng; chuyển tiếp middleware lên PaaS thì không phải tự cập nhật middleware nữa — nhưng <b>giám sát batch của hệ thống nghiệp vụ</b> vẫn là việc của người dùng.</p>",
   "key": [
    "<b>MTRS</b> đo tính bảo trì của dịch vụ: thời gian khôi phục trung bình, càng ngắn càng tốt.",
    "<b>FTA</b> đi từ sự kiện không mong muốn xuống nguyên nhân (hình cây, tính được xác suất); <b>FMEA</b> đi từ chế độ hỏng của linh kiện lên ảnh hưởng hệ thống.",
    "<b>液浸冷却</b> là nhúng server vào chất lỏng để làm mát; <b>スコープ1</b> là phát thải trực tiếp do chính doanh nghiệp đốt nhiên liệu.",
    "Chuyển IaaS → PaaS thì hết việc phần cứng và cập nhật middleware, nhưng giám sát batch nghiệp vụ vẫn do người dùng làm."
   ],
   "terms": [
    [
     "平均サービス回復時間",
     "へいきんサービスかいふくじかん",
     "MTRS",
     "Thời gian trung bình để khôi phục dịch vụ; chỉ số về 保守性."
    ],
    [
     "故障の木解析",
     "こしょうのきかいせき",
     "FTA – phân tích cây lỗi",
     "Phân tích từ sự kiện xấu xuống nguyên nhân, tính được xác suất."
    ],
    [
     "FMEA",
     "",
     "Phân tích chế độ hỏng và ảnh hưởng",
     "Từ chế độ hỏng của linh kiện suy ra ảnh hưởng lên hệ thống."
    ],
    [
     "無停電電源装置",
     "むていでんでんげんそうち",
     "UPS",
     "Cấp điện tạm thời khi mất điện."
    ],
    [
     "液浸冷却",
     "えきしんれいきゃく",
     "Làm mát ngâm chất lỏng",
     "Nhúng cả vỏ server vào chất lỏng để tản nhiệt."
    ]
   ],
   "images": [
    {
     "src": "img/s0223.jpg",
     "caption": "Bảng thuật ngữ: MTRS, FTA, FMEA, UPS, 液浸冷却, GHGプロトコルのスコープ1, kèm số câu đề."
    },
    {
     "src": "img/s0224.jpg",
     "caption": "Phân chia trách nhiệm IaaS/PaaS/SaaS và ví dụ đề: chuyển IaaS → PaaS thì không cần cập nhật middleware."
    }
   ],
   "traps": [
    "Đảo FTA và FMEA: FTA bắt đầu từ sự kiện đỉnh (kết quả xấu), FMEA bắt đầu từ linh kiện.",
    "Cho rằng lên PaaS thì nhà cung cấp lo luôn cả giám sát batch nghiệp vụ — ứng dụng và các job của nó vẫn là việc của người dùng.",
    "Nhầm スコープ1 với phát thải từ điện mua vào (đó là スコープ2)."
   ],
   "example": {
    "q": "業務システムをオンプレミスからIaaSへ移し、更にミドルウェアまで事業者が管理するPaaSへ移した。利用企業側に残る作業はどれか。<br>ア　物理サーバの起動・停止<br>イ　故障ランプの確認と機器保守<br>ウ　ミドルウェアの更新<br>エ　業務システムのバッチ処理の監視",
    "a": "<p><b>Đáp án: エ</b>.</p><p>Lên IaaS: phần cứng, mạng, ảo hóa do nhà cung cấp lo → ア, イ không còn. Lên PaaS: OS và middleware cũng do nhà cung cấp lo → ウ không còn. Ứng dụng nghiệp vụ và các job batch của nó luôn thuộc về người dùng ở cả IaaS lẫn PaaS → エ còn lại.</p>"
   },
   "quiz": [
    {
     "q": "個々の部品の故障モードから出発し、システム全体への影響を分析する手法はどれか。",
     "choices": [
      "FTA",
      "MTRS",
      "パレート図",
      "FMEA"
     ],
     "answer": 3,
     "explain": "FMEA đi từ linh kiện lên hệ thống. FTA đi ngược lại: từ sự kiện không mong muốn xuống nguyên nhân và tính được xác suất (令和7年度秋期 問55). MTRS là chỉ số thời gian khôi phục; パレート図 là một công cụ QC."
    },
    {
     "q": "講義で扱うGHGプロトコルのスコープ1に該当するものはどれか。",
     "choices": [
      "自社での燃料燃焼などによる直接排出",
      "購入した電力の使用に伴う間接排出",
      "仕入先による輸送などサプライチェーンの排出",
      "カーボンクレジットで相殺された排出量"
     ],
     "answer": 0,
     "explain": "スコープ1 = phát thải trực tiếp của chính doanh nghiệp (令和6年度春期 問57). Phát thải từ điện mua vào là スコープ2; phát thải trong chuỗi cung ứng là スコープ3."
    }
   ]
  },
  {
   "idx": 78,
   "t": 7297,
   "title_ja": "第7章 マネジメント｜システム監査と内部統制",
   "title_vi": "Kiểm toán hệ thống: tính độc lập, quy trình và 監査調書",
   "body": "<p><b>システム監査</b> là hoạt động trong đó <b>システム監査人</b>, ở vị trí độc lập với bộ phận được kiểm toán, kiểm tra – đánh giá – xác minh việc quản trị, quản lý và kiểm soát (ガバナンス・マネジメント・コントロール) hệ thống thông tin, rồi đưa ra <b>保証</b> (đảm bảo) hoặc <b>助言</b> (tư vấn). Hai căn cứ là <b>システム監査基準</b> — quy tắc hành xử của kiểm toán viên — và <b>システム管理基準</b> — thước đo để đánh giá việc quản lý có tốt không. Cả hai đã được sửa đổi năm 令和5年 và đề gần đây ra theo bản mới.</p><p>Điều quan trọng nhất ở kiểm toán viên là <b>独立性</b>: độc lập với đối tượng kiểm toán cả về hình thức (外観上) lẫn tinh thần (精神上). Đáp án của 令和7年度秋期 問58: trạng thái <em>không chịu ảnh hưởng hay áp lực không chính đáng từ bên thứ ba</em>. Có hai kiểu kiểm toán: <b>保証型</b> và <b>助言型</b> (令和3年度秋期 問57).</p><p>Quy trình: <b>監査計画</b> (kế hoạch trung–dài hạn, năm, từng cuộc) → <b>予備調査</b> → <b>本調査</b> → 評価・結論 → <b>監査報告</b> → <b>フォローアップ</b>.</p><ul><li><b>予備調査</b>: đọc tài liệu, manual để nắm nội dung nghiệp vụ và tổ chức. Không nhất thiết phải đến hiện trường — phương án “必ず現地に赴く” là sai (令和5年度春期 問58・令和6年度秋期 問59).</li><li><b>本調査</b>: thực hiện 監査手続 để thu thập bằng chứng kiểm toán đầy đủ và thích hợp.</li><li><b>監査調書</b>: hồ sơ ghi lại thủ tục đã làm, bằng chứng đã thu và quá trình đi đến kết luận — là <b>căn cứ hợp lý chống đỡ kết luận</b>; đã ra 3 lần (令和4年度春期 問59・令和5年度秋期 問58・令和6年度春期 問58).</li><li><b>フォローアップ</b>: kiểm toán viên <b>モニタリング</b> tình hình thực hiện cải tiến (令和7年度秋期 問59). Lập kế hoạch cải tiến hay chỉ thị cải tiến là việc của bên được kiểm toán; nếu kiểm toán viên tự làm thì mất tính độc lập.</li></ul><p>Liên tưởng với code review: reviewer không tự sửa code trong PR mình đang review rồi tự approve — tách vai trò mới giữ được độc lập.</p>",
   "key": [
    "<b>システム監査基準</b> là quy tắc hành xử của kiểm toán viên, <b>システム管理基準</b> là thước đo đánh giá; cả hai được sửa đổi năm 令和5年.",
    "<b>独立性</b> nghĩa là độc lập cả 外観上 lẫn 精神上, không chịu ảnh hưởng hay áp lực không chính đáng của bên thứ ba.",
    "<b>予備調査</b> nắm tình hình qua tài liệu, không bắt buộc đến hiện trường.",
    "<b>監査調書</b> ghi thủ tục, bằng chứng và quá trình đến kết luận — là căn cứ hợp lý của kết luận kiểm toán.",
    "Trong <b>フォローアップ</b>, kiểm toán viên chỉ モニタリング việc cải tiến; lập kế hoạch hay chỉ thị cải tiến là việc của bên được kiểm toán."
   ],
   "terms": [
    [
     "システム監査基準",
     "システムかんさきじゅん",
     "Chuẩn kiểm toán hệ thống",
     "Quy tắc hành xử của kiểm toán viên."
    ],
    [
     "システム管理基準",
     "システムかんりきじゅん",
     "Chuẩn quản lý hệ thống",
     "Thước đo để đánh giá việc quản lý hệ thống thông tin."
    ],
    [
     "独立性",
     "どくりつせい",
     "Tính độc lập",
     "Độc lập về hình thức và tinh thần với đối tượng kiểm toán."
    ],
    [
     "予備調査",
     "よびちょうさ",
     "Khảo sát sơ bộ",
     "Nắm nghiệp vụ và tổ chức qua tài liệu trước 本調査."
    ],
    [
     "監査調書",
     "かんさちょうしょ",
     "Hồ sơ làm việc kiểm toán",
     "Ghi thủ tục, bằng chứng, quá trình đi đến kết luận."
    ],
    [
     "監査証拠",
     "かんさしょうこ",
     "Bằng chứng kiểm toán",
     "Phải đầy đủ và thích hợp (十分かつ適切) để chống đỡ kết luận."
    ]
   ],
   "images": [
    {
     "src": "img/s0226.jpg",
     "caption": "Định nghĩa システム監査, hai chuẩn (sửa đổi năm 令和5年), tính độc lập và hai kiểu 保証型・助言型."
    },
    {
     "src": "img/s0227.jpg",
     "caption": "Luồng kiểm toán từ 監査計画 đến フォローアップ; 監査調書 được lập suốt quá trình."
    }
   ],
   "traps": [
    "“予備調査では必ず現地に赴く” — sai; có thể chỉ xem tài liệu, manual.",
    "“Kiểm toán viên lập kế hoạch cải tiến / chỉ thị cải tiến” — sai; kiểm toán viên chỉ đưa 改善提案 và theo dõi.",
    "Đảo vai trò hai chuẩn: システム監査基準 dành cho kiểm toán viên, システム管理基準 là thước đo đánh giá việc quản lý."
   ],
   "example": {
    "q": "監査調書の説明はどれか。<br>ア　被監査部門が提出する改善計画書<br>イ　監査手続、入手した証拠、結論に至る過程を記録し、監査結論の根拠とする文書<br>ウ　経営者向けの指摘事項と改善提案だけを記した報告書<br>エ　予備調査前の質問票",
    "a": "<p><b>Đáp án: イ</b>.</p><p>監査調書 là “nhật ký làm việc” của kiểm toán viên, được lập xuyên suốt 予備調査 → 本調査 → 評価・結論, và là căn cứ hợp lý để chống đỡ kết luận. ア là kế hoạch cải tiến của bên được kiểm toán; ウ là 監査報告書; エ chỉ là một công cụ dùng trong 予備調査, không phải 監査調書.</p>"
   },
   "quiz": [
    {
     "q": "フォローアップでシステム監査人が行うべきことはどれか。",
     "choices": [
      "被監査部門に代わって改善計画を立てる",
      "被監査部門に改善の実施を命令する",
      "改善提案の実施状況をモニタリングする",
      "自らシステムを修正する"
     ],
     "answer": 2,
     "explain": "Kiểm toán viên chỉ モニタリング việc thực hiện cải tiến (令和7年度秋期 問59). Lập kế hoạch, chỉ thị hay tự sửa là việc của bên được kiểm toán; nếu kiểm toán viên làm thì sẽ mất 独立性, vì sau này phải kiểm toán chính việc mình đã làm."
    },
    {
     "q": "予備調査の説明として適切なものはどれか。",
     "choices": [
      "資料やマニュアルで業務と組織を把握し、本調査に備える",
      "必ず現場で業務を観察する",
      "監査結論に必要な十分かつ適切な証拠を全て収集する",
      "報告後の改善状況を監視する"
     ],
     "answer": 0,
     "explain": "予備調査 = nắm tình hình qua tài liệu (令和5年度春期 問58・令和6年度秋期 問59), không bắt buộc đến hiện trường. Thu thập bằng chứng đầy đủ là 本調査; giám sát cải tiến là フォローアップ."
    }
   ]
  },
  {
   "idx": 79,
   "t": 7386,
   "title_ja": "監査の技法",
   "title_vi": "Kỹ thuật kiểm toán và kiểm soát nội bộ (内部統制)",
   "body": "<p><b>監査手続</b> là thủ tục để thu thập bằng chứng kiểm toán đầy đủ và thích hợp cho từng hạng mục kiểm toán (令和4年度秋期 問59・令和7年度春期 問59). Các kỹ thuật (技法) kỳ nào cũng ra dưới dạng ghép tên với mô tả:</p><table><thead><tr><th>技法</th><th>Nội dung</th></tr></thead><tbody><tr><td><b>ウォークスルー法</b></td><td>Lần theo luồng dữ liệu từ lúc phát sinh → nhập → xử lý → xuất → sử dụng, cùng các kiểm soát gắn vào luồng đó, trên giấy tờ hoặc thực tế. Ra nhiều nhất, 3 lần (令和3年度秋期 問59・令和6年度秋期 問58・令和7年度春期 問58)</td></tr><tr><td>インタビュー法</td><td>Hỏi trực tiếp người liên quan bằng lời</td></tr><tr><td><b>テストデータ法</b></td><td>Kiểm toán viên chuẩn bị <b>dữ liệu</b> test, chạy bằng <b>chương trình thật</b>, xem kết quả có như kỳ vọng không</td></tr><tr><td><b>並行シミュレーション法</b></td><td>Kiểm toán viên chuẩn bị <b>chương trình</b> riêng, cho cùng dữ liệu chạy qua chương trình đó và chương trình thật rồi so kết quả</td></tr><tr><td>突合・照合法</td><td>Đối chiếu các bản ghi liên quan với nhau</td></tr></tbody></table><p>Mẹo phân biệt: テストデータ法 = <em>dữ liệu của kiểm toán viên</em> + chương trình thật; 並行シミュレーション法 = <em>chương trình của kiểm toán viên</em> chạy song song để so.</p><p><b>内部統制</b> là cơ chế cài vào tổ chức để nghiệp vụ được thực hiện đúng đắn. Chuẩn của 金融庁 có 6 yếu tố cơ bản (統制環境・リスクの評価と対応・統制活動・情報と伝達・モニタリング・ITへの対応), trong đó có 「ITへの対応」. Kiểm soát liên quan đến IT chia làm hai (令和5年度秋期 問60):</p><ul><li><b>IT全般統制</b>: nền tảng chung cho mọi hệ thống — quản lý phát triển/thay đổi, quản lý vận hành, quản lý truy cập, quản lý thuê ngoài; cả quản lý ra vào phòng server, vận hành firewall.</li><li><b>IT業務処理統制</b>: kiểm soát chạy <em>bên trong</em> từng hệ thống nghiệp vụ — kiểm tra tính hợp lệ của dữ liệu nhập, duy trì tính chính xác của master, sửa lỗi (令和6年度春期 問60). Ví dụ: chức năng kiểm tra dữ liệu nhập của hệ thống quản lý bán hàng.</li></ul><p>Thêm nguyên tắc <b>職務の分離</b>: tách người nhập và người phê duyệt, không dồn quyền vào một người. Cách giải mọi câu kiểm toán (cả 午後 問11): ghép “muốn xác nhận điều gì (監査要点)” với “thủ tục đó thực sự cho biết điều gì”.</p>",
   "key": [
    "<b>ウォークスルー法</b> lần theo luồng dữ liệu từ phát sinh đến sử dụng cùng các kiểm soát trong luồng — là kỹ thuật ra nhiều nhất.",
    "<b>テストデータ法</b> cho dữ liệu của kiểm toán viên chạy trên chương trình thật; <b>並行シミュレーション法</b> cho chương trình của kiểm toán viên chạy song song với chương trình thật để so.",
    "<b>IT業務処理統制</b> chạy trong từng hệ thống nghiệp vụ (kiểm tra dữ liệu nhập, master); <b>IT全般統制</b> là nền tảng chung (phát triển/thay đổi, vận hành, truy cập, thuê ngoài).",
    "Giải đề kiểm toán bằng cách khớp <b>監査要点</b> (điều muốn xác nhận) với điều mà thủ tục thực sự chứng minh được."
   ],
   "terms": [
    [
     "ウォークスルー法",
     "ウォークスルーほう",
     "Phương pháp walkthrough",
     "Lần theo luồng dữ liệu và các kiểm soát gắn trong luồng."
    ],
    [
     "テストデータ法",
     "テストデータほう",
     "Phương pháp dữ liệu thử",
     "Dữ liệu của kiểm toán viên chạy trên chương trình thật."
    ],
    [
     "並行シミュレーション法",
     "へいこうシミュレーションほう",
     "Phương pháp mô phỏng song song",
     "Chương trình của kiểm toán viên và chương trình thật xử lý cùng dữ liệu để so kết quả."
    ],
    [
     "IT全般統制",
     "ITぜんぱんとうせい",
     "Kiểm soát chung về CNTT",
     "Kiểm soát nền tảng: phát triển/thay đổi, vận hành, truy cập, thuê ngoài."
    ],
    [
     "IT業務処理統制",
     "ITぎょうむしょりとうせい",
     "Kiểm soát xử lý nghiệp vụ bằng CNTT",
     "Kiểm soát trong từng hệ thống: kiểm tra dữ liệu nhập, master, sửa lỗi."
    ],
    [
     "職務の分離",
     "しょくむのぶんり",
     "Phân tách nhiệm vụ",
     "Tách người nhập và người phê duyệt để tránh sai sót, gian lận."
    ]
   ],
   "images": [
    {
     "src": "img/s0228.jpg",
     "caption": "Bảng 監査の技法: ウォークスルー法, インタビュー法, テストデータ法, 並行シミュレーション法, 突合・照合法 và định nghĩa 監査手続."
    },
    {
     "src": "img/s0229.jpg",
     "caption": "内部統制: IT全般統制 và IT業務処理統制 kèm ví dụ; nguyên tắc 職務の分離."
    },
    {
     "src": "img/s0231.jpg",
     "caption": "Đáp án 演習34: ウ — đối chiếu プルーフリスト với 受注伝票; nguyên tắc ghép 監査要点 với thủ tục."
    }
   ],
   "traps": [
    "Tráo テストデータ法 và 並行シミュレーション法 (ai chuẩn bị dữ liệu, ai chuẩn bị chương trình).",
    "Xếp quản lý ra vào phòng server hay vận hành firewall vào IT業務処理統制 — đó là IT全般統制.",
    "Chọn thủ tục kiểm tra “định dạng đúng” cho mục tiêu “không sót, không trùng” — フォーマットチェック không phát hiện được phiếu bị bỏ sót."
   ],
   "example": {
    "q": "受注伝票が漏れなく重複なく入力されたことを確かめる監査手続はどれか。<br>ア　例外取引の承認記録を調べる。<br>イ　テストデータで書式チェックを確認する。<br>ウ　出力したプルーフリストと受注伝票の照合印を確認する。<br>エ　並行シミュレーションでプログラムの論理を確認する。",
    "a": "<p><b>Đáp án: ウ</b>.</p><p><b>Bước 1 – xác định 監査要点:</b> cần chứng minh <em>từng phiếu</em> đều được nhập đủ và không bị nhập lặp, chứ không phải nội dung nhập có đúng định dạng hay không.</p><p><b>Bước 2 – xét từng thủ tục:</b></p><ul><li>ウ: プルーフリスト là danh sách kết quả đã nhập do hệ thống in ra. Đối chiếu từng dòng với phiếu gốc sẽ lộ ra phiếu chưa nhập (sót) và phiếu nhập hai lần (trùng). Dấu đối chiếu (照合印) chứng minh việc đối chiếu đã thực sự được làm → khớp đúng 監査要点.</li><li>イ: フォーマットチェック chỉ xác nhận dữ liệu đúng hình thức; thiếu nguyên một phiếu thì không phát hiện được.</li><li>ア: kiểm tra phê duyệt của giao dịch ngoại lệ → nói về tính hợp lệ, không phải sót/trùng.</li><li>エ: kiểm tra logic chương trình → nói về độ chính xác của xử lý, không cho biết phiếu có được nhập đủ không.</li></ul><p><b>Bài học:</b> luôn ghép “điều muốn xác nhận” với “điều mà thủ tục chứng minh được”; cách nghĩ này dùng nguyên vẹn cho 午後 問11.</p>"
   },
   "quiz": [
    {
     "q": "監査人が独自に用意したプログラムと本番プログラムに同じデータを与え、処理結果を比較する監査技法はどれか。",
     "choices": [
      "テストデータ法",
      "ウォークスルー法",
      "並行シミュレーション法",
      "突合・照合法"
     ],
     "answer": 2,
     "explain": "並行シミュレーション法 = chương trình của kiểm toán viên so với chương trình thật. テストデータ法 thì ngược lại: dữ liệu của kiểm toán viên chạy trên chương trình thật. ウォークスルー法 lần theo luồng dữ liệu; 突合・照合法 đối chiếu các bản ghi."
    },
    {
     "q": "IT業務処理統制の例はどれか。",
     "choices": [
      "ICカードによるサーバ室の入退室管理",
      "販売管理システムの入力データの妥当性チェック",
      "プログラム変更時の承認手続",
      "外部の運用委託先との契約管理"
     ],
     "answer": 1,
     "explain": "Kiểm soát chạy bên trong từng hệ thống nghiệp vụ (kiểm tra dữ liệu nhập, duy trì master) là IT業務処理統制 (令和6年度春期 問60). Ra vào phòng server, quản lý thay đổi chương trình và quản lý thuê ngoài đều là IT全般統制."
    }
   ]
  }
 ]
});
