'use client'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
  source: string
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ source }) => {
  return (
    <div className="prose prose-blue">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {source}
      </ReactMarkdown>
    </div>
  )
}
