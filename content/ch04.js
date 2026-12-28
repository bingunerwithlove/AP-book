BOOK.add({
 "id": "ch04",
 "num": 4,
 "title_ja": "ネットワーク",
 "title_vi": "Mạng máy tính",
 "intro": "<p>Chương 4 đi từ <b>mô hình phân tầng và địa chỉ IP</b> (tính subnet, private address, NAPT, IPv6, định tuyến 最長一致) sang <b>các giao thức</b> (TCP/UDP, port, ARP・DHCP・ICMP・DNS, công nghệ LAN), <b>vô tuyến/IoT</b> và <b>các bài tính truyền thông</b> (thời gian truyền, tỉ lệ lỗi bit, chia gói theo MTU). Theo bài giảng, câu “giao thức nào thuộc tầng nào” gần như kỳ nào cũng có, bài tính thời gian truyền ra ở 4/10 kỳ, và nhiều câu được ra lại nguyên văn (TCP/UDP, FTP, NAPT, tỉ lệ lỗi bit). Ở 午後, mảng ネットワーク là 問5 (câu tự chọn); các 演習21–23 đều dựa trên câu hỏi của đề thật, nên hãy tự giải trên giấy trước khi xem lời giải.</p>",
 "sections": [
  {
   "idx": 44,
   "t": 4018,
   "title_ja": "第4章 ネットワーク｜階層モデルとIPアドレス",
   "title_vi": "Mô hình phân tầng (OSI, TCP/IP) và địa chỉ IPv4",
   "body": "<p>Truyền thông được chia thành các <b>階層</b> (tầng), mỗi tầng một nhiệm vụ. <b>OSI参照モデル</b> có 7 tầng; Internet thực tế dùng mô hình <b>TCP/IP</b> 4 tầng:</p><table><thead><tr><th>OSI</th><th>TCP/IP</th><th>Giao thức / thiết bị tiêu biểu</th></tr></thead><tbody><tr><td>7 アプリケーション層<br>6 プレゼンテーション層<br>5 セッション層</td><td>アプリケーション層</td><td>HTTP, SMTP, POP3, IMAP, DNS, FTP, DHCP</td></tr><tr><td>4 トランスポート層</td><td>トランスポート層</td><td>TCP, UDP</td></tr><tr><td>3 ネットワーク層</td><td>インターネット層</td><td>IP, ICMP — ルータ</td></tr><tr><td>2 データリンク層<br>1 物理層</td><td>ネットワークインタフェース層</td><td>イーサネット — L2スイッチ (tầng 2), リピータ・ハブ (tầng 1)</td></tr></tbody></table><p>Khi gửi, dữ liệu đi từ tầng trên xuống, mỗi tầng gắn thêm <b>ヘッダー</b> của mình vào phía trước. Tầng càng thấp càng bọc ở ngoài, nên một khung イーサネット tính từ đầu sẽ là: <b>MACアドレス</b> (header Ethernet) → <b>IPアドレス</b> (header IP) → <b>ポート番号</b> (header TCP/UDP) → dữ liệu. Đề 令和5年度春期 hỏi đúng thứ tự này.</p><p><b>Địa chỉ IPv4</b> dài 32 bit, viết thành 4 cụm 8 bit ở hệ thập phân (192.168.16.46). Phần đầu là <b>ネットワーク部</b> (thuộc mạng nào), phần sau là <b>ホスト部</b> (máy nào trong mạng). Ranh giới do <b>サブネットマスク</b> quy định: /29 nghĩa là 29 bit đầu là phần mạng. Hai công thức cần nhớ:</p><div class=\"formula\">ネットワークアドレス = IPアドレス AND サブネットマスク<br>ホストアドレス部 = IPアドレス AND (NOT サブネットマスク)　（令和3年度春期 問34）</div><p>Phần host toàn bit 0 là địa chỉ của chính mạng đó, toàn bit 1 là <b>ブロードキャストアドレス</b>; cả hai không gán cho máy được. Vì vậy nếu phần host có n bit thì số địa chỉ gán được là <b>2ⁿ − 2</b>.</p>",
   "key": [
    "OSI 7 tầng ứng với TCP/IP 4 tầng: HTTP/メール ở アプリケーション層, TCP/UDP ở トランスポート層, IP ở ネットワーク層, イーサネット ở データリンク層.",
    "Thứ tự trong khung Ethernet tính từ đầu là <b>MACアドレス → IPアドレス → ポート番号</b> (tầng dưới bọc ngoài).",
    "<b>ネットワークアドレス = IP AND マスク</b>, còn <b>ホスト部 = IP AND (NOT マスク)</b>.",
    "Host toàn bit 0 là địa chỉ mạng, toàn bit 1 là broadcast, nên số máy gán được là <b>2ⁿ − 2</b>."
   ],
   "terms": [
    [
     "OSI参照モデル",
     "オーエスアイさんしょうモデル",
     "Mô hình tham chiếu OSI",
     "Mô hình 7 tầng chuẩn hóa chức năng truyền thông."
    ],
    [
     "カプセル化",
     "",
     "Đóng gói",
     "Mỗi tầng gắn header của mình khi dữ liệu đi từ trên xuống."
    ],
    [
     "サブネットマスク",
     "",
     "Mặt nạ mạng con",
     "Dãy bit 1 đánh dấu phần mạng; /29 = 29 bit 1 đầu tiên."
    ],
    [
     "ネットワーク部",
     "ネットワークぶ",
     "Phần mạng",
     "Các bit đầu của địa chỉ IP, xác định mạng."
    ],
    [
     "ブロードキャストアドレス",
     "",
     "Địa chỉ quảng bá",
     "Phần host toàn bit 1; gửi tới mọi máy trong mạng."
    ]
   ],
   "images": [
    {
     "src": "img/s0126.jpg",
     "caption": "IPv4 và サブネットマスク: công thức AND / AND NOT (令和3年度春期 問34) và quy tắc 2ⁿ − 2."
    }
   ],
   "traps": [
    "Lựa chọn đảo thứ tự header: đúng phải là MAC → IP → port (từ ngoài vào trong), không phải IP → MAC.",
    "IP AND マスク cho <b>địa chỉ mạng</b>; muốn phần host phải AND với <b>NOT</b> マスク. Đề hay đưa cả hai công thức để gài.",
    "Quên trừ 2 (địa chỉ mạng và broadcast) khi tính số máy gán được."
   ],
   "example": {
    "q": "192.168.16.46/29のネットワークアドレスとホスト部をビットごとのAND演算で求めよ。",
    "a": "<p><b>Bước 1</b>: /29 → mặt nạ 255.255.255.248. Ba octet đầu của mặt nạ toàn bit 1 nên giữ nguyên 192.168.16; chỉ cần tính octet cuối.</p><div class=\"formula\">46 = 0010 1110<br>248 = 1111 1000<br>46 AND 248 = 0010 1000 = 40 → ネットワークアドレス 192.168.16.40<br>NOT 248 = 0000 0111<br>46 AND 0000 0111 = 0000 0110 = 6 → ホストアドレス部 0.0.0.6</div><p><b>Bước 2 — kiểm tra</b>: 40 + 6 = 46 ✔. Phần host có 3 bit → 2³ − 2 = 6 địa chỉ gán được. Bài tiếp theo có cách tính nhanh không cần đổi ra nhị phân.</p>"
   },
   "quiz": [
    {
     "q": "TCP/IPを使うイーサネットフレームで、先頭に近いものから順にアドレス情報を並べたものはどれか。",
     "choices": [
      "IPアドレス → MACアドレス → ポート番号",
      "MACアドレス → IPアドレス → ポート番号",
      "ポート番号 → IPアドレス → MACアドレス",
      "MACアドレス → ポート番号 → IPアドレス"
     ],
     "answer": 1,
     "explain": "Header Ethernet (MAC, tầng 2) bọc ngoài cùng, bên trong là header IP (tầng 3), rồi header TCP/UDP (port, tầng 4). C là thứ tự các header <em>được gắn vào</em> khi đóng gói (từ trên xuống), không phải vị trí của chúng trong khung."
    },
    {
     "q": "IPv4アドレスのホスト部だけを取り出す式はどれか。",
     "choices": [
      "IPアドレス AND サブネットマスク",
      "IPアドレス OR サブネットマスク",
      "IPアドレス AND (NOT サブネットマスク)",
      "IPアドレス XOR サブネットマスク"
     ],
     "answer": 2,
     "explain": "NOT マスク có bit 1 đúng ở phần host; AND với địa chỉ IP sẽ giữ phần host và xóa phần mạng (令和3年度春期 問34). A cho ra địa chỉ mạng — bẫy chính. OR và XOR làm biến dạng phần mạng thay vì xóa nó."
    }
   ]
  },
  {
   "idx": 45,
   "t": 4106,
   "title_ja": "サブネットの計算手順",
   "title_vi": "Quy trình tính subnet nhanh (bài tập 21)",
   "body": "<p>Tính subnet không cần đổi cả địa chỉ ra nhị phân. Chỉ cần 3 bước cố định:</p><div class=\"formula\">① Số bit host = 32 − độ dài prefix<br>② Kích thước khối = 2^(số bit host)　(mask dạng thập phân: khối = 256 − octet chưa phải 255)<br>③ Tìm khối (bội số của kích thước khối) chứa địa chỉ → đầu khối = địa chỉ mạng, cuối khối = broadcast, ở giữa = dùng được</div><p><b>Ví dụ của bài giảng: 192.168.16.46/29.</b> ① 32 − 29 = 3 bit. ② Khối 2³ = 8 địa chỉ: 0–7, 8–15, …, 40–47, … ③ 46 nằm trong khối <b>40–47</b> → địa chỉ mạng 192.168.16.40, broadcast 192.168.16.47, máy dùng được 41–46 = <b>6</b> địa chỉ. Câu 令和4年度秋期 問33 có đáp án đúng là “số địa chỉ host dùng được tối đa là 6”.</p><p>Khi mask cho ở dạng thập phân như 255.255.252.0, hãy tìm octet “chưa phải 255”: 252 = 1111 1100 → còn 2 bit host trong octet thứ ba (tổng cộng là /22). Khối ở octet thứ ba là 256 − 252 = 4, còn octet thứ tư thuộc trọn về phần host. Bảng tra nhanh:</p><table><thead><tr><th>Octet của mask</th><th>128</th><th>192</th><th>224</th><th>240</th><th>248</th><th>252</th></tr></thead><tbody><tr><td>Kích thước khối</td><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td></tr><tr><td>Prefix (nếu ở octet thứ 4)</td><td>/25</td><td>/26</td><td>/27</td><td>/28</td><td>/29</td><td>/30</td></tr></tbody></table><p>Ba câu của <b>演習21</b> dùng đúng số liệu đề thật (令和4年度春期 問34, 令和5年度秋期 問34, 令和7年度春期 問32) — lời giải ở ví dụ bên dưới. Lỗi hay gặp nhất là dạng “đếm ngược thứ n”: địa chỉ thứ n tính từ địa chỉ dùng được cuối cùng là <b>(địa chỉ cuối) − (n − 1)</b>, tương đương <b>broadcast − n</b>.</p>",
   "key": [
    "Ba bước: số bit host = 32 − prefix → khối = 2^(bit host) → tìm khối chứa địa chỉ.",
    "Đầu khối là <b>ネットワークアドレス</b>, cuối khối là <b>ブロードキャストアドレス</b>, ở giữa là các địa chỉ gán được (2ⁿ − 2).",
    "Với mask thập phân, kích thước khối = 256 − octet chưa phải 255 (252 → 4, 248 → 8, 192 → 64).",
    "Địa chỉ thứ n đếm ngược từ cuối = (địa chỉ dùng được cuối) − (n − 1) = broadcast − n."
   ],
   "terms": [
    [
     "ホスト部",
     "ホストぶ",
     "Phần host",
     "Các bit sau phần mạng; n bit → 2ⁿ địa chỉ, gán được 2ⁿ − 2."
    ],
    [
     "プレフィックス長",
     "プレフィックスちょう",
     "Độ dài prefix",
     "Số bit của phần mạng, viết sau dấu / (ví dụ /26)."
    ],
    [
     "ネットワークアドレス",
     "",
     "Địa chỉ mạng",
     "Địa chỉ đầu khối (host toàn bit 0), không gán cho máy."
    ],
    [
     "割当て可能なアドレス",
     "わりあてかのうなアドレス",
     "Địa chỉ có thể gán",
     "Các địa chỉ nằm giữa địa chỉ mạng và broadcast."
    ]
   ],
   "images": [
    {
     "src": "img/s0127.jpg",
     "caption": "Cách tính theo khối: /29 → khối 8 địa chỉ, 46 nằm trong 40–47 (mạng .40, broadcast .47)."
    },
    {
     "src": "img/s0128.jpg",
     "caption": "Đề 演習21: ba câu subnet lấy đúng số liệu của đề thi thật."
    },
    {
     "src": "img/s0129.jpg",
     "caption": "Đáp án 演習21: 14, 172.30.120.0, 10.16.32.117."
    }
   ],
   "traps": [
    "Đếm ngược thứ 10 từ 126 là 126 − 9 = 117, không phải 126 − 10 = 116 — bài giảng nhấn mạnh lỗi này.",
    "Quên trừ 2: /28 có 16 địa chỉ nhưng chỉ 14 máy gán được.",
    "Mask 255.255.252.0 là /22, không phải /24 — octet thứ ba cũng bị chia khối (khối 4), đừng giữ nguyên 123."
   ],
   "example": {
    "q": "① 192.168.30.32/28に接続できる最大ホスト数を求めよ。② マスクが255.255.252.0のとき、172.30.123.45のネットワークアドレスを求めよ。③ 10.16.32.64/26で利用可能なホストアドレスを降順に割り当てるとき、10番目のアドレスを求めよ。",
    "a": "<p><b>(1)</b> Bit host = 32 − 28 = 4 → 2⁴ = 16 địa chỉ → trừ địa chỉ mạng và broadcast: 16 − 2 = <b>14</b>.</p><p><b>(2)</b> 255.255.252.0 = 8 + 8 + 6 = /22. Octet thứ ba: 252 = 1111 1100 → khối 256 − 252 = 4: …, 116–119, <b>120–123</b>, 124–127, … → 123 thuộc khối 120–123. Octet thứ tư là phần host nên về 0 → địa chỉ mạng <b>172.30.120.0</b>. Kiểm tra bằng AND: 123 = 0111 1011, AND 1111 1100 = 0111 1000 = 120 ✔.</p><p><b>(3)</b> /26 → bit host 6 → khối 64: 0–63, <b>64–127</b>, … → mạng 10.16.32.64, broadcast 10.16.32.127, dùng được 65–126. Đếm ngược: thứ 1 = 126, thứ 2 = 125, …, thứ 10 = 126 − 9 = <b>10.16.32.117</b>. Kiểm tra: broadcast − 10 = 127 − 10 = 117 ✔.</p>"
   },
   "quiz": [
    {
     "q": "192.168.1.100/27が属するネットワークのネットワークアドレスとブロードキャストアドレスの組合せはどれか。",
     "choices": [
      "192.168.1.96 と 192.168.1.127",
      "192.168.1.64 と 192.168.1.127",
      "192.168.1.96 と 192.168.1.128",
      "192.168.1.100 と 192.168.1.131"
     ],
     "answer": 0,
     "explain": "/27 → bit host 5 → khối 32: 64–95, 96–127 → 100 thuộc 96–127. B là khối 64 (nhầm sang /26); C quên rằng broadcast là cuối khối (96 + 32 − 1 = 127); D lấy luôn địa chỉ đã cho làm đầu khối."
    },
    {
     "q": "172.16.0.0/28の利用可能なホストアドレスを大きい順に割り当てる。5番目のアドレスはどれか。",
     "choices": [
      "172.16.0.9",
      "172.16.0.10",
      "172.16.0.11",
      "172.16.0.5"
     ],
     "answer": 1,
     "explain": "/28 → khối 16: .0 (mạng) – .15 (broadcast), dùng được .1–.14. Đếm ngược: .14, .13, .12, .11, .10 → thứ 5 = 14 − 4 = .10 (hoặc broadcast − 5 = 15 − 5 = 10). A là lỗi trừ thẳng 14 − 5; D là đếm từ đầu thay vì từ cuối."
    }
   ]
  },
  {
   "idx": 46,
   "t": 4240,
   "title_ja": "アドレスの種類と、アドレス変換",
   "title_vi": "Loại địa chỉ, NAPT, IPv6 và định tuyến khớp dài nhất",
   "body": "<p><b>プライベートアドレス</b> là dải địa chỉ mà tổ chức được tự do dùng trong nội bộ (令和6年度春期 問31). Thuộc lòng 3 dải:</p><div class=\"formula\">10.0.0.0/8 → 10.x.x.x<br>172.16.0.0/12 → 172.16.x.x 〜 172.31.x.x<br>192.168.0.0/16 → 192.168.x.x</div><p>Ngoài 3 dải này là <b>グローバルアドレス</b> (ví dụ 172.32.0.1 nằm ngoài 172.16–172.31 nên là global). Các loại khác: <b>クラスD</b> 224.0.0.0〜239.255.255.255 dành cho multicast (令和6年度秋期 問35); <b>CIDR</b> là chia phần mạng với độ dài tùy ý, không bó buộc theo lớp A/B/C (令和7年度秋期 問32).</p><p>Private address không ra Internet được, nên router phải đổi sang global address. <b>NAPT</b> (IPマスカレード) đổi cả cặp (địa chỉ, <b>ポート番号</b>), nhờ vậy nhiều máy dùng chung một global address — router phân biệt từng máy bằng số port. Trường nào bị viết lại đã ra 2 lần:</p><table><thead><tr><th>Chiều</th><th>Trường bị viết lại</th></tr></thead><tbody><tr><td>PC → Internet</td><td><b>送信元</b>IPアドレス và <b>送信元</b>ポート番号 (令和3年度秋期 問33)</td></tr><tr><td>Internet → PC (phản hồi)</td><td><b>宛先</b>IPアドレス và <b>宛先</b>ポート番号 (令和5年度秋期 問32)</td></tr></tbody></table><p>Câu thần chú: <b>đi thì 送信元, về thì 宛先</b>. Nhìn từ bên ngoài, đối tác luôn chỉ thấy global address của router.</p><p><b>IPv6</b> dài 128 bit, viết 8 cụm 16 bit ở hệ 16, ngăn bởi dấu hai chấm. Được bỏ các số 0 đứng đầu mỗi cụm, và một dãy cụm toàn 0 liên tiếp được rút gọn thành <code>::</code> nhưng <b>chỉ 1 lần</b> (令和4年度春期 問31): 2001:0db8:0000:0000:0000:0000:0000:0001 → <code>2001:db8::1</code>. Dùng <code>::</code> hai lần thì không biết mỗi chỗ có mấy cụm 0 → ký pháp sai.</p><p><b>Định tuyến</b>: router nhìn địa chỉ đích để quyết định chuyển gói đi đâu tiếp. Nếu nhiều tuyến cùng khớp, chọn tuyến có phần mạng <b>dài nhất</b> — tức chi tiết nhất — gọi là <b>最長一致</b>. 令和7年度春期 問31: đích 192.168.1.1 khớp với 0.0.0.0/0, 192.168.0.0/16, 192.168.1.0/24, 192.168.1.0/28 → chọn <b>/28</b>. Tuyến 0.0.0.0/0 là <b>デフォルトルート</b>, chỉ dùng khi không tuyến nào khác khớp. Dự phòng cho router (gateway mặc định) dùng <b>VRRP</b> (令和6年度春期 問32).</p>",
   "key": [
    "Private gồm <b>10.0.0.0/8, 172.16.0.0/12 (172.16〜172.31), 192.168.0.0/16</b>; ngoài ba dải này là global.",
    "<b>NAPT</b> đổi cặp địa chỉ + port: chiều đi đổi <b>送信元</b>, chiều về đổi <b>宛先</b>.",
    "IPv6 dài 128 bit, mỗi cụm 16 bit viết hệ 16, và <code>::</code> chỉ được dùng 1 lần.",
    "<b>最長一致</b>: chọn tuyến có prefix dài nhất trong các tuyến khớp; 0.0.0.0/0 là デフォルトルート."
   ],
   "terms": [
    [
     "プライベートアドレス",
     "",
     "Địa chỉ riêng",
     "Dải dùng tự do trong tổ chức: 10/8, 172.16/12, 192.168/16."
    ],
    [
     "NAPT",
     "ナプト",
     "Dịch địa chỉ và cổng",
     "IPマスカレード: đổi cặp (IP, port) để nhiều máy dùng chung 1 global address."
    ],
    [
     "最長一致",
     "さいちょういっち",
     "Khớp dài nhất (longest match)",
     "Chọn tuyến có phần mạng dài nhất trong các tuyến khớp địa chỉ đích."
    ],
    [
     "デフォルトルート",
     "",
     "Tuyến mặc định",
     "0.0.0.0/0 — dùng khi không có tuyến nào khác khớp."
    ],
    [
     "CIDR",
     "サイダー",
     "Định tuyến không phân lớp",
     "Chia phần mạng theo độ dài tùy ý, không theo lớp A/B/C."
    ],
    [
     "VRRP",
     "",
     "Giao thức dự phòng router ảo",
     "Nhiều router chia nhau một địa chỉ ảo để dự phòng gateway mặc định."
    ]
   ],
   "images": [
    {
     "src": "img/s0130.jpg",
     "caption": "Bảng loại địa chỉ: private (3 dải), クラスD, CIDR, NAPT, IPv6 kèm số câu đề."
    },
    {
     "src": "img/s0131.jpg",
     "caption": "NAPT: chiều đi đổi 送信元 IP + port, chiều về đổi 宛先 IP + port."
    },
    {
     "src": "img/s0132.jpg",
     "caption": "Định tuyến 最長一致 (令和7年度春期 問31 chọn /28), デフォルトルート và VRRP."
    }
   ],
   "traps": [
    "172.32.x.x hay 172.15.x.x <b>không</b> phải private — dải 172 chỉ từ 172.16 đến 172.31.",
    "NAPT chiều về viết lại <b>宛先</b> chứ không phải 送信元 — đề hay đảo chiều.",
    "IPv6 dùng <code>::</code> hai lần (ví dụ 2001:db8::1::5) là ký pháp sai.",
    "“Khớp dài nhất” phải là tuyến <b>thực sự chứa</b> địa chỉ đích; tuyến có prefix dài hơn nhưng không chứa đích thì bị loại."
   ],
   "example": {
    "q": "PC（192.168.0.10のポート50000）がWebサーバ（203.0.113.5のポート443）に接続する。NAPTルータは198.51.100.1のポート60001を割り当てた。往路と復路について、ルータ通過前後の送信元と宛先のIPアドレス及びポート番号を示せ。",
    "a": "<table><thead><tr><th>Đoạn</th><th>送信元 (nguồn)</th><th>宛先 (đích)</th></tr></thead><tbody><tr><td>Đi: PC → router</td><td>192.168.0.10:50000</td><td>203.0.113.5:443</td></tr><tr><td>Đi: router → Internet</td><td><b>198.51.100.1:60001</b> (bị đổi)</td><td>203.0.113.5:443</td></tr><tr><td>Về: Internet → router</td><td>203.0.113.5:443</td><td>198.51.100.1:60001</td></tr><tr><td>Về: router → PC</td><td>203.0.113.5:443</td><td><b>192.168.0.10:50000</b> (bị đổi)</td></tr></tbody></table><p>Router ghi nhớ bảng ánh xạ 60001 ↔ 192.168.0.10:50000; khi phản hồi về tới port 60001, nó tra bảng để biết phải chuyển cho PC nào. Chiều đi đổi <b>送信元</b>, chiều về đổi <b>宛先</b> — đúng như hai câu 令和3年度秋期 問33 và 令和5年度秋期 問32.</p>"
   },
   "quiz": [
    {
     "q": "IPv4のプライベートアドレスはどれか。",
     "choices": [
      "172.32.0.1",
      "192.169.1.1",
      "10.255.0.1",
      "172.15.255.1"
     ],
     "answer": 2,
     "explain": "10.0.0.0/8 bao trùm mọi địa chỉ 10.x.x.x nên 10.255.0.1 là private. 172.32 và 172.15 nằm ngoài 172.16〜172.31; 192.169 không phải 192.168 — tất cả đều là global."
    },
    {
     "q": "経路表は0.0.0.0/0→R1、10.0.0.0/8→R2、10.1.0.0/16→R3、10.1.2.128/25→R4である。宛先10.1.2.3のパケットは最長一致によってどこに転送されるか。",
     "choices": [
      "R1",
      "R2",
      "R4",
      "R3"
     ],
     "answer": 3,
     "explain": "10.1.2.128/25 chỉ gồm 10.1.2.128〜10.1.2.255 nên không chứa 10.1.2.3 → loại R4 dù prefix dài nhất. Trong các tuyến khớp (/0, /8, /16), dài nhất là /16 → R3. R1 (デフォルトルート) chỉ dùng khi không có tuyến nào khớp."
    }
   ]
  },
  {
   "idx": 47,
   "t": 4345,
   "title_ja": "第4章 ネットワーク｜プロトコルと通信の計算",
   "title_vi": "TCP và UDP, số port của các giao thức chính",
   "body": "<p>Ở <b>トランスポート層</b> có hai giao thức với triết lý trái ngược:</p><table><thead><tr><th></th><th>TCP</th><th>UDP</th></tr></thead><tbody><tr><td>Kết nối</td><td><b>コネクション型</b>: bắt tay 3 bước (3ウェイハンドシェイク: SYN → SYN+ACK → ACK) rồi mới gửi</td><td><b>コネクションレス</b>: gửi ngay</td></tr><tr><td>Độ tin cậy</td><td>Xác nhận (ACK), gửi lại khi mất, sắp đúng thứ tự nhờ <b>シーケンス番号</b></td><td>Không xác nhận, không bảo đảm đến nơi — bù lại nhanh và nhẹ</td></tr><tr><td>Dùng cho</td><td>HTTP, mail, FTP</td><td>Truy vấn DNS, NTP, thoại/video streaming</td></tr></tbody></table><p>Hình dung: TCP như gửi bưu phẩm bảo đảm có đánh số và ký nhận; UDP như phát loa — rơi vài chữ cũng chẳng sao, miễn là tức thời. Header UDP chỉ có 4 trường (port nguồn, port đích, độ dài, checksum), còn header TCP có thêm シーケンス番号, 確認応答番号, các cờ điều khiển, window… Vì vậy câu “thông tin có trong header TCP nhưng không có trong header UDP” (令和3年度秋期 問34 và 令和7年度秋期 問33, cùng nguyên văn) có đáp án <b>シーケンス番号</b>; <b>ポート番号</b> và <b>チェックサム</b> thì cả hai đều có.</p><p>Ứng dụng được phân biệt bằng <b>ポート番号</b>:</p><table><thead><tr><th>Giao thức</th><th>Port</th><th>Vai trò</th></tr></thead><tbody><tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>Web</td></tr><tr><td>SMTP</td><td>25 (gửi/chuyển tiếp), 587 (サブミッションポート)</td><td>Gửi mail</td></tr><tr><td>POP3 / IMAP4</td><td>110 / 143</td><td>Nhận mail</td></tr><tr><td>DNS</td><td>53</td><td>Phân giải tên</td></tr><tr><td>FTP</td><td>20 (dữ liệu), 21 (điều khiển)</td><td>Truyền file — hai port riêng</td></tr><tr><td>NTP</td><td>123 (UDP)</td><td>Đồng bộ thời gian</td></tr></tbody></table><p>FTP là giao thức dùng <b>port khác nhau cho dữ liệu và cho điều khiển</b> — câu này đã ra 2 lần cùng nguyên văn (令和4年度秋期 問32・令和7年度春期 問33). Khi chỉ định port trong URL, viết ngay sau tên host với dấu hai chấm: <code>https://www.example.com:8080/…</code> (令和4年度秋期 問35).</p>",
   "key": [
    "TCP là コネクション型 với xác nhận, gửi lại và sắp thứ tự (<b>シーケンス番号</b>); UDP là コネクションレス, nhanh nhưng không bảo đảm.",
    "Thông tin có trong header TCP mà UDP không có là <b>シーケンス番号</b>; ポート番号 và チェックサム thì cả hai đều có.",
    "Port cần thuộc: HTTP 80, HTTPS 443, SMTP 25 (587), POP3 110, IMAP4 143, DNS 53, FTP 20/21, NTP 123.",
    "<b>FTP</b> dùng hai port: 20 cho dữ liệu, 21 cho điều khiển.",
    "Port trong URL đặt ngay sau tên host: <code>host:8080</code>."
   ],
   "terms": [
    [
     "コネクション型",
     "コネクションがた",
     "Hướng kết nối",
     "Thiết lập kết nối (bắt tay 3 bước) trước khi truyền, như TCP."
    ],
    [
     "シーケンス番号",
     "シーケンスばんごう",
     "Số thứ tự",
     "Trường trong header TCP để sắp xếp và phát hiện mất dữ liệu."
    ],
    [
     "ポート番号",
     "ポートばんごう",
     "Số cổng",
     "Số phân biệt ứng dụng/dịch vụ trên cùng một máy (0–65535)."
    ],
    [
     "3ウェイハンドシェイク",
     "スリーウェイハンドシェイク",
     "Bắt tay 3 bước",
     "SYN → SYN+ACK → ACK để mở kết nối TCP."
    ],
    [
     "サブミッションポート",
     "",
     "Cổng submission",
     "Port 587: client gửi mail lên server (thường kèm xác thực SMTP-AUTH)."
    ]
   ],
   "images": [
    {
     "src": "img/s0134.jpg",
     "caption": "So sánh TCP và UDP; câu “có trong TCP mà UDP không có: シーケンス番号” (ra 2 lần)."
    },
    {
     "src": "img/s0135.jpg",
     "caption": "Bảng port của các giao thức chính; FTP dùng 20/21; cách ghi port trong URL."
    }
   ],
   "traps": [
    "Chọn ポート番号 hay チェックサム cho câu “chỉ TCP có” là sai — UDP cũng có hai trường này.",
    "FTP: 20 là <b>dữ liệu</b>, 21 là <b>điều khiển</b> — đề có thể đảo hai số này.",
    "NTP và truy vấn DNS thông thường dùng UDP; HTTP, SMTP, FTP dùng TCP."
   ],
   "example": {
    "q": "ブラウザで https://www.example.com:8080/index.html を開く。① 宛先ポート番号は何番か。ポート指定を省略した場合は何番か。② HTTP/1.1を使うとき、TCPとUDPのどちらを使うか。HTTP要求を送る前にどのような接続処理が必要か。",
    "a": "<p><b>(1)</b> Port được ghi ngay sau tên host, ngăn bởi dấu hai chấm → port đích là <b>8080</b>. Nếu bỏ đi thì dùng port mặc định của scheme https → <b>443</b> (http là 80).</p><p><b>(2)</b> HTTP/1.1 và HTTP/2 chạy trên <b>TCP</b> vì cần độ tin cậy (HTTP/3 mới chuyển sang UDP qua QUIC, chưa phải trọng tâm của đề). Trước khi gửi yêu cầu, client và server bắt tay 3 bước (SYN → SYN+ACK → ACK) để thiết lập kết nối; với HTTPS sau đó còn bắt tay TLS. Port nguồn phía client là một số tạm thời do OS chọn.</p>"
   },
   "quiz": [
    {
     "q": "TCPヘッダーに含まれ、UDPヘッダーには含まれないものはどれか。",
     "choices": [
      "シーケンス番号",
      "宛先ポート番号",
      "チェックサム",
      "送信元ポート番号"
     ],
     "answer": 0,
     "explain": "TCP cần sắp thứ tự và phát hiện mất gói nên có シーケンス番号 (và 確認応答番号). Port nguồn/đích và チェックサム thì header UDP cũng có — đó là các bẫy. Câu này ra nguyên văn ở 令和3年度秋期 問34 và 令和7年度秋期 問33."
    },
    {
     "q": "データ転送と制御に異なるポート番号を使うプロトコルはどれか。",
     "choices": [
      "HTTP",
      "SMTP",
      "POP3",
      "FTP"
     ],
     "answer": 3,
     "explain": "FTP dùng port 21 cho kết nối điều khiển (lệnh) và port 20 cho kết nối dữ liệu (ở chế độ active). HTTP (80), SMTP (25), POP3 (110) đều dùng một port cho mọi thứ. Câu này ra 2 lần: 令和4年度秋期 問32・令和7年度春期 問33."
    }
   ]
  },
  {
   "idx": 48,
   "t": 4422,
   "title_ja": "IP を支えるプロトコル",
   "title_vi": "Giao thức hỗ trợ IP (ARP, DHCP, ICMP, DNS) và công nghệ LAN",
   "body": "<p>Các giao thức “hậu cần” cho IP được hỏi theo kiểu ghép <b>tên ↔ vai trò</b>:</p><table><thead><tr><th>Giao thức</th><th>Vai trò</th></tr></thead><tbody><tr><td><b>ARP</b></td><td>Từ địa chỉ IP tìm ra <b>MACアドレス</b> (令和3年度秋期 問32). Trong cùng một LAN, khung Ethernet phải ghi MAC đích mới đến được nơi. Lệnh xem bảng ARP là <code>arp</code> (令和6年度秋期 問36)</td></tr><tr><td><b>DHCP</b></td><td>Tự động cấp địa chỉ IP; cấp được cả サブネットマスク và デフォルトゲートウェイ (令和4年度秋期 問31)</td></tr><tr><td><b>ICMP</b></td><td>Thông báo lỗi và kiểm tra khả năng tới đích (<code>ping</code>) (令和5年度秋期 問33・令和6年度秋期 問34)</td></tr><tr><td><b>DNS</b></td><td>Ánh xạ tên miền ↔ địa chỉ IP: tên → IP là <b>正引き</b>, IP → tên host là <b>逆引き</b> (令和6年度秋期 問33)</td></tr></tbody></table><p>Thông tin trên DNS server được đăng ký dưới dạng <b>レコード</b>: <b>A/AAAA</b> (tên host → IPv4/IPv6), <b>MX</b> (mail server nhận mail của domain), <b>CNAME</b> (tên bí danh), <b>NS</b> (DNS server có thẩm quyền quản lý domain), <b>PTR</b> (IP → tên host, dùng cho 逆引き). Bẫy đã ra: lựa chọn mô tả MX thành “record đăng ký tên host của DNS server” — đó là NS. <b>フルリゾルバ</b> (キャッシュDNSサーバ) đi hỏi lần lượt các 権威DNSサーバ rồi gom câu trả lời cho client. Đăng ký nhiều IP cho một tên và trả lời luân phiên để chia tải là <b>DNSラウンドロビン</b> — chủ đề của 令和5年度春期 午後 問5.</p><p><b>Công nghệ LAN</b> hay gặp:</p><ul><li><b>CSMA/CD</b>: đường truyền rảnh thì gửi; phát hiện va chạm thì đợi một khoảng ngẫu nhiên rồi gửi lại (令和6年度春期 問30).</li><li><b>スパニングツリープロトコル</b>: nhiều L2 switch nối thành vòng thì khung chạy vòng mãi; STP chặn bớt cổng để phá vòng lặp (令和7年度秋期 問34).</li><li><b>VLAN</b>: chia logic một switch thành nhiều mạng; tác dụng là giới hạn phạm vi broadcast (令和6年度秋期 問45).</li><li><b>PoE</b>: cấp điện qua cáp LAN (令和7年度春期 問29).</li><li><b>SDN</b> (OpenFlow): tách chức năng chuyển tiếp dữ liệu khỏi chức năng điều khiển, điều khiển tập trung bằng phần mềm (令和4年度春期 問35・令和6年度春期 問34).</li><li><b>リバースプロキシ</b>: chuyển tiếp truy cập <em>từ Internet vào</em> Web server công khai bên trong (令和7年度秋期 問31). Proxy thường thì ngược lại — chuyển tiếp truy cập <em>từ nội bộ ra ngoài</em>. Khác biệt về hướng chính là chỗ đề gài bẫy.</li></ul>",
   "key": [
    "<b>ARP</b>: IP → MAC; <b>DHCP</b>: tự động cấp IP, mask, gateway; <b>ICMP</b>: báo lỗi, ping; <b>DNS</b>: tên ↔ IP (正引き/逆引き).",
    "Record DNS: <b>A/AAAA</b> tên → IP, <b>MX</b> mail server nhận mail, <b>CNAME</b> bí danh, <b>NS</b> DNS server có thẩm quyền, <b>PTR</b> cho 逆引き.",
    "<b>DNSラウンドロビン</b> đăng ký nhiều IP cho một tên và trả lời luân phiên để chia tải.",
    "<b>スパニングツリー</b> chống vòng lặp ở L2; <b>VLAN</b> giới hạn phạm vi broadcast; <b>SDN</b> tách chuyển tiếp và điều khiển.",
    "<b>リバースプロキシ</b> nhận truy cập từ ngoài vào Web server nội bộ; proxy thường chuyển tiếp từ trong ra ngoài."
   ],
   "terms": [
    [
     "ARP",
     "アープ",
     "Giao thức phân giải địa chỉ",
     "Tìm địa chỉ MAC từ địa chỉ IP trong cùng mạng LAN."
    ],
    [
     "逆引き",
     "ぎゃくびき",
     "Tra ngược (reverse lookup)",
     "Tìm tên host từ địa chỉ IP (record PTR)."
    ],
    [
     "MXレコード",
     "エムエックスレコード",
     "Bản ghi MX",
     "Chỉ ra mail server nhận mail cho domain."
    ],
    [
     "スパニングツリープロトコル",
     "",
     "Giao thức cây khung (STP)",
     "Chặn cổng dư để phá vòng lặp khung giữa các L2 switch."
    ],
    [
     "VLAN",
     "ブイラン",
     "LAN ảo",
     "Chia logic một switch thành nhiều mạng, giới hạn phạm vi broadcast."
    ],
    [
     "リバースプロキシ",
     "",
     "Proxy ngược",
     "Đứng trước Web server, nhận và chuyển tiếp truy cập từ Internet vào."
    ]
   ],
   "images": [
    {
     "src": "img/s0136.jpg",
     "caption": "Bảng ARP, DHCP, ICMP, DNS kèm số câu đề thi."
    },
    {
     "src": "img/s0137.jpg",
     "caption": "Các record DNS (A/AAAA, MX, CNAME, NS, PTR), フルリゾルバ và DNSラウンドロビン."
    },
    {
     "src": "img/s0138.jpg",
     "caption": "Công nghệ LAN: CSMA/CD, スパニングツリー, VLAN, PoE, SDN, リバースプロキシ."
    }
   ],
   "traps": [
    "MX bị mô tả thành “record đăng ký tên host của DNS server” — đó là <b>NS</b>, không phải MX.",
    "ARP là IP → MAC (không phải MAC → IP, cũng không phải tên → IP như DNS).",
    "リバースプロキシ và proxy thường khác nhau ở <b>hướng</b>: ngoài → trong (reverse) và trong → ngoài (forward).",
    "VLAN giới hạn phạm vi <b>broadcast</b>; nó không chống vòng lặp — việc đó là của スパニングツリープロトコル."
   ],
   "example": {
    "q": "PCを社内LANに接続し、外部のwww.example.comを開く。IPv4を使用し、キャッシュが空でDNSサーバは別のネットワークにあるとする。DHCP、ARP、DNSの役割と利用順序を説明せよ。",
    "a": "<ol><li><b>DHCP</b>: PC chưa có địa chỉ nên broadcast xin cấp → nhận IP, サブネットマスク, デフォルトゲートウェイ và địa chỉ DNS server.</li><li><b>ARP</b>: muốn gửi bất kỳ gói IP nào ra ngoài mạng của mình, khung Ethernet phải ghi MAC của デフォルトゲートウェイ → hỏi ARP “IP của gateway có MAC là gì?”. Kết quả được lưu trong bảng ARP để dùng lại.</li><li><b>DNS</b>: hỏi DNS server record <b>A</b> của www.example.com → nhận địa chỉ IP của Web server (<b>正引き</b>).</li><li>Gửi yêu cầu: header Ethernet ghi MAC của gateway, header IP ghi IP của Web server. Qua mỗi router, MAC được thay theo từng chặng, còn IP đích giữ nguyên. Nếu không tới được, router có thể gửi lại thông báo lỗi <b>ICMP</b>; kiểm tra khả năng tới đích bằng <code>ping</code>.</li></ol><p>(Nếu DNS server nằm cùng LAN thì bước ARP đầu tiên là để tìm MAC của chính DNS server.)</p>"
   },
   "quiz": [
    {
     "q": "DNSのMXレコードに登録する情報はどれか。",
     "choices": [
      "ホスト名に対応するIPv4アドレス",
      "そのドメインを管理するDNSサーバ名",
      "ホストの別名に対応する正式名",
      "そのドメイン宛てのメールを受け取るサーバのホスト名"
     ],
     "answer": 3,
     "explain": "MX (Mail eXchange) chỉ ra mail server nhận mail cho domain. A là record A; B là record NS — chính là lựa chọn sai đã xuất hiện trong đề; C là CNAME."
    },
    {
     "q": "リバースプロキシの説明はどれか。",
     "choices": [
      "社内PCから外部Webサイトへの通信を中継する",
      "インターネットからの要求を受けて背後のWebサーバに転送する",
      "IPアドレスからMACアドレスを調べる",
      "複数のL2スイッチ間でのフレームのループを防ぐ"
     ],
     "answer": 1,
     "explain": "Reverse proxy đứng trước Web server, nhận truy cập từ Internet rồi chuyển vào trong (令和7年度秋期 問31). A là proxy thường (forward proxy) — khác hướng, đúng là bẫy đề hay gài. C là ARP, D là スパニングツリープロトコル."
    }
   ]
  },
  {
   "idx": 49,
   "t": 4534,
   "title_ja": "無線LAN と IoT の通信",
   "title_vi": "Wi-Fi, IoT (BLE, LPWA) và tính thời gian truyền (bài tập 22)",
   "body": "<p><b>Vô tuyến và IoT</b> — các thuật ngữ đã ra đề:</p><ul><li><b>IEEE 802.11ac</b>: chuẩn Wi-Fi dùng băng tần 5GHz (令和3年度春期).</li><li><b>Kênh băng 2.4GHz</b>: các kênh cách nhau 5MHz nhưng mỗi kênh rộng khoảng 20MHz, nên kênh kề nhau chồng lấn. Các access point cạnh nhau phải đặt kênh cách xa như <b>1, 6, 11</b> để tránh nhiễu.</li><li><b>BLE</b> (Bluetooth Low Energy): cự ly ngắn, tiết kiệm điện, dùng cho mạng cá nhân không dây — 無線PAN (令和3年度春期).</li><li><b>LPWA</b> (Low Power Wide Area): đúng như tên gọi — điện năng thấp và phủ rộng; một trạm gốc phủ được vùng lớn (令和7年度秋期 問73). Phân biệt: BLE = gần + tiết kiệm điện; LPWA = xa + tiết kiệm điện.</li><li><b>ハンドオーバー</b>: đang di chuyển vẫn giữ kết nối và chuyển sang trạm gốc khác (令和5年度春期 問35).</li></ul><p><b>Tính thời gian truyền</b> — theo thống kê của bài giảng, dạng này ra ở <b>4/10 kỳ</b>. Công thức duy nhất cần nhớ:</p><div class=\"formula\">伝送時間 = データ量（ビット）÷（回線速度 × 伝送効率）<br>1バイト = 8ビット、1Mビット/秒 = 10⁶ ビット/秒</div><p><b>伝送効率</b> (hiệu suất truyền) là tỉ lệ băng thông thực sự dùng được cho dữ liệu — phần còn lại tốn cho thông tin điều khiển (header…). Hai lỗi kinh điển: quên đổi byte ra bit (× 8) và nhân thay vì chia cho hiệu suất. Bài mẫu là 令和5年度秋期 問31: LAN 100Mビット/秒, hiệu suất 50%, gửi 1,000 bức điện, mỗi bức 1,000 byte.</p><p><b>Bài lỗi bit</b> (令和6年度春期 問33 và 令和7年度秋期 問35, ra với cùng số liệu): khi tỉ lệ lỗi bit p rất nhỏ, xác suất một gói n bit bị lỗi ≈ n × p; nhân với số gói là ra số gói lỗi kỳ vọng. Lời giải đầy đủ ở <b>演習22</b> bên dưới.</p>",
   "key": [
    "<b>802.11ac</b> dùng băng 5GHz; ở băng 2.4GHz, các AP cạnh nhau dùng kênh <b>1, 6, 11</b> để tránh nhiễu.",
    "<b>BLE</b> là cự ly ngắn + tiết kiệm điện (無線PAN); <b>LPWA</b> là phủ rộng + tiết kiệm điện.",
    "<b>伝送時間 = データ量(ビット) ÷ (回線速度 × 伝送効率)</b>; nhớ × 8 khi đổi byte sang bit.",
    "Số gói lỗi kỳ vọng ≈ (số bit mỗi gói × tỉ lệ lỗi bit) × số gói, khi tỉ lệ lỗi rất nhỏ."
   ],
   "terms": [
    [
     "伝送効率",
     "でんそうこうりつ",
     "Hiệu suất truyền",
     "Tỉ lệ băng thông thực dùng cho dữ liệu (phần còn lại cho điều khiển)."
    ],
    [
     "ビット誤り率",
     "ビットあやまりりつ",
     "Tỉ lệ lỗi bit (BER)",
     "Xác suất một bit bị truyền sai; 0.0001% = 10⁻⁶."
    ],
    [
     "LPWA",
     "",
     "Mạng diện rộng công suất thấp",
     "Low Power Wide Area: phủ vùng rộng với điện năng rất thấp, cho thiết bị IoT."
    ],
    [
     "BLE",
     "",
     "Bluetooth năng lượng thấp",
     "Truyền cự ly ngắn, tiết kiệm điện; dùng cho 無線PAN."
    ],
    [
     "ハンドオーバー",
     "",
     "Chuyển giao (handover)",
     "Giữ kết nối khi di chuyển từ vùng phủ của trạm gốc này sang trạm khác."
    ]
   ],
   "images": [
    {
     "src": "img/s0139.jpg",
     "caption": "Thuật ngữ vô tuyến/IoT: 802.11ac, kênh 2.4GHz (1・6・11), BLE, LPWA, ハンドオーバー."
    },
    {
     "src": "img/s0141.jpg",
     "caption": "Đề 演習22: thời gian truyền (令和5年度秋期 問31) và số gói lỗi (令和6年度春期 問33・令和7年度秋期 問35)."
    },
    {
     "src": "img/s0142.jpg",
     "caption": "Đáp án 演習22: 0.16 giây và khoảng 120 gói, kèm giá trị chính xác 0.01193."
    }
   ],
   "traps": [
    "Quên × 8 (byte → bit) làm kết quả nhỏ đi 8 lần.",
    "Hiệu suất 50% nghĩa là tốc độ thực chỉ còn một nửa → thời gian <b>tăng gấp đôi</b>; đừng nhân thời gian với 0.5.",
    "0.0001% = 0.000001 = 10⁻⁶ (phải chia thêm 100 vì là phần trăm), không phải 10⁻⁴.",
    "BLE và LPWA đều tiết kiệm điện; khác nhau ở cự ly — BLE gần, LPWA xa."
   ],
   "example": {
    "q": "⑴ 100Mビット/秒、伝送効率50％のLANで1,000バイトの電文を1,000件送る。何秒かかるか。⑵ ビット誤り率が0.0001％の回線で1,500バイトのパケットを1万個送る。誤りを含むパケット数の期待値を近似せよ。",
    "a": "<p><b>(1)</b></p><div class=\"formula\">Dữ liệu = 1,000 × 1,000 byte × 8 = 8 × 10⁶ bit<br>Tốc độ thực = 100 × 10⁶ × 0.5 = 5 × 10⁷ bit/giây<br>Thời gian = 8 × 10⁶ ÷ (5 × 10⁷) = 0.16 giây</div><p><b>(2)</b></p><div class=\"formula\">1 gói = 1,500 × 8 = 12,000 bit<br>ビット誤り率 = 0.0001% = 10⁻⁶<br>P(gói có lỗi) ≈ 12,000 × 10⁻⁶ = 0.012<br>Số gói lỗi ≈ 0.012 × 10,000 = 120 gói</div><p>Chính xác thì P = 1 − (1 − 10⁻⁶)^12000 ≈ 0.01193, tức khoảng 119 gói; vì tỉ lệ lỗi rất nhỏ nên phép nhân xấp xỉ là đủ để chọn đáp án <b>khoảng 120</b>.</p>"
   },
   "quiz": [
    {
     "q": "64kビット/秒、伝送効率80％の回線で2Mバイトのファイルを転送する。何秒かかるか。1Mバイト＝10⁶バイト、1kビット＝10³ビットとする。",
     "choices": [
      "約39秒",
      "200秒",
      "250秒",
      "312.5秒"
     ],
     "answer": 3,
     "explain": "Dữ liệu = 2 × 10⁶ × 8 = 1.6 × 10⁷ bit; tốc độ thực = 64 × 10³ × 0.8 = 51,200 bit/giây; 1.6 × 10⁷ ÷ 51,200 = 312.5 giây. “Khoảng 39 giây” là quên × 8; 250 giây là quên hiệu suất; 200 giây là nhân với hiệu suất thay vì chia."
    },
    {
     "q": "IoT向けの無線通信で、一つの基地局で広い範囲をカバーし、低消費電力で通信できる技術の総称はどれか。",
     "choices": [
      "BLE",
      "LPWA",
      "IEEE 802.11ac",
      "ハンドオーバー"
     ],
     "answer": 1,
     "explain": "LPWA = Low Power Wide Area: tiết kiệm điện + phủ rộng (令和7年度秋期 問73). BLE cũng tiết kiệm điện nhưng chỉ ở cự ly ngắn; 802.11ac là Wi-Fi 5GHz; ハンドオーバー là việc chuyển trạm gốc khi di chuyển, không phải một công nghệ truyền."
    }
   ]
  },
  {
   "idx": 50,
   "t": 4668,
   "title_ja": "演習23：パケットの分割",
   "title_vi": "Bài tập 23: chia gói tin theo MTU",
   "body": "<p><b>MTU</b> (Maximum Transmission Unit) là kích thước tối đa của <b>một gói IP</b> có thể gửi qua một mạng; với Ethernet thường là 1,500 byte. Điểm mấu chốt: MTU tính <b>toàn bộ gói IP</b> — gồm IPヘッダー + TCPヘッダー + dữ liệu — nhưng <b>không gồm</b> header Ethernet (14 byte) và trailer FCS (4 byte) bọc bên ngoài.</p><div class=\"formula\">Dữ liệu tối đa mỗi gói = MTU − IPヘッダー − TCPヘッダー<br>= 1,500 − 20 − 20 = 1,460 byte</div><p>Phần dữ liệu tối đa mà TCP nhét được vào một gói như vậy gọi là <b>MSS</b> (Maximum Segment Size). Dữ liệu lớn hơn MSS sẽ được chia thành nhiều gói: gói đầu chở đầy 1,460 byte, phần dư sang gói sau.</p><p><b>演習23</b> (令和7年度春期 問30) đúng là dạng này. Đề gốc còn cho thêm độ dài header và trailer của Ethernet, nhưng vì chúng nằm ngoài MTU nên <b>không dùng đến</b>. Bài giảng nhấn mạnh: cài số liệu thừa là kiểu bẫy quen thuộc của đề tính toán — trước khi bấm máy, hãy xác định đại lượng nào nằm trong định nghĩa. Nếu trừ nhầm cả 14 + 4 byte, bạn sẽ ra 1,442 byte cho gói đầu và 558 byte cho gói thứ hai — đúng loại số mà người ra đề thích đặt làm lựa chọn gây nhiễu.</p><p>Ngược lại, chỉ khi đề hỏi kích thước <em>khung Ethernet</em> trên đường truyền thì mới cộng thêm 14 + 4 = 18 byte: gói thứ hai có kích thước gói IP 540 + 40 = 580 byte, tức khung Ethernet 598 byte.</p>",
   "key": [
    "<b>MTU</b> là kích thước tối đa của gói IP (gồm header IP + header TCP + dữ liệu), không gồm header/trailer của Ethernet.",
    "Dữ liệu mỗi gói = 1,500 − 20 − 20 = <b>1,460 byte</b> (MSS), nên 2,000 byte được chia thành 1,460 + <b>540</b>.",
    "Đề tính toán hay cài số liệu thừa (header 14 byte, trailer 4 byte của Ethernet) — hãy xác định định nghĩa trước khi tính."
   ],
   "terms": [
    [
     "MTU",
     "エムティーユー",
     "Đơn vị truyền tối đa",
     "Kích thước tối đa của một gói IP trên mạng (Ethernet: 1,500 byte)."
    ],
    [
     "MSS",
     "エムエスエス",
     "Kích thước đoạn tối đa",
     "Phần dữ liệu tối đa của TCP trong một gói = MTU − header IP − header TCP."
    ],
    [
     "イーサネットヘッダー",
     "",
     "Header Ethernet",
     "14 byte (MAC đích, MAC nguồn, type) bọc ngoài gói IP, nằm ngoài MTU."
    ],
    [
     "トレーラー",
     "",
     "Phần đuôi khung (FCS)",
     "4 byte kiểm tra lỗi ở cuối khung Ethernet, nằm ngoài MTU."
    ]
   ],
   "images": [
    {
     "src": "img/s0143.jpg",
     "caption": "Đề 演習23: MTU 1,500 byte, gửi 2,000 byte qua TCP/IPv4 với header TCP 20 byte và IP 20 byte."
    },
    {
     "src": "img/s0144.jpg",
     "caption": "Đáp án 演習23: 1,460 byte ở gói đầu, 540 byte ở gói thứ hai; MTU không gồm header 14 byte và trailer 4 byte."
    }
   ],
   "traps": [
    "Trừ cả header Ethernet (14) và trailer (4) khỏi MTU → ra 1,442 / 558 byte: sai, vì MTU không bao gồm chúng.",
    "Chỉ trừ một header (20 byte) → ra 1,480 / 520 byte: sai, phải trừ cả header IP lẫn header TCP.",
    "Đề hỏi <b>dữ liệu</b> trong gói thứ hai (540), không phải kích thước gói thứ hai (580) — đọc kỹ đại lượng được hỏi."
   ],
   "example": {
    "q": "MTUが1,500バイトのIPv4網でTCPを使い、2,000バイトのデータを送る。TCPヘッダーとIPヘッダーは各20バイトとする。最初のパケットに最大限のデータを格納したとき、2番目に入るデータは何バイトか。",
    "a": "<ol><li>MTU là giới hạn của <b>cả gói IP</b> (IPヘッダー + TCPヘッダー + dữ liệu).</li><li>Dữ liệu tối đa của gói đầu: 1,500 − 20 − 20 = <b>1,460 byte</b>.</li><li>Phần còn lại cho gói thứ hai: 2,000 − 1,460 = <b>540 byte</b>.</li></ol><p>Kiểm tra: 1,460 + 540 = 2,000 ✔. Gói thứ hai có tổng kích thước 540 + 40 = 580 byte ≤ 1,500 nên không phải chia tiếp. Header (14 byte) và trailer (4 byte) của Ethernet cho trong đề gốc không dùng đến.</p>"
   },
   "quiz": [
    {
     "q": "MTUが1,500バイトのIPv4網でTCPを使い、3,000バイトのデータを送る。TCPとIPのヘッダーは各20バイトで、先頭から最大限にデータを詰める。パケット数と最後のデータ長はどれか。",
     "choices": [
      "2個、1,540バイト",
      "3個、116バイト",
      "3個、80バイト",
      "2個、1,500バイト"
     ],
     "answer": 2,
     "explain": "Mỗi gói chở tối đa 1,500 − 40 = 1,460 byte → 1,460 + 1,460 + 80 = 3,000 → 3 gói, gói cuối 80 byte. “116 byte” là do trừ nhầm cả 18 byte header/trailer Ethernet (1,442 × 2 = 2,884; 3,000 − 2,884 = 116). Hai lựa chọn “2 gói” đều làm gói vượt quá MTU."
    },
    {
     "q": "イーサネット上でIP通信を行う場合のMTUの説明はどれか。",
     "choices": [
      "分割せずに送信できるIPパケットの最大長",
      "ヘッダーとトレーラーを含むフレーム全体の最大長",
      "TCPセグメントのデータ部分だけの最大長",
      "1秒間に送れるビット数の上限"
     ],
     "answer": 0,
     "explain": "MTU = kích thước tối đa của gói IP (đã gồm header IP). B sai vì header/trailer Ethernet nằm ngoài MTU; C là định nghĩa của MSS; D là tốc độ đường truyền (帯域)."
    }
   ]
  }
 ]
});
