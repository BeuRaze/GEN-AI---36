import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

const WORDS = ['IMAGINE', 'DESIGN', 'VISUALIZE', 'CREATE']

function HeroWord({ word, index }) {
  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ overflow: 'hidden', display: 'inline-block', marginRight: '0.3em' }}
    >
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(64px, 10vw, 140px)',
        letterSpacing: '6px',
        lineHeight: 1,
        display: 'inline-block',
        color: index % 2 === 1 ? 'transparent' : 'var(--white)',
        WebkitTextStroke: index % 2 === 1 ? '1px var(--white)' : 'none',
      }}>{word}</span>
    </motion.div>
  )
}

function StatBlock({ number, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7 }}
      style={{ textAlign: 'center' }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '56px', color: 'var(--orange)', letterSpacing: '4px' }}>
        {number}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--white-dim)', marginTop: '4px' }}>
        {label}
      </div>
    </motion.div>
  )
}

function FeatureCard({ icon, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, borderColor: 'rgba(255,77,0,0.4)' }}
      style={{
        border: '1px solid var(--border)',
        padding: '40px 32px',
        background: 'var(--surface)',
        transition: 'border-color 0.3s',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '3px', height: '100%',
        background: 'var(--orange)', opacity: 0.6,
      }} />
      <div style={{ fontSize: '32px', marginBottom: '20px' }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', letterSpacing: '3px', marginBottom: '12px', color: 'var(--white)' }}>
        {title}
      </div>
      <div style={{ color: 'var(--white-dim)', fontSize: '15px', lineHeight: 1.7 }}>{desc}</div>
    </motion.div>
  )
}

export default function Home() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* HERO */}
      <section ref={ref} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '120px 60px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Radial glow */}
        <div style={{
          position: 'absolute', top: '20%', right: '-10%',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(255,77,0,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }} />

        <motion.div style={{ y, opacity }}>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}
          >
            <div style={{ width: '40px', height: '1px', background: 'var(--orange)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '4px', color: 'var(--orange)' }}>
              GAI-36 — MULTIMODAL AUTOMOTIVE CREATOR
            </span>
          </motion.div>

          {/* Big words */}
          <div style={{ lineHeight: 0.95, marginBottom: '16px' }}>
            {WORDS.map((w, i) => <HeroWord key={w} word={w} index={i} />)}
          </div>
          <div style={{ lineHeight: 0.95, marginBottom: '48px' }}>
            <HeroWord word="YOUR" index={4} />
            <HeroWord word="DREAM" index={5} />
            <HeroWord word="CAR." index={6} />
          </div>

          {/* Subtext + CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            style={{ display: 'flex', alignItems: 'flex-end', gap: '60px', flexWrap: 'wrap' }}
          >
            <p style={{ maxWidth: '420px', color: 'var(--white-dim)', fontSize: '17px', lineHeight: 1.8 }}>
              Describe any vehicle concept. Our AI generates a cinematic visual and a full design narrative — instantly.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexShrink: 0 }}>
              <Link to="/create">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 50px var(--orange-glow)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '16px 40px',
                    background: 'var(--orange)',
                    color: 'var(--black)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    letterSpacing: '3px',
                    fontWeight: 700,
                  }}
                >
                  START CREATING →
                </motion.button>
              </Link>
              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.04, borderColor: 'rgba(255,77,0,0.6)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '16px 40px',
                    border: '1px solid var(--border-bright)',
                    color: 'var(--white)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    letterSpacing: '3px',
                    transition: 'border-color 0.3s',
                  }}
                >
                  VIEW GALLERY
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{
            position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--white-faint)' }}>SCROLL</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--orange), transparent)' }}
          />
        </motion.div>
      </section>

      {/* STATS BAR */}
      <section style={{
        borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
        padding: '60px',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px',
        background: 'var(--surface)',
      }}>
        <StatBlock number="GPT-4o" label="LANGUAGE MODEL" delay={0} />
        <StatBlock number="DALL·E" label="IMAGE ENGINE" delay={0.1} />
        <StatBlock number="RAG" label="VECTOR SEARCH" delay={0.2} />
        <StatBlock number="SSE" label="LIVE STREAMING" delay={0.3} />
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '120px 60px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '80px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '1px', background: 'var(--orange)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '4px', color: 'var(--orange)' }}>THE PIPELINE</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 80px)', letterSpacing: '4px', lineHeight: 1 }}>
            HOW IT<br />WORKS
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {[
            { icon: '✍️', title: 'DESCRIBE', desc: 'Type any vehicle concept in plain language. Be vague or specific — our AI fills in the gaps.', delay: 0 },
            { icon: '⚡', title: 'ENHANCE', desc: 'GPT-4o transforms your prompt with professional automotive design vocabulary and visual language.', delay: 0.1 },
            { icon: '🖼️', title: 'VISUALIZE', desc: 'DALL-E 3 renders a high-fidelity 1792×1024 concept image from the enhanced prompt.', delay: 0.2 },
            { icon: '📄', title: 'NARRATE', desc: 'A full design brief is generated covering philosophy, architecture, powertrain, and innovation.', delay: 0.3 },
            { icon: '🧠', title: 'REMEMBER', desc: 'Every concept is embedded into ChromaDB. Search by meaning, not keywords, across your entire library.', delay: 0.4 },
          ].map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{
        padding: '120px 60px',
        textAlign: 'center',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(255,77,0,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 8vw, 100px)', letterSpacing: '6px', lineHeight: 0.95, marginBottom: '32px' }}>
            YOUR VISION.<br />
            <span style={{ color: 'var(--orange)' }}>OUR ENGINE.</span>
          </h2>
          <p style={{ color: 'var(--white-dim)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 48px' }}>
            Start your first concept. No experience needed — just a vision.
          </p>
          <Link to="/create">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 80px var(--orange-glow)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: '20px 60px',
                background: 'var(--orange)',
                color: 'var(--black)',
                fontFamily: 'var(--font-display)',
                fontSize: '24px',
                letterSpacing: '6px',
              }}
            >
              CREATE NOW
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </motion.div>
  )
}
