export type Locale = "ja" | "en" | "zh";

interface Messages {
  siteName: string;
  languageSwitcher: string;
  settings: string;
  nav: {
    about: string;
    works: string;
    contact: string;
    blog: string;
  };
  theme: {
    label: string;
    switchToDark: string;
    switchToLight: string;
  };
  home: {
    title: string;
    role: string;
    introduction: string;
    worksButton: string;
    skillsTitle: string;
    skillGroups: {
      system: string;
      music: string;
      video: string;
      illustration: string;
      other: string;
    };
    skillNames: {
      ibisPaint: string;
      driving: string;
      english: string;
    };
    genreButton: string;
  };
  contact: {
    title: string;
    introduction: string;
    email: string;
    emailNote: string;
    socialsTitle: string;
    socials: {
      twitter: string;
      github: string;
      club: string;
    };
  };
  works: {
    heading: string;
    year: string;
    all: string;
    year2026: string;
    year2025: string;
    genre: string;
    genres: {
      all: string;
      music: string;
      movie: string;
      programming: string;
      illust: string;
    };
    order: string;
    newest: string;
    oldest: string;
    noResults: string;
    close: string;
    youtube: string;
    twitter: string;
    github: string;
    toolsLabel: string;
  };
  blog: {
    heading: string;
    order: string;
    newest: string;
    oldest: string;
    backToList: string;
    tableOfContents: string;
  };
  footer: string;
}

