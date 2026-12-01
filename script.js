const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const copyEmailLabel = document.querySelector(".copy-email span");
const copyStatus = document.querySelector("#copy-status");
const emailAddress = "huongns2005@gmail.com";
let copyFeedback = "";
let copyFeedbackTimeout;

const translations = {
  vi: {
    "nav.about": "Về tôi",
    "nav.skills": "Kỹ năng",
    "nav.projects": "Dự án",
    "nav.contact": "Liên hệ",
    "hero.status": "KHOA HỌC MÁY TÍNH · DEVELOPER",
    "hero.statusLabel": "ĐỊNH HƯỚNG",
    "hero.availability": "Phát triển phần mềm",
    "hero.stack": "CÔNG NGHỆ CHÍNH",
    "hero.greeting": "Xin chào, mình là",
    "hero.name": "Nguyễn Sỹ Hương.",
    "hero.description": "Sinh viên Khoa học Máy tính tại <b>University of Greenwich</b>, yêu thích xây dựng nhiều loại sản phẩm — từ ứng dụng web, mobile đến trò chơi.",
    "hero.projects": "Xem dự án",
    "about.number": "01 / GIỚI THIỆU",
    "about.title": "Không bó hẹp nền tảng.<br />Tạo nên sản phẩm hữu ích.",
    "about.lead": "Mình là developer, hiện đang học ngành Khoa học Máy tính tại University of Greenwich.",
    "about.detail": "Mình thích khám phá nhiều hướng phát triển phần mềm — từ ứng dụng web, mobile đến game. Qua các dự án cá nhân, mình đã làm việc với Vue, Flutter, Firebase, Unity, C#, Node.js và nhiều loại cơ sở dữ liệu.",
    "about.stat1": "Khoa học Máy tính · University of Greenwich",
    "about.stat2": "Repository công khai trên GitHub",
    "about.stat3": "Luôn tò mò và thích xây sản phẩm hữu ích",
    "skills.number": "02 / KỸ NĂNG",
    "skills.title": "Công cụ mình sử dụng<br />để xây nhiều loại sản phẩm.",
    "skills.appTitle": "Phát triển ứng dụng",
    "skills.app": "Xây giao diện web và ứng dụng mobile đa nền tảng với luồng sử dụng rõ ràng.",
    "skills.backendTitle": "Backend & dữ liệu",
    "skills.backend": "API, lưu trữ dữ liệu và các ứng dụng phía máy chủ dễ bảo trì.",
    "skills.gameTitle": "Phát triển game",
    "skills.game": "Xây dựng gameplay, cơ chế chiến đấu và tiến trình trong Unity.",
    "projects.number": "03 / DỰ ÁN NỔI BẬT",
    "projects.title": "Dự án từ nhiều nền tảng.",
    "project.game.galleryTitle": "Ảnh gameplay Mutant Hero",
    "project.game.previous": "Ảnh trước",
    "project.game.next": "Ảnh tiếp theo",
    "project.game.pause": "Tạm dừng",
    "project.game.resume": "Tiếp tục",
    "project.game.meta": "GAME UNITY · TURN-BASED DECK-BUILDER",
    "project.game.screenshot1": "Màn hình chính",
    "project.game.screenshot2": "Chọn nhân vật",
    "project.game.screenshot3": "Bản đồ hành trình",
    "project.game.screenshot4": "Trận chiến",
    "project.game.screenshot5": "Sự kiện ngẫu nhiên",
    "project.game.screenshot6": "Giao tranh",
    "project.game.screenshot7": "Cửa hàng",
    "project.game.screenshot8": "Khu vực nghỉ ngơi",
    "project.game.label1": "01 / CHIẾN ĐẤU",
    "project.game.label2": "02 / HÀNH TRÌNH",
    "project.game.label3": "03 / HỆ THỐNG",
    "project.game.description": "Game roguelike xây dựng bộ bài theo lượt bằng Unity. Chọn một mutant hero, xây dựng bộ bài chiến đấu và đưa ra các lựa chọn chiến thuật trên hành trình phân nhánh qua ba hồi.",
    "project.game.layer1": "Sử dụng mana để chơi bài, kết hợp tấn công và phòng thủ, tận dụng hiệu ứng trạng thái, nâng cấp và kỹ năng riêng của từng hero.",
    "project.game.layer2": "Khám phá các tuyến đường được tạo theo lượt chơi với kẻ địch, elite, boss, cửa hàng, điểm nghỉ và sự kiện cốt truyện.",
    "project.game.layer3": "Các hệ thống Unity phối hợp bài, hero, kẻ địch, hành động, tạo bản đồ, phần thưởng và lưu tiến trình.",
    "project.mobile.meta": "ỨNG DỤNG MOBILE ĐA NỀN TẢNG · FLUTTER & FIREBASE",
    "project.mobile.label1": "01 / TÌM DỰ ÁN",
    "project.mobile.label2": "02 / THEO DÕI CHI PHÍ",
    "project.mobile.label3": "03 / DỮ LIỆU REAL-TIME",
    "project.mobile.description": "Ứng dụng theo dõi dự án và chi phí trên mobile bằng Flutter. Người dùng có thể tìm dự án, theo dõi trạng thái và ngân sách, đồng thời ghi lại các khoản chi cho từng dự án.",
    "project.mobile.layer1": "Tìm kiếm dự án và lọc danh sách theo mục yêu thích hoặc trạng thái: đang thực hiện, tạm dừng, đã hoàn thành.",
    "project.mobile.layer2": "Xem chi tiết dự án, ngân sách và danh sách chi phí, sau đó thêm khoản chi ngay trong màn hình dự án.",
    "project.mobile.layer3": "Firebase Realtime Database đồng bộ luồng dữ liệu dự án và chi phí với giao diện Flutter.",
    "project.vocab.meta": "ỨNG DỤNG HỌC TẬP · FULL-STACK",
    "project.vocab.label1": "01 / TỪ VỰNG",
    "project.vocab.label2": "02 / LUYỆN TẬP",
    "project.vocab.label3": "03 / CÔNG NGHỆ",
    "project.vocab.description": "Ứng dụng học từ vựng giúp lưu trữ từ mới và biến chúng thành các bài luyện tập có thể ôn lại. Người học có thể duyệt và quản lý từ vựng, tự tạo bài kiểm tra, sau đó ôn tập bằng flashcard hoặc kiểm tra khả năng ghi nhớ qua bài gõ đáp án.",
    "project.vocab.layer1": "Tạo, duyệt, chỉnh sửa và xem lại các mục từ vựng qua những trang quản lý riêng.",
    "project.vocab.layer2": "Tạo bài kiểm tra với ngôn ngữ câu hỏi và đáp án, rồi luyện bằng flashcard hoặc bài kiểm tra gõ.",
    "project.vocab.layer3": "Giao diện Vue kết nối backend Express và MongoDB để xử lý dữ liệu ứng dụng.",
    "project.short.meta": "NỀN TẢNG RÚT GỌN URL · MICROSERVICES",
    "project.short.label1": "01 / TẠO & CHUYỂN HƯỚNG",
    "project.short.label2": "02 / QUẢN LÝ LIÊN KẾT",
    "project.short.label3": "03 / KIẾN TRÚC DỊCH VỤ",
    "project.short.description": "Nền tảng rút gọn URL, chuyển các liên kết dài thành đường dẫn ngắn gọn để chia sẻ. Hệ thống hỗ trợ tạo link không cần đăng nhập, đặt mã tùy chỉnh, chuyển hướng đến URL gốc và cho phép người dùng đã xác thực quản lý các liên kết của mình.",
    "project.short.layer1": "Kiểm tra liên kết HTTP(S), tạo mã ngắn và chuyển hướng người truy cập đến địa chỉ ban đầu.",
    "project.short.layer2": "Người dùng đã xác thực có thể xem, sửa và xóa URL; thay đổi mã được phát đi dưới dạng sự kiện giữa các dịch vụ.",
    "project.short.layer3": "Client Vue kết nối các dịch vụ ASP.NET cho chức năng rút gọn, CRUD, xác thực và API gateway.",
    "project.forum.meta": "ỨNG DỤNG CỘNG ĐỒNG · PHP & MYSQL",
    "project.forum.label1": "01 / THẢO LUẬN",
    "project.forum.label2": "02 / QUẢN LÝ NỘI DUNG",
    "project.forum.label3": "03 / DỮ LIỆU & TÀI KHOẢN",
    "project.forum.description": "Diễn đàn sử dụng cơ sở dữ liệu, nơi thành viên có thể đăng bài theo từng chuyên mục, đính kèm hình ảnh và trao đổi qua bình luận. Dự án có luồng tài khoản người dùng và khu vực riêng cho quản trị và quản lý nội dung.",
    "project.forum.layer1": "Duyệt bài theo chuyên mục, xem nội dung chi tiết và theo dõi trao đổi trong phần bình luận.",
    "project.forum.layer2": "Tạo và cập nhật bài viết kèm hình ảnh, quản lý chuyên mục và tài khoản người dùng.",
    "project.forum.layer3": "Ứng dụng PHP truy vấn dữ liệu qua PDO và prepared statements; mật khẩu tài khoản được lưu dưới dạng hash.",
    "project.live": "Mở bản chạy thử ↗",
    "project.demo": "Demo chạy thử ↗",
    "project.source": "Mã nguồn ↗",
    "contact.number": "04 / LIÊN HỆ",
    "contact.title": "Bạn muốn cùng làm một dự án?<br /><span>Hãy kết nối nhé.</span>",
    "contact.email": "Email",
    "contact.copy": "Sao chép",
    "contact.copied": "Đã sao chép",
    "contact.copyError": "Không thể sao chép",
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.status": "COMPUTER SCIENCE · DEVELOPER",
    "hero.statusLabel": "STATUS",
    "hero.availability": "Software development",
    "hero.stack": "MAIN STACK",
    "hero.greeting": "Hi, I'm",
    "hero.name": "Nguyen Sy Huong.",
    "hero.description": "A Computer Science student at <b>University of Greenwich</b> who enjoys building across web, mobile, and game development.",
    "hero.projects": "View projects",
    "about.number": "01 / ABOUT",
    "about.title": "Beyond one platform.<br />Building useful things.",
    "about.lead": "I'm a developer studying Computer Science at the University of Greenwich.",
    "about.detail": "I'm interested in exploring different areas of software development — from web and mobile applications to games. Through personal projects, I've worked with Vue, Flutter, Firebase, Unity, C#, Node.js, and several database technologies.",
    "about.stat1": "Computer Science · University of Greenwich",
    "about.stat2": "Public GitHub repositories",
    "about.stat3": "Curious about building useful products",
    "skills.number": "02 / SKILLS",
    "skills.title": "Tools I use<br />across different products.",
    "skills.appTitle": "Application Development",
    "skills.app": "Building web and cross-platform mobile interfaces with clear, practical user flows.",
    "skills.backendTitle": "Backend & Data",
    "skills.backend": "APIs, data storage, and maintainable server-side applications.",
    "skills.gameTitle": "Game Development",
    "skills.game": "Building gameplay systems, combat mechanics, and progression in Unity.",
    "projects.number": "03 / FEATURED PROJECTS",
    "projects.title": "Projects across platforms.",
    "project.game.galleryTitle": "Mutant Hero gameplay screenshots",
    "project.game.previous": "Previous screenshot",
    "project.game.next": "Next screenshot",
    "project.game.pause": "Pause",
    "project.game.resume": "Resume",
    "project.game.meta": "UNITY GAME · TURN-BASED DECK-BUILDER",
    "project.game.screenshot1": "Main menu",
    "project.game.screenshot2": "Choose a hero",
    "project.game.screenshot3": "Route map",
    "project.game.screenshot4": "Combat",
    "project.game.screenshot5": "Random event",
    "project.game.screenshot6": "Combat encounter",
    "project.game.screenshot7": "Shop",
    "project.game.screenshot8": "Rest zone",
    "project.game.label1": "01 / COMBAT",
    "project.game.label2": "02 / RUNS",
    "project.game.label3": "03 / SYSTEMS",
    "project.game.description": "A turn-based deck-building roguelike made with Unity. Choose a mutant hero, build a combat deck, and make tactical choices through a branching journey across three acts.",
    "project.game.layer1": "Play cards using mana, combine attacks and defence, and use status effects, upgrades, and hero-specific perks.",
    "project.game.layer2": "Explore generated routes with enemies, elite encounters, bosses, shops, rest points, and story events.",
    "project.game.layer3": "Unity systems coordinate cards, heroes, enemies, actions, map generation, rewards, and saveable run progression.",
    "project.mobile.meta": "CROSS-PLATFORM MOBILE APP · FLUTTER & FIREBASE",
    "project.mobile.label1": "01 / FIND PROJECTS",
    "project.mobile.label2": "02 / TRACK SPENDING",
    "project.mobile.label3": "03 / LIVE DATA",
    "project.mobile.description": "A mobile project and expense tracker built with Flutter. It helps users find projects, follow their status and budget, and record expenses against each project.",
    "project.mobile.layer1": "Search projects and filter lists by favourites and status: active, on hold, or completed.",
    "project.mobile.layer2": "View project details, budgets, and expense records, then add expenses from the project screen.",
    "project.mobile.layer3": "Firebase Realtime Database streams project and expense data to the Flutter interface.",
    "project.vocab.meta": "LEARNING WEB APP · FULL-STACK",
    "project.vocab.label1": "01 / ORGANISE",
    "project.vocab.label2": "02 / PRACTISE",
    "project.vocab.label3": "03 / TECHNOLOGY",
    "project.vocab.description": "A vocabulary learning app for collecting words and turning them into repeatable practice. Learners can browse and manage their vocabulary, create tests, then review with flip cards or check recall in a typing test.",
    "project.vocab.layer1": "Create, browse, edit, and review vocabulary entries through dedicated management pages.",
    "project.vocab.layer2": "Build tests with question and answer languages, then practise with flashcards or a typing test.",
    "project.vocab.layer3": "A Vue interface communicates with an Express and MongoDB backend for application data.",
    "project.short.meta": "URL SHORTENING PLATFORM · MICROSERVICES",
    "project.short.label1": "01 / CREATE & REDIRECT",
    "project.short.label2": "02 / MANAGE LINKS",
    "project.short.label3": "03 / SERVICE ARCHITECTURE",
    "project.short.description": "A URL-shortening platform that turns long links into compact shareable URLs. It supports anonymous link creation, optional aliases, redirect resolution, and authenticated users managing their saved links.",
    "project.short.layer1": "Validate HTTP(S) links, generate short codes, and redirect visitors to the original destination.",
    "project.short.layer2": "Authenticated users can list, update, and delete their URLs; code changes are published as service events.",
    "project.short.layer3": "A Vue client connects to ASP.NET services for shortening, CRUD, authentication, and API gateway responsibilities.",
    "project.forum.meta": "COMMUNITY WEB APP · PHP & MYSQL",
    "project.forum.label1": "01 / DISCUSS",
    "project.forum.label2": "02 / CONTENT TOOLS",
    "project.forum.label3": "03 / DATA & ACCOUNTS",
    "project.forum.description": "A database-backed forum where members can publish posts under modules, attach images, and discuss topics through comments. The project includes account workflows and separate administration and content-management areas.",
    "project.forum.layer1": "Browse posts by module, open post details, and follow conversations in the comments.",
    "project.forum.layer2": "Create and update posts with images, manage modules, and administer user accounts.",
    "project.forum.layer3": "PHP pages use PDO and parameterised database queries; account passwords are stored as hashes.",
    "project.live": "Open live project ↗",
    "project.demo": "Try demo ↗",
    "project.source": "Source code ↗",
    "contact.number": "04 / CONTACT",
    "contact.title": "Interested in working together?<br /><span>Let's get in touch.</span>",
    "contact.email": "Email",
    "contact.copy": "Copy",
    "contact.copied": "Copied",
    "contact.copyError": "Copy failed",
  },
};

