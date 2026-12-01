const app = document.querySelector("#demo-app");
const feedback = document.querySelector("#demo-feedback");
const languageButton = document.querySelector("#language-toggle");
const currentProject = new URLSearchParams(window.location.search).get("project") || "vocab";

const translations = {
  vi: {
    back: "Quay lại portfolio",
    badge: "Demo tương tác",
    notice: "Đây là prototype chạy trên trình duyệt với dữ liệu mẫu. Không có backend, tài khoản hay dữ liệu thật được kết nối.",
    footer: "Bản demo minh họa luồng sử dụng, không phải bản phát hành của ứng dụng gốc.",
    tryAnother: "Thử dự án khác",
    openPortfolio: "Xem portfolio",
    sample: "Dữ liệu mẫu",
    workspace: "BẢN XEM TRƯỚC · CHẠY TRÊN TRÌNH DUYỆT",
    projects: "Project Expense Tracker",
    projectsDescription: "Tìm, lọc và xem thông tin dự án; theo dõi ngân sách và thử ghi nhận một khoản chi.",
    vocab: "Vocab Builder",
    vocabDescription: "Quản lý từ vựng đa ngôn ngữ, ôn tập bằng flashcard và thử bài kiểm tra gõ đáp án.",
    shorten: "Shorten URL",
    shortenDescription: "Tạo đường dẫn ngắn với mã tùy chỉnh, sau đó xem và quản lý các link mẫu.",
    forum: "Forum System",
    forumDescription: "Duyệt bài theo chuyên mục, đăng nội dung thử nghiệm, thả thích và trao đổi bằng bình luận.",
    projectCount: "dự án",
    categoryExpense: "ỨNG DỤNG MOBILE · FLUTTER & FIREBASE",
    categoryVocab: "ỨNG DỤNG HỌC TẬP FULL-STACK",
    categoryShorten: "RÚT GỌN URL · MICROSERVICES",
    categoryForum: "CỘNG ĐỒNG · PHP & MYSQL",
    expenseDisclaimer: "Dữ liệu dự án và Firebase trong prototype được mô phỏng.",
    vocabDisclaimer: "Từ mới chỉ được lưu trong phiên demo hiện tại.",
    tabProjects: "Dự án",
    tabVocab: "Từ vựng",
    tabShorten: "Rút gọn URL",
    tabForum: "Diễn đàn",
    projectTracker: "Project Tracker",
    myProjects: "Dự án của tôi",
    searchProjects: "Tìm tên dự án...",
    all: "Tất cả",
    fav: "Yêu thích",
    active: "Đang thực hiện",
    hold: "Tạm dừng",
    done: "Hoàn thành",
    noProjects: "Không tìm thấy dự án phù hợp.",
    budget: "Ngân sách",
    spent: "Đã chi",
    remaining: "Còn lại",
    owner: "Người phụ trách",
    status: "Trạng thái",
    code: "Mã dự án",
    startDate: "Ngày bắt đầu",
    endDate: "Ngày kết thúc",
    details: "Chi tiết dự án",
    expenses: "Khoản chi",
    addExpense: "Thêm khoản chi",
    noExpenses: "Chưa có khoản chi nào được ghi nhận.",
    noComments: "Chưa có bình luận nào.",
    expenseCode: "Mã khoản chi",
    date: "Ngày",
    type: "Loại",
    claimant: "Người đề nghị",
    amount: "Số tiền (USD)",
    description: "Mô tả",
    selectType: "Chọn loại chi",
    equipment: "Thiết bị",
    travel: "Đi lại",
    software: "Phần mềm / bản quyền",
    materials: "Vật tư",
    saveExpense: "Lưu khoản chi",
    cancel: "Hủy",
    expenseAdded: "Khoản chi mẫu đã được thêm vào dự án.",
    invalidExpense: "Nhập mã khoản chi và số tiền lớn hơn 0.",
    noneFound: "Không có dữ liệu phù hợp.",
    words: "Danh sách từ",
    flashcards: "Flashcard",
    typingTest: "Kiểm tra gõ",
    searchWords: "Tìm từ tiếng Anh, Đức hoặc Việt...",
    addWord: "Thêm từ",
    english: "Tiếng Anh",
    german: "Tiếng Đức",
    vietnamese: "Tiếng Việt",
    word: "Từ",
    addSampleWord: "Thêm từ mẫu",
    wordAdded: "Từ mới đã được thêm vào danh sách mẫu.",
    flipHint: "Chạm vào thẻ để lật",
    previous: "Trước",
    next: "Tiếp",
    cardCount: "Thẻ",
    noWords: "Danh sách từ đang trống.",
    sort: "Sắp xếp A–Z",
    delete: "Xóa",
    quizPrompt: "Dịch từ này sang tiếng Việt",
    enterAnswer: "Nhập nghĩa tiếng Việt...",
    checkAnswer: "Kiểm tra",
    correct: "Chính xác!",
    incorrect: "Chưa chính xác. Đáp án:",
    quizComplete: "Hoàn thành bài thử",
    score: "Kết quả",
    retry: "Làm lại",
    shortenTitle: "Rút gọn liên kết",
    longUrl: "Đường dẫn gốc",
    longUrlPlaceholder: "https://example.com/a/long/page",
    alias: "Mã tùy chỉnh (không bắt buộc)",
    aliasPlaceholder: "vi-du",
    createShortLink: "Tạo link ngắn",
    yourShortLink: "Link mẫu của bạn",
    copy: "Copy",
    copied: "Đã sao chép link mẫu.",
    originalLink: "Liên kết gốc",
    created: "Link mẫu",
    yourLinks: "Link đã tạo trong phiên này",
    edit: "Sửa mã",
    save: "Lưu",
    deleteLink: "Xóa",
    invalidUrl: "Nhập một URL hợp lệ bắt đầu bằng http:// hoặc https://.",
    invalidAlias: "Mã chỉ được chứa chữ, số và dấu gạch ngang.",
    duplicateAlias: "Mã này đã được sử dụng trong demo.",
    shortLinkCreated: "Đã tạo một link mẫu. Link này không chuyển hướng thật.",
    linkDeleted: "Đã xóa link khỏi dữ liệu mẫu.",
    edited: "Đã cập nhật mã link mẫu.",
    noLinks: "Chưa có link nào. Hãy thử tạo link đầu tiên.",
    forumHome: "Bảng tin cộng đồng",
    forumSubtitle: "Chia sẻ câu hỏi, kinh nghiệm và cập nhật dự án.",
    writePost: "Viết bài",
    hideForm: "Đóng biểu mẫu",
    allTopics: "Tất cả",
    general: "Chung",
    development: "Lập trình",
    unity: "Unity",
    postTitle: "Tiêu đề bài viết",
    postTitlePlaceholder: "Bạn muốn chia sẻ điều gì?",
    postContent: "Nội dung",
    postContentPlaceholder: "Viết nội dung bài viết...",
    module: "Chuyên mục",
    publish: "Đăng bài mẫu",
    postAdded: "Bài viết mẫu đã được đăng.",
    like: "Thích",
    liked: "Đã thích",
    comment: "Bình luận",
    comments: "Bình luận",
    commentPlaceholder: "Viết bình luận...",
    sendComment: "Gửi",
    commentAdded: "Bình luận mẫu đã được thêm.",
    noPosts: "Chưa có bài viết trong chuyên mục này.",
    demoUser: "Bạn (demo)",
    copiedError: "Không thể truy cập clipboard trong trình duyệt này.",
    sampleProjectOne: "Ứng dụng sự kiện Green Campus",
    sampleProjectTwo: "Cổng thông tin sinh viên",
    sampleProjectThree: "Nền tảng đặt lịch tư vấn",
    sampleDescriptionOne: "Ứng dụng di động hỗ trợ sinh viên khám phá sự kiện trong khuôn viên trường.",
    sampleDescriptionTwo: "Cổng thông tin nội bộ để quản lý nội dung và dịch vụ dành cho sinh viên.",
    sampleDescriptionThree: "Một dự án đã hoàn tất, tập trung vào đặt lịch và quản lý yêu cầu.",
    postTitleOne: "Cách tổ chức sprint đầu tiên cho dự án nhóm",
    postBodyOne: "Nhóm mình bắt đầu bằng cách chia nhỏ mục tiêu thành các đầu việc có thể hoàn thành trong vài ngày. Việc ghi rõ người phụ trách và tiêu chí hoàn thành giúp buổi review tập trung hơn.",
    postTitleTwo: "Chia sẻ giao diện HUD cho game Unity",
    postBodyTwo: "Mình đang thử bố cục HUD gọn hơn cho trận đánh theo lượt: máu và ý định của đối thủ ở phía trên, bộ bài ở gần cuối màn hình để thao tác nhanh.",
    postTitleThree: "Lưu ý khi thiết kế API cho ứng dụng mobile",
    postBodyThree: "Một response nhất quán giúp giao diện xử lý trạng thái loading, lỗi và dữ liệu rỗng dễ hơn. Mình cũng luôn kiểm tra dữ liệu đầu vào trước khi gửi request.",
  },
  en: {
    back: "Back to portfolio",
    badge: "Interactive demo",
    notice: "This is a browser-based prototype with sample data. It is not connected to a backend, account, or live project data.",
    footer: "This prototype demonstrates user flows; it is not a release of the original application.",
    tryAnother: "Try another project",
    openPortfolio: "View portfolio",
    sample: "Sample data",
    workspace: "BROWSER PREVIEW · INTERACTIVE PROTOTYPE",
    projects: "Project Expense Tracker",
    projectsDescription: "Search and filter projects, review budgets, and try adding a sample expense.",
    vocab: "Vocab Builder",
    vocabDescription: "Manage multilingual vocabulary, review with flashcards, and try a typing quiz.",
    shorten: "Shorten URL",
    shortenDescription: "Create short links with custom aliases, then browse and manage sample links.",
    forum: "Forum System",
    forumDescription: "Browse topics, publish a sample post, like posts, and join the conversation.",
    projectCount: "projects",
    categoryExpense: "MOBILE APP · FLUTTER & FIREBASE",
    categoryVocab: "FULL-STACK LEARNING APP",
    categoryShorten: "URL SHORTENING · MICROSERVICES",
    categoryForum: "COMMUNITY · PHP & MYSQL",
    expenseDisclaimer: "Project and Firebase data are simulated in this prototype.",
    vocabDisclaimer: "New words are kept only for this demo session.",
    tabProjects: "Projects",
    tabVocab: "Vocabulary",
    tabShorten: "Shorten URL",
    tabForum: "Forum",
    projectTracker: "Project Tracker",
    myProjects: "My projects",
    searchProjects: "Search project name...",
    all: "All",
    fav: "Fav",
    active: "Active",
    hold: "On hold",
    done: "Completed",
    noProjects: "No projects match your search.",
    budget: "Budget",
    spent: "Spent",
    remaining: "Remaining",
    owner: "Owner",
    status: "Status",
    code: "Project code",
    startDate: "Start date",
    endDate: "End date",
    details: "Project details",
    expenses: "Expenses",
    addExpense: "Add expense",
    noExpenses: "No expenses recorded yet.",
    noComments: "No comments yet.",
    expenseCode: "Expense code",
    date: "Date",
    type: "Type",
    claimant: "Claimant",
    amount: "Amount (USD)",
    description: "Description",
    selectType: "Select expense type",
    equipment: "Equipment",
    travel: "Travel",
    software: "Software / licences",
    materials: "Materials",
    saveExpense: "Save expense",
    cancel: "Cancel",
    expenseAdded: "Sample expense added to the project.",
    invalidExpense: "Enter an expense code and an amount greater than 0.",
    noneFound: "No matching data.",
    words: "Word library",
    flashcards: "Flashcards",
    typingTest: "Typing test",
    searchWords: "Search English, German, or Vietnamese...",
    addWord: "Add word",
    english: "English",
    german: "German",
    vietnamese: "Vietnamese",
    word: "Word",
    addSampleWord: "Add sample word",
    wordAdded: "Word added to the sample library.",
    flipHint: "Click the card to flip",
    previous: "Previous",
    next: "Next",
    cardCount: "Card",
    noWords: "The word library is empty.",
    sort: "Sort A–Z",
    delete: "Delete",
    quizPrompt: "Translate this word into Vietnamese",
    enterAnswer: "Type the Vietnamese meaning...",
    checkAnswer: "Check answer",
    correct: "Correct!",
    incorrect: "Not quite. The answer is:",
    quizComplete: "Practice complete",
    score: "Score",
    retry: "Try again",
    shortenTitle: "Shorten a link",
    longUrl: "Original URL",
    longUrlPlaceholder: "https://example.com/a/long/page",
    alias: "Custom alias (optional)",
    aliasPlaceholder: "my-link",
    createShortLink: "Create short link",
    yourShortLink: "Your sample short link",
    copy: "Copy",
    copied: "Sample link copied.",
    originalLink: "Original link",
    created: "Sample link",
    yourLinks: "Links created in this session",
    edit: "Edit code",
    save: "Save",
    deleteLink: "Delete",
    invalidUrl: "Enter a valid URL starting with http:// or https://.",
    invalidAlias: "Aliases may contain letters, numbers, and hyphens only.",
    duplicateAlias: "That alias is already used in this demo.",
    shortLinkCreated: "Sample link created. It does not perform a real redirect.",
    linkDeleted: "Sample link removed.",
    edited: "Sample link code updated.",
    noLinks: "No links yet. Create your first sample link.",
    forumHome: "Community feed",
    forumSubtitle: "Share questions, experience, and project updates.",
    writePost: "Write a post",
    hideForm: "Close form",
    allTopics: "All topics",
    general: "General",
    development: "Development",
    unity: "Unity",
    postTitle: "Post title",
    postTitlePlaceholder: "What would you like to share?",
    postContent: "Post content",
    postContentPlaceholder: "Write your post...",
    module: "Module",
    publish: "Publish sample post",
    postAdded: "Sample post published.",
    like: "Like",
    liked: "Liked",
    comment: "Comment",
    comments: "Comments",
    commentPlaceholder: "Write a comment...",
    sendComment: "Send",
    commentAdded: "Sample comment added.",
    noPosts: "No posts in this topic yet.",
    demoUser: "You (demo)",
    copiedError: "Clipboard is not available in this browser context.",
    sampleProjectOne: "Green Campus Events App",
    sampleProjectTwo: "Student Services Portal",
    sampleProjectThree: "Advising Appointment Platform",
    sampleDescriptionOne: "A mobile app that helps students discover events across campus.",
    sampleDescriptionTwo: "An internal portal for student-focused content and services.",
    sampleDescriptionThree: "A completed project focused on appointments and request management.",
    postTitleOne: "How we organized the first sprint for a group project",
    postBodyOne: "Our team started by splitting the goal into tasks that could be completed in a few days. Assigning an owner and clear acceptance criteria made the review much more focused.",
    postTitleTwo: "Sharing a HUD layout for a Unity game",
    postBodyTwo: "I am trying a compact HUD for turn-based combat: health and enemy intent near the top, with the hand close to the bottom for quick decisions.",
    postTitleThree: "A note on designing APIs for mobile apps",
    postBodyThree: "Consistent responses make it easier for the UI to handle loading, errors, and empty states. I also validate input before sending a request.",
  },
};

