import { useState } from 'react';
import Icon from '@/components/ui/icon';

type Tab = 'search' | 'chat' | 'map' | 'settings';

const NAV: { id: Tab; label: string; icon: string }[] = [
  { id: 'search', label: 'Search', icon: 'Search' },
  { id: 'chat', label: 'AI Chat', icon: 'Sparkles' },
  { id: 'map', label: 'Maps', icon: 'MapPinned' },
  { id: 'settings', label: 'Settings', icon: 'Settings2' },
];

const SUGGESTIONS = [
  'Best coffee near me',
  'Explain quantum computing',
  'Pizza places open now',
  'Weather this weekend',
];

const RESULTS = [
  { tag: 'ai', title: 'Ping AI Overview', url: 'ping.ai/overview', text: 'A concise, synthesized answer generated from across the web — verified sources, no clutter, just the signal you searched for.' },
  { title: 'The complete guide — everything you need to know', url: 'docs.example.com › guide', text: 'In-depth article covering the topic with up-to-date references, examples and expert commentary curated by Ping.' },
  { title: 'Community discussion & top answers', url: 'forum.example.com › threads', text: 'Real opinions and ranked answers from people who actually solved this. Ping surfaces the most helpful first.' },
  { title: 'Official source — latest updates', url: 'official.example.org', text: 'Primary documentation and announcements, ranked highest for trust and freshness by the Ping relevance engine.' },
];

const IMG_A = 'https://cdn.ezst.app/projects/2a4024b4-3c9c-4446-815c-ba44cbb44618/files/27dc4fcc-acfd-4660-811f-660bc9a4dfb0.jpg';
const IMG_B = 'https://cdn.ezst.app/projects/2a4024b4-3c9c-4446-815c-ba44cbb44618/files/bcd46655-3216-4f33-84e0-d0f69903f76f.jpg';
const IMG_C = 'https://cdn.ezst.app/projects/2a4024b4-3c9c-4446-815c-ba44cbb44618/files/1e483a89-7692-4987-b4a6-bc91c4f0fd5e.jpg';

const IMAGES = [IMG_A, IMG_B, IMG_C, IMG_A, IMG_B, IMG_C];

const PLACES = [
  { name: 'Bluestone Coffee', type: 'Café · Coffee', dist: '0.2 mi', rating: '4.8', icon: 'Coffee' },
  { name: 'Greenway Market', type: 'Grocery · Organic', dist: '0.4 mi', rating: '4.6', icon: 'ShoppingBasket' },
  { name: 'Nori & Rice', type: 'Restaurant · Sushi', dist: '0.5 mi', rating: '4.9', icon: 'Utensils' },
  { name: 'Pulse Pharmacy', type: 'Pharmacy · 24h', dist: '0.7 mi', rating: '4.5', icon: 'Pill' },
];

const CHAT = [
  { role: 'ai', text: "Hey, I'm Ping. Ask me anything — I can search the live web, find places near you, or just think things through with you." },
  { role: 'user', text: 'Find a good vegetarian dinner spot nearby and tell me what to order.' },
  { role: 'ai', text: "Try Nori & Rice — 0.5 mi away, 4.9★. Their avocado-cucumber rolls and miso eggplant are crowd favorites. Want me to pin it on the map?" },
];

function PingLogo({ size = 40 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping-ripple" />
      <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping-ripple" style={{ animationDelay: '1.2s' }} />
      <span className="relative rounded-full bg-primary glow-ring" style={{ width: size * 0.45, height: size * 0.45 }} />
    </div>
  );
}

