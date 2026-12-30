/**
 * PhAI 資源館資料檔
 * ─────────────────────────────────────────────
 * 新增資源：複製一筆物件、改內容即可，網頁會自動長出卡片與篩選選項。
 * 欄位說明：
 *   id                資源編號（PHAI-XXXX，遞增）
 *   status            "已公開" | "資料確認中"
 *   title / summary / description  標題、一句話介紹、詳細描述
 *   author_display    作者顯示名稱
 *   author_visibility "可公開" | "需確認"
 *   resource_type[]   資源類型（對應篩選分類）
 *   physics_topic[]   物理主題
 *   ai_tools[]        使用工具
 *   audience[]        適用對象
 *   url               主要連結（留空字串 = 整理中）
 *   thumbnail_url     （選填）卡片縮圖
 *   extra_links[]     （選填）{label, url, kind}
 *   license_scope / privacy_note   授權與隱私說明
 *   source_event      來源場次或活動
 *   tags[]            關鍵字標籤
 */
window.PHAI_RESOURCES = [
  {
    "id": "PHAI-0001",
    "status": "已公開",
    "title": "Codex × Agent 協作——讓 AI 成為你的教學助理團隊",
    "summary": "以 Codex 與 Agent 協作示範教師如何建立可分工、可驗證的 AI 教學助理工作流",
    "description": "5/20 第一場分享：以 Codex 與 Agent 協作，讓 AI 成為你的教學助理團隊。公開 YouTube 影片與講義，適合教師研習、社群共學與 AI 教學工作流入門。",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Codex",
      "Hermes",
      "Agent"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://youtu.be/QD0K7Kul6t4?si=BQ_Ytj7Rs80ix-xm",
    "thumbnail_url": "https://i.ytimg.com/vi/QD0K7Kul6t4/hqdefault.jpg",
    "extra_links": [
      {
        "label": "講義 PDF",
        "url": "https://drive.google.com/file/d/18VBDcvDRFWa9kYl_nZuntfSwDTbSjzF7/view",
        "kind": "Google Drive"
      }
    ],
    "license_scope": "公開 YouTube 影片與講義 PDF",
    "privacy_note": "公開影片與講義；引用時請保留作者與來源連結",
    "source_event": "5/20 第一場分享",
    "tags": [
      "Codex",
      "Agent",
      "教學助理",
      "工作流",
      "YouTube",
      "講義PDF"
    ]
  },
  {
    "id": "PHAI-0002",
    "status": "已公開",
    "title": "如何打造課堂適合且隨手可用的物理模擬教材",
    "summary": "用 AI 協作製作可直接帶進課堂的物理模擬",
    "description": "第二場分享主題，含 3Blue1Brown 開源動畫工具與物理模擬教材製作。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "力學",
      "探究與實作"
    ],
    "ai_tools": [
      "3Blue1Brown",
      "Codex",
      "Claude"
    ],
    "audience": [
      "高中",
      "教師備課"
    ],
    "url": "https://dapper-churros-ce9855.netlify.app/",
    "extra_links": [
      {
        "label": "分享錄影",
        "url": "https://drive.google.com/file/d/1LYrfGLfCuguvxy97Lg4n9FCJ6m4PsFYH/view?usp=sharing",
        "kind": "Google Drive"
      }
    ],
    "license_scope": "公開互動模擬與分享資料",
    "privacy_note": "公開資源；引用時請保留作者與來源連結",
    "source_event": "5/27 第二場分享",
    "tags": [
      "模擬",
      "3B1B",
      "互動教材",
      "SHM"
    ]
  },
  {
    "id": "PHAI-0003",
    "status": "已公開",
    "title": "NotebookLM × 探究命題——科展題目轉化為符合課綱的探究題",
    "summary": "用 NotebookLM 把科展或競賽題材轉成符合課綱的探究命題",
    "description": "6/3 第三場分享：整理 108 課綱、Bloom、RAG、YAML、出題指令與探究實作命題資料，協助教師快速建立探究題材與命題流程。",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "resource_type": [
      "探究題",
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "探究與實作"
    ],
    "ai_tools": [
      "NotebookLM",
      "YAML",
      "RAG",
      "Skills"
    ],
    "audience": [
      "高中",
      "教師備課"
    ],
    "url": "https://drive.google.com/drive/folders/1jzEIN1FLW1W1XcwPU6hnkaES_jDVCZQb?usp=drive_link",
    "extra_links": [
      {
        "label": "分享錄影",
        "url": "https://drive.google.com/file/d/14xVVPLvsnA0OwIWpnPtJRfZl92DGVhE3/view?usp=sharing",
        "kind": "Google Drive"
      }
    ],
    "license_scope": "公開 Google Drive 資料夾與分享錄影",
    "privacy_note": "公開資料夾與錄影；引用時請保留作者與來源連結",
    "source_event": "6/3 第三場分享",
    "tags": [
      "NotebookLM",
      "探究命題",
      "YAML",
      "RAG",
      "課綱"
    ]
  },
  {
    "id": "PHAI-0004",
    "status": "已公開",
    "title": "素養導向出題 Agent 實戰",
    "summary": "用 Claude Code / Cowork 等工具建立可反覆使用的素養命題 Agent",
    "description": "6/10 第四場分享錄影，示範如何分析課綱、拆解概念、設計情境並檢查學生迷思概念。",
    "author_display": "吳易哲",
    "author_visibility": "可公開",
    "resource_type": [
      "素養題",
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Claude Code",
      "Cowork",
      "Agent"
    ],
    "audience": [
      "高中",
      "教師備課"
    ],
    "url": "https://drive.google.com/file/d/1iKPIRj4gGD5aGGYJQNA0NZDdDatM8bWI/view?usp=drivesdk",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "6/10 第四場分享",
    "tags": [
      "素養命題",
      "Agent",
      "Claude Code",
      "Cowork",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0005",
    "status": "已公開",
    "title": "本地端大模型 × Hermes 龍蝦——把 AI 教學助理裝進自己的電腦",
    "summary": "介紹本地端大模型與 Hermes 龍蝦在教師日常工作中的應用",
    "description": "6/17 第五場分享錄影，介紹本地端大模型與 Hermes 龍蝦在教師日常工作中的應用，聚焦教材整理、評量設計、課堂素材管理與長期工作脈絡。",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "工具安裝／部署教學",
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Hermes",
      "local LLM",
      "Ollama"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1qMW3N64S02HUDMJbtidvEr6jIZE6TKzr/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "6/17 第五場分享",
    "tags": [
      "Hermes",
      "龍蝦",
      "本地端",
      "LLM",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0006",
    "status": "已公開",
    "title": "學會模擬的下一步——如何將模擬與評量結合",
    "summary": "把物理模擬從展示工具轉成可操作、可觀察、可評量的學習任務",
    "description": "6/24 第六場分享錄影，把物理模擬從展示工具轉成可操作、可觀察、可評量的學習任務；可發展成互動評量設計模板。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材",
      "素養題",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "力學",
      "探究與實作"
    ],
    "ai_tools": [
      "AI chatbot",
      "HTML",
      "模擬工具"
    ],
    "audience": [
      "高中",
      "教師備課"
    ],
    "url": "https://changyi123456.github.io/physics-game-S.H.M/",
    "license_scope": "公開互動模擬與 Google Drive 分享錄影",
    "privacy_note": "公開資源與分享錄影；引用時請保留作者與 PhAI 共學圈來源",
    "source_event": "6/24 第六場分享",
    "tags": [
      "模擬",
      "評量",
      "互動題",
      "遊戲化",
      "分享錄影"
    ],
    "extra_links": [
      {
        "label": "分享錄影",
        "url": "https://drive.google.com/file/d/19xfij8vfddr8drL1iUaI4l-Rfe_BsplG/view",
        "kind": "Google Drive"
      }
    ]
  },
  {
    "id": "PHAI-0007",
    "status": "已公開",
    "title": "Antigravity IDE 實戰入門——讓 AI 走進你的教材開發環境",
    "summary": "讓 AI 進入教材開發環境，管理資料、題目草稿與備課流程",
    "description": "7/1 第七場分享錄影，帶領教師以 AI IDE 整理資料、管理教材專案並建立可持續修改的備課流程。",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "resource_type": [
      "工具安裝／部署教學",
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Antigravity IDE",
      "AI IDE"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1H1OcbqNuB_49TM0xYQK4tiMcyRXNF1M2/view?usp=drive_web",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "7/1 第七場分享",
    "tags": [
      "Antigravity",
      "AI IDE",
      "教材開發",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0008",
    "status": "資料確認中",
    "title": "Orbit Transfer 互動模擬",
    "summary": "軌道轉移互動模擬，可讓學生觀察軌道變化與操作變因",
    "description": "講師群分享的公開互動網站，可作為物理模擬資源卡。",
    "author_display": "趙晉鴻",
    "author_visibility": "需確認",
    "resource_type": [
      "模擬／互動教材"
    ],
    "physics_topic": [
      "力學"
    ],
    "ai_tools": [
      "HTML",
      "JavaScript"
    ],
    "audience": [
      "高中",
      "大學基礎"
    ],
    "url": "https://arpowchao.github.io/apps/orbit_transfer/index.html",
    "license_scope": "待確認",
    "privacy_note": "需確認是否可收錄於 PhAI 平台",
    "source_event": "講師群 5/24 分享",
    "tags": [
      "軌道",
      "模擬",
      "互動教材"
    ]
  },
  {
    "id": "PHAI-0009",
    "status": "資料確認中",
    "title": "Orbital Decay 互動模擬",
    "summary": "軌道衰減互動模擬，可作為天體/軌道運動教材",
    "description": "講師群分享的公開互動網站，可作為物理模擬資源卡。",
    "author_display": "趙晉鴻",
    "author_visibility": "需確認",
    "resource_type": [
      "模擬／互動教材"
    ],
    "physics_topic": [
      "力學"
    ],
    "ai_tools": [
      "HTML",
      "JavaScript"
    ],
    "audience": [
      "高中",
      "大學基礎"
    ],
    "url": "https://arpowchao.github.io/apps/orbital_decay/index.html",
    "license_scope": "待確認",
    "privacy_note": "需確認是否可收錄於 PhAI 平台",
    "source_event": "講師群 5/24 分享",
    "tags": [
      "軌道",
      "模擬",
      "互動教材"
    ]
  },
  {
    "id": "PHAI-0010",
    "status": "資料確認中",
    "title": "物理 HTML 電子講義模式",
    "summary": "可吃 LaTeX 與 JavaScript 的多模態 HTML 電子講義想像",
    "description": "長屹老師分享的電子講義參考，可作為平台未來資源呈現樣式參考。",
    "author_display": "江長屹",
    "author_visibility": "需確認",
    "resource_type": [
      "教材／講義／簡報"
    ],
    "physics_topic": [
      "跨領域"
    ],
    "ai_tools": [
      "HTML",
      "LaTeX",
      "JavaScript"
    ],
    "audience": [
      "高中",
      "教師備課"
    ],
    "url": "https://ebook-physics.netlify.app/",
    "license_scope": "待確認",
    "privacy_note": "需確認可否作為案例收錄",
    "source_event": "講師群 5/18 分享",
    "tags": [
      "HTML講義",
      "LaTeX",
      "多模態"
    ]
  },
  {
    "id": "PHAI-0011",
    "status": "已公開",
    "title": "MotionLab Tracker 技術與操作指南：3D Tracker",
    "summary": "江長屹老師分享的 MotionLab 2D / 3D Tracker 操作與技術指南",
    "description": "整理 2D / 3D Workbench 的運算原理、操作流程與下載，支援自動追蹤、3D 融合與 CSV 匯出，適合高中物理實驗與探究課程。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "實驗／數據分析工具",
      "工具安裝／部署教學"
    ],
    "physics_topic": [
      "力學",
      "探究與實作",
      "實驗數據分析"
    ],
    "ai_tools": [
      "MotionLab Tracker",
      "3D Tracker",
      "CSV"
    ],
    "audience": [
      "高中",
      "教師備課",
      "學生探究"
    ],
    "url": "https://motionlab-tracker-guide.netlify.app/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站；引用時請保留作者與來源連結",
    "source_event": "江長屹老師分享",
    "tags": [
      "3D Tracker",
      "MotionLab",
      "影片分析",
      "實驗數據",
      "探究與實作"
    ]
  },
  {
    "id": "PHAI-0012",
    "status": "已公開",
    "title": "物理研究員養成計畫 RPG 遊戲",
    "summary": "仁武高中曾意真老師分享的高一物理 RPG 遊戲化學習資源",
    "description": "以 RPG 任務情境包裝高一物理學習，適合學生自學、課堂活動與教師設計遊戲化評量時參考。",
    "author_display": "曾意真",
    "author_visibility": "可公開",
    "resource_type": [
      "遊戲化學習",
      "模擬／互動教材"
    ],
    "physics_topic": [
      "高一物理",
      "力學",
      "探究與實作"
    ],
    "ai_tools": [
      "Web App",
      "Firebase",
      "遊戲化"
    ],
    "audience": [
      "高中",
      "學生自學",
      "教師教學"
    ],
    "url": "https://high-school-1st-physics-rpg.web.app/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站；引用時請保留作者與來源連結",
    "source_event": "仁武高中 曾意真老師分享",
    "tags": [
      "RPG",
      "遊戲化學習",
      "高一物理",
      "自學",
      "任務式學習"
    ]
  },
  {
    "id": "PHAI-0013",
    "status": "已公開",
    "title": "如何建立 Skill，並產出更符合教師需求的內容",
    "summary": "把教師的隱性判斷與命題方法整理成 AI 可重複執行的 Skill",
    "description": "7/8 第八場分享錄影，說明 Skill 的基本結構，以及如何將教學風格、教材品質與命題流程轉化成 AI 能遵循的工作規格。",
    "author_display": "吳易哲",
    "author_visibility": "可公開",
    "resource_type": [
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Skill",
      "Agent",
      "Prompt"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/18w6Zet5TF4iHnnk3ZrjLDEG32Qj3z2O3/view?usp=drivesdk",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "7/8 第八場分享",
    "tags": [
      "Skill",
      "Agent",
      "Prompt",
      "隱性知識",
      "教材開發",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0014",
    "status": "已公開",
    "title": "AI × 學生探究實作：從提問到科學論證",
    "summary": "讓 AI 成為探究鷹架，協助學生聚焦問題、設計流程、分析數據與形成科學論證",
    "description": "7/29 分享錄影，聚焦 AI 如何支援探究問題形成、變因控制、數據詮釋與科學論證，同時保留教師設定的使用界線。",
    "author_display": "PhAI 講師群",
    "author_visibility": "可公開",
    "resource_type": [
      "探究題",
      "Agent 工作流",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "探究與實作",
      "AI 教學工作流"
    ],
    "ai_tools": [
      "AI Agent",
      "Prompt",
      "探究鷹架"
    ],
    "audience": [
      "高中",
      "教師備課",
      "學生探究",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1iYwXy_dx45H7FqoS6zTQQgzhwkdXZU_X/view?usp=drivesdk",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；課堂使用時仍需由教師確認 AI 使用界線與學生資料隱私",
    "source_event": "7/29 第十一場分享",
    "tags": [
      "探究實作",
      "科學論證",
      "變因控制",
      "數據分析",
      "AI鷹架",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0015",
    "status": "已公開",
    "title": "線上互動 Q&A：AI 物理教學問題現場拆解",
    "summary": "整理老師實際遇到的問題與需求，現場拆解 AI × 物理教學常見卡點",
    "description": "7/15 第九場分享錄影，採線上互動 Q&A 形式，整理大家實際遇到的問題與需求，邀請有經驗的老師與夥伴一起上線回應。",
    "author_display": "PhAI 講師群",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範",
      "Agent 工作流"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "AI Agent",
      "Prompt",
      "Q&A"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1TuI8apDUjE0tHs8MCqkaMYxCN3IUySPH/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "7/15 第九場分享",
    "tags": [
      "Q&A",
      "許願池",
      "現場拆解",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0016",
    "status": "已公開",
    "title": "AI 模擬與視覺化入門：從概念到互動動態",
    "summary": "聚焦 Python、GeoGebra、互動模擬與數據視覺化，示範 AI 如何協助產生與修改物理模擬",
    "description": "7/22 第十場分享錄影，示範如何用 AI 協助產生與修改物理模擬與視覺化素材，從概念走到可互動的動態。",
    "author_display": "江長屹、趙晉鴻、盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "力學",
      "探究與實作",
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Python",
      "GeoGebra",
      "AI chatbot",
      "模擬工具"
    ],
    "audience": [
      "高中",
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1sl0pSerDWDDfHlffa_EP2FiqEnqXeHPy/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "7/22 第十場分享",
    "tags": [
      "模擬",
      "視覺化",
      "GeoGebra",
      "Python",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0017",
    "status": "已公開",
    "title": "教師個人 AI 工作流與教材專案管理：從一次性對話到可累積、可版本控制的系統",
    "summary": "聚焦 Obsidian／Notion／AI IDE／Markdown／Skill，讓教材開發從一次性對話變成可累積、可版本控制的系統",
    "description": "8/5 第十二場分享錄影，討論如何把教材開發做成可累積、可修改、可分享的個人 AI 工作流，從一次性對話走向可版本控制的系統。",
    "author_display": "江長屹、趙晉鴻、蔡明勳、盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範",
      "Agent 工作流",
      "工具安裝／部署教學"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Obsidian",
      "Notion",
      "AI IDE",
      "Markdown",
      "Skill"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/13FrtGwVoZw0Dd4P9P37vaauVQjGWcu_J/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "8/5 第十二場分享",
    "tags": [
      "工作流",
      "教材專案",
      "Obsidian",
      "Skill",
      "版本控制",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0018",
    "status": "已公開",
    "title": "解放批改地獄——自製「PM批改精靈」",
    "summary": "分享如何自製批改精靈，減輕教師批改負擔並提升回饋品質",
    "description": "8/12 第十三場分享錄影：蔡明勳（小威）老師分享自製「PM批改精靈」，協助教師從批改地獄中解放出來。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "AI Agent",
      "批改精靈",
      "Prompt"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1GU9DpjzrfSQAgeVJVkmqBayDLwg6-hiR/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "8/12 第十三場分享",
    "tags": [
      "批改",
      "PM批改精靈",
      "評量回饋",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0019",
    "status": "已公開",
    "title": "報告寫得很好，學生真的懂嗎？AI 讀報告、個別追問與教師評量",
    "summary": "用 AI 讀學生報告、個別追問與協助教師評量，檢視學生是否真正理解",
    "description": "8/26 第十四場分享錄影：江長屹老師示範以 AI 讀報告、個別追問與教師評量，檢視「報告寫得好」是否等於「學生真的懂」。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "AI chatbot",
      "Prompt",
      "評量"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/14vSKIB28_v2GiMxHIAayvs7hxCPralGk/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "8/26 第十四場分享",
    "tags": [
      "報告評量",
      "個別追問",
      "理解檢核",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0020",
    "status": "已公開",
    "title": "Obsidian × AI：把教材、想法與教學脈絡變成可以累積的系統",
    "summary": "用 Obsidian 與 AI 把教材、想法與教學脈絡整理成可累積的知識系統",
    "description": "9/2 第十五場分享錄影：盧政良老師示範 Obsidian × AI，把教材、想法與教學脈絡變成可以累積的系統。",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Obsidian",
      "AI Agent",
      "Markdown"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1uhWdywEicx78DfiL_bP7vQDS8poPYlgM/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "9/2 第十五場分享",
    "tags": [
      "Obsidian",
      "知識管理",
      "教材累積",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0021",
    "status": "已公開",
    "title": "3B1B × 物理教學：把抽象概念做成看得懂、能操作的視覺教材",
    "summary": "用 3Blue1Brown 風格工具，把抽象物理概念做成看得懂、能操作的視覺教材",
    "description": "9/9 第十六場分享錄影：趙晉鴻老師示範 3B1B × 物理教學，把抽象概念做成看得懂、能操作的視覺教材。",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材",
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "3Blue1Brown",
      "Manim",
      "視覺化"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1e0fo4eOOGGf2v81RfXgfxkCB2ltIOjOy/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "9/9 第十六場分享",
    "tags": [
      "3B1B",
      "視覺教材",
      "抽象概念",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0022",
    "status": "已公開",
    "title": "AI × 課堂設計：讓學生愛上學習的祕密武器",
    "summary": "分享如何用 AI 設計課堂，打造讓學生愛上學習的教學策略",
    "description": "9/23 第十七場分享錄影：蕭妤真老師分享 AI × 課堂設計，探討讓學生愛上學習的祕密武器。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "AI chatbot",
      "課堂設計"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1CZSVLa4Av1vIVgTUuBy37Vke85EAn-NK/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "9/23 第十七場分享",
    "tags": [
      "課堂設計",
      "學習動機",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0023",
    "status": "已公開",
    "title": "Google Flow × Omni 教學應用分享",
    "summary": "分享 Google Flow 與 Omni 在教學現場的應用實務",
    "description": "9/30 第十八場分享錄影：吳易哲（陽明高中）老師分享 Google Flow × Omni 的教學應用。",
    "author_display": "吳易哲／陽明高中",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Google Flow",
      "Omni"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/10gYu0zSEh8m7gNZUalPqZlT1x0Uw2Ysx/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "9/30 第十八場分享",
    "tags": [
      "Google Flow",
      "Omni",
      "教學應用",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0024",
    "status": "已公開",
    "title": "魔法弓箭",
    "summary": "小威老師分享以 AI 與自製工具打造可操作、可動手做的物理探究課堂",
    "description": "10/7 第十九場分享錄影：蔡明勳（小威）老師分享「魔法弓箭」，示範如何用 AI 與自製互動工具，讓物理課堂變成看得到、玩得到的探究體驗。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "模擬工具"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/13yMKdcxrV0YG7b1EBsZwSB5jvJiAvml-/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/7 第十九場分享",
    "tags": [
      "魔法弓箭",
      "動手做",
      "互動模擬",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0025",
    "status": "已公開",
    "title": "向量鎖定 Vector Lock（手機體感光槍遊戲）",
    "summary": "把手機變成光槍，用陀螺儀與加速度計瞄準大螢幕射擊，邊玩邊學向量與三角函數",
    "description": "10/7 小威老師分享時額外介紹的自製體感遊戲。手機掃 QR Code 連上電腦大螢幕，轉動手機瞄準、點擊開火；遊戲內建互動原理教學，用玩家手機的即時數據說明陀螺儀、加速度計、指向向量與 tanθ 落點換算。可單人、雙人對戰或合作戰役，並有教室模式：老師開教室頁取得班級代碼，學生成績即時回傳並可匯出 CSV。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "遊戲化學習",
      "模擬／互動教材"
    ],
    "physics_topic": [
      "力學",
      "跨領域"
    ],
    "ai_tools": [
      "Web App",
      "HTML",
      "JavaScript",
      "遊戲化"
    ],
    "audience": [
      "高中",
      "學生自學",
      "教師教學"
    ],
    "url": "https://physmaker.tw/programming/tools/vector-lock/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站，使用時請保留 PhysMaker 與作者來源",
    "source_event": "10/7 第十九場分享",
    "tags": [
      "向量",
      "陀螺儀",
      "加速度計",
      "三角函數",
      "手機感測器",
      "體感遊戲",
      "教室模式"
    ]
  },
  {
    "id": "PHAI-0026",
    "status": "已公開",
    "title": "Blender × GitHub × Codex：蓋一個你自己的模擬實驗室",
    "summary": "長屹老師分享用 Blender、Three.js／WebGL 與 Codex 等 AI 工具，打造自己的物理模擬實驗室",
    "description": "10/14 第二十場分享錄影：江長屹老師分享「Blender × GitHub × Codex：蓋一個你自己的模擬實驗室」，談 Blender、Three.js、WebGL、HTML 與 AI 程式助手（Codex）的開發工作流，延伸到 AR／VR 整合與 AI agent 工作流程。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Codex",
      "Blender",
      "GitHub",
      "模擬工具"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1oOZzSCj6YfmVxpzZfii9GMk6_eeLMMCy/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/14 第二十場分享",
    "tags": [
      "Blender",
      "GitHub",
      "Codex",
      "Three.js",
      "WebGL",
      "AR／VR",
      "模擬實驗室",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0027",
    "status": "已公開",
    "title": "實境模擬介紹｜教師工作坊（分享簡報）",
    "summary": "長屹老師 10/14 分享的網頁簡報，介紹如何用 Blender、GitHub 與 Codex 打造自己的物理模擬實驗室，附老師可直接複製的提示詞",
    "description": "10/14 第二十場「Blender × GitHub × Codex：蓋一個你自己的模擬實驗室」的分享簡報。網頁版可方向鍵翻頁、全螢幕與講者模式，並收錄搭配 Codex、Claude Cowork 使用的完整提示詞頁，方便老師照著動手做。",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "resource_type": [
      "教材／講義／簡報",
      "模擬／互動教材"
    ],
    "physics_topic": [
      "AI 教學工作流"
    ],
    "ai_tools": [
      "Codex",
      "Claude",
      "Cowork",
      "Prompt",
      "HTML"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://changyi123456.github.io/physics-laboratory-workshop/#1",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網頁簡報；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/14 第二十場分享",
    "tags": [
      "簡報",
      "Blender",
      "GitHub",
      "Codex",
      "提示詞",
      "模擬實驗室"
    ]
  },
  {
    "id": "PHAI-0028",
    "status": "已公開",
    "title": "JWST 拉格朗日點模擬｜111 分科物理",
    "summary": "111 分科測驗物理 JWST 題組（第 19–21 題）互動模擬：比較日地 L1／L2，理解韋伯太空望遠鏡為何選擇 L2",
    "description": "針對 111 學年度分科測驗物理 JWST 題組製作的互動網頁，包含 L1／L2 拉格朗日點模擬動畫，以及用 Blender 建模、Three.js 呈現、可旋轉縮放的 JWST 3D 模型版本，適合課堂解題引導與天文情境教學。",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材"
    ],
    "physics_topic": [
      "力學",
      "天文"
    ],
    "ai_tools": [
      "HTML",
      "Three.js",
      "Blender",
      "Codex"
    ],
    "audience": [
      "課堂教學",
      "教師備課"
    ],
    "url": "https://addielu-phy.github.io/jwst-simulation/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網頁；引用時請保留作者與 PhAI 共學圈來源",
    "tags": [
      "JWST",
      "拉格朗日點",
      "分科測驗",
      "重力",
      "3D 模擬",
      "Blender"
    ]
  },
  {
    "id": "PHAI-0029",
    "status": "已公開",
    "title": "AI × 幾何光學：從解題引導到互動模擬的建模學習",
    "summary": "盧政良老師分享用 AI 把幾何光學講義的示意圖變成互動模擬，帶學生在動手與驗證中看懂光的世界",
    "description": "10/21 第二十一場分享錄影：盧政良老師分享「AI × 幾何光學：從解題引導到互動模擬的建模學習」——不只讓 AI 解題，更讓學生打造光學模擬。內容聚焦把講義示意圖做成動畫、多層介面全反射的判定、視深與透光面積的概念，並介紹學生光碟彩紋與糖水旋光色散等作品。",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "光學"
    ],
    "ai_tools": [
      "模擬工具",
      "HTML"
    ],
    "audience": [
      "教師備課",
      "課堂教學",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1yh9uZwdZMNAbx0lqqwVQr73D1q_204A5/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/21 第二十一場分享",
    "tags": [
      "幾何光學",
      "全反射",
      "視深",
      "互動模擬",
      "建模學習",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0030",
    "status": "已公開",
    "title": "AI 輔助命題實作：從學習單到段考試卷",
    "summary": "趙晉鴻老師分享用 AI 製作學習單、段考試卷與教學插圖的命題實作",
    "description": "10/28 第二十二場分享錄影：趙晉鴻老師分享「AI 輔助命題實作：從學習單到段考試卷」，示範如何用 AI 協助製作學習單、段考試卷及教學插圖。",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "命題與評量"
    ],
    "ai_tools": [
      "Gemini"
    ],
    "audience": [
      "教師備課",
      "課堂教學",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1Yt8ZrqPJ6yqRK5hno718G7e8jzbIrqUO/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/28 第二十二場分享",
    "tags": [
      "AI 命題",
      "學習單",
      "段考試卷",
      "教學插圖",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0031",
    "status": "已公開",
    "title": "聊天室紀錄（10/28 AI 輔助命題實作）",
    "summary": "趙晉鴻老師分享時在 Meet 聊天室貼出的參考資料連結與完整 AI 命題提示詞範本",
    "description": "10/28 第二十二場分享的 Google Meet 聊天室紀錄。內含趙晉鴻老師提供的今日參考資料（Canva 簡報、Google Drive 資料夾），以及一份可直接改用的「AI 輔助段考命題」提示詞範本：命題依據（108 課綱、學習表現、Bloom 認知層次與配分比例）、題型與計分、命題習慣、分階段輸出（雙向細目表 → 題目 → 繪圖 → 學生版 → 教師版詳解）。",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "resource_type": [
      "提示詞範本",
      "分享紀錄"
    ],
    "physics_topic": [
      "命題與評量"
    ],
    "ai_tools": [
      "Prompt",
      "Canva"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1f6NCR-watcI4BL-5errAGAZ6ws2sYvCm/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "10/28 第二十二場分享",
    "tags": [
      "AI 命題",
      "提示詞",
      "雙向細目表",
      "段考試卷",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0032",
    "status": "已公開",
    "title": "AI 解題影片實作：從題目到講義中的 QR Code",
    "summary": "蕭妤真老師示範讓 AI 把講義計算題做成有動畫、配音與字幕的解題影片，上傳 YouTube 後把 QR Code 放回講義",
    "description": "11/4 第二十三場分享錄影：蕭妤真老師分享「AI 解題影片實作：從題目到講義中的 QR Code」，從準備題目與講義、選擇工具開始，示範讓 AI 用 Python 與免費工具自動產生有動畫、中文配音和字幕的解題影片（先講觀念、畫圖、逐步說明為什麼、提醒常見錯誤，最後才給答案），上傳 YouTube 後把每支影片的 QR Code 整合進講義，讓學生掃碼預習和複習。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "解題教學"
    ],
    "ai_tools": [
      "Python",
      "YouTube"
    ],
    "audience": [
      "教師備課",
      "課堂教學",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1H5Zd9Lo65HLeaKX0GQOcf1eySi_Zwz4R/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "解題影片",
      "AI 動畫",
      "QR Code",
      "講義",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0035",
    "status": "已公開",
    "title": "簡報（11/4 AI 解題影片實作）",
    "summary": "蕭妤真老師 11/4 分享簡報：AI 使用心法、AI 聊天室 vs AI 代理人，以及製作解題影片的提示詞與流程",
    "description": "11/4 第二十三場分享簡報（17 頁）：蕭妤真老師從解題影片使用情境、AI 聊天室 vs AI 代理人、「我的教學需要訂閱嗎？」談起，整理 AI 使用心法（像主管交辦事項、不會寫提示詞就請 AI 寫、想省力就用最聰明的 AI），並附上原始提示詞與整理自 265 支影片經驗的進階版提示詞，說明配音選擇、上傳 YouTube 與建立 QR Code 的步驟。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "簡報",
      "提示詞範本"
    ],
    "physics_topic": [
      "解題教學"
    ],
    "ai_tools": [
      "Claude",
      "Codex",
      "YouTube"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/15453eArKJ5R6QuNoj6AznywblQhJ0CoO/view",
    "license_scope": "Google Drive 分享簡報 PDF",
    "privacy_note": "講者分享簡報；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "解題影片",
      "提示詞",
      "QR Code",
      "講義",
      "簡報"
    ]
  },
  {
    "id": "PHAI-0033",
    "status": "已公開",
    "title": "聊天室紀錄（11/4 AI 解題影片實作）",
    "summary": "蕭妤真老師分享時在 Meet 聊天室貼出的完整「AI 做解題影片」提示詞範本",
    "description": "11/4 第二十三場分享的 Google Meet 聊天室紀錄。內含蕭妤真老師提供、可直接改用的「AI 把講義計算題做成解題影片」提示詞範本：先列答案與理由表核對、用 Python 與免費工具產生畫面＋中文配音＋字幕、影片要「教懂」（先講觀念 → 畫圖／動畫 → 每步講為什麼 → 提醒常見錯誤 → 最後給答案）、先做 3 支樣品、上傳 YouTube 後把 QR Code 放回講義，並維護工作紀錄方便接續。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "提示詞範本",
      "分享紀錄"
    ],
    "physics_topic": [
      "解題教學"
    ],
    "ai_tools": [
      "Prompt",
      "Python",
      "YouTube"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1vk_P2MYZpoIkjCHZimGYb1EBdW7skvFf/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "解題影片",
      "提示詞",
      "QR Code",
      "講義",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0034",
    "status": "已公開",
    "title": "AI 解題影片教學（YouTube）",
    "summary": "YouTube 教學影片：不會寫程式也能用 AI 把講義計算題做成解題影片，可搭配 11/4 分享參考",
    "description": "蕭妤真老師（YouTube 頻道 HHPhysics）的教學影片「不會寫程式也能做！用 AI 把講義計算題變成解題影片｜老師實作教學」，以 Claude 製作，示範老師如何用 AI 把講義上的計算題變成解題影片，可作為 11/4 第二十三場「AI 解題影片實作」的延伸參考。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "解題教學"
    ],
    "ai_tools": [
      "Claude",
      "YouTube"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://www.youtube.com/watch?v=f_zWTIOJ9rI",
    "license_scope": "公開 YouTube 影片",
    "privacy_note": "公開 YouTube 影片；引用時請保留原頻道來源",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "解題影片",
      "AI 動畫",
      "講義",
      "教學影片"
    ]
  },
  {
    "id": "PHAI-0037",
    "status": "已公開",
    "title": "用 AI 做劇情闖關理化遊戲（YouTube）",
    "summary": "兩個國中理化劇情遊戲都是用 AI 做出來的教學示範影片，可搭配 11/4 分享參考",
    "description": "蕭妤真老師（YouTube 頻道 HHPhysics）的教學影片「不會寫程式、寫不出劇本也能做！用 AI 做劇情闖關理化遊戲」。影片說明兩個國中理化劇情遊戲都是用 AI 做出來的，並於 2026/11/11 分享到 PhAI 共學圈。可作為 11/4 第二十三場「AI 解題影片實作」的延伸參考。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範",
      "遊戲化學習"
    ],
    "physics_topic": [
      "AI 教學工作流",
      "跨領域"
    ],
    "ai_tools": [
      "YouTube"
    ],
    "audience": [
      "教師備課",
      "社群共學"
    ],
    "url": "https://www.youtube.com/watch?v=O0s1Ya8bBpU",
    "thumbnail_url": "https://i.ytimg.com/vi/O0s1Ya8bBpU/hqdefault.jpg",
    "license_scope": "公開 YouTube 影片",
    "privacy_note": "公開 YouTube 影片；引用時請保留原頻道來源",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "劇情闖關",
      "理化遊戲",
      "教學影片",
      "YouTube"
    ]
  },
  {
    "id": "PHAI-0038",
    "status": "已公開",
    "title": "秦宇的愛情（八上理化穿越遊戲）",
    "summary": "八上理化穿越劇情遊戲，有 AI 聲優與背景音樂",
    "description": "蕭妤真老師以 AI 製作的國中理化劇情闖關遊戲《秦宇的愛情》。內容對應八年級上學期理化，採穿越劇情，並有 AI 聲優與背景音樂。可作為 11/4 第二十三場分享的延伸教材，搭配教學影片「用 AI 做劇情闖關理化遊戲」一起使用。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "遊戲化學習",
      "模擬／互動教材"
    ],
    "physics_topic": [
      "跨領域"
    ],
    "ai_tools": [
      "Web App",
      "HTML",
      "遊戲化"
    ],
    "audience": [
      "學生自學",
      "教師教學",
      "課堂教學"
    ],
    "url": "https://w49341203-oss.github.io/qinyu-love/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站遊戲；引用時請保留作者與來源連結",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "秦宇的愛情",
      "八上理化",
      "穿越",
      "劇情闖關",
      "AI 聲優"
    ]
  },
  {
    "id": "PHAI-0039",
    "status": "已公開",
    "title": "氧心殿（八下氧化還原）",
    "summary": "八下氧化還原主題的劇情闖關遊戲",
    "description": "蕭妤真老師以 AI 製作的國中理化劇情闖關遊戲《氧心殿》。內容對應八年級下學期氧化還原。可作為 11/4 第二十三場分享的延伸教材，搭配教學影片「用 AI 做劇情闖關理化遊戲」一起使用。",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "resource_type": [
      "遊戲化學習",
      "模擬／互動教材"
    ],
    "physics_topic": [
      "跨領域"
    ],
    "ai_tools": [
      "Web App",
      "HTML",
      "遊戲化"
    ],
    "audience": [
      "學生自學",
      "教師教學",
      "課堂教學"
    ],
    "url": "https://w49341203-oss.github.io/yangxin-palace/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站遊戲；引用時請保留作者與來源連結",
    "source_event": "11/4 第二十三場分享",
    "tags": [
      "氧心殿",
      "八下理化",
      "氧化還原",
      "劇情闖關"
    ]
  },
  {
    "id": "PHAI-0036",
    "status": "已公開",
    "title": "從生活到教學，AI到底該不該訂閱？",
    "summary": "陳偉昌老師從生活與教學的實際使用經驗，談 AI 工具到底值不值得付費訂閱",
    "description": "11/11 第二十四場分享錄影：陳偉昌老師（阿偉的物理 x AI實驗室）分享「從生活到教學，AI到底該不該訂閱？」，從日常生活到課堂教學的使用情境，討論各種 AI 工具免費與付費版本的差異與取捨，並現場示範讓學生連線參與的 AI 互動課堂網站。",
    "author_display": "陳偉昌",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "ChatGPT"
    ],
    "audience": [
      "教師備課",
      "課堂教學",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1UNqV9Hs9o0ypmwLv4Ur6MhhBgs6k-zLS/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/11 第二十四場分享",
    "tags": [
      "AI 訂閱",
      "AI 工具選擇",
      "生活應用",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0040",
    "status": "已公開",
    "title": "AI x GAS 系統，讓Google App Script做你的後台管理班級事務",
    "summary": "吳易哲老師示範用 AI 寫 Google Apps Script，把 Google 表單、試算表變成管理班級事務的後台",
    "description": "11/18 第二十五場分享錄影：吳易哲老師（陽明高中）分享「AI x GAS 系統，讓Google App Script做你的後台管理班級事務」，以 AI 協助撰寫 Google Apps Script，串接 Google 表單與試算表處理班級事務，並現場示範用 Google 表單收集學生填寫、自動產生可列印的班級座位表。",
    "author_display": "吳易哲",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "AI Agent",
      "Google Apps Script"
    ],
    "audience": [
      "教師備課",
      "班級經營",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/13gLMitR5bQRUNaus0hpIgOfnRUd-KfIB/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/18 第二十五場分享",
    "tags": [
      "Google Apps Script",
      "GAS",
      "班級經營",
      "座位表",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0041",
    "status": "已公開",
    "title": "利用AI把教學活動變成有趣的小遊戲",
    "summary": "白家瑞老師分享如何利用 AI 把課堂教學活動做成學生能玩的小遊戲",
    "description": "11/25 第二十六場分享錄影：白家瑞老師（和平高中）分享「利用AI把教學活動變成有趣的小遊戲」，示範把課堂教學活動做成學生可以操作、遊玩的遊戲，並與現場老師討論呈現形式（網頁或 App）與操作方式。",
    "author_display": "白家瑞",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "AI Agent"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/14GMhIe8xC7snQ81pEvQ0TR52g4fv9bQW/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/25 第二十六場分享",
    "tags": [
      "教學遊戲",
      "遊戲化",
      "AI Agent",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0042",
    "status": "已公開",
    "title": "利用AI把教學活動變成有趣的小遊戲（分享簡報）",
    "summary": "白家瑞老師 11/25 分享簡報，談如何把課堂教學活動遊戲化，並用 AI 製作小遊戲",
    "description": "11/25 第二十六場「利用AI把教學活動變成有趣的小遊戲」的分享簡報。白家瑞老師（和平高中）分享教學活動遊戲化的經驗與設計原則，並示範以 Claude、Codex、Gemini 等 AI 工具製作課堂小遊戲；內容包含水波槽、單狹縫、繩波駐波、學測複習與實驗探究等課堂案例。",
    "author_display": "白家瑞",
    "author_visibility": "可公開",
    "resource_type": [
      "教材／講義／簡報",
      "遊戲化學習"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "Claude",
      "Codex",
      "Gemini"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1foLtvfX1_eVPHvW7TEWQzb5rZrXnhVoB/view",
    "license_scope": "公開 Google Drive 分享簡報",
    "privacy_note": "公開分享簡報；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/25 第二十六場分享",
    "tags": [
      "簡報",
      "教學遊戲",
      "遊戲化",
      "AIPCK",
      "Claude",
      "Codex"
    ]
  },
  {
    "id": "PHAI-0043",
    "status": "已公開",
    "title": "聊天室紀錄（11/11 AI到底該不該訂閱）",
    "summary": "陳偉昌老師分享時在 Meet 聊天室貼出的學生連線課堂網站",
    "description": "11/11 第二十四場分享的 Google Meet 聊天室紀錄。內含陳偉昌老師提供、讓學生連線參與的 AI 互動課堂網站（awei-classroom-student.ouster31.chatgpt.site），以及現場老師的回饋與音訊狀況討論。",
    "author_display": "陳偉昌",
    "author_visibility": "可公開",
    "resource_type": [
      "分享紀錄"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "ChatGPT"
    ],
    "audience": [
      "教師備課",
      "課堂教學",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1Gr8NTt5OFKW-VZbJDjW28jcOBELqCfAv/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/11 第二十四場分享",
    "tags": [
      "AI 訂閱",
      "課堂網站",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0044",
    "status": "已公開",
    "title": "聊天室紀錄（11/18 AI x GAS 班級事務）",
    "summary": "吳易哲老師分享時在 Meet 聊天室貼出的研習資料夾、座位表示範與 Google Apps Script 程式碼",
    "description": "11/18 第二十五場分享的 Google Meet 聊天室紀錄。內含吳易哲老師提供的今日研習資料（Google Drive 資料夾）、座位表示範網頁（seann7891.github.io/tools/seating-chart-demo/）、現場練習用的 Google 表單，以及一份可直接改用的「座位表（Google 表單版）」Apps Script：學生用表單填座位、幹部與小老師，程式會整理成可列印的座位表工作表。另有 Jane Street agent_skills 的 GitHub 連結，以及以中文觸發詞「烤我」「教會我」安裝 Skill 的說明。轉錄稿裡貼出的程式碼在末尾被截斷。",
    "author_display": "吳易哲",
    "author_visibility": "可公開",
    "resource_type": [
      "分享紀錄"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "Google Apps Script",
      "AI Agent"
    ],
    "audience": [
      "教師備課",
      "班級經營",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1nd2zf11_1hZLVX9V2xjvT647ngnb9PIY/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/18 第二十五場分享",
    "tags": [
      "Google Apps Script",
      "GAS",
      "座位表",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0045",
    "status": "已公開",
    "title": "聊天室紀錄（11/25 利用AI把教學活動變成有趣的小遊戲）",
    "summary": "白家瑞老師分享時，現場老師在 Meet 聊天室貼出的示範網頁連結，以及關於呈現形式與操作方式的提問",
    "description": "11/25 第二十六場分享的 Google Meet 聊天室紀錄。內含現場老師貼出的示範網頁（https://papaya-cypress-slate.pagey.site/、https://opal-crest-jungle.pagey.site/#today），以及黃信雄老師詢問作品是做成 App 還是網頁版、盧政良老師詢問是否用按鍵控制等討論。",
    "author_display": "白家瑞",
    "author_visibility": "可公開",
    "resource_type": [
      "分享紀錄"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "AI Agent"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1ZiOVYgWtkMeMjq0b3GMnCzlUXv8d3T16/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "11/25 第二十六場分享",
    "tags": [
      "教學遊戲",
      "遊戲化",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0046",
    "status": "已公開",
    "title": "從遊戲融入教學到 AI 自造教材：物理教師的十年探索",
    "summary": "蔡明勳（小威）老師分享十多年遊戲融入物理教學的經驗，以及用 AI 自製網頁遊戲「物競天擇」的歷程",
    "description": "12/2 第二十七場分享錄影：蔡明勳老師（小威，南崁高中）分享「從遊戲融入教學到 AI 自造教材：物理教師的十年探索」，談遊戲化教學的設計理念、挑戰與限制，並展示與 AI 協作開發的物理網頁遊戲「物競天擇」；現場老師回饋設計很有系統、「特效都是物理」，聊天室中並分享了把 AI 生成的角色分鏡圖轉成動畫的 Sprite Animator 工具。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "錄影／教學示範"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "AI Agent"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1woUjE5Rzq3e5Jyki8B672CHNYsWoV71J/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/2 第二十七場分享",
    "tags": [
      "物競天擇",
      "教學遊戲",
      "遊戲化",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0047",
    "status": "已公開",
    "title": "聊天室紀錄（12/2 從遊戲融入教學到 AI 自造教材：物理教師的十年探索）",
    "summary": "蔡明勳（小威）老師分享時的 Meet 聊天室討論，以及老師貼出的 Sprite Animator 工具連結",
    "description": "12/2 第二十七場分享的 Google Meet 聊天室紀錄。內含開場時小威老師電腦重置稍候、筱嬿老師提到「桌遊教具包」、現場老師稱讚遊戲設計用心、完整度高、有梗、「特效都是物理」且設計很有系統；盧政良老師詢問是否以 Claude 控制 Codex；中途小威老師聲音一度斷線；以及小威老師貼出的工具連結 Sprite Animator（https://physmaker.tw/programming/tools/sprite-animator/）。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "分享紀錄"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "Claude",
      "Codex"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "url": "https://drive.google.com/file/d/1GFoj2vlwKn0SeNBBrjAxyYxsVBkia26w/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/2 第二十七場分享",
    "tags": [
      "物競天擇",
      "教學遊戲",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0049",
    "status": "已公開",
    "title": "物競天擇 Physics Duel（物理搶答對戰遊戲）",
    "summary": "兩人在大螢幕上搶答物理題，答對就讓 19 位科學家放出取材自真實故事的必殺技",
    "description": "蔡明勳（小威）老師在 PhysMaker 網站提供的網頁遊戲「物競天擇」：兩位玩家在同一個大螢幕搶答物理題，答對的一方可讓牛頓、愛因斯坦、居禮夫人等 19 位科學家角色施放取材自科學家真實故事的必殺技，連續答對可解鎖大招，支援觸控與鍵盤。為 12/2 第二十七場分享「從遊戲融入教學到 AI 自造教材：物理教師的十年探索」中展示的遊戲。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材"
    ],
    "physics_topic": [
      "AI 工具應用"
    ],
    "ai_tools": [
      "AI Agent"
    ],
    "audience": [
      "課堂活動",
      "社群共學"
    ],
    "url": "https://physmaker.tw/programming/tools/physics-duel/",
    "license_scope": "公開網頁",
    "privacy_note": "講者公開網站；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/2 第二十七場分享",
    "tags": [
      "物競天擇",
      "教學遊戲",
      "科學史"
    ]
  },
  {
    "id": "PHAI-0048",
    "status": "已公開",
    "title": "AI 分鏡圖轉動畫（Sprite Animator）",
    "summary": "把 AI 生成的角色分鏡圖切格、自動去背，再串成會動的 GIF 或 APNG 動畫",
    "description": "蔡明勳（小威）老師在 PhysMaker 網站提供的線上工具 Sprite Animator：把 AI 生成的角色分鏡圖切成一格一格、自動去背，再串成會動的 GIF 或 APNG 動畫，可用於製作教學遊戲的角色動畫。為 12/2 第二十七場分享「從遊戲融入教學到 AI 自造教材：物理教師的十年探索」中於聊天室分享的延伸工具。",
    "author_display": "蔡明勳（小威）／南崁高中",
    "author_visibility": "可公開",
    "resource_type": [
      "模擬／互動教材"
    ],
    "physics_topic": [
      "跨領域"
    ],
    "ai_tools": [
      "Web App",
      "HTML",
      "遊戲化"
    ],
    "audience": [
      "教師備課",
      "教師教學"
    ],
    "url": "https://physmaker.tw/programming/tools/sprite-animator/",
    "license_scope": "公開網站資源",
    "privacy_note": "公開網站工具；引用時請保留作者與來源連結",
    "source_event": "12/2 第二十七場分享",
    "tags": [
      "Sprite Animator",
      "分鏡圖",
      "動畫",
      "教學遊戲",
      "PhysMaker"
    ]
  },
  {
    "id": "PHAI-0050",
    "status": "已公開",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "title": "從 phyphox 發想到 Phylab：用 AI 打造手機感測實驗",
    "summary": "江長屹老師示範用 AI（Codex、Claude）打造手機感測實驗網頁 Phylab：手機當感測器、電腦即時接收並分析資料",
    "description": "12/9 第二十八場分享錄影：江長屹老師分享「從 phyphox 發想到 Phylab：用 AI 打造手機感測實驗」，以自製的 Phylab 為例，示範用 AI 一步步生成手機加速度觀察器（手機與電腦以 PeerJS 配對、即時顯示 x、y、z 加速度）與以手機感測當搖桿的 2D 賽車小遊戲；現場老師討論比 phyphox 更客製化、可用於課堂討論，並延伸聊到手機遊戲與外接感測器。",
    "resource_type": [
      "錄影／教學示範"
    ],
    "ai_tools": [
      "Codex",
      "Claude",
      "Web App"
    ],
    "url": "https://drive.google.com/file/d/14YVZLzMg-dMyjLqdFTwKm8QcpTGEULzD/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/9 第二十八場分享",
    "tags": [
      "Phylab",
      "phyphox",
      "手機感測",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0051",
    "status": "已公開",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "課堂活動",
      "社群共學"
    ],
    "title": "聊天室紀錄（12/9 從 phyphox 發想到 Phylab：用 AI 打造手機感測實驗）",
    "summary": "江長屹老師分享時貼出的 AI 提示詞與 Phylab 網頁連結，以及現場老師的討論",
    "description": "12/9 第二十八場分享的 Google Meet 聊天室紀錄。內含江長屹老師貼出的兩段給 AI 的完整提示詞（單檔「手機加速度觀察器」，以 PeerJS 配對、顯示 x/y/z 與合量；以及單檔 2D 俯視賽車小遊戲，方向操作統一走 input.steer），Phylab 示範網頁（changyi123456.github.io/phone-physics-lab）與另一個 swing-motion-lab 示範連結；現場老師討論比 phyphox 更客製化、手機遊戲與外接感測器，並分享法國超市遭駭的新聞連結。",
    "resource_type": [
      "分享紀錄"
    ],
    "ai_tools": [
      "Codex",
      "Claude"
    ],
    "url": "https://drive.google.com/file/d/15Y_EGk5u9Td1kwo3E0h9y5wRSM-Z8wtf/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/9 第二十八場分享",
    "tags": [
      "Phylab",
      "手機感測",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0052",
    "status": "已公開",
    "author_display": "江長屹",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "教師教學"
    ],
    "title": "Phylab 手機物理實驗室（手機感測示範網頁）",
    "summary": "江長屹老師用 AI 製作的手機感測物理實驗網頁，手機端量測、電腦端即時觀察",
    "description": "江長屹老師在 12/9 第二十八場分享「從 phyphox 發想到 Phylab：用 AI 打造手機感測實驗」中於聊天室分享的 Phylab 示範網頁，可用手機感測器取得資料並在電腦端觀察。",
    "resource_type": [
      "模擬／互動教材"
    ],
    "ai_tools": [
      "Web App",
      "HTML",
      "Codex",
      "Claude"
    ],
    "url": "https://changyi123456.github.io/phone-physics-lab/?lang=zh&theme=light",
    "license_scope": "公開網頁",
    "privacy_note": "講者公開網站；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/9 第二十八場分享",
    "tags": [
      "Phylab",
      "手機感測",
      "phyphox"
    ]
  },
  {
    "id": "PHAI-0053",
    "status": "已公開",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "社群共學"
    ],
    "title": "Grok Bot 的日常使用與教學應用：一位物理老師的 55 個 AI 助手",
    "summary": "盧政良老師分享如何用 Grok Bot 建立多個專責 AI 助手，處理備課、教學進度、計畫申請與社群事務",
    "description": "12/16 第二十九場分享錄影：盧政良老師分享「Grok Bot 的日常使用與教學應用：一位物理老師的 55 個 AI 助手」，介紹用 Grok Bot 依工作分工建立多個專責助手、在教學與行政上的日常用法；問答時段現場老師詢問如何串接 LINE、與 OpenClaw、Hermes 等代理工具的比較、下課後如何讓 AI 記錄教學進度，並討論提供個人資料給 AI 的隱私風險。",
    "resource_type": [
      "錄影／教學示範"
    ],
    "ai_tools": [
      "Grok Bot",
      "AI 代理"
    ],
    "url": "https://drive.google.com/file/d/1umI5-CW2DE3pMpCkWtYRL858P65_5cBs/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/16 第二十九場分享",
    "tags": [
      "Grok Bot",
      "AI 助手",
      "AI 代理",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0054",
    "status": "已公開",
    "author_display": "盧政良",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "社群共學"
    ],
    "title": "聊天室紀錄（12/16 Grok Bot 的日常使用與教學應用）",
    "summary": "12/16 分享時現場老師的提問與回饋：串接 LINE、與 OpenClaw／Hermes 的比較、記錄教學進度、AI 隱私疑慮",
    "description": "12/16 第二十九場分享的 Google Meet 聊天室紀錄。內含開場的現場投票回覆；問答時段老師提問：想知道怎麼串接 LINE、是否在手機上使用、用過 OpenClaw 和 Hermes 後為何改用 Grok Bot、下課後是自行讓 Grok 記錄教學進度還是由它主動詢問；有老師提醒 MUSE 近期的個資問題、不宜提供太多資料給 AI；趙晉鴻老師分享自己的用法：備課資料整理、錄下上課內容把教學邏輯變成教材、以個別化小老師協助學生解決上課不懂之處。",
    "resource_type": [
      "分享紀錄"
    ],
    "ai_tools": [
      "Grok Bot"
    ],
    "url": "https://drive.google.com/file/d/12g61LZIeLyVdhW5l5Xeo7_hmeQJiOmCa/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/16 第二十九場分享",
    "tags": [
      "Grok Bot",
      "AI 助手",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0055",
    "status": "已公開",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用",
      "命題與評量"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "課堂活動",
      "社群共學"
    ],
    "title": "GAS在課堂問答應用-以素養導向都卜勒為例",
    "summary": "趙晉鴻老師以素養導向都卜勒效應為例，示範用 Google Apps Script（GAS）打造課堂互動問答應用並提供實作資料",
    "description": "12/23 第三十場分享錄影：趙晉鴻老師分享「GAS在課堂問答應用-以素養導向都卜勒為例」，示範以 Google Apps Script 結合都卜勒・水波實驗互動網頁進行課堂問答與素養導向教學，並提供研習工作坊實作資料供老師下載演練；現場老師肯定互動性強，也交流了 GAS 每日讀寫配額上限的實務經驗。",
    "resource_type": [
      "錄影／教學示範"
    ],
    "ai_tools": [
      "Google Apps Script",
      "Web App"
    ],
    "url": "https://drive.google.com/file/d/14BI0yI_xhQnPbEF5hpkjMQnjyYgIFIyj/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/23 第三十場分享",
    "tags": [
      "GAS",
      "Google Apps Script",
      "課堂問答",
      "都卜勒效應",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0056",
    "status": "已公開",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用",
      "命題與評量"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "課堂活動",
      "社群共學"
    ],
    "title": "聊天室紀錄（12/23 GAS在課堂問答應用-以素養導向都卜勒為例）",
    "summary": "趙晉鴻老師貼出的都卜勒互動網頁與 GAS 實作資料夾連結，以及現場老師關於 GAS 每日配額上限的補充討論",
    "description": "12/23 第三十場分享的 Google Meet 聊天室紀錄。內含趙晉鴻老師貼出的「都卜勒・水波實驗」互動網頁（arpowchao.github.io/apps/doppler/index.html）與「GAS應用研習工作坊」實作資料下載資料夾連結；參與老師回饋互動性強、期待再來分享；小威老師提醒 GAS 有每日配額上限、太頻繁讀寫會觸頂，高中部黃信雄老師也分享曾因 AI 太頻繁讀寫遇過上限，並貼出 Google Apps Script 配額官方說明文件（developers.google.com/apps-script/guides/services/quotas?hl=zh-tw）。",
    "resource_type": [
      "分享紀錄"
    ],
    "ai_tools": [
      "Google Apps Script"
    ],
    "url": "https://drive.google.com/file/d/11d3ChWh4_PcD5EVKabWVLEg006msjc4b/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/23 第三十場分享",
    "tags": [
      "GAS",
      "都卜勒效應",
      "聊天室紀錄"
    ]
  },
  {
    "id": "PHAI-0057",
    "status": "已公開",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用",
      "命題與評量"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "課堂活動"
    ],
    "title": "都卜勒・水波實驗（12/23 課堂示範互動網頁）",
    "summary": "趙晉鴻老師在 12/23 分享中示範的都卜勒效應與水波實驗互動網頁（Physics Lab）",
    "description": "趙晉鴻老師在 12/23 第三十場分享「GAS在課堂問答應用-以素養導向都卜勒為例」中於聊天室分享的互動示範網頁「都卜勒・水波實驗 | Physics Lab」，可供物理課堂示範與搭配素養導向問答使用。",
    "resource_type": [
      "模擬／互動教材"
    ],
    "ai_tools": [
      "Web App",
      "HTML"
    ],
    "url": "https://arpowchao.github.io/apps/doppler/index.html",
    "license_scope": "公開網頁",
    "privacy_note": "講者公開網站；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/23 第三十場分享",
    "tags": [
      "都卜勒效應",
      "水波實驗",
      "互動網頁"
    ]
  },
  {
    "id": "PHAI-0058",
    "status": "已公開",
    "author_display": "趙晉鴻",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用",
      "命題與評量"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "社群共學"
    ],
    "title": "GAS 實作資料夾（12/23 研習工作坊下載）",
    "summary": "趙晉鴻老師於 12/23 分享提供的「GAS應用研習工作坊」實作資料 Google Drive 資料夾",
    "description": "趙晉鴻老師在 12/23 第三十場分享「GAS在課堂問答應用-以素養導向都卜勒為例」中於聊天室分享的實作資料下載資料夾（GAS應用研習工作坊），供老師下載跟著演練 GAS 課堂問答應用。",
    "resource_type": [
      "教材／講義／簡報"
    ],
    "ai_tools": [
      "Google Apps Script"
    ],
    "url": "https://drive.google.com/drive/folders/1mRJGBCVrkXS9epYnzpucmpj_bzConoO5?usp=sharing",
    "license_scope": "公開 Google Drive 資料夾",
    "privacy_note": "講者公開實作資料；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/23 第三十場分享",
    "tags": [
      "GAS",
      "Google Apps Script",
      "實作資料"
    ]
  },
  {
    "id": "PHAI-0059",
    "status": "已公開",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "課堂活動",
      "社群共學"
    ],
    "title": "AI連線實體的工具應用",
    "summary": "蕭妤真老師分享如何讓 AI 連結實體世界，示範肢體動作偵測的互動遊戲與多個 AI 一起討論的聊天室等應用",
    "description": "12/30 第三十一場分享錄影：蕭妤真老師分享「AI連線實體的工具應用」，示範讓 AI 工具連結鏡頭、肢體動作等實體情境做成互動遊戲，以及把多個 AI agent 拉進同一個聊天室討論的做法；現場老師交流了動作校正、可用於體育班或物理尺度單元等延伸想法，也討論了 CLI 工具需要付費訂閱等實務經驗。",
    "resource_type": [
      "錄影／教學示範"
    ],
    "ai_tools": [
      "AI Agent",
      "Web App"
    ],
    "url": "https://drive.google.com/file/d/1KMkpm7uV-6TvfCcOt4uTHdknhorwOBIs/view",
    "license_scope": "公開 Google Drive 分享錄影",
    "privacy_note": "公開分享錄影；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/30 第三十一場分享",
    "tags": [
      "AI連線實體",
      "互動遊戲",
      "多 AI agent",
      "分享錄影"
    ]
  },
  {
    "id": "PHAI-0060",
    "status": "已公開",
    "author_display": "蕭妤真",
    "author_visibility": "可公開",
    "physics_topic": [
      "AI 工具應用"
    ],
    "audience": [
      "教師備課",
      "教師教學",
      "課堂活動",
      "社群共學"
    ],
    "title": "聊天室紀錄（12/30 AI連線實體的工具應用）",
    "summary": "現場老師對動作互動遊戲與多 AI 聊天室的提問與延伸討論，含 Powers of Ten 科教影片連結",
    "description": "12/30 第三十一場分享的 Google Meet 聊天室紀錄。老師們討論動作互動遊戲可用於體育班動作、像跳舞機一樣玩，小威老師建議校正時讓遊戲暫停；江長屹老師提到曾想搭配高一物理尺度單元用上帝視角呈現，大家聯想到 1977 年經典科教影片 Powers of Ten，fong chang 老師貼出影片連結（youtube.com/watch?v=0fKBhvDjuy0）；有老師請講者再提供一次 PDF 提示詞、詢問如何建立多個 AI agent 的聊天室；小威老師補充這三套工具都有 CLI，但需付費訂閱、免費版無法使用；江長屹老師提到有 Mac 的話可以請 Codex 或 Claude 直接做成 AI 討論的桌面應用程式。",
    "resource_type": [
      "分享紀錄"
    ],
    "ai_tools": [
      "AI Agent"
    ],
    "url": "https://drive.google.com/file/d/10NbyW69V86y1CQcGKzqeDIly47a706AZ/view",
    "license_scope": "Google Drive 分享文字檔",
    "privacy_note": "Meet 聊天室紀錄；引用時請保留講者與 PhAI 共學圈來源",
    "source_event": "12/30 第三十一場分享",
    "tags": [
      "多 AI agent",
      "AI連線實體",
      "聊天室紀錄"
    ]
  }
];

/** 分享場次時間軸（依日期排序，新增場次直接加一筆） */
window.PHAI_SESSIONS = [
  {
    "no": 1,
    "date": "2026-05-20",
    "label": "5/20",
    "title": "Codex × Agent 協作——讓 AI 成為你的教學助理團隊",
    "speaker": "盧政良",
    "resource_id": "PHAI-0001"
  },
  {
    "no": 2,
    "date": "2026-05-27",
    "label": "5/27",
    "title": "如何打造課堂適合且隨手可用的物理模擬教材",
    "speaker": "江長屹",
    "resource_id": "PHAI-0002"
  },
  {
    "no": 3,
    "date": "2026-06-03",
    "label": "6/3",
    "title": "NotebookLM × 探究命題——科展題目轉化為符合課綱的探究題",
    "speaker": "趙晉鴻",
    "resource_id": "PHAI-0003"
  },
  {
    "no": 4,
    "date": "2026-06-10",
    "label": "6/10",
    "title": "素養導向出題 Agent 實戰",
    "speaker": "吳易哲",
    "resource_id": "PHAI-0004"
  },
  {
    "no": 5,
    "date": "2026-06-17",
    "label": "6/17",
    "title": "本地端大模型 × Hermes 龍蝦——把 AI 教學助理裝進自己的電腦",
    "speaker": "盧政良",
    "resource_id": "PHAI-0005"
  },
  {
    "no": 6,
    "date": "2026-06-24",
    "label": "6/24",
    "title": "學會模擬的下一步——如何將模擬與評量結合",
    "speaker": "江長屹",
    "resource_id": "PHAI-0006"
  },
  {
    "no": 7,
    "date": "2026-07-01",
    "label": "7/1",
    "title": "Antigravity IDE 實戰入門——讓 AI 走進你的教材開發環境",
    "speaker": "趙晉鴻",
    "resource_id": "PHAI-0007"
  },
  {
    "no": 8,
    "date": "2026-07-08",
    "label": "7/8",
    "title": "如何建立 Skill，並產出更符合教師需求的內容",
    "speaker": "吳易哲",
    "resource_id": "PHAI-0013"
  },
  {
    "no": 9,
    "date": "2026-07-15",
    "label": "7/15",
    "title": "線上互動 Q&A：AI 物理教學問題現場拆解",
    "speaker": "PhAI 講師群",
    "resource_id": "PHAI-0015"
  },
  {
    "no": 10,
    "date": "2026-07-22",
    "label": "7/22",
    "title": "AI 模擬與視覺化入門：從概念到互動動態",
    "speaker": "江長屹、趙晉鴻、盧政良",
    "resource_id": "PHAI-0016"
  },
  {
    "no": 11,
    "date": "2026-07-29",
    "label": "7/29",
    "title": "AI × 學生探究實作：從提問到科學論證",
    "speaker": "PhAI 講師群",
    "resource_id": "PHAI-0014"
  },
  {
    "no": 12,
    "date": "2026-08-05",
    "label": "8/5",
    "title": "教師個人 AI 工作流與教材專案管理：從一次性對話到可累積、可版本控制的系統",
    "speaker": "江長屹、趙晉鴻、蔡明勳、盧政良",
    "resource_id": "PHAI-0017"
  },
  {
    "no": 13,
    "date": "2026-08-12",
    "label": "8/12",
    "title": "解放批改地獄——自製「PM批改精靈」",
    "speaker": "蔡明勳（小威）／南崁高中",
    "resource_id": "PHAI-0018"
  },
  {
    "no": 14,
    "date": "2026-08-26",
    "label": "8/26",
    "title": "報告寫得很好，學生真的懂嗎？AI 讀報告、個別追問與教師評量",
    "speaker": "江長屹",
    "resource_id": "PHAI-0019"
  },
  {
    "no": 15,
    "date": "2026-09-02",
    "label": "9/2",
    "title": "Obsidian × AI：把教材、想法與教學脈絡變成可以累積的系統",
    "speaker": "盧政良",
    "resource_id": "PHAI-0020"
  },
  {
    "no": 16,
    "date": "2026-09-09",
    "label": "9/9",
    "title": "3B1B × 物理教學：把抽象概念做成看得懂、能操作的視覺教材",
    "speaker": "趙晉鴻",
    "resource_id": "PHAI-0021"
  },
  {
    "no": 17,
    "date": "2026-09-23",
    "label": "9/23",
    "title": "AI × 課堂設計：讓學生愛上學習的祕密武器",
    "speaker": "蕭妤真",
    "resource_id": "PHAI-0022"
  },
  {
    "no": 18,
    "date": "2026-09-30",
    "label": "9/30",
    "title": "Google Flow × Omni 教學應用分享",
    "speaker": "吳易哲／陽明高中",
    "resource_id": "PHAI-0023"
  },
  {
    "no": 19,
    "date": "2026-10-07",
    "label": "10/7",
    "title": "魔法弓箭",
    "speaker": "蔡明勳（小威）／南崁高中",
    "resource_id": "PHAI-0024"
  },
  {
    "no": 20,
    "date": "2026-10-14",
    "label": "10/14",
    "title": "Blender × GitHub × Codex：蓋一個你自己的模擬實驗室",
    "speaker": "江長屹",
    "resource_id": "PHAI-0026"
  },
  {
    "no": 21,
    "date": "2026-10-21",
    "label": "10/21",
    "title": "AI × 幾何光學：從解題引導到互動模擬的建模學習",
    "speaker": "盧政良",
    "resource_id": "PHAI-0029"
  },
  {
    "no": 22,
    "date": "2026-10-28",
    "label": "10/28",
    "title": "AI 輔助命題實作：從學習單到段考試卷",
    "speaker": "趙晉鴻",
    "resource_id": "PHAI-0030"
  },
  {
    "no": 23,
    "date": "2026-11-04",
    "label": "11/4",
    "title": "AI 解題影片實作：從題目到講義中的 QR Code",
    "speaker": "蕭妤真",
    "resource_id": "PHAI-0032"
  },
  {
    "no": 24,
    "date": "2026-11-11",
    "label": "11/11",
    "title": "從生活到教學，AI到底該不該訂閱？",
    "speaker": "陳偉昌",
    "resource_id": "PHAI-0036"
  },
  {
    "no": 25,
    "date": "2026-11-18",
    "label": "11/18",
    "title": "AI x GAS 系統，讓Google App Script做你的後台管理班級事務",
    "speaker": "吳易哲",
    "resource_id": "PHAI-0040"
  },
  {
    "no": 26,
    "date": "2026-11-25",
    "label": "11/25",
    "title": "利用AI把教學活動變成有趣的小遊戲",
    "speaker": "白家瑞",
    "resource_id": "PHAI-0041"
  },
  {
    "no": 27,
    "date": "2026-12-02",
    "label": "12/2",
    "title": "從遊戲融入教學到 AI 自造教材：物理教師的十年探索",
    "speaker": "蔡明勳（小威）／南崁高中",
    "resource_id": "PHAI-0046"
  },
  {
    "no": 28,
    "date": "2026-12-09",
    "label": "12/9",
    "title": "從 phyphox 發想到 Phylab：用 AI 打造手機感測實驗",
    "speaker": "江長屹",
    "resource_id": "PHAI-0050"
  },
  {
    "no": 29,
    "date": "2026-12-16",
    "label": "12/16",
    "title": "Grok Bot 的日常使用與教學應用：一位物理老師的 55 個 AI 助手",
    "speaker": "盧政良",
    "resource_id": "PHAI-0053"
  },
  {
    "no": 30,
    "date": "2026-12-23",
    "label": "12/23",
    "title": "GAS在課堂問答應用-以素養導向都卜勒為例",
    "speaker": "趙晉鴻",
    "resource_id": "PHAI-0055"
  },
  {
    "no": 31,
    "date": "2026-12-30",
    "label": "12/30",
    "title": "AI連線實體的工具應用",
    "speaker": "蕭妤真",
    "resource_id": "PHAI-0059"
  }
];
