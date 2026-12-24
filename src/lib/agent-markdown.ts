import cairoCanopyRaw from "@content/blog/cairos-missing-canopy-what-vegetation-could-have-changed-on-24-december-2026.md";
import howToEmailRaw from "@content/blog/how-to-create-a-free-professional-email-with-improvmx-and-gmail.md";
import improveRuffRaw from "@content/blog/improve-python-code-quality-with-ruff.md";
import buildingEtlRaw from "@content/blog/building-etl-pipelines.md";

const rawPosts: Record<string, { raw: string; title: string; date: string; excerpt: string }> = {
  "cairos-missing-canopy": {
    raw: cairoCanopyRaw,
    title: "Cairo's Missing Canopy: What Vegetation Could Have Changed on 24 December 2026",
    date: "2026-12-24",
    excerpt: "Weather trapped Cairo's pollution on 24 December 2026, not lost trees. But satellite data shows where the city lost its green cover, and studies show what that cover could have changed.",
  },
  "how-to-create-a-free-professional-email-with-improvmx-and-gmail": {
    raw: howToEmailRaw,
    title: "How to Create a Free Professional Email with ImprovMX and Gmail",
    date: "2026-04-05",
    excerpt: "Learn how to set up a free custom domain email address using ImprovMX and route messages seamlessly through your personal Gmail account.",
  },
  "building-etl-pipelines": {
    raw: buildingEtlRaw,
    title: "Building Robust ETL Pipelines with Python",
    date: "2026-01-01",
    excerpt: "A deep dive into how I automated data processing flows using Pandas and raw SQL optimization techniques.",
  },
  "improve-python-code-quality-with-ruff": {
    raw: improveRuffRaw,
    title: "Improve Python Code Quality with Ruff",
    date: "2025-01-08",
    excerpt: "Discover how Ruff replaces Flake8, Black, isort, and more with an extremely fast Rust-based linter and formatter.",
  },
};

export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

function stripFrontmatter(content: string): string {
  return content.replace(/^---[\s\S]*?---\s*/, "");
}

