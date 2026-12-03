/*
 * All site content lives here — edit this file to update the site.
 * Each text field has an English (en) and Vietnamese (vi) version.
 */
window.SITE = {
  profile: {
    name: "Long Do",
    nickname: "Logan",
    email: "longdt57@gmail.com",
    linkedin: "https://www.linkedin.com/in/longdt57",
    github: "https://github.com/longdt57",
    cvPdf: "assets/Resume-Long-Do-Android-2026.pdf",
    // Portrait photo — the initials badge shows if it fails to load.
    avatar: "assets/avatar.webp",
    // How the photo is framed inside the circle: zoom (background-size) and focus point.
    avatarFrame: { size: "227%", position: "83% 88%" },
  },

  ui: {
    en: {
      nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", cv: "CV" },
      contact: "Contact",
      langLabel: "Switch language to Vietnamese",
      hello: "Hi, I'm Long (Logan).",
      heroTitle: "Senior Mobile Engineer with 9+ years’ experience",
      heroAccent: "Android · iOS · Kotlin Multiplatform",
      heroSub: "I design scalable mobile architectures, automate delivery pipelines, and ship apps used by millions of people.",
      ctaPrimary: "Get in touch",
      ctaSecondary: "Download CV",
      location: "Hanoi, Vietnam — open to new opportunities",
      stats: [
        { value: "9+ years", label: "building native Android" },
        { value: "Millions", label: "of users on apps I shipped" },
        { value: "5 companies", label: "Samsung · One Mount · Rakuten · SilverAI · Franki" },
        { value: "VN · JP · US", label: "international teams" },
      ],
      projectsEyebrow: "Featured projects",
      projectsTitle: "Real products, real users",
      focusEyebrow: "What I do",
      focusTitle: "Where I add the most value",
      expEyebrow: "Experience",
      expTitle: "A decade of shipping mobile",
      responsibilities: "Responsibilities",
      achievements: "Achievements",
      skillsEyebrow: "Skills",
      skillsTitle: "Tools of the trade",
      eduEyebrow: "Background",
      eduTitle: "Education, certifications & awards",
      education: "Education",
      certifications: "Certifications",
      awards: "Honors & awards",
      ctaTitle: "Let’s build something great together",
      ctaText: "Looking for a senior mobile engineer for Android, iOS or KMP? I’d love to hear about your product and team.",
      emailMe: "Email me",
      footer: "Built with plain HTML, CSS & JS.",
      backToTop: "Back to top",
    },
    vi: {
      nav: { about: "Giới thiệu", experience: "Kinh nghiệm", projects: "Dự án", skills: "Kỹ năng", cv: "CV" },
      contact: "Liên hệ",
      langLabel: "Chuyển sang tiếng Anh",
      hello: "Xin chào, mình là Long (Logan).",
      heroTitle: "Senior Mobile Engineer với hơn 9 năm kinh nghiệm",
      heroAccent: "Android · iOS · Kotlin Multiplatform",
      heroSub: "Mình thiết kế kiến trúc mobile dễ mở rộng, tự động hoá quy trình phát hành và xây dựng những ứng dụng phục vụ hàng triệu người dùng.",
      ctaPrimary: "Liên hệ với mình",
      ctaSecondary: "Tải CV",
      location: "Hà Nội, Việt Nam — sẵn sàng cho cơ hội mới",
      stats: [
        { value: "9+ năm", label: "phát triển Android native" },
        { value: "Hàng triệu", label: "người dùng trên các app mình làm" },
        { value: "5 công ty", label: "Samsung · One Mount · Rakuten · SilverAI · Franki" },
        { value: "VN · JP · US", label: "làm việc với đội ngũ quốc tế" },
      ],
      projectsEyebrow: "Dự án tiêu biểu",
      projectsTitle: "Sản phẩm thật, người dùng thật",
      focusEyebrow: "Mình làm gì",
      focusTitle: "Thế mạnh của mình",
      expEyebrow: "Kinh nghiệm",
      expTitle: "Hơn một thập kỷ làm mobile",
      responsibilities: "Công việc",
      achievements: "Thành tựu",
      skillsEyebrow: "Kỹ năng",
      skillsTitle: "Công cụ & công nghệ",
      eduEyebrow: "Nền tảng",
      eduTitle: "Học vấn, chứng chỉ & giải thưởng",
      education: "Học vấn",
      certifications: "Chứng chỉ",
      awards: "Giải thưởng",
      ctaTitle: "Cùng nhau xây dựng sản phẩm tuyệt vời",
      ctaText: "Bạn đang tìm một senior mobile engineer cho Android, iOS hoặc KMP? Mình rất muốn nghe về sản phẩm và đội ngũ của bạn.",
      emailMe: "Gửi email",
      footer: "Xây dựng bằng HTML, CSS & JS thuần.",
      backToTop: "Lên đầu trang",
    },
  },

  projects: [
    {
      name: "Franki",
      icon: "coin",
      tags: ["Kotlin", "Jetpack Compose", "In-app purchase", "CI/CD"],
      meta: { en: "Franki Inc · Restaurant cash back · Android", vi: "Franki Inc · Hoàn tiền nhà hàng · Android" },
      desc: {
        en: "Restaurant cash-back app in the US with 100K+ downloads. Own the Android architecture and Compose features, subscriptions & in-app purchases, and automated delivery.",
        vi: "Ứng dụng hoàn tiền khi ăn nhà hàng tại Mỹ với hơn 100K lượt tải. Phụ trách kiến trúc Android, tính năng Compose, subscription & in-app purchase và tự động hoá phát hành.",
      },
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.frankiapp" }],
    },
    {
      name: "SnapEdit",
      icon: "wand",
      tags: ["Kotlin", "Jetpack Compose", "KMP", "Swift", "AI", "In-app purchase"],
      meta: { en: "SilverAI · AI Photo Editing · Android & iOS", vi: "SilverAI · Chỉnh ảnh AI · Android & iOS" },
      desc: {
        en: "AI photo editor used by millions worldwide. Built AI-powered editing features on Android and iOS, subscriptions & in-app purchases, and shared business logic with Kotlin Multiplatform.",
        vi: "Ứng dụng chỉnh ảnh AI với hàng triệu người dùng toàn cầu. Xây dựng tính năng chỉnh ảnh AI trên Android và iOS, tích hợp subscription & in-app purchase, chia sẻ business logic bằng Kotlin Multiplatform.",
      },
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=snapedit.app.remove" },
        { label: "App Store", url: "https://apps.apple.com/us/app/snapedit-photo-editor-ai/id1611282499" },
      ],
    },
    {
      name: "SnapBG",
      icon: "layers",
      tags: ["Kotlin", "Jetpack Compose", "AI", "CI/CD"],
      meta: { en: "SilverAI · AI Background Removal · Android", vi: "SilverAI · Xoá phông AI · Android" },
      desc: {
        en: "AI background remover for Android, built on the shared architecture templates and automated TeamCity release pipeline.",
        vi: "Ứng dụng xoá phông bằng AI trên Android, xây dựng trên kiến trúc template dùng chung và pipeline phát hành tự động với TeamCity.",
      },
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=snapedit.app.magiccut" }],
    },
    {
      name: "OneU (VinID)",
      icon: "phone",
      tags: ["Kotlin", "Java", "Performance", "Release engineering"],
      meta: { en: "One Mount · Super app · Android", vi: "One Mount · Siêu ứng dụng · Android" },
      desc: {
        en: "One of Vietnam’s largest consumer super apps — loyalty, commerce and daily services. Led performance work on app size, startup time and networking, and owned Android releases.",
        vi: "Một trong những siêu ứng dụng tiêu dùng lớn nhất Việt Nam — tích điểm, mua sắm và dịch vụ hằng ngày. Dẫn dắt tối ưu hiệu năng (dung lượng, thời gian khởi động, mạng) và phụ trách phát hành Android.",
      },
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.vingroup.vinid" }],
    },
  ],

  focus: [
    {
      icon: "grid",
      title: { en: "Scalable Android architecture", vi: "Kiến trúc Android dễ mở rộng" },
      text: {
        en: "Clean Architecture, MVVM and Jetpack Compose — plus reusable project templates that speed up onboarding.",
        vi: "Clean Architecture, MVVM và Jetpack Compose — cùng các template dự án tái sử dụng giúp onboard nhanh hơn.",
      },
    },
    {
      icon: "share",
      title: { en: "Kotlin Multiplatform", vi: "Kotlin Multiplatform" },
      text: {
        en: "Sharing business logic between Android and iOS to cut duplicated code and move faster on both platforms.",
        vi: "Chia sẻ business logic giữa Android và iOS để giảm code trùng lặp và tăng tốc phát triển trên cả hai nền tảng.",
      },
    },
    {
      icon: "rocket",
      title: { en: "CI/CD & release engineering", vi: "CI/CD & phát hành ứng dụng" },
      text: {
        en: "TeamCity pipelines and standardized delivery that make releases to Google Play and the App Store reliable.",
        vi: "Pipeline TeamCity và quy trình chuẩn hoá giúp phát hành lên Google Play và App Store ổn định, tin cậy.",
      },
    },
    {
      icon: "bot",
      title: { en: "Automation & AI workflows", vi: "Tự động hoá & quy trình AI" },
      text: {
        en: "Lokalise bots, resource-size checks, Slack slash commands and AI-assisted development with Claude and Codex.",
        vi: "Bot Lokalise, kiểm tra dung lượng tài nguyên, Slack slash command và phát triển có hỗ trợ AI với Claude, Codex.",
      },
    },
  ],

  experience: [
    {
      role: "Senior Android Engineer",
      company: "Franki Inc",
      place: { en: "Los Angeles, US · Contractor, Remote", vi: "Los Angeles, Mỹ · Hợp đồng, Remote" },
      period: { en: "Feb 2026 – Present", vi: "02/2026 – Hiện tại" },
      responsibilities: {
        en: [
          "Designed and maintained scalable Android architecture for long-term product growth and maintainability.",
          "Developed and maintained Android features entirely using Jetpack Compose.",
          "Built CI/CD pipelines, reducing manual deployment effort.",
          "Developed automation bots to optimize app workflows and app size.",
          "Integrated subscriptions and in-app purchases.",
          "Introduced AI-assisted workflows to improve engineering productivity and development speed.",
        ],
        vi: [
          "Thiết kế và duy trì kiến trúc Android dễ mở rộng, phục vụ tăng trưởng và bảo trì sản phẩm lâu dài.",
          "Phát triển và duy trì các tính năng Android hoàn toàn bằng Jetpack Compose.",
          "Xây dựng pipeline CI/CD, giảm thao tác triển khai thủ công.",
          "Phát triển bot tự động hoá quy trình và tối ưu dung lượng ứng dụng.",
          "Tích hợp subscription và in-app purchase.",
          "Đưa quy trình có hỗ trợ AI vào để tăng năng suất và tốc độ phát triển.",
        ],
      },
      achievements: {
        en: [
          "Established reusable Android architecture templates that accelerated project onboarding and improved consistency.",
          "Reduced engineering overhead through CI/CD automation and internal tooling.",
          "Improved release quality and reliability through standardized mobile delivery pipelines.",
        ],
        vi: [
          "Xây dựng template kiến trúc Android tái sử dụng, giúp khởi tạo dự án nhanh hơn và đồng nhất hơn.",
          "Giảm chi phí vận hành kỹ thuật nhờ tự động hoá CI/CD và công cụ nội bộ.",
          "Nâng cao chất lượng và độ ổn định khi phát hành nhờ chuẩn hoá pipeline phát hành mobile.",
        ],
      },
      tags: ["Jetpack Compose", "Kotlin", "CI/CD", "In-app purchase", "AI workflows"],
    },
    {
      role: "Senior Android Engineer",
      company: "SilverAI Inc",
      place: { en: "Hanoi, Vietnam · Full-time, Hybrid", vi: "Hà Nội, Việt Nam · Toàn thời gian, Hybrid" },
      period: { en: "May 2023 – Feb 2026", vi: "05/2023 – 02/2026" },
      responsibilities: {
        en: [
          "Designed and maintained scalable Android architecture for long-term product growth and maintainability.",
          "Developed and maintained Android features entirely using Jetpack Compose.",
          "Built and maintained AI-powered photo editing features for Android and iOS apps with millions of users worldwide.",
          "Built and maintained CI/CD pipelines with JetBrains TeamCity, improving release reliability and reducing manual deployment effort.",
          "Developed automation bots for app workflows, including Lokalise integration and app resource size optimization.",
          "Built Slack slash commands to automate repetitive manual operations and internal workflows.",
          "Integrated subscriptions and in-app purchases.",
          "Introduced AI-assisted workflows to improve engineering productivity and development speed.",
          "Introduced Kotlin Multiplatform (KMP) to share business logic between Android and iOS.",
        ],
        vi: [
          "Thiết kế và duy trì kiến trúc Android dễ mở rộng, phục vụ tăng trưởng và bảo trì sản phẩm lâu dài.",
          "Phát triển và duy trì các tính năng Android hoàn toàn bằng Jetpack Compose.",
          "Xây dựng tính năng chỉnh ảnh bằng AI cho ứng dụng Android và iOS với hàng triệu người dùng trên toàn thế giới.",
          "Xây dựng và vận hành pipeline CI/CD với JetBrains TeamCity, tăng độ tin cậy khi phát hành và giảm thao tác thủ công.",
          "Phát triển bot tự động hoá quy trình, gồm tích hợp Lokalise và tối ưu dung lượng tài nguyên ứng dụng.",
          "Xây dựng Slack slash command để tự động hoá các thao tác thủ công lặp lại và quy trình nội bộ.",
          "Tích hợp subscription và in-app purchase.",
          "Đưa quy trình có hỗ trợ AI vào để tăng năng suất và tốc độ phát triển.",
          "Đưa Kotlin Multiplatform (KMP) vào để chia sẻ business logic giữa Android và iOS.",
        ],
      },
      achievements: {
        en: [
          "Established reusable Android architecture templates that accelerated project onboarding and improved consistency.",
          "Reduced engineering overhead through CI/CD automation and internal tooling.",
          "Improved release quality and reliability through standardized mobile delivery pipelines.",
        ],
        vi: [
          "Xây dựng template kiến trúc Android tái sử dụng, giúp khởi tạo dự án nhanh hơn và đồng nhất hơn.",
          "Giảm chi phí vận hành kỹ thuật nhờ tự động hoá CI/CD và công cụ nội bộ.",
          "Nâng cao chất lượng và độ ổn định khi phát hành nhờ chuẩn hoá pipeline phát hành mobile.",
        ],
      },
      tags: ["Jetpack Compose", "KMP", "Swift", "TeamCity", "Lokalise", "Slack API"],
    },
    {
      role: "Application Engineer",
      company: "Rakuten Pay",
      place: { en: "Tokyo, Japan · Contractor, Hybrid", vi: "Tokyo, Nhật Bản · Hợp đồng, Hybrid" },
      period: { en: "Jul 2022 – May 2023", vi: "07/2022 – 05/2023" },
      responsibilities: {
        en: [
          "Developed Android features for a large-scale fintech application serving international users.",
          "Worked in a dynamic international environment, collaborating with diverse teams.",
          "Expanded expertise in a global market and strengthened professional networks.",
        ],
        vi: [
          "Phát triển tính năng Android cho ứng dụng fintech quy mô lớn phục vụ người dùng quốc tế.",
          "Làm việc trong môi trường quốc tế năng động, phối hợp với nhiều đội ngũ đa dạng.",
          "Mở rộng chuyên môn ở thị trường toàn cầu và mạng lưới quan hệ nghề nghiệp.",
        ],
      },
      tags: ["Android", "Fintech", "Kotlin"],
    },
    {
      role: "Senior Android Engineer",
      company: "One Mount (VinID / OneU)",
      place: { en: "Hanoi, Vietnam · Full-time, On-site", vi: "Hà Nội, Việt Nam · Toàn thời gian, Tại văn phòng" },
      period: { en: "Mar 2019 – Jun 2022", vi: "03/2019 – 06/2022" },
      intro: {
        en: "OneU (formerly VinID) is a super app serving millions of users across loyalty, commerce and daily services in Vietnam.",
        vi: "OneU (trước đây là VinID) là siêu ứng dụng phục vụ hàng triệu người dùng với tích điểm, mua sắm và dịch vụ hằng ngày tại Việt Nam.",
      },
      responsibilities: {
        en: [
          "Developed and optimized Android features for OneU, one of Vietnam’s largest consumer apps.",
          "Led performance optimization: app size, startup time, networking and multithreading.",
          "Built and operated CI/CD pipelines and managed production releases as App Release Engineer.",
          "Collaborated with backend, QA and product teams to deliver stable releases on tight schedules.",
        ],
        vi: [
          "Phát triển và tối ưu tính năng Android cho OneU, một trong những ứng dụng tiêu dùng lớn nhất Việt Nam.",
          "Dẫn dắt tối ưu hiệu năng: dung lượng app, thời gian khởi động, networking và đa luồng.",
          "Xây dựng, vận hành pipeline CI/CD và quản lý phát hành production với vai trò App Release Engineer.",
          "Phối hợp với backend, QA và product để phát hành ổn định theo lịch trình gấp.",
        ],
      },
      achievements: {
        en: [
          "Took over the Android Release Engineer role thanks to strong ownership and delivery.",
          "Built expertise in release management, CI/CD automation and large-scale mobile systems.",
          "Contributed to platform stability and performance for millions of users.",
        ],
        vi: [
          "Được giao vai trò Android Release Engineer nhờ tinh thần trách nhiệm và khả năng bàn giao tốt.",
          "Tích luỹ chuyên môn về quản lý phát hành, tự động hoá CI/CD và hệ thống mobile quy mô lớn.",
          "Góp phần cải thiện độ ổn định và hiệu năng cho hàng triệu người dùng.",
        ],
      },
      tags: ["Kotlin", "Java", "Performance", "CI/CD", "Release"],
    },
    {
      role: "Android Engineer",
      company: "Samsung R&D Center Vietnam",
      place: { en: "Hanoi, Vietnam · Internship & Full-time", vi: "Hà Nội, Việt Nam · Thực tập & Toàn thời gian" },
      period: { en: "Jan 2016 – Feb 2019", vi: "01/2016 – 02/2019" },
      responsibilities: {
        en: [
          "Joined Samsung through the Samsung Talent Scholarship Program.",
          "Developed and maintained Android features for Samsung mobile applications.",
          "Collaborated with experienced engineers in large-scale product development.",
        ],
        vi: [
          "Gia nhập Samsung qua chương trình Samsung Talent Scholarship.",
          "Phát triển và duy trì tính năng Android cho các ứng dụng di động của Samsung.",
          "Làm việc cùng các kỹ sư giàu kinh nghiệm trong môi trường phát triển sản phẩm quy mô lớn.",
        ],
      },
      tags: ["Android", "Java"],
    },
  ],

  skills: [
    { group: { en: "Languages", vi: "Ngôn ngữ" }, items: ["Kotlin", "Java", "Swift"] },
    { group: { en: "Mobile", vi: "Mobile" }, items: ["Android", "Jetpack Compose", "MVVM", "iOS (UIKit)", "Kotlin Multiplatform"] },
    { group: { en: "Architecture", vi: "Kiến trúc" }, items: ["Clean Architecture", "SOLID", "MVVM"] },
    { group: { en: "Async", vi: "Bất đồng bộ" }, items: ["Coroutines", "Flow"] },
    { group: { en: "DevOps", vi: "DevOps" }, items: ["CI/CD (TeamCity)", "Git", "Play Store publishing", "App Store publishing"] },
    { group: { en: "Backend & tools", vi: "Backend & công cụ" }, items: ["REST APIs", "Firebase", "Unit testing"] },
    { group: { en: "Process", vi: "Quy trình" }, items: ["Agile", "Scrum"] },
    { group: { en: "AI", vi: "AI" }, items: ["Claude", "Codex"] },
  ],

  education: {
    school: "University of Engineering and Technology (UET-VNU)",
    degree: { en: "Bachelor’s Degree, Information Technology", vi: "Cử nhân Công nghệ Thông tin" },
    period: { en: "Sep 2012 – Jun 2016", vi: "09/2012 – 06/2016" },
  },

  certifications: [
    { name: "English TOEIC (825/990)", by: "IIG Vietnam" },
    { name: "Fundamentals of Engineering (FE)", by: "Vietnam National University, Hanoi" },
    { name: "Samsung Android Associate Certificate", by: "Samsung" },
    { name: "Agile Scrum", by: "LinkedIn Learning" },
  ],

  awards: [
    { name: { en: "Samsung Talent Scholarship", vi: "Học bổng Samsung Talent" }, by: "Samsung R&D Center" },
    { name: { en: "University Scholarship", vi: "Học bổng Đại học" }, by: "Vietnam National University" },
    { name: { en: "Top Company Contributor", vi: "Thành viên đóng góp xuất sắc" }, by: "" },
  ],
};