const gameScreenshots = [
  { src: "assets/mutant-hero/01-title-screen.jpg", label: "project.game.screenshot1" },
  { src: "assets/mutant-hero/02-hero-selection.jpg", label: "project.game.screenshot2" },
  { src: "assets/mutant-hero/03-route-map.jpg", label: "project.game.screenshot3" },
  { src: "assets/mutant-hero/04-combat.jpg", label: "project.game.screenshot4" },
  { src: "assets/mutant-hero/05-event.jpg", label: "project.game.screenshot5" },
  { src: "assets/mutant-hero/06-combat-encounter.jpg", label: "project.game.screenshot6" },
  { src: "assets/mutant-hero/07-shop.jpg", label: "project.game.screenshot7" },
  { src: "assets/mutant-hero/08-rest-zone.jpg", label: "project.game.screenshot8" },
];
let gameScreenshotIndex = 0;
let gameCarouselPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showGameScreenshot(index) {
  gameScreenshotIndex = (index + gameScreenshots.length) % gameScreenshots.length;
  const screenshot = gameScreenshots[gameScreenshotIndex];
  const image = document.querySelector("#game-screenshot");
  const link = document.querySelector("#game-screenshot-link");
  const caption = document.querySelector("#game-screenshot-caption");
  const count = document.querySelector("#game-screenshot-count");
  const label = translations[document.documentElement.lang][screenshot.label];

  image.src = screenshot.src;
  image.dataset.i18nAlt = screenshot.label;
  image.alt = label;
  link.href = screenshot.src;
  caption.dataset.i18n = screenshot.label;
  caption.textContent = label;
  count.textContent = `${gameScreenshotIndex + 1} / ${gameScreenshots.length}`;

  const nextImage = new Image();
  nextImage.src = gameScreenshots[(gameScreenshotIndex + 1) % gameScreenshots.length].src;
}