export function getHomepageMarkdown(): string {
  return `# Ahmed Abdelwahed (Ahmed Shehata Said Abdelwahed | أحمد شحاتة سعيد عبدالواحد) — Data Engineer

> I design systems, build data pipelines, and turn ideas into working products. Interested in data engineering, data architecture, AI-driven tools, and practical software that people actually use. Currently studying and building along the way.

- **Full Name:** Ahmed Shehata Said Abdelwahed (أحمد شحاتة سعيد عبدالواحد)
- **Professional Name:** Ahmed Abdelwahed (أحمد عبدالواحد)
- **Title:** Data Engineer
- **Website (English):** https://ahmedabdelwahed.me/
- **Website (Arabic):** https://ahmedabdelwahed.me/ar/
- **Email:** contact@ahmedabdelwahed.me
- **LinkedIn:** https://linkedin.com/in/ahmed-abdelwahed
- **GitHub:** https://github.com/ahmed-abdelwahed1
- **X (Twitter):** https://x.com/BinShehata
- **Medium:** https://medium.com/@ahmed-abdelwahed
- **CV / Resume:** https://ahmedabdelwahed.me/ahmed-abdelwahed-cv.pdf
- **Status:** Open to collaborations and opportunities.

---

## Experience

### Cyan Group (Part-time · Kuwait · Remote — January 2025 – Present)

#### Data Engineer
- **Duration:** April 2026 – Present
- **Data Architecture & Modeling:** Designed the end-to-end PostgreSQL data architecture for the native Cyan ERP System, modeling complex printing press order workflows to digitalize company operations.
- **System Automation & XBRL Reporting:** Engineered automated data-flow pipelines connecting inventory, multi-stage production tracking, and XBRL-compliant financial report generation.
- **Data Quality Governance & Leadership:** Established production-wide validation rules to ensure real-time, decision-ready data for management, while leading technical architecture decisions and coordinating data standards across the engineering team.

#### Junior Data Engineer
- **Duration:** January 2025 – April 2026
- **ERP Data Management:** Managed and maintained daily operational datasets within the company's existing third-party paid ERP service, ensuring accurate tracking across printing press orders, inventory, and production logs.
- **Data Quality & Validation:** Established baseline data validation and cleaning rules within the legacy ERP workflows to eliminate discrepancies and improve reporting reliability.
- **Automation & Migration Prep:** Developed Python scripts to automate recurring data exports and reconciliation tasks, while mapping legacy ERP workflows to prepare for the transition to an in-house platform.

### Data Engineer Intern — Volvo Cars
- **Location:** Gothenburg, Sweden
- **Duration:** February 2024 – July 2024
- **Details:** Participated in developing automated data pipelines using Python, authored technical documentation for data collection and processing, engineered reliable methods for data recording throughout testing, and improved data integrity using cleaning techniques.

### Freelance Graphic Designer — Freelance
- **Location:** Remote
- **Duration:** January 2019 – December 2023
- **Details:** Provided graphic design services including branding, marketing materials, and digital assets for various clients.

---

## Technical Skills

- **Languages:** Python, SQL, TypeScript, JavaScript, C#, VB.NET, HTML & CSS
- **Data Engineering & Architecture:** ETL & ELT Pipelines, Data Modeling, Data Architecture, Data Cleaning & Validation, Exploratory Data Analysis (EDA), Data Visualization
- **Databases, Libraries & Tools:** PostgreSQL, MySQL, Supabase, Pandas, NumPy, Matplotlib, Seaborn, Next.js, Git & GitHub, Ubuntu Linux

---

## Projects

### Hevy Flow
- **Description:** An end-to-end data pipeline for analyzing and visualizing Hevy App workout logs.
- **Repository:** https://github.com/ahmed-abdelwahed1/hevy-flow

### BUDGE
- **Description:** A smart Personal Expense Tracker built with VB.NET and MS Access. Features a modern dashboard for tracking income, expenses, and categories.
- **Repository:** https://github.com/ahmed-abdelwahed1/BUDGE

### X-Unbookmarker
- **Description:** Chrome Extension designed to help you manage your digital footprint on X (formerly Twitter) by automating the process of removing bookmarks.
- **Repository:** https://github.com/ahmed-abdelwahed1/X-Unbookmarker.git

---

## Education

### Bachelor of Specific Education in Computer Science and Education
- **Institution:** Mansoura University, Faculty of Specific Education
- **Duration:** 2022 – Present (Expected Graduation: July 2027)

---

## Volunteering

### Data Engineering Committee Volunteer — IEEE Mansoura Computer Society Chapter
- **Duration:** November 2024 – October 2025
- **Details:** Volunteered with the Data Engineering Committee through workshops and collaborative problem-solving activities.

---

## Certifications & Badges

- **Data Analyst Professional Certificate - IBM:** https://www.credly.com/badges/771aa249-d545-4e8c-9ff4-98a0a24a97bd/public_url
- **Databases and SQL for Data Science - IBM:** https://www.credly.com/badges/29ad6e62-7522-4c39-94b5-aa735b49701a/public_url
- **Python for Data Science and AI - IBM:** https://www.credly.com/badges/6bb53c3e-c6b4-4db5-83a2-eb262849701a/public_url

---

## Blog Posts

- [Cairo's Missing Canopy: What Vegetation Could Have Changed on 24 December 2026](https://ahmedabdelwahed.me/blog/cairos-missing-canopy/) (2026-12-24)
- [How to Create a Free Professional Email with ImprovMX and Gmail](https://ahmedabdelwahed.me/blog/how-to-create-a-free-professional-email-with-improvmx-and-gmail/) (2026-04-05)
- [Building Robust ETL Pipelines with Python](https://ahmedabdelwahed.me/blog/building-etl-pipelines/) (2026-01-01)
- [Improve Python Code Quality with Ruff](https://ahmedabdelwahed.me/blog/improve-python-code-quality-with-ruff/) (2025-01-08)

---

## Machine-Readable Agent Resources

- **Personal Agent Protocol (Poppy):** https://ahmedabdelwahed.me/.well-known/poppy.json
- **Capability Catalog (ARD):** https://ahmedabdelwahed.me/.well-known/ai-catalog.json
- **API Catalog (RFC 9727):** https://ahmedabdelwahed.me/.well-known/api-catalog
- **Agent Skill (SKILL.md):** https://ahmedabdelwahed.me/.well-known/agent-skills/portfolio-info/SKILL.md
- **MCP Server Card:** https://ahmedabdelwahed.me/.well-known/mcp/server-card.json
- **Auth.md Metadata:** https://ahmedabdelwahed.me/auth.md
- **OAuth Protected Resource:** https://ahmedabdelwahed.me/.well-known/oauth-protected-resource
- **OAuth Authorization Server:** https://ahmedabdelwahed.me/.well-known/oauth-authorization-server
- **Sitemap:** https://ahmedabdelwahed.me/sitemap.xml
`;
}

