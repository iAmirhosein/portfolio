/*
 * اطلاعات تماس، مهارت‌ها و سوابق کاری — اینجا را با اطلاعات واقعی خودتان پر کنید.
 * Contact details, skills and experience — fill these in with your real details.
 *
 * هر لینکی که خالی ("") بماند، روی سایت نمایش داده نمی‌شود.
 * مقدارهایی که با REPLACE_ME شروع شده‌اند جای‌نگهدارند و باید عوض شوند.
 */
window.SITE_CONFIG = {
  // عکس شما برای بخش اول سایت (سیاه‌وسفید نمایش داده می‌شود)، مثلاً "assets/me.jpg"
  // پیشنهاد: عمودی، حدود ۸۰۰×۱۰۰۰ پیکسل. تا خالی است، «iA» جایش نمایش داده می‌شود.
  photo: "assets/me.jpg",

  // صفحه‌های اپ برای بخش اول، داخل قاب گوشی: [چپ، وسط (جلو)، راست]
  // اگر پر باشد به‌جای عکس شما نمایش داده می‌شود؛ برای برگشتن به عکس، [] بگذارید
  heroScreens: [
    { src: "assets/projects/alpha-shome/01.jpg", alt: "Alpha SHome" },
    { src: "assets/projects/am-up/01.jpg", alt: "AmUp" },
    { src: "assets/projects/rasht-radio/02.jpg", alt: "Rasht Radio" }
  ],

  email: "iAmirhosein7@gmail.com",

  // فقط یوزرنیم، بدون @ — مثلاً "iAmirhosein"
  telegram: "iAmirhosein_dev",

  // یوزرنیم واتس‌اپ، یا شماره با کد کشور و بدون + (مثلاً "989121234567")
  // شماره → لینک مستقیم wa.me؛ یوزرنیم → دکمه‌ای که یوزرنیم را کپی می‌کند
  // (واتس‌اپ هنوز لینک رسمی برای یوزرنیم منتشر نکرده است)
  whatsapp: "iAmirhosein_dev",

  // لینک کامل پروفایل
  linkedin: "https://www.linkedin.com/in/amirhosein-kohansal/",
  github: "https://github.com/iAmirhosein",

  // مهارت‌ها برای نوار متحرک زیر بخش اول، به ترتیب نمایش
  skills: [
    "Swift", "Objective-C", "UIKit", "SwiftUI", "Combine", "REST APIs", "Alamofire", "WebRTC", "CallKit", "MQTT",
    "WebSocket", "Socket.IO", "TCP", "Core Data", "Realm", "AVFoundation", "ARKit",
    "Firebase", "Firestore", "Cloud Messaging", "Google Maps", "MapKit",
    "Swift Package Manager", "CocoaPods", "Git", "App Store Connect"
  ],

  // بخش Expertise: هر گروه یک عنوان { fa, en } و فهرست مهارت‌ها
  expertise: [
    {
      title: { fa: "زبان و رابط کاربری", en: "Language & UI" },
      items: ["Swift", "Objective-C", "UIKit", "SwiftUI", "Auto Layout", "Storyboards", "Programmatic UI"]
    },
    {
      title: { fa: "معماری و کیفیت", en: "Architecture & quality" },
      items: ["MVVM", "MVC", "Combine", "async/await", "XCTest", "Localization", "RTL"]
    },
    {
      title: { fa: "شبکه", en: "Networking" },
      items: ["REST APIs", "Alamofire", "WebSocket", "Socket.IO", "MQTT", "TCP", "ESPTouch v2"]
    },
    {
      title: { fa: "تماس صوتی و تصویری", en: "Voice & video" },
      items: ["WebRTC", "VoIP", "Agora", "Twilio", "Jitsi"]
    },
    {
      title: { fa: "فریم‌ورک‌های iOS و داده", en: "iOS frameworks & data" },
      items: ["Core Data", "Realm", "AVFoundation", "MapKit", "ARKit", "User Notifications", "CallKit", "PushKit", "Core Location", "CryptoKit"]
    },
    {
      title: { fa: "سرویس‌ها و SDKها", en: "Services & SDKs" },
      items: ["Firebase", "Firebase Auth", "Firestore", "Realtime Database", "Cloud Messaging", "Google Maps", "Google Sign-In", "Sign in with Apple"]
    },
    {
      title: { fa: "ابزار و انتشار", en: "Tooling & release" },
      items: ["Xcode", "Git", "GitLab", "Figma", "Swift Package Manager", "CocoaPods", "TestFlight", "App Store Connect"]
    }
  ],

  // بخش Experience. هر مورد: نقش، پروژه، شرکت، سال (from/to؛ to: null یعنی «اکنون»)،
  // کشور (country)، نوع همکاری (type)، خلاصه، دستاوردهای اصلی (points)،
  // مسئولیت‌های بیشتر که با کلیک باز می‌شوند (more) و تکنولوژی‌ها (tech)
  experience: [
    {
      from: 2020, to: null,
      role: { fa: "توسعه‌دهنده‌ی iOS", en: "iOS Developer" },
      project: "Alpha Smart Home",
      company: "Alpha Smart Home",
      country: { fa: "ایران", en: "Iran" },
      summary: {
        fa: "طراحی و توسعه‌ی اپلیکیشن iOS آلفا اسمارت‌هوم، با مسئولیت کامل فرایند توسعه‌ی iOS، از طراحی UI/UX تا معماری و پیاده‌سازی اپ.",
        en: "Designed and developed the iOS application for Alpha Smart Home, taking ownership of the complete iOS development process, from UI/UX design to application architecture and implementation."
      },
      points: {
        fa: [
          "مسئولیت کامل اپ iOS با بیش از ۲ هزار دستگاه ثبت‌شده در ۱۵ نوع مختلف، و ساخت بیش از ۴۰ نسخه از سال ۲۰۲۱.",
          "پیشنهاد و پیاده‌سازی کنترل از راه دور با MQTT و رمزنگاری AES، تا دستگاه‌ها بیرون از خانه هم در دسترس باشند.",
          "پیاده‌سازی کنترل محلی با HTTP و WebSocket، راه‌اندازی دستگاه‌ها با ESPTouch v2، روتین‌های خودکار و دسترسی مشترک اعضای خانه.",
          "هدایت نسخه‌ی ۲ که در حال توسعه است: بازطراحی کامل رابط کاربری، دیزاین‌سیستم مشترک، معماری لایه‌ای MVVM، نسخه‌ی iPad، پشتیبانی از زبان‌های راست‌به‌چپ و بیش از ۸۰۰ تست خودکار.",
          "ساخت پنل‌های کنترل iPad و iPhone برای روشنایی، پرده، امنیت و سیستم صوتی و تصویری."
        ],
        en: [
          "Own the iOS app for a platform with 2,000+ registered devices across 15 device types, delivering 40+ versions since 2021.",
          "Proposed and built remote control over AES-encrypted MQTT, so devices work from anywhere, not only on home Wi-Fi.",
          "Built local control over HTTP and WebSocket, device setup with ESPTouch v2, automated routines, and shared home access.",
          "Leading the 2.0 release: a complete UI redesign with a shared design system, a new layered MVVM architecture, iPad layouts, right-to-left support and 800+ automated tests.",
          "Built companion iPad and iPhone control panels for lighting, curtains, security and multimedia."
        ]
      },
      more: {
        fa: [
          "طراحی UI/UX اپ در Figma و پیاده‌سازی رابط‌ها با Swift و UIKit.",
          "تعریف معماری اپ، ساختار پروژه و معماری داده در سمت اپ.",
          "پیاده‌سازی ارتباط محلی و از راه دور بین اپ و دستگاه‌های خانه‌ی هوشمند.",
          "استفاده از MQTT، REST API و WebSocket برای ارتباط با دستگاه‌ها و دسترسی از راه دور.",
          "توسعه‌ی رابط‌ها و جریان‌های تعامل مخصوص هر دستگاه، برای محصولات مختلف خانه‌ی هوشمند."
        ],
        en: [
          "Designed the application UI/UX in Figma and implemented the interfaces using Swift and UIKit.",
          "Defined the application architecture, project structure, and app-side data architecture.",
          "Implemented local and remote communication between the app and smart home devices.",
          "Integrated MQTT, REST APIs, and WebSocket for device communication and remote access.",
          "Developed device-specific interfaces and interaction flows for different smart home products."
        ]
      },
      tech: ["Swift", "UIKit", "Figma", "MQTT", "REST APIs", "Alamofire", "WebSocket", "Socket.IO", "TCP", "Core Data", "User Notifications", "Firebase", "Google Sign-In", "Sign in with Apple", "Combine", "CryptoKit", "Keychain", "XCTest"]
    },
    {
      from: 2021, to: 2026,
      role: { fa: "توسعه‌دهنده‌ی iOS", en: "iOS Developer" },
      project: "AmUp",
      company: "Faraz Partoei",
      country: { fa: "عمان", en: "Oman" },
      type: { fa: "پروژه‌ای و دورکاری", en: "Remote contract" },
      summary: {
        fa: "هدایت توسعه‌ی iOS اپ AmUp، با مسئولیت کامل اپ از طراحی اولیه‌ی UI/UX تا معماری و پیاده‌سازی کامل.",
        en: "Led the iOS development of AmUp, taking ownership of the application from initial UI/UX design to architecture and full implementation."
      },
      points: {
        fa: [
          "هدایت توسعه‌ی iOS در پنج سال همکاری، از اولین طرح‌های Figma تا انتشار در App Store و به‌روزرسانی‌های بعدی.",
          "نمایش رویدادها و کلاب‌های اطراف کاربر روی نقشه با Google Maps و Google Places.",
          "اتصال اپ به بیش از ۷۰ مسیر API برای رویدادها، درخواست‌های پیوستن، کلاب‌ها، پست‌ها، کامنت‌ها و دنبال‌کننده‌ها.",
          "پیاده‌سازی چت بلادرنگ، نوتیفیکیشن، Universal Links و ورود با حساب گوگل و اپل."
        ],
        en: [
          "Led iOS development for five years, from the first Figma designs to App Store release and ongoing updates.",
          "Built map-based discovery of nearby events and clubs with Google Maps, Google Places and geo queries.",
          "Integrated 70+ REST endpoints covering events, join requests, clubs, posts, comments and followers.",
          "Developed real-time chat, push notifications, universal links, and sign-in with Google and Apple."
        ]
      },
      more: {
        fa: [
          "طراحی UI/UX اپ در Figma و تبدیل طرح‌ها به رابط‌های نیتیو iOS.",
          "تعریف معماری اپ، ساختار پروژه و معماری داده در سمت اپ.",
          "توسعه‌ی قابلیت‌های اصلی اپ و جریان‌های تعامل کاربر.",
          "پیاده‌سازی اتصال به API و مدیریت ارتباط اپ iOS با سرویس‌های بک‌اند.",
          "تمرکز بر ساخت اپی نگهداری‌پذیر، مقیاس‌پذیر و کاربرپسند."
        ],
        en: [
          "Designed the application UI/UX in Figma and translated the designs into native iOS interfaces.",
          "Defined the application architecture, project structure, and app-side data architecture.",
          "Developed the application's core features and user interaction flows.",
          "Implemented API integration and handled communication between the iOS application and backend services.",
          "Focused on building a maintainable, scalable, and user-friendly application."
        ]
      },
      tech: ["Swift", "UIKit", "Auto Layout", "Figma", "REST APIs", "Alamofire", "User Notifications", "Firebase", "Firestore", "Cloud Messaging", "Google Maps", "Google Sign-In", "Sign in with Apple", "Google Places", "Core Location", "MessageKit"]
    },
    {
      from: 2021, to: 2025,
      role: { fa: "توسعه‌دهنده‌ی iOS", en: "iOS Developer" },
      project: "Hang",
      company: "Zyma",
      country: { fa: "آمریکا", en: "United States" },
      type: { fa: "پروژه‌ای و دورکاری", en: "Remote contract" },
      summary: {
        fa: "طراحی و توسعه‌ی اپلیکیشن iOS هنگ، با مسئولیت کامل پیاده‌سازی iOS، طراحی UI/UX و معماری اپ.",
        en: "Designed and developed the iOS application for Hang, taking responsibility for the complete iOS implementation, UI/UX design, and application architecture."
      },
      points: {
        fa: [
          "طراحی معماری اپ و ساختار دیتابیس Firestore، و بعد انتقال اپ به بک‌اند اختصاصی و همفکری با برنامه‌نویس بک‌اند در طراحی آن.",
          "ساخت اتاق‌های تصویری چندنفره و تماس صوتی، و کار با سه SDK مختلف (Twilio، Jitsi و Agora) در طول پروژه.",
          "نمایش تماس‌ها مثل تماس‌های عادی آیفون با CallKit و PushKit، همراه با حالت تصویر در تصویر.",
          "ساخت چهار بازی گروهی داخل اتاق‌های تصویری که با WebSocket بین بازیکن‌ها همگام می‌شوند.",
          "ساخت اکستنشن‌های نوتیفیکیشن برای تماس‌های ورودی و ازدست‌رفته."
        ],
        en: [
          "Designed the app architecture and its Firestore data model, then migrated the app to a dedicated backend, collaborating with the backend developer on its design.",
          "Built multi-user video rooms and voice calls, working with three calling SDKs (Twilio, Jitsi, Agora) as the product evolved.",
          "Made calls feel native with CallKit, VoIP push through PushKit, and Picture in Picture.",
          "Developed four multiplayer mini-games played inside video rooms and synchronized over WebSocket.",
          "Created notification service and content extensions for rich call and missed-call notifications."
        ]
      },
      more: {
        fa: [
          "طراحی UI/UX اپ در Figma و پیاده‌سازی رابط‌ها با Swift و UIKit.",
          "تعریف معماری اپ، ساختار پروژه و معماری داده در سمت اپ.",
          "پیاده‌سازی تماس تصویری با WebRTC.",
          "توسعه‌ی جریان‌های اصلی اپ و قابلیت‌هایی که کاربر با آن‌ها سروکار دارد.",
          "تمرکز بر کیفیت کد، نگهداری‌پذیری و تجربه‌ی کاربری روان."
        ],
        en: [
          "Designed the application UI/UX in Figma and implemented the interfaces using Swift and UIKit.",
          "Defined the application architecture, project structure, and app-side data architecture.",
          "Implemented video communication features using WebRTC.",
          "Developed the core application flows and user-facing features.",
          "Focused on code quality, maintainability, and a smooth user experience."
        ]
      },
      tech: ["Swift", "UIKit", "Figma", "WebRTC", "REST APIs", "Alamofire", "WebSocket", "VoIP", "Agora", "Twilio", "Jitsi", "User Notifications", "Firebase", "Firestore", "CallKit", "PushKit"]
    },
    {
      from: 2019, to: 2020,
      role: { fa: "توسعه‌دهنده‌ی iOS", en: "iOS Developer" },
      project: "Rasht Radio",
      company: "Archismdirect",
      country: { fa: "ایران", en: "Iran" },
      summary: {
        fa: "طراحی و توسعه‌ی اپلیکیشن نیتیو iOS رادیو رشت، با مدیریت کامل فرایند توسعه‌ی iOS، شامل طراحی UI/UX، معماری و پیاده‌سازی اپ.",
        en: "Designed and developed the native iOS application for Rasht Radio, managing the complete iOS development process, including UI/UX design, application architecture, and implementation."
      },
      points: {
        fa: [
          "طراحی و ساخت اپ رسانه‌ای برای مرور و پخش پادکست و ویدیو در دسته‌بندی‌های مختلف."
        ],
        en: [
          "Designed and built a native media app for browsing and playing podcasts and video by category."
        ]
      },
      more: {
        fa: [
          "طراحی UI/UX اپ در Figma و پیاده‌سازی رابط‌های نیتیو iOS.",
          "تعریف معماری اپ، ساختار پروژه و معماری داده در سمت اپ.",
          "توسعه‌ی قابلیت‌های اصلی اپ و جریان‌های تعامل با محتوا.",
          "اتصال به سرویس‌های بک‌اند و پیاده‌سازی قابلیت‌های لازم در سمت اپ.",
          "تمرکز بر کارایی، نگهداری‌پذیری و ارائه‌ی یک تجربه‌ی رسانه‌ای باکیفیت."
        ],
        en: [
          "Designed the application UI/UX in Figma and implemented the native iOS interfaces.",
          "Defined the application architecture, project structure, and app-side data architecture.",
          "Developed the application's core features and content interaction flows.",
          "Integrated backend services and implemented the required application-side functionality.",
          "Focused on performance, maintainability, and delivering a polished media experience."
        ]
      },
      tech: ["Swift", "UIKit", "Figma", "REST APIs", "Alamofire"]
    }
  ]
};
