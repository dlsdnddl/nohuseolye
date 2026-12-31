// 카테고리 안 "주제별로 보기" 묶음 — 글이 많은 카테고리만 씁니다.
// - 카테고리 화면(/pension-asset)과 전체 글 화면(/posts)이 이 파일을 읽습니다.
// - 묶음 안 순서 = slugs 배열 순서(편집 순서). 공개되지 않은 slug는 자동으로 빠집니다.
// - 여기에 없는 공개 글은 "그 밖의 글" 묶음에 최신순으로 나옵니다.
//   새 글을 발행하면 알맞은 묶음의 slugs에 추가하세요. 글 주소(URL)는 바뀌지 않습니다.
import type { CategoryId } from './categories'

export interface TopicGroup {
  id: string // 화면 안 이동용(#topic-<id>)
  label: string
  icon: string // Font Awesome 이름(fa- 제외)
  slugs: string[]
}

export const OTHER_TOPIC = { id: 'other', label: '그 밖의 글', icon: 'ellipsis' }

export const categoryTopics: Partial<Record<CategoryId, TopicGroup[]>> = {
  'pension-asset': [
    {
      id: 'y2027',
      label: '2027년 달라지는 것',
      icon: 'calendar-days',
      slugs: [
        'changes-2027-pension-welfare',
        'national-pension-increase-2027',
        'national-pension-premium-2027',
        'national-pension-payment-date-2027',
      ],
    },
    {
      id: 'age',
      label: '국민연금 받는 나이(출생연도별)',
      icon: 'cake-candles',
      slugs: [
        'national-pension-age-by-birth-year',
        'national-pension-1963-born',
        'national-pension-1964-born',
        'national-pension-1965-born',
        'national-pension-1966-born',
        'early-pension-1967',
        'early-pension-1968',
        'national-pension-1969-born',
        'national-pension-1970-born',
        'national-pension-1971-born',
        'national-pension-1972-born',
        'national-pension-early-vs-deferred',
      ],
    },
    {
      id: 'grow',
      label: '국민연금 늘리기·줄지 않게',
      icon: 'arrow-trend-up',
      slugs: [
        'national-pension-amount-calculation',
        'national-pension-additional-payment',
        'national-pension-voluntary-continued',
        'national-pension-credits',
        'national-pension-income-reduction',
        'national-pension-lump-sum-refund',
      ],
    },
    {
      id: 'family',
      label: '유족·이혼 시 연금',
      icon: 'people-roof',
      slugs: ['national-pension-survivor-pension', 'national-pension-divorce-split-pension'],
    },
    {
      id: 'basic',
      label: '기초연금·주택연금',
      icon: 'house-chimney',
      slugs: ['basic-pension-eligibility', 'housing-pension-calculation'], // 기초연금 개편안 글은 발행할 때 추가
    },
    {
      id: 'tax',
      label: '연금 세금·연말정산',
      icon: 'receipt',
      slugs: [
        'national-pension-income-tax',
        'pension-savings-irp-15-million-tax',
        'year-end-tax-pension-savings-irp',
        'year-end-tax-parents-dependent-deduction',
      ],
    },
    {
      id: 'health',
      label: '건강보험료',
      icon: 'notes-medical',
      slugs: [
        'health-insurance-long-term-care-premium-2027',
        'health-insurance-dependent-retirement',
        'health-insurance-premium-adjustment',
        'financial-income-health-insurance',
      ],
    },
    {
      id: 'retire',
      label: '퇴직금·은퇴 준비',
      icon: 'briefcase',
      slugs: ['retirement-income-gap-plan', 'retirement-age-65-extension-by-birth-year', 'retirement-pay-irp-pension-vs-lump-sum', 'retirement-5years-checklist'],
    },
  ],
}

/** 카테고리 글을 주제 묶음으로 나눕니다. 묶음이 없는 카테고리는 null. 빈 묶음은 빠집니다. */
export function groupByTopic<T extends { slug: string }>(
  categoryId: string,
  posts: T[] // 이미 최신순 정렬된 공개 글
): { id: string; label: string; icon: string; posts: T[] }[] | null {
  const groups = categoryTopics[categoryId as CategoryId]
  if (!groups) return null
  const bySlug = new Map(posts.map(p => [p.slug, p]))
  const used = new Set<string>()
  const result = groups.map(g => {
    const list = g.slugs.map(s => bySlug.get(s)).filter((p): p is T => !!p)
    list.forEach(p => used.add(p.slug))
    return { id: g.id, label: g.label, icon: g.icon, posts: list }
  })
  const rest = posts.filter(p => !used.has(p.slug))
  if (rest.length) result.push({ ...OTHER_TOPIC, posts: rest })
  return result.filter(g => g.posts.length > 0)
}