function updateGameCarouselToggle() {
  const toggle = document.querySelector("#game-screenshot-toggle");
  if (!toggle) return;
  const key = gameCarouselPaused ? "project.game.resume" : "project.game.pause";
  const label = translations[document.documentElement.lang][key];
  toggle.dataset.i18n = key;
  toggle.dataset.i18nAriaLabel = key;
  toggle.textContent = label;
  toggle.setAttribute("aria-label", label);
}

function setLanguage(language) {
  document.documentElement.lang = language;
  localStorage.setItem("portfolio-language", language);
  updateGameCarouselToggle();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (translations[language][key]) element.alt = translations[language][key];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (translations[language][key]) element.setAttribute("aria-label", translations[language][key]);
  });

  document.querySelectorAll(".language-button").forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (copyFeedback) {
    copyEmailLabel.textContent = translations[language][copyFeedback];
    copyStatus.textContent = translations[language][copyFeedback];
  }
}

function showCopyFeedback(feedbackKey, language) {
  copyFeedback = feedbackKey;
  copyEmailLabel.textContent = translations[language][feedbackKey];
  copyStatus.textContent = translations[language][feedbackKey];

  window.clearTimeout(copyFeedbackTimeout);
  copyFeedbackTimeout = window.setTimeout(() => {
    copyFeedback = "";
    copyEmailLabel.textContent = translations[document.documentElement.lang]["contact.copy"];
    copyStatus.textContent = "";
  }, 1600);
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(localStorage.getItem("portfolio-language") || "vi");

showGameScreenshot(0);
document.querySelector("#game-screenshot-previous").addEventListener("click", () => {
  showGameScreenshot(gameScreenshotIndex - 1);
});
document.querySelector("#game-screenshot-next").addEventListener("click", () => {
  showGameScreenshot(gameScreenshotIndex + 1);
});
document.querySelector("#game-screenshot-toggle").addEventListener("click", () => {
  gameCarouselPaused = !gameCarouselPaused;
  updateGameCarouselToggle();
});
window.setInterval(() => {
  if (!gameCarouselPaused) showGameScreenshot(gameScreenshotIndex + 1);
}, 5000);

const copyEmailButton = document.querySelector(".copy-email");

copyEmailButton.addEventListener("click", async () => {
  const language = document.documentElement.lang;
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error("Clipboard API is not available in this context.");
    }

    await navigator.clipboard.writeText(emailAddress);
    showCopyFeedback("contact.copied", language);
  } catch (error) {
    console.error("Unable to copy the email address.", error);
    showCopyFeedback("contact.copyError", language);
  }
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => item.classList.remove("active"));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active && !active.classList.contains("nav-contact")) active.classList.add("active");
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));