export function getArabicHomepageMarkdown(): string {
  return `# أحمد عبدالواحد (أحمد شحاتة سعيد عبدالواحد | Ahmed Shehata Said Abdelwahed) — مهندس بيانات

> أحمد شحاتة سعيد عبدالواحد (أحمد عبدالواحد / أحمد عبد الواحد / أحمد شحاته) — مهندس بيانات ومطور برمجيات متخصص في هندسة البيانات (Data Engineering)، تصميم قواعد البيانات (Data Architecture)، وبناء خطوط أنابيب البيانات المؤتمتة (ETL Pipelines) باستخدام Python وSQL.

- **الاسم الكامل:** أحمد شحاتة سعيد عبدالواحد (Ahmed Shehata Said Abdelwahed)
- **الاسم المهني:** أحمد عبدالواحد (Ahmed Abdelwahed)
- **المسمى الوظيفي:** مهندس بيانات (Data Engineer)
- **الموقع الرسمي (العربية):** https://ahmedabdelwahed.me/ar/
- **الموقع الرسمي (English):** https://ahmedabdelwahed.me/
- **البريد الإلكتروني:** contact@ahmedabdelwahed.me
- **لينكدإن:** https://linkedin.com/in/ahmed-abdelwahed
- **جيت هاب:** https://github.com/ahmed-abdelwahed1
- **إكس (تويتر):** https://x.com/BinShehata
- **ميديم:** https://medium.com/@ahmed-abdelwahed
- **السيرة الذاتية (CV):** https://ahmedabdelwahed.me/ahmed-abdelwahed-cv.pdf

---

## الخبرات العملية

### Cyan Group (دوام جزئي · الكويت · عن بُعد — يناير 2025 – الحاضر)

#### مهندس بيانات (Data Engineer)
- **الفترة:** أبريل 2026 – الحاضر
- **هندسة ونمذجة البيانات:** تصميم البنية المعمارية الشاملة لبيانات نظام Cyan ERP المحلي باستخدام PostgreSQL، ونمذجة تدفقات طلبات المطبعة المعقدة لرقمنة عمليات الشركة.
- **أتمتة الأنظمة وتقارير XBRL:** تطوير خطوط تدفق بيانات مؤتمتة تربط بين المخزون، وتتبع مراحل الإنتاج المتعددة، وإنشاء التقارير المالية المتوافقة مع معيار XBRL.
- **حوكمة جودة البيانات والقيادة التقنية:** وضع قواعد تحقق شاملة على مستوى الإنتاج لضمان بيانات لحظية جاهزة لاتخاذ القرار للإدارة، مع قيادة قرارات البنية التقنية وتنسيق معايير البيانات عبر الفريق الهندسي.

#### مهندس بيانات مبتدئ (Junior Data Engineer)
- **الفترة:** يناير 2025 – أبريل 2026
- **إدارة بيانات نظام ERP:** إدارة وصيانة مجموعات البيانات التشغيلية اليومية ضمن نظام ERP المدفوع من طرف ثالث، لضمان دقة تتبع طلبات المطبعة والمخزون وسجلات الإنتاج.
- **جودة البيانات والتحقق:** تأسيس قواعد أساسية للتحقق من البيانات وتنظيفها ضمن تدفقات نظام ERP القديم للقضاء على التضارب وتحسين موثوقية التقارير.
- **الأتمتة والتحضير للانتقال:** تطوير نصوص برمجية بلغة Python لأتمتة عمليات تصدير البيانات الدورية والمطابقة، مع توثيق وتحليل تدفقات النظام القديم تمهيداً للانتقال إلى المنصة الداخلية.

### متدرب هندسة بيانات (Data Engineer Intern) — Volvo Cars (فولفو للسيارات)
- **الموقع:** غوتنبرغ، السويد
- **الفترة:** فبراير 2024 – يوليو 2024
- **التفاصيل:** المشاركة في تطوير خطوط أنابيب بيانات مؤتمتة باستخدام لغة Python، وإعداد التوثيق التقني لإجراءات جمع ومعالجة البيانات، وتطبيق تقنيات تنظيف البيانات.

---

## التعليم

### بكالوريوس التربية النوعية في علوم الحاسب والتربية
- **المؤسسة:** جامعة المنصورة، كلية التربية النوعية
- **الفترة:** 2022 – الحاضر (التخرج المتوقع: يوليو 2027)

---

## العمل التطوعي

### متطوع في لجنة هندسة البيانات — فرع جمعية الحاسبات IEEE بجامعة المنصورة
- **الفترة:** نوفمبر 2024 – أكتوبر 2025
`;
}

