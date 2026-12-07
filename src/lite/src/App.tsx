import { useMemo, useState } from 'react'
import { solutions } from './data/solutions'

/** 检索：问题、正文、业务线任一命中即算；空查询返回全部 */
function matchSolutions(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return solutions
  return solutions.filter((s) =>
    [s.title, s.content, s.business ?? ''].some((field) => field.toLowerCase().includes(q)),
  )
}

/** 行内加粗（档案正文里只有这一种标记，够用为主） */
function inline(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

export default function App() {
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const results = useMemo(() => matchSolutions(query), [query])

  return (
    <div className="app">
      <header className="bar">
        <span className="brand">量潮客户支持</span>
      </header>

      <main className="page">
        <h1 className="title">有什么可以帮你？</h1>

        <input
          className="search"
          type="search"
          placeholder="输入关键词，比如：课程资料"
          aria-label="搜索解决方案"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {results.length > 0 ? (
          <ul className="list">
            {results.map((s) => {
              const open = openId === s.id
              return (
                <li key={s.id} className={open ? 'item item-open' : 'item'}>
                  <button
                    className="item-head"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : s.id)}
                  >
                    <span className="item-title">{s.title}</span>
                    {s.business ? <span className="item-biz">{s.business}</span> : null}
                  </button>
                  {open ? (
                    <div className="item-body">
                      {s.content.split(/\n\n+/).map((block, i) => (
                        <p key={i}>{inline(block)}</p>
                      ))}
                    </div>
                  ) : null}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="empty">
            这个问题我们还没沉淀成解决方案。把问题发给支持同事，答完之后它会出现在这里。
          </p>
        )}
      </main>

      <footer className="foot">© 2026 量潮科技 · 客户支持</footer>
    </div>
  )
}
