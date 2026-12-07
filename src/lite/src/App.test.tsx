import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

describe('客户支持轻端', () => {
  it('默认列出档案里的解决方案', () => {
    render(<App />)
    expect(screen.getByText('官网课程的资料怎么获取')).toBeInTheDocument()
  })

  it('关键词命中时保留条目', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('搜索解决方案'), { target: { value: '课程资料' } })
    expect(screen.getByText('官网课程的资料怎么获取')).toBeInTheDocument()
    expect(screen.queryByText(/这个问题我们还没沉淀/)).not.toBeInTheDocument()
  })

  it('未命中时给空态，不摆无关条目', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('搜索解决方案'), { target: { value: '区块链节点同步' } })
    expect(screen.getByText(/这个问题我们还没沉淀/)).toBeInTheDocument()
    expect(screen.queryByText('官网课程的资料怎么获取')).not.toBeInTheDocument()
  })
})
