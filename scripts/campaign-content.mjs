export const campaignDate = "2026-12-01";
export const demoVideo = "https://prod-oss.hicv.cn/template/baibian-video-900-30fps.mp4";
export const routes = [
  { slug: "free", title: "先试免费在线模板", description: "先选免费版式，整理自己的经历，再核对导出文件。高级模板与 AI 权益以官网提示为准。", path: "/templates/category/mianfei", cta: "查看免费在线模板" },
  { slug: "winter", title: "准备寒假实习", description: "突出相关项目与可到岗安排，确认每周出勤天数和实习周期。", path: "/templates/category/hanjiashixi", cta: "选择寒假实习模板" },
  { slug: "campus", title: "准备校招投递", description: "围绕目标岗位整理课程、实习和项目，招聘资格与截止时间以企业公告为准。", path: "/templates/category/xiaozhao", cta: "选择校招在线模板" },
  { slug: "experienced", title: "更新社招简历", description: "把今年的职责与项目整理成个人贡献，保留真实、可解释的成果。", path: "/templates/category/shezhao", cta: "选择社招在线模板" },
];

export function campaignUrl(source, content, pathname = "/templates") {
  const url = new URL(pathname, "https://hicv.cn");
  url.search = new URLSearchParams({ utm_source: source, utm_medium: "referral", utm_campaign: "resume_202612", utm_content: content }).toString();
  return url.href;
}
