export const siteConfig = {
  name: "Dev Blog",
  description: "개발 과정에서 배운 내용과 경험을 기록하는 기술 블로그입니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: {
    name: "Your Name",
  },
} as const;
