'use client'

import Button from '@/components/shared/Button'
import { motion } from 'framer-motion'
import { MarkdownRenderer } from '@/components/shared/Markdown'

export default function Knowledge({
  knowledge,
  handleClose,
  resultDisplay,
}: {
  knowledge: string
  handleClose: () => void
  resultDisplay: string
}) {
  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: resultDisplay === 'knowledge' ? '0%' : '100%' }}
      exit={{ y: '100%' }}
      transition={{ y: { type: 'spring', stiffness: 100, damping: 15 } }}
      className="fixed inset-0 bg-white p-6 flex flex-col justify-between items-center"
    >
      {/* Scrollable Markdown area */}
      <div className="flex-grow w-full max-w-3xl mx-auto overflow-y-auto">
        <MarkdownRenderer source={knowledge} />
      </div>

      {/* Footer button */}
      <div className="w-full max-w-3xl mx-auto">
        <Button
          colorScheme="yellow"
          extraStyles="font-bold leading-tight mx-auto"
          onClick={handleClose}
        >
          Close
        </Button>
      </div>
    </motion.div>
  )
}
