學習啟航 - 純前端網站 Demo

已完成內容：
1. 將原本 templates.zip 內的 Thymeleaf 頁面方向改成純前端 HTML / CSS / JavaScript。
2. 所有資料都放在 assets/js/data.js，包含課程、講師、影片、會員、訂單、付款紀錄。
3. 可直接開啟 index.html，不需要 Spring Boot、不需要資料庫。
4. 可部署到 GitHub Pages、Render Static Site、Netlify、Vercel 靜態網站。

主要頁面：
- index.html：首頁
- courses.html：課程總覽，可搜尋與分類篩選
- course-detail.html?id=1：課程詳情
- teachers.html：講師介紹
- teacher-detail.html?id=1：講師詳情
- login.html / register.html：登入與註冊 Demo
- my-courses.html：我的課程
- watch.html?courseId=1：觀看課程
- payment-checkout.html?id=1：付款確認 Demo
- payment-success.html / payment-fail.html：付款結果頁

後台頁面：
- admin/dashboard.html：後台首頁
- admin/courses.html：課程管理
- admin/course-form.html：新增/編輯課程 Demo
- admin/course-videos.html?courseId=1：課程影片管理
- admin/teachers.html：講師管理
- admin/users.html：會員管理
- admin/orders.html：訂單管理
- admin/payment-logs.html：付款紀錄
- admin/sales.html：銷售統計

注意：
- 這是純前端 Demo，所有表單儲存、登入、付款都不會真的送到後端。
- 圖片使用線上 Unsplash 圖片 URL，需要網路才會顯示。
- 若要上 GitHub Pages，直接把整個資料夾內容推上去即可。
