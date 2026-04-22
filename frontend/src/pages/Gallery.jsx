import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import ConceptCard from '../components/ConceptCard'
import { Link } from 'react-router-dom'

export default function Gallery() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [viewMode, setViewMode] = useState('all') // 'all' | 'search'

  const { data: allConcepts = [], isLoading: loadingAll } = useQuery({
    queryKey: ['concepts'],
    queryFn: () => axios.get('/api/concepts/').then(r => r.data),
  })

  const searchMutation = useMutation({
    mutationFn: (query) => axios.post('/api/concepts/search', { query, top_k: 12 }).then(r => r.data),
  })

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    setActiveSearch(searchQuery)
    setViewMode('search')
    searchMutation.mutate(searchQuery)
  }

  const clearSearch = () => {
    setViewMode('all')
    setActiveSearch('')
    setSearchQuery('')
    searchMutation.reset()
  }

  const displayConcepts = viewMode === 'search' ? searchMutation.data || [] : allConcepts
  const isLoading = loadingAll || searchMutation.isPending

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '100vh', paddingTop: '64px' }}
    >
      {/* Header */}
      <div style={{
        padding: '60px 60px 48px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '1px', background: 'var(--orange)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '4px', color: 'var(--orange)' }}>
              CONCEPT LIBRARY
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '4px', lineHeight: 1 }}>
              GALLERY
            </h1>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '2px', color: 'var(--white-dim)' }}>
              {allConcepts.length} CONCEPTS STORED
            </div>
          </div>
        </motion.div>
      </div>

      {/* Semantic Search Bar */}
      <div style={{
        padding: '32px 60px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--deep)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--white-dim)', marginBottom: '12px' }}>
            SEMANTIC SEARCH — FINDS BY MEANING, NOT KEYWORDS
          </div>
          <div style={{ display: 'flex', gap: '12px', maxWidth: '700px' }}>
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder='Try "aggressive sports car" or "minimal electric vehicle"...'
              style={{
                flex: 1,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--white)',
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                padding: '14px 20px',
                outline: 'none',
              }}
            />
            <motion.button
              onClick={handleSearch}
              disabled={!searchQuery.trim() || searchMutation.isPending}
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px var(--orange-glow)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                background: 'var(--orange)',
                color: 'var(--black)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                letterSpacing: '3px',
                cursor: 'pointer',
                border: 'none',
                flexShrink: 0,
              }}
            >
              SEARCH
            </motion.button>
            {viewMode === 'search' && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={clearSearch}
                style={{
                  padding: '14px 24px',
                  border: '1px solid var(--border-bright)',
                  color: 'var(--white)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  letterSpacing: '3px',
                  cursor: 'pointer',
                  background: 'none',
                  flexShrink: 0,
                }}
              >
                CLEAR
              </motion.button>
            )}
          </div>
          {activeSearch && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--orange)' }}
            >
              SHOWING RESULTS FOR: "{activeSearch}" — {displayConcepts.length} matches
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Gallery Grid */}
      <div style={{ padding: '48px 60px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px', gap: '16px', alignItems: 'center' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              style={{ width: 32, height: 32, border: '2px solid var(--border)', borderTopColor: 'var(--orange)', borderRadius: '50%' }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--white-dim)' }}>
              LOADING...
            </span>
          </div>
        ) : displayConcepts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', padding: '100px 40px' }}
          >
            {viewMode === 'search' ? (
              <>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', letterSpacing: '4px', color: 'var(--white-dim)', marginBottom: '16px' }}>
                  NO MATCHES
                </div>
                <p style={{ color: 'var(--white-dim)', marginBottom: '24px' }}>
                  No concepts matched your semantic query. Try different keywords.
                </p>
                <button onClick={clearSearch} style={{ color: 'var(--orange)', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '3px', cursor: 'pointer', background: 'none', border: '1px solid var(--orange)', padding: '12px 28px' }}>
                  SHOW ALL CONCEPTS
                </button>
              </>
            ) : (
              <>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', letterSpacing: '4px', color: 'var(--white-dim)', marginBottom: '16px' }}>
                  EMPTY GARAGE
                </div>
                <p style={{ color: 'var(--white-dim)', marginBottom: '32px' }}>
                  You haven't created any concepts yet. Go build your first one.
                </p>
                <Link to="/create">
                  <motion.button
                    whileHover={{ scale: 1.04, boxShadow: '0 0 40px var(--orange-glow)' }}
                    style={{ padding: '16px 40px', background: 'var(--orange)', color: 'var(--black)', fontFamily: 'var(--font-display)', fontSize: '20px', letterSpacing: '4px', cursor: 'pointer', border: 'none' }}
                  >
                    CREATE FIRST CONCEPT
                  </motion.button>
                </Link>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
              gap: '2px',
            }}
          >
            <AnimatePresence>
              {viewMode === 'search'
                ? displayConcepts.map((item, i) => (
                  <ConceptCard
                    key={item.concept.id}
                    concept={item.concept}
                    similarity={item.similarity_score}
                  />
                ))
                : displayConcepts.map((concept, i) => (
                  <ConceptCard key={concept.id} concept={concept} />
                ))
              }
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
