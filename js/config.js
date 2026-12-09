//config.js
//メール送信機能は本番環境のみで実現する。またはテストで切り替える
// 本番環境自動判定
const HOST = location.hostname;
const ENV_NAME =
  HOST === 'portal.matsudo-cpo.info' ? 'production'
  : HOST === 'matsudocpo.vercel.app'  ? 'staging'
  : 'dev'; // develop のブランチ用URL、localhost など

const SUPABASE_PROD = {
  SUPABASE_URL: 'https://vafuldidcdweedjwrvwh.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhZnVsZGlkY2R3ZWVkandydndoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExMDE4NjUsImV4cCI6MjEwNjY3Nzg2NX0.etLTdndAHaujhjFmqZ_ct1TtdQ45T3lFWdT94KBenxY'
};
const SUPABASE_DEV = {
  SUPABASE_URL: 'https://dylrgcsrlqvyjjggbrdb.supabase.co',
  SUPABASE_ANON_KEY:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5bHJnY3NybHF2eWpqZ2dicmRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg4MTU3MjEsImV4cCI6MjEwNDM5MTcyMX0.a1wHWtVJYIdihnNqd16AtyB0cczwnH0vtEQctQA98rE'
};

/*
/      EMAIL_NOTIFY_ENABLED  メール送信機能、本番では必ず true
/      DEV_AUTO_LOGIN        ログイン認証省略、本番では必ず false
/      ROLE_CONTROL_ENABLED  役割で権限分けたいなら、true
*/
const ENV = {
  production: { ...SUPABASE_PROD, EMAIL_NOTIFY_ENABLED: true,  DEV_AUTO_LOGIN: false, ROLE_CONTROL_ENABLED: false },
  staging:    { ...SUPABASE_DEV,  EMAIL_NOTIFY_ENABLED: false, DEV_AUTO_LOGIN: false, ROLE_CONTROL_ENABLED: false },
  dev:        { ...SUPABASE_DEV,  EMAIL_NOTIFY_ENABLED: false, DEV_AUTO_LOGIN: true,  ROLE_CONTROL_ENABLED: false }
}[ENV_NAME];

window.ENV_NAME = ENV_NAME;

window.EMAIL_NOTIFY_ENABLED = ENV.EMAIL_NOTIFY_ENABLED;
window.DEV_AUTO_LOGIN = ENV.DEV_AUTO_LOGIN;
window.ROLE_CONTROL_ENABLED = ENV.ROLE_CONTROL_ENABLED;
const SUPABASE_URL = ENV.SUPABASE_URL;
const SUPABASE_ANON_KEY = ENV.SUPABASE_ANON_KEY;

