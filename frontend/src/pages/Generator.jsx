import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactMarkdown from 'react-markdown'

const STYLES = [
  { id: 'photorealistic', label: 'PHOTO REAL', desc: 'Studio photography' },
  { id: 'concept art', label: 'CONCEPT ART', desc: 'Design studio render' },
  { id: 'wireframe', label: 'WIREFRAME', desc: 'Technical blueprint' },
]

const EXAMPLE_PROMPTS = [
  'A sleek electric hypercar inspired by manta rays, matte obsidian black',
  'Rugged off-road SUV with exposed chassis, desert sand patina, military-grade build',
  'Luxury grand tourer, flowing coupe body, liquid silver finish, Monaco sunset backdrop',
  'Near-future city pod, transparent canopy, floating wheel arches, dawn white',
]

const PHASES = {
  idle: null,
  enhancing: { label: 'ENHANCING PROMPT', progress: 20 },
  generating: { label: 'GENERATING CONCEPT', progress: 60 },
  storing: { label: 'FINALIZING', progress: 90 },
  complete: { label: 'COMPLETE', progress: 100 },
  error: { label: 'ERROR', progress: 0 },
}

export default function Generator() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('photorealistic')
  const [phase, setPhase] = useState('idle')
  const [result, setResult] = useState(null)
  const [enhancedPrompt, setEnhancedPrompt] = useState('')
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const handleGenerate = async () => {
    if (!prompt.trim() || phase !== 'idle') return
    setPhase('enhancing')
    setResult(null)
    setEnhancedPrompt('')
    setError(null)

    try {
      const response = await fetch('/api/generate/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim(), style, quality: 'hd' }),
      })

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const text = decoder.decode(value)
        const lines = text.split('\n').filter(l => l.startsWith('data: '))

        for (const line of lines) {
          const data = JSON.parse(line.replace('data: ', ''))
          if (data.phase === 'enhanced') setEnhancedPrompt(data.enhanced_prompt)
          if (data.phase === 'error') { setError(data.message); setPhase('error'); return }
          if (data.phase === 'complete') { setResult(data.data); setPhase('complete'); return }
          setPhase(data.phase)
        }
      }
    } catch (err) {
      setError(err.message)
      setPhase('error')
    }
  }

  const reset = () => {
    setPhase('idle')
    setResult(null)
    setEnhancedPrompt('')
    setError(null)
    setPrompt('')
  }

  const isLoading = phase !== 'idle' && phase !== 'complete' && phase !== 'error'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '100vh', paddingTop: '64px' }}
    >
      {/* Page header */}
      <div style={{
        padding: '60px 60px 40px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '1px', background: 'var(--orange)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '4px', color: 'var(--orange)' }}>
              CONCEPT GENERATOR
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '4px', lineHeight: 1 }}>
            BUILD YOUR CONCEPT
          </h1>
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 'calc(100vh - 200px)' }}>

        {/* LEFT: Input Panel */}
        <div style={{
          padding: '48px 52px',
          borderRight: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', gap: '32px',
        }}>

          {/* Prompt input */}
          <div>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--orange)', display: 'block', marginBottom: '12px' }}>
              YOUR CONCEPT
            </label>
            <motion.textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              disabled={isLoading}
              placeholder="Describe your dream vehicle..."
              whileFocus={{ borderColor: 'rgba(255,77,0,0.6)' }}
              style={{
                width: '100%', height: '140px',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                color: 'var(--white)',
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                padding: '20px',
                resize: 'none',
                outline: 'none',
                lineHeight: 1.7,
                transition: 'border-color 0.3s',
              }}
            />
          </div>

          {/* Example prompts */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--white-dim)', marginBottom: '12px' }}>
              EXAMPLE PROMPTS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {EXAMPLE_PROMPTS.map((p, i) => (
                <motion.button
                  key={i}
                  onClick={() => setPrompt(p)}
                  whileHover={{ x: 4, color: 'var(--orange)' }}
                  style={{
                    textAlign: 'left',
                    background: 'none', border: 'none',
                    color: 'var(--white-dim)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    lineHeight: 1.5,
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    padding: '6px 0',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  → {p}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Style selector */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '12px' }}>
              VISUAL STYLE
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {STYLES.map(s => (
                <motion.button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '16px 12px',
                    border: `1px solid ${style === s.id ? 'var(--orange)' : 'var(--border)'}`,
                    background: style === s.id ? 'var(--orange-dim)' : 'transparent',
                    color: style === s.id ? 'var(--orange)' : 'var(--white-dim)',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', marginBottom: '4px' }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: '11px', opacity: 0.6 }}>{s.desc}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate button */}
          <motion.button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isLoading}
            whileHover={!isLoading && prompt.trim() ? { scale: 1.02, boxShadow: '0 0 50px var(--orange-glow)' } : {}}
            whileTap={!isLoading ? { scale: 0.97 } : {}}
            style={{
              width: '100%', padding: '20px',
              background: prompt.trim() && !isLoading ? 'var(--orange)' : 'var(--surface2)',
              color: prompt.trim() && !isLoading ? 'var(--black)' : 'var(--white-dim)',
              fontFamily: 'var(--font-display)',
              fontSize: '22px',
              letterSpacing: '6px',
              cursor: prompt.trim() && !isLoading ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s',
              border: 'none',
            }}
          >
            {isLoading ? PHASES[phase]?.label || 'WORKING...' : 'GENERATE CONCEPT'}
          </motion.button>

          {/* Progress bar */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div style={{ height: '2px', background: 'var(--surface2)', overflow: 'hidden' }}>
                  <motion.div
                    animate={{ width: `${PHASES[phase]?.progress || 0}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ height: '100%', background: 'var(--orange)' }}
                  />
                </div>
                {enhancedPrompt && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      marginTop: '16px',
                      padding: '16px',
                      background: 'var(--surface2)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '8px' }}>
                      ENHANCED PROMPT
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--white-dim)', lineHeight: 1.7, fontStyle: 'italic' }}>
                      "{enhancedPrompt}"
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error */}
          <AnimatePresence>
            {phase === 'error' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ padding: '16px', background: 'rgba(255,60,60,0.1)', border: '1px solid rgba(255,60,60,0.3)' }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#ff4040', letterSpacing: '2px', marginBottom: '6px' }}>ERROR</div>
                <p style={{ fontSize: '13px', color: 'var(--white-dim)' }}>{error}</p>
                <button onClick={reset} style={{ marginTop: '12px', color: 'var(--orange)', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', cursor: 'pointer', background: 'none', border: 'none' }}>
                  TRY AGAIN →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: Result Panel */}
        <div style={{ position: 'relative', background: 'var(--deep)' }}>
          <AnimatePresence mode="wait">
            {phase === 'idle' && !result && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  height: '100%', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: '16px',
                  padding: '60px',
                }}
              >
                <div style={{
                  width: 80, height: 80,
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '32px',
                }}>
                  🚗
                </div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--white-faint)', textAlign: 'center' }}>
                  YOUR CONCEPT WILL APPEAR HERE
                </p>
              </motion.div>
            )}

            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  height: '100%', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: '40px',
                  padding: '60px',
                }}
              >
                {/* Animated rings */}
                <div style={{ position: 'relative', width: 120, height: 120 }}>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3 + i, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
                      style={{
                        position: 'absolute', inset: i * 16,
                        border: `1px solid ${i === 0 ? 'var(--orange)' : 'var(--border)'}`,
                        borderRadius: '50%',
                        borderTopColor: 'transparent',
                      }}
                    />
                  ))}
                  <div style={{
                    position: 'absolute', inset: 0, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontSize: '14px',
                    letterSpacing: '2px', color: 'var(--orange)',
                  }}>AI</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '4px', color: 'var(--white-dim)' }}
                  >
                    {PHASES[phase]?.label}
                  </motion.div>
                </div>
              </motion.div>
            )}

            {result && phase === 'complete' && (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                style={{ height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}
              >
                {/* Image */}
                <motion.div
                  initial={{ scale: 1.05, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: 'relative', overflow: 'hidden', flexShrink: 0 }}
                >
                  <img
                    src={result.image_url}
                    alt={result.prompt}
                    style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(transparent, var(--deep))',
                    height: '80px',
                  }} />
                  <div style={{
                    position: 'absolute', top: 16, right: 16,
                    padding: '6px 14px',
                    background: 'var(--orange)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '2px',
                    color: 'var(--black)',
                  }}>
                    {result.style.toUpperCase()}
                  </div>
                </motion.div>

                {/* Narrative */}
                <div style={{ padding: '32px 40px', flex: 1 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '20px' }}>
                      CONCEPT NARRATIVE
                    </div>
                    <div style={{
                      fontSize: '14px', lineHeight: 1.9, color: 'var(--chrome)',
                    }}>
                      <ReactMarkdown
                        components={{
                          h2: ({ children }) => (
                            <h2 style={{
                              fontFamily: 'var(--font-display)', fontSize: '18px',
                              letterSpacing: '3px', color: 'var(--white)',
                              marginTop: '28px', marginBottom: '10px',
                            }}>{children}</h2>
                          ),
                          li: ({ children }) => (
                            <li style={{ marginLeft: '16px', marginBottom: '6px', color: 'var(--chrome)' }}>
                              {children}
                            </li>
                          ),
                        }}
                      >
                        {result.narrative}
                      </ReactMarkdown>
                    </div>
                  </motion.div>

                  {/* Actions */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    style={{ display: 'flex', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}
                  >
                    <button
                      onClick={reset}
                      style={{
                        padding: '12px 28px',
                        background: 'var(--orange)',
                        color: 'var(--black)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '3px',
                        cursor: 'pointer',
                        border: 'none',
                      }}
                    >
                      NEW CONCEPT
                    </button>
                    <a
                      href={result.image_url}
                      download
                      style={{
                        padding: '12px 28px',
                        border: '1px solid var(--border-bright)',
                        color: 'var(--white)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '3px',
                        display: 'inline-block',
                      }}
                    >
                      DOWNLOAD IMAGE
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
