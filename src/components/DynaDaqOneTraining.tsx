import { useEffect, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, CirclePlay, Keyboard, TriangleAlert } from 'lucide-react';
import {
  CLIP_SIZE,
  formatSeconds,
  lessonHash,
  lessonsFor,
  parseLessonHash,
  PLATFORM_LABELS,
  TRAINING_SECTIONS,
  TRAINING_VERSION,
  type Lesson,
  type LessonGuide,
  type Platform,
} from '../data/trainingLessons';
import { LESSON_DETAILS } from '../data/trainingDetails';
import { DemoVideo } from './DemoVideo';

const LIST_HASH = '#software-training';
const STORAGE_KEY = 'dynadaq-training-platform';
/** Sent by App after it changes the address without a page load. */
const NAVIGATE_EVENT = 'dynadaq:navigate';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f37421]';

function useHash() {
  return useSyncExternalStore(
    (onChange) => {
      const events = ['hashchange', 'popstate', NAVIGATE_EVENT];
      events.forEach((name) => window.addEventListener(name, onChange));
      return () => events.forEach((name) => window.removeEventListener(name, onChange));
    },
    () => window.location.hash,
  );
}

function initialPlatform(): Platform {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'windows' || saved === 'android') return saved;
  } catch {
    // Storage can be blocked; the device decides then.
  }
  return /Android/i.test(navigator.userAgent) ? 'android' : 'windows';
}

/** Kept while the site is open, so going back to the list shows the same open sections. */
let openSections: ReadonlySet<Lesson['section']> = new Set([TRAINING_SECTIONS[0]]);

function PlatformSwitch({ value, onChange }: { value: Platform; onChange: (platform: Platform) => void }) {
  return (
    <div role="group" aria-label="Platform" className="inline-flex shrink-0 rounded-lg border border-neutral-300 bg-white p-1">
      {(Object.keys(PLATFORM_LABELS) as Platform[]).map((platform) => (
        <button
          key={platform}
          type="button"
          aria-pressed={platform === value}
          onClick={() => onChange(platform)}
          className={`min-h-10 rounded-md px-4 text-sm font-semibold transition-colors cursor-pointer ${focusRing} ${
            platform === value
              ? 'bg-[#f37421]/10 text-[#b84a0b]'
              : 'text-neutral-600 hover:text-[#111315]'
          }`}
        >
          {PLATFORM_LABELS[platform]}
        </button>
      ))}
    </div>
  );
}

const SECTION_DESCRIPTIONS: Record<Lesson['section'], string> = {
  'Getting started': 'Learn where to prepare a measurement, view live data, and open recordings.',
  'Device setup': 'Choose a device to configure its sensors, channels, or recording settings.',
  Measure: 'Check incoming signals, inspect events, and save a recording.',
  Analyze: 'Select events in a recording and study their statistics, frequencies, or filtered signals.',
  'Map & GNSS': 'Connect a moment in a recording to a position along a route.',
  Export: 'Save the time range and channels you need for a spreadsheet or another tool.',
  Workflows: 'Follow a complete example to find a vibration frequency or measure an impact.',
  'Quick reference': 'Find keyboard commands by screen.',
};