const locale = localStorage.getItem("portfolio-language");
let language = locale === "en" ? "en" : "vi";
const text = (key) => translations[language][key] || key;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;",
}[character]));
const money = (value) => `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
let feedbackTimeout;

const projectMeta = {
  expense: { title: "projects", description: "projectsDescription", tab: "tabProjects", category: "categoryExpense" },
  vocab: { title: "vocab", description: "vocabDescription", tab: "tabVocab", category: "categoryVocab" },
  shorten: { title: "shorten", description: "shortenDescription", tab: "tabShorten", category: "categoryShorten" },
  forum: { title: "forum", description: "forumDescription", tab: "tabForum", category: "categoryForum" },
};
const demoProject = projectMeta[currentProject] ? currentProject : "vocab";

const expenseProjects = [
  {
    id: 1, code: "PRJ-2025-014", name: "sampleProjectOne", owner: "Avery Nguyen",
    status: "active", budget: 8500, favorite: true, start: "2025-02-10", end: "2025-08-30",
    description: "sampleDescriptionOne",
    expenses: [
      { code: "EXP-024", date: "2025-05-22", type: "equipment", claimant: "Avery Nguyen", amount: 920, description: "Tablet stands for event check-in" },
      { code: "EXP-019", date: "2025-04-14", type: "travel", claimant: "Morgan Lee", amount: 285.5, description: "Campus event transport" },
    ],
  },
  {
    id: 2, code: "PRJ-2025-021", name: "sampleProjectTwo", owner: "Morgan Lee",
    status: "hold", budget: 12400, favorite: false, start: "2025-01-15", end: "2025-11-15",
    description: "sampleDescriptionTwo",
    expenses: [{ code: "EXP-031", date: "2025-06-02", type: "software", claimant: "Morgan Lee", amount: 1475, description: "Prototype software subscriptions" }],
  },
  {
    id: 3, code: "PRJ-2024-008", name: "sampleProjectThree", owner: "Jordan Tran",
    status: "done", budget: 6200, favorite: true, start: "2024-03-01", end: "2024-12-10",
    description: "sampleDescriptionThree", expenses: [],
  },
];
let expenseFilter = "all";
let expenseSearch = "";
let selectedProjectId = null;
let expenseFormOpen = false;

let words = [
  { id: 1, english: "build", german: "bauen", vietnamese: "xây dựng" },
  { id: 2, english: "curious", german: "neugierig", vietnamese: "tò mò" },
  { id: 3, english: "journey", german: "Reise", vietnamese: "hành trình" },
  { id: 4, english: "bright", german: "hell", vietnamese: "sáng" },
  { id: 5, english: "improve", german: "verbessern", vietnamese: "cải thiện" },
  { id: 6, english: "useful", german: "nützlich", vietnamese: "hữu ích" },
];
let vocabTab = "words";
let vocabSearch = "";
let wordFormOpen = false;
let wordSortAscending = true;
let flashIndex = 0;
let flashFlipped = false;
let quizIndex = 0;
let quizAnswer = "";
let quizCorrect = null;
let quizScore = 0;
let quizComplete = false;

let shortLinks = [
  { id: 1, code: "campus-guide", original: "https://example.com/resources/student/campus-guide", created: "Today" },
  { id: 2, code: "portfolio-tips", original: "https://example.com/articles/designing-a-portfolio", created: "Yesterday" },
];
let shortResult = null;
let editingShortId = null;

let forumFilter = "all";
let forumComposeOpen = false;
let forumOpenPostId = null;
let posts = [
  {
    id: 1, author: "Avery Nguyen", date: "10 min ago", module: "Development",
    title: "postTitleOne", content: "postBodyOne", likes: 8, liked: false,
    comments: [{ author: "Morgan Lee", text: "Breaking tasks down made a big difference for our team too." }],
  },
  {
    id: 2, author: "Jordan Tran", date: "Yesterday", module: "Unity",
    title: "postTitleTwo", content: "postBodyTwo", likes: 12, liked: false, comments: [],
  },
  {
    id: 3, author: "Morgan Lee", date: "2 days ago", module: "General",
    title: "postTitleThree", content: "postBodyThree", likes: 5, liked: false,
    comments: [{ author: "Avery Nguyen", text: "Showing empty and error states early helps avoid surprises." }],
  },
];

function initializePage() {
  document.documentElement.lang = language;
  document.querySelector("#prototype-pill").textContent = text("badge");
  document.querySelector("#back-link").textContent = `← ${text("back")}`;
  document.querySelector("#demo-eyebrow").textContent = `${text("badge")} · ${text(projectMeta[demoProject].category)}`;
  document.querySelector("#demo-title").textContent = text(projectMeta[demoProject].title);
  document.querySelector("#demo-description").textContent = text(projectMeta[demoProject].description);
  document.querySelector("#demo-notice").textContent = text("notice");
  document.querySelector("#window-title").textContent = text("workspace");
  document.querySelector("#window-status").textContent = text("sample");
  document.querySelector("#footer-note").textContent = text("footer");
  document.querySelector("#footer-back").textContent = text("openPortfolio");
  document.querySelector("#language-toggle").textContent = language === "vi" ? "EN" : "VI";
  document.title = `${text(projectMeta[demoProject].title)} — Interactive demo`;

  const nav = document.querySelector("#demo-project-nav");
  nav.innerHTML = ["expense", "vocab", "shorten", "forum"].map((project) => `
    <a href="index.html?project=${project}"${project === demoProject ? ' aria-current="page"' : ""}>${escapeHTML(text(projectMeta[project].tab))}</a>
  `).join("");
}

function notify(message) {
  feedback.textContent = message;
  window.clearTimeout(feedbackTimeout);
  feedbackTimeout = window.setTimeout(() => {
    feedback.textContent = "";
  }, 3200);
}

function renderCurrentDemo() {
  if (demoProject === "expense") renderExpenseTracker();
  if (demoProject === "vocab") renderVocabBuilder();
  if (demoProject === "shorten") renderShortener();
  if (demoProject === "forum") renderForum();
}

function statusLabel(status) {
  return text(status === "active" ? "active" : status === "hold" ? "hold" : "done");
}

function projectSpent(project) {
  return project.expenses.reduce((total, expense) => total + expense.amount, 0);
}

function projectCard(project) {
  const spent = projectSpent(project);
  const percentage = Math.min(100, Math.round((spent / project.budget) * 100));
  const projectName = text(project.name);
  return `
    <article class="tracker-card">
      <button class="tracker-card-open" type="button" data-action="open-project" data-id="${project.id}" aria-label="${escapeHTML(projectName)}">
        <div class="tracker-card-top"><div><h3>${escapeHTML(projectName)}</h3><span class="project-code">${escapeHTML(project.code)}</span></div></div>
        <div class="tracker-card-meta">
          <span class="demo-badge ${project.status}">${escapeHTML(statusLabel(project.status))}</span>
          <span>${escapeHTML(project.owner)}</span>
        </div>
        <div class="budget-line" aria-label="${percentage}% ${text("spent")}"><span style="width:${percentage}%"></span></div>
        <div class="tracker-card-footer"><span>${text("spent")} ${money(spent)}</span><strong>${money(project.budget)}</strong></div>
      </button>
      <button class="favorite-button" type="button" data-action="favorite-project" data-id="${project.id}" aria-pressed="${project.favorite}" aria-label="${text("fav")}">${project.favorite ? "★" : "☆"}</button>
    </article>
  `;
}

function renderExpenseCards() {
  const filtered = expenseProjects.filter((project) => {
    const matchesText = `${text(project.name)} ${project.code} ${project.owner}`.toLowerCase().includes(expenseSearch.toLowerCase());
    const matchesFilter = expenseFilter === "all"
      || (expenseFilter === "fav" && project.favorite)
      || project.status === expenseFilter;
    return matchesText && matchesFilter;
  });
  return filtered.length ? filtered.map(projectCard).join("") : `<div class="empty-state">${text("noProjects")}</div>`;
}

function renderExpenseTracker() {
  const project = expenseProjects.find((item) => item.id === selectedProjectId);
  if (project) {
    renderProjectDetail(project);
    return;
  }

  app.innerHTML = `
    <div class="app-heading">
      <div><span class="app-kicker">${text("projectTracker")}</span><h2>${text("myProjects")}</h2></div>
      <span class="demo-badge">${expenseProjects.length} ${text("projectCount")}</span>
    </div>
    <div class="app-toolbar">
      <input class="demo-search" id="expense-search" type="search" value="${escapeHTML(expenseSearch)}" placeholder="${text("searchProjects")}" aria-label="${text("searchProjects")}" />
    </div>
    <div class="demo-tabs" role="tablist" aria-label="${text("status")}">
      ${["all", "fav", "active", "hold", "done"].map((filter) => `
        <button type="button" role="tab" data-action="expense-filter" data-filter="${filter}" aria-selected="${expenseFilter === filter}">${text(filter)}</button>
      `).join("")}
    </div>
    <div class="project-cards" id="project-cards">${renderExpenseCards()}</div>
    <p class="small-note">${text("expenseDisclaimer")}</p>
  `;
}

function renderProjectDetail(project) {
  const spent = projectSpent(project);
  const remaining = project.budget - spent;
  app.innerHTML = `
    <div class="detail-toolbar">
      <button class="demo-button small" type="button" data-action="back-projects">← ${text("myProjects")}</button>
      <h2>${escapeHTML(text(project.name))}</h2>
    </div>
    <div class="detail-grid">
      <section class="demo-panel">
        <span class="app-kicker">${text("details")}</span>
        <div class="detail-list">
          <div class="detail-row"><span>${text("code")}</span><strong>${escapeHTML(project.code)}</strong></div>
          <div class="detail-row"><span>${text("owner")}</span><strong>${escapeHTML(project.owner)}</strong></div>
          <div class="detail-row"><span>${text("status")}</span><span class="demo-badge ${project.status}">${escapeHTML(statusLabel(project.status))}</span></div>
          <div class="detail-row"><span>${text("startDate")}</span><strong>${escapeHTML(project.start)}</strong></div>
          <div class="detail-row"><span>${text("endDate")}</span><strong>${escapeHTML(project.end)}</strong></div>
          <div class="detail-row"><span>${text("budget")}</span><strong>${money(project.budget)}</strong></div>
          <div class="detail-row"><span>${text("spent")}</span><strong>${money(spent)}</strong></div>
          <div class="detail-row"><span>${text("remaining")}</span><strong>${money(remaining)}</strong></div>
        </div>
        <p class="detail-description">${text(project.description)}</p>
      </section>
      <section class="demo-panel">
        <div class="app-heading">
          <div><span class="app-kicker">${text("sample")}</span><h2>${text("expenses")}</h2></div>
          <button class="demo-button primary" type="button" data-action="toggle-expense-form">${text(expenseFormOpen ? "cancel" : "addExpense")}</button>
        </div>
        ${expenseFormOpen ? renderExpenseForm() : ""}
        ${project.expenses.length ? `
          <div class="expense-table-wrap">
            <table class="demo-table">
              <thead><tr><th>${text("expenseCode")}</th><th>${text("date")}</th><th>${text("type")}</th><th>${text("claimant")}</th><th>${text("amount")}</th></tr></thead>
              <tbody>${project.expenses.map((expense) => `
                <tr><td>${escapeHTML(expense.code)}</td><td>${escapeHTML(expense.date)}</td><td>${text(expense.type)}</td><td>${escapeHTML(expense.claimant === "demoUser" ? text("demoUser") : expense.claimant)}</td><td class="amount">${money(expense.amount)}</td></tr>
              `).join("")}</tbody>
            </table>
          </div>
        ` : `<div class="empty-state">${text("noExpenses")}</div>`}
      </section>
    </div>
  `;
}

function renderExpenseForm() {
  return `
    <form class="word-form" data-form="expense">
      <div class="form-grid">
        <div class="form-field"><label for="expense-code">${text("expenseCode")}</label><input class="demo-input" id="expense-code" name="code" required placeholder="EXP-042" /></div>
        <div class="form-field"><label for="expense-amount">${text("amount")}</label><input class="demo-input" id="expense-amount" name="amount" type="number" min="0.01" step="0.01" required /></div>
        <div class="form-field"><label for="expense-type">${text("type")}</label><select class="demo-select" id="expense-type" name="type" required><option value="">${text("selectType")}</option><option value="equipment">${text("equipment")}</option><option value="travel">${text("travel")}</option><option value="software">${text("software")}</option><option value="materials">${text("materials")}</option></select></div>
        <div class="form-field"><label for="expense-claimant">${text("claimant")}</label><input class="demo-input" id="expense-claimant" name="claimant" required value="${text("demoUser")}" /></div>
        <div class="form-field full"><label for="expense-description">${text("description")}</label><input class="demo-input" id="expense-description" name="description" /></div>
      </div>
      <div class="form-actions"><button class="demo-button primary" type="submit">${text("saveExpense")}</button></div>
    </form>
  `;
}

function visibleWords() {
  const query = vocabSearch.toLowerCase();
  return words
    .filter((word) => `${word.english} ${word.german} ${word.vietnamese}`.toLowerCase().includes(query))
    .sort((first, second) => first.english.localeCompare(second.english) * (wordSortAscending ? 1 : -1));
}

function renderWordRows() {
  const filtered = visibleWords();
  return filtered.length ? filtered.map((word, index) => `
    <tr>
      <td>${index + 1}</td><td>${escapeHTML(word.english)}</td><td>${escapeHTML(word.german)}</td><td>${escapeHTML(word.vietnamese)}</td>
      <td><button class="demo-button danger small" type="button" data-action="delete-word" data-id="${word.id}" aria-label="${text("delete")} ${escapeHTML(word.english)}">×</button></td>
    </tr>
  `).join("") : `<tr><td colspan="5" class="empty-state">${text("noneFound")}</td></tr>`;
}

function renderVocabBuilder() {
  if (vocabTab === "flashcards") {
    renderFlashcards();
    return;
  }
  if (vocabTab === "typing") {
    renderTypingQuiz();
    return;
  }

  app.innerHTML = `
    <div class="app-heading">
      <div><span class="app-kicker">English · Deutsch · Tiếng Việt</span><h2>${text("words")}</h2></div>
      <span class="demo-badge">${words.length} ${text("word")}</span>
    </div>
    ${renderVocabTabs()}
    <div class="app-toolbar">
      <input class="demo-search" id="word-search" type="search" value="${escapeHTML(vocabSearch)}" placeholder="${text("searchWords")}" aria-label="${text("searchWords")}" />
      <button class="demo-button primary" type="button" data-action="toggle-word-form">${text(wordFormOpen ? "cancel" : "addWord")}</button>
    </div>
    ${wordFormOpen ? renderWordForm() : ""}
    <div class="table-wrap">
      <table class="demo-table word-table">
        <thead><tr><th>#</th><th>${text("english")}</th><th>${text("german")}</th><th>${text("vietnamese")}</th><th><button class="demo-button small" type="button" data-action="sort-words">${text("sort")}</button></th></tr></thead>
        <tbody id="word-table-body">${renderWordRows()}</tbody>
      </table>
    </div>
    <p class="small-note">${text("vocabDisclaimer")}</p>
  `;
}

function renderVocabTabs() {
  return `
    <div class="demo-tabs" role="tablist" aria-label="${text("vocab")}">
      ${[["words", "words"], ["flashcards", "flashcards"], ["typing", "typingTest"]].map(([value, key]) => `
        <button type="button" role="tab" data-action="vocab-tab" data-tab="${value}" aria-selected="${vocabTab === value}">${text(key)}</button>
      `).join("")}
    </div>
  `;
}

function renderWordForm() {
  return `
    <form class="word-form" data-form="word">
      <div class="form-grid">
        <div class="form-field"><label for="word-en">${text("english")}</label><input class="demo-input" id="word-en" name="english" required /></div>
        <div class="form-field"><label for="word-de">${text("german")}</label><input class="demo-input" id="word-de" name="german" required /></div>
        <div class="form-field full"><label for="word-vi">${text("vietnamese")}</label><input class="demo-input" id="word-vi" name="vietnamese" required /></div>
      </div>
      <div class="form-actions"><button class="demo-button primary" type="submit">${text("addSampleWord")}</button></div>
    </form>
  `;
}

function renderFlashcards() {
  const word = words[flashIndex];
  app.innerHTML = `
    <div class="app-heading"><div><span class="app-kicker">${text("sample")}</span><h2>${text("flashcards")}</h2></div><span class="demo-badge">${words.length} ${text("cardCount")}</span></div>
    ${renderVocabTabs()}
    ${word ? `
      <button class="vocab-card ${flashFlipped ? "flipped" : ""}" type="button" data-action="flip-card" aria-label="${text("flipHint")}">
        <small>${flashFlipped ? text("vietnamese") : text("english")}</small>
        <strong>${escapeHTML(flashFlipped ? word.vietnamese : word.english)}</strong>
        <span>${escapeHTML(flashFlipped ? word.german : text("flipHint"))}</span>
      </button>
      <div class="flash-controls">
        <button class="demo-button" type="button" data-action="previous-card" ${flashIndex === 0 ? "disabled" : ""}>← ${text("previous")}</button>
        <span class="small-note">${flashIndex + 1} / ${words.length}</span>
        <button class="demo-button primary" type="button" data-action="next-card">${text("next")} →</button>
      </div>
    ` : `<div class="empty-state">${text("noWords")}</div>`}
  `;
}

function renderTypingQuiz() {
  if (quizIndex >= words.length) quizComplete = true;
  if (quizComplete) {
    app.innerHTML = `
      <div class="app-heading"><div><span class="app-kicker">${text("sample")}</span><h2>${text("quizComplete")}</h2></div></div>
      ${renderVocabTabs()}
      <div class="quiz-question"><strong>${text("score")}: ${quizScore} / ${words.length}</strong><button class="demo-button primary" type="button" data-action="reset-quiz">${text("retry")}</button></div>
    `;
    return;
  }
  const word = words[quizIndex];
  app.innerHTML = `
    <div class="app-heading"><div><span class="app-kicker">${text("sample")}</span><h2>${text("typingTest")}</h2></div><span class="demo-badge">${quizIndex + 1} / ${words.length}</span></div>
    ${renderVocabTabs()}
    <div class="quiz-question">
      <span class="app-kicker">${text("quizPrompt")}</span>
      <strong>${escapeHTML(word.english)}</strong>
      <form data-form="quiz">
        <input class="demo-input" id="quiz-answer" name="answer" value="${escapeHTML(quizAnswer)}" placeholder="${text("enterAnswer")}" autocomplete="off" ${quizCorrect !== null ? "disabled" : ""} />
        <div class="quiz-feedback ${quizCorrect === true ? "correct" : quizCorrect === false ? "incorrect" : ""}">
          ${quizCorrect === true ? text("correct") : quizCorrect === false ? `${text("incorrect")} ${escapeHTML(word.vietnamese)}` : ""}
        </div>
        ${quizCorrect === null
          ? `<button class="demo-button primary" type="submit">${text("checkAnswer")}</button>`
          : `<button class="demo-button primary" type="button" data-action="next-question">${text("next")} →</button>`}
      </form>
    </div>
  `;
}

function renderShortener() {
  app.innerHTML = `
    <div class="app-heading">
      <div><span class="app-kicker">${text("sample")}</span><h2>${text("shortenTitle")}</h2></div>
      <span class="demo-badge">${text("shorten")}</span>
    </div>
    <div class="shorten-layout">
      <section class="shorten-form">
        <form data-form="shorten">
          <div class="form-field"><label for="long-url">${text("longUrl")}</label><input class="demo-input" id="long-url" name="url" type="url" required placeholder="${text("longUrlPlaceholder")}" /></div>
          <div class="form-field" style="margin-top:12px"><label for="custom-alias">${text("alias")}</label><input class="demo-input" id="custom-alias" name="alias" maxlength="24" placeholder="${text("aliasPlaceholder")}" /></div>
          <div class="form-actions"><button class="demo-button primary" type="submit">${text("createShortLink")}</button></div>
        </form>
        ${shortResult ? `
          <div class="url-result">
            <span class="url-result-label">${text("yourShortLink")}</span>
            <div class="url-result-line"><strong>short.demo/${escapeHTML(shortResult.code)}</strong><button class="demo-button small" type="button" data-action="copy-short" data-code="${escapeHTML(shortResult.code)}">${text("copy")}</button></div>
          </div>
        ` : ""}
      </section>
      <section class="demo-panel">
        <div class="app-heading"><div><span class="app-kicker">${text("sample")}</span><h2>${text("yourLinks")}</h2></div><span class="demo-badge">${shortLinks.length}</span></div>
        <div class="url-list">${renderShortLinks()}</div>
      </section>
    </div>
  `;
}

function renderShortLinks() {
  if (!shortLinks.length) return `<div class="empty-state">${text("noLinks")}</div>`;
  return shortLinks.map((item) => `
    <article class="url-item">
      ${editingShortId === item.id ? `
        <form class="form-grid" data-form="edit-short" data-id="${item.id}">
          <div class="form-field full"><label for="edit-code-${item.id}">${text("alias")}</label><input class="demo-input" id="edit-code-${item.id}" name="code" value="${escapeHTML(item.code)}" required /></div>
          <div class="form-actions"><button class="demo-button small" type="button" data-action="cancel-edit">${text("cancel")}</button><button class="demo-button primary small" type="submit">${text("save")}</button></div>
        </form>
      ` : `
        <div class="url-item-top">
          <strong class="url-item-code">short.demo/${escapeHTML(item.code)}</strong>
          <div class="url-item-actions">
            <button class="demo-button small" type="button" data-action="copy-short" data-code="${escapeHTML(item.code)}">${text("copy")}</button>
            <button class="demo-button small" type="button" data-action="edit-short" data-id="${item.id}">${text("edit")}</button>
            <button class="demo-button danger small" type="button" data-action="delete-short" data-id="${item.id}" aria-label="${text("deleteLink")}">×</button>
          </div>
        </div>
        <p class="url-item-original"><strong>${text("originalLink")}:</strong> ${escapeHTML(item.original)}</p>
      `}
    </article>
  `).join("");
}

function renderForum() {
  const modules = ["all", "General", "Development", "Unity"];
  const moduleKey = (module) => module === "General" ? "general" : module === "Development" ? "development" : module === "Unity" ? "unity" : "allTopics";
  const filteredPosts = posts.filter((post) => forumFilter === "all" || post.module === forumFilter);
  app.innerHTML = `
    <div class="app-heading">
      <div><span class="app-kicker">${text("sample")}</span><h2>${text("forumHome")}</h2><p>${text("forumSubtitle")}</p></div>
      <button class="demo-button primary" type="button" data-action="toggle-compose">${text(forumComposeOpen ? "hideForm" : "writePost")}</button>
    </div>
    <div class="forum-toolbar">
      <div class="module-filter" role="group" aria-label="${text("module")}">
        ${modules.map((module) => `
          <button type="button" data-action="forum-filter" data-filter="${module}" aria-pressed="${(forumFilter === "all" && module === "all") || forumFilter === module}">${text(moduleKey(module))}</button>
        `).join("")}
      </div>
    </div>
    ${forumComposeOpen ? `
      <form class="compose-panel" data-form="post">
        <div class="form-grid">
          <div class="form-field"><label for="post-title">${text("postTitle")}</label><input class="demo-input" id="post-title" name="title" required placeholder="${text("postTitlePlaceholder")}" /></div>
          <div class="form-field"><label for="post-module">${text("module")}</label><select class="demo-select" id="post-module" name="module"><option>General</option><option>Development</option><option>Unity</option></select></div>
          <div class="form-field full"><label for="post-content">${text("postContent")}</label><textarea class="demo-textarea" id="post-content" name="content" required placeholder="${text("postContentPlaceholder")}"></textarea></div>
        </div>
        <div class="form-actions"><button class="demo-button primary" type="submit">${text("publish")}</button></div>
      </form>
    ` : ""}
    <div class="forum-feed">${filteredPosts.length ? filteredPosts.map((post) => renderPost(post)).join("") : `<div class="empty-state">${text("noPosts")}</div>`}</div>
  `;
}

function renderPost(post) {
  return `
    <article class="forum-post">
      <div class="forum-post-header">
        <div><div class="forum-author">${escapeHTML(post.author)}</div><div class="forum-date">${escapeHTML(post.date)}</div></div>
        <span class="demo-badge">${escapeHTML(post.module)}</span>
      </div>
      <h3>${escapeHTML(text(post.title))}</h3>
      <p>${escapeHTML(text(post.content))}</p>
      <div class="forum-post-actions">
        <button class="demo-button small ${post.liked ? "soft" : ""}" type="button" data-action="like-post" data-id="${post.id}" aria-pressed="${post.liked}">${post.liked ? "♥" : "♡"} ${text(post.liked ? "liked" : "like")} · ${post.likes}</button>
        <button class="demo-button small" type="button" data-action="toggle-comments" data-id="${post.id}">💬 ${text("comment")} · ${post.comments.length}</button>
      </div>
      ${forumOpenPostId === post.id ? `
        <div class="comment-list">
          <strong>${text("comments")}</strong>
          ${post.comments.length ? post.comments.map((comment) => `<div class="comment-item"><strong>${escapeHTML(comment.author)}</strong>${escapeHTML(comment.text)}</div>`).join("") : `<span class="small-note">${text("noComments")}</span>`}
          <form class="inline-form" data-form="comment" data-id="${post.id}">
            <div class="form-grid">
              <div class="form-field full"><label class="sr-only" for="comment-${post.id}">${text("comment")}</label><input class="demo-input" id="comment-${post.id}" name="comment" required placeholder="${text("commentPlaceholder")}" /></div>
            </div>
            <div class="form-actions"><button class="demo-button primary small" type="submit">${text("sendComment")}</button></div>
          </form>
        </div>
      ` : ""}
    </article>
  `;
}

function handleAppClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button || !app.contains(button)) return;
  const action = button.dataset.action;
  const id = Number(button.dataset.id);

  if (demoProject === "expense") {
    if (action === "expense-filter") {
      expenseFilter = button.dataset.filter;
      renderExpenseTracker();
    } else if (action === "favorite-project") {
      const project = expenseProjects.find((item) => item.id === id);
      if (project) project.favorite = !project.favorite;
      renderExpenseTracker();
    } else if (action === "open-project") {
      selectedProjectId = id;
      expenseFormOpen = false;
      renderExpenseTracker();
    } else if (action === "back-projects") {
      selectedProjectId = null;
      expenseFormOpen = false;
      renderExpenseTracker();
    } else if (action === "toggle-expense-form") {
      expenseFormOpen = !expenseFormOpen;
      renderExpenseTracker();
    }
  }

  if (demoProject === "vocab") {
    if (action === "vocab-tab") {
      vocabTab = button.dataset.tab;
      renderVocabBuilder();
    } else if (action === "toggle-word-form") {
      wordFormOpen = !wordFormOpen;
      renderVocabBuilder();
    } else if (action === "delete-word") {
      words = words.filter((word) => word.id !== id);
      flashIndex = Math.min(flashIndex, Math.max(words.length - 1, 0));
      renderVocabBuilder();
    } else if (action === "sort-words") {
      wordSortAscending = !wordSortAscending;
      renderVocabBuilder();
    } else if (action === "flip-card") {
      flashFlipped = !flashFlipped;
      renderFlashcards();
    } else if (action === "previous-card") {
      flashIndex = Math.max(0, flashIndex - 1);
      flashFlipped = false;
      renderFlashcards();
    } else if (action === "next-card") {
      flashIndex = (flashIndex + 1) % Math.max(words.length, 1);
      flashFlipped = false;
      renderFlashcards();
    } else if (action === "next-question") {
      quizIndex += 1;
      quizAnswer = "";
      quizCorrect = null;
      renderTypingQuiz();
    } else if (action === "reset-quiz") {
      quizIndex = 0;
      quizAnswer = "";
      quizCorrect = null;
      quizScore = 0;
      quizComplete = false;
      renderTypingQuiz();
    }
  }

  if (demoProject === "shorten") {
    if (action === "copy-short") copyShortLink(button.dataset.code);
    if (action === "edit-short") {
      editingShortId = id;
      renderShortener();
    }
    if (action === "cancel-edit") {
      editingShortId = null;
      renderShortener();
    }
    if (action === "delete-short") {
      shortLinks = shortLinks.filter((item) => item.id !== id);
      if (shortResult && shortResult.id === id) shortResult = null;
      notify(text("linkDeleted"));
      renderShortener();
    }
  }

  if (demoProject === "forum") {
    if (action === "forum-filter") {
      forumFilter = button.dataset.filter === "all" ? "all" : button.dataset.filter;
      renderForum();
    } else if (action === "toggle-compose") {
      forumComposeOpen = !forumComposeOpen;
      renderForum();
    } else if (action === "like-post") {
      const post = posts.find((item) => item.id === id);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
      }
      renderForum();
    } else if (action === "toggle-comments") {
      forumOpenPostId = forumOpenPostId === id ? null : id;
      renderForum();
    }
  }
}

function handleAppInput(event) {
  if (demoProject === "expense" && event.target.id === "expense-search") {
    expenseSearch = event.target.value;
    const cards = app.querySelector("#project-cards");
    if (cards) cards.innerHTML = renderExpenseCards();
  }
  if (demoProject === "vocab" && event.target.id === "word-search") {
    vocabSearch = event.target.value;
    const rows = app.querySelector("#word-table-body");
    if (rows) rows.innerHTML = renderWordRows();
  }
  if (demoProject === "vocab" && event.target.id === "quiz-answer") {
    quizAnswer = event.target.value;
  }
}

function handleAppSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);

  if (demoProject === "expense" && form.dataset.form === "expense") {
    const project = expenseProjects.find((item) => item.id === selectedProjectId);
    const amount = Number(data.get("amount"));
    const code = String(data.get("code") || "").trim();
    if (!project || !code || !Number.isFinite(amount) || amount <= 0) {
      notify(text("invalidExpense"));
      return;
    }
    project.expenses.unshift({
      code,
      date: new Date().toISOString().slice(0, 10),
      type: String(data.get("type")),
      claimant: String(data.get("claimant") || "").trim() === text("demoUser") ? "demoUser" : String(data.get("claimant") || "").trim(),
      amount,
      description: String(data.get("description") || ""),
    });
    expenseFormOpen = false;
    notify(text("expenseAdded"));
    renderExpenseTracker();
  }

  if (demoProject === "vocab" && form.dataset.form === "word") {
    words.push({
      id: Date.now(),
      english: String(data.get("english")).trim(),
      german: String(data.get("german")).trim(),
      vietnamese: String(data.get("vietnamese")).trim(),
    });
    wordFormOpen = false;
    notify(text("wordAdded"));
    renderVocabBuilder();
  }

  if (demoProject === "vocab" && form.dataset.form === "quiz") {
    const answer = String(data.get("answer") || "").trim().toLowerCase();
    quizAnswer = String(data.get("answer") || "");
    quizCorrect = answer === words[quizIndex].vietnamese.toLowerCase();
    if (quizCorrect) quizScore += 1;
    renderTypingQuiz();
  }

  if (demoProject === "shorten" && form.dataset.form === "shorten") {
    const original = String(data.get("url") || "").trim();
    const alias = String(data.get("alias") || "").trim();
    let parsedUrl;
    try {
      parsedUrl = new URL(original);
    } catch {
      notify(text("invalidUrl"));
      return;
    }
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      notify(text("invalidUrl"));
      return;
    }
    if (alias && !/^[a-zA-Z0-9-]+$/.test(alias)) {
      notify(text("invalidAlias"));
      return;
    }
    const code = alias || Math.random().toString(36).slice(2, 8);
    if (shortLinks.some((item) => item.code.toLowerCase() === code.toLowerCase())) {
      notify(text("duplicateAlias"));
      return;
    }
    const item = { id: Date.now(), code, original, created: "Now" };
    shortLinks.unshift(item);
    shortResult = item;
    notify(text("shortLinkCreated"));
    renderShortener();
  }

  if (demoProject === "shorten" && form.dataset.form === "edit-short") {
    const item = shortLinks.find((link) => link.id === Number(form.dataset.id));
    const code = String(data.get("code") || "").trim();
    if (!item || !/^[a-zA-Z0-9-]+$/.test(code)) {
      notify(text("invalidAlias"));
      return;
    }
    if (shortLinks.some((link) => link.id !== item.id && link.code.toLowerCase() === code.toLowerCase())) {
      notify(text("duplicateAlias"));
      return;
    }
    item.code = code;
    if (shortResult && shortResult.id === item.id) shortResult = item;
    editingShortId = null;
    notify(text("edited"));
    renderShortener();
  }

  if (demoProject === "forum" && form.dataset.form === "post") {
    const title = String(data.get("title") || "").trim();
    const content = String(data.get("content") || "").trim();
    if (!title || !content) return;
    const module = String(data.get("module") || "General");
    posts.unshift({ id: Date.now(), author: text("demoUser"), date: language === "vi" ? "Vừa xong" : "Just now", module, title, content, likes: 0, liked: false, comments: [] });
    forumFilter = "all";
    forumComposeOpen = false;
    notify(text("postAdded"));
    renderForum();
  }

  if (demoProject === "forum" && form.dataset.form === "comment") {
    const comment = String(data.get("comment") || "").trim();
    const post = posts.find((item) => item.id === Number(form.dataset.id));
    if (!comment || !post) return;
    post.comments.push({ author: text("demoUser"), text: comment });
    forumOpenPostId = post.id;
    notify(text("commentAdded"));
    renderForum();
  }
}

async function copyShortLink(code) {
  try {
    await navigator.clipboard.writeText(`https://short.demo/${code}`);
    notify(text("copied"));
  } catch (error) {
    console.error("Unable to copy the sample URL.", error);
    notify(text("copiedError"));
  }
}

app.addEventListener("click", handleAppClick);
app.addEventListener("input", handleAppInput);
app.addEventListener("submit", handleAppSubmit);

languageButton.addEventListener("click", () => {
  language = language === "vi" ? "en" : "vi";
  localStorage.setItem("portfolio-language", language);
  window.clearTimeout(feedbackTimeout);
  feedback.textContent = "";
  initializePage();
  renderCurrentDemo();
});

initializePage();
renderCurrentDemo();
