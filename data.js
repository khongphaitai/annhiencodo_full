/* ================================================================
   AN NHIÊN CỐ ĐÔ — FILE DỮ LIỆU  (data.js)
   ================================================================
   Mọi sản phẩm và combo đều nằm trong file này.
   Sửa giá / tên / mô tả / ảnh / quà tặng kèm -> chỉ sửa file này,
   KHÔNG cần đụng vào script.js, styles.css hay index.html.

   ----- GIẢI THÍCH CÁC DÒNG (để khỏi phải đoán) -----
   "cardTitle" : tên combo hiện trên thẻ ngoài trang
   "cardText"  : mô tả ngắn hiện trên thẻ
   "title"     : tiêu đề lớn trong popup
   "sub"       : dòng mô tả dưới tiêu đề trong popup
   "photo"     : ảnh chính (nằm trong thư mục assets/images)
   "pills"     : các nút dung tích / phân loại (to trước, nhỏ sau)
   "pillPhotos": ảnh đổi theo từng nút pills (chỉ cao tràm có)
   "prices"    : giá theo từng nút dung tích, xếp cùng thứ tự với
                 "pills" (nến: gốm 275 trước...). Khách bấm dung
                 tích nào, popup hiện giá của dung tích đó.
   "price"     : giá cố định (chỉ máy phun sương, 3 màu đồng giá)
   "pillNotes" : dòng chú thích nhỏ cạnh giá theo dung tích
                 (nến thơm: thời gian cháy)
   "thumbs"    : các ảnh nhỏ để khách bấm đổi mùi trong popup
   "photos"    : (chỉ nến thơm) 3 ảnh của 1 mùi, xếp theo đúng thứ tự
                 nút dung tích [gốm 275, thủy tinh 240, thủy tinh 170].
                 Chỗ nào chưa có ảnh thì để trống "" -> web tự hiện
                 ảnh "Ảnh đang cập nhật". Có ảnh rồi thì chỉ cần điền
                 đường dẫn vào giữa cặp dấu ngoặc kép đó.
   "pillsLabel": chữ tiêu đề trên hàng nút chọn (mặc định "Dung tích",
                 máy xông là "Chọn mẫu")
   "pillSpecs" : (chỉ máy xông) thông số kỹ thuật theo từng mẫu,
                 xếp cùng thứ tự với "pills"
   "specs"     : (chỉ máy phun sương) các ô thông số kỹ thuật hiện
                 trong popup thay cho nút dung tích, không bấm được
   "thumbsLabel": chữ tiêu đề trên hàng ảnh nhỏ (mặc định
                 "Các mùi hương khác", máy phun sương là "Các màu máy")
   "rows"      : các mục nội dung trong popup combo
                 ("head" = tiêu đề mục, "body" = nội dung)

   ----- THÊM 1 COMBO MỚI -----
   1) Chép ảnh combo vào thư mục assets/images/
   2) Copy nguyên 1 khối combo (từ dòng "combo1" tới hết khối của nó),
      dán xuống dưới, đổi tên thành "combo3" (nhớ dấu phẩy ngăn cách)
   3) Sửa chữ trong khối mới theo combo của bạn
   4) Lưu file, up đúng file data.js này lên GitHub -> xong,
      thẻ combo ở mục "Các combo hiện có" tự xuất hiện.

   ----- XÓA 1 COMBO -----
   Xóa nguyên khối của nó trong file này là xong.
   (Hình tam giác ở mục "Combo & quà tặng" đang trỏ vào combo1;
   muốn gắn tam giác cho combo khác thì nhắn Muse nhé.)
   ================================================================ */