export function getBlogIndexMarkdown(): string {
  return `# Ahmed Abdelwahed — Blog

Articles by Ahmed Shehata Said Abdelwahed (Ahmed Abdelwahed) on data engineering, Python, ETL pipelines, and software development.

## Posts

### Cairo's Missing Canopy: What Vegetation Could Have Changed on 24 December 2026
- **Date:** 2026-12-24
- **URL:** https://ahmedabdelwahed.me/blog/cairos-missing-canopy/
- **Excerpt:** Weather trapped Cairo's pollution on 24 December 2026, not lost trees. But satellite data shows where the city lost its green cover, and studies show what that cover could have changed.

### How to Create a Free Professional Email with ImprovMX and Gmail
- **Date:** 2026-04-05
- **URL:** https://ahmedabdelwahed.me/blog/how-to-create-a-free-professional-email-with-improvmx-and-gmail/
- **Excerpt:** Learn how to set up a free custom domain email address using ImprovMX and route messages seamlessly through your personal Gmail account.

### Building Robust ETL Pipelines with Python
- **Date:** 2026-01-01
- **URL:** https://ahmedabdelwahed.me/blog/building-etl-pipelines/
- **Excerpt:** A deep dive into how I automated data processing flows using Pandas and raw SQL optimization techniques.

### Improve Python Code Quality with Ruff
- **Date:** 2025-01-08
- **URL:** https://ahmedabdelwahed.me/blog/improve-python-code-quality-with-ruff/
- **Excerpt:** Discover how Ruff replaces Flake8, Black, isort, and more with an extremely fast Rust-based linter and formatter.
`;
}

export function getBlogPostMarkdown(slug: string): string | null {
  const post = rawPosts[slug];
  if (!post) return null;
  const body = stripFrontmatter(post.raw);
  return `# ${post.title}

- **Date:** ${post.date}
- **Author:** Ahmed Shehata Said Abdelwahed (Ahmed Abdelwahed)
- **Canonical URL:** https://ahmedabdelwahed.me/blog/${slug}/

${body}`;
}

export function getMarkdownResponseForPath(pathname: string): string | null {
  // Normalize trailing slash and remove query string
  const cleanPath = pathname.split("?")[0].replace(/\/+$/, "") || "/";

  if (cleanPath === "/") {
    return getHomepageMarkdown();
  }

  if (cleanPath === "/ar") {
    return getArabicHomepageMarkdown();
  }

  if (cleanPath === "/blog") {
    return getBlogIndexMarkdown();
  }

  if (cleanPath.startsWith("/blog/")) {
    const slug = cleanPath.replace("/blog/", "");
    return getBlogPostMarkdown(slug);
  }

  return null;
}
