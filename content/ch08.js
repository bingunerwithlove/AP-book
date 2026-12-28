BOOK.add({
 "id": "ch08",
 "num": 8,
 "title_ja": "ストラテジ",
 "title_vi": "Chiến lược: hệ thống, kinh doanh, kế toán và pháp lý",
 "intro": "<p>Chương 8 là <b>ストラテジ</b>: 20 câu 午前 問61〜問80 về システム戦略, 経営戦略 và 企業活動 (gồm kế toán, quản lý chất lượng, tổ chức) cùng 法務; ở 午後, mảng 経営戦略 là câu tự chọn 問2. Theo thống kê 10 kỳ của bài giảng, 投資評価 và 著作権 ra 6 lần, 損益分岐点 và リーダーシップ論 ra 5 lần.</p><p>Phần lớn là câu chọn mô tả đúng cho thuật ngữ, và câu gần như nguyên văn được ra lại nhiều, nên đây là mảng kéo điểm nhanh với ít thời gian. Các dạng tính cần luyện tay: NPV và 回収期間, 損益分岐点, 除却損, 線形計画法, ROAS — đều có lời giải từng bước trong chương.</p>",
 "sections": [
  {
   "idx": 80,
   "t": 7523,
   "title_ja": "第8章 ストラテジ｜システム戦略と投資評価",
   "title_vi": "Chiến lược hệ thống: EA, SOA và DX",
   "body": "<p>Slide mở đầu tổng hợp số lần mỗi chủ đề ra trong 10 kỳ (xem ảnh); hầu hết là câu chọn định nghĩa, nên hãy học theo cặp “tên ↔ mô tả”.</p><p><b>EA</b> (エンタープライズアーキテクチャ): cách nhìn toàn bộ nghiệp vụ và hệ thống của doanh nghiệp để <b>tối ưu tổng thể</b> (全体最適), sắp xếp theo 4 lớp kiến trúc <b>ビジネス・データ・アプリケーション・テクノロジ</b>. Đề từng cho 3 lớp rồi hỏi lớp còn lại — đáp án <b>データアーキテクチャ</b> (令和3年度春期・令和4年度秋期 問63).</p><p><b>SOA</b>: chia chức năng của hệ thống nghiệp vụ thành các thành phần độc lập gọi là <b>サービス</b> rồi kết hợp chúng lại để dùng — tư tưởng gần với microservices/API ngày nay. Ra 4/10 kỳ với phương án gần như giống nhau (令和4年度春期 問62・令和5年度秋期 問63・令和6年度春期 問63・令和7年度秋期 問62). Phương án gài: “phân tích mức độ phù hợp với package quản lý tập trung quy trình nghiệp vụ” là <b>フィットギャップ分析</b>, không phải SOA.</p><p>Thuật ngữ đi kèm: <b>BPR</b> — thiết kế lại quy trình nghiệp vụ từ gốc; <b>BPO</b> — giao trọn các nghiệp vụ không cốt lõi cho công ty chuyên môn bên ngoài (令和4年度春期 問63); <b>ERP</b> — tích hợp quản lý các nghiệp vụ lõi như kế toán, nhân sự, sản xuất, bán hàng.</p><p><b>DX</b> là dùng công nghệ số để thay đổi chính cách làm kinh doanh. Nhà nước Nhật đưa ra nhiều hướng dẫn:</p><ul><li><b>DX推進指標</b>: để <em>lãnh đạo tự chẩn đoán</em> mức độ DX của công ty; ví dụ yếu tố hệ thống IT cần có là デリバリースピード đáp ứng nhanh thay đổi môi trường (令和4年度秋期 問62・令和6年度秋期 問61).</li><li><b>デジタルガバナンス・コード</b>: 経済産業省 tổng hợp những việc lãnh đạo cần làm để thúc đẩy DX một cách tự chủ (令和6年度春期 問62).</li><li><b>DX認定制度</b>: nhà nước chứng nhận doanh nghiệp đã <b>công bố</b> tầm nhìn kinh doanh, định hướng mô hình kinh doanh và chiến lược DX (令和7年度春期 問61) — <em>không</em> yêu cầu đã đạt mục tiêu thành quả.</li><li><b>オープンデータ</b>: dữ liệu do cơ quan hành chính… nắm giữ, được công bố ở dạng ai cũng tái sử dụng được (令和6年度秋期 問62).</li></ul>",
   "key": [
    "<b>EA</b> sắp xếp doanh nghiệp theo 4 kiến trúc ビジネス・データ・アプリケーション・テクノロジ để tối ưu tổng thể.",
    "<b>SOA</b> là chia chức năng nghiệp vụ thành サービス độc lập rồi kết hợp; “phân tích độ phù hợp với package” là フィットギャップ分析.",
    "<b>BPO</b> là thuê ngoài trọn nghiệp vụ không cốt lõi; <b>BPR</b> là thiết kế lại quy trình từ gốc; <b>ERP</b> là tích hợp các nghiệp vụ lõi.",
    "<b>DX推進指標</b> để lãnh đạo tự chẩn đoán; <b>DX認定制度</b> chứng nhận doanh nghiệp đã công bố chiến lược DX, không đòi hỏi đã đạt thành quả."
   ],
   "terms": [
    [
     "エンタープライズアーキテクチャ",
     "",
     "Kiến trúc doanh nghiệp (EA)",
     "Tối ưu tổng thể theo 4 lớp: ビジネス・データ・アプリケーション・テクノロジ."
    ],
    [
     "SOA",
     "",
     "Kiến trúc hướng dịch vụ",
     "Chia chức năng thành サービス độc lập rồi kết hợp lại."
    ],
    [
     "BPO",
     "",
     "Thuê ngoài quy trình nghiệp vụ",
     "Giao nghiệp vụ không cốt lõi cho công ty chuyên môn bên ngoài."
    ],
    [
     "フィットギャップ分析",
     "フィットギャップぶんせき",
     "Phân tích fit và gap",
     "So mức phù hợp giữa nghiệp vụ và package (ERP…)."
    ],
    [
     "DX推進指標",
     "DXすいしんしひょう",
     "Chỉ số thúc đẩy DX",
     "Công cụ để lãnh đạo tự chẩn đoán mức độ DX của công ty."
    ],
    [
     "DX認定制度",
     "DXにんていせいど",
     "Chế độ chứng nhận DX",
     "Chứng nhận doanh nghiệp đã công bố tầm nhìn và chiến lược DX."
    ]
   ],
   "images": [
    {
     "src": "img/s0233.jpg",
     "caption": "Tổng quan ストラテジ 問61〜80: các chủ đề và số lần ra trong 10 kỳ."
    },
    {
     "src": "img/s0234.jpg",
     "caption": "EA, SOA, BPR, BPO, ERP — định nghĩa và số câu đề cũ."
    },
    {
     "src": "img/s0235.jpg",
     "caption": "DX推進指標, デジタルガバナンス・コード, DX認定制度, オープンデータ."
    }
   ],
   "traps": [
    "Phương án mô tả フィットギャップ分析 (đối chiếu nghiệp vụ với package) được ngụy trang thành định nghĩa SOA.",
    "“DX認定 yêu cầu đã đạt mục tiêu thành quả” — sai; chỉ cần đã công bố định hướng và chiến lược.",
    "Nhầm BPO (thuê ngoài nghiệp vụ) với BPR (tái thiết kế quy trình)."
   ],
   "example": {
    "q": "EAの四つの体系のうち、ビジネスアーキテクチャ、アプリケーションアーキテクチャ、テクノロジアーキテクチャ以外の一つを答えよ。",
    "a": "<p><b>Đáp án: データアーキテクチャ</b>.</p><p>Bốn lớp của EA đi từ trên xuống: ビジネス (nghiệp vụ, quy trình) → データ (thực thể dữ liệu và quan hệ mà nghiệp vụ sử dụng) → アプリケーション (hệ thống xử lý dữ liệu đó) → テクノロジ (nền tảng phần cứng, mạng, middleware). Mẹo nhớ theo thứ tự: B – D – A – T. Đừng chọn các từ nghe hợp lý như セキュリティアーキテクチャ hay ネットワークアーキテクチャ — chúng không thuộc 4 lớp này.</p>"
   },
   "quiz": [
    {
     "q": "SOAの説明として適切なものはどれか。",
     "choices": [
      "現行業務と統合業務パッケージの適合度を調べる",
      "非中核業務を専門企業に一括委託する",
      "業務プロセスを根本から再設計する",
      "業務機能を独立したサービスに分け、組み合わせてシステムを構築する"
     ],
     "answer": 3,
     "explain": "SOA = サービス độc lập + kết hợp (ra 4/10 kỳ). Phương án đầu là フィットギャップ分析 — cái bẫy quen thuộc; phương án 2 là BPO; phương án 3 là BPR."
    },
    {
     "q": "講義で説明されたDX認定制度に関する記述はどれか。",
     "choices": [
      "DXの成果目標を全て達成したことを認定する",
      "経営ビジョン、ビジネスモデルの方向性、DX戦略などを公表して所定の要件を満たす企業を認定する",
      "経営者がDXの現状を自己診断する指標である",
      "経済産業省が経営者の取組事項をまとめた指針そのものである"
     ],
     "answer": 1,
     "explain": "DX認定 chỉ yêu cầu đã công bố định hướng và chiến lược (令和7年度春期 問61), không đòi đã đạt thành quả. Tự chẩn đoán là DX推進指標; tập hợp việc lãnh đạo cần làm là デジタルガバナンス・コード."
    }
   ]
  },
  {
   "idx": 81,
   "t": 7625,
   "title_ja": "調達と契約",
   "title_vi": "Mua sắm, hợp đồng và 4 chỉ số đánh giá đầu tư",
   "body": "<p><b>Quy trình mua sắm hệ thống</b> (調達): trước tiên gửi <b>RFI</b> (情報提供依頼書) để xin vendor thông tin về công nghệ, sản phẩm, kinh nghiệm triển khai (令和3年度秋期 問65・令和5年度春期 問65); khi đã chốt yêu cầu thì gửi <b>RFP</b> (提案依頼書) nêu yêu cầu hệ thống và điều kiện mua sắm để vendor nộp đề xuất. Thứ tự: <b>thông tin trước, đề xuất sau</b>.</p><p><b>Hợp đồng</b> khác nhau ở chỗ “chịu trách nhiệm về cái gì”:</p><ul><li><b>請負契約</b>: chịu trách nhiệm <b>hoàn thành công việc</b> (giao sản phẩm). Hợp với công đoạn có sản phẩm rõ ràng như thiết kế → kiểm thử (令和4年度秋期 問66).</li><li><b>準委任契約</b>: chịu trách nhiệm <b>thực hiện công việc một cách cẩn trọng</b>, không cam kết kết quả. Theo hợp đồng mẫu cho hệ thống thông tin (モデル契約), hợp với công đoạn bên đặt hàng tham gia sâu như 要件定義, 運用テスト (令和7年度春期 問66).</li><li><b>レベニューシェア</b>: bên giao việc chia cho bên nhận việc một tỷ lệ đã định trên doanh thu mà hệ thống tạo ra (令和3年度春期).</li></ul><p><b>Đánh giá đầu tư</b> (ra 6/10 kỳ) có 4 chỉ số:</p><table><thead><tr><th>指標</th><th>Cách tính</th><th>Đặc điểm</th></tr></thead><tbody><tr><td>ROI</td><td>Lợi nhuận ÷ vốn đầu tư</td><td>Lời bao nhiêu so với vốn bỏ ra (令和5年度春期 問61)</td></tr><tr><td>PBP (回収期間法)</td><td>Thời gian để thu hồi đủ vốn</td><td>Dễ hiểu, nhưng <b>không xét giá trị thời gian của tiền</b> và <b>bỏ qua thu nhập sau khi đã thu hồi</b> (令和7年度秋期 問64)</td></tr><tr><td>NPV (正味現在価値)</td><td>Tổng dòng tiền tương lai quy về hiện tại bằng 割引率 − vốn đầu tư</td><td>Có xét giá trị thời gian; dương → đáng đầu tư</td></tr><tr><td>IRR (内部収益率)</td><td>割引率 làm NPV đúng bằng 0</td><td>Cao hơn 割引率 yêu cầu → tốt</td></tr></tbody></table><p>Hình dung: 100万円 nhận vào năm sau kém giá trị hơn 100万円 hôm nay, vì tiền hôm nay có thể đem đầu tư sinh lời. PBP coi hai khoản đó như nhau, NPV thì không — đó là lý do đề hay hỏi điểm yếu của PBP.</p>",
   "key": [
    "Thứ tự mua sắm: <b>RFI</b> (xin thông tin) rồi mới đến <b>RFP</b> (xin đề xuất).",
    "<b>請負契約</b> chịu trách nhiệm hoàn thành sản phẩm (thiết kế〜kiểm thử); <b>準委任契約</b> chịu trách nhiệm thực hiện công việc (要件定義, 運用テスト).",
    "<b>PBP</b> đánh giá bằng độ dài thời gian thu hồi vốn, không xét giá trị thời gian của tiền và thu nhập sau khi thu hồi.",
    "<b>NPV</b> quy dòng tiền tương lai về hiện tại rồi trừ đầu tư; <b>IRR</b> là 割引率 làm NPV = 0."
   ],
   "terms": [
    [
     "情報提供依頼書",
     "じょうほうていきょういらいしょ",
     "RFI – yêu cầu cung cấp thông tin",
     "Xin vendor thông tin công nghệ, sản phẩm trước khi mua sắm."
    ],
    [
     "提案依頼書",
     "ていあんいらいしょ",
     "RFP – yêu cầu đề xuất",
     "Nêu yêu cầu và điều kiện, đề nghị vendor nộp đề xuất."
    ],
    [
     "請負契約",
     "うけおいけいやく",
     "Hợp đồng khoán (giao kết quả)",
     "Chịu trách nhiệm hoàn thành công việc, sản phẩm."
    ],
    [
     "準委任契約",
     "じゅんいにんけいやく",
     "Hợp đồng ủy thác (giao công việc)",
     "Chịu trách nhiệm thực hiện công việc, không cam kết kết quả."
    ],
    [
     "回収期間法",
     "かいしゅうきかんほう",
     "Phương pháp thời gian hoàn vốn (PBP)",
     "Đánh giá bằng thời gian thu hồi vốn đầu tư."
    ],
    [
     "内部収益率",
     "ないぶしゅうえきりつ",
     "Tỷ suất hoàn vốn nội bộ (IRR)",
     "割引率 làm NPV bằng 0."
    ]
   ],
   "images": [
    {
     "src": "img/s0236.jpg",
     "caption": "RFI, RFP, 請負契約, 準委任契約, レベニューシェア — kèm công đoạn phù hợp và số câu đề."
    },
    {
     "src": "img/s0237.jpg",
     "caption": "4 chỉ số đánh giá đầu tư: ROI, PBP, NPV, IRR — cách tính và đặc điểm."
    }
   ],
   "traps": [
    "Đảo thứ tự RFI và RFP — RFI (thông tin) luôn đi trước.",
    "Cho rằng 準委任 cam kết hoàn thành sản phẩm — đó là đặc điểm của 請負.",
    "“PBP có xét giá trị thời gian của tiền” — sai; đó là đặc điểm của NPV và IRR."
   ],
   "example": {
    "q": "講義の情報システム・モデル取引の例に従い、次の工程に適した契約を請負と準委任から選べ。① 要件定義、② ソフトウェア設計からプログラミング、ソフトウェアテストまで、③ 運用テスト。",
    "a": "<p><b>請負: (b); 準委任: (a) và (c).</b></p><p>Tiêu chí: sản phẩm có xác định rõ không, và bên nhận việc có tự kiểm soát được kết quả không?</p><ul><li>(a) 要件定義: nội dung yêu cầu do bên đặt hàng quyết định, vendor chỉ hỗ trợ → không thể cam kết “hoàn thành” → 準委任.</li><li>(b) Thiết kế đến kiểm thử phần mềm: đầu vào (yêu cầu) đã chốt, sản phẩm (chương trình đã test) rõ ràng → vendor cam kết hoàn thành → 請負.</li><li>(c) 運用テスト: người dùng tự kiểm thử trong điều kiện vận hành thực, vendor hỗ trợ → 準委任.</li></ul>"
   },
   "quiz": [
    {
     "q": "調達要件を固める前に、技術、製品、導入実績などの情報提供をベンダに依頼する文書はどれか。",
     "choices": [
      "RFP",
      "SLA",
      "RFI",
      "NDA"
     ],
     "answer": 2,
     "explain": "RFI (情報提供依頼書) dùng để thu thập thông tin trước (令和3年度秋期 問65・令和5年度春期 問65). RFP là yêu cầu nộp đề xuất, gửi sau khi đã có yêu cầu. SLA là thỏa thuận mức dịch vụ; NDA là thỏa thuận bảo mật."
    },
    {
     "q": "回収期間法（PBP）の説明として適切なものはどれか。",
     "choices": [
      "投資額を回収するまでの期間で評価する",
      "将来の資金流入の現在価値から投資額を引く",
      "NPVを0にする割引率を求める",
      "利益を投資額で割る"
     ],
     "answer": 0,
     "explain": "PBP đánh giá bằng thời gian hoàn vốn (令和7年度秋期 問64) và không xét giá trị thời gian của tiền. Phương án 2 là NPV, phương án 3 là IRR, phương án 4 là ROI."
    }
   ]
  },
  {
   "idx": 82,
   "t": 7702,
   "title_ja": "演習35：正味現在価値",
   "title_vi": "Bài tập 35: Giá trị hiện tại ròng (NPV)",
   "body": "<p>Cốt lõi của NPV là <b>お金の時間的価値</b> (giá trị thời gian của tiền): 1 yên nhận sau 1 năm có giá trị hiện tại thấp hơn 1 yên hôm nay, vì tiền hôm nay có thể đem đầu tư sinh lời theo tỷ lệ r. Muốn quy một khoản tiền nhận sau n năm về hiện tại, ta <b>chia</b> cho (1 + r)^n:</p><div class=\"formula\">現在価値 = 将来のキャッシュフロー ÷ (1 + 割引率)^n<br>NPV = Σ 現在価値 − 投資額　(NPV &gt; 0 → đáng đầu tư)<br>IRR = 割引率 làm NPV = 0</div><p>Trong 演習35, đầu tư 100万円 và thu về 40万円 mỗi năm trong 3 năm, 割引率 5%. Cộng thô thì được 120万円, trông như lãi 20万円; nhưng quy về hiện tại, ba khoản 40万円 chỉ còn khoảng 38.1 + 36.3 + 34.6 ≈ 108.9万円. Chênh lệch 120 − 109 ≈ 11万円 chính là giá trị thời gian. NPV ≈ +8.9万円 &gt; 0 nên dự án đáng đầu tư.</p><p>Đề cũng hỏi <b>回収期間</b> (PBP) với cùng số liệu: cộng dồn dòng tiền danh nghĩa (không chiết khấu) cho đến khi đủ vốn — 2 năm được 80万円, 20万円 còn lại thu trong nửa năm thứ 3 → 2.5 năm. Bổ sung: IRR của dự án này khoảng 9.7%, cao hơn 5% — khớp với việc NPV dương.</p><p>Mẹo làm bài: đề thường cho sẵn 1.05, 1.05² ≈ 1.1025, 1.05³ ≈ 1.1576 — chỉ việc chia rồi cộng. Đừng nhân dòng tiền với (1 + r) (đó là tính giá trị tương lai), và đừng quên trừ khoản đầu tư ban đầu.</p>",
   "key": [
    "Giá trị hiện tại = dòng tiền ÷ (1 + 割引率)^n; tiền nhận càng xa thì bị chiết khấu càng nhiều.",
    "<b>NPV</b> = tổng giá trị hiện tại − vốn đầu tư; NPV &gt; 0 thì đáng đầu tư (演習35: ≈ 8.9万円).",
    "<b>回収期間</b> dùng dòng tiền chưa chiết khấu: ở 演習35 là 2 + 20 ÷ 40 = 2.5 năm.",
    "<b>IRR</b> là 割引率 làm NPV = 0; IRR lớn hơn 割引率 yêu cầu tương đương với NPV dương."
   ],
   "terms": [
    [
     "正味現在価値",
     "しょうみげんざいかち",
     "Giá trị hiện tại ròng (NPV)",
     "Tổng giá trị hiện tại của dòng tiền tương lai trừ vốn đầu tư ban đầu."
    ],
    [
     "割引率",
     "わりびきりつ",
     "Tỷ lệ chiết khấu",
     "Tỷ lệ dùng để quy dòng tiền tương lai về hiện tại."
    ],
    [
     "現在価値",
     "げんざいかち",
     "Giá trị hiện tại",
     "Giá trị hôm nay của một khoản tiền nhận trong tương lai."
    ],
    [
     "キャッシュイン",
     "",
     "Dòng tiền vào",
     "Tiền thu về nhờ khoản đầu tư."
    ]
   ],
   "images": [
    {
     "src": "img/s0238.jpg",
     "caption": "Đề 演習35: đầu tư 100万円, thu 40万円 mỗi năm trong 3 năm, 割引率 5%, kèm giá trị 1.05 lũy thừa 1, 2, 3."
    },
    {
     "src": "img/s0239.jpg",
     "caption": "Đáp án 演習35: tổng giá trị hiện tại 108.93 → NPV ≈ 8.9万円; PBP = 2.5 năm."
    }
   ],
   "traps": [
    "Cộng thô 40 × 3 = 120 rồi kết luận NPV = 20 — quên chiết khấu.",
    "Nhân với 1.05 thay vì chia — đó là tính giá trị tương lai, không phải hiện tại.",
    "Chia khoản của năm thứ 2, thứ 3 cũng chỉ cho 1.05 (quên lũy thừa)."
   ],
   "example": {
    "q": "年初に100万円を投資し、1年後、2年後、3年後に各40万円を回収する。割引率は5％である。⑴ NPVを求めよ。⑵ 回収期間法では年間の回収額を月割りできると仮定して回収期間を求めよ。",
    "a": "<p><b>(1) NPV</b> — quy từng khoản về hiện tại:</p><div class=\"formula\">Năm 1: 40 ÷ 1.05 ≈ 38.10<br>Năm 2: 40 ÷ 1.1025 ≈ 36.28<br>Năm 3: 40 ÷ 1.1576 ≈ 34.55<br>Tổng giá trị hiện tại ≈ 108.93万円<br>NPV ≈ 108.93 − 100 = 8.93 ≈ 8.9万円</div><p>NPV dương → <b>đáng đầu tư</b>.</p><p><b>(2) PBP</b> — cộng dồn dòng tiền danh nghĩa:</p><div class=\"formula\">Sau năm 1: 40 → sau năm 2: 80 (còn thiếu 20)<br>Năm 3 thu 40 → cần thêm 20 ÷ 40 = 0.5 năm<br>PBP = 2 + 0.5 = 2.5 năm</div><p>Nhận xét: không chiết khấu thì tổng thu là 120万円; quy về hiện tại chỉ còn ≈ 109万円 — phần chênh lệch đó chính là giá trị thời gian của tiền mà PBP bỏ qua.</p>"
   },
   "quiz": [
    {
     "q": "現在100万円を投資し、1年後と2年後に各60万円を受け取る。割引率が年10％のとき、正味現在価値に最も近いものはどれか。1.1²＝1.21とする。",
     "choices": [
      "+20.0万円",
      "+4.1万円",
      "−4.1万円",
      "+9.1万円"
     ],
     "answer": 1,
     "explain": "60 ÷ 1.1 ≈ 54.55; 60 ÷ 1.21 ≈ 49.59; tổng ≈ 104.13 → NPV ≈ +4.1万円. +20 là cộng thô không chiết khấu; +9.1 là chia cả hai năm cho 1.1 (quên bình phương cho năm thứ 2)."
    },
    {
     "q": "初期投資の後は資金流入だけがある案件について、内部収益率（IRR）の説明はどれか。",
     "choices": [
      "投資を回収するまでの期間",
      "時間価値を考慮せず利益を投資額で割った値",
      "値が低いほど投資の魅力が高い指標",
      "NPVを0にする割引率であり、要求収益率より高ければその要求収益率でのNPVは正になる"
     ],
     "answer": 3,
     "explain": "IRR = 割引率 khiến NPV = 0; IRR cao hơn 割引率 yêu cầu thì đáng đầu tư (NPV dương). Thời gian hoàn vốn là PBP; lợi nhuận ÷ đầu tư là ROI; IRR càng cao mới càng hấp dẫn."
    }
   ]
  },
  {
   "idx": 83,
   "t": 7788,
   "title_ja": "業務システムとソリューション",
   "title_vi": "Hệ thống nghiệp vụ và giải pháp: CRM, SCM, SFA…",
   "body": "<p>Các hệ thống nghiệp vụ thường ra dưới dạng ghép tên với mô tả. Hãy nhớ mỗi hệ thống <em>tối ưu cái gì</em>:</p><ul><li><b>CRM</b> (Customer Relationship Management): quản lý tập trung thông tin khách hàng và lịch sử mua hàng để xây dựng quan hệ tốt, lâu dài với từng khách — nền tảng của <b>ワントゥワンマーケティング</b> (marketing theo từng cá nhân). Câu “giải pháp tích hợp để thực hiện ワントゥワンマーケティング” → CRM (令和5年度秋期 問62・令和7年度春期 問62). Ví dụ quen thuộc: Salesforce, HubSpot.</li><li><b>SCM</b> (Supply Chain Management): chia sẻ thông tin trong cả chuỗi từ mua linh kiện → sản xuất → phân phối → bán hàng, nhằm giảm <b>tồn kho</b> và <b>リードタイム</b> (令和6年度秋期 問67).</li><li><b>SFA</b> (Sales Force Automation): dùng IT hỗ trợ hoạt động của nhân viên kinh doanh (quản lý cơ hội bán hàng, lịch thăm khách, báo cáo ngày) để nâng hiệu quả và chất lượng bán hàng (令和3年度秋期 問70).</li><li><b>レコメンデーション</b> bằng <b>協調フィルタリング</b>: gợi ý sản phẩm mà những khách có hành vi mua giống bạn đã mua — kiểu “người mua món này cũng mua…” (令和3年度春期).</li><li><b>情報銀行</b>: theo hợp đồng với cá nhân, giữ hộ dữ liệu cá nhân và cung cấp cho doanh nghiệp khác <em>dựa trên chỉ thị của chính người đó</em> (令和5年度春期 問63).</li></ul><p>Mẹo phân biệt theo chữ viết tắt: C = Customer (khách hàng), SC = Supply Chain (chuỗi cung ứng), SF = Sales Force (lực lượng bán hàng).</p>",
   "key": [
    "<b>CRM</b> quản lý tập trung thông tin khách hàng và là giải pháp cho ワントゥワンマーケティング.",
    "<b>SCM</b> chia sẻ thông tin từ mua linh kiện đến bán hàng để giảm tồn kho và リードタイム.",
    "<b>SFA</b> dùng IT hỗ trợ hoạt động của nhân viên kinh doanh.",
    "<b>情報銀行</b> cung cấp dữ liệu cá nhân cho bên thứ ba theo chỉ thị của chính người đó."
   ],
   "terms": [
    [
     "ワントゥワンマーケティング",
     "",
     "Marketing một–một",
     "Tiếp cận từng khách hàng theo nhu cầu riêng, dựa trên dữ liệu CRM."
    ],
    [
     "サプライチェーンマネジメント",
     "",
     "Quản lý chuỗi cung ứng (SCM)",
     "Tối ưu toàn chuỗi để giảm tồn kho và thời gian giao hàng."
    ],
    [
     "協調フィルタリング",
     "きょうちょうフィルタリング",
     "Lọc cộng tác",
     "Gợi ý dựa trên hành vi của những người dùng tương tự."
    ],
    [
     "情報銀行",
     "じょうほうぎんこう",
     "Ngân hàng thông tin",
     "Giữ dữ liệu cá nhân và cung cấp cho bên khác theo chỉ thị của người đó."
    ],
    [
     "リードタイム",
     "",
     "Lead time",
     "Thời gian từ lúc đặt hàng hoặc bắt đầu đến lúc hoàn thành, giao hàng."
    ]
   ],
   "images": [
    {
     "src": "img/s0240.jpg",
     "caption": "CRM, SCM, SFA, レコメンデーション (協調フィルタリング), 情報銀行 — định nghĩa và số câu đề."
    }
   ],
   "traps": [
    "Nhầm SFA (hỗ trợ nhân viên kinh doanh) với CRM (quan hệ khách hàng) — câu hỏi về ワントゥワンマーケティング thì chọn CRM.",
    "Coi 情報銀行 là nơi tự do bán dữ liệu cá nhân — nó chỉ cung cấp theo chỉ thị, sự đồng ý của chính người đó."
   ],
   "example": {
    "q": "顧客情報と取引履歴を一元管理し、ワントゥワンマーケティングを実現するのに最も適したものはどれか。<br>ア　SCM　　イ　SFA　　ウ　CRM　　エ　ERP",
    "a": "<p><b>Đáp án: ウ CRM</b>.</p><p>ワントゥワンマーケティング đòi hỏi biết từng khách đã mua gì, đã liên hệ gì — dữ liệu đó nằm trong CRM. SCM tối ưu chuỗi cung ứng (tồn kho, リードタイム); SFA hỗ trợ nhân viên kinh doanh, có thể là một phần của CRM nhưng không phải giải pháp tích hợp về quan hệ khách hàng; ERP tích hợp nghiệp vụ lõi (kế toán, nhân sự, sản xuất).</p>"
   },
   "quiz": [
    {
     "q": "部品調達から販売までの情報を関連企業間で共有し、在庫とリードタイムの削減を図る仕組みはどれか。",
     "choices": [
      "CRM",
      "SFA",
      "ERP",
      "SCM"
     ],
     "answer": 3,
     "explain": "Đó là SCM (令和6年度秋期 問67). ERP tích hợp nghiệp vụ <em>bên trong</em> một doanh nghiệp; CRM hướng tới quan hệ khách hàng; SFA hỗ trợ hoạt động bán hàng."
    },
    {
     "q": "情報銀行の説明はどれか。",
     "choices": [
      "本人との契約に基づいて個人データを管理し、本人の指示などに従って第三者に提供する",
      "行政データを再利用可能な形で公開する機関",
      "AIで顧客の信用力を評価する銀行",
      "購買傾向の似た顧客の履歴から商品を推薦する機能"
     ],
     "answer": 0,
     "explain": "情報銀行 = giữ hộ và cung cấp dữ liệu theo chỉ thị của người đó (令和5年度春期 問63). Phương án 2 là オープンデータ; phương án 4 là 協調フィルタリング."
    }
   ]
  },
  {
   "idx": 84,
   "t": 7814,
   "title_ja": "第8章 ストラテジ｜経営戦略とマーケティング",
   "title_vi": "Phân tích chiến lược: SWOT, PEST, 5 lực lượng, PPM, ma trận Ansoff",
   "body": "<p>Các công cụ phân tích chiến lược ra dưới dạng “tên ↔ yếu tố được phân tích”:</p><ul><li><b>SWOT分析</b>: 強み・弱み (môi trường <em>bên trong</em>) và 機会・脅威 (môi trường <em>bên ngoài</em>).</li><li><b>PEST分析</b>: môi trường vĩ mô — 政治 (Politics), 経済 (Economy), 社会 (Society), 技術 (Technology).</li><li><b>5フォース分析</b> (Porter): mức độ cạnh tranh của <em>ngành</em> qua 5 lực — 新規参入の脅威, 代替品の脅威, 買い手の交渉力, 売り手 (供給者) の交渉力 và cạnh tranh giữa các đối thủ hiện có.</li><li><b>バリューチェーン分析</b>: chia hoạt động doanh nghiệp thành 主活動 (mua vào, sản xuất, giao hàng, bán hàng, dịch vụ) và 支援活動 (nhân sự, phát triển công nghệ, mua sắm…) để xem giá trị được tạo ra ở đâu.</li></ul><p><b>PPM</b> xem xét tổ hợp các mảng kinh doanh; trục dọc là <b>市場成長率</b>, trục ngang là <b>相対的市場占有率</b>:</p><table><thead><tr><th></th><th>占有率 cao</th><th>占有率 thấp</th></tr></thead><tbody><tr><td>成長率 cao</td><td><b>花形</b>: cần nhiều vốn để giữ vị trí</td><td><b>問題児</b>: cần đầu tư để tăng thị phần</td></tr><tr><td>成長率 thấp</td><td><b>金のなる木</b>: không cần đầu tư nhiều mà vẫn ra lãi → <b>nguồn vốn</b> cho mảng khác (令和4年度春期 問67・令和6年度春期 問67)</td><td><b>負け犬</b>: cân nhắc rút lui</td></tr></tbody></table><p><b>アンゾフの成長マトリクス</b> (ra 4/10 kỳ) chia theo sản phẩm × thị trường, mỗi trục là 既存 hoặc 新規:</p><table><thead><tr><th></th><th>既存製品</th><th>新製品</th></tr></thead><tbody><tr><td>既存市場</td><td><b>市場浸透</b></td><td><b>新製品開発</b></td></tr><tr><td>新市場</td><td><b>新市場開拓</b></td><td><b>多角化</b></td></tr></tbody></table><p>令和7年度秋期 問70 hỏi ví dụ của 市場浸透: bán với giá đặc biệt <em>trong một vùng</em> để nhiều người dân vùng đó mua — sản phẩm cũ, thị trường cũ. Nếu đem bán sang vùng khác thì là 新市場開拓.</p>",
   "key": [
    "SWOT: 強み・弱み là môi trường bên trong, 機会・脅威 là bên ngoài; PEST là 政治・経済・社会・技術.",
    "5フォース gồm 新規参入の脅威, 代替品の脅威, 買い手の交渉力, 売り手の交渉力 và cạnh tranh giữa các đối thủ hiện có.",
    "Trong PPM, <b>金のなる木</b> là tăng trưởng thấp – thị phần cao và là nguồn vốn cho các mảng khác.",
    "Ansoff: sản phẩm cũ × thị trường cũ = <b>市場浸透</b>; cũ × mới = 新市場開拓; mới × cũ = 新製品開発; mới × mới = 多角化."
   ],
   "terms": [
    [
     "SWOT分析",
     "スウォットぶんせき",
     "Phân tích SWOT",
     "Điểm mạnh, điểm yếu (bên trong); cơ hội, thách thức (bên ngoài)."
    ],
    [
     "5フォース分析",
     "ファイブフォースぶんせき",
     "Phân tích 5 lực lượng cạnh tranh",
     "Đánh giá mức cạnh tranh của ngành qua 5 lực."
    ],
    [
     "バリューチェーン分析",
     "バリューチェーンぶんせき",
     "Phân tích chuỗi giá trị",
     "Chia thành 主活動 và 支援活動 để xem giá trị tạo ra ở đâu."
    ],
    [
     "金のなる木",
     "かねのなるき",
     "Bò sữa (cash cow)",
     "Tăng trưởng thấp, thị phần cao; tạo tiền cho mảng khác."
    ],
    [
     "市場浸透",
     "しじょうしんとう",
     "Thâm nhập thị trường",
     "Bán thêm sản phẩm hiện có ở thị trường hiện có."
    ],
    [
     "多角化",
     "たかくか",
     "Đa dạng hóa",
     "Sản phẩm mới cho thị trường mới."
    ]
   ],
   "images": [
    {
     "src": "img/s0242.jpg",
     "caption": "Ma trận PPM (花形, 問題児, 金のなる木, 負け犬) và tóm tắt ma trận Ansoff, ví dụ 市場浸透 của 令和7年度秋期 問70."
    }
   ],
   "traps": [
    "Nhầm ô trong PPM: 金のなる木 là tăng trưởng <em>thấp</em> – thị phần <em>cao</em>; 問題児 là tăng trưởng cao – thị phần thấp.",
    "Bán sản phẩm hiện có sang vùng/địa phương mới là 新市場開拓, không phải 市場浸透.",
    "Đưa “năng lực công nghệ của chính công ty” vào 5フォース — 5 lực đều là yếu tố cạnh tranh trong ngành; năng lực nội bộ thuộc 強み của SWOT."
   ],
   "example": {
    "q": "アンゾフの成長マトリクスで市場浸透に当たるものはどれか。<br>ア　既存製品を未進出の地方で販売する。<br>イ　既存市場で既存製品を特別価格で販売し、購入者を増やす。<br>ウ　既存顧客向けに新製品を開発する。<br>エ　新製品で新分野に参入する。",
    "a": "<p><b>Đáp án: イ</b>.</p><p>Xác định hai trục cho từng phương án: イ = sản phẩm 既存 × thị trường 既存 (cùng vùng, bán sâu hơn) → 市場浸透. ア = 既存製品 × 新市場 → 新市場開拓. ウ = 新製品 × 既存市場 → 新製品開発. エ = 新製品 × 新市場 → 多角化.</p>"
   },
   "quiz": [
    {
     "q": "PPMで、市場成長率が低く、相対的市場占有率が高く、他の事業への投資資金を生み出す事業はどれか。",
     "choices": [
      "花形",
      "問題児",
      "金のなる木",
      "負け犬"
     ],
     "answer": 2,
     "explain": "金のなる木 (令和4年度春期 問67・令和6年度春期 問67). 花形 là cả hai đều cao (vẫn cần nhiều vốn); 問題児 là tăng trưởng cao – thị phần thấp; 負け犬 là cả hai đều thấp."
    },
    {
     "q": "ファイブフォース分析の五つの競争要因に含まれないものはどれか。",
     "choices": [
      "代替品の脅威",
      "自社の技術力",
      "新規参入の脅威",
      "買い手の交渉力"
     ],
     "answer": 1,
     "explain": "5 lực là 新規参入の脅威, 代替品の脅威, 買い手の交渉力, 売り手の交渉力 và 既存企業間の競争. Năng lực công nghệ của chính công ty là điểm mạnh nội bộ — thuộc 強み trong SWOT."
    }
   ]
  },
  {
   "idx": 85,
   "t": 7911,
   "title_ja": "バランススコアカードと競争の地位",
   "title_vi": "Balanced Scorecard, vị thế cạnh tranh và marketing (4P/4C, định giá, ROAS)",
   "body": "<p><b>バランススコアカード (BSC)</b> cụ thể hóa chiến lược thành mục tiêu và chỉ số theo <b>4つの視点</b>: <b>財務</b>, <b>顧客</b>, <b>内部ビジネスプロセス</b>, <b>学習と成長</b>. Quan hệ nhân quả giữa vấn đề, biện pháp, mục tiêu của 4 視点 được vẽ thành <b>戦略マップ</b> (ra nguyên văn 2 lần: 令和5年度春期 問68・令和7年度秋期 問68). Ví dụ: đào tạo kỹ sư (学習と成長) → giảm lỗi release (内部ビジネスプロセス) → khách hài lòng hơn (顧客) → doanh thu tăng (財務).</p><p><b>競争上の地位</b> quyết định chiến lược: <b>リーダー</b> mở rộng toàn thị trường, cạnh tranh mọi mặt; <b>チャレンジャー</b> khác biệt hóa để giành thị phần của leader; <b>フォロワー</b> bắt chước leader để tiết kiệm chi phí phát triển, quảng cáo (令和3年度春期); <b>ニッチャー</b> dồn lực vào thị trường chuyên biệt mà hãng lớn không vào.</p><p><b>4P (phía bán) ↔ 4C (phía mua)</b> (令和7年度秋期 問67): Product ↔ Customer Value (顧客価値), Price ↔ Cost (chi phí khách phải bỏ ra), Place ↔ Convenience (利便性), Promotion ↔ Communication.</p><p><b>市場細分化 (セグメンテーション)</b> — các biến để chia thị trường (令和5年度秋期 問69): 地理的 (vùng, khí hậu, mật độ dân số), 人口統計的 (tuổi, nghề nghiệp), 心理的 (tính cách, lối sống), 行動的 (tần suất sử dụng). Lưu ý: <b>人口密度</b> là biến 地理的 — dễ bị xếp nhầm sang 人口統計的 vì có chữ 人口.</p><p><b>Định giá và marketing</b>: <b>ターゲットリターン価格設定</b> — định giá để đạt tỷ suất lợi nhuận trên vốn mục tiêu (令和4年度秋期 問68); <b>プライスライニング</b> — bày sản phẩm theo vài mức giá (令和7年度春期 問68); <b>フリーミアム</b> — cơ bản miễn phí, tính năng cao cấp trả phí, ranh giới rõ ràng (令和7年度春期 問70); <b>パーミッションマーケティング</b> — mở rộng dần phạm vi được khách đồng ý (令和5年度秋期 問68); <b>バイラルマーケティング</b> — lan truyền qua truyền miệng (令和4年度春期 問69); <b>ROAS</b> = doanh thu nhờ quảng cáo ÷ chi phí quảng cáo × 100 (%) (令和5年度春期 問67).</p>",
   "key": [
    "BSC có 4 視点 <b>財務・顧客・内部ビジネスプロセス・学習と成長</b>; quan hệ nhân quả giữa chúng được vẽ thành <b>戦略マップ</b>.",
    "リーダー mở rộng thị trường, チャレンジャー khác biệt hóa, フォロワー bắt chước để giảm chi phí, ニッチャー tập trung vào thị trường ngách.",
    "4P↔4C: Product↔顧客価値, Price↔顧客のコスト, Place↔利便性, Promotion↔コミュニケーション.",
    "<b>ROAS</b> = doanh thu nhờ quảng cáo ÷ chi phí quảng cáo × 100%."
   ],
   "terms": [
    [
     "バランススコアカード",
     "",
     "Thẻ điểm cân bằng (BSC)",
     "Cụ thể hóa chiến lược theo 4 視点."
    ],
    [
     "戦略マップ",
     "せんりゃくマップ",
     "Bản đồ chiến lược",
     "Sơ đồ nhân quả giữa các mục tiêu của 4 視点 trong BSC."
    ],
    [
     "ニッチャー",
     "",
     "Doanh nghiệp ngách (nicher)",
     "Tập trung nguồn lực vào thị trường chuyên biệt."
    ],
    [
     "フリーミアム",
     "",
     "Freemium",
     "Cơ bản miễn phí, tính năng cao cấp trả phí."
    ],
    [
     "プライスライニング",
     "",
     "Phân tầng giá (price lining)",
     "Bày sản phẩm theo vài mức giá cố định."
    ],
    [
     "ROAS",
     "ロアス",
     "Doanh thu trên chi phí quảng cáo",
     "Doanh thu nhờ quảng cáo ÷ chi phí quảng cáo × 100%."
    ]
   ],
   "images": [
    {
     "src": "img/s0243.jpg",
     "caption": "BSC với 4 視点, 戦略マップ và chiến lược theo vị thế cạnh tranh (リーダー, チャレンジャー, フォロワー, ニッチャー)."
    },
    {
     "src": "img/s0244.jpg",
     "caption": "Bảng đối ứng 4P–4C và các biến セグメンテーション."
    },
    {
     "src": "img/s0245.jpg",
     "caption": "Thuật ngữ định giá và marketing: ターゲットリターン, プライスライニング, フリーミアム, パーミッション, バイラル, ROAS."
    }
   ],
   "traps": [
    "Chèn một 視点 giả như 「競合」 hay 「株主」 vào danh sách BSC — 4 視点 chuẩn là 財務・顧客・内部ビジネスプロセス・学習と成長.",
    "Ghép sai 4P–4C, ví dụ Place ↔ Cost; đúng là Place ↔ Convenience (利便性).",
    "人口密度 bị xếp vào 人口統計的変数 — thực ra là 地理的変数.",
    "Tính ROAS bằng lợi nhuận thay vì doanh thu, hoặc quên nhân 100 khi đáp án ghi %."
   ],
   "example": {
    "q": "広告費60万円を支出した結果、単価1,500円の商品が1,000個売れた。この広告のROASは何％か。",
    "a": "<div class=\"formula\">Doanh thu nhờ quảng cáo = 1,500円 × 1,000個 = 1,500,000円 = 150万円<br>ROAS = 150万円 ÷ 60万円 × 100 = 250%</div><p><b>Đáp án: 250%</b>. ROAS dùng <b>doanh thu</b> (売上), không phải lợi nhuận: mỗi 1 yên quảng cáo mang về 2.5 yên doanh thu.</p>"
   },
   "quiz": [
    {
     "q": "バランススコアカードの四つの視点の組合せはどれか。",
     "choices": [
      "財務・顧客・内部ビジネスプロセス・学習と成長",
      "財務・顧客・競合他社・学習と成長",
      "財務・株主・内部ビジネスプロセス・人材育成",
      "売上・利益・市場シェア・顧客満足"
     ],
     "answer": 0,
     "explain": "4 視点 chuẩn là 財務・顧客・内部ビジネスプロセス・学習と成長. Các phương án khác chèn 競合他社, 株主… nghe hợp lý nhưng không phải 視点 của BSC."
    },
    {
     "q": "マーケティングの4Pと4Cの対応で、Place（流通）に対応するものはどれか。",
     "choices": [
      "Customer Value (顧客価値)",
      "Cost (顧客の負担するコスト)",
      "Communication (コミュニケーション)",
      "Convenience (利便性)"
     ],
     "answer": 3,
     "explain": "Place (kênh phân phối) nhìn từ phía khách là sự thuận tiện khi mua → Convenience (令和7年度秋期 問67). Product↔Customer Value, Price↔Cost, Promotion↔Communication."
    }
   ]
  },
  {
   "idx": 86,
   "t": 8009,
   "title_ja": "技術経営とイノベーション",
   "title_vi": "Quản trị công nghệ và đổi mới (MOT), thuật ngữ IoT",
   "body": "<p><b>技術経営 (MOT)</b>: để đưa công nghệ thành kinh doanh phải vượt qua 3 bức tường:</p><div class=\"formula\">研究 →(魔の川)→ 開発 →(死の谷)→ 事業化 →(ダーウィンの海)→ 産業化</div><ul><li><b>魔の川</b>: từ nghiên cứu cơ bản sang phát triển sản phẩm cụ thể.</li><li><b>死の谷</b>: từ phát triển sang thương mại hóa — thiếu vốn, thiếu nhân lực.</li><li><b>ダーウィンの海</b>: từ thương mại hóa sang công nghiệp hóa (thành ngành lớn) — phải sống sót trong <b>cạnh tranh với sản phẩm của đối thủ</b>. Đề 令和6年度秋期 問70 hỏi bức tường ở giai đoạn cạnh tranh với đối thủ → ダーウィンの海.</li></ul><p><b>キャズム</b>: hố sâu giữa nhóm người dùng sớm và số đông người dùng phổ thông — sản phẩm được giới thích công nghệ đón nhận chưa chắc lan ra đại chúng. <b>技術のSカーブ</b>: tiến bộ công nghệ lúc đầu chậm, sau đó tăng vọt, rồi chững lại khi chín muồi (令和3年度春期). <b>オープンイノベーション</b>: kết hợp công nghệ, ý tưởng bên ngoài với nội bộ để tạo giá trị, thay vì tự phát triển khép kín (令和5年度秋期 問70).</p><p><b>Thuật ngữ IoT – kinh doanh</b> (gần như kỳ nào cũng có):</p><ul><li><b>デジタルツイン</b>: dựng bản sao của thế giới thực trong không gian số bằng dữ liệu thực để mô phỏng (3/10 kỳ). <b>CPS</b>: thu dữ liệu thực → phân tích trong không gian ảo → phản hồi lại thế giới thực (令和4年度秋期 問73).</li><li><b>エッジコンピューティング</b>: đặt xử lý gần sensor, giảm độ trễ và lưu lượng truyền vì không gửi hết lên cloud (令和3年度秋期 問73・令和6年度春期 問72).</li><li><b>エネルギーハーベスティング</b>: biến năng lượng nhỏ xung quanh (rung, nhiệt, ánh sáng) thành điện (令和5年度春期 問71). <b>マスカスタマイゼーション</b>: làm hàng theo từng khách với hiệu suất của sản xuất hàng loạt (令和6年度春期 問71).</li><li><b>ファブレス</b>: không có nhà máy, tập trung vào hoạch định và thiết kế; <b>ファウンドリー</b>: nhận sản xuất chất bán dẫn cho công ty khác; <b>EMS</b>: nhận sản xuất thiết bị điện tử cho công ty khác.</li></ul>",
   "key": [
    "Thứ tự 3 bức tường: <b>魔の川</b> (研究→開発), <b>死の谷</b> (開発→事業化), <b>ダーウィンの海</b> (事業化→産業化, cạnh tranh với đối thủ).",
    "<b>キャズム</b> là hố sâu giữa người dùng sớm và số đông người dùng phổ thông.",
    "<b>エッジコンピューティング</b> xử lý gần sensor để giảm độ trễ và lưu lượng; <b>デジタルツイン</b> tái hiện thế giới thực trong không gian số để mô phỏng.",
    "<b>ファブレス</b> là công ty không có nhà máy; <b>ファウンドリー</b> là công ty nhận sản xuất bán dẫn cho công ty khác."
   ],
   "terms": [
    [
     "死の谷",
     "しのたに",
     "Thung lũng chết",
     "Rào cản từ phát triển sang thương mại hóa (thiếu vốn, nhân lực)."
    ],
    [
     "ダーウィンの海",
     "ダーウィンのうみ",
     "Biển Darwin",
     "Rào cản từ thương mại hóa sang công nghiệp hóa: cạnh tranh với đối thủ."
    ],
    [
     "キャズム",
     "",
     "Hố sâu (chasm)",
     "Khoảng cách giữa người dùng sớm và thị trường đại chúng."
    ],
    [
     "デジタルツイン",
     "",
     "Bản sao số (digital twin)",
     "Tái hiện thế giới thực trong không gian số để mô phỏng."
    ],
    [
     "エッジコンピューティング",
     "",
     "Điện toán biên",
     "Xử lý gần thiết bị, sensor; giảm độ trễ và lưu lượng."
    ],
    [
     "ファウンドリー",
     "",
     "Xưởng đúc bán dẫn (foundry)",
     "Nhận sản xuất chất bán dẫn theo thiết kế của công ty khác."
    ]
   ],
   "images": [
    {
     "src": "img/s0246.jpg",
     "caption": "Ba bức tường 魔の川・死の谷・ダーウィンの海 và các thuật ngữ キャズム, Sカーブ, オープンイノベーション."
    },
    {
     "src": "img/s0247.jpg",
     "caption": "Thuật ngữ IoT: デジタルツイン, CPS, エッジコンピューティング, エネルギーハーベスティング, マスカスタマイゼーション, ファブレス/ファウンドリー/EMS."
    }
   ],
   "traps": [
    "Đảo thứ tự 死の谷 và ダーウィンの海: giai đoạn cạnh tranh với đối thủ là ダーウィンの海 (sau 事業化).",
    "Nhầm ファブレス (không có nhà máy) với ファウンドリー (nhà máy nhận gia công).",
    "Cho rằng エッジコンピューティング gửi toàn bộ dữ liệu lên cloud để xử lý — ngược lại, nó xử lý ngay gần nguồn dữ liệu."
   ],
   "example": {
    "q": "技術経営で、事業化した製品が他社製品との競争を勝ち抜いて産業として成長する際の障壁を何というか。<br>ア　魔の川　　イ　死の谷　　ウ　ダーウィンの海　　エ　キャズム",
    "a": "<p><b>Đáp án: ウ ダーウィンの海</b>.</p><p>Xếp các giai đoạn: 研究 → 開発 → 事業化 → 産業化. “Cạnh tranh với đối thủ” xảy ra sau khi đã 事業化 → bức tường giữa 事業化 và 産業化 = ダーウィンの海 (như chọn lọc tự nhiên). 魔の川 nằm giữa 研究 và 開発; 死の谷 nằm giữa 開発 và 事業化 (thiếu vốn, nhân lực); キャズム nói về sự lan rộng của sản phẩm tới người dùng phổ thông, không thuộc chuỗi 3 bức tường.</p>"
   },
   "quiz": [
    {
     "q": "遅延や通信量を抑えるため、データを全てクラウドに送らず、センサーに近い機器で処理する方式を何というか。",
     "choices": [
      "エッジコンピューティング",
      "デジタルツイン",
      "エネルギーハーベスティング",
      "マスカスタマイゼーション"
     ],
     "answer": 0,
     "explain": "エッジコンピューティング (令和3年度秋期 問73・令和6年度春期 問72). デジタルツイン là bản sao số để mô phỏng; エネルギーハーベスティング là thu năng lượng nhỏ xung quanh; マスカスタマイゼーション là sản xuất theo yêu cầu với hiệu suất hàng loạt."
    },
    {
     "q": "自社工場をもたず、企画と設計に特化し、生産を外部に委託する企業形態はどれか。",
     "choices": [
      "ファウンドリー",
      "EMS",
      "ファブレス",
      "オープンイノベーション"
     ],
     "answer": 2,
     "explain": "ファブレス = fab-less (không có nhà máy). ファウンドリー nhận sản xuất bán dẫn cho công ty khác; EMS nhận sản xuất thiết bị điện tử cho công ty khác — cả hai là phía nhận gia công."
    }
   ]
  },
  {
   "idx": 87,
   "t": 8077,
   "title_ja": "第8章 ストラテジ｜企業活動と会計",
   "title_vi": "Điểm hòa vốn (損益分岐点) và bài tập 36",
   "body": "<p><b>損益分岐点</b> (điểm hòa vốn) ra 5/10 kỳ — dạng tính kinh điển. Chi phí chia làm hai: <b>変動費</b> tăng tỷ lệ thuận với doanh thu (nguyên vật liệu, thuê ngoài theo sản lượng…) và <b>固定費</b> phát sinh bất kể doanh thu (lương cố định, tiền thuê văn phòng, khấu hao…).</p><div class=\"formula\">利益 = 売上高 − 変動費 − 固定費<br>変動費率 = 変動費 ÷ 売上高　　限界利益率 = 1 − 変動費率<br>損益分岐点売上高 = 固定費 ÷ (1 − 変動費率)<br>目標利益を出す売上高 = (固定費 + 目標利益) ÷ (1 − 変動費率)</div><p>Hiểu bản chất thay vì học thuộc: mỗi 1 yên doanh thu, sau khi trừ biến phí, còn lại <b>限界利益率</b> yên để “trả” chi phí cố định. Muốn trả đủ toàn bộ 固定費 thì doanh thu phải bằng 固定費 ÷ 限界利益率. Ví dụ trên slide: 固定費 180, 変動費率 0.6 → mỗi yên doanh thu góp 0.4 yên → cần 180 ÷ 0.4 = 450 thì hòa vốn; trên đồ thị đó là giao điểm của đường doanh thu và đường tổng chi phí.</p><p>Đề có hai dạng: (1) cho bảng 損益計算 → tự phân loại khoản nào là biến phí, khoản nào là định phí rồi áp công thức; (2) cho hai mức doanh thu và lợi nhuận tương ứng → suy ra 限界利益率 từ <b>phần chênh lệch</b>: Δ利益 ÷ Δ売上 = 限界利益率, vì 固定費 không đổi nên bị triệt tiêu khi lấy hiệu.</p>",
   "key": [
    "損益分岐点売上高 = 固定費 ÷ (1 − 変動費率) = 固定費 ÷ 限界利益率.",
    "Doanh thu để đạt lợi nhuận mục tiêu = (固定費 + 目標利益) ÷ (1 − 変動費率).",
    "Khi đề cho hai cặp (doanh thu, lợi nhuận): 限界利益率 = Δ利益 ÷ Δ売上, và 変動費率 = 1 − 限界利益率.",
    "Phân loại đúng là bước đầu tiên: 材料費・外注費 ở đây là 変動費; 製造固定費・販売固定費 là 固定費."
   ],
   "terms": [
    [
     "損益分岐点",
     "そんえきぶんきてん",
     "Điểm hòa vốn",
     "Mức doanh thu tại đó lợi nhuận bằng 0."
    ],
    [
     "変動費",
     "へんどうひ",
     "Biến phí",
     "Chi phí tăng tỷ lệ với doanh thu."
    ],
    [
     "固定費",
     "こていひ",
     "Định phí",
     "Chi phí phát sinh bất kể doanh thu."
    ],
    [
     "変動費率",
     "へんどうひりつ",
     "Tỷ lệ biến phí",
     "変動費 ÷ 売上高."
    ],
    [
     "限界利益率",
     "げんかいりえきりつ",
     "Tỷ suất lãi biên",
     "1 − 変動費率; phần mỗi yên doanh thu góp vào bù định phí."
    ]
   ],
   "images": [
    {
     "src": "img/s0249.jpg",
     "caption": "Đồ thị điểm hòa vốn (固定費 180, hòa vốn ở 450) và các công thức 利益, 変動費率, 限界利益率, 損益分岐点売上高."
    },
    {
     "src": "img/s0250.jpg",
     "caption": "Đề 演習36: (1) 令和6年度春期 問77, (2) 令和7年度春期 問77."
    },
    {
     "src": "img/s0251.jpg",
     "caption": "Đáp án 演習36: 450百万円 và 4,800万円."
    }
   ],
   "traps": [
    "Chia 固定費 cho 変動費率 (180 ÷ 0.6 = 300) thay vì cho 限界利益率 (180 ÷ 0.4 = 450).",
    "Xếp nhầm 製造固定費 vào biến phí chỉ vì có chữ 製造 — đọc kỹ chữ 固定/変動 trong đề.",
    "Ở dạng hai mức doanh thu: lỗ 200 là −200, nên Δ利益 = 600 − (−200) = 800, không phải 400."
   ],
   "example": {
    "q": "⑴ 単位は百万円とする。売上高500、変動費である材料費200と外注費100、製造固定費100、販売固定費80のとき、損益分岐点売上高を求めよ。⑵ 売上高7,000万円では200万円の損失、9,000万円では600万円の利益になる。固定費と変動費率が一定なら、売上高8,000万円のときの変動費は幾らか。",
    "a": "<p><b>(1)</b></p><div class=\"formula\">変動費 = 200 + 100 = 300 → 変動費率 = 300 ÷ 500 = 0.6<br>固定費 = 100 + 80 = 180<br>損益分岐点売上高 = 180 ÷ (1 − 0.6) = 180 ÷ 0.4 = 450百万円</div><p>Kiểm tra: tại 450, biến phí = 450 × 0.6 = 270; lợi nhuận = 450 − 270 − 180 = 0 ✔</p><p><b>(2)</b></p><div class=\"formula\">Δ売上 = 9,000 − 7,000 = 2,000万円<br>Δ利益 = 600 − (−200) = 800万円<br>限界利益率 = 800 ÷ 2,000 = 0.4 → 変動費率 = 1 − 0.4 = 0.6<br>変動費 (khi doanh thu 8,000) = 8,000 × 0.6 = 4,800万円</div><p>Kiểm tra: 固定費 = 7,000 × 0.4 + 200 = 3,000万円; tại 9,000: 9,000 × 0.4 − 3,000 = 600 ✔. <b>Đáp án: (1) 450百万円; (2) 4,800万円.</b></p>"
   },
   "quiz": [
    {
     "q": "売上高1,000万円、変動費600万円、固定費300万円のとき、損益分岐点売上高は幾らか。",
     "choices": [
      "500万円",
      "750万円",
      "900万円",
      "1,200万円"
     ],
     "answer": 1,
     "explain": "変動費率 = 600 ÷ 1,000 = 0.6 → 限界利益率 = 0.4 → 300 ÷ 0.4 = 750万円. 500万円 là bẫy chia nhầm cho 変動費率; 900万円 là cộng biến phí với định phí — không phải điểm hòa vốn."
    },
    {
     "q": "固定費300万円、変動費率0.6のとき、100万円の利益を得るために必要な売上高は幾らか。",
     "choices": [
      "1,000万円",
      "750万円",
      "667万円",
      "1,250万円"
     ],
     "answer": 0,
     "explain": "(固定費 + 目標利益) ÷ 限界利益率 = (300 + 100) ÷ 0.4 = 1,000万円. 667万円 là chia nhầm cho 0.6; 750万円 chỉ là điểm hòa vốn (lợi nhuận 0)."
    }
   ]
  },
  {
   "idx": 88,
   "t": 8198,
   "title_ja": "財務諸表と指標",
   "title_vi": "Báo cáo tài chính, chỉ số tài chính, khấu hao và quy hoạch tuyến tính",
   "body": "<p><b>財務諸表</b> gồm ba bảng chính: <b>貸借対照表</b> (B/S) — tại một thời điểm, tiền được huy động từ đâu (負債, 純資産) và đang nằm ở đâu (資産); <b>損益計算書</b> (P/L) — trong kỳ kiếm được bao nhiêu; <b>キャッシュフロー計算書</b> — dòng tiền vào và ra. Chỉ số nên học theo bộ “chia cái gì cho cái gì – để xem gì”:</p><table><thead><tr><th>指標</th><th>Cách tính</th><th>Xem gì</th></tr></thead><tbody><tr><td>自己資本比率</td><td>自己資本 ÷ 総資本 (総資産)</td><td>Tính an toàn; càng cao càng ít phụ thuộc vào vay</td></tr><tr><td>流動比率</td><td>流動資産 ÷ 流動負債</td><td>Khả năng thanh toán ngắn hạn</td></tr><tr><td>売上高営業利益率</td><td>営業利益 ÷ 売上高</td><td>Khả năng sinh lời</td></tr><tr><td>総資産回転率</td><td>売上高 ÷ 総資産</td><td>Hiệu quả sử dụng tài sản</td></tr><tr><td>ROE</td><td>当期純利益 ÷ 自己資本</td><td>Sinh lời trên vốn của cổ đông</td></tr></tbody></table><p><b>キャッシュフロー</b> chia 3 nhóm (令和3年度春期): 営業活動 (chi tiền mua hàng hóa…), 投資活動 (bán, mua tài sản cố định…), 財務活動 (vay, trả nợ vay, phát hành cổ phiếu…).</p><p><b>減価償却</b>: thiết bị dùng nhiều năm thì chi phí được chia dần theo số năm sử dụng. <b>定額法</b>: mỗi năm khấu hao một khoản bằng nhau = 取得原価 × 償却率 (giá trị còn lại 0, 耐用年数 4 năm → 償却率 0.25). Khi bỏ tài sản giữa chừng: <b>除却損</b> = giá trị sổ sách lúc bỏ (帳簿価額) + chi phí thanh lý (令和5年度秋期 問77).</p><p><b>線形計画法</b> (3/10 kỳ, dạng giới hạn số linh kiện): sản phẩm X dùng 2 linh kiện A và 1 linh kiện B, Y dùng 1 A và 1 B; A tối đa 100, B tối đa 60; lãi X 3万円, Y 2万円. Viết điều kiện thành bất phương trình 2x + y ≤ 100, x + y ≤ 60, x, y ≥ 0 rồi vẽ miền thỏa mãn; lợi nhuận 3x + 2y lớn nhất luôn rơi vào <b>một đỉnh</b> của miền — chỉ cần tính tại các đỉnh rồi so (giải ở 演習37).</p>",
   "key": [
    "B/S cho biết nguồn vốn và tài sản tại một thời điểm; P/L cho biết lãi lỗ trong kỳ; CF cho biết dòng tiền vào ra.",
    "<b>自己資本比率</b> = 自己資本 ÷ 総資本 (an toàn); <b>ROE</b> = 当期純利益 ÷ 自己資本; <b>流動比率</b> = 流動資産 ÷ 流動負債.",
    "Vay, trả nợ vay, phát hành cổ phiếu là <b>財務活動</b>; bán tài sản cố định là <b>投資活動</b>; mua hàng hóa là <b>営業活動</b>.",
    "Theo 定額法, khấu hao mỗi năm = 取得原価 × 償却率; <b>除却損</b> = 帳簿価額 + 廃棄費用.",
    "Trong 線形計画法, lời giải tối ưu nằm ở một đỉnh của miền thỏa mãn các ràng buộc."
   ],
   "terms": [
    [
     "貸借対照表",
     "たいしゃくたいしょうひょう",
     "Bảng cân đối kế toán (B/S)",
     "Tài sản, nợ và vốn chủ sở hữu tại một thời điểm."
    ],
    [
     "損益計算書",
     "そんえきけいさんしょ",
     "Báo cáo kết quả kinh doanh (P/L)",
     "Doanh thu, chi phí, lợi nhuận trong kỳ."
    ],
    [
     "自己資本比率",
     "じこしほんひりつ",
     "Tỷ lệ vốn chủ sở hữu",
     "自己資本 ÷ 総資本; chỉ số về tính an toàn."
    ],
    [
     "減価償却",
     "げんかしょうきゃく",
     "Khấu hao",
     "Phân bổ chi phí tài sản dài hạn theo số năm sử dụng."
    ],
    [
     "除却損",
     "じょきゃくそん",
     "Lỗ thanh lý tài sản",
     "Giá trị sổ sách lúc bỏ + chi phí thanh lý."
    ],
    [
     "線形計画法",
     "せんけいけいかくほう",
     "Quy hoạch tuyến tính",
     "Tối ưu hàm mục tiêu tuyến tính dưới các ràng buộc tuyến tính."
    ]
   ],
   "images": [
    {
     "src": "img/s0252.jpg",
     "caption": "Bảng chỉ số tài chính: 自己資本比率, 流動比率, 売上高営業利益率, 総資産回転率, ROE; phân loại キャッシュフロー."
    },
    {
     "src": "img/s0253.jpg",
     "caption": "Khấu hao theo 定額法 và 除却損; ví dụ 令和5年度秋期 問77: 除却損 17万円."
    },
    {
     "src": "img/s0254.jpg",
     "caption": "Miền ràng buộc của bài 線形計画法: 2x + y ≤ 100, x + y ≤ 60; các đỉnh (0,0), (50,0), giao điểm và (0,60)."
    }
   ],
   "traps": [
    "Xếp “trả nợ vay” vào 営業活動 hoặc 投資活動 — đúng là 財務活動.",
    "Tính 除却損 mà quên cộng chi phí thanh lý (ra 15万円 thay vì 17万円).",
    "Dùng 総資産 thay cho 自己資本 ở mẫu số của ROE (khi đó là ROA)."
   ],
   "example": {
    "q": "30万円で購入したPCを2年間使用した後、廃棄に2万円を支払った。耐用年数4年、残存価額0、定額法のとき、廃棄費用を含む除却損を求めよ。",
    "a": "<div class=\"formula\">償却率 = 1 ÷ 4 = 0.25<br>Khấu hao mỗi năm = 30 × 0.25 = 7.5万円<br>帳簿価額 sau 2 năm = 30 − 7.5 × 2 = 15万円<br>除却損 = 15 + 2 = 17万円</div><p><b>Đáp án: 17万円</b>. Ý nghĩa: 15万円 giá trị chưa khấu hao hết bị mất khi bỏ máy, cộng thêm 2万円 tiền thanh lý.</p>"
   },
   "quiz": [
    {
     "q": "財務活動によるキャッシュフローに分類される取引はどれか。",
     "choices": [
      "商品仕入代金の支払",
      "固定資産の売却による収入",
      "銀行借入金の元本返済",
      "売上代金の回収"
     ],
     "answer": 2,
     "explain": "Vay, trả nợ vay, phát hành cổ phiếu là 財務活動. Mua hàng hóa và thu tiền bán hàng là 営業活動; bán tài sản cố định là 投資活動."
    },
    {
     "q": "総資産が2,000万円、負債が1,200万円、当期純利益が80万円である。自己資本は期中一定で純資産に等しいとすると、ROEは何％か。",
     "choices": [
      "4%",
      "6.7%",
      "40%",
      "10%"
     ],
     "answer": 3,
     "explain": "自己資本 = 2,000 − 1,200 = 800万円 → ROE = 80 ÷ 800 = 10%. 4% là chia cho tổng tài sản (ROA); 40% là 自己資本比率 (800 ÷ 2,000); 6.7% là chia nhầm cho nợ phải trả."
    }
   ]
  },
  {
   "idx": 89,
   "t": 8302,
   "title_ja": "演習37",
   "title_vi": "Bài tập 37: Quy hoạch tuyến tính – tìm lợi nhuận lớn nhất",
   "body": "<p>Quy trình giải bài 線形計画法 kiểu AP gồm 4 bước, dùng được cho mọi đề “giới hạn linh kiện / giờ máy”:</p><ol><li><b>Đặt biến</b>: x = số lượng X, y = số lượng Y.</li><li><b>Viết ràng buộc</b> theo từng tài nguyên: linh kiện A: 2x + y ≤ 100; linh kiện B: x + y ≤ 60; và x, y ≥ 0.</li><li><b>Tìm các đỉnh</b> của miền thỏa mãn: gốc tọa độ, giao điểm với hai trục (trên mỗi trục chọn giá trị <em>nhỏ hơn</em>, vì phải thỏa mọi ràng buộc), và giao điểm của hai đường thẳng (giải hệ phương trình).</li><li><b>Tính hàm mục tiêu</b> 3x + 2y tại mỗi đỉnh, chọn giá trị lớn nhất.</li></ol><p>Vì sao chỉ cần xét đỉnh? Các điểm có cùng lợi nhuận nằm trên đường thẳng 3x + 2y = k; tăng k thì đường thẳng tịnh tiến ra xa gốc. Điểm cuối cùng nó còn chạm vào miền thỏa mãn luôn là một đỉnh (hoặc cả một cạnh, khi đó hai đỉnh đầu mút cũng cho cùng giá trị).</p><p>Lưu ý trên trục: trục x có đường A cắt ở x = 50 và đường B cắt ở x = 60 → đỉnh hợp lệ là (50, 0), vì (60, 0) vi phạm 2x + y ≤ 100. Trục y có A cắt ở y = 100 và B cắt ở y = 60 → đỉnh hợp lệ là (0, 60). Bài giảng nhấn mạnh: <b>chỉ làm một loại sản phẩm chưa chắc là tối ưu</b>, nên luôn phải tính giao điểm.</p>",
   "key": [
    "Lợi nhuận tối đa trong 線形計画法 luôn nằm ở một đỉnh của miền thỏa mãn các ràng buộc.",
    "Đỉnh trên trục: lấy giá trị nhỏ hơn giữa các đường cắt trục; đỉnh bên trong: giải hệ phương trình của hai ràng buộc.",
    "Đáp án 演習37: X = 40, Y = 20, lợi nhuận tối đa 160万円 — lớn hơn chỉ làm X (150) hoặc chỉ làm Y (120)."
   ],
   "terms": [
    [
     "制約条件",
     "せいやくじょうけん",
     "Điều kiện ràng buộc",
     "Bất phương trình giới hạn tài nguyên, ví dụ 2x + y ≤ 100."
    ],
    [
     "目的関数",
     "もくてきかんすう",
     "Hàm mục tiêu",
     "Đại lượng cần tối đa hoặc tối thiểu, ví dụ lợi nhuận 3x + 2y."
    ],
    [
     "実行可能領域",
     "じっこうかのうりょういき",
     "Miền khả thi",
     "Tập các điểm (x, y) thỏa mãn mọi ràng buộc."
    ],
    [
     "連立方程式",
     "れんりつほうていしき",
     "Hệ phương trình",
     "Dùng để tìm giao điểm của hai đường ràng buộc."
    ]
   ],
   "images": [
    {
     "src": "img/s0254.jpg",
     "caption": "Đồ thị miền ràng buộc dùng cho 演習37 (đã xuất hiện ở bài trước): giao điểm của hai đường là (40, 20)."
    },
    {
     "src": "img/s0256.jpg",
     "caption": "Đáp án 演習37: bảng lợi nhuận tại các đỉnh; tối đa 160万円 với X 40 cái, Y 20 cái."
    }
   ],
   "traps": [
    "Chọn (60, 0) làm đỉnh trên trục x — điểm này vi phạm 2x + y ≤ 100 (2 × 60 = 120 &gt; 100).",
    "Chỉ so “chỉ làm X” với “chỉ làm Y” mà quên giao điểm — giao điểm (40, 20) mới cho lãi lớn nhất.",
    "Giải hệ phương trình nhầm (ví dụ cộng thay vì trừ hai phương trình) rồi ra giao điểm sai — cách nhanh và chắc: (2x + y) − (x + y) = 100 − 60 → x = 40, y = 60 − 40 = 20."
   ],
   "example": {
    "q": "製品Xは部品Aを2個とBを1個、製品YはAとBを各1個使う。Aは100個、Bは60個まで使える。1個当たりの利益がXは3万円、Yは2万円のとき、利益を最大にする生産量と最大利益を求めよ。",
    "a": "<p><b>Bước 1 – ràng buộc:</b> 2x + y ≤ 100, x + y ≤ 60, x ≥ 0, y ≥ 0; hàm mục tiêu 3x + 2y.</p><p><b>Bước 2 – các đỉnh:</b></p><div class=\"formula\">(0, 0)<br>Trục x: 2x = 100 → x = 50 (x + y = 50 ≤ 60, thỏa) → (50, 0)<br>Trục y: x + y = 60 → y = 60 (2x + y = 60 ≤ 100, thỏa) → (0, 60)<br>Giao điểm: (2x + y) − (x + y) = 100 − 60 → x = 40; y = 60 − 40 = 20 → (40, 20)</div><p><b>Bước 3 – lợi nhuận tại mỗi đỉnh:</b></p><div class=\"formula\">(0, 0): 0<br>(50, 0): 3 × 50 = 150万円<br>(0, 60): 2 × 60 = 120万円<br>(40, 20): 3 × 40 + 2 × 20 = 120 + 40 = 160万円 ← lớn nhất</div><p><b>Đáp án: X 40 cái, Y 20 cái, lợi nhuận 160万円.</b> Kiểm tra linh kiện: A = 2 × 40 + 20 = 100 (dùng hết), B = 40 + 20 = 60 (dùng hết) — cả hai tài nguyên đều được tận dụng tối đa.</p>"
   },
   "quiz": [
    {
     "q": "x、yは非負で、2x＋y≦100、x＋y≦60を満たす。利益5x＋2y（万円）を最大にする生産計画はどれか。",
     "choices": [
      "X 50, Y 0 (250万円)",
      "X 40, Y 20 (240万円)",
      "X 60, Y 0 (300万円)",
      "X 0, Y 60 (120万円)"
     ],
     "answer": 0,
     "explain": "Tính tại các đỉnh: (50, 0) = 250; (40, 20) = 200 + 40 = 240; (0, 60) = 120. Tối ưu là (50, 0) = 250万円. (60, 0) không khả thi vì cần 120 linh kiện A &gt; 100. Bài học: khi tỷ lệ lãi thay đổi, đỉnh tối ưu có thể dịch chuyển — luôn tính tất cả các đỉnh."
    },
    {
     "q": "x、yは非負で、2x＋y≦100、x＋y≦70を満たす。利益3x＋2y（万円）の最大値は幾らか。",
     "choices": [
      "150万円",
      "140万円",
      "160万円",
      "170万円"
     ],
     "answer": 3,
     "explain": "Các đỉnh: (50, 0) → 150; (0, 70) → 140; giao điểm: x = 100 − 70 = 30, y = 70 − 30 = 40 → 90 + 80 = 170. Lớn nhất là 170万円 tại X 30, Y 40. 160万円 là đáp án của 演習37 gốc — đừng nhớ máy móc."
    }
   ]
  },
  {
   "idx": 90,
   "t": 8380,
   "title_ja": "品質管理の道具",
   "title_vi": "Công cụ quản lý chất lượng, lý thuyết lãnh đạo và ra quyết định",
   "body": "<p><b>QC七つ道具</b> dùng cho <b>dữ liệu số</b>:</p><ul><li><b>パレート図</b>: xếp các hạng mục theo số lượng giảm dần dạng cột, chồng thêm đường tỷ lệ tích lũy → thấy ngay vài nguyên nhân chính chiếm phần lớn, ví dụ tìm loại lỗi gây nhiều sự cố nhất (令和5年度秋期 問76).</li><li><b>特性要因図</b>: sắp quan hệ kết quả – nguyên nhân thành hình xương cá.</li><li>散布図 (tương quan 2 biến), ヒストグラム (phân bố), 管理図 (phát hiện bất thường theo thời gian), チェックシート, 層別.</li></ul><p><b>新QC七つ道具</b> dùng cho <b>dữ liệu ngôn ngữ</b>: <b>連関図</b> — làm rõ quan hệ nhân quả rối rắm của vấn đề (令和6年度春期 問74); <b>親和図</b> — gom các sự kiện, ý tưởng giống nhau thành nhóm (ra nguyên văn 2 lần: 令和4年度秋期 問76・令和7年度春期 問75), giống buổi retrospective dán giấy note rồi gom nhóm; <b>系統図</b> — triển khai mục đích → biện pháp theo từng tầng (令和3年度春期); cùng với アローダイアグラム, マトリックス図, PDPC法, マトリックスデータ解析法.</p><p><b>Lý thuyết lãnh đạo</b> (5/10 kỳ, hỏi theo bộ “tên lý thuyết – người đề xướng – nội dung”):</p><ul><li><b>SL理論</b> (ハーシィとブランチャード): đổi phong cách theo <b>mức độ trưởng thành của cấp dưới</b> — 指示的 → 説得的 → 参加的 → 委任的 (令和3年度秋期 問74・令和4年度秋期 問74).</li><li><b>PM理論</b>: xét lãnh đạo theo 2 chiều <b>目標達成機能 (P)</b> và <b>集団維持機能 (M)</b> (令和4年度春期 問75; người đề xướng là 三隅二不二).</li><li><b>コンティンジェンシー理論</b> (フィードラー): hiệu quả lãnh đạo do sự kết hợp giữa tính cách người lãnh đạo và mức độ dễ kiểm soát của tình huống (令和5年度秋期 問75).</li></ul><p>Cùng nhóm: <b>事業部制組織</b> giao trách nhiệm lợi nhuận cho đơn vị theo sản phẩm, khu vực (令和5年度春期 問74); <b>マクシミン原理</b> so <em>kết quả xấu nhất</em> của mỗi phương án rồi chọn phương án có kết quả xấu nhất tốt nhất (令和3年度秋期 問75); <b>ナッシュ均衡</b> là tổ hợp mà mỗi bên đều đang chọn chiến lược tối ưu đối với chiến lược của bên kia (令和6年度春期 問73・令和6年度秋期 問75).</p>",
   "key": [
    "<b>パレート図</b> xếp hạng mục theo số lượng giảm dần và thêm đường tích lũy để tìm nguyên nhân chính; <b>特性要因図</b> là hình xương cá.",
    "<b>連関図</b> làm rõ nhân quả rối rắm, <b>親和図</b> gom ý tưởng giống nhau, <b>系統図</b> triển khai mục đích → biện pháp.",
    "<b>SL理論</b> đổi phong cách theo mức trưởng thành của cấp dưới; <b>PM理論</b> xét 目標達成機能 (P) và 集団維持機能 (M).",
    "<b>マクシミン原理</b> chọn phương án có kết quả xấu nhất là tốt nhất; ở <b>ナッシュ均衡</b>, không bên nào muốn đơn phương đổi chiến lược."
   ],
   "terms": [
    [
     "パレート図",
     "パレートず",
     "Biểu đồ Pareto",
     "Cột giảm dần + đường tỷ lệ tích lũy, để tìm nguyên nhân chính."
    ],
    [
     "特性要因図",
     "とくせいよういんず",
     "Biểu đồ xương cá",
     "Sắp quan hệ kết quả – nguyên nhân thành hình xương cá."
    ],
    [
     "親和図",
     "しんわず",
     "Biểu đồ tương đồng (affinity)",
     "Gom dữ liệu ngôn ngữ giống nhau thành nhóm."
    ],
    [
     "連関図",
     "れんかんず",
     "Biểu đồ quan hệ",
     "Làm rõ quan hệ nhân quả phức tạp."
    ],
    [
     "SL理論",
     "エスエルりろん",
     "Lý thuyết lãnh đạo tình huống",
     "Đổi phong cách lãnh đạo theo mức trưởng thành của cấp dưới."
    ],
    [
     "マクシミン原理",
     "マクシミンげんり",
     "Nguyên tắc maximin",
     "Chọn phương án có kết quả xấu nhất là tốt nhất."
    ]
   ],
   "images": [
    {
     "src": "img/s0257.jpg",
     "caption": "QC七つ道具 và 新QC七つ道具: パレート図, 特性要因図, 連関図, 親和図, 系統図…"
    },
    {
     "src": "img/s0258.jpg",
     "caption": "Thuật ngữ tổ chức và ra quyết định: SL理論, PM理論, コンティンジェンシー理論, 事業部制組織, マクシミン原理, ナッシュ均衡."
    }
   ],
   "traps": [
    "Nhầm 親和図 (gom nhóm theo độ giống nhau) với 連関図 (quan hệ nhân quả) và 系統図 (mục đích → biện pháp).",
    "Gán sai người đề xướng: SL理論 là ハーシィとブランチャード, コンティンジェンシー理論 là フィードラー.",
    "Nhầm マクシミン (tối đa hóa kết quả xấu nhất — thận trọng) với マクシマックス (tối đa hóa kết quả tốt nhất — lạc quan)."
   ],
   "example": {
    "q": "好況、普通、不況の順に各案の利益（億円）はAが50、30、−10、Bが40、25、5、Cが30、20、10である。マクシミン原理ではどの案を選ぶか。",
    "a": "<div class=\"formula\">Bước 1 – kết quả xấu nhất (min) của mỗi phương án: A = −10, B = 5, C = 10<br>Bước 2 – chọn phương án có min lớn nhất: max(−10, 5, 10) = 10 → 案C</div><p><b>Đáp án: 案C</b>. マクシミン là chiến lược thận trọng: “dù điều xấu nhất xảy ra vẫn được nhiều nhất”. Đối chiếu: nếu dùng マクシマックス原理 (lạc quan, so kết quả tốt nhất) thì sẽ chọn 案A (50).</p>"
   },
   "quiz": [
    {
     "q": "事実や意見などの言語データを、内容の類似性に基づいてグループ化する手法はどれか。",
     "choices": [
      "連関図",
      "系統図",
      "親和図",
      "パレート図"
     ],
     "answer": 2,
     "explain": "親和図 (令和4年度秋期 問76・令和7年度春期 問75). 連関図 làm rõ quan hệ nhân quả; 系統図 triển khai mục đích – biện pháp; パレート図 thuộc QC七つ道具 dành cho dữ liệu số."
    },
    {
     "q": "部下の成熟度に応じて指示的、説得的、参加的、委任的なスタイルを使い分けるリーダーシップ理論はどれか。",
     "choices": [
      "PM理論",
      "SL理論",
      "コンティンジェンシー理論",
      "ナッシュ均衡"
     ],
     "answer": 1,
     "explain": "SL理論 của ハーシィとブランチャード. PM理論 xét 2 chiều P (目標達成) và M (集団維持); コンティンジェンシー理論 (フィードラー) xét tính cách lãnh đạo × mức kiểm soát tình huống; ナッシュ均衡 là khái niệm của lý thuyết trò chơi."
    }
   ]
  },
  {
   "idx": 91,
   "t": 8448,
   "title_ja": "第8章 ストラテジ｜法務",
   "title_vi": "Pháp lý: bản quyền phần mềm, quyền sở hữu công nghiệp, 不正競争防止法",
   "body": "<p>Trong 法務, <b>著作権</b> ra nhiều nhất (6/10 kỳ). Nguyên tắc gốc: <b>bảo vệ cách thể hiện, không bảo vệ ý tưởng hay quy tắc</b>. Vì vậy <b>chương trình</b> được bảo hộ như một tác phẩm, còn <b>ngôn ngữ lập trình</b>, <b>quy ước</b> như protocol và <b>thuật toán</b> thì không. Quyền tác giả phát sinh <b>tự động khi tạo ra</b>, không cần đăng ký. Người mua phần mềm được sửa đổi để tự dùng, nhưng sao chép rồi phân phát là vi phạm.</p><p><b>Bản quyền chương trình thuộc về ai?</b></p><ul><li>Nhân viên làm theo chủ trương của công ty, như một phần công việc, công bố dưới tên công ty → <b>công ty</b> (<b>職務著作</b>). Bổ sung: riêng với chương trình, luật không đòi điều kiện công bố dưới tên công ty.</li><li>Thuê công ty khác phát triển mà hợp đồng không quy định gì → thuộc <b>bên nhận việc đã thực sự làm ra</b> (令和4年度春期 問77). “Đã trả tiền nên là của mình” là sai.</li><li>Bên nhận việc lại giao tiếp cho công ty hợp tác và nhân viên công ty đó viết → <b>công ty hợp tác</b> (職務著作 của nhân viên họ) (令和4年度秋期 問78).</li></ul><p>Kể cả khi hợp đồng chuyển bản quyền cho bên giao việc, <b>著作者人格権</b> (quyền nhân thân của tác giả) <em>không chuyển nhượng được</em>; vì vậy hợp đồng ghi “<b>著作者人格権を行使しない</b>” để bên giao việc tự do sửa (令和7年度秋期 問50).</p><p><b>産業財産権</b> có 4 loại: <b>特許権</b> — sáng tạo kỹ thuật “cao” dựa trên quy luật tự nhiên (令和6年度春期 問78), 20 năm kể từ ngày nộp đơn; <b>実用新案権</b> — cải tiến hình dạng sản phẩm, không cần “cao”; <b>意匠権</b> — kiểu dáng, kể cả <b>GUI</b> độc đáo (令和7年度秋期 問79); <b>商標権</b> — nhãn hiệu (chữ, hình) dùng cho hàng hóa, dịch vụ. Sản xuất trong nước bằng công nghệ có patent rồi <b>xuất khẩu toàn bộ</b> vẫn cần <b>実施許諾</b>, vì việc sản xuất ở Nhật đã là “thực thi” (令和5年度春期 問49); chỉ dùng cá nhân trong gia đình thì không cần.</p><p><b>不正競争防止法</b> cấm: bắt chước dấu hiệu hàng hóa nổi tiếng của người khác gây nhầm lẫn, lấy trộm <b>営業秘密</b>, đăng ký tên miền với mục đích bất chính… (令和3年度春期・令和6年度春期 問79).</p>",
   "key": [
    "Bản quyền bảo vệ <b>cách thể hiện</b>: chương trình được bảo hộ, còn ngôn ngữ lập trình, protocol, thuật toán thì không; quyền phát sinh tự động, không cần đăng ký.",
    "Thuê ngoài mà hợp đồng không quy định thì bản quyền thuộc <b>bên nhận việc đã làm ra</b>; nếu tái giao cho công ty hợp tác thì thuộc công ty hợp tác.",
    "<b>著作者人格権</b> không chuyển nhượng được, nên hợp đồng ghi điều khoản “著作者人格権を行使しない”.",
    "4 産業財産権 là 特許・実用新案・意匠 (gồm cả GUI)・商標; sản xuất trong nước rồi xuất khẩu toàn bộ vẫn cần 実施許諾.",
    "<b>不正競争防止法</b> cấm bắt chước dấu hiệu nổi tiếng, lấy trộm 営業秘密 và chiếm tên miền với mục đích bất chính."
   ],
   "terms": [
    [
     "職務著作",
     "しょくむちょさく",
     "Tác phẩm theo nhiệm vụ",
     "Nhân viên tạo ra trong công việc thì công ty là tác giả."
    ],
    [
     "著作者人格権",
     "ちょさくしゃじんかくけん",
     "Quyền nhân thân của tác giả",
     "Không chuyển nhượng được; hợp đồng ghi cam kết “không thực thi”."
    ],
    [
     "特許権",
     "とっきょけん",
     "Quyền sáng chế",
     "Bảo hộ sáng tạo kỹ thuật cao, 20 năm từ ngày nộp đơn."
    ],
    [
     "意匠権",
     "いしょうけん",
     "Quyền kiểu dáng",
     "Bảo hộ hình dáng, hoa văn, cả GUI độc đáo."
    ],
    [
     "実施許諾",
     "じっしきょだく",
     "Cấp phép thực thi (license)",
     "Cho phép người khác dùng sáng chế để kinh doanh."
    ],
    [
     "営業秘密",
     "えいぎょうひみつ",
     "Bí mật kinh doanh",
     "Thông tin được quản lý bí mật, hữu ích, chưa công khai; được 不正競争防止法 bảo vệ."
    ]
   ],
   "images": [
    {
     "src": "img/s0260.jpg",
     "caption": "Bản quyền chương trình thuộc về ai: 職務著作, thuê ngoài không quy định, tái giao cho công ty hợp tác; điều khoản 著作者人格権を行使しない."
    },
    {
     "src": "img/s0261.jpg",
     "caption": "4 産業財産権 (特許・実用新案・意匠・商標), ví dụ cần 実施許諾 và các hành vi bị 不正競争防止法 cấm."
    }
   ],
   "traps": [
    "“Đã trả tiền phát triển nên bản quyền thuộc bên đặt hàng” — sai nếu hợp đồng không quy định.",
    "“Thuật toán hay protocol được bảo hộ bởi bản quyền” — sai; bản quyền chỉ bảo vệ cách thể hiện (chương trình).",
    "“Xuất khẩu toàn bộ nên không cần xin phép” — sai; sản xuất trong nước đã là thực thi sáng chế.",
    "“Phải đăng ký mới có bản quyền” — sai; quyền phát sinh tự động khi sáng tác."
   ],
   "example": {
    "q": "A社が子会社B社にプログラム開発を依頼し、B社はC社にプログラミングを再委託した。C社の発意に基づき、その従業員が職務上作成したプログラムであり、権利について別段の定めはない。著作権は誰に帰属するか。<br>ア　A社　　イ　B社　　ウ　C社　　エ　C社の従業員",
    "a": "<p><b>Đáp án: ウ</b>.</p><p>Bước 1: người thực sự viết là nhân viên của C, nhưng họ viết theo nhiệm vụ của C → <b>職務著作</b> → tác giả là <b>công ty C</b> (loại エ).</p><p>Bước 2: bản quyền không tự chuyển theo dòng tiền. Không có điều khoản chuyển nhượng giữa C–B hay B–A → bản quyền vẫn ở C (loại ア, イ).</p><p>Muốn A có bản quyền thì phải ghi điều khoản chuyển nhượng trong cả chuỗi hợp đồng, kèm điều khoản “著作者人格権を行使しない”.</p>"
   },
   "quiz": [
    {
     "q": "講義の事例で、プログラムの著作物として著作権法による保護の対象になるものはどれか。",
     "choices": [
      "プログラムで利用した解法そのもの",
      "プログラム言語そのもの",
      "通信規約そのもの",
      "創作性のある具体的なソースコード"
     ],
     "answer": 3,
     "explain": "著作権 bảo vệ cách thể hiện → プログラム được bảo hộ. Ngôn ngữ lập trình, 規約 (protocol) và 解法 (thuật toán) là ý tưởng, quy tắc nên không được bảo hộ."
    },
    {
     "q": "日本国内で有効な特許について、講義で想定した条件の下で、特許権者の実施許諾を要するものはどれか。",
     "choices": [
      "日本の工場で業として特許製品を製造し、全て海外へ輸出する",
      "家庭内で個人的に使うために自作する",
      "技術調査のために特許公報を読む",
      "権利者が国内で販売した正規品を購入してそのまま使う"
     ],
     "answer": 0,
     "explain": "Sản xuất trong nước là thực thi sáng chế dù bán ra nước ngoài → cần 実施許諾 (令和5年度春期 問49). Dùng cá nhân trong gia đình không phải thực thi “để kinh doanh” nên không cần; đọc công báo không phải thực thi; dùng sản phẩm chính hãng đã mua là hợp pháp."
    }
   ]
  },
  {
   "idx": 92,
   "t": 8563,
   "title_ja": "個人情報とサイバーの法律",
   "title_vi": "Luật về thông tin cá nhân, không gian mạng và lao động",
   "body": "<p><b>個人情報保護法</b>: <b>要配慮個人情報</b> là thông tin có nguy cơ dẫn đến phân biệt đối xử hoặc bất lợi, như <b>bệnh sử</b> (病歴) và <b>tiền án</b> (犯罪の経歴) (令和6年度春期 問80); về nguyên tắc <b>không được thu thập khi chưa có sự đồng ý của người đó</b>. Khi cung cấp <b>匿名加工情報</b> cho bên thứ ba, phải công bố các hạng mục chứa trong đó và phương thức cung cấp (令和5年度秋期 問79).</p><p><b>Luật về không gian mạng</b>:</p><ul><li><b>不正アクセス禁止法</b>: cấm đăng nhập bằng ID/mật khẩu của người khác, và cấm cả hành vi <b>助長</b> (tiếp tay) — như cho bên thứ ba biết ID/mật khẩu của người khác khi không có lý do chính đáng (令和4年度春期 問78).</li><li><b>刑法</b>: tội tạo, cung cấp virus máy tính; tội 電子計算機損壊等業務妨害, ví dụ dùng USB cài malware để xóa dữ liệu (令和3年度秋期 問78).</li><li><b>特定電子メール法</b>: email quảng cáo về nguyên tắc chỉ gửi cho người <b>đã đồng ý trước</b> — <b>オプトイン</b> (令和3年度秋期 問79); không phải オプトアウト (gửi cho tất cả, chỉ ngừng với người từ chối).</li><li><b>プロバイダ責任制限法</b> (từ 2025-04-01 đổi tên thành <b>情報流通プラットフォーム対処法</b>): phạm vi trách nhiệm của nhà cung cấp khi có xâm phạm quyền, và yêu cầu tiết lộ thông tin người đăng.</li></ul><p><b>Luật lao động và giao dịch</b> — chìa khóa là <b>ai có quyền 指揮命令</b> (chỉ huy, ra lệnh):</p><ul><li><b>労働者派遣</b>: <b>派遣先</b> (bên nhận phái cử) chỉ huy người lao động; cùng một đơn vị tổ chức về nguyên tắc tối đa 3 năm; <b>cấm</b> 派遣先 chọn người trước (phỏng vấn, đòi CV) (令和6年度秋期 問79: hợp đồng phái cử 3 năm là thích hợp).</li><li><b>請負</b>: <b>bên nhận khoán</b> chỉ huy nhân viên của mình. Nếu bên đặt hàng trực tiếp ra lệnh cho nhân viên của bên nhận khoán → <b>偽装請負</b> (令和4年度春期 問79).</li><li><b>出向</b>: phát sinh quan hệ chỉ huy giữa công ty nhận 出向 và người lao động (令和5年度秋期 問80).</li><li><b>下請法</b> (từ 2026-01-01 đổi tên thành <b>中小受託取引適正化法</b>, gọi tắt 取適法): khi đặt hàng phải giao văn bản ghi các mục cần thiết; khi spec đã chốt thì báo bằng văn bản, không bằng miệng (令和5年度春期 問78). <b>労働基準法 (36協定)</b>: giới hạn làm thêm giờ; 特別条項 cho phép vượt giới hạn tạm thời (令和3年度秋期 問80).</li><li><b>製造物責任法 (PL法)</b>: trách nhiệm bồi thường thiệt hại do khuyết tật của sản phẩm; <b>phần mềm đơn thuần không phải 製造物</b>, nhưng <b>thiết bị có nhúng phần mềm</b> thì là đối tượng (令和4年度秋期 問80).</li></ul>",
   "key": [
    "<b>要配慮個人情報</b> (bệnh sử, tiền án…) về nguyên tắc không được thu thập khi chưa có sự đồng ý.",
    "<b>不正アクセス禁止法</b> cấm cả việc cho bên thứ ba biết ID/mật khẩu của người khác khi không có lý do chính đáng.",
    "Email quảng cáo theo nguyên tắc <b>オプトイン</b>: chỉ gửi cho người đã đồng ý trước.",
    "Ở 派遣, 派遣先 chỉ huy và bị cấm phỏng vấn chọn người trước; ở 請負, bên nhận khoán chỉ huy, còn bên đặt hàng ra lệnh trực tiếp là <b>偽装請負</b>.",
    "<b>PL法</b>: phần mềm đơn thuần không phải đối tượng, thiết bị có nhúng phần mềm thì là đối tượng."
   ],
   "terms": [
    [
     "要配慮個人情報",
     "ようはいりょこじんじょうほう",
     "Thông tin cá nhân cần cân nhắc đặc biệt",
     "Bệnh sử, tiền án…; cần sự đồng ý khi thu thập."
    ],
    [
     "匿名加工情報",
     "とくめいかこうじょうほう",
     "Thông tin đã ẩn danh hóa",
     "Xử lý để không nhận diện được cá nhân; phải công bố hạng mục khi cung cấp."
    ],
    [
     "オプトイン",
     "",
     "Opt-in",
     "Chỉ gửi cho người đã đồng ý trước."
    ],
    [
     "偽装請負",
     "ぎそううけおい",
     "Hợp đồng khoán trá hình",
     "Bên đặt hàng trực tiếp chỉ huy nhân viên của bên nhận khoán."
    ],
    [
     "指揮命令",
     "しきめいれい",
     "Quyền chỉ huy, ra lệnh",
     "Tiêu chí để phân biệt 派遣, 請負 và 出向."
    ],
    [
     "製造物責任法",
     "せいぞうぶつせきにんほう",
     "Luật trách nhiệm sản phẩm (PL法)",
     "Bồi thường thiệt hại do khuyết tật của sản phẩm."
    ]
   ],
   "images": [
    {
     "src": "img/s0262.jpg",
     "caption": "Luật về thông tin cá nhân và không gian mạng: 個人情報保護法, 不正アクセス禁止法, 刑法, 特定電子メール法, プロバイダ責任制限法."
    },
    {
     "src": "img/s0263.jpg",
     "caption": "Luật lao động và giao dịch: 派遣, 請負, 出向, 下請法, 36協定, PL法 — ai chỉ huy ai."
    }
   ],
   "traps": [
    "“Chỉ tự đăng nhập bằng ID người khác mới vi phạm” — sai; đưa ID/mật khẩu của người khác cho bên thứ ba cũng bị cấm.",
    "Nhầm オプトイン và オプトアウト: email quảng cáo phải có sự đồng ý <em>trước</em>.",
    "“派遣先 được phỏng vấn để chọn người phái cử” — bị cấm. Ngược lại, ở 請負, bên đặt hàng không được trực tiếp chỉ huy.",
    "“Phần mềm cũng là 製造物” — sai; chỉ thiết bị có nhúng phần mềm mới thuộc PL法.",
    "Đổi tên luật: đề cũ (đến 令和7年度) dùng <b>下請法</b> và <b>プロバイダ責任制限法</b>; từ kỳ thi 2026 có thể gặp tên mới <b>中小受託取引適正化法 (取適法)</b> và <b>情報流通プラットフォーム対処法</b> — nội dung cốt lõi khi học thi vẫn như bài giảng."
   ],
   "example": {
    "q": "X社はY社にシステム開発を請け負わせ、Y社の技術者はX社内で作業する。請負として適切な対応はどれか。<br>ア　X社が各技術者に日々の作業と勤務時間を指示する。<br>イ　X社が事前面接で技術者を選ぶ。<br>ウ　X社は仕様変更をY社の責任者に伝え、その責任者が技術者に指示する。<br>エ　X社が各技術者を評価して昇給を決める。",
    "a": "<p><b>Đáp án: ウ</b>.</p><p>Ở 請負, quyền 指揮命令 thuộc về bên nhận khoán Y. Mọi yêu cầu của X phải đi qua người phụ trách của Y → ウ đúng. ア là X trực tiếp chỉ huy → <b>偽装請負</b>. イ: chọn người là việc của Y; X tự chọn người là dấu hiệu quản lý như chủ sử dụng lao động (và ở 派遣 thì 派遣先 cũng bị cấm chọn người trước). エ: đánh giá, quyết định lương là việc của chủ sử dụng lao động Y.</p>"
   },
   "quiz": [
    {
     "q": "講義の事例で、本人がログインしなくても不正アクセス禁止法上問題になる行為はどれか。",
     "choices": [
      "自分のアカウントに強固なパスワードを設定する",
      "正当な理由なく、他人のIDとパスワードを第三者に提供する",
      "管理者に脆弱性を報告する",
      "同意した相手に広告メールを送る"
     ],
     "answer": 1,
     "explain": "Đưa ID/mật khẩu của người khác cho bên thứ ba là hành vi 助長 bị cấm (令和4年度春期 問78). Các hành vi còn lại hợp pháp; gửi email quảng cáo cho người đã đồng ý là đúng nguyên tắc オプトイン."
    },
    {
     "q": "講義で想定する通常の有期雇用の労働者派遣で、例外規定がない場合の説明として適切なものはどれか。",
     "choices": [
      "派遣先が事前面接で派遣労働者を特定する",
      "派遣元が派遣先での日々の業務を直接指揮する",
      "同一の組織単位での派遣期間は同一人につき原則3年までで、派遣先が業務を指揮命令する",
      "派遣先が派遣労働者と直接雇用契約を結ぶ"
     ],
     "answer": 2,
     "explain": "派遣先 chỉ huy công việc; cùng một đơn vị tổ chức tối đa 3 năm (令和6年度秋期 問79). 派遣先 bị cấm chọn người trước (phỏng vấn, CV); hợp đồng lao động là giữa người lao động và 派遣元."
    }
   ]
  },
  {
   "idx": 93,
   "t": 8639,
   "title_ja": "新しいテーマ：生成AIと著作権、環境規制",
   "title_vi": "Chủ đề mới: AI tạo sinh và bản quyền, quy định môi trường (RoHS)",
   "body": "<p><b>AI tạo sinh và bản quyền</b> (令和7年度春期 問78): nếu sản phẩm do AI tạo ra <b>giống</b> (類似) một tác phẩm có sẵn <b>và</b> được xác nhận là <b>dựa vào</b> (依拠) tác phẩm đó, thì việc công bố nó <em>có thể</em> xâm phạm bản quyền. Hai điều kiện 類似性 và 依拠性 cũng chính là tiêu chí xâm phạm bản quyền thông thường, áp dụng cả cho AI. Ngược lại, phương án khẳng định tuyệt đối kiểu “đã dùng tác phẩm để học thì <b>いかなる場合も</b> (trong mọi trường hợp) đều là xâm phạm” là <b>sai</b>. Bổ sung: luật Nhật (著作権法 第30条の4) về nguyên tắc cho phép dùng tác phẩm cho mục đích phân tích thông tin như học máy, trừ trường hợp gây thiệt hại bất hợp lý cho chủ sở hữu quyền.</p><p><b>RoHS指令</b>: quy định của <b>EU</b> hạn chế sử dụng một số <b>chất độc hại</b> (chì, thủy ngân, cadimi…) trong thiết bị điện – điện tử — phải tuân thủ khi xuất khẩu linh kiện điện tử sang châu Âu (令和4年度春期 問80・令和7年度春期 問80, cùng một câu). Các phương án nhiễu mô tả quy định khác: tái chế (WEEE指令), nhiễu điện từ (EMC), hạn chế xuất khẩu vũ khí.</p><p><b>Đạo đức kỹ sư – 集団思考</b> (groupthink): một nhóm gắn kết chặt chẽ nhưng thiếu tư duy phản biện, đi đến đồng thuận phi lý (令和5年度春期 問80). Ví dụ: cả team đều thấy lịch release quá gấp nhưng không ai lên tiếng vì “mọi người đều đồng ý” — đó là dấu hiệu của 集団思考.</p><p>Mẹo chung cho các chủ đề mới: đề hay đặt bẫy bằng các từ tuyệt đối như 「必ず」「いかなる場合も」 — gặp chúng hãy nghi ngờ trước.</p>",
   "key": [
    "Sản phẩm của AI tạo sinh có <b>類似性</b> và <b>依拠性</b> với tác phẩm có sẵn thì công bố có thể xâm phạm bản quyền.",
    "Phương án “dùng để học thì <b>いかなる場合も</b> là xâm phạm” là sai vì khẳng định tuyệt đối.",
    "<b>RoHS指令</b> là quy định của EU hạn chế chất độc hại trong thiết bị điện – điện tử; tái chế, EMC, xuất khẩu vũ khí là các quy định khác.",
    "<b>集団思考</b> là hiện tượng nhóm gắn kết thiếu phản biện, đi đến đồng thuận phi lý."
   ],
   "terms": [
    [
     "生成AI",
     "せいせいエーアイ",
     "AI tạo sinh",
     "AI tạo ra văn bản, hình ảnh… mới từ dữ liệu đã học."
    ],
    [
     "依拠性",
     "いきょせい",
     "Tính dựa vào",
     "Sản phẩm được tạo ra dựa trên tác phẩm có sẵn; điều kiện xâm phạm cùng với 類似性."
    ],
    [
     "類似性",
     "るいじせい",
     "Tính tương tự",
     "Phần thể hiện giống với tác phẩm có sẵn."
    ],
    [
     "RoHS指令",
     "ローズしれい",
     "Chỉ thị RoHS",
     "EU hạn chế chất độc hại trong thiết bị điện – điện tử."
    ],
    [
     "集団思考",
     "しゅうだんしこう",
     "Tư duy nhóm (groupthink)",
     "Nhóm gắn kết thiếu phản biện, đi đến quyết định phi lý."
    ]
   ],
   "images": [
    {
     "src": "img/s0264.jpg",
     "caption": "Chủ đề mới: AI tạo sinh và bản quyền, RoHS指令, 集団思考 trong đạo đức kỹ sư."
    }
   ],
   "traps": [
    "“Dùng tác phẩm để học thì いかなる場合も là xâm phạm” — sai vì khẳng định tuyệt đối.",
    "Mô tả “quy định về tái chế thiết bị điện tử” hay “nhiễu điện từ” rồi gán tên RoHS — sai, RoHS là hạn chế chất độc hại."
   ],
   "example": {
    "q": "講義で扱った生成AIと著作権の関係について、適切な記述はどれか。<br>ア　著作物を学習に使えば全ての生成物が必ず侵害になる。<br>イ　AIの生成物には著作権侵害が一切生じない。<br>ウ　既存の著作物との類似性と依拠性が認められる場合、公開が侵害となる可能性がある。<br>エ　AIによる生成と明記すれば常に自由に公開できる。",
    "a": "<p><b>Đáp án: ウ</b>.</p><p>Tiêu chí xâm phạm vẫn là 類似性 + 依拠性, dù sản phẩm do người hay AI tạo ra → ウ. ア sai vì khẳng định tuyệt đối 「いかなる場合も」. イ sai: người dùng công bố sản phẩm vẫn có thể bị coi là xâm phạm. エ sai: ghi chú không loại trừ trách nhiệm xâm phạm.</p>"
   },
   "quiz": [
    {
     "q": "講義に登場するRoHS指令の説明はどれか。",
     "choices": [
      "電気・電子機器における鉛などの特定有害物質の使用を制限するEUの指令",
      "廃電気・電子機器の回収と再資源化に関する指令",
      "電子機器の電磁妨害だけを規制する指令",
      "武器転用のおそれのある物品の輸出を制限する規則"
     ],
     "answer": 0,
     "explain": "RoHS = hạn chế chất độc hại (令和4年度春期 問80・令和7年度春期 問80). Tái chế là WEEE; nhiễu điện từ là EMC; hạn chế xuất khẩu vũ khí thuộc các quy định quản lý xuất khẩu."
    },
    {
     "q": "結束の強い集団で批判的な検討が不足し、不合理な合意に至る現象はどれか。",
     "choices": [
      "ブレーンストーミング",
      "デルファイ法",
      "親和図法",
      "集団思考"
     ],
     "answer": 3,
     "explain": "集団思考 (groupthink) (令和5年度春期 問80). ブレーンストーミング là kỹ thuật phát ý tưởng không phê phán; デルファイ法 lặp lại khảo sát chuyên gia để hội tụ ý kiến; 親和図法 gom ý tưởng thành nhóm."
    }
   ]
  }
 ]
});