const PRODUCTS = {
  /* ==================== NẾN THƠM ==================== */
  "candle": {
    "title": "Nến thơm 8 mùi hương bản địa",
    "sub": "Cốc nến làm từ gốm và mùi hương Sứ tự nhiên",
    "photo": "assets/images/popup-candle-su-gom.jpg",
    "pills": [
      "Gốm 275 gr",
      "Thủy Tinh 240gr",
      "Thủy Tinh 170gr"
    ],
    "prices": [
      "458.000đ",
      "358.000đ",
      "258.000đ"
    ],
    "pillNotes": [
      "Thời gian cháy 45 – 50 giờ",
      "Thời gian cháy 35 – 40 giờ",
      "Thời gian cháy 25 – 30 giờ"
    ],
    "thumbs": [
      {
        "photo": "assets/images/popup-candle-su-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Sứ tự nhiên",
        "photos": [
          "assets/images/popup-candle-su-gom.jpg",
          "assets/images/popup-candle-su-tt240.jpg",
          "assets/images/popup-candle-su-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-dinhhuong-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Đinh Hương tự nhiên",
        "photos": [
          "assets/images/popup-candle-dinhhuong-gom.jpg",
          "assets/images/popup-candle-dinhhuong-tt240.jpg",
          "assets/images/popup-candle-dinhhuong-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-nhai-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Nhài tự nhiên",
        "photos": [
          "assets/images/popup-candle-nhai-gom.jpg",
          "assets/images/popup-candle-nhai-tt240.jpg",
          "assets/images/popup-candle-nhai-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-que-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Quế tự nhiên",
        "photos": [
          "assets/images/popup-candle-que-gom.jpg",
          "assets/images/popup-candle-que-tt240.jpg",
          "assets/images/popup-candle-que-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-sen-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Sen tự nhiên",
        "photos": [
          "assets/images/popup-candle-sen-gom.jpg",
          "assets/images/popup-candle-sen-tt240.jpg",
          "assets/images/popup-candle-sen-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-buoi-tt240.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Bưởi tự nhiên",
        "photos": [
          "assets/images/popup-candle-buoi-gom.jpg",
          "assets/images/popup-candle-buoi-tt240.jpg",
          "assets/images/popup-candle-buoi-tt170.jpg",
          "assets/images/popup-candle-buoi-tt275.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-sachanh-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Sả Chanh tự nhiên",
        "photos": [
          "assets/images/popup-candle-sachanh-gom.jpg",
          "assets/images/popup-candle-sachanh-tt240.jpg",
          "assets/images/popup-candle-sa-chanh-tt170.jpg"
        ]
      },
      {
        "photo": "assets/images/popup-candle-tram-gom.jpg",
        "title": "Nến thơm 8 mùi hương bản địa",
        "sub": "Cốc nến làm từ gốm và mùi hương Tràm tự nhiên",
        "photos": [
          "assets/images/popup-candle-tram-gom.jpg",
          "assets/images/popup-candle-tram-tt240.jpg",
          "assets/images/popup-candle-tram-tt170.jpg"
        ]
      }
    ]
  },
  /* ==================== TINH DẦU ==================== */
  "oil": {
    "title": "Tinh dầu thơm Cố Đô",
    "sub": "Đinh Hương — tinh dầu mùi gỗ quý hiếm.",
    "photo": "assets/images/popup-oil-main.jpg",
    "pills": [
      "50ml",
      "20ml"
    ],
    "prices": [
      "286.000đ",
      "176.000đ"
    ],
    "thumbs": [
      {
        "photo": "assets/images/popup-oil-main.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Đinh Hương — tinh dầu mùi gỗ quý hiếm."
      },
      {
        "photo": "assets/images/popup-oil-tram.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Tràm — tinh dầu mùi gỗ ấm áp, thư giãn."
      },
      {
        "photo": "assets/images/popup-oil-tung.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Tùng — tinh dầu mùi gỗ thanh mát, trong lành."
      },
      {
        "photo": "assets/images/popup-oil-que.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Quế — tinh dầu mùi quế cay ấm, đậm hương Cố Đô."
      },
      {
        "photo": "assets/images/popup-oil-sachanh.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Sả Chanh — tinh dầu tươi mát, sảng khoái."
      },
      {
        "photo": "assets/images/popup-oil-buoi.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Bưởi — tinh dầu hương bưởi thanh mát, nhẹ nhàng thư thái."
      },
      {
        "photo": "assets/images/popup-oil-cam.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Cam — tinh dầu hương cam ngọt dịu, ấm áp dễ chịu."
      },
      {
        "photo": "assets/images/popup-oil-bacha.jpg",
        "title": "Tinh dầu thơm Cố Đô",
        "sub": "Bạc Hà — tinh dầu bạc hà mát lạnh, sảng khoái tỉnh táo."
      }
    ]
  },
  /* ==================== CAO TRÀM ==================== */
  "caotram": {
    "title": "Cao Tràm Thảo Mộc",
    "sub": "Cô đặc từ tinh túy tràm Huế và thảo mộc tự nhiên — dịu ấm, lành tính cho những ngày trở gió, tiện mang theo bên mình.",
    "photo": "assets/images/popup-caotram-30g.png",
    "pills": [
      "30g",
      "10g"
    ],
    "prices": [
      "95.000đ",
      "45.000đ"
    ],
    "pillPhotos": [
      "assets/images/popup-caotram-30g.png",
      "assets/images/popup-caotram-10g.jpg"
    ],
    "thumbs": []
  },
  /* ==================== MÁY PHUN SƯƠNG TINH DẦU Ô TÔ ==================== */
  "diffuser": {
    "title": "Máy phun sương tinh dầu ô tô",
    "sub": "Máy phun sương nhỏ gọn đặt vừa khay cốc trên xe, dùng cùng tinh dầu An Nhiên Cố Đô — hương thơm lan nhẹ khắp khoang lái, cho mỗi chuyến đi thêm thư thái.",
    "photo": "assets/images/popup-diffuser-den.jpg",
    "price": "286.000đ",
    "specs": [
      "Dung tích 100ml",
      "Nặng 0,2kg",
      "Sạc USB Type-C",
      "Công suất 9W",
      "Độ ồn 36dB"
    ],
    "thumbsLabel": "Các màu máy",
    "thumbs": [
      {
        "photo": "assets/images/popup-diffuser-den.jpg",
        "title": "Máy phun sương tinh dầu ô tô",
        "sub": "Màu Đen — sang trọng, hợp mọi nội thất xe."
      },
      {
        "photo": "assets/images/popup-diffuser-van-go-sang.jpg",
        "title": "Máy phun sương tinh dầu ô tô",
        "sub": "Màu Vân gỗ sáng — ấm áp, gần gũi như gỗ thật."
      },
      {
        "photo": "assets/images/popup-diffuser-nau-dam-van-go.jpg",
        "title": "Máy phun sương tinh dầu ô tô",
        "sub": "Màu Nâu đậm vân gỗ — trầm ấm, đẳng cấp."
      }
    ]
  },
  /* ==================== MÁY XÔNG TINH DẦU (TRONG NHÀ) ==================== */
  "xong": {
    "title": "Máy xông tinh dầu",
    "sub": "Máy xông siêu âm cho phòng ngủ, phòng khách — đèn LED 7 màu tự chuyển đổi, điều khiển từ xa tiện lợi, hương tinh dầu lan đều khắp không gian.",
    "photo": "assets/images/popup-xong-tulip-ran.jpg",
    "pillsLabel": "Chọn mẫu",
    "pills": [
      "Tulip Rạn",
      "Tulip Đen - Vàng",
      "Tulip Nan sọc",
      "Tulip Lưới",
      "Trụ trắng"
    ],
    "prices": [
      "286.000đ",
      "276.000đ",
      "326.000đ",
      "326.000đ",
      "186.000đ"
    ],
    "pillPhotos": [
      "assets/images/popup-xong-tulip-ran.jpg",
      "assets/images/popup-xong-tulip-den-vang.jpg",
      "assets/images/popup-xong-tulip-nan-soc.jpg",
      "assets/images/popup-xong-tulip-luoi.jpg",
      "assets/images/popup-xong-tru-trang.jpg"
    ],
    "pillSpecs": [
      ["Dung tích 550ml", "Công suất 16W", "Hẹn giờ 1/3/6 giờ", "Hết nước tự ngắt", "Đèn LED 7 màu", "Điều khiển từ xa", "Độ ồn 36dB"],
      ["Dung tích 550ml", "Công suất 16W", "Hẹn giờ 1/3/6 giờ", "Hết nước tự ngắt", "Đèn LED 7 màu", "Điều khiển từ xa", "Độ ồn 36dB"],
      ["Dung tích 550ml", "Công suất 16W", "Hẹn giờ 1/3/6 giờ", "Hết nước tự ngắt", "Đèn LED 7 màu", "Điều khiển từ xa", "Độ ồn 36dB"],
      ["Dung tích 550ml", "Công suất 16W", "Hẹn giờ 1/3/6 giờ", "Hết nước tự ngắt", "Đèn LED 7 màu", "Điều khiển từ xa", "Độ ồn 36dB"],
      ["Dung tích 300ml", "Công suất 8W", "Hẹn giờ 1/2/3 giờ", "Đèn LED 7 màu", "Điều khiển từ xa", "Độ ồn 36dB"]
    ],
    "thumbs": []
  },
  /* ==================== BỘ DỤNG CỤ CẮT BẤC NẾN ==================== */
  "catbac": {
    "title": "Bộ dụng cụ cắt bấc nến",
    "sub": "Sau mỗi lần thắp, cắt ngắn bấc nến trước khi thắp lại giúp ngọn lửa cháy đều, ổn định và tránh khói đen ám cốc. Bộ gồm móc tim nến căn chỉnh bấc và kéo cắt bấc gọn gàng, đựng trong hộp quà sang trọng.",
    "photo": "assets/images/popup-cat-bac.jpg",
    "price": "210.000đ",
    "specs": [
      "Móc tim nến",
      "Kéo cắt bấc",
      "Hộp quà tặng"
    ],
    "thumbs": []
  }
};


const COMBOS = {
  /* ==================== COMBO 1 ==================== */
  "combo1": {
    "cardTitle": "Combo 1 — Hộp quà sang trọng",
    "cardText": "Cốc nến thơm kèm hộp diêm thủ công, thiệp cảm ơn viết tay và hộp quà trang trí chỉn chu — sẵn sàng để trao tặng.",
    "photo": "assets/images/featured-gift.jpg",
    "alt": "Combo 1 — Hộp quà sang trọng",
    "rows": [
      {
        "head": "Cốc nến & hộp diêm thủ công",
        "body": "Một cốc nến thơm cao cấp của An Nhiên Cố Đô (mùi hương tùy chọn) kèm hộp diêm thủ công, tiện dụng mỗi khi thắp nến."
      },
      {
        "head": "Thiệp cảm ơn & hướng dẫn sử dụng",
        "body": "Thiệp cảm ơn viết tay cùng tờ hướng dẫn sử dụng và bảo quản sản phẩm, giúp món quà thêm trọn vẹn và tinh tế."
      },
      {
        "head": "Hộp & đồ trang trí",
        "body": "Hộp quà sang trọng, trang trí chỉn chu với hoa khô và phụ kiện mang dấu ấn Cố Đô — sẵn sàng để trao tặng ngay."
      }
    ]
  },
  /* COMBO 2 */
  "combo2": {
    "cardTitle": "Combo 2 — Nến gốm Bát Tràng",
    "cardText": "Set nến gốm Bát Tràng bao gồm 2 nến đi kèm, cùng các quà tặng nhỏ — sẵn sàng để trao tặng.",
    "photo": "assets/images/combo-2.jpg",
    "alt": "Combo 2 — Nến gốm Bát Tràng",
    /* Giá combo: price = giá bán, oldPrice = giá gốc gạch ngang, saleOff = nhãn giảm.
       Combo nào chưa có giá thì bỏ trống 3 dòng này, web tự ẩn. */
    "price": "1.143.000đ",
    "oldPrice": "1.345.000đ",
    "saleOff": "-15%",
    "rows": [
      {
        "head": "Nên tặng vào dịp nào?",
        "body": "Set nến gốm Bát Tràng được kể trên phù hợp với tất cả mọi người, không kể giới tính, tuổi tác thế nên combo này hoàn hảo trong mọi dịp lễ, sự kiện. Người tặng thể hiện sự yêu quý của mình và chú trọng đến sức khỏe của người nhận!"
      },
      {
        "head": "Chi tiết combo",
        "body": "Combo được đóng gói bằng túi xách tay. Bên trong bao gồm 2 mùi nến 275g khách tự kết hợp (mặc định là Sả Chanh và Sứ), 1 máy xông tinh dầu trong nhà, và 1 cốc nến 24g mùi Sả Chanh cùng lọ tinh dầu khuếch tán. Ngoài ra còn thiệp cảm ơn và bản hướng dẫn sử dụng."
      },
      {
        "head": "Mua ở đâu?",
        "body": "Bạn có thể qua địa chỉ Số 6, Ngách 2/20, Phường Hoàng Liệt, Thành phố Hà Nội, Việt Nam để lựa chọn trực tiếp. Hoặc đặt hàng qua Shopee và Zalo nơi chúng tôi tiếp nhận giải đáp ngay lập tức!"
      }
    ]
  }
};