const Index = () => {
  const [tab, setTab] = useState<Tab>('search');
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [listening, setListening] = useState(false);

  const runSearch = (q?: string) => {
    if (q) setQuery(q);
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground grid-bg overflow-x-hidden">
      {/* ambient glows */}
      <div className="pointer-events-none fixed -top-40 -left-40 w-[34rem] h-[34rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-accent/10 blur-[120px]" />

      {/* Top bar */}
      <header className="relative z-20 flex items-center justify-between px-5 sm:px-8 py-5">
        <button onClick={() => { setTab('search'); setSearched(false); }} className="flex items-center gap-3 hover-scale">
          <PingLogo size={36} />
          <span className="font-display font-extrabold text-2xl tracking-tight">Ping</span>
          <span className="hidden sm:inline font-mono text-[10px] px-2 py-1 rounded-full border border-primary/30 text-primary">v0.1 · ai</span>
        </button>
        <nav className="glass rounded-full p-1.5 flex items-center gap-1 border border-border">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-sm font-medium transition-all ${
                tab === n.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={n.icon} size={16} />
              <span className="hidden md:inline">{n.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="relative z-10 px-5 sm:px-8 pb-24 max-w-6xl mx-auto">
        {/* SEARCH */}
        {tab === 'search' && (
          <section>
            {!searched ? (
              <div className="flex flex-col items-center text-center pt-16 sm:pt-24">
                <div className="animate-float-slow mb-8"><PingLogo size={96} /></div>
                <h1 className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight leading-none animate-fade-up">
                  Search at the <span className="text-gradient">speed of thought</span>
                </h1>
                <p className="mt-5 text-muted-foreground max-w-xl text-lg animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
                  Ask anything. Ping answers with AI, finds images, maps and places near you — instantly.
                </p>

                <div className="w-full max-w-2xl mt-10 animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
                  <SearchBar
                    query={query} setQuery={setQuery}
                    listening={listening} setListening={setListening}
                    onSubmit={() => runSearch()}
                  />
                  <div className="flex flex-wrap justify-center gap-2 mt-5">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} onClick={() => runSearch(s)}
                        className="glass border border-border rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-4">
                <SearchBar
                  query={query} setQuery={setQuery}
                  listening={listening} setListening={setListening}
                  onSubmit={() => runSearch()}
                />
                <p className="font-mono text-xs text-muted-foreground mt-4">About 4,920,000 results · 0.21s</p>

                {/* AI Overview */}
                <div className="glass glow-ring rounded-3xl p-6 mt-5 animate-fade-up">
                  <div className="flex items-center gap-2 mb-3 text-primary">
                    <Icon name="Sparkles" size={18} />
                    <span className="font-display font-semibold">AI Overview</span>
                  </div>
                  <p className="text-foreground/90 leading-relaxed">{RESULTS[0].text}</p>
                  <div className="flex gap-2 mt-4">
                    {['Sources', 'Follow-up', 'Save'].map((b) => (
                      <span key={b} className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">{b}</span>
                    ))}
                  </div>
                </div>

                {/* Images strip */}
                <div className="mt-6">
                  <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Icon name="Image" size={16} /> Images</h3>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {IMAGES.map((src, i) => (
                      <div key={i} className="shrink-0 w-40 h-28 rounded-2xl overflow-hidden border border-border animate-fade-up hover-scale" style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}>
                        <img src={src} alt="result" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Web results */}
                <div className="mt-6 space-y-5">
                  {RESULTS.slice(1).map((r, i) => (
                    <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 0.07}s`, opacity: 0 }}>
                      <p className="font-mono text-xs text-primary">{r.url}</p>
                      <h4 className="text-xl text-sky-300 hover:underline cursor-pointer mt-0.5">{r.title}</h4>
                      <p className="text-muted-foreground mt-1 leading-relaxed">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* AI CHAT */}
        {tab === 'chat' && (
          <section className="pt-8 max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <PingLogo size={44} />
              <div>
                <h2 className="font-display font-bold text-2xl">Ping AI</h2>
                <p className="text-sm text-muted-foreground">Personal · live web · always learning</p>
              </div>
            </div>
            <div className="space-y-4">
              {CHAT.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up`} style={{ animationDelay: `${i * 0.08}s`, opacity: 0 }}>
                  <div className={`max-w-[80%] rounded-3xl px-5 py-3.5 leading-relaxed ${
                    m.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-lg' : 'glass border border-border rounded-bl-lg'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 text-primary text-sm font-mono">
                <span className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" /> Ping is thinking
              </div>
            </div>
            <div className="mt-8 sticky bottom-6">
              <SearchBar query={query} setQuery={setQuery} listening={listening} setListening={setListening} onSubmit={() => {}} placeholder="Message Ping…" />
            </div>
          </section>
        )}

        {/* MAP */}
        {tab === 'map' && (
          <section className="pt-6">
            <h2 className="font-display font-bold text-3xl mb-1">Nearby</h2>
            <p className="text-muted-foreground mb-6">Groceries, restaurants & more around you</p>
            <div className="grid lg:grid-cols-3 gap-5">
              {/* fake map */}
              <div className="lg:col-span-2 relative h-[26rem] rounded-3xl overflow-hidden border border-border grid-bg glass">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                {/* radar */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative w-56 h-56">
                    <span className="absolute inset-0 rounded-full border border-primary/30" />
                    <span className="absolute inset-6 rounded-full border border-primary/20" />
                    <span className="absolute inset-16 rounded-full border border-primary/10" />
                    <div className="absolute inset-0 rounded-full animate-radar-spin"
                      style={{ background: 'conic-gradient(from 0deg, transparent 0deg, hsl(168 84% 52% / 0.25) 40deg, transparent 80deg)' }} />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary glow-ring" />
                  </div>
                </div>
                {/* pins */}
                {[{ t: '22%', l: '30%' }, { t: '60%', l: '68%' }, { t: '38%', l: '72%' }, { t: '70%', l: '34%' }].map((p, i) => (
                  <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ top: p.t, left: p.l }}>
                    <Icon name="MapPin" size={28} className="text-accent drop-shadow-[0_0_8px_hsl(265,80%,64%)]" />
                  </div>
                ))}
                <div className="absolute bottom-4 left-4 glass border border-border rounded-full px-4 py-2 text-sm flex items-center gap-2">
                  <Icon name="Navigation" size={14} className="text-primary" /> Your location · Downtown
                </div>
              </div>
              {/* list */}
              <div className="space-y-3">
                {PLACES.map((p, i) => (
                  <div key={i} className="glass border border-border rounded-2xl p-4 flex items-center gap-4 hover:border-primary/40 transition-all animate-fade-up" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
                    <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      <Icon name={p.icon} size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium truncate">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.type}</p>
                    </div>
                    <div className="ml-auto text-right shrink-0">
                      <p className="text-sm text-primary font-mono">{p.dist}</p>
                      <p className="text-xs text-amber-400 flex items-center gap-0.5 justify-end"><Icon name="Star" size={11} /> {p.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && (
          <section className="pt-6 max-w-2xl">
            <h2 className="font-display font-bold text-3xl mb-1">Settings</h2>
            <p className="text-muted-foreground mb-6">Privacy & personalization</p>

            <div className="glass border border-border rounded-3xl divide-y divide-border">
              {[
                { icon: 'History', title: 'Search history', desc: '128 searches stored on this device', action: 'Clear', danger: true },
                { icon: 'Sparkles', title: 'AI chat history', desc: 'Conversations used to personalize Ping', action: 'Clear', danger: true },
                { icon: 'MapPin', title: 'Location data', desc: 'Used for nearby places & maps', action: 'Reset', danger: true },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-4 p-5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground"><Icon name={s.icon} size={18} /></div>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <button className="ml-auto text-sm font-medium px-4 py-2 rounded-full bg-destructive/15 text-destructive hover:bg-destructive/25 transition-colors">
                    {s.action}
                  </button>
                </div>
              ))}
            </div>

            <div className="glass border border-border rounded-3xl mt-5 divide-y divide-border">
              {[
                { icon: 'Mic', title: 'Voice search', desc: 'Tap the mic to search by voice', on: true },
                { icon: 'UserCircle', title: 'Personalized results', desc: 'Tailor answers to you', on: true },
                { icon: 'ShieldCheck', title: 'Incognito mode', desc: 'Don\'t save this session', on: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-4 p-5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary"><Icon name={s.icon} size={18} /></div>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <Toggle defaultOn={s.on} />
                </div>
              ))}
            </div>
            <button className="w-full mt-5 glass border border-destructive/40 text-destructive rounded-2xl py-4 font-medium hover:bg-destructive/10 transition-colors">
              Delete all my data
            </button>
          </section>
        )}
      </main>
    </div>
  );
};

function SearchBar({ query, setQuery, listening, setListening, onSubmit, placeholder = 'Search anything, or ask Ping…' }: {
  query: string; setQuery: (v: string) => void; listening: boolean; setListening: (v: boolean) => void; onSubmit: () => void; placeholder?: string;
}) {
  return (
    <div className={`glass flex items-center gap-3 rounded-full pl-5 pr-2 py-2 border transition-all ${listening ? 'border-accent glow-ring' : 'border-border focus-within:border-primary/50'}`}>
      <Icon name="Search" size={20} className="text-muted-foreground shrink-0" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-base placeholder:text-muted-foreground/70 py-2"
      />
      <button
        onClick={() => setListening(!listening)}
        className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all ${listening ? 'bg-accent text-accent-foreground' : 'hover:bg-secondary text-muted-foreground'}`}
      >
        {listening && <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping-ripple" />}
        <Icon name={listening ? 'AudioLines' : 'Mic'} size={18} />
      </button>
      <button onClick={onSubmit} className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover-scale">
        <Icon name="ArrowUp" size={18} />
      </button>
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => setOn(!on)} className={`ml-auto w-12 h-7 rounded-full p-1 transition-colors ${on ? 'bg-primary' : 'bg-secondary'}`}>
      <span className={`block w-5 h-5 rounded-full bg-white transition-transform ${on ? 'translate-x-5' : ''}`} />
    </button>
  );
}

export default Index;