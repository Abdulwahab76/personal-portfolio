import {useEffect, useMemo, useState} from 'react';
import type {ProjectItem} from '../data/data';

export type ModalMode = 'demo' | 'source';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  mode: ModalMode;
  onModeChange: (mode: ModalMode) => void;
  onClose: () => void;
}

/* ---------- ClearLedger Interactive Demo ---------- */
interface LedgerEntry {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: number;
}

const INITIAL_LEDGER: LedgerEntry[] = [
  {id: 1, date: '2026-11-18', description: 'Neighborhood Groceries', category: 'Food', amount: 64.5},
  {id: 2, date: '2026-11-16', description: 'Municipal Transit Pass', category: 'Transit', amount: 48.0},
  {id: 3, date: '2026-11-14', description: 'Domain Renewal (abdulwahab.dev)', category: 'Software', amount: 14.0},
  {id: 4, date: '2026-11-11', description: 'Coffee Beans & Filter Paper', category: 'Food', amount: 19.75},
];

function ClearLedgerDemo() {
  const [entries, setEntries] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');

  const total = entries.reduce((sum, item) => sum + item.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseFloat(amount);
    if (!desc.trim() || Number.isNaN(parsed) || parsed <= 0) return;
    setEntries((prev) => [
      {
        id: Date.now(),
        date: '2026-11-25',
        description: desc.trim(),
        category,
        amount: parsed,
      },
      ...prev,
    ]);
    setDesc('');
    setAmount('');
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm border-b border-border pb-gutter-md">
        <div>
          <p className="font-label text-label-sm text-ink-muted">November 2026 Total</p>
          <p className="font-headline text-headline-lg text-ink tabular-nums">
            ${total.toFixed(2)}
          </p>
        </div>
        <span className="font-label text-label-sm text-ink-muted tabular-nums">
          {entries.length} transactions
        </span>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm">
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (e.g. Notebook)"
          aria-label="Expense description"
          className="sm:col-span-5 rounded border border-border bg-canvas text-ink font-body text-body-sm px-3 py-2 focus:border-primary focus:outline-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Expense category"
          className="sm:col-span-3 rounded border border-border bg-canvas text-ink font-body text-body-sm px-3 py-2 focus:border-primary focus:outline-none"
        >
          <option value="Food">Food</option>
          <option value="Transit">Transit</option>
          <option value="Software">Software</option>
          <option value="Office">Office</option>
        </select>
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount ($)"
          aria-label="Expense amount"
          className="sm:col-span-2 rounded border border-border bg-canvas text-ink font-body text-body-sm px-3 py-2 tabular-nums focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          className="sm:col-span-2 rounded bg-primary text-on-primary font-label text-label-md px-3 py-2 hover:bg-primary-hover transition-colors duration-state-change whitespace-nowrap cursor-pointer"
        >
          Add Row
        </button>
      </form>

      <div className="overflow-x-auto rounded-md border border-border" tabIndex={0}>
        <table className="w-full text-left border-collapse">
          <caption className="sr-only">November 2026 personal expenses</caption>
          <thead className="bg-muted border-b border-border">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-label text-label-sm text-ink-muted">
                Date
              </th>
              <th scope="col" className="px-4 py-2.5 font-label text-label-sm text-ink-muted">
                Description
              </th>
              <th scope="col" className="px-4 py-2.5 font-label text-label-sm text-ink-muted">
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-label text-label-sm text-ink-muted text-right"
              >
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td className="px-4 py-2.5 font-body text-body-sm text-ink-muted tabular-nums whitespace-nowrap">
                  {entry.date}
                </td>
                <td className="px-4 py-2.5 font-body text-body-sm text-ink">
                  {entry.description}
                </td>
                <td className="px-4 py-2.5 font-body text-body-sm text-ink-muted">
                  {entry.category}
                </td>
                <td className="px-4 py-2.5 font-body text-body-sm text-ink text-right tabular-nums whitespace-nowrap">
                  ${entry.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- FolioDocs Interactive Demo ---------- */
const DOCS_PAGES = [
  {
    id: 'tokens',
    title: 'Design Token Architecture',
    section: 'Foundations',
    summary: 'How semantic surface, border, and typography tokens map cleanly to Tailwind v4 CSS variables.',
    body: 'Prefer role-based token names such as surface-card and border-subtle rather than literal color names. This keeps dark-mode overrides and brand updates localized to a single theme stylesheet.',
  },
  {
    id: 'keyboard',
    title: 'Keyboard Navigation Patterns',
    section: 'Accessibility',
    summary: 'Checklist for focus rings, skip links, and roving tabindex inside data-heavy components.',
    body: 'Every interactive element must expose a clear :focus-visible outline with at least 3:1 contrast against adjacent surfaces. Avoid trapping focus unless inside an explicit modal dialog.',
  },
  {
    id: 'mdx',
    title: 'Static MDX Search Indexing',
    section: 'Performance',
    summary: 'Generating a 6 KB JSON search index at build time for instant client-side documentation lookup.',
    body: 'Instead of running a search server for 200 markdown files, pre-tokenize headings and excerpts during the static build step and filter synchronously in memory.',
  },
];

function FolioDocsDemo() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(DOCS_PAGES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOCS_PAGES;
    return DOCS_PAGES.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.section.toLowerCase().includes(q) ||
        doc.body.toLowerCase().includes(q)
    );
  }, [query]);

  const activeDoc = filtered.find((d) => d.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="flex flex-col gap-gutter-md">
      <div>
        <label htmlFor="foliodocs-search" className="sr-only">
          Search documentation
        </label>
        <input
          id="foliodocs-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search docs (e.g. tokens, keyboard, MDX)..."
          className="w-full rounded border border-border bg-canvas text-ink font-body text-body-sm px-3 py-2.5 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
        <div className="md:col-span-5 flex flex-col gap-1 border border-border rounded-md p-2 bg-muted">
          {filtered.length === 0 ? (
            <p className="p-3 font-body text-body-sm text-ink-muted">
              No matching documents.
            </p>
          ) : (
            filtered.map((doc) => {
              const isSelected = activeDoc?.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setSelectedId(doc.id)}
                  className={`text-left px-3 py-2 rounded transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-card text-primary border border-border'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-label text-label-sm opacity-80">{doc.section}</div>
                  <div className="font-title text-title-md">{doc.title}</div>
                </button>
              );
            })
          )}
        </div>

        <div className="md:col-span-7 rounded-md border border-border bg-card p-gutter-lg">
          {activeDoc ? (
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-primary">{activeDoc.section}</span>
              <h4 className="font-headline text-headline-md text-ink">
                {activeDoc.title}
              </h4>
              <p className="font-body text-body-sm text-ink font-semibold">
                {activeDoc.summary}
              </p>
              <p className="font-body text-body-sm text-ink-muted leading-relaxed">
                {activeDoc.body}
              </p>
            </div>
          ) : (
            <p className="font-body text-body-sm text-ink-muted">
              Try a different search term.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Skylight Weather Interactive Demo ---------- */
const WEATHER_CITIES = [
  {
    name: 'Lahore',
    tempC: 22,
    condition: 'Clear Sky',
    aqi: '42 · Good',
    humidity: '38%',
    wind: '9 km/h NW',
    hourly: [
      {time: '12:00', temp: '22°'},
      {time: '15:00', temp: '25°'},
      {time: '18:00', temp: '20°'},
      {time: '21:00', temp: '16°'},
    ],
  },
  {
    name: 'London',
    tempC: 11,
    condition: 'Light Overcast',
    aqi: '24 · Good',
    humidity: '72%',
    wind: '16 km/h W',
    hourly: [
      {time: '12:00', temp: '11°'},
      {time: '15:00', temp: '12°'},
      {time: '18:00', temp: '10°'},
      {time: '21:00', temp: '8°'},
    ],
  },
  {
    name: 'San Francisco',
    tempC: 16,
    condition: 'Coastal Breeze',
    aqi: '29 · Good',
    humidity: '64%',
    wind: '19 km/h WNW',
    hourly: [
      {time: '12:00', temp: '16°'},
      {time: '15:00', temp: '18°'},
      {time: '18:00', temp: '15°'},
      {time: '21:00', temp: '12°'},
    ],
  },
];

function SkylightWeatherDemo() {
  const [cityName, setCityName] = useState(WEATHER_CITIES[0].name);
  const city = WEATHER_CITIES.find((c) => c.name === cityName) ?? WEATHER_CITIES[0];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center gap-gutter-sm">
        {WEATHER_CITIES.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setCityName(item.name)}
            className={`px-3 py-1.5 rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              item.name === city.name
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-card text-ink border-border hover:border-primary'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rounded-md border border-border bg-card p-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-md">
          <div>
            <h4 className="font-headline text-headline-lg text-ink">{city.name}</h4>
            <p className="font-body text-body-md text-ink-muted">{city.condition}</p>
          </div>
          <span className="font-display text-display-lg text-primary tabular-nums">
            {city.tempC}°C
          </span>
        </div>

        <div className="grid grid-cols-3 gap-gutter-md border-t border-border pt-gutter-md">
          <div>
            <div className="font-label text-label-sm text-ink-muted">Air Quality</div>
            <div className="font-body text-body-md text-ink tabular-nums">{city.aqi}</div>
          </div>
          <div>
            <div className="font-label text-label-sm text-ink-muted">Humidity</div>
            <div className="font-body text-body-md text-ink tabular-nums">{city.humidity}</div>
          </div>
          <div>
            <div className="font-label text-label-sm text-ink-muted">Wind</div>
            <div className="font-body text-body-md text-ink tabular-nums">{city.wind}</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-gutter-sm border-t border-border pt-gutter-md">
          {city.hourly.map((slot) => (
            <div key={slot.time} className="rounded bg-muted p-3 text-center">
              <div className="font-label text-label-sm text-ink-muted tabular-nums">
                {slot.time}
              </div>
              <div className="font-title text-title-md text-ink tabular-nums mt-1">
                {slot.temp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- TokenCheck Interactive Demo ---------- */
function relativeLuminance(hex: string): number | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(fg: string, bg: string): number | null {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  if (l1 === null || l2 === null) return null;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function TokenCheckDemo() {
  const [fg, setFg] = useState('#103272');
  const [bg, setBg] = useState('#FAF8FF');

  const ratio = getContrastRatio(fg, bg);
  const passAA = ratio !== null && ratio >= 4.5;
  const passAAA = ratio !== null && ratio >= 7.0;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="tc-fg" className="font-label text-label-md text-ink">
            Foreground Hex
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={/^#[0-9a-fA-F]{6}$/.test(fg) ? fg : '#103272'}
              onChange={(e) => setFg(e.target.value.toUpperCase())}
              aria-label="Pick foreground color"
              className="h-10 w-12 rounded border border-border bg-canvas cursor-pointer"
            />
            <input
              id="tc-fg"
              type="text"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="flex-1 rounded border border-border bg-canvas px-3 py-2 font-mono text-body-sm text-ink"
            />
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="tc-bg" className="font-label text-label-md text-ink">
            Background Hex
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={/^#[0-9a-fA-F]{6}$/.test(bg) ? bg : '#FAF8FF'}
              onChange={(e) => setBg(e.target.value.toUpperCase())}
              aria-label="Pick background color"
              className="h-10 w-12 rounded border border-border bg-canvas cursor-pointer"
            />
            <input
              id="tc-bg"
              type="text"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="flex-1 rounded border border-border bg-canvas px-3 py-2 font-mono text-body-sm text-ink"
            />
          </div>
        </div>
      </div>

      <div
        className="rounded-md border border-border p-gutter-lg flex flex-col gap-gutter-sm"
        style={{
          backgroundColor: /^#[0-9a-fA-F]{6}$/.test(bg) ? bg : '#FAF8FF',
          color: /^#[0-9a-fA-F]{6}$/.test(fg) ? fg : '#103272',
        }}
      >
        <p className="font-headline text-headline-md">Sample Readable Heading</p>
        <p className="font-body text-body-md">
          Body prose tested against WCAG 2.2 AA (4.5:1) and AAA (7.0:1) contrast thresholds.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-gutter-md border-t border-border pt-gutter-md">
        <div>
          <div className="font-label text-label-sm text-ink-muted">Contrast Ratio</div>
          <div className="font-headline text-headline-md text-ink tabular-nums">
            {ratio ? `${ratio.toFixed(2)}:1` : 'Invalid'}
          </div>
        </div>
        <div>
          <div className="font-label text-label-sm text-ink-muted">WCAG AA (4.5:1)</div>
          <div className="font-label text-label-lg text-ink">
            {passAA ? 'Pass' : 'Fail'}
          </div>
        </div>
        <div>
          <div className="font-label text-label-sm text-ink-muted">WCAG AAA (7.0:1)</div>
          <div className="font-label text-label-lg text-ink">
            {passAAA ? 'Pass' : 'Fail'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Modal Wrapper ---------- */
export function ProjectDemoModal({
  project,
  mode,
  onModeChange,
  onClose,
}: ProjectDemoModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasInteractiveDemo = ['clearledger', 'foliodocs', 'skylight', 'tokencheck'].includes(
    project.id
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      style={{backgroundColor: 'var(--theme-scrim)'}}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-md border border-border bg-canvas shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-border bg-card">
          <div className="flex flex-col gap-1">
            <h3 id="project-modal-title" className="font-headline text-headline-md text-ink">
              {project.title}
            </h3>
            <p className="font-body text-body-sm text-ink-muted">
              {mode === 'demo' ? project.demoSubtitle : `Repository Overview · ${project.repoName}`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded border border-border text-ink-muted hover:text-ink hover:border-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Mode Switch */}
        <div className="px-gutter-lg pt-gutter-md flex items-center gap-gutter-sm border-b border-border bg-muted pb-gutter-md">
          <button
            type="button"
            onClick={() => onModeChange('demo')}
            className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              mode === 'demo'
                ? 'bg-primary text-on-primary'
                : 'bg-card text-ink-muted border border-border hover:text-ink'
            }`}
          >
            Interactive Demo
          </button>
          <button
            type="button"
            onClick={() => onModeChange('source')}
            className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              mode === 'source'
                ? 'bg-primary text-on-primary'
                : 'bg-card text-ink-muted border border-border hover:text-ink'
            }`}
          >
            Architecture &amp; Source Notes
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-gutter-lg">
          {mode === 'demo' && hasInteractiveDemo ? (
            <>
              {project.id === 'clearledger' && <ClearLedgerDemo />}
              {project.id === 'foliodocs' && <FolioDocsDemo />}
              {project.id === 'skylight' && <SkylightWeatherDemo />}
              {project.id === 'tokencheck' && <TokenCheckDemo />}
            </>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <div className="rounded-md border border-border bg-card p-gutter-md flex flex-col gap-gutter-sm">
                <div className="font-label text-label-sm text-ink-muted">
                  {project.yearRole}
                </div>
                <p className="font-body text-body-md text-ink-muted">
                  <strong className="text-ink font-semibold">Problem:</strong> {project.problem}
                </p>
                <p className="font-body text-body-md text-ink-muted">
                  <strong className="text-ink font-semibold">Approach:</strong> {project.approach}
                </p>
                <p className="font-body text-body-sm text-ink-muted">
                  <strong className="text-ink font-semibold">Outcome:</strong> {project.outcome}
                </p>
              </div>
              <pre className="overflow-x-auto rounded-md border border-border bg-muted p-gutter-md font-mono text-label-sm text-ink">
                <code>{`// ${project.repoName}
// Stack: ${project.tags.join(', ')}

git clone https://github.com/${project.repoName}.git
cd ${project.id}
npm install && npm run dev`}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
