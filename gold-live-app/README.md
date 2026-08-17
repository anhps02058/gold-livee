# GOLD LIVE

Website theo dõi giá vàng SJC, PNJ, DOJI và XAU/USD.

## Chạy máy tính

Yêu cầu: Node.js 18+.

```bash
cd gold-live-app
npm start
```

Sau đó mở: http://localhost:3000

Không cần `npm install` vì app dùng Node.js thuần.

## Dữ liệu

App dùng API công khai của giavang.now:
- Giá hiện tại: `/api/prices`
- Lịch sử: `/api/prices?type=XAUUSD&days=1..30`

Server có proxy `/api/prices` và `/api/history` để website không phải gọi upstream trực tiếp.

API hiện công bố dữ liệu cập nhật khoảng 5 phút, nên đây là "realtime theo nguồn dữ liệu", không phải tick-by-tick exchange feed.

## Deploy

Có thể chạy trên VPS/Render/Railway/Fly.io hoặc server Node.js bất kỳ:

`npm start`

Đặt biến môi trường `PORT` nếu nền tảng cấp port riêng.