function LessonLinks({ items, platform }: { items: Lesson[]; platform: Platform }) {
  return (
    <ul className="divide-y divide-neutral-100">
      {items.map((lesson) => {
        const clip = lesson.guides[platform]?.clip;
        const Icon = clip ? CirclePlay : Keyboard;
        const title = lesson.device ? lesson.title.slice(lesson.device.length + 2) : lesson.title;
        return (
          <li key={lesson.id}>
            <a
              href={lessonHash(platform, lesson.id)}
              className={`group flex min-h-14 items-start gap-3 rounded-lg px-3 py-3 hover:bg-[#f37421]/5 ${focusRing}`}
            >
              <Icon className="mt-0.5 size-5 shrink-0 text-[#f37421]" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-[#111315] group-hover:text-[#b84a0b]">{title}</span>
                <span className="block text-sm text-neutral-600">{lesson.goal}</span>
              </span>
              {clip && (
                <span className="shrink-0 text-sm text-neutral-500 tabular-nums">
                  {formatSeconds(clip.seconds)}
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function LessonList({ platform, onPlatform }: { platform: Platform; onPlatform: (platform: Platform) => void }) {
  const [open, setOpen] = useState(openSections);
  const lessons = lessonsFor(platform);

  const toggle = (section: Lesson['section']) => {
    const next = new Set(open);
    if (!next.delete(section)) next.add(section);
    openSections = next;
    setOpen(next);
  };

  return (
    <div className="space-y-6">
      <header className="max-w-3xl space-y-2">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-[#111315] sm:text-2xl lg:text-[28px]">
          DynaDAQ One E-Learning
        </h1>
        <p className="leading-relaxed text-neutral-700">
          Learn how to set up your devices, record live signals, analyze events, and export the data you need.
          Each video lesson includes written steps for your platform and a way to check your result.
        </p>
        <p className="leading-relaxed text-neutral-700">
          Choose Windows or Android below. If you're new to DynaDAQ One, start with Program tour.
          If you already have a recording, go to Analyze to learn how to select and inspect an event.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <div>
          <p className="font-semibold text-[#111315]">Choose your platform</p>
          <p className="mt-1 text-sm text-neutral-600">{lessons.length} lessons for {PLATFORM_LABELS[platform]}</p>
        </div>
        <PlatformSwitch value={platform} onChange={onPlatform} />
      </div>

      <div className="space-y-3">
        {TRAINING_SECTIONS.map((section) => {
          const items = lessons.filter((lesson) => lesson.section === section);
          if (items.length === 0) return null;
          const expanded = open.has(section);
          const panelId = `training-section-${TRAINING_SECTIONS.indexOf(section)}`;
          const devices = [...new Set(items.flatMap((lesson) => lesson.device ? [lesson.device] : []))];
          return (
            <div key={section} className="rounded-xl border border-neutral-200 bg-white">
              <h2>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => toggle(section)}
                  className={`flex w-full items-start gap-3 rounded-xl p-4 text-left cursor-pointer sm:px-5 ${focusRing}`}
                >
                  <ChevronDown
                    className={`mt-1 size-5 shrink-0 text-[#f37421] transition-transform ${expanded ? '' : '-rotate-90'}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-semibold text-[#111315]">{section}</span>
                    <span className="mt-1 block text-sm font-normal text-neutral-600">{SECTION_DESCRIPTIONS[section]}</span>
                  </span>
                  <span className="mt-1 shrink-0 text-sm font-normal text-neutral-500 tabular-nums">
                    {items.length} {items.length === 1 ? 'lesson' : 'lessons'}
                  </span>
                </button>
              </h2>
              <div id={panelId} hidden={!expanded} className="mx-4 space-y-4 border-t border-neutral-100 py-3 sm:mx-5">
                {devices.length > 0 ? (
                  devices.map((device) => (
                    <section key={device}>
                      <h3 className="px-3 pb-1 text-sm font-semibold text-neutral-700">{device}</h3>
                      <LessonLinks items={items.filter((lesson) => lesson.device === device)} platform={platform} />
                    </section>
                  ))
                ) : (
                  <LessonLinks items={items} platform={platform} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LessonPage({
  lesson,
  guide,
  platform,
  onPlatform,
}: {
  lesson: Lesson;
  guide: LessonGuide;
  platform: Platform;
  onPlatform: (platform: Platform) => void;
}) {
  const lessons = lessonsFor(platform);
  const index = lessons.indexOf(lesson);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const portrait = platform === 'android';
  const otherPlatforms = Object.keys(lesson.guides).length > 1;
  const details = LESSON_DETAILS[lesson.id];

  return (
    <article className="space-y-6">
      <a
        href={LIST_HASH}
        className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-[#b84a0b] ${focusRing}`}
      >
        <ArrowLeft className="size-4 text-[#f37421]" aria-hidden="true" />
        All lessons
      </a>

      <header className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm text-neutral-500 tabular-nums">
              {lesson.section} · {PLATFORM_LABELS[platform]}
              {guide.clip && ` · ${formatSeconds(guide.clip.seconds)}`}
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#111315] sm:text-4xl">{lesson.title}</h1>
          </div>
          {otherPlatforms && <PlatformSwitch value={platform} onChange={onPlatform} />}
        </div>
        {details?.about.map((text) => (
          <p key={text} className="max-w-3xl leading-relaxed text-neutral-700">
            {text}
          </p>
        ))}
      </header>

      {lesson.warning && (
        <div className="flex max-w-3xl gap-3 rounded-lg border border-[#f37421]/40 bg-[#FFF7F2] p-4">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-[#b84a0b]" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[#111315]">{lesson.warning}</p>
        </div>
      )}

      {guide.steps.length > 0 && (
        <section className="max-w-3xl space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#111315]">
            Steps on {PLATFORM_LABELS[platform]}
          </h2>
          <ol className="list-decimal space-y-2.5 pl-5 leading-relaxed text-neutral-700 marker:font-semibold marker:text-[#f37421]">
            {guide.steps.map((step) => (
              <li key={step} className="pl-1">{step}</li>
            ))}
          </ol>
        </section>
      )}

      <div className={portrait ? 'grid items-start gap-8 lg:grid-cols-[22rem_minmax(0,1fr)]' : 'space-y-8'}>
        {guide.clip && (
          <div className={portrait ? 'mx-auto w-full max-w-[22rem]' : ''}>
            <DemoVideo
              manual
              title={`${lesson.title} (${PLATFORM_LABELS[platform]})`}
              desktop={{ src: guide.clip.video, poster: guide.clip.poster, ...CLIP_SIZE[platform] }}
              caption={lesson.source}
            />
          </div>
        )}

        <div className="max-w-3xl space-y-7">
          {lesson.reference?.map((group) => (
            <section key={group.title} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#111315]">{group.title}</h2>
              {group.note && <p className="text-sm text-neutral-600">{group.note}</p>}
              <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
                {group.rows.map(([keys, action]) => (
                  <div key={keys} className="grid grid-cols-[8rem_minmax(0,1fr)] items-center gap-4 py-2.5">
                    <dt>
                      <kbd className="inline-block rounded-md border border-neutral-300 bg-neutral-50 px-2 py-1 font-sans text-sm font-semibold text-[#111315]">
                        {keys}
                      </kbd>
                    </dt>
                    <dd className="text-sm text-neutral-700">{action}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          {details?.check && (
            <section className="space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
              <h2 className="font-display text-lg font-semibold text-[#111315]">Check your result</h2>
              <p className="leading-relaxed text-neutral-700">{details.check}</p>
            </section>
          )}

          {details?.terms && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#111315]">What the terms mean</h2>
              <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
                {details.terms.map(([term, meaning]) => (
                  <div key={term} className="grid gap-1 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-sm font-semibold text-[#111315]">{term}</dt>
                    <dd className="text-sm leading-relaxed text-neutral-600">{meaning}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {lesson.notes && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#111315]">Good to know</h2>
              <div className="border-t border-neutral-200">
                {lesson.notes.map((note) => (
                  <details key={note.question} className="group border-b border-neutral-200">
                    <summary
                      className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 font-medium text-[#111315] [&::-webkit-details-marker]:hidden ${focusRing}`}
                    >
                      {note.question}
                      <ChevronDown
                        className="size-4 shrink-0 text-[#f37421] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-4 text-sm leading-relaxed text-neutral-600">{note.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <p className="text-sm text-neutral-500 tabular-nums">{guide.clip ? 'Video recorded with' : 'Applies to'} DynaDAQ One {lesson.version ?? TRAINING_VERSION}</p>
        </div>
      </div>

      <nav aria-label="Lessons" className="grid gap-3 border-t border-neutral-200 pt-6 sm:grid-cols-2">
        {previous && (
          <a
            href={lessonHash(platform, previous.id)}
            className={`flex min-h-14 items-center gap-3 rounded-lg border border-neutral-200 px-4 py-2 hover:border-[#f37421] ${focusRing}`}
          >
            <ArrowLeft className="size-4 shrink-0 text-[#f37421]" aria-hidden="true" />
            <span>
              <span className="block text-xs text-neutral-500">Previous</span>
              <span className="block text-sm font-semibold text-[#111315]">{previous.title}</span>
            </span>
          </a>
        )}
        {next && (
          <a
            href={lessonHash(platform, next.id)}
            className={`flex min-h-14 items-center justify-end gap-3 rounded-lg border border-neutral-200 px-4 py-2 text-right hover:border-[#f37421] sm:col-start-2 ${focusRing}`}
          >
            <span>
              <span className="block text-xs text-neutral-500">Next</span>
              <span className="block text-sm font-semibold text-[#111315]">{next.title}</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-[#f37421]" aria-hidden="true" />
          </a>
        )}
      </nav>
    </article>
  );
}

export function DynaDaqOneTraining() {
  const route = parseLessonHash(useHash());
  const [preferred, setPreferred] = useState<Platform>(initialPlatform);

  const lesson = route?.lesson;
  const wanted = route?.platform ?? preferred;
  // A lesson without steps for the wanted platform opens with the one it has.
  const platform: Platform =
    !lesson || lesson.guides[wanted] ? wanted : wanted === 'windows' ? 'android' : 'windows';
  const guide = lesson?.guides[platform];

  // A link that names a platform also sets it for the lesson list.
  const linked = route?.platform;
  useEffect(() => {
    if (linked) setPreferred(linked);
  }, [linked]);

  useEffect(() => {
    if (!lesson) return;
    openSections = new Set([...openSections, lesson.section]);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [lesson]);

  const choose = (next: Platform) => {
    setPreferred(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice then lasts until the page is closed.
    }
    if (lesson) {
      // Same lesson, other platform: Back still returns to the list.
      window.history.replaceState(window.history.state, '', lessonHash(next, lesson.id));
      window.dispatchEvent(new Event(NAVIGATE_EVENT));
    }
  };

  return lesson && guide ? (
    <LessonPage
      key={`${platform}-${lesson.id}`}
      lesson={lesson}
      guide={guide}
      platform={platform}
      onPlatform={choose}
    />
  ) : (
    <LessonList platform={preferred} onPlatform={choose} />
  );
}
