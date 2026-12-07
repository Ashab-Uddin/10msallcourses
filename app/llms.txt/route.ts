import { getSiteBaseUrl } from '@/src/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const base = getSiteBaseUrl();
  const body = `# 10 Minute School All Courses (10msallcourses.com)

> Official directory & discount portal for 10 Minute School (টেন মিনিট স্কুল) online courses in Bangladesh: HSC 26/27/28, SSC 27/28/29, Class 5–10 online batches, University/Medical/Engineering admission, Spoken English, IELTS, skills, free courses, and masterbooks.

## Main pages
- [Home](${base}/): 10 Minute School All Courses
- [Online Batch](${base}/online-batch)
- [HSC 27](${base}/hsc/hsc-27)
- [HSC 26](${base}/hsc/hsc-26)
- [SSC 27](${base}/ssc/ssc-27)
- [SSC 28](${base}/ssc/ssc-28)
- [SSC 29 / Class 9](${base}/class-9)
- [Class 8](${base}/class-8)
- [Class 7](${base}/class-7)
- [Class 6](${base}/class-6)
- [Class 5](${base}/class-5)
- [Skills](${base}/skills)
- [Admission](${base}/programs/admission)
- [Language Learning](${base}/language-learning)
- [Free Courses](${base}/free-course)
- [Books](${base}/books)

## Sitemap
- ${base}/sitemap.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  });
}
