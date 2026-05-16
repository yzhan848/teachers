
window.fakeDB = {
  teachers: [
    {id:1,name:'林育德',title:'數據分析與商業決策講師',photoUrl:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900',bio:'10 年資料分析與 BI 專案經驗，擅長將 Excel、SQL 與視覺化工具整合成可落地的決策流程。',status:'ACTIVE',rating:4.9},
    {id:2,name:'張嘉容',title:'效率管理與 Notion 工作流顧問',photoUrl:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900',bio:'協助個人工作者與團隊建立可持續的任務管理、知識庫與專案追蹤系統。',status:'ACTIVE',rating:4.8},
    {id:3,name:'陳柏宇',title:'影音創作與手機攝影講師',photoUrl:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900',bio:'專長短影音腳本、拍攝、剪輯與社群素材規劃，帶學員從零完成作品集。',status:'ACTIVE',rating:4.9},
    {id:4,name:'王品萱',title:'前端設計與 UI 實作講師',photoUrl:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900',bio:'熟悉 HTML、CSS、JavaScript 與響應式切版，課程重視實作、細節與商業網站轉換。',status:'ACTIVE',rating:4.7}
  ],
  courses: [
    {id:1,title:'Excel 到 Power BI：商業數據分析實戰',category:'數據分析',teacherId:1,price:3600,level:'入門到進階',duration:'8 小時 20 分',students:1268,status:'PUBLISHED',coverUrl:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200',description:'從資料清理、樞紐分析、圖表到 Power BI 儀表板，建立完整商業分析流程。'},
    {id:2,title:'Notion 高效工作術：打造個人管理系統',category:'效率管理',teacherId:2,price:2200,level:'入門',duration:'5 小時 40 分',students:936,status:'PUBLISHED',coverUrl:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200',description:'建立任務、筆記、專案、目標追蹤與自動化模板，讓工作與生活更有系統。'},
    {id:3,title:'手機攝影與短影音剪輯全攻略',category:'影音創作',teacherId:3,price:2980,level:'入門',duration:'6 小時 10 分',students:1582,status:'PUBLISHED',coverUrl:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200',description:'掌握光線、構圖、腳本、拍攝與剪輯流程，完成可上架社群的短影音作品。'},
    {id:4,title:'HTML/CSS RWD 商業網站切版實戰',category:'網站開發',teacherId:4,price:4200,level:'入門到中階',duration:'10 小時 30 分',students:784,status:'PUBLISHED',coverUrl:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200',description:'以真實品牌頁為案例，學會排版、卡片、表單、導覽、動畫與響應式設計。'},
    {id:5,title:'SQL 資料查詢與報表應用',category:'數據分析',teacherId:1,price:3200,level:'中階',duration:'7 小時 15 分',students:642,status:'PUBLISHED',coverUrl:'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200',description:'用 PostgreSQL 思維學查詢、JOIN、聚合、視窗函數與報表資料整理。'},
    {id:6,title:'品牌社群內容企劃入門',category:'行銷企劃',teacherId:3,price:2500,level:'入門',duration:'4 小時 50 分',students:521,status:'DRAFT',coverUrl:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200',description:'拆解品牌內容定位、貼文主題、素材規劃與月曆排程，建立穩定輸出流程。'}
  ],
  videos: [
    {id:101,courseId:1,title:'課程導覽與學習路線',vimeoVideoId:'76979871',duration:'08:12',sortOrder:1,isFree:true,status:'ACTIVE'},
    {id:102,courseId:1,title:'資料清理與欄位整理',vimeoVideoId:'22439234',duration:'18:45',sortOrder:2,isFree:false,status:'ACTIVE'},
    {id:103,courseId:1,title:'Power BI 儀表板設計',vimeoVideoId:'146022717',duration:'24:30',sortOrder:3,isFree:false,status:'ACTIVE'},
    {id:201,courseId:2,title:'Notion 基礎介面與資料庫',vimeoVideoId:'76979871',duration:'15:20',sortOrder:1,isFree:true,status:'ACTIVE'},
    {id:202,courseId:2,title:'個人任務管理模板',vimeoVideoId:'22439234',duration:'22:10',sortOrder:2,isFree:false,status:'ACTIVE'},
    {id:301,courseId:3,title:'手機拍攝設定',vimeoVideoId:'146022717',duration:'12:45',sortOrder:1,isFree:true,status:'ACTIVE'},
    {id:302,courseId:3,title:'短影音腳本拆解',vimeoVideoId:'76979871',duration:'19:35',sortOrder:2,isFree:false,status:'ACTIVE'},
    {id:401,courseId:4,title:'版型結構與 HTML 語意',vimeoVideoId:'22439234',duration:'20:01',sortOrder:1,isFree:true,status:'ACTIVE'},
    {id:402,courseId:4,title:'RWD 卡片與導覽列實作',vimeoVideoId:'146022717',duration:'28:18',sortOrder:2,isFree:false,status:'ACTIVE'}
  ],
  users: [
    {id:1,name:'詹雅文',email:'yzhan848@gmail.com',role:'ADMIN',status:'ACTIVE',createdAt:'2026/05/01 09:20'},
    {id:2,name:'李明哲',email:'ming@example.com',role:'USER',status:'ACTIVE',createdAt:'2026/05/03 11:42'},
    {id:3,name:'陳怡君',email:'yijun@example.com',role:'USER',status:'ACTIVE',createdAt:'2026/05/04 15:08'},
    {id:4,name:'吳家豪',email:'hao@example.com',role:'USER',status:'DISABLED',createdAt:'2026/05/06 17:30'}
  ],
  orders: [
    {id:9001,orderNo:'ORD20260516001',userId:2,courseId:1,amount:3600,paymentMethod:'Credit Card',paymentStatus:'SUCCESS',createdAt:'2026/05/16 10:12'},
    {id:9002,orderNo:'ORD20260516002',userId:3,courseId:3,amount:2980,paymentMethod:'ATM',paymentStatus:'PENDING',createdAt:'2026/05/16 12:28'},
    {id:9003,orderNo:'ORD20260515001',userId:2,courseId:2,amount:2200,paymentMethod:'Line Pay',paymentStatus:'SUCCESS',createdAt:'2026/05/15 16:41'},
    {id:9004,orderNo:'ORD20260514001',userId:4,courseId:4,amount:4200,paymentMethod:'Credit Card',paymentStatus:'FAILED',createdAt:'2026/05/14 09:53'}
  ],
  paymentLogs: [
    {id:1,orderNo:'ORD20260516001',provider:'NewebPay',transactionNo:'NP202605160001',method:'Credit Card',status:'SUCCESS',message:'付款驗證成功',createdAt:'2026/05/16 10:13'},
    {id:2,orderNo:'ORD20260516002',provider:'Bank Transfer',transactionNo:'ATM765210',method:'ATM',status:'PENDING',message:'等待 ATM 入帳確認',createdAt:'2026/05/16 12:30'},
    {id:3,orderNo:'ORD20260515001',provider:'Line Pay',transactionNo:'LP202605150091',method:'Line Pay',status:'SUCCESS',message:'Line Pay 付款成功',createdAt:'2026/05/15 16:42'},
    {id:4,orderNo:'ORD20260514001',provider:'NewebPay',transactionNo:'NP202605140077',method:'Credit Card',status:'FAILED',message:'銀行授權失敗',createdAt:'2026/05/14 09:54'}
  ]
};
