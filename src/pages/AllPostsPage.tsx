import type { Post } from '../types'
import type { CategoryConfig } from '../data/categories'

// 전체 글 목록(/posts) — 사이트의 모든 공개 글을 카테고리(와 주제 묶음)별로 제목만 짧게 보여 줍니다.
interface Group { id: string; label: string; icon: string; posts: Post[] }
interface Props {
  sections: { category: CategoryConfig; posts: Post[]; topics: Group[] | null }[]
  total: number
}

const Row = ({ post }: { post: Post }) => (
  <li>
    <a
      href={`/${post.category}/${post.slug}`}
      data-link-position="all-posts"
      class="group flex items-start gap-3 py-3 px-1 border-b border-gray-100 hover:bg-primary-50/50 rounded"
    >
      <i class="fas fa-chevron-right text-[10px] text-primary-400 mt-2 shrink-0"></i>
      <span class="flex-1">
        <span class="block text-[15px] leading-snug text-gray-800 group-hover:text-primary-700">{post.title}</span>
        {post.verifiedAt && <span class="block mt-1 text-xs text-gray-400">검증 {post.verifiedAt}</span>}
      </span>
    </a>
  </li>
)

export const AllPostsPage = ({ sections, total }: Props) => (
  <main class="max-w-4xl mx-auto px-4 py-12">
    <nav class="flex items-center gap-2 text-sm text-gray-400 mb-4">
      <a href="/" class="hover:text-primary-600">홈</a>
      <i class="fas fa-chevron-right text-xs"></i>
      <span class="text-gray-700 font-medium">전체 글</span>
    </nav>
    <h1 class="text-3xl font-extrabold text-gray-900 mb-2">전체 글 {total}편</h1>
    <p class="text-gray-500 mb-8">노후설계 가이드의 모든 글을 분야와 주제별로 모았습니다. 제목을 누르면 글로 이동합니다.</p>

    <nav id="all-top" aria-label="분야 바로가기" class="scroll-mt-28 mb-10 flex flex-wrap gap-2">
      {sections.map(s => (
        <a
          href={`#cat-${s.category.slug}`}
          class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-primary-800 bg-primary-50 border border-primary-100 rounded-full hover:bg-primary-100 transition-colors"
        >
          {s.category.label}
          <span class="text-xs font-normal text-gray-500">{s.posts.length}</span>
        </a>
      ))}
    </nav>

    {sections.map(s => (
      <section id={`cat-${s.category.slug}`} class="scroll-mt-28 mb-12" aria-label={s.category.label}>
        <div class="flex items-center justify-between gap-3 mb-2">
          <h2 class="text-2xl font-extrabold text-gray-900">
            {s.category.label} <span class="text-base font-semibold text-gray-400">{s.posts.length}편</span>
          </h2>
          <a href={`/${s.category.slug}`} class="shrink-0 text-sm text-primary-700 hover:underline">카드로 보기 →</a>
        </div>
        <p class="text-sm text-gray-500 mb-4">{s.category.intro}</p>
        {s.topics ? (
          s.topics.map(g => (
            <div class="mb-6">
              <h3 class="text-base font-bold text-primary-800 mt-4 mb-1">
                <i class={`fas fa-${g.icon} text-primary-500 mr-1.5`}></i>{g.label}
                <span class="ml-1 text-xs font-normal text-gray-400">{g.posts.length}</span>
              </h3>
              <ul>{g.posts.map(p => <Row post={p} />)}</ul>
            </div>
          ))
        ) : (
          <ul>{s.posts.map(p => <Row post={p} />)}</ul>
        )}
        <p class="mt-3 text-right"><a href="#all-top" class="text-xs text-gray-400 hover:text-primary-700">분야 목록 ↑</a></p>
      </section>
    ))}
  </main>
)
