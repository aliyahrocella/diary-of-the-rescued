import { useMemo, useRef, useState } from 'react'
import { stories, type Story } from './data/stories'

type Page = 'cover' | 'story'

function App() {
  const [page, setPage] = useState<Page>('cover')
  const [activeStory, setActiveStory] = useState<Story | null>(null)
  const [nodeId, setNodeId] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [transitionClass, setTransitionClass] = useState('')
  const busy = useRef(false)
  const node = useMemo(() => activeStory?.nodes[nodeId], [activeStory, nodeId])

  function navigate(nextPage: Page, update?: () => void) {
    if (busy.current) return
    busy.current = true
    const scope = nextPage === page ? 'card' : 'screen'
    setTransitionClass(`${scope}-out`)
    window.setTimeout(() => {
      update?.()
      setPage(nextPage)
      document.querySelector('.screen-transition')?.scrollTo({ top: 0, left: 0 })
      setTransitionClass(`${scope}-in`)
      busy.current = false
    }, 160)
  }

  function begin(story: Story) {
    navigate('story', () => {
      setActiveStory(story)
      setNodeId(story.start)
      setHistory([])
    })
  }

  function choose(next: string) {
    navigate('story', () => {
      setHistory((current) => [...current, nodeId])
      setNodeId(next)
    })
  }

  function goBack() {
    const previous = history.at(-1)
    if (!previous) return
    navigate('story', () => {
      setHistory((current) => current.slice(0, -1))
      setNodeId(previous)
    })
  }

  function goShelf() {
    navigate('cover', () => {
      setActiveStory(null)
      setNodeId('')
      setHistory([])
    })
  }

  function goCover() {
    navigate('cover', () => {
      setActiveStory(null)
      setNodeId('')
      setHistory([])
    })
  }

  const screenAnimation = transitionClass.startsWith('screen-') ? transitionClass : ''
  const cardAnimation = transitionClass.startsWith('card-') ? transitionClass : ''
  return <div className={`screen-transition ${screenAnimation}`}>
    {page === 'story' && activeStory && node
      ? <StoryView story={activeStory} node={node} historyLength={history.length} cardAnimation={cardAnimation} onChoose={choose} onBack={goBack} onRestart={() => begin(activeStory)} onShelf={goShelf} onCover={goCover} />
      : <Home onBegin={begin} onGoCover={goCover} />}
  </div>
}

function Brand() {
  return <span className="brand"><span className="brand-mark">♡</span><span>little lives, <i>big stories</i></span></span>
}

function Home({ onBegin, onGoCover }: {
  onBegin: (story: Story) => void
  onGoCover: () => void
}) {
  return <main className="site-shell home-shell">
    <header className="topbar">
      <button className="brand-link" onClick={onGoCover} aria-label="Diary of the Rescued cover"><Brand /></button>
      <span className="top-note"><span className="sparkle">✳</span> an interactive storybook</span>
    </header>
    <section className="home-content" id="cover">
      <div className="section-heading">
        <div className="eyebrow"><span className="eyebrow-line" /> TWO CATS · SIX POSSIBLE ENDINGS</div>
        <h1>Every little life has a <em>story.</em></h1>
        <p>Choose a diary to follow a rescued cat’s story, one gentle choice at a time.</p>
      </div>
      <div className="story-grid">
        {stories.map((story, index) => <article className={`story-card card-${story.color} story-card-button`} key={story.id} role="button" tabIndex={0} aria-label={`Open ${story.title}, narrated by ${story.catName}`} onClick={() => onBegin(story)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onBegin(story) } }}>
          <div className="card-image"><img src={story.image} alt={story.alt} /><span className="card-number">DIARY 0{index + 1}</span><span className="card-trait-pill" aria-label={`${story.catName}'s traits`}>{story.traits.join(' · ')}</span><span className="card-cat-stamp">♡</span></div>
          <div className="card-body">
            <div className="card-meta"><span className="tiny-paw">✿</span> narrated by {story.catName}</div>
            <h2>{story.title}</h2><p>{story.subtitle}</p>
          </div>
        </article>)}
      </div>
    </section>
    <footer className="footer"><span>DIARY OF THE RESCUED</span><span>two little lives, many ways home <b>♡</b></span></footer>
  </main>
}

