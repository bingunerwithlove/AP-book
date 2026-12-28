const sections=[
 {
  "t": "Cách học từ 10 kỳ thi",
  "j": "科目A・科目B",
  "p": "Trong bài giảng, phần A yêu cầu chọn đáp án, phần B yêu cầu đọc tình huống rồi tự viết. Cùng một chủ đề, bạn có thể nhận ra tên một cơ chế nhưng vẫn chưa giải thích được vì sao nó xử lý được sự cố. Học xong mỗi bài, hãy đóng phần giải thích và thử nói lại một câu bắt đầu bằng “Vì…”.",
  "e": "Video tổng hợp 800 câu phần A và 110 bài phần B của 10 kỳ từ xuân 2021 đến thu 2025. Các con số và lịch phân bổ thời gian trong sách mô tả bộ đề này.",
  "a": 0,
  "b": 111,
  "orig": "オープニング"
 },
 {
  "t": "Nên bắt đầu từ đâu?",
  "j": "出題頻度",
  "p": "Mỗi cột trong hình là một kỳ thi. Theo thống kê của tác giả, mạch logic xuất hiện ở 8/10 kỳ, Agile, AI và tính độ sẵn sàng ở 7/10 kỳ. Màu đỏ cho biết chủ đề lặp lại ở ít nhất 6 kỳ. Tần suất giúp chọn bài ôn trước, không dự báo chắc chắn đề kế tiếp.",
  "e": "Nếu đã làm phần mềm, thử làm câu hỏi trước khi đọc. Với câu sai, ghi lại đúng chỗ nhầm, chẳng hạn “lấy tổng thời gian thay vì thời gian dịch vụ đã cam kết”. Hôm sau làm lại câu đó với số khác.",
  "a": 111,
  "b": 160,
  "orig": "毎回のように出るテーマ"
 },
 {
  "t": "Đổi hệ số bằng nhóm bốn bit",
  "j": "2進数・16進数",
  "p": "Hệ 16 có 16 ký hiệu từ 0 đến F. Bốn bit tạo đúng 16 tổ hợp nên mỗi chữ số hex khớp một nhóm bốn bit. Khi đọc thanh ghi hay mã màu, hãy tách từ phải sang trái, thêm số 0 ở đầu nếu thiếu.",
  "e": "C8₁₆ tách thành C = 1100 và 8 = 1000. Ghép lại được 11001000₂, tức 128 + 64 + 8 = 200. Cùng mẫu bit này trong kiểu có dấu 8 bit lại là 200 − 256 = −56.",
  "a": 160,
  "b": 256,
  "orig": "第1章 基礎理論とアルゴリズム｜数の表し方と論理演算"
 },
 {
  "t": "Dịch bit và lọc cờ quyền",
  "j": "シフト演算・論理積",
  "p": "Dịch trái k vị trí nhân số không dấu với 2ᵏ nếu không tràn. Muốn tính 10x, cộng kết quả dịch trái 3 và 1 vị trí. Trong thanh ghi cố định, bit vượt mép bị mất nên luôn xem đề cho bao nhiêu bit.",
  "e": "AND giữ các vị trí có mặt nạ bằng 1, OR bật cờ, XOR đảo cờ. Ví dụ 1011 AND 0110 = 0010. Bộ đếm 8 bit dùng (n + 1) AND 255 sẽ quay về 0 sau 255.",
  "a": 256,
  "b": 348,
  "orig": "シフト演算：左に1ビットずらすと2倍"
 },
 {
  "t": "Biểu diễn số âm bằng bù hai",
  "j": "2の補数",
  "p": "Viết trị tuyệt đối đủ số bit, đảo từng bit rồi cộng 1. Có thể kiểm tra ngược bằng cách cộng số dương và số âm, sau đó bỏ phần vượt độ rộng. Với 8 bit có dấu, miền giá trị là −128 đến 127.",
  "e": "20 = 00010100. Đảo thành 11101011, cộng 1 được 11101100. Giá trị không dấu là 236 nên trừ 256 ra −20. Chỉ đảo bit sẽ ra −21, lệch đúng một đơn vị.",
  "a": 348,
  "b": 430,
  "orig": "演習1"
 },
 {
  "t": "Rút gọn mạch biểu quyết",
  "j": "カルノー図",
  "p": "Ba dịch vụ A, B, C bỏ phiếu. Chỉ cần hai phiếu đồng ý thì cho qua. Liệt kê được bốn bộ đạt là 110, 101, 011 và 111. Trên bản đồ Karnaugh, xếp các cột theo mã Gray để hai ô kề chỉ khác một bit.",
  "e": "Ghép 110 với 111 thì C thay đổi mà kết quả giữ nguyên, còn A AND B. Ghép tương tự cho hai cặp khác. Công thức là AB OR AC OR BC. Ô 111 được dùng nhiều lần vì các nhóm có thể chồng nhau.",
  "a": 430,
  "b": 526,
  "orig": "カルノー図で論理式をまとめる"
 },
 {
  "t": "Lấy mẫu có hoàn lại không?",
  "j": "条件付き確率",
  "p": "Lô 100 linh kiện có 90 chiếc tốt. Lấy ba chiếc không hoàn lại và chỉ nhận lô khi cả ba đều tốt. Sau mỗi lần rút trúng hàng tốt, cả số chiếc tốt lẫn tổng số còn lại đều giảm.",
  "e": "P = 90/100 × 89/99 × 88/98 ≈ 72,65%. Dùng 0,9³ sẽ ngầm coi các lượt rút độc lập. Nếu hỏi có ít nhất một chiếc lỗi, lấy 1 trừ xác suất cả ba tốt.",
  "a": 526,
  "b": 630,
  "orig": "第1章 基礎理論とアルゴリズム｜確率・待ち行列・誤り検出"
 },
 {
  "t": "Vì sao máy chưa đầy tải mà vẫn chậm?",
  "j": "分散・待ち行列",
  "p": "Hai API có thể cùng trung bình 100 ms nhưng một API dao động từ 20 đến 180 ms. Phương sai lấy trung bình bình phương độ lệch, căn của nó là độ lệch chuẩn. Dao động khiến các yêu cầu vẫn có lúc dồn vào cùng một máy.",
  "e": "Với hàng đợi M/M/1 ổn định, tốc độ đến λ, thời gian phục vụ trung bình S, ta có ρ = λS < 1. Thời gian chờ trung bình Wq = S × ρ/(1 − ρ). Muốn tính thời gian trong hệ thống, cộng thêm S.",
  "a": 630,
  "b": 722,
  "orig": "平均・分散・正規分布"
 },
 {
  "t": "So sánh hai mức sử dụng",
  "j": "利用率",
  "p": "Giữ nguyên S và tăng mức sử dụng từ 25% lên 40%. Hãy tính riêng hệ số chờ của từng trường hợp rồi mới chia. Không thể suy thời gian chờ tăng cùng tỷ lệ với tải vì mẫu số cũng thay đổi.",
  "e": "Ở 25%, Wq = S/3. Ở 40%, Wq = 2S/3. Thời gian chờ tăng gấp đôi dù tải chỉ tăng 1,6 lần. Khi ρ = 50%, thời gian chờ bằng thời gian phục vụ.",
  "a": 722,
  "b": 831,
  "orig": "演習4"
 },
 {
  "t": "Dò lỗi bằng hàng và cột",
  "j": "水平垂直パリティ",
  "p": "Với parity chẵn, thêm bit để số bit 1 trên từng hàng và cột là chẵn. Một bit bị đảo khiến đúng một hàng và một cột sai. Giao điểm chỉ ra vị trí cần kiểm tra.",
  "e": "Nếu bốn góc của một hình chữ nhật cùng bị đảo thì mỗi hàng và cột liên quan thay đổi hai bit, phép kiểm tra có thể bỏ sót. CRC dùng phần dư phép chia đa thức để phát hiện nhiều mẫu lỗi truyền khác.",
  "a": 831,
  "b": 891,
  "orig": "水平垂直パリティで誤りの位置を突き止める"
 },
 {
  "t": "Nhận diện học quá khớp",
  "j": "過学習",
  "p": "Dùng thư có nhãn spam là học có giám sát. Gom nhóm khách chưa có nhãn là học không giám sát. Tác nhân thử hành động rồi nhận thưởng thuộc học tăng cường. Hãy xác định tín hiệu nào giúp mô hình học.",
  "e": "Nếu điểm tập huấn luyện tăng từ 95% lên 99% nhưng điểm kiểm định giảm từ 90% xuống 82%, mô hình có thể đang ghi nhớ nhiễu. Thử giảm độ phức tạp, thêm dữ liệu đa dạng hoặc dừng sớm.",
  "a": 891,
  "b": 971,
  "orig": "第1章 基礎理論とアルゴリズム｜AI・機械学習"
 },
 {
  "t": "Đọc đúng mẫu số khi đánh giá AI",
  "j": "交差検証・再現率",
  "p": "Trong kiểm định chéo 5 phần, huấn luyện trên 4 phần rồi đánh giá phần còn lại, xoay đủ 5 lượt. Giữ tập kiểm thử cuối độc lập. Nếu nhiều bản ghi thuộc một người, cần tránh để thông tin của họ lọt sang cả hai phía.",
  "e": "Có 20 thư spam, hệ thống gắn cờ 12 thư, trong đó 9 thư thật sự là spam. Precision = 9/12 = 75% trả lời “cảnh báo có đáng tin?”. Recall = 9/20 = 45% trả lời “bắt được bao nhiêu spam?”.",
  "a": 971,
  "b": 1108,
  "orig": "交差検証：データを入れ替えて評価する"
 },
 {
  "t": "Khi nào cần huấn luyện bổ sung?",
  "j": "生成AI・推論",
  "p": "Chỉnh chỉ dẫn trong prompt thay đổi đầu vào. Fine-tuning cập nhật trọng số qua các ví dụ huấn luyện. Khi ứng dụng dùng mô hình đã có để phân loại một bức ảnh trên điện thoại, đó là suy luận.",
  "e": "Với chatbot nội bộ trả lời sai hạn nghỉ phép, trước tiên hãy kiểm tra tài liệu gốc và đoạn được truy xuất. Một câu văn trôi chảy vẫn có thể chứa chi tiết do mô hình tự tạo.",
  "a": 1108,
  "b": 1145,
  "orig": "生成AI と、AIの活用の用語"
 },
 {
  "t": "Mô phỏng ngăn xếp và hàng đợi",
  "j": "スタック・キュー",
  "p": "Stack lấy phần tử vào sau cùng ra trước, giống lịch sử Undo. Queue lấy phần tử vào trước ra trước, phù hợp với hàng chờ xử lý. Ghi trạng thái sau mỗi lần thêm hoặc lấy để kiểm tra một thứ tự đầu ra.",
  "e": "Đưa A, B, C theo thứ tự vào một stack, được phép lấy ra giữa chừng. Muốn ra C trước phải đẩy cả ba vào. Khi đó B nằm trên A nên C, A, B là thứ tự bất khả thi.",
  "a": 1145,
  "b": 1234,
  "orig": "第1章 基礎理論とアルゴリズム｜データ構造とアルゴリズム"
 },
 {
  "t": "Cây tìm kiếm và thứ tự duyệt",
  "j": "二分探索木",
  "p": "Trong cây tìm kiếm nhị phân không trùng khóa, mọi khóa trái nhỏ hơn nút hiện tại, mọi khóa phải lớn hơn. Duyệt trái, gốc, phải sẽ cho dãy tăng dần. Cây AVL tự cân bằng để đường tìm kiếm không dài như danh sách.",
  "e": "Chèn 7, 3, 9, 5. Tìm 5 đi qua 7, rẽ trái tới 3 rồi sang phải. Heap chỉ ràng buộc cha với con, vì vậy không thể dùng quy tắc rẽ trái hay phải của cây tìm kiếm cho heap.",
  "a": 1234,
  "b": 1343,
  "orig": "木構造：2分探索木"
 },
 {
  "t": "Đếm số lần so sánh",
  "j": "計算量・整列",
  "p": "Tìm nhị phân đòi hỏi dữ liệu đã sắp xếp. Mỗi bước loại gần một nửa ứng viên. Với 1.000 phần tử, 2¹⁰ = 1.024 nên khoảng 10 lần so sánh là đủ, trong khi quét tuần tự có thể cần 1.000 lần.",
  "e": "Nhìn thao tác chủ đạo để nhận thuật toán sắp xếp. Bubble đổi hai phần tử kề nhau, selection chọn cực tiểu, insertion chèn vào phần đã xếp, merge chia rồi trộn. Merge sort có O(n log n) kể cả trường hợp xấu.",
  "a": 1343,
  "b": 1481,
  "orig": "探索と整列の計算量"
 },
 {
  "t": "Đệ quy và biểu thức hậu tố",
  "j": "再帰・逆ポーランド記法",
  "p": "Đệ quy phải có điểm dừng. Với giai thừa, 0! = 1 để 3! = 3 × 2 × 1 × 1. Với biểu thức hậu tố, gặp số thì đẩy vào stack, gặp toán tử thì lấy toán hạng phải ra trước.",
  "e": "A B C D − × + với A = 16, B = 8, C = 4, D = 2. Tính 4 − 2 = 2, rồi 8 × 2 = 16, cuối cùng 16 + 16 = 32. Đảo hai lần lấy ra sẽ làm sai phép trừ.",
  "a": 1481,
  "b": 1574,
  "orig": "再帰と逆ポーランド記法"
 },
 {
  "t": "Từ hỗn hợp lệnh đến MIPS",
  "j": "命令ミックス",
  "p": "Không thể suy hiệu năng chỉ từ xung nhịp. Khi biết thời gian mỗi loại lệnh và tần suất, lấy trung bình có trọng số để tìm thời gian một lệnh điển hình. Sau đó mới đổi sang số triệu lệnh mỗi giây.",
  "e": "Trong hình, 50% lệnh mất 10 ns, 25% mất 20 ns và 25% mất 40 ns. Trung bình là 20 ns. Một giây có 10⁹ ns, nên xử lý 50 triệu lệnh mỗi giây, tức 50 MIPS.",
  "a": 1574,
  "b": 1673,
  "orig": "第2章 コンピュータシステム｜CPUとメモリ"
 },
 {
  "t": "Đường ống lệnh và độ trễ",
  "j": "パイプライン",
  "p": "Giả sử mỗi công đoạn mất một chu kỳ, lệnh đầu đi qua k công đoạn. Khi đường ống đầy, mỗi chu kỳ hoàn tất thêm một lệnh. Với n lệnh và không có dừng, tổng là k + n − 1 chu kỳ.",
  "e": "Bốn công đoạn chạy 30 lệnh cần 33 chu kỳ. Phụ thuộc dữ liệu hoặc đoán sai nhánh có thể làm phát sinh chu kỳ chờ. Tăng thông lượng không đồng nghĩa lệnh đầu tiên kết thúc sớm hơn.",
  "a": 1673,
  "b": 1780,
  "orig": "パイプライン：命令を重ねて流す"
 },
 {
  "t": "Tính thời gian truy cập cache",
  "j": "実効アクセス時間",
  "p": "Chia hai trường hợp hit và miss. Nếu đề cho tổng thời gian hit là 10 ns và tổng thời gian miss là 60 ns thì trung bình bằng 10h + 60(1 − h). Nếu 60 ns chỉ là phần phạt thêm, phải cộng cả lần tra cache.",
  "e": "Với trung bình 15 ns, giải 60 − 50h = 15 được h = 0,9. Write-through ghi xuống bộ nhớ ngay, còn write-back hoãn ghi tới lúc cần đẩy dòng đã sửa ra.",
  "a": 1780,
  "b": 1889,
  "orig": "演習10"
 },
 {
  "t": "Qubit và phép đo",
  "j": "量子ビット",
  "p": "Bit cổ điển mang giá trị 0 hoặc 1. Qubit có thể ở trạng thái chồng chập. Khi đo theo cơ sở tính toán, mỗi lần chỉ nhận được 0 hoặc 1 với xác suất phụ thuộc trạng thái.",
  "e": "Chạy cùng một mạch nhiều lần mới quan sát được phân bố kết quả. Không thể đọc mọi khả năng cùng lúc sau một lần đo. Khi đề nói một thiết bị luôn nhanh hơn trong mọi tác vụ, cần xem lại phạm vi nhận định.",
  "a": 1889,
  "b": 1917,
  "orig": "量子コンピュータ"
 },
 {
  "t": "Tác vụ đang chạy hay đang đợi?",
  "j": "実行可能状態",
  "p": "Running đang giữ CPU. Ready có thể chạy ngay khi được cấp CPU. Waiting còn chờ một sự kiện như đọc xong ổ đĩa. Thu hồi CPU khi hết lát thời gian đưa tác vụ đang chạy về Ready.",
  "e": "Một truy vấn đang chờ I/O sẽ không chạy nhanh hơn chỉ vì tăng ưu tiên CPU. Khi I/O xong, tác vụ mới trở lại hàng Ready để bộ lập lịch lựa chọn.",
  "a": 1917,
  "b": 1997,
  "orig": "第2章 コンピュータシステム｜OSとソフトウェア"
 },
 {
  "t": "Lập lịch theo thứ tự đến",
  "j": "ターンアラウンドタイム",
  "p": "Với một CPU, xử lý lần lượt không ngắt, A đến lúc 0 chạy 5 giây, B đến lúc 2 chạy 5 giây, C đến lúc 3 chạy 3 giây. Vẽ trục A từ 0–5, B từ 5–10, C từ 10–13.",
  "e": "C hoàn tất lúc 13 nhưng đến lúc 3 nên turnaround là 10 giây. Trong đó C chờ 7 giây và chạy 3 giây. Giờ hoàn tất, thời gian chờ và turnaround là ba đại lượng riêng.",
  "a": 1997,
  "b": 2085,
  "orig": "演習11：ターンアラウンドタイム"
 },
 {
  "t": "Phá vòng chờ tài nguyên",
  "j": "デッドロック",
  "p": "Giao dịch A giữ khóa đơn hàng và đợi khóa kho. B giữ khóa kho và đợi khóa đơn hàng. Cả hai không thể đi tiếp để nhả khóa. Vẽ mũi tên từ tác vụ chờ sang tác vụ đang giữ sẽ thấy vòng khép kín.",
  "e": "Quy định mọi giao dịch đều khóa đơn hàng trước rồi mới khóa kho. Như vậy tác vụ bị chặn ở bước đầu chưa thể giữ khóa thứ hai. Cách này loại vòng chờ trong tình huống trên.",
  "a": 2085,
  "b": 2174,
  "orig": "デッドロック：お互いを待って止まる"
 },
 {
  "t": "LRU khác FIFO ở lần truy cập lại",
  "j": "ページ置換",
  "p": "LRU loại trang lâu nhất chưa được dùng. FIFO loại trang vào sớm nhất. Với ba khung trống và dãy 1, 2, 3, 1, 4, 2, 5, ba lượt đầu đều gây lỗi trang. Lần chạm lại trang 1 làm mới vị trí của nó trong LRU.",
  "e": "Khi nạp 4, loại 2. Nạp 2, loại 3. Nạp 5, loại 1. Tổng cộng 6 lỗi trang, còn 2, 4, 5. Ghi các trang theo thứ tự mới dùng để tính tiếp mà không phải đọc lại cả chuỗi.",
  "a": 2174,
  "b": 2257,
  "orig": "演習12：LRU でページを置き換える"
 },
 {
  "t": "Bộ nhớ và công cụ phần mềm",
  "j": "記憶管理・OSS",
  "p": "Phân mảnh ngoài xảy ra khi bộ nhớ trống bị chia nhỏ. Ví dụ ba khoảng 4 MB không đủ cho một yêu cầu 10 MB liên tục. Bộ gom rác lại giải quyết việc thu hồi đối tượng không còn được tham chiếu tới.",
  "e": "Khi đề đổi sang công cụ, hãy nhìn thứ được quản lý. Git lưu lịch sử phiên bản phân tán, Docker đóng gói môi trường chạy. Với phần mềm nguồn mở, quyền sửa và nghĩa vụ khi phân phối phụ thuộc giấy phép cụ thể.",
  "a": 2257,
  "b": 2324,
  "orig": "記憶管理とソフトウェアの用語"
 },
 {
  "t": "Tính độ sẵn sàng của hệ thống",
  "j": "稼働率",
  "p": "Một máy hoạt động trung bình MTBF giờ trước mỗi lần hỏng và cần MTTR giờ để sửa. Tỷ lệ sẵn sàng A = MTBF / (MTBF + MTTR). Nhân đôi cả hai số giữ nguyên tỷ lệ này.",
  "e": "Với hai máy độc lập cùng A = 0,9, nếu cần cả hai thì 0,9² = 81%. Nếu chỉ cần một máy và chuyển đổi hoàn hảo, chỉ ngừng khi cả hai hỏng, nên A = 1 − 0,1² = 99%. Nguồn điện chung có thể phá giả thiết độc lập.",
  "a": 2324,
  "b": 2481,
  "orig": "第2章 コンピュータシステム｜信頼性と性能"
 },
 {
  "t": "Dự phòng và dung lượng RAID",
  "j": "冗長化・RAID",
  "p": "Fault tolerance duy trì hoạt động khi có lỗi. Fail-safe đưa thiết bị về trạng thái an toàn, như dừng thang máy. Fail-soft giữ lại phần thiết yếu ở năng lực thấp hơn. Hãy hỏi điều gì xảy ra sau sự cố.",
  "e": "Có 6 ổ 8 TB nhưng dành 1 ổ hot spare. RAID 5 còn 5 ổ hoạt động, dung lượng hữu ích xấp xỉ (5 − 1) × 8 = 32 TB. RAID không thay thế bản sao lưu khi dữ liệu bị xóa nhầm.",
  "a": 2481,
  "b": 2558,
  "orig": "信頼性設計の5つの言葉"
 },
 {
  "t": "Giới hạn của việc thêm máy",
  "j": "並列化・高速化率",
  "p": "Scale-up tăng năng lực một máy. Scale-out thêm máy. Cả hai đều có thể bị giới hạn bởi phần bắt buộc chạy tuần tự. Với tỷ lệ song song p và n bộ xử lý, tốc độ tăng lý tưởng bằng 1 / ((1 − p) + p/n).",
  "e": "Nếu p = 90% và n = 10 thì thời gian còn 0,1 + 0,09 = 0,19 lần, nhanh khoảng 5,26 lần. Dù tăng số máy vô hạn, phần tuần tự 10% vẫn giới hạn mức tăng ở 10 lần.",
  "a": 2558,
  "b": 2645,
  "orig": "性能を上げる方法と、性能の計算"
 },
 {
  "t": "Máy ảo, container và nút thắt",
  "j": "仮想化",
  "p": "Máy ảo có hệ điều hành khách riêng. Container cô lập tiến trình nhưng thường dùng chung nhân hệ điều hành máy chủ. Khi chọn cách mở rộng, hãy đo giới hạn của từng tài nguyên trước.",
  "e": "Máy chạy 100 triệu lệnh mỗi giây, mỗi yêu cầu cần một triệu lệnh nên CPU chịu được 100 yêu cầu/giây. Mạng 80 Mbit/s gửi 200.000 byte mỗi lượt chỉ chịu 50. Trần chung là giá trị nhỏ hơn.",
  "a": 2645,
  "b": 2767,
  "orig": "仮想化・クラウドの基盤技術"
 },
 {
  "t": "Đọc sơ đồ mạch logic",
  "j": "半加算器",
  "p": "Với hai đầu vào A và B, viết bốn hàng 00, 01, 10, 11 rồi tính từng cổng từ trái sang phải. Dấu tròn ở đầu ra là phép đảo. Cổng XOR cho 1 khi hai đầu vào khác nhau.",
  "e": "Bộ cộng bán phần tính bit tổng bằng XOR và bit nhớ bằng AND. Khi cộng 1 + 1, tổng ở vị trí hiện tại là 0 và nhớ 1 sang vị trí cao hơn, khớp số nhị phân 10.",
  "a": 2767,
  "b": 2881,
  "orig": "第2章 コンピュータシステム｜ハードウェアとマルチメディア"
 },
 {
  "t": "Từ tín hiệu vật lý đến hành động",
  "j": "センサー・アクチュエーター",
  "p": "Cảm biến biến đổi đại lượng vật lý thành tín hiệu đo. Bộ chấp hành nhận lệnh điều khiển để tác động trở lại môi trường. Trong máy lạnh, đầu đo nhiệt là cảm biến, mô-tơ đóng mở cánh gió là bộ chấp hành.",
  "e": "Bộ đếm lấy xung 16 MHz chia 32, còn 0,5 MHz. Mỗi nhịp là 2 µs nên 150 nhịp mất 300 µs. Luôn đảo tần số thành chu kỳ trước khi nhân số lần đếm.",
  "a": 2881,
  "b": 2987,
  "orig": "電子部品・センサー・アクチュエーター"
 },
 {
  "t": "Tính dung lượng âm thanh và ảnh",
  "j": "標本化・量子化",
  "p": "Với PCM chưa nén, nhân số mẫu mỗi giây với số bit mỗi mẫu, số kênh và thời lượng. Chia 8 nếu đề hỏi byte. 40 kHz × 16 bit × 1 kênh × 1 giây = 640.000 bit = 80.000 byte.",
  "e": "Video thô 800 × 600, 24 bit mỗi điểm và 30 khung/giây cần 345,6 Mbit/s. Đó là dữ liệu trước nén, chưa tính thông tin đóng gói.",
  "a": 2987,
  "b": 3082,
  "orig": "音と画像のデータ量"
 },
 {
  "t": "Đánh giá giao diện bằng quan sát",
  "j": "思考発話法",
  "p": "Trong kiểm thử nói thành lời, người dùng vừa thao tác vừa nói họ đang nghĩ gì. Đánh giá heuristic lại do chuyên gia rà giao diện theo các nguyên tắc sử dụng. Hãy xác định ai tham gia và bằng chứng thu được.",
  "e": "Người dùng nói “tôi tưởng mục này chỉ lưu nháp” khi bấm gửi. Đây là dấu hiệu nhãn nút gây hiểu sai. Thử đổi thành “Gửi cho khách” rồi quan sát một lượt sử dụng mới.",
  "a": 3082,
  "b": 3114,
  "orig": "UI とマルチメディアの用語"
 },
 {
  "t": "Khóa nào định danh một bản ghi?",
  "j": "主キー・外部キー",
  "p": "Khóa ứng viên là tập cột tối thiểu xác định duy nhất một hàng. Chọn một khóa ứng viên làm khóa chính. Khóa ngoại trỏ tới một khóa duy nhất ở bảng được tham chiếu để ngăn liên kết tới bản ghi không tồn tại.",
  "e": "Hai dòng có thể cùng mã đơn nhưng khác số dòng. Trong bảng chi tiết, cặp (mã đơn, số dòng) là khóa. Mã sản phẩm lặp được vì cùng sản phẩm có thể được đặt nhiều lần.",
  "a": 3114,
  "b": 3189,
  "orig": "第3章 データベース｜関係モデルと正規化"
 },
 {
  "t": "Tách bảng để tránh sửa sót",
  "j": "正規化",
  "p": "1NF yêu cầu giá trị nguyên tử. 2NF loại phụ thuộc của thuộc tính không khóa vào một phần khóa ứng viên. 3NF xử lý phụ thuộc bắc cầu qua thuộc tính không khóa. Hãy viết “biết X thì biết chắc Y” trước khi tách bảng.",
  "e": "Trong chi tiết đơn, cặp (đơn, dòng) xác định mã hàng, mã hàng lại xác định tên. Tách tên sang SảnPhẩm(mã, tên). Đổi tên một lần sẽ không để lại các tên cũ trên hàng loạt dòng.",
  "a": 3189,
  "b": 3293,
  "orig": "正規化の3段階"
 },
 {
  "t": "Đọc quan hệ theo cả hai chiều",
  "j": "多重度・E-R図",
  "p": "Một đơn thuộc đúng một khách, một khách có thể chưa đặt đơn nào hoặc có nhiều đơn. Đọc chữ “có thể” để xác định số tối thiểu bằng 0. Đọc chữ “nhiều” để xác định giới hạn trên.",
  "e": "Đơn và sản phẩm là nhiều–nhiều. Tạo bảng chi tiết nối chúng, đặt số lượng trên dòng chi tiết vì số lượng phụ thuộc vào lần đặt hàng, không phải thuộc tính cố định của sản phẩm.",
  "a": 3293,
  "b": 3409,
  "orig": "E-R図と多重度"
 },
 {
  "t": "JOIN có làm mất bản ghi không?",
  "j": "外部結合",
  "p": "Trong ví dụ có nhân viên S4 chưa có mã phòng. INNER JOIN với bảng phòng ban sẽ bỏ S4. LEFT JOIN lấy nhân viên làm bảng trái sẽ giữ S4 và điền NULL vào cột phía phòng.",
  "e": "Muốn tìm phòng chưa có nhân viên, bắt đầu từ bảng phòng, LEFT JOIN nhân viên rồi lọc WHERE nhân_viên.id IS NULL. Chọn cột khóa không thể NULL để tránh nhầm với dữ liệu bị thiếu.",
  "a": 3409,
  "b": 3492,
  "orig": "第3章 データベース｜SQL"
 },
 {
  "t": "Lọc dòng, gom nhóm rồi lọc nhóm",
  "j": "集約・HAVING",
  "p": "WHERE xét từng hàng trước khi gom. GROUP BY tạo nhóm. HAVING kiểm tra kết quả tổng hợp. Trong ví dụ, D1 có lương 30 và 25, D2 chỉ có 40, một người chưa thuộc phòng.",
  "e": "SELECT dept, MAX(salary) FROM staff WHERE dept IS NOT NULL GROUP BY dept HAVING COUNT(*) >= 2",
  "a": 3492,
  "b": 3568,
  "orig": "集計：GROUP BY と HAVING"
 },
 {
  "t": "COUNT với giá trị NULL",
  "j": "集計関数",
  "p": "COUNT(*) đếm dòng. COUNT(dept) chỉ đếm giá trị không NULL. Với D1, D1, D2, NULL, kết quả tương ứng là 4 và 3. COUNT(DISTINCT dept) còn 2 sau khi bỏ trùng.",
  "e": "Truy vấn ở mục trước chỉ trả về D1 và 30 vì nhóm D1 có hai người. Nếu tìm nhân viên có lương trên mức bình quân toàn công ty, tính (30 + 25 + 40 + 28)/4 = 30,75. Chỉ mức 40 thỏa.",
  "a": 3568,
  "b": 3680,
  "orig": "演習19"
 },
 {
  "t": "Xếp hạng mà vẫn giữ từng hàng",
  "j": "ウィンドウ関数",
  "p": "GROUP BY trả một dòng cho mỗi nhóm. Hàm cửa sổ tính trên nhóm nhưng gắn kết quả vào từng hàng. Khi báo cáo phải giữ tên từng người cùng thứ hạng trong phòng, chọn hàm cửa sổ.",
  "e": "RANK() OVER (PARTITION BY dept ORDER BY salary DESC) xếp lại từ đầu ở mỗi phòng. Ba mức 40, 40, 30 có hạng 1, 1, 3. DENSE_RANK cho 1, 1, 2.",
  "a": 3680,
  "b": 3719,
  "orig": "ウィンドウ関数と OLAP"
 },
 {
  "t": "Chuyển khoản và bốn tính chất ACID",
  "j": "トランザクション",
  "p": "Trừ tiền A và cộng tiền B cùng một giao dịch. Atomicity giúp cả hai cùng thành công hoặc cùng bị hủy. Consistency giữ ràng buộc nghiệp vụ. Isolation kiểm soát điều giao dịch khác nhìn thấy. Durability giữ kết quả đã xác nhận sau sự cố.",
  "e": "Khi hai giao dịch cùng cập nhật số dư, khóa ghi giúp ngăn cập nhật xung đột. MVCC có thể cho người đọc xem phiên bản nhất quán cũ trong khi bản mới được ghi. Mức cô lập quyết định chi tiết.",
  "a": 3719,
  "b": 3828,
  "orig": "第3章 データベース｜トランザクションと障害回復"
 },
 {
  "t": "Đọc biểu đồ phục hồi sau lỗi",
  "j": "ロールバック・ロールフォワード",
  "p": "Kẻ một đường tại lúc xảy ra sự cố. Trước hết xét giao dịch đã commit chưa. Trong mô hình nhật ký của bài, thay đổi chưa commit cần hoàn tác nếu đã ghi ra đĩa. Giao dịch đã commit nhưng dữ liệu chưa bền cần làm lại từ log.",
  "e": "Ở mô hình checkpoint đã ghi đầy đủ dữ liệu trong hình, T1 hoàn tất trước mốc nên bỏ qua. T2 và T3 cần REDO. T4 và T5 chưa commit nên xét UNDO. Hệ quản trị thực tế có thể dùng checkpoint khác.",
  "a": 3828,
  "b": 3940,
  "orig": "障害回復の2つの操作"
 },
 {
  "t": "Chọn mô hình lưu theo kiểu truy vấn",
  "j": "結果整合性",
  "p": "Đọc phiên bằng ID phù hợp kho khóa–giá trị. Hồ sơ nhiều trường lồng nhau có thể dùng tài liệu. Quan hệ nhiều bước như bạn của bạn phù hợp đồ thị. Chọn theo cách truy cập phổ biến nhất.",
  "e": "Một lượt thích mới có thể xuất hiện trễ trên bản sao rồi hội tụ. Với giữ chỗ cuối cùng, hai người cùng nhận xác nhận là lỗi nghiệp vụ. Hãy nêu rõ phần nào chấp nhận dữ liệu cũ và phần nào cần kiểm soát nhất quán.",
  "a": 3940,
  "b": 4018,
  "orig": "NoSQL と BASE 特性"
 },
 {
  "t": "Theo dấu một gói tin qua các tầng",
  "j": "階層モデル",
  "p": "HTTP diễn đạt yêu cầu ứng dụng. TCP phân biệt kết nối bằng địa chỉ và cổng. IP định tuyến qua các mạng. Ethernet dùng MAC để chuyển khung ở chặng cục bộ. Mỗi lớp bổ sung thông tin mà lớp dưới cần vận chuyển.",
  "e": "Gửi tới máy khác mạng, máy nguồn thường dùng MAC của gateway làm đích khung đầu. IP đích vẫn là máy ở xa nếu chưa xét NAT. Switch học MAC, router chọn đường theo IP.",
  "a": 4018,
  "b": 4106,
  "orig": "第4章 ネットワーク｜階層モデルとIPアドレス"
 },
 {
  "t": "Tính subnet không cần viết đủ 32 bit",
  "j": "サブネットマスク",
  "p": "Với IPv4 /28, còn 4 bit cho host. Mỗi khối có 16 địa chỉ. 192.168.30.32/28 trải từ .32 tới .47. Trừ địa chỉ mạng và broadcast, còn 14 host từ .33 tới .46 trong subnet thông thường.",
  "e": "Với 10.16.32.64/26, khối có 64 địa chỉ và host cuối là .126. Đếm lùi đến host thứ 10 phải trừ 9 nên được .117. Quy tắc trừ hai không áp dụng nguyên xi cho /31 và /32.",
  "a": 4106,
  "b": 4240,
  "orig": "サブネットの計算手順"
 },
 {
  "t": "NAT, NAPT và tiền tố dài nhất",
  "j": "アドレス変換",
  "p": "Các dải riêng là 10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16. NAT chuyển địa chỉ. NAPT dùng thêm cổng để nhiều máy nội bộ cùng dùng một IP công cộng.",
  "e": "Khi cả 10.0.0.0/8 và 10.1.0.0/16 cùng khớp 10.1.2.3, router chọn /16 vì cụ thể hơn. Tuyến mặc định /0 dùng khi không có tiền tố khớp dài hơn.",
  "a": 4240,
  "b": 4345,
  "orig": "アドレスの種類と、アドレス変換"
 },
 {
  "t": "Ghép giao thức với yêu cầu truyền",
  "j": "TCP・UDP",
  "p": "TCP cung cấp luồng byte có thứ tự và truyền lại khi cần. UDP gửi datagram, ứng dụng tự quyết định cách xử lý mất gói. Cuộc gọi trực tiếp có thể ưu tiên phát đúng lúc hơn đợi một âm tiết đến quá muộn.",
  "e": "Cổng cho biết dịch vụ ở đầu nhận. HTTPS thường dùng 443, DNS 53, SMTP chuyển thư giữa máy chủ dùng 25. Tên giao thức ứng dụng và giao thức vận chuyển là hai thông tin khác nhau.",
  "a": 4345,
  "b": 4422,
  "orig": "第4章 ネットワーク｜プロトコルと通信の計算"
 },
 {
  "t": "DNS, ARP và địa chỉ được hỏi",
  "j": "名前解決",
  "p": "DNS trả lời tên miền trỏ đi đâu. Bản ghi A cho IPv4, AAAA cho IPv6, MX chỉ máy nhận thư, CNAME chỉ bí danh. ARP tìm MAC từ IPv4 trên cùng liên kết. DHCP cấp cấu hình mạng.",
  "e": "Mở trang ở mạng khác, máy cần tìm IP của trang qua DNS rồi xác định MAC của gateway qua ARP nếu chưa có cache. Reverse proxy đứng trước máy chủ để nhận yêu cầu thay cho chúng.",
  "a": 4422,
  "b": 4534,
  "orig": "IP を支えるプロトコル"
 },
 {
  "t": "Đổi băng thông thành thời gian",
  "j": "伝送効率",
  "p": "Tốc độ hữu ích bằng tốc độ danh nghĩa nhân hiệu suất. Khi đề cho kích thước bằng byte và đường truyền bằng bit/giây, nhớ nhân 8. Với Wi-Fi, nhiễu và tranh chấp kênh cũng làm tốc độ hữu ích thấp hơn danh nghĩa.",
  "e": "Gửi 1.000 thông điệp, mỗi thông điệp 1.000 byte, cần 8 triệu bit. Đường 100 Mbit/s hiệu suất 50% còn 50 Mbit/s. Chia hai số được 0,16 giây nếu bỏ qua trễ khác.",
  "a": 4534,
  "b": 4668,
  "orig": "無線LAN と IoT の通信"
 },
 {
  "t": "Phần dữ liệu hữu ích trong một gói",
  "j": "MTU・ヘッダー",
  "p": "MTU 1.500 byte ở đây là giới hạn của gói IP. Với tiêu đề IPv4 và TCP mỗi loại 20 byte, mỗi đoạn TCP mang tối đa 1.460 byte dữ liệu khi không có tùy chọn.",
  "e": "Gửi 2.000 byte ứng dụng cần hai đoạn. Đoạn sau còn 540 byte dữ liệu, cả gói IP là 580 byte. Không trừ thêm header Ethernet vì đề đang giới hạn ở tầng IP.",
  "a": 4668,
  "b": 4734,
  "orig": "演習23：パケットの分割"
 },
 {
  "t": "Xác định tài sản bị ảnh hưởng",
  "j": "機密性・完全性・可用性",
  "p": "Bảng lương bị đọc trái phép là mất bí mật. Số tiền bị sửa là mất toàn vẹn. Nhân viên không thể mở hệ thống đúng lúc là mất tính sẵn sàng. Một sự cố có thể ảnh hưởng nhiều thuộc tính cùng lúc.",
  "e": "Chọn biện pháp theo thiệt hại. Giới hạn quyền đọc giúp giữ bí mật, đối soát giúp phát hiện sai số, dự phòng giúp duy trì dịch vụ. Trước khi chọn đáp án, gạch chân động từ mô tả hậu quả.",
  "a": 4734,
  "b": 4834,
  "orig": "第5章 情報セキュリティ｜守るものと、攻撃の手口"
 },
 {
  "t": "Đặt biện pháp bảo vệ đúng chỗ",
  "j": "Webアプリケーション対策",
  "p": "Xác định nơi dữ liệu được diễn giải. Truy vấn SQL cần tham số hóa để tách dữ liệu khỏi cú pháp. Văn bản người dùng hiển thị trên web cần mã hóa đầu ra theo ngữ cảnh để trình duyệt không coi dữ liệu là mã.",
  "e": "Với thao tác thay đổi trạng thái dựa vào cookie, xác minh yêu cầu bằng cơ chế chống CSRF phù hợp. Kiểm tra quyền trên máy chủ vẫn cần thiết dù giao diện đã ẩn nút.",
  "a": 4834,
  "b": 4933,
  "orig": "Web アプリケーションへの攻撃"
 },
 {
  "t": "Bảo vệ tài khoản khi mật khẩu bị lộ",
  "j": "多要素認証",
  "p": "Nếu cặp tài khoản và mật khẩu đã lộ ở dịch vụ khác, mật khẩu dùng lại tạo rủi ro cho hệ thống của bạn. Giới hạn số lần sai chỉ xử lý được một phần vì thông tin hợp lệ có thể đúng ngay lần đầu.",
  "e": "Khuyến khích mật khẩu riêng cho từng dịch vụ, xác thực đa yếu tố và thông báo đăng nhập bất thường. Hai mật khẩu đều là thứ người dùng biết nên chưa tạo ra hai loại yếu tố độc lập.",
  "a": 4933,
  "b": 5016,
  "orig": "パスワードを狙う攻撃"
 },
 {
  "t": "Giữ đường phục hồi khi có mã độc",
  "j": "ランサムウェア",
  "p": "Khi dữ liệu bị mã hóa trái phép, bản sao trên thư mục dùng chung có cùng quyền ghi cũng có thể bị ảnh hưởng. Lập danh sách những bản sao vẫn an toàn ngay cả khi tài khoản vận hành gặp sự cố.",
  "e": "Tách quyền quản lý bản sao, giữ phiên bản ngoại tuyến hoặc bất biến và thử khôi phục định kỳ. Báo cáo sao lưu thành công chưa chứng minh có thể phục hồi dịch vụ đúng hạn.",
  "a": 5016,
  "b": 5055,
  "orig": "攻撃の段階と、マルウェア"
 },
 {
  "t": "Ai gửi, ai nhận, ai xác minh?",
  "j": "暗号化・電子署名",
  "p": "A gửi dữ liệu bí mật cho B. Trong mô hình mã hóa khóa công khai, dùng khóa công khai của B để mã hóa cho B và B dùng khóa riêng để giải mã. Nếu A ký, A dùng khóa riêng của chính mình.",
  "e": "B xác minh chữ ký bằng khóa công khai đã được xác thực của A. Chữ ký hỗ trợ kiểm tra nguồn gốc và tính toàn vẹn, còn nội dung vẫn có thể đọc được nếu chưa mã hóa.",
  "a": 5055,
  "b": 5143,
  "orig": "第5章 情報セキュリティ｜暗号・署名・認証"
 },
 {
  "t": "Dấu vân tay dữ liệu và chứng thư",
  "j": "ハッシュ・電子証明書",
  "p": "Hàm băm tạo giá trị có độ dài cố định. So sánh tệp tải về với mã băm từ kênh đáng tin giúp phát hiện thay đổi. Nếu cả tệp lẫn mã đối chiếu đều đến từ nguồn không đáng tin, kết quả trùng chưa đủ chứng minh nguồn gốc.",
  "e": "Chứng thư liên kết danh tính với khóa công khai. Trình duyệt kiểm tra chuỗi tin cậy, tên miền và thời hạn. Với mật khẩu lưu trữ, dùng cơ chế băm mật khẩu chuyên dụng với salt riêng qua thư viện chuẩn.",
  "a": 5143,
  "b": 5259,
  "orig": "ハッシュ関数の性質"
 },
 {
  "t": "Đếm khóa theo cặp liên lạc",
  "j": "共通鍵",
  "p": "Nếu mỗi cặp người có đúng một khóa chung riêng biệt, 10 người có 10 × 9 cách chọn người gửi và người nhận. A–B và B–A dùng cùng khóa nên phải chia 2.",
  "e": "Kết quả là 45 khóa chung. Nếu mỗi người có một cặp công khai và riêng thì có 10 cặp, tức 20 khóa riêng lẻ. Đọc kỹ đề hỏi số cặp hay số khóa.",
  "a": 5259,
  "b": 5321,
  "orig": "演習25"
 },
 {
  "t": "Phân biệt bảo vệ biên và giám sát",
  "j": "ファイアウォール・SIEM",
  "p": "Firewall lọc theo quy tắc mạng. WAF hiểu yêu cầu HTTP. IDS phát hiện và cảnh báo, IPS có thể ngăn lưu lượng. SIEM tập hợp và liên hệ sự kiện từ nhiều hệ thống.",
  "e": "Muốn biết một tài khoản có hoạt động bất thường đồng thời ở VPN và ứng dụng, cần liên hệ nhật ký. Nếu yêu cầu đổi thành giới hạn cổng truy cập máy chủ, hãy chọn lớp lọc mạng.",
  "a": 5321,
  "b": 5411,
  "orig": "第5章 情報セキュリティ｜守る技術"
 },
 {
  "t": "Kiểm tra nguồn gửi thư",
  "j": "SPF・DKIM・DMARC",
  "p": "TLS bảo vệ kênh truyền. SPF kiểm tra máy gửi có được miền gửi liên quan cho phép hay không. DKIM kiểm tra chữ ký miền trên các phần đã ký của thư. DMARC xét sự khớp với miền From hiển thị và công bố chính sách xử lý.",
  "e": "Nếu đề nhấn mạnh so sánh IP máy gửi với thông tin công bố trong DNS, chọn SPF. Nếu nói về chữ ký đính kèm thư, chọn DKIM. Một thư qua kiểm tra miền vẫn có thể có nội dung không đáng tin.",
  "a": 5411,
  "b": 5493,
  "orig": "通信を暗号化する技術"
 },
 {
  "t": "Mỗi cơ chế bảo vệ một thuộc tính",
  "j": "DNSSEC・Secure属性",
  "p": "DNSSEC giúp xác thực nguồn và tính toàn vẹn của dữ liệu DNS đã ký. Nó không làm nội dung truy vấn trở nên bí mật. Khi gặp chữ “bảo vệ DNS”, hãy đọc tiếp xem đề đang hỏi tính chất nào.",
  "e": "Với web, cờ Secure hạn chế cookie chỉ gửi qua kênh an toàn như HTTPS. HttpOnly hạn chế JavaScript đọc cookie. Hai cờ giải quyết hai đường rủi ro riêng.",
  "a": 5493,
  "b": 5599,
  "orig": "DNS を守る技術"
 },
 {
  "t": "Từ cảnh báo đến danh sách cần xử lý",
  "j": "CSIRT・PSIRT・SBOM",
  "p": "CSIRT phối hợp ứng phó sự cố của tổ chức. PSIRT phụ trách bảo mật sản phẩm. CVE nhận diện một lỗ hổng cụ thể, CVSS mô tả mức nghiêm trọng kỹ thuật, CWE phân loại kiểu điểm yếu.",
  "e": "Khi thư viện có thông báo mới, tra SBOM để biết sản phẩm và phiên bản nào dùng thành phần đó. Sau đó đánh giá mức phơi nhiễm thực tế và lên kế hoạch cập nhật, thay vì chỉ nhìn điểm CVSS.",
  "a": 5599,
  "b": 5686,
  "orig": "第5章 情報セキュリティ｜組織の体制と、脆弱性情報"
 },
 {
  "t": "Kiểm soát quyền trong tổ chức",
  "j": "アクセス権の棚卸し",
  "p": "Quyền phù hợp lúc cấp có thể trở nên thừa sau khi nhân viên chuyển nhóm. Rà soát định kỳ cần đối chiếu quyền thực tế với vai trò hiện tại và người chịu trách nhiệm phê duyệt.",
  "e": "Ví dụ một kỹ sư chuyển sang hỗ trợ khách vẫn giữ quyền triển khai. Thu hồi quyền cũ, lưu dấu vết quyết định và hẹn kỳ rà soát tiếp. Chính sách chỉ có giá trị khi có người kiểm tra việc thực hiện.",
  "a": 5686,
  "b": 5808,
  "orig": "国のガイドラインと制度"
 },
 {
  "t": "Viết yêu cầu có thể kiểm thử",
  "j": "機能要件・非機能要件",
  "p": "“Người dùng có thể xuất hóa đơn” nêu chức năng. “95% yêu cầu xuất hóa đơn hoàn tất trong 2 giây ở tải 100 người dùng đồng thời” nêu chất lượng cần đạt. Cả hai đều cần điều kiện nghiệm thu.",
  "e": "Thay “giao diện dễ học” bằng “nhân viên mới có thể tạo đơn đầu tiên sau tối đa một giờ hướng dẫn”. Persona giúp nêu rõ người dùng mục tiêu để chọn nhiệm vụ và mức hỗ trợ phù hợp.",
  "a": 5808,
  "b": 5890,
  "orig": "第6章 システム開発技術｜要件定義と設計"
 },
 {
  "t": "Chọn sơ đồ UML theo câu hỏi",
  "j": "アクティビティ図・シーケンス図",
  "p": "Muốn biết ai gọi ai theo thời gian, dùng sequence diagram. Muốn thấy nhánh và công việc song song, dùng activity diagram. Muốn mô tả những gì một đơn hàng có thể trở thành, dùng state machine.",
  "e": "Với một cổng thanh toán chung, mỗi lớp con có thể triển khai pay() khác nhau. Gọi cùng thao tác trên các loại đối tượng và nhận hành vi phù hợp là đa hình. Chi tiết riêng được che sau giao diện.",
  "a": 5890,
  "b": 5990,
  "orig": "UML の図"
 },
 {
  "t": "Tìm trường hợp còn thiếu bằng bảng",
  "j": "決定表・状態遷移表",
  "p": "Ba điều kiện độc lập có hoặc không tạo 2³ = 8 tổ hợp. Mỗi cột của bảng quyết định là một tổ hợp và hành động tương ứng. Bảng chuyển trạng thái lại cần trạng thái hiện tại cùng sự kiện để xác định bước tiếp theo.",
  "e": "Khách thân thiết được 3%, đơn từ 100.000 yên được 3%, trả tiền mặt thêm 3%. Nếu cộng dồn, khách thân thiết trả tiền mặt cho đơn 50.000 yên hưởng 6%. Ma trận CRUD cho biết chức năng nào đọc hay thay đổi bảng nào.",
  "a": 5990,
  "b": 6075,
  "orig": "決定表・状態遷移表・CRUD"
 },
 {
  "t": "Chọn ca kiểm thử ở ranh giới",
  "j": "境界値分析・分岐網羅",
  "p": "Miền hợp lệ là số nguyên 1 đến 100. Thử 0, 1, 100 và 101 để bắt lỗi so sánh ở hai đầu. Cách này xuất phát từ đặc tả. Kiểm thử hộp trắng thì xem các nhánh thực sự được chạy trong mã.",
  "e": "Với hai điều kiện độc lập liên tiếp, bộ dữ liệu khiến cả hai cùng đúng và bộ khiến cả hai cùng sai có thể phủ đủ nhánh. Điều đó chưa kiểm tra mọi tổ hợp, ví dụ đúng rồi sai.",
  "a": 6075,
  "b": 6170,
  "orig": "第6章 システム開発技術｜テストと品質"
 },
 {
  "t": "Ước tính số lỗi còn sót",
  "j": "エラー埋込み法",
  "p": "Nhóm QA chủ động cài 48 lỗi đã biết vào bản thử nghiệm và tìm lại được 36 lỗi. Nếu lỗi thật có xác suất bị phát hiện tương tự thì tỷ lệ phát hiện ước tính là 36/48 = 75%.",
  "e": "Đã tìm 42 lỗi thật nên tổng ước tính 42/0,75 = 56. Còn 56 − 42 = 14 lỗi thật. Nếu lỗi cài sẵn dễ thấy hơn lỗi thật thì ước tính này có thể quá lạc quan.",
  "a": 6170,
  "b": 6266,
  "orig": "残っているバグを推定する"
 },
 {
  "t": "Review, bảo trì hay tái cấu trúc?",
  "j": "レビュー・保守",
  "p": "Walkthrough thường có tác giả dẫn cả nhóm đi qua sản phẩm. Inspection có vai trò và quy trình kiểm tra rõ. Sửa lỗi hiện có thuộc bảo trì sửa chữa, thích ứng với hệ điều hành mới thuộc bảo trì thích nghi.",
  "e": "Tách một hàm dài thành ba hàm nhỏ mà kết quả quan sát được giữ nguyên là refactoring. Nếu thêm quy tắc giảm giá, hành vi đã đổi nên cần kiểm thử yêu cầu mới.",
  "a": 6266,
  "b": 6324,
  "orig": "レビューと保守"
 },
 {
  "t": "Phân biệt hai cuộc họp cuối sprint",
  "j": "スクラム",
  "p": "Product Owner sắp ưu tiên công việc theo giá trị. Developers lên kế hoạch và tạo phần sản phẩm dùng được. Scrum Master hỗ trợ nhóm cải thiện cách làm và tháo gỡ trở ngại.",
  "e": "Sprint Review xem sản phẩm với bên liên quan để quyết định điều chỉnh tiếp theo. Retrospective xem cách nhóm làm việc. “Khách muốn lọc theo chi nhánh” thuộc Review. “Chờ review code quá lâu” thuộc Retrospective.",
  "a": 6324,
  "b": 6429,
  "orig": "第6章 システム開発技術｜アジャイル開発とDevOps"
 },
 {
  "t": "Thu nhỏ rủi ro mỗi lần phát hành",
  "j": "XP・DevOps",
  "p": "Trong TDD, viết một kiểm thử thất bại, viết đủ mã để nó qua rồi cải thiện cấu trúc. Lập trình cặp bổ sung phản hồi khi viết mã. CI tích hợp thường xuyên và chạy kiểm tra tự động để phát hiện sai lệch sớm.",
  "e": "Blue–green duy trì hai môi trường để chuyển lưu lượng sang phiên bản mới. Đổi lại cần thêm tài nguyên và kế hoạch tương thích dữ liệu, nhất là khi phải quay lại phiên bản cũ.",
  "a": 6429,
  "b": 6522,
  "orig": "XP（エクストリームプログラミング）"
 },
 {
  "t": "Từ phạm vi tới lịch thực hiện",
  "j": "WBS・作業パッケージ",
  "p": "Điều lệ dự án xác lập mục tiêu và quyền hạn. WBS phân rã phạm vi thành phần việc quản lý được. Gói công việc là cấp thấp nhất của WBS, sau đó nhóm mới xác định hoạt động, thời lượng và quan hệ phụ thuộc.",
  "e": "“Ra mắt tính năng thanh toán” có thể tách thành tích hợp, đối soát và nghiệm thu. WBS giúp thấy thiếu đầu việc. Muốn biết ngày sớm nhất có thể ra mắt, cần thêm sơ đồ phụ thuộc.",
  "a": 6522,
  "b": 6630,
  "orig": "第7章 マネジメント｜プロジェクトマネジメント"
 },
 {
  "t": "Đường găng qua điểm hội tụ",
  "j": "クリティカルパス",
  "p": "Tại điểm hội tụ phải lấy thời điểm đến muộn nhất. A mất 3 ngày. Sau A, B mất 5 ngày và C mất 2 ngày. D phải đợi cả B và C nên bắt đầu ngày thứ 8 tính từ mốc 0, kết thúc ở mốc 12. E chỉ đợi B nên chạy từ mốc 8 đến 11.",
  "e": "F đợi cả D và E rồi chạy thêm 2 ngày. Tổng thời gian là max(12, 11) + 2 = 14 ngày. Đường găng đi qua A, B, công việc giả 0 ngày, D và F. E có thể trễ 1 ngày còn C có thể trễ 3 ngày.",
  "a": 6630,
  "b": 6713,
  "orig": "演習29：クリティカルパス"
 },
 {
  "t": "Đọc sức khỏe dự án bằng EVM",
  "j": "出来高管理",
  "p": "PV là giá trị kế hoạch tới hôm nay, EV là giá trị theo ngân sách của phần đã xong, AC là tiền đã chi. So EV với PV để xét tiến độ, so EV với AC để xét chi phí. Cùng quy đổi về giá trị tiền để so sánh.",
  "e": "PV = 50, EV = 40, AC = 50. SPI = EV/PV = 0,8 và CPI = EV/AC = 0,8. Nếu hiệu suất chi phí giữ nguyên, ngân sách 100 dẫn tới EAC = 100/0,8 = 125. Thêm người để rút lịch là crashing, cho việc chạy chồng là fast tracking.",
  "a": 6713,
  "b": 6855,
  "orig": "スケジュールを短縮する方法"
 },
 {
  "t": "Kỳ vọng phải trừ chi phí đầu tư",
  "j": "期待金額価値",
  "p": "Nhân lợi ích mỗi kịch bản với xác suất của nó, cộng lại rồi trừ khoản đầu tư. Hai lựa chọn có thể khác nhau về lợi ích gộp nhưng gần nhau về giá trị ròng.",
  "e": "Phương án mới có 0,6 × 120 + 0,4 × 50 − 60 = 32. Phương án cải tiến có 0,6 × 55 + 0,4 × 35 − 20 = 27. Chênh 5 theo cùng đơn vị. Kỳ vọng cao hơn không bảo đảm mọi kết quả đều tốt hơn.",
  "a": 6855,
  "b": 6970,
  "orig": "リスクへの対応"
 },
 {
  "t": "Tính SLA theo đúng khung giờ",
  "j": "サービス提供時間",
  "p": "Incident management ưu tiên khôi phục dịch vụ. Problem management tìm và xử lý nguyên nhân để tránh tái diễn. Một lần khởi động lại có thể đóng sự cố trước khi nhóm hiểu nguyên nhân.",
  "e": "SLA áp dụng từ 7h đến 22h trong 20 ngày, tổng 300 giờ. Mục tiêu 99,5% cho phép dừng 1,5 giờ. Nếu thực tế 99,3%, đã dừng 2,1 giờ, vượt 36 phút.",
  "a": 6970,
  "b": 7116,
  "orig": "第7章 マネジメント｜サービスマネジメント"
 },
 {
  "t": "Ba câu hỏi khi khôi phục dịch vụ",
  "j": "RTO・RPO・RLO",
  "p": "RTO hỏi được phép ngừng bao lâu. RPO hỏi được mất bao nhiêu dữ liệu tính theo thời gian. RLO hỏi mức dịch vụ nào phải duy trì sau phục hồi. Ba mục tiêu dẫn tới ba quyết định thiết kế khác nhau.",
  "e": "Sự cố lúc 14h, RTO 2 giờ, RPO 15 phút, RLO 60%. Cần khôi phục trước hoặc đúng 16h, dữ liệu ít nhất tới 13h45 và phục vụ 60% năng lực quy định. Sao lưu tăng dần cần đủ chuỗi sau bản đầy đủ.",
  "a": 7116,
  "b": 7231,
  "orig": "事業継続：RTO・RPO・RLO"
 },
 {
  "t": "Ai vận hành sau khi lên cloud?",
  "j": "責任分界",
  "p": "Với IaaS, nhà cung cấp quản lý phần cứng và lớp ảo hóa, khách hàng thường quản trị hệ điều hành. Với PaaS, nền tảng lo thêm runtime. SaaS đưa cả ứng dụng tới người dùng.",
  "e": "Khi chuyển batch lên PaaS, đội dự án vẫn phải biết tác vụ đối soát có tạo đủ bản ghi không. Hệ điều hành hoạt động tốt không chứng minh số liệu nghiệp vụ đã đúng.",
  "a": 7231,
  "b": 7297,
  "orig": "可用性とファシリティの用語"
 },
 {
  "t": "Giữ tính độc lập của kiểm toán",
  "j": "システム監査",
  "p": "Kiểm toán viên lên kế hoạch, thu thập bằng chứng, đánh giá, báo cáo và theo dõi khắc phục. Bộ phận được kiểm toán chịu trách nhiệm thiết kế và thực hiện cải tiến.",
  "e": "Phát hiện quyền phê duyệt thanh toán cấp sai, kiểm toán viên có thể kiến nghị tách vai trò rồi kiểm tra lại. Nếu tự cấp lại quyền, họ sẽ phải đánh giá chính thay đổi của mình.",
  "a": 7297,
  "b": 7386,
  "orig": "第7章 マネジメント｜システム監査と内部統制"
 },
 {
  "t": "Theo một giao dịch từ đầu tới cuối",
  "j": "ウォークスルー法",
  "p": "Chọn một yêu cầu mua hàng, lần theo phiếu tạo, duyệt, nhận hàng và thanh toán. So khớp người thao tác, thời điểm và bằng chứng từng bước. Đây là walkthrough trong kiểm toán.",
  "e": "Quy tắc người lập không được tự duyệt là phân tách nhiệm vụ. Phỏng vấn cho biết quy trình dự kiến, còn nhật ký và phiếu thực tế giúp xác minh quy trình đã xảy ra.",
  "a": 7386,
  "b": 7523,
  "orig": "監査の技法"
 },
 {
  "t": "Chọn góc nhìn kiến trúc doanh nghiệp",
  "j": "EA・SOA",
  "p": "EA đặt nghiệp vụ, dữ liệu, ứng dụng và công nghệ cạnh nhau để tránh mỗi phòng tối ưu riêng. SOA tổ chức năng lực nghiệp vụ thành dịch vụ có giao diện mà nhiều hệ thống cùng dùng.",
  "e": "Ba phòng tự lưu ba hồ sơ khách khác nhau. Xây một dịch vụ khách hàng dùng chung là quyết định kiến trúc. Thiết kế lại quy trình tiếp nhận là BPR. Thuê ngoài vận hành quy trình là BPO.",
  "a": 7523,
  "b": 7625,
  "orig": "第8章 ストラテジ｜システム戦略と投資評価"
 },
 {
  "t": "Phân biệt thu thập thông tin và đề xuất",
  "j": "RFI・RFP",
  "p": "Khi chưa biết thị trường có giải pháp gì, gửi RFI để thu thập thông tin. Khi đã rõ yêu cầu, gửi RFP để nhà cung cấp đề xuất cách triển khai, giá và lịch.",
  "e": "So các đề xuất theo cùng kỳ đánh giá. ROI nhìn lợi ích so với đầu tư, thời gian hoàn vốn hỏi bao lâu thu hồi vốn, NPV đưa dòng tiền về hiện tại. IRR là tỷ lệ chiết khấu làm NPV bằng 0.",
  "a": 7625,
  "b": 7702,
  "orig": "調達と契約"
 },
 {
  "t": "Chiết khấu từng dòng tiền",
  "j": "正味現在価値",
  "p": "Đầu tư 100 hôm nay, nhận 40 cuối mỗi năm trong ba năm. Với tỷ lệ 5%, khoản nhận ở năm thứ hai phải chia 1,05 hai lần. Chỉ khoản chi ở thời điểm hiện tại giữ nguyên.",
  "e": "NPV = 40/1,05 + 40/1,05² + 40/1,05³ − 100 ≈ 8,93. Hoàn vốn đơn giản là 2,5 năm nếu giả định dòng tiền về đều trong năm. Nếu chỉ nhận cuối năm, vốn được thu hồi ở lần nhận thứ ba.",
  "a": 7702,
  "b": 7788,
  "orig": "演習35：正味現在価値"
 },
 {
  "t": "CRM, SCM và ERP giải quyết gì?",
  "j": "業務システム",
  "p": "CRM gom lịch sử tiếp xúc để chăm sóc từng khách. SCM phối hợp dòng hàng từ cung ứng đến phân phối. ERP tích hợp tài chính, nhân sự, sản xuất và các nguồn lực. SFA hỗ trợ hoạt động của lực lượng bán hàng.",
  "e": "Khách gọi tổng đài và muốn nhân viên biết lần khiếu nại trước, nghĩ đến CRM. Tối ưu lượng hàng giữa kho vùng và cửa hàng, nghĩ đến SCM. Gạch chân đối tượng đang cần quản lý.",
  "a": 7788,
  "b": 7814,
  "orig": "業務システムとソリューション"
 },
 {
  "t": "Đặt sản phẩm đúng ô chiến lược",
  "j": "PPM・成長マトリクス",
  "p": "PPM dùng tốc độ tăng trưởng thị trường và thị phần tương đối. Thị trường tăng nhanh, thị phần cao là ngôi sao, thị phần thấp là dấu hỏi. Thị trường tăng chậm, thị phần cao là bò sữa, thị phần thấp là nhóm Dogs (負け犬).",
  "e": "Ma trận Ansoff dùng hai trục khác là sản phẩm và thị trường mới hay cũ. Bán sản phẩm hiện tại sang vùng mới là phát triển thị trường. Bán nhiều hơn ở chính vùng hiện tại là thâm nhập thị trường.",
  "a": 7814,
  "b": 7911,
  "orig": "第8章 ストラテジ｜経営戦略とマーケティング"
 },
 {
  "t": "Từ năng lực đội ngũ tới doanh thu",
  "j": "バランススコアカード",
  "p": "Balanced Scorecard nối bốn góc nhìn. Đào tạo kỹ sư thuộc học hỏi, giảm thời gian xử lý thuộc quy trình, tăng hài lòng thuộc khách hàng, tăng lợi nhuận thuộc tài chính. Chọn chỉ số theo mắt xích cần đo.",
  "e": "Khi chuyển từ góc nhìn người bán sang người mua, giá niêm yết chỉ là một phần chi phí của khách. Cả thời gian chờ và công sức triển khai đều ảnh hưởng quyết định mua.",
  "a": 7911,
  "b": 8009,
  "orig": "バランススコアカードと競争の地位"
 },
 {
  "t": "Từ nguyên mẫu đến vận hành",
  "j": "技術経営・デジタルツイン",
  "p": "Một nguyên mẫu chạy được vẫn có thể thiếu vốn, thị trường hoặc năng lực đưa ra thương mại. “Thung lũng chết” trong bài chỉ khoảng cách từ phát triển công nghệ đến kinh doanh khả thi.",
  "e": "Nhà máy dùng dữ liệu máy thật để cập nhật mô hình số và mô phỏng thay đổi trước khi áp dụng. Đó là digital twin. Xử lý tín hiệu ngay gần cảm biến để phản ứng nhanh là edge computing.",
  "a": 8009,
  "b": 8077,
  "orig": "技術経営とイノベーション"
 },
 {
  "t": "Tính doanh thu hòa vốn",
  "j": "損益分岐点",
  "p": "Doanh thu trừ biến phí là phần còn lại để bù định phí và tạo lợi nhuận. Nếu biến phí chiếm 60% doanh thu, mỗi 100 đồng bán được chỉ còn 40 đồng để bù đắp định phí.",
  "e": "Với định phí 180, doanh thu hòa vốn = 180/(1 − 0,6) = 450. Kiểm tra ngược bằng 450 − 270 − 180 = 0. Chia cho tỷ lệ biến phí thay vì tỷ lệ còn lại sẽ cho kết quả sai.",
  "a": 8077,
  "b": 8198,
  "orig": "第8章 ストラテジ｜企業活動と会計"
 },
 {
  "t": "Phân biệt lợi nhuận và dòng tiền",
  "j": "財務諸表・減価償却",
  "p": "Bảng cân đối thể hiện tài sản và nguồn vốn tại một thời điểm. Báo cáo kết quả kinh doanh ghi doanh thu và chi phí trong kỳ. Báo cáo lưu chuyển tiền tệ theo dõi dòng tiền thực.",
  "e": "Máy giá 30, khấu hao đường thẳng 4 năm về 0 nên mỗi năm ghi 7,5. Sau hai năm giá trị còn 15. Bỏ máy không thu hồi tiền và tốn thêm 2 thì tổng tổn thất trong ví dụ là 17.",
  "a": 8198,
  "b": 8302,
  "orig": "財務諸表と指標"
 },
 {
  "t": "Chọn phương án sản xuất tối ưu",
  "j": "線形計画法",
  "p": "Cần tối đa hóa 3x + 2y với 2x + y ≤ 100, x + y ≤ 60 và x, y không âm. Vẽ miền khả thi. Với bài tuyến tính có miền đa giác bị chặn này, có thể tìm nghiệm tối ưu tại một đỉnh.",
  "e": "Hai đỉnh trên trục cho 150 và 120. Lấy hai phương trình biên trừ nhau được x = 40, y = 20. Giá trị 160 cao hơn cả hai. Chỉ sản xuất mặt hàng có lãi đơn vị cao nhất chưa chắc tốt nhất.",
  "a": 8302,
  "b": 8380,
  "orig": "演習37"
 },
 {
  "t": "Chọn biểu đồ theo điều muốn biết",
  "j": "パレート図・特性要因図",
  "p": "Biểu đồ Pareto xếp nhóm lỗi theo tần suất giảm dần và theo dõi tỷ lệ tích lũy để chọn ưu tiên. Sơ đồ xương cá sắp xếp các nguyên nhân giả định. Biểu đồ phân tán gợi ý quan hệ giữa hai biến.",
  "e": "Trong 100 ticket có 60 lỗi đăng nhập và 20 lỗi thanh toán. Hai nhóm chiếm 80% số lượng. Nếu một lỗi thanh toán gây thiệt hại lớn, hãy thử xếp lại theo giá trị thiệt hại.",
  "a": 8380,
  "b": 8448,
  "orig": "品質管理の道具"
 },
 {
  "t": "Đọc tình huống về quyền tác giả",
  "j": "著作権・職務著作",
  "p": "Ở dạng đề Nhật trong video, hãy tách ý tưởng thuật toán khỏi cách biểu đạt cụ thể trong mã. Sau đó xác định ai tạo ra chương trình, có thuộc nhiệm vụ của công ty và đề có nêu điều khoản chuyển giao hay không.",
  "e": "Ví dụ công ty A thuê B phát triển. Nếu đề giả định B đáp ứng điều kiện tác phẩm theo nhiệm vụ và không có chuyển giao, đáp án trong mô hình là B. Trả chi phí phát triển tự nó chưa cho biết ai nắm quyền.",
  "a": 8448,
  "b": 8563,
  "orig": "第8章 ストラテジ｜法務"
 },
 {
  "t": "Xác định ai chỉ đạo và dữ liệu nào được dùng",
  "j": "個人情報・労働者派遣",
  "p": "Khi đọc tình huống nhân sự trong đề, đánh dấu ai thuê lao động và ai trực tiếp giao việc. Bài giảng dùng quan hệ chỉ huy để phân biệt phái cử và nhận thầu. Với dữ liệu cá nhân, ghi rõ mục đích, phạm vi và người được truy cập.",
  "e": "Cùng làm ở trụ sở khách hàng chưa đủ để nhận diện mô hình. Đọc xem trưởng nhóm của bên cung ứng phân công hay phía khách trực tiếp ra chỉ thị. Đây là cách đọc giả định của bài thi.",
  "a": 8563,
  "b": 8639,
  "orig": "個人情報とサイバーの法律"
 },
 {
  "t": "Tránh kết luận tuyệt đối về AI",
  "j": "生成AI・著作権",
  "p": "Tách việc huấn luyện mô hình khỏi việc công bố một đầu ra cụ thể. Trong tình huống ôn tập, xem đầu ra có tương đồng với biểu đạt của tác phẩm đã có và có căn cứ cho thấy dựa trên tác phẩm ấy hay không.",
  "e": "Gặp từ “luôn luôn” trong đáp án, thử nêu trường hợp làm nhận định sai. Với chủ đề môi trường, RoHS trong hình gắn với hạn chế một số chất trong thiết bị điện, điện tử. Các mục này tóm tắt bài giảng, không dùng để quyết định pháp lý.",
  "a": 8639,
  "b": 8676,
  "orig": "新しいテーマ：生成AIと著作権、環境規制"
 },
 {
  "t": "Chọn bài bằng những gì bạn có thể trả lời",
  "j": "問題選択",
  "p": "Trong 997 ý đáp án mà tác giả phân loại, khoảng 49% là từ hoặc biểu thức ngắn và 23% là câu văn. Đừng bỏ ngay một bài chỉ vì đoạn dẫn dài. Xem trước dạng ô trống và dữ liệu được cung cấp.",
  "e": "Khi phân vân giữa SQL và quản lý, thử xác định ba ý có thể làm ngay ở mỗi bài. Một truy vấn quen tay có thể dễ kiểm chứng hơn một câu quản lý cần suy ra mục đích từ đoạn văn dài.",
  "a": 8676,
  "b": 8797,
  "orig": "第9章 午後の解き方｜問題の選び方と、答え方の型"
 },
 {
  "t": "Viết đúng điều câu hỏi đòi hỏi",
  "j": "理由・目的・懸念",
  "p": "Gặp 理由, diễn đạt nguyên nhân và kết bằng から. Với 目的, nêu kết quả mong muốn và kết bằng ため. Với 懸念, nêu hậu quả có thể xảy ra và dùng おそれ. Tìm từ khóa ngay trước và sau câu gạch chân.",
  "e": "Ví dụ hỏi vì sao thông báo lưu log có tác dụng răn đe. Viết “vì có log” mới lặp lại biện pháp. Cần nêu tác động lên người được thông báo, họ nhận ra hành vi sai có thể bị phát hiện.",
  "a": 8797,
  "b": 8920,
  "orig": "記述の型：理由・目的・懸念は「本文の言葉」で書く"
 },
 {
  "t": "Chia 150 phút cho năm bài",
  "j": "時間配分",
  "p": "Theo cách luyện của video, dành 3 phút đầu để chọn, 10 phút cuối để kiểm tra. Phần còn lại là 137 phút, xấp xỉ 27 phút mỗi bài. Làm 5 lượt 27 phút vẫn còn 2 phút đệm.",
  "e": "Đọc câu hỏi trước để biết cần tìm gì. Ưu tiên ký hiệu và ô ngắn có bằng chứng rõ. Nếu kẹt một ý hơn 5 phút, đánh dấu rồi sang ý sau vì các ý không phải lúc nào cũng phụ thuộc nhau.",
  "a": 8920,
  "b": 8953,
  "orig": "150分の時間配分"
 },
 {
  "t": "Đọc giả mã như một lần chạy thử",
  "j": "擬似言語",
  "p": "Đánh dấu phép gán, điều kiện dừng, chỉ số bắt đầu và cả hai đầu phạm vi lặp. Tạo bảng gồm vòng lặp, giá trị trước, điều kiện và giá trị sau. Tránh suy từ cú pháp ngôn ngữ bạn thường dùng.",
  "e": "Nếu đề viết “từ 1 đến n, kể cả n” thì có n lượt. Nếu biến là độ dài tiền tố nhưng mảng bắt đầu từ 0, phần tử cuối có chỉ số n − 1. Dùng thử n = 1 để phát hiện lệch chỉ số.",
  "a": 8953,
  "b": 9068,
  "orig": "第9章 午後の解き方｜分野ごとの型"
 },
 {
  "t": "Tìm bằng chứng theo từng lĩnh vực",
  "j": "組込み・監査",
  "p": "Bài nhúng thường ẩn điều kiện trong ngưỡng, khoảng lấy mẫu và trạng thái. Chuyển câu văn thành bảng sự kiện. Bài phát triển cần đối chiếu yêu cầu, màn hình và xử lý lỗi. Bài quản lý cần nối vấn đề với mục tiêu.",
  "e": "Trong kiểm toán, ghép “cần xác nhận gì” với “xem tài liệu nào”. Muốn chứng minh quyền được duyệt trước khi cấp, phải đối chiếu thời điểm phê duyệt với thời điểm thay đổi quyền trên nhật ký.",
  "a": 9068,
  "b": 9144,
  "orig": "問7〜問8：組込みと情報システム開発"
 },
 {
  "t": "Đề thu 2025, câu 1 về mạng công ty",
  "j": "令和7年度秋期・問1",
  "p": "Công ty Z và các công ty con dùng hệ thống chung qua VPN. Các hệ thống riêng do từng đơn vị quản lý. Dịch vụ được phát triển bên ngoài. Tách đề thành ba cột gồm tài sản, đơn vị phụ trách và ranh giới kết nối.",
  "e": "Khoanh vùng nơi thay đổi quản trị có ảnh hưởng toàn nhóm. Kết nối được bảo vệ trên đường truyền chưa nói gì về quyền của người dùng sau khi vào được mạng nội bộ.",
  "a": 9144,
  "b": 9240,
  "orig": "第10章 過去問の実況｜令和7年度秋期 午後 問1"
 },
 {
  "t": "Tìm giả định tin cậy bị bỏ sót",
  "j": "境界防御",
  "p": "Câu mô tả “bảo vệ lối vào, bên trong được tin cậy” tương ứng bảo vệ vành đai. Zero trust yêu cầu kiểm tra truy cập theo danh tính và ngữ cảnh, kể cả trong mạng nội bộ.",
  "e": "Đọc ô trống cùng động từ xung quanh. Quyền chỉ đủ để làm nhiệm vụ gợi nguyên tắc đặc quyền tối thiểu. Hệ thống nhạy cảm yêu cầu thêm yếu tố xác minh gợi xác thực đa yếu tố.",
  "a": 9240,
  "b": 9345,
  "orig": "設問1 a：境界防御"
 },
 {
  "t": "Tại sao cần danh mục thành phần?",
  "j": "SBOM・サプライチェーン",
  "p": "Đánh giá định kỳ cho biết kết quả ở thời điểm kiểm tra. Khi nhận cảnh báo mới về một thư viện, nhóm còn cần biết sản phẩm nào đang dùng nó, phiên bản nào và do ai cung cấp. SBOM hỗ trợ truy ngược danh sách này.",
  "e": "Nếu câu hỏi nhấn “toàn tập đoàn”, chọn biện pháp tạo quy tắc và luồng báo cáo chung. Để từng đơn vị tự quyết mà không có chuẩn phối hợp sẽ đi ngược mục tiêu ấy.",
  "a": 9345,
  "b": 9447,
  "orig": "本文④：対策9・10と、空欄 e"
 },
 {
  "t": "Viết lý do răn đe trong 30 ký tự",
  "j": "内部不正の抑止",
  "p": "Tình huống thông báo cho nhân viên biết truy cập Internet được ghi lại. Đề hỏi vì sao việc thông báo làm giảm hành vi sai. Từ quan trọng là 周知, tức làm cho mọi người biết.",
  "e": "インターネットへのアクセスを記録していることを従業員に周知する。周知が内部不正の抑止につながる理由を30字以内で述べよ。",
  "a": 9447,
  "b": 9576,
  "orig": "設問3(2)：内部不正の抑止（30字以内）"
 },
 {
  "t": "Đề thu 2025, câu 3 về dãy con chung",
  "j": "最長共通部分列",
  "p": "Một dãy con giữ nguyên thứ tự nhưng cho phép bỏ qua phần tử. Ví dụ AC là dãy con của ABC dù A và C không liền nhau. LCS tìm dãy dài nhất thỏa điều kiện này trong cả hai chuỗi.",
  "e": "Với ABCBDAB và BDCABA, BCBA cùng xuất hiện theo đúng thứ tự ở cả hai. Tìm được dãy dài 4 mới chứng minh đáp án ít nhất là 4. Điền bảng để chứng minh không có dãy dài hơn.",
  "a": 9576,
  "b": 9722,
  "orig": "第10章 過去問の実況｜令和7年度秋期 午後 問3"
 },
 {
  "t": "Điền bảng quy hoạch động",
  "j": "動的計画法",
  "p": "Gọi D[i,j] là độ dài LCS của i ký tự đầu chuỗi X và j ký tự đầu chuỗi Y. Nếu một bên rỗng, kết quả bằng 0. Khi hai ký tự cuối trùng, nối thêm chúng vào đáp án của hai tiền tố ngắn hơn.",
  "e": "Trùng ký tự thì lấy ô chéo trên trái cộng 1. Khác ký tự thì lấy số lớn hơn giữa ô trên và ô trái. Hãy mở bảng LCS và chọn một ô và giải thích bằng hai ký tự ở đầu hàng, đầu cột.",
  "a": 9722,
  "b": 9826,
  "orig": "設問2：表を埋める"
 },
 {
  "t": "Đổi giữa độ dài và chỉ số",
  "j": "配列の添字",
  "p": "Dòng i trong bảng mô tả i ký tự, còn mảng chuỗi đánh số từ 0. Vì vậy cần so X[i−1] với Y[j−1]. Đừng trừ 1 thêm lần nữa ở chỗ trả về độ dài cuối.",
  "e": "Ví dụ i = 3, j = 4 tương ứng C và A. Hai ký tự khác nhau nên D[3,4] = max(D[2,4], D[3,3]) = max(1,2) = 2. Bảng có thêm hàng và cột khởi tạo.",
  "a": 9826,
  "b": 9936,
  "orig": "設問3：プログラムの空欄"
 },
 {
  "t": "Tính chi phí từ số ô",
  "j": "時間計算量",
  "p": "Chuỗi dài s và t tạo s × t ô cần tính. Mỗi ô chỉ so sánh ký tự rồi lấy một giá trị hoặc cộng 1. Thời gian O(s × t), bộ nhớ của bảng đầy đủ O(s × t).",
  "e": "Với hai chuỗi ví dụ, cần 7 × 6 = 42 lần cập nhật và lưu 8 × 7 = 56 ô gồm biên. Nếu chỉ cần độ dài, có thể giữ hàng trước và hàng hiện tại. Muốn truy vết dãy cụ thể thì cần thêm thông tin.",
  "a": 9936,
  "b": 9974,
  "orig": "設問4：計算量"
 },
 {
  "t": "Thi thử A · Số có dấu và hàng đợi",
  "j": "模試・基礎理論",
  "p": "Đọc 11110110 dưới dạng số bù hai 8 bit. Bit đầu là 1 nên kết quả âm. Giá trị không dấu là 246. Trừ 256 thu được −10. Nếu chọn 246, bạn đã bỏ qua điều kiện có dấu.",
  "e": "Thử đổi sang bài hàng đợi. Khi tải tăng từ 50% lên 75% và thời gian phục vụ không đổi, hệ số chờ đổi từ 1 thành 3. Đáp án là gấp ba, dù tỷ lệ tải chỉ tăng 1,5 lần.",
  "a": 9974,
  "b": 10080,
  "orig": "第11章 オリジナル模試と一問一答｜午前形式の模試（テクノロジ）"
 },
 {
  "t": "Thi thử A · Chọn đúng công thức",
  "j": "模試・アルゴリズム",
  "p": "Với 1.000 phần tử đã sắp, tìm nhị phân cần tối đa khoảng 10 lần so sánh. Đường ống bốn tầng xử lý 30 lệnh liên tục cần 4 + 30 − 1 = 33 chu kỳ. Hai bài đều yêu cầu đếm số bước nhưng cơ chế khác nhau.",
  "e": "Ba máy độc lập độ sẵn sàng 0,9, chỉ cần một máy chạy. Xác suất cả ba ngừng là 0,1³. Lấy phần bù được 0,999. Nếu chọn 0,729, bạn đã giả định phải chạy cả ba.",
  "a": 10080,
  "b": 10182,
  "orig": "模試 問3（アルゴリズム）"
 },
 {
  "t": "Thi thử A · FIFO và phụ thuộc dữ liệu",
  "j": "模試・OS",
  "p": "Ba khung trống nhận 1, 2, 3, 4, 1, 2 theo FIFO. Sau ba lỗi đầu tiên, 4 đẩy 1 ra. Trang 1 quay lại đẩy 2 ra, trang 2 lại trở thành lỗi. Tổng cộng 6 lỗi.",
  "e": "Đổi sang chuẩn hóa, hãy kiểm tra thuộc tính nào quyết định thuộc tính khác. Nếu khóa quyết định mã phòng và mã phòng quyết định tên phòng, việc tách tên phòng xử lý phụ thuộc bắc cầu ở 3NF.",
  "a": 10182,
  "b": 10268,
  "orig": "模試 問6（OS）"
 },
 {
  "t": "Thi thử A · Mạng và đơn vị",
  "j": "模試・ネットワーク",
  "p": "172.16.5.130/25 có 7 bit host. Chia octet cuối thành hai khối 0–127 và 128–255. Số 130 ở khối sau nên địa chỉ mạng là 172.16.5.128.",
  "e": "Tệp 10 MB có 80 Mbit theo hệ thập phân. Đường 100 Mbit/s, hiệu suất 80%, cho tốc độ thực 80 Mbit/s. Chia ra đúng 1 giây. Đừng nhân hiệu suất vào dung lượng tệp.",
  "a": 10268,
  "b": 10348,
  "orig": "模試 問8（ネットワーク）"
 },
 {
  "t": "Thi thử A · Đọc điều kiện quyết định",
  "j": "模試・セキュリティ",
  "p": "A ký và B xác minh. Câu hỏi cần khóa công khai của A. Nếu máy chủ nhận thư đối chiếu IP máy gửi với thông tin cho phép công bố qua DNS, dấu hiệu này chỉ SPF.",
  "e": "Gặp bài ước tính lỗi, 75% lỗi cài sẵn được phát hiện và đã thấy 30 lỗi thật. Tổng thật ước tính 40. Nếu đề hỏi còn lại thì phải trừ 30 để ra 10.",
  "a": 10348,
  "b": 10455,
  "orig": "第11章 オリジナル模試と一問一答｜午前形式の模試（セキュリティ〜ストラテジ）"
 },
 {
  "t": "Thi thử A · Chi phí và giờ ngừng",
  "j": "模試・プロジェクト",
  "p": "Với PV = 100, EV = 90, AC = 120, chênh lệch tiến độ SV = EV − PV = −10 và chi phí CV = EV − AC = −30. Dự án vừa chậm vừa tốn hơn giá trị công việc hoàn thành.",
  "e": "Dịch vụ chạy 8h–20h, 25 ngày mỗi tháng. Khung cam kết là 12 × 25 = 300 giờ. Sẵn sàng 99% cho phép dừng 3 giờ. Đáp án 7,2 giờ thuộc giả định 24 giờ trong 30 ngày.",
  "a": 10455,
  "b": 10541,
  "orig": "模試 問13（プロジェクトマネジメント）"
 },
 {
  "t": "Thi thử A · Từ doanh thu tới thị phần",
  "j": "模試・企業活動",
  "p": "Định phí 240 và biến phí bằng 40% doanh thu. Phần đóng góp là 60%, doanh thu hòa vốn = 240/0,6 = 400. Kiểm tra lại 400 − 160 − 240 = 0.",
  "e": "Trong PPM, tăng trưởng cao nhưng thị phần tương đối thấp là dấu hỏi. Đừng gọi sản phẩm là ngôi sao chỉ vì thị trường tăng nhanh. Cần đọc đủ hai trục.",
  "a": 10541,
  "b": 10644,
  "orig": "模試 問15（企業活動）"
 },
 {
  "t": "Biến câu sai thành bài ôn",
  "j": "振り返り",
  "p": "Che lời giải rồi viết một dòng chỉ ra bước mình dừng quá sớm. Ví dụ “tìm được tổng số lỗi 40 rồi quên trừ số đã sửa”. Tách lỗi hiểu khái niệm khỏi lỗi tính và lỗi đọc đề.",
  "e": "Đổi một dữ kiện rồi tự tính. Nếu đã phát hiện 36 lỗi thật với tỷ lệ 75%, tổng là 48 và còn 12. Khi đổi số vẫn giải được, bạn đã nhớ quy trình.",
  "a": 10644,
  "b": 10663,
  "orig": "模試の振り返り"
 },
 {
  "t": "Thi thử B · Đăng nhập bất thường",
  "j": "リスクベース認証",
  "p": "X社では他社から漏えいした認証情報による不正ログインが発生した。同じIDで5回連続して失敗すると30分間ロックする。この対策だけでは防ぎにくい理由を30字以内で述べよ。",
  "e": "Gạch chân điều kiện kích hoạt biện pháp và đối chiếu với tình huống. Viết lý do bằng tiếng Nhật rồi mở phần đối chiếu bên dưới.",
  "a": 10663,
  "b": 10839,
  "orig": "第11章 オリジナル模試と一問一答｜午後形式の模試（問1型）"
 },
 {
  "t": "Tự gọi lại kiến thức kỹ thuật",
  "j": "一問一答・技術",
  "p": "Hãy trả lời thành tiếng trước khi đọc dòng tiếp. Tác vụ bị thu hồi CPU về đâu? Nên thống nhất điều gì để tránh vòng chờ khóa? Lọc nhóm bằng mệnh đề nào? Giao thức nào tìm MAC theo IPv4?",
  "e": "Lần lượt là Ready, thứ tự lấy khóa, HAVING và ARP. Với mỗi câu, nêu thêm một đáp án gần giống và lý do loại nó. Ví dụ WHERE lọc trước bước gom nhóm.",
  "a": 10839,
  "b": 10973,
  "orig": "第11章 オリジナル模試と一問一答｜一問一答30問"
 },
 {
  "t": "Tự gọi lại kiến thức quản lý",
  "j": "一問一答・管理",
  "p": "Cuộc họp nào nhìn lại quy trình sprint? Chỉ số nào lấy EV chia AC? Ai tìm nguyên nhân gốc của sự cố lặp lại? Chỉ số đầu tư nào chiết khấu dòng tiền tương lai rồi trừ vốn ban đầu?",
  "e": "Đáp án lần lượt là Retrospective, CPI, quản lý vấn đề và NPV. Nếu nhớ tên mà chưa tự nghĩ ra ví dụ, mở lại chương 6–8 rồi mô tả bằng một dự án bạn từng làm.",
  "a": 10973,
  "b": 11041,
  "orig": "一問一答 21〜30（開発・マネジメント・ストラテジ）"
 },
 {
  "t": "Nhận ra bẫy tráo khái niệm",
  "j": "用語のすり替え",
  "p": "Năm kiểu nhiễu trong bài là đổi tên gần nghĩa, đảo chiều hoặc chủ thể, khẳng định quá mức, gán sai vai trò và dừng tính giữa chừng. Hãy tìm từ nhỏ nhất khiến một đáp án sai.",
  "e": "Đề ghi PSIRT xử lý sự cố nội bộ chung. Đổi PSIRT thành CSIRT sẽ khớp vai trò trong ngữ cảnh này. Với câu chữ ký, chỉ cần đổi “người gửi” thành “người nhận” là đáp án đã khác.",
  "a": 11041,
  "b": 11126,
  "orig": "第12章 ひっかけ大全と150分の使い方｜ひっかけ大全"
 },
 {
  "t": "Kiểm tra phạm vi của phát biểu",
  "j": "言い過ぎ・役割",
  "p": "Từ “luôn luôn” hoặc “trong mọi trường hợp” là tín hiệu cần kiểm tra giả định. Không tự động loại đáp án chỉ vì thấy từ mạnh. Hãy tìm một phản ví dụ hợp lệ trong điều kiện của đề.",
  "e": "Kiểm toán viên theo dõi cải tiến là phù hợp. Nếu đổi thành trực tiếp xây dựng và vận hành biện pháp rồi tự đánh giá, tính độc lập bị ảnh hưởng. Động từ mới là phần quyết định.",
  "a": 11126,
  "b": 11206,
  "orig": "ひっかけ③：言い過ぎ・逆にする"
 },
 {
  "t": "Khi câu trả lời đúng kỹ thuật vẫn thiếu ý",
  "j": "採点講評",
  "p": "Hỏi nguyên nhân mà kể lại hiện tượng, hỏi mục tiêu mà nêu phương tiện, hỏi hành động mà chỉ đưa tên thuộc tính đều khiến câu trả lời lệch yêu cầu. So động từ trong đáp án với động từ của đề.",
  "e": "Nếu đề hỏi mục đích của phân tách nhiệm vụ, “chia người nhập và người duyệt” là cách làm. “Ngăn một người tự tạo rồi tự phê duyệt giao dịch sai” mới nêu rõ mục đích.",
  "a": 11206,
  "b": 11232,
  "orig": "午後のひっかけ：採点講評が指摘した失点"
 },
 {
  "t": "Hai lượt làm bài và phần dự phòng",
  "j": "見直し・時間配分",
  "p": "Trong đề mẫu 150 phút, 80 câu phần A tương ứng gần 1,9 phút mỗi câu. Lượt đầu làm nhanh câu chắc chắn, đánh dấu phép tính có thể vượt 2 phút. Lượt sau quay lại theo khả năng lấy điểm.",
  "e": "Phần B dùng nhịp 3 phút chọn bài, khoảng 27 phút mỗi bài và 10 phút rà soát. Kiểm tra giới hạn ký tự, dấu âm, đơn vị và ô bỏ trống. Đây là cách chia thời gian luyện tập của tác giả.",
  "a": 11232,
  "b": 11352,
  "orig": "第12章 ひっかけ大全と150分の使い方｜150分の使い方と、試験までの勉強"
 },
 {
  "t": "Khép sách và tự giải thích",
  "j": "総復習",
  "p": "Chọn một công thức và giải thích từng biến. Chọn một cặp thuật ngữ dễ nhầm và đặt hai tình huống khác nhau. Chọn một câu phần B rồi chỉ ra câu văn làm bằng chứng. Đây là ba kỹ năng cần luyện xen kẽ.",
  "e": "Mỗi buổi có thể dành 5 phút làm lại câu sai, 10 phút học một bài và 5 phút giải thích không nhìn tài liệu. Hôm sau mở mục Ôn tập, ưu tiên những câu còn sai.",
  "a": 11352,
  "b": 11378,
  "orig": "この講義のまとめ"
 }
];
const units=[
 {
  "c": 0,
  "start": 0,
  "name": "Bắt đầu học AP",
  "t": "Ôn gì từ 10 kỳ thi?",
  "q": "理由を問う記述問題で、仕組みの名称は分かるが理由を書けない。最も有効な練習はどれか。",
  "ok": "仕組みと事例での効果を因果関係で結ぶ",
  "b": "英語の名称だけを覚える",
  "d": "設問をそのまま書き写す",
  "exp": "Phần tự luận cần quan hệ nhân quả. Hãy thử diễn đạt việc gì xảy ra và vì sao biện pháp có tác dụng."
 },
 {
  "c": 1,
  "start": 2,
  "name": "Nền tảng & thuật toán",
  "t": "Biểu diễn số và logic",
  "q": "−12を8ビットの2の補数で表したものはどれか。",
  "ok": "11110100",
  "b": "11110011",
  "d": "00001100",
  "exp": "12 là 00001100. Đảo thành 11110011 rồi cộng 1. Có thể kiểm tra lại bằng 244 − 256 = −12."
 },
 {
  "c": 1,
  "start": 6,
  "name": "",
  "t": "Xác suất và hàng đợi",
  "q": "M/M/1で平均サービス時間は4ミリ秒、利用率は75％である。到着からサービス終了までの平均時間は幾らか。",
  "ok": "16ミリ秒",
  "b": "12ミリ秒",
  "d": "8ミリ秒",
  "exp": "Chờ 4 × 0,75/0,25 = 12 ms. Trong hệ thống còn gồm 4 ms phục vụ nên tổng là 16 ms."
 },
 {
  "c": 1,
  "start": 10,
  "name": "",
  "t": "Đánh giá mô hình AI",
  "q": "実際の障害は40件であり、25件の警告のうち20件が正しかった。再現率は幾らか。",
  "ok": "50％",
  "b": "80％",
  "d": "62.5％",
  "exp": "Recall lấy số đúng chia cho toàn bộ 40 sự cố thật. 20/25 là precision, thể hiện độ tin cậy của cảnh báo."
 },
 {
  "c": 1,
  "start": 13,
  "name": "",
  "t": "Cấu trúc dữ liệu và thuật toán",
  "q": "逆ポーランド記法で表した式「9 3 − 2 ×」の値はどれか。",
  "ok": "12",
  "b": "−12",
  "d": "3",
  "exp": "Lấy 3 ra trước làm toán hạng phải, 9 − 3 = 6. Đẩy 6 vào rồi nhân 2."
 },
 {
  "c": 2,
  "start": 17,
  "name": "Hệ thống máy tính",
  "t": "CPU, đường ống và cache",
  "q": "5段のパイプラインで20命令を処理する。各段は1サイクルで、合計2サイクルの停止があった。全体で何サイクルか。",
  "ok": "26",
  "b": "24",
  "d": "102",
  "exp": "Lệnh đầu mất 5 chu kỳ, 19 lệnh tiếp theo thêm 19, cuối cùng cộng 2 lần dừng."
 },
 {
  "c": 2,
  "start": 21,
  "name": "",
  "t": "Lập lịch và bộ nhớ",
  "q": "3個の枠に1、2、3の順でページを格納した。1を再参照してから4を読み込む。LRUで追い出すページはどれか。",
  "ok": "2",
  "b": "1",
  "d": "3",
  "exp": "Thứ tự từ lâu nhất đến mới nhất sau lần đọc là 2, 3, 1. FIFO mới loại trang 1."
 },
 {
  "c": 2,
  "start": 26,
  "name": "",
  "t": "Độ sẵn sàng và hiệu năng",
  "q": "稼働率95％と90％の2台が独立に稼働する。少なくとも1台が動けばよい場合の稼働率は幾らか。",
  "ok": "99.5％",
  "b": "85.5％",
  "d": "92.5％",
  "exp": "Cả hai cùng hỏng với xác suất 0,05 × 0,1 = 0,005. Lấy 1 trừ đi được 99,5%."
 },
 {
  "c": 2,
  "start": 30,
  "name": "",
  "t": "Mạch số và đa phương tiện",
  "q": "48kHz、16ビット、ステレオのPCM音声を10秒間記録する。無圧縮のデータ量は何バイトか。",
  "ok": "1,920,000",
  "b": "960,000",
  "d": "15,360,000",
  "exp": "48.000 × 16 × 2 × 10 là số bit. Chia 8 để ra byte."
 },
 {
  "c": 3,
  "start": 34,
  "name": "Cơ sở dữ liệu",
  "t": "Khóa và chuẩn hóa",
  "q": "主キーが注文番号と商品コードの組で、商品名は商品コードだけで決まる。第1正規形の表を段階的に正規化するとき、最初にこの依存関係を解消する段階はどれか。",
  "ok": "第2正規形",
  "b": "第3正規形にする段階まで不要",
  "d": "分解は不要",
  "exp": "Tên phụ thuộc vào một phần của khóa ghép. Tách danh mục sản phẩm để loại phụ thuộc bộ phận."
 },
 {
  "c": 3,
  "start": 37,
  "name": "",
  "t": "Đọc truy vấn SQL",
  "q": "列deptの値はA、A、B、NULLである。COUNT(DISTINCT dept) の結果はどれか。",
  "ok": "2",
  "b": "3",
  "d": "4",
  "exp": "COUNT trên cột bỏ NULL, DISTINCT loại A bị trùng. Còn A và B."
 },
 {
  "c": 3,
  "start": 41,
  "name": "",
  "t": "Giao dịch và phục hồi",
  "q": "チェックポイント後にコミットしたが、更新がデータページに未反映のまま障害が発生した。必要な回復処理はどれか。",
  "ok": "REDO",
  "b": "UNDO",
  "d": "コミットの取消し",
  "exp": "Kết quả đã được xác nhận phải tồn tại sau sự cố. Dùng nhật ký để áp lại phần cập nhật còn thiếu."
 },
 {
  "c": 4,
  "start": 44,
  "name": "Mạng máy tính",
  "t": "IP, subnet và định tuyến",
  "q": "192.168.1.174/27のネットワークアドレスはどれか。",
  "ok": "192.168.1.160",
  "b": "192.168.1.128",
  "d": "192.168.1.174",
  "exp": "Còn 5 bit host nên bước nhảy là 32. Khối 160–191 chứa 174."
 },
 {
  "c": 4,
  "start": 47,
  "name": "",
  "t": "Giao thức và tốc độ truyền",
  "q": "100Mビット/秒、伝送効率80％の回線で25Mバイトを送る。Mを10⁶とすると何秒かかるか。",
  "ok": "2.5秒",
  "b": "2秒",
  "d": "0.3125秒",
  "exp": "Dữ liệu là 200 Mbit, tốc độ hữu ích 80 Mbit/s. Chia hai số được 2,5 giây."
 },
 {
  "c": 5,
  "start": 51,
  "name": "An toàn thông tin",
  "t": "Rủi ro và bảo vệ ứng dụng",
  "q": "振込先の口座番号が不正に書き換えられたが、サービスは稼働している。直接損なわれた特性はどれか。",
  "ok": "完全性",
  "b": "可用性",
  "d": "拡張性",
  "exp": "Dữ liệu đã bị thay đổi trái phép. Tính toàn vẹn tập trung vào độ chính xác và việc ngăn sửa đổi sai."
 },
 {
  "c": 5,
  "start": 55,
  "name": "",
  "t": "Chữ ký và xác thực",
  "q": "ランさんが署名した文書をミンさんが受信した。署名の検証に必要な鍵はどれか。",
  "ok": "本人のものと確認されたランさんの公開鍵",
  "b": "ランさんの秘密鍵",
  "d": "ミンさんの公開鍵",
  "exp": "Chủ thể tạo chữ ký là Lan. Minh phải dùng khóa công khai của chính người ký và xác nhận nó thuộc về Lan."
 },
 {
  "c": 5,
  "start": 58,
  "name": "",
  "t": "Bảo vệ mạng và thư điện tử",
  "q": "接続元メールサーバのIPアドレスを、ドメインがDNSで許可した送信元情報と照合する仕組みはどれか。",
  "ok": "SPF",
  "b": "DKIM",
  "d": "HTTPS",
  "exp": "SPF dựa vào nguồn gửi. DKIM dùng chữ ký thư. HTTPS bảo vệ kênh web."
 },
 {
  "c": 5,
  "start": 61,
  "name": "",
  "t": "Quản trị bảo mật",
  "q": "特定のバージョンのライブラリを使う製品を調べる。最初に参照するものはどれか。",
  "ok": "SBOM",
  "b": "CVSS",
  "d": "CWE",
  "exp": "SBOM ghi danh mục thành phần. CVSS nói mức nghiêm trọng, CWE nói nhóm điểm yếu."
 },
 {
  "c": 6,
  "start": 63,
  "name": "Phát triển phần mềm",
  "t": "Yêu cầu và thiết kế",
  "q": "一つの取引で、各サービスがメッセージを送る順序を把握したい。適切な図はどれか。",
  "ok": "シーケンス図",
  "b": "クラス図",
  "d": "E-R図",
  "exp": "Trục thời gian và thông điệp giữa các đối tượng là trọng tâm của sequence diagram."
 },
 {
  "c": 6,
  "start": 66,
  "name": "",
  "t": "Kiểm thử và chất lượng",
  "q": "埋込みエラー10個のうち8個と、真のエラー24個を発見した。発見率が等しいと仮定すると、残る真のエラーは推定何個か。",
  "ok": "6",
  "b": "30",
  "d": "2",
  "exp": "Tỷ lệ phát hiện 80%. Tổng 24/0,8 = 30, còn 30 − 24 = 6. Hai lỗi cài sẵn bị bỏ sót không tính vào đây."
 },
 {
  "c": 6,
  "start": 69,
  "name": "",
  "t": "Agile và DevOps",
  "q": "次のスプリントでコードレビューの待ち時間を短縮する方法をチームで話し合う。該当するイベントはどれか。",
  "ok": "スプリントレトロスペクティブ",
  "b": "スプリントレビュー",
  "d": "受入判定会議",
  "exp": "Đối tượng cần cải thiện là cách làm của nhóm. Review tập trung vào sản phẩm và phản hồi."
 },
 {
  "c": 7,
  "start": 71,
  "name": "Quản lý & vận hành",
  "t": "Đường găng, EVM và rủi ro",
  "q": "EV＝80、PV＝100、AC＝64である。進捗とコスト効率の評価はどれか。",
  "ok": "進捗は遅れ、コスト効率は良い",
  "b": "進捗は早く、コスト超過",
  "d": "進捗は遅れ、コスト超過",
  "exp": "SPI = 0,8 cho thấy chậm. CPI = 1,25 cho thấy tạo nhiều giá trị theo ngân sách hơn số tiền đã tiêu."
 },
 {
  "c": 7,
  "start": 75,
  "name": "",
  "t": "SLA và khôi phục dịch vụ",
  "q": "10時に障害が起きた。失ってよいデータは最大20分間分と定めている。この目標は何か。",
  "ok": "RPO",
  "b": "RTO",
  "d": "RLO",
  "exp": "Bản phục hồi phải có dữ liệu ít nhất đến 9h40. RTO lại đo hạn dịch vụ phải hoạt động trở lại."
 },
 {
  "c": 7,
  "start": 78,
  "name": "",
  "t": "Kiểm toán và kiểm soát",
  "q": "監査後、指摘された業務の改善策を実施する責任を負うのは誰か。",
  "ok": "被監査部門",
  "b": "独立した監査人",
  "d": "面談を受けた人なら誰でもよい",
  "exp": "Đơn vị vận hành sở hữu rủi ro và thực hiện thay đổi. Kiểm toán viên kiến nghị rồi kiểm tra kết quả."
 },
 {
  "c": 8,
  "start": 80,
  "name": "Chiến lược & kinh doanh",
  "t": "Đầu tư và giải pháp IT",
  "q": "現在100万円を投資し、1年後に110万円を受け取る。割引率が10％ならNPVは何万円か。",
  "ok": "0",
  "b": "10",
  "d": "100",
  "exp": "110/1,1 = 100 ở hiện tại. Trừ vốn 100, NPV bằng 0."
 },
 {
  "c": 8,
  "start": 84,
  "name": "",
  "t": "Thị trường và đổi mới",
  "q": "アンゾフの成長マトリクスで、既存製品を未進出の地域で販売する戦略はどれか。",
  "ok": "新市場開拓",
  "b": "市場浸透",
  "d": "多角化",
  "exp": "Trục thị trường chuyển sang mới trong khi trục sản phẩm giữ nguyên. Đa dạng hóa cần cả hai cùng mới."
 },
 {
  "c": 8,
  "start": 87,
  "name": "",
  "t": "Kế toán và tối ưu hóa",
  "q": "固定費300万円、変動費率25％のとき、損益分岐点売上高は何万円か。",
  "ok": "400",
  "b": "1,200",
  "d": "375",
  "exp": "Mỗi đồng doanh thu còn 0,75 đồng để bù định phí. 300/0,75 = 400."
 },
 {
  "c": 8,
  "start": 91,
  "name": "",
  "t": "Đọc tình huống pháp lý",
  "q": "委託開発したソフトウェアの著作権の帰属を問われた。設問でまず確認すべき事項はどれか。",
  "ok": "作成主体と権利移転の契約条項",
  "b": "サーバの購入価格",
  "d": "開発言語",
  "exp": "Phải xác định chủ thể tạo tác phẩm và thỏa thuận mà đề giả định trước khi kết luận."
 },
 {
  "c": 9,
  "start": 94,
  "name": "Kỹ năng làm phần B",
  "t": "Chọn bài và viết câu trả lời",
  "q": "「目的を述べよ」という設問では、何を中心に答えるか。",
  "ok": "実現したい結果",
  "b": "ツールの名称",
  "d": "既に起きた現象",
  "exp": "Mục đích trả lời “để làm gì”. Công cụ là phương tiện, còn hiện tượng chỉ mô tả tình trạng."
 },
 {
  "c": 9,
  "start": 97,
  "name": "",
  "t": "Đọc đề theo lĩnh vực",
  "q": "権限付与の前に承認が行われたかを監査する。何を照合すべきか。",
  "ok": "承認時刻と権限付与ログの時刻",
  "b": "最後にログインした人の名前",
  "d": "従業員数",
  "exp": "Trình tự thời gian là điều phải chứng minh. Một danh sách quyền hiện tại không chứng minh được thứ tự."
 },
 {
  "c": 10,
  "start": 99,
  "name": "Giải đề thực tế",
  "t": "Tình huống bảo mật của Z",
  "q": "操作ログの記録を従業員に周知すると、なぜ内部不正の抑止につながるか。",
  "ok": "不正が発覚し得ると従業員が認識するから",
  "b": "ネットワークが自動停止するから",
  "d": "ログがアクセス制御を代替するから",
  "exp": "Từ khóa là thông báo. Nêu nhận thức của nhân viên và tác động đến quyết định của họ."
 },
 {
  "c": 10,
  "start": 103,
  "name": "",
  "t": "Dãy con chung dài nhất",
  "q": "文字列ABCとBACの最長共通部分列の長さは幾つか。",
  "ok": "2",
  "b": "1",
  "d": "3",
  "exp": "AC và BC đều là dãy con chung dài 2. Không thể đạt 3 vì hai chuỗi cùng độ dài nhưng khác thứ tự."
 },
 {
  "c": 11,
  "start": 107,
  "name": "Thi thử & tự kiểm tra",
  "t": "Đề ngắn về kỹ thuật",
  "q": "M/M/1で利用率が50％から80％になった。平均サービス時間が一定のとき、平均待ち時間は何倍になるか。",
  "ok": "4倍",
  "b": "1.6倍",
  "d": "2.5倍",
  "exp": "Hệ số ρ/(1 − ρ) đổi từ 1 lên 4. So sánh hai hệ số chờ thay vì hai mức tải."
 },
 {
  "c": 11,
  "start": 111,
  "name": "",
  "t": "Đề ngắn về quản lý",
  "q": "月間のサービス提供時間が200時間、可用性の目標が99.9％以上である。許容停止時間は最大何分か。",
  "ok": "12分",
  "b": "20分",
  "d": "2時間",
  "exp": "200 × 0,001 = 0,2 giờ. Đổi sang phút bằng cách nhân 60."
 },
 {
  "c": 11,
  "start": 115,
  "name": "",
  "t": "Tình huống và hỏi nhanh",
  "q": "認証情報が他社から漏えいした。連続した失敗だけを条件にアカウントをロックする対策では不十分な理由はどれか。",
  "ok": "有効な認証情報であれば失敗が記録されないから",
  "b": "長いパスワードは必ず誤入力されるから",
  "d": "利用者ごとにソルトが異なるから",
  "exp": "Biện pháp chỉ kích hoạt khi sai liên tiếp. Xác minh bổ sung khi môi trường lạ giúp kiểm soát rủi ro còn lại."
 },
 {
  "c": 12,
  "start": 118,
  "name": "Chiến thuật ôn thi",
  "t": "Đọc bẫy trong đáp án",
  "q": "職務分離の目的を説明しているものはどれか。",
  "ok": "同一人による不正な取引の登録と自己承認を防ぐ",
  "b": "担当者を二人に分ける",
  "d": "承認機能を有効にする",
  "exp": "Phương án đúng nói rủi ro cần ngăn. Hai phương án còn lại mô tả cách làm."
 },
 {
  "c": 12,
  "start": 121,
  "name": "",
  "t": "Kế hoạch 150 phút",
  "q": "試験時間150分のうち、選択に3分、見直しに10分を確保する。5問に均等に時間を配分すると、1問当たり何分か。",
  "ok": "27.4分",
  "b": "30分",
  "d": "25分",
  "exp": "Còn 150 − 3 − 10 = 137 phút. Chia 5 là 27,4 phút. Làm mỗi bài 27 phút còn 2 phút đệm."
 }
];
