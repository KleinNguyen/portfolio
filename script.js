const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

const translations = {
  vi: {
    "nav.about": "Về tôi",
    "nav.skills": "Kỹ năng",
    "nav.projects": "Dự án",
    "nav.contact": "Liên hệ",
    "hero.status": "Available for opportunities",
    "hero.greeting": "Xin chào, mình là",
    "hero.name": "Nguyễn Sỹ Hương.",
    "hero.description": "Sinh viên Công nghệ Thông tin tại <b>University of Greenwich</b>, đang xây dựng những trải nghiệm web hiện đại, hữu ích và dễ sử dụng.",
    "hero.projects": "Xem dự án",
    "about.number": "01 / GIỚI THIỆU",
    "about.title": "Code có tư duy.<br />Trải nghiệm có cảm xúc.",
    "about.lead": "Mình học cách biến ý tưởng thành sản phẩm web — từ giao diện người dùng đến API và cơ sở dữ liệu.",
    "about.detail": "Định hướng của mình là phát triển full-stack và tạo ra những trang web trực quan, ổn định. Mình thích học công nghệ mới, xây dựng dự án thực tế và giải quyết vấn đề bằng code sạch.",
    "about.github": "Khám phá GitHub",
    "skills.number": "02 / KỸ NĂNG",
    "skills.title": "Công cụ mình sử dụng<br />để tạo ra sản phẩm.",
    "projects.number": "03 / DỰ ÁN NỔI BẬT",
    "projects.title": "Những thứ mình đã xây.",
    "contact.number": "04 / LIÊN HỆ",
    "contact.title": "Có ý tưởng thú vị?<br /><span>Hãy cùng xây dựng.</span>",
    "contact.button": "Kết nối với mình",
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.status": "Available for opportunities",
    "hero.greeting": "Hi, I'm",
    "hero.name": "Nguyen Sy Huong.",
    "hero.description": "A Computer Science student at <b>University of Greenwich</b>, building modern, useful, and easy-to-use web experiences.",
    "hero.projects": "View projects",
    "about.number": "01 / ABOUT",
    "about.title": "Thoughtful code.<br />Memorable experiences.",
    "about.lead": "I turn ideas into web products — from user interfaces to APIs and databases.",
    "about.detail": "I focus on full-stack development and creating clear, stable websites. I enjoy learning new technologies, building practical projects, and solving problems with clean code.",
    "about.github": "Explore GitHub",
    "skills.number": "02 / SKILLS",
    "skills.title": "Tools I use<br />to build products.",
    "projects.number": "03 / FEATURED PROJECTS",
    "projects.title": "Things I've built.",
    "contact.number": "04 / CONTACT",
    "contact.title": "Have an interesting idea?<br /><span>Let's build it together.</span>",
    "contact.button": "Connect with me",
  },
};

function setLanguage(language) {
  document.documentElement.lang = language;
  localStorage.setItem("portfolio-language", language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });

  document.querySelectorAll(".language-button").forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(localStorage.getItem("portfolio-language") || "vi");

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
