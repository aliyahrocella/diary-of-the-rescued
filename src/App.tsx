import { forwardRef, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js'
import { stories, type Story } from './data/stories'
type PageFlipClass = typeof PageFlip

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
    const changesScreen = nextPage !== page
    if (changesScreen) setTransitionClass('screen-out')
    window.setTimeout(() => {
      update?.()
      setPage(nextPage)
      document.querySelector('.screen-transition')?.scrollTo({ top: 0, left: 0 })
      setTransitionClass(changesScreen ? 'screen-in' : '')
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
    setHistory((current) => [...current, nodeId])
    setNodeId(next)
  }

  function goBack() {
    const previous = history.at(-1)
    if (!previous) return
    setHistory((current) => current.slice(0, -1))
    setNodeId(previous)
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
  return <div className={`screen-transition ${screenAnimation}`}>
    {page === 'story' && activeStory && node
      ? <StoryView story={activeStory} node={node} historyLength={history.length} previousNodeId={history.at(-1)} onChoose={choose} onBack={goBack} onRestart={() => { setNodeId(activeStory.start); setHistory([]) }} onShelf={goShelf} onCover={goCover} />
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

const BookPage = forwardRef<HTMLDivElement, { children: ReactNode; className?: string }>(({ children, className = '' }, ref) =>
  <div ref={ref} className={`book-leaf ${className}`}>{children}</div>
)
BookPage.displayName = 'BookPage'

function BookIllustrationPage({ node, pageNumber }: { node: Story['nodes'][string]; pageNumber: number }) {
  return <BookPage className="book-keepsake-page">
    <div className="book-paper book-keepsake">
      <div className="book-art-mat">
        <img src={node.illustration} alt={node.illustrationAlt} />
      </div>
      <div className="book-page-number">{String(pageNumber).padStart(2, '0')}</div>
    </div>
  </BookPage>
}

function BookStoryPage({ story, node, pageNumber, onTurn, onShelf, onPrevious, onRestart }: {
  story: Story
  node: Story['nodes'][string]
  pageNumber: number
  onTurn: (next: string) => void
  onShelf: () => void
  onPrevious?: () => void
  onRestart: () => void
}) {
  return <BookPage className={`book-story-page ${node.ending ? 'book-ending-page' : ''}`}>
    <article className="book-paper">
      <div className="entry-topline"><span className="entry-number">{node.entry}</span><span className="entry-sprig">✳</span></div>
      <h2 className="book-page-title">{node.title}</h2>
      <div className="entry-divider"><span>♡</span></div>
      <div className="entry-text">{node.text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      {node.audioSrc ? <div className="audio-slot"><span className="audio-icon">♫</span><div><strong>Listen to {story.catName}</strong><small>Voice narration</small></div><audio className="audio-control" controls preload="none" src={node.audioSrc}>Your browser does not support audio playback.</audio></div> : <div className="audio-slot"><span className="audio-icon">♫</span><div><strong>Read along</strong><small>Narration recording coming soon</small></div><button disabled aria-label="Narration audio not added yet">▶</button></div>}
      {node.next && <button className="continue-button" onClick={() => onTurn(node.next!)}>Turn the page <span>↗</span></button>}
      {node.choices && <div className="choices"><div className="choice-prompt">WHAT DOES {story.catName.toUpperCase()} DO?</div>{node.choices.map((choice, index) => <button className="choice-button" key={choice.label} onClick={() => onTurn(choice.next)}><span className="choice-index">0{index + 1}</span><span>{choice.label}</span><span className="choice-arrow">↗</span></button>)}</div>}
      {node.ending && <div className="ending-note"><span className="ending-heart">♡</span><div><strong>{node.endingLabel}</strong><small>This is one of three possible endings.</small></div></div>}
      <div className="book-page-footer">
        {onPrevious ? <button className="back-button" onClick={onPrevious}>← Previous page</button> : <button className="back-button" onClick={onShelf}>← Story shelf</button>}
        {node.ending && <button className="restart-button" onClick={onRestart}>Read this diary again ↻</button>}
        <span className="book-page-number">{String(pageNumber).padStart(2, '0')}</span>
      </div>
    </article>
  </BookPage>
}

function StoryView({ story, node, historyLength, previousNodeId, onChoose, onBack, onRestart, onShelf, onCover }: {
  story: Story
  node: Story['nodes'][string]
  historyLength: number
  previousNodeId?: string
  onChoose: (next: string) => void
  onBack: () => void
  onRestart: () => void
  onShelf: () => void
  onCover: () => void
}) {
  const pathProgress = node.ending ? 7 : Math.min(historyLength + 1, 7)
  const fillPercent = ((pathProgress - 1) / 6) * 100
  const pageIds = useMemo(() => Object.keys(story.nodes), [story])
  const pageForNode = useMemo(() => new Map(pageIds.map((id, index) => [id, index * 2 + 1])), [pageIds])
  const bookHostRef = useRef<HTMLDivElement | null>(null)
  const pageFlipRef = useRef<InstanceType<PageFlipClass> | null>(null)
  const pendingTurn = useRef<{ nodeId: string; action: 'choose' | 'back' | 'restart' } | null>(null)
  const portraitMode = typeof window !== 'undefined' && window.innerWidth <= 760
  const callbacks = useRef({ onChoose, onBack, onRestart, onShelf })
  callbacks.current = { onChoose, onBack, onRestart, onShelf }
  const previousNode = useRef(previousNodeId)
  previousNode.current = previousNodeId
  const shelf = useCallback(() => callbacks.current.onShelf(), [])

  useEffect(() => {
    const host = bookHostRef.current
    if (!host) return
    const engineRoot = document.createElement('div')
    engineRoot.className = 'pageflip-engine'
    const leaves = [...host.querySelectorAll<HTMLElement>('.book-leaf')]
    leaves.forEach((leaf) => engineRoot.appendChild(leaf))
    host.appendChild(engineRoot)
    let flip: InstanceType<PageFlipClass>
    try {
      flip = new PageFlip(engineRoot, {
      width: 320, height: 500, size: 'stretch', minWidth: 280, maxWidth: 370,
      minHeight: 430, maxHeight: 540, startPage: portraitMode ? 1 : 0,
      drawShadow: true, flippingTime: 850, usePortrait: true, startZIndex: 10,
      autoSize: true, maxShadowOpacity: 0.48, showCover: false,
      mobileScrollSupport: false, useMouseEvents: false, swipeDistance: 35,
      showPageCorners: true, disableFlipByClick: true,
      })
      pageFlipRef.current = flip
      flip.on('flip', () => {
        const turn = pendingTurn.current
        if (!turn) return
        pendingTurn.current = null
        if (turn.action === 'back') callbacks.current.onBack()
        else if (turn.action === 'restart') callbacks.current.onRestart()
        else callbacks.current.onChoose(turn.nodeId)
      })
      flip.loadFromHTML(engineRoot.querySelectorAll<HTMLElement>('.book-leaf'))
    } catch (error) {
      console.error('Could not initialize the storybook page turn:', error)
      pageFlipRef.current = null
      leaves.forEach((leaf) => host.appendChild(leaf))
      engineRoot.remove()
      return
    }
    return () => {
      pendingTurn.current = null
      pageFlipRef.current = null
      leaves.forEach((leaf) => host.appendChild(leaf))
      flip.destroy()
    }
  }, [story.id, portraitMode])

  const turnTo = useCallback((next: string, action: 'choose' | 'back' | 'restart' = 'choose') => {
    const targetPage = pageForNode.get(next)
    if (targetPage === undefined || pendingTurn.current) return
    if (!pageFlipRef.current) {
      if (action === 'back') callbacks.current.onBack()
      else if (action === 'restart') callbacks.current.onRestart()
      else callbacks.current.onChoose(next)
      return
    }
    pendingTurn.current = { nodeId: next, action }
    pageFlipRef.current?.flip(targetPage, 'top')
  }, [pageForNode])

  const turnBack = useCallback(() => {
    const previous = previousNode.current
    if (previous) turnTo(previous, 'back')
    else callbacks.current.onBack()
  }, [turnTo])

  const bookPages = useMemo(() => pageIds.flatMap((id, index) => [
    <BookIllustrationPage key={`illustration-${id}`} node={story.nodes[id]} pageNumber={index * 2 + 1} />,
    <BookStoryPage key={id} story={story} node={story.nodes[id]} pageNumber={index * 2 + 2} onTurn={turnTo} onShelf={shelf} onPrevious={index > 0 ? turnBack : undefined} onRestart={() => turnTo(story.start, 'restart')} />,
  ]), [pageIds, story, turnTo, shelf, turnBack])

  return <main className={`reader-shell reader-${story.color}`}>
    <header className="reader-topbar">
      <button className="reader-brand" onClick={onCover} aria-label="Back to cover"><Brand /></button>
      <button className="quiet-button" onClick={onShelf}>All diaries <span>↗</span></button>
    </header>
    <div className="reader-layout">
      <aside className="reader-aside">
        <div className="reader-art-frame"><img src={story.image} alt={story.alt} /></div>
        <div className="reader-caption"><span className="caption-dot" /> {story.catName}’s diary</div>
        <div className="progress-wrap"><div className="progress-label"><span>YOUR LITTLE JOURNEY</span><span>{String(pathProgress).padStart(2, '0')} / 07</span></div><div className="progress-track"><span style={{ width: `${fillPercent}%` }} /></div><div className="progress-paws">{[1, 2, 3, 4, 5, 6, 7].map((step) => <span className={`${step <= pathProgress ? 'complete' : ''} ${step === pathProgress ? 'current' : ''}`} key={step}>{step === 7 ? '♡' : '✿'}</span>)}</div></div>
        <div className="aside-quote">“A little patience<br />can change everything.”</div>
      </aside>
      <div className="physical-book-wrap" aria-label={`${story.catName}’s interactive diary`}>
        <div ref={bookHostRef} className="physical-book">
          {bookPages}
        </div>
      </div>
    </div>
    <footer className="reader-footer"><span>{story.title.toUpperCase()}</span><span>take the path that feels right <b>♡</b></span></footer>
  </main>
}

export default App


