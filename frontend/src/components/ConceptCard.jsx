import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ConceptCard({ concept, similarity }) {
  const [flipped, setFlipped] = useState(false)

  const date = concept.created_at
    ? new Date(concept.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : ''

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ position: 'relative', cursor: 'pointer' }}
      onClick={() => setFlipped(f => !f)}
    >
      <AnimatePresence mode="wait">
        {!flipped ? (
          <motion.div
            key="front"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              border: '1px solid var(--border)',
              overflow: 'hidden',
              background: 'var(--surface)',
              transition: 'border-color 0.3s',
            }}
            whileHover={{ borderColor: 'rgba(255,77,0,0.4)' }}
          >
            {/* Image */}
            <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9' }}>
              <motion.img
                src={concept.image_url}
                alt={concept.prompt}
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.5 }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(7,7,8,0.8) 0%, transparent 50%)',
              }} />
              {/* Style badge */}
              <div style={{
                position: 'absolute', top: 12, right: 12,
                padding: '4px 10px',
                background: 'rgba(7,7,8,0.8)',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                letterSpacing: '2px',
                color: 'var(--orange)',
              }}>
                {concept.style?.toUpperCase()}
              </div>
              {/* Similarity score if from search */}
              {similarity !== undefined && (
                <div style={{
                  position: 'absolute', top: 12, left: 12,
                  padding: '4px 10px',
                  background: 'var(--orange)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9px',
                  letterSpacing: '2px',
                  color: 'var(--black)',
                  fontWeight: 700,
                }}>
                  {Math.round(similarity * 100)}% MATCH
                </div>
              )}
              {/* Flip hint */}
              <div style={{
                position: 'absolute', bottom: 10, right: 12,
                fontFamily: 'var(--font-mono)', fontSize: '9px',
                letterSpacing: '2px', color: 'rgba(255,255,255,0.3)',
              }}>
                TAP FOR BRIEF →
              </div>
            </div>

            {/* Card footer */}
            <div style={{ padding: '18px 20px' }}>
              <p style={{
                fontSize: '14px', color: 'var(--white)',
                lineHeight: 1.5, marginBottom: '10px',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                {concept.prompt}
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--white-dim)', letterSpacing: '1px' }}>
                {date}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              border: '1px solid var(--orange)',
              background: 'var(--surface)',
              padding: '24px',
              minHeight: '320px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              position: 'relative',
            }}
          >
            <div style={{ position: 'absolute', top: 12, right: 14, fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--white-dim)', letterSpacing: '2px' }}>
              TAP TO CLOSE ×
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)' }}>
              DESIGN BRIEF
            </div>
            <div style={{
              fontSize: '13px', color: 'var(--chrome)',
              lineHeight: 1.8, overflowY: 'auto', maxHeight: '280px',
              flex: 1,
            }}>
              {concept.narrative?.slice(0, 500)}
              {concept.narrative?.length > 500 && '...'}
            </div>
            <div style={{
              padding: '12px',
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '2px', color: 'var(--white-dim)', marginBottom: '6px' }}>
                ENHANCED PROMPT
              </div>
              <p style={{ fontSize: '12px', color: 'var(--orange)', fontStyle: 'italic', lineHeight: 1.6 }}>
                {concept.enhanced_prompt?.slice(0, 160)}...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