// 固定文字列・URLを window に設定
window.APP_CONSTANTS = {
  // 主要資料リスト
  PRIMARY_LIBRARY_LINKS: [
    { label: '📄 Dolce 最新号 (PDF)', protectedPath: '/member/pdf/dolce/dolce.pdf' },
    { label: '📋 練習予定表 (全体版)', protectedPath: '/member/pdf/schedule/260509schedule_202611129up.pdf' },
    { label: '📋 27年春定期関係',
      children: [
        { label: '練習予定表（全体版)', protectedPath: 'member/pdf/schedule/260509schedule_202611129up.pdf'
          //url: 'https://vafuldidcdweedjwrvwh.supabase.co/storage/v1/object/public/attachments/2027springschedule1207.pdf' 
        },
        { label: '眠れる森の美女セレクション', //protectedPath: 'member/pdf/schedule/260509眠れる森の美女セレクション.pdf'
          protectedPath: 'member/pdf/schedule/260509%E7%9C%A0%E3%82%8C%E3%82%8B%E6%A3%AE%E3%81%AE%E7%BE%8E%E5%A5%B3%E3%82%BB%E3%83%AC%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3.pdf' 
        },
      ]
    },
    { label: '🎵 練習録音',
	    children: [
	      { label: '市民コンサート', url: 'https://drive.google.com/drive/folders/1kr8D0ddeT-WVKzbKHPhH9f1vzGeSuNhd' },
		    { label: '音楽のまち音楽祭', url: 'https://drive.google.com/drive/folders/19bcpnxgka-t5qLXG6B0Pld4GC0Rp9T_6?usp=drive_link' }
	    ]
	  }
  ],

  //
  // →→→その他資料・名簿リスト・・・可変。必要に応じて増減。いつでも可←←←
  //
  OTHER_LIBRARY_LINKS: [
    { label: '室内楽演奏会関係',
      children: [
        { label: '2022年度室内楽演奏会特設サイト', url: 'https://matsudo-cpo.info/member/chamber_music_concert/index.html' },
        { label: '2023年度室内楽演奏会演奏動画', url: 'https://youtu.be/DC3tJMQu7gc' },
        { label: '2024年度団内演奏会演奏動画', url: 'https://www.youtube.com/watch?v=5la3z0lEjNQ' },
        { label: '2024年度室内楽演奏会演奏動画', url: 'https://youtu.be/rqb9EQJJtzI' }
	    ]
	  },
    { label: 'アンケート',
      children: [
        { label: '第46回定期演奏会 アンケート集計結果', protectedPath: '/member/pdf/survey/20240526_survey.pdf' },
        { label: 'ファミリーコンサート2024 アンケート集計結果', protectedPath: '/member/pdf/survey/20240929_survey.pdf' },
        { label: 'ファミリーコンサート2025 アンケート集計結果', protectedPath: '/member/pdf/survey/20250429_survey.pdf' },
        { label: '第47回定期演奏会 アンケート集計結果', protectedPath: '/member/pdf/survey/20250914_survey.pdf' },
        { label: '第48回定期演奏会 アンケート集計結果', protectedPath: '/member/pdf/survey/20260517_survey.pdf' },
        { label: 'ファミリーコンサート2026 アンケート集計結果', protectedPath: '/member/pdf/survey/20260913_survey.pdf' }
	    ]
	  },
    { label: '👥 団員名簿PDF', protectedPath: '/member/pdf/memberlist/memberlist_20260418.pdf' },
	  { label: '😊 団員募集チラシPDF', protectedPath: '/member/pdf/other/member_recruiting_202307.pdf' },
    { label: '📜 団則・規約 (PDF)', protectedPath: '/member/pdf/mcpo_agreement_20230429.pdf' },
    { label: '📝 休団・退団届フォーム（工事中）', url: 'https://forms.google.com/...' }
  ],
    
  CALENDAR_NOTICES: [
    '原則：17:50集合、18:30音出し',
    '欠席・遅刻は必ずパートリーダーに連絡。'
  ],

  // SNS・チケットロゴリスト（配列化して一括管理）
  SOCIAL_LINKS: [
    { name: 'X', url: 'https://x.com/Matsudocityphil', img: './X-logo.png', class: 'x-img' },
    { name: 'Instagram', url: 'https://www.instagram.com/matsudo_city_orchestra/', img: './Instagram_logo.png', class: 'instagram-img' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100092686631174', img: './Facebook_logo.png', class: 'facebook-img' },
    { name: 'teket', url: 'https://teket.jp/events?word=%E6%9D%BE%E6%88%B8%E3%82%B7%E3%83%86%E3%82%A3%E3%83%95%E3%82%A3%E3%83%AB&category=&region=&event_date_from=&event_date_to=', img: './teket-logo-h.png', class: 'teket-img' }
  ]
};


// テストユーザID
const DEV_TEST_USER_ID = '182409af-df6e-4220-a3c7-64553e0842f7';

// 全画面共有のSupabaseクライアントインスタンス
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: window.localStorage, // Supabase AuthのセッションをlocalStorageに保存
    persistSession: true, // セッションをsessionStorageに保存
    autoRefreshToken: true, // トークンの自動更新をsessionStorageに保存
  }
});

function formatDateToISO(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toISOString();
}