export const translations: Record<Locale, Messages> = {
  ja: {
    siteName: "Meka's Portfolio",
    languageSwitcher: "言語切り替え",
    settings: "設定",
    nav: { about: "About", works: "Works", contact: "Contact", blog: "Blog" },
    theme: {
      label: "ダークモード",
      switchToDark: "ダークモードに切替",
      switchToLight: "ライトモードに切替",
    },
    home: {
      title: "About Me",
      role: "芝浦工業大学デジクリ 22nd副部長",
      introduction: "主にDTM、たまにMOVIEとPGをやってたりやってなかったりします。",
      worksButton: "過去作品を見る↗",
      skillsTitle: "Skills",
      skillGroups: {
        system: "システム",
        music: "楽曲",
        video: "映像",
        illustration: "イラスト",
        other: "その他",
      },
      skillNames: { ibisPaint: "アイビスペイント", driving: "運転", english: "英語" },
      genreButton: "使用作品を見る↗",
    },
    contact: {
      title: "Contact",
      introduction: "何かありましたら、以下のメールアドレスよりお気軽にご連絡ください。",
      email: "メールアドレス",
      emailNote: "※迷惑メール対策のため、「(at)」を「@」に置き換えて送信してください。",
      socialsTitle: "各種SNS",
      socials: { twitter: "Twitter", github: "GitHub", club: "デジクリ(所属サークル)" },
    },
    works: {
      heading: "Works",
      year: "年代：",
      all: "すべて",
      year2026: "2026年",
      year2025: "2025年",
      genre: "ジャンル：",
      genres: { all: "すべて", music: "楽曲", movie: "映像", programming: "PG", illust: "イラスト" },
      order: "並び順：",
      newest: "新しい順",
      oldest: "古い順",
      noResults: "条件に一致する作品が見つかりませんでした。",
      close: "閉じる",
      youtube: "▶ YouTubeで見る",
      twitter: "▶ Twitterで見る",
      github: "▶ GitHubで見る",
      toolsLabel: "使用ソフト・ツール：",
    },
    blog: {
      heading: "Blog",
      order: "並び順：",
      newest: "新しい順",
      oldest: "古い順",
      backToList: "ブログ一覧へ戻る",
      tableOfContents: "目次",
    },
    footer: "© 2026 Meka's Portfolio. All rights reserved.",
  },
  en: {
    siteName: "Meka's Portfolio",
    languageSwitcher: "Language",
    settings: "Settings",
    nav: { about: "About", works: "Works", contact: "Contact", blog: "Blog" },
    theme: {
      label: "DARK MODE",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
    },
    home: {
      title: "About Me",
      role: "Vice President, Digicre (22nd generation), Shibaura Institute of Technology",
      introduction: "I mainly work on music production, and sometimes dabble in video and programming.",
      worksButton: "View past works↗",
      skillsTitle: "Skills",
      skillGroups: {
        system: "Software",
        music: "Music",
        video: "Video",
        illustration: "Illustration",
        other: "Other",
      },
      skillNames: { ibisPaint: "ibisPaint", driving: "Driving", english: "English" },
      genreButton: "Browse this genre↗",
    },
    contact: {
      title: "Contact",
      introduction: "Feel free to get in touch using the email address below.",
      email: "Email",
      emailNote: "* To prevent spam, please replace \"(at)\" with \"@\" when sending an email.",
      socialsTitle: "Socials & Links",
      socials: { twitter: "Twitter / X", github: "GitHub", club: "Digicre (student club)" },
    },
    works: {
      heading: "Works",
      year: "Year：",
      all: "All",
      year2026: "2026",
      year2025: "2025",
      genre: "Genre：",
      genres: { all: "All", music: "Music", movie: "Video", programming: "Programming", illust: "Illustration" },
      order: "Sort：",
      newest: "Newest first",
      oldest: "Oldest first",
      noResults: "No works match the selected filters.",
      close: "Close",
      youtube: "▶ Watch on YouTube",
      twitter: "▶ View on X",
      github: "▶ View on GitHub",
      toolsLabel: "Tools used: ",
    },
    blog: {
      heading: "Blog",
      order: "Sort：",
      newest: "Newest first",
      oldest: "Oldest first",
      backToList: "Back to blog",
      tableOfContents: "Contents",
    },
    footer: "© 2026 Meka's Portfolio. All rights reserved.",
  },
  zh: {
    siteName: "Meka's Portfolio",
    languageSwitcher: "语言切换",
    settings: "设置",
    nav: { about: "About", works: "Works", contact: "Contact", blog: "Blog" },
    theme: {
      label: "深色模式",
      switchToDark: "切换到深色模式",
      switchToLight: "切换到浅色模式",
    },
    home: {
      title: "About Me",
      role: "芝浦工业大学 Digicre 第22届副部长",
      introduction: "主要进行音乐制作，偶尔也会尝试视频制作和编程。",
      worksButton: "查看过往作品↗",
      skillsTitle: "技能",
      skillGroups: {
        system: "软件",
        music: "音乐",
        video: "视频",
        illustration: "插画",
        other: "其他",
      },
      skillNames: { ibisPaint: "ibisPaint", driving: "驾驶", english: "英语" },
      genreButton: "查看此类别作品↗",
    },
    contact: {
      title: "Contact",
      introduction: "如有事宜，欢迎通过以下邮箱联系我。",
      email: "电子邮箱",
      emailNote: "※为防止垃圾邮件，发送时请将“(at)”替换为“@”。",
      socialsTitle: "社交账号与链接",
      socials: { twitter: "Twitter / X", github: "GitHub", club: "Digicre（所属社团）" },
    },
    works: {
      heading: "作品",
      year: "年份：",
      all: "全部",
      year2026: "2026年",
      year2025: "2025年",
      genre: "类别：",
      genres: { all: "全部", music: "音乐", movie: "视频", programming: "编程", illust: "插画" },
      order: "排序：",
      newest: "最新优先",
      oldest: "最早优先",
      noResults: "没有符合筛选条件的作品。",
      close: "关闭",
      youtube: "▶ 在 YouTube 观看",
      twitter: "▶ 在 X 查看",
      github: "▶ 在 GitHub 查看",
      toolsLabel: "使用的软件/工具：",
    },
    blog: {
      heading: "博客",
      order: "排序：",
      newest: "最新优先",
      oldest: "最早优先",
      backToList: "返回博客列表",
      tableOfContents: "目录",
    },
    footer: "© 2026 Meka的作品集。保留所有权利。",
  },
};

export const pageTitles = {
  home: "Meka's Portfolio",
  works: "Works | Meka's Portfolio",
  blog: "Blog | Meka's Portfolio",
  contact: "Contact | Meka's Portfolio",
} as const;

export function localizedPath(locale: Locale, path: string): string {
  if (locale === "ja") return path;
  return `/${locale}${path === "/" ? "/" : path}`;
}