function StoryView({ story, node, historyLength, cardAnimation, onChoose, onBack, onRestart, onShelf, onCover }: {
  story: Story
  node: Story['nodes'][string]
  historyLength: number
  cardAnimation: string
  onChoose: (next: string) => void
  onBack: () => void
  onRestart: () => void
  onShelf: () => void
  onCover: () => void
}) {
  const pathProgress = node.ending ? 5 : Math.min(historyLength + 1, 5)
  const fillPercent = ((pathProgress - 1) / 4) * 100
  return <main className={`reader-shell reader-${story.color}`}>
    <header className="reader-topbar">
      <button className="reader-brand" onClick={onCover} aria-label="Back to cover"><Brand /></button>
      <button className="quiet-button" onClick={onShelf}>All diaries <span>↗</span></button>
    </header>
    <div className="reader-layout">
      <aside className="reader-aside">
        <div className="reader-art-frame"><img src={story.image} alt={story.alt} /></div>
        <div className="reader-caption"><span className="caption-dot" /> {story.catName}’s diary</div>
        <div className="progress-wrap"><div className="progress-label"><span>YOUR LITTLE JOURNEY</span><span>{String(pathProgress).padStart(2, '0')} / 05</span></div><div className="progress-track"><span style={{ width: `${fillPercent}%` }} /></div><div className="progress-paws">{[1, 2, 3, 4, 5].map((step) => <span className={`${step <= pathProgress ? 'complete' : ''} ${step === pathProgress ? 'current' : ''}`} key={step}>{step === 5 ? '♡' : '✿'}</span>)}</div></div>
        <div className="aside-quote">“A little patience<br />can change everything.”</div>
      </aside>
      <section className={`entry-panel ${cardAnimation}`} aria-live="polite">
        <div className="entry-topline"><span className="entry-number">{node.entry}</span><span className="entry-sprig">✳</span></div>
        <h1>{node.title}</h1>
        <div className="entry-divider"><span>♡</span></div>
        <div className="entry-text">{node.text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        {node.audioSrc ? <div className="audio-slot"><span className="audio-icon">♫</span><div><strong>Listen to {story.catName}</strong><small>Voice narration</small></div><audio className="audio-control" controls preload="none" src={node.audioSrc}>Your browser does not support audio playback.</audio></div> : <div className="audio-slot"><span className="audio-icon">♫</span><div><strong>Read along</strong><small>Narration recording coming soon</small></div><button disabled aria-label="Narration audio not added yet">▶</button></div>}
        {node.next && <button className="continue-button" onClick={() => onChoose(node.next!)}>Turn the page <span>↗</span></button>}
        {node.choices && <div className="choices"><div className="choice-prompt">WHAT DOES {story.catName.toUpperCase()} DO?</div>{node.choices.map((choice, index) => <button className="choice-button" key={choice.label} onClick={() => onChoose(choice.next)}><span className="choice-index">0{index + 1}</span><span>{choice.label}</span><span className="choice-arrow">↗</span></button>)}</div>}
        {node.ending && <div className="ending-note"><span className="ending-heart">♡</span><div><strong>{node.endingLabel}</strong><small>This is one of three possible endings.</small></div></div>}
        <div className="reader-controls">{historyLength > 0 ? <button className="back-button" onClick={onBack}>← Previous page</button> : <button className="back-button" onClick={onShelf}>← Story shelf</button>}{node.ending && <button className="restart-button" onClick={onRestart}>Read this diary again ↻</button>}</div>
      </section>
    </div>
    <footer className="reader-footer"><span>{story.title.toUpperCase()}</span><span>take the path that feels right <b>♡</b></span></footer>
  </main>
}

export default App


