import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Icon } from './icon';
import { CREDIT_URL, LANGS, LINKS, Lang, PROFILE, SOCIALS, Text, UI } from './profile';

/** Intro timeline: card rises in → flips by itself → its photo flies into the page. Tap/key skips. */
type Phase = 'front' | 'back' | 'leaving' | 'done';
type Theme = 'dark' | 'light';

const FLIP_AT = 1500; // ms: front is shown (monogram + loading line), then the card flips
const OPEN_AT = 3000; // ms: back is shown, then the site opens
const FADE_MS = 450; // fallback exit when the browser has no View Transitions

const BRAND: Record<string, string> = {
  portfolio: '#4f8cff',
  upwork: '#14a800',
  linkedin: '#0a66c2',
  github: '#24292f',
  mail: '#ea4335',
  phone: '#0ea5e9',
  whatsapp: '#25d366',
  instagram: '#e1306c',
};

function stored<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : null;
  } catch {
    return null;
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: ignore */
  }
}

@Component({
  selector: 'app-root',
  imports: [Icon, NgTemplateOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly profile = PROFILE;
  protected readonly links = LINKS;
  protected readonly socials = SOCIALS;
  protected readonly langs = LANGS;
  protected readonly ui = UI;
  protected readonly creditUrl = CREDIT_URL;
  protected readonly brand = (icon: string) => BRAND[icon] ?? '#4f8cff';

  // Language: saved choice → browser language → English
  protected readonly lang = signal<Lang>(
    stored<Lang>('ml-lang', ['en', 'fr', 'ar']) ??
      (['fr', 'ar'].find((l) => navigator.language?.toLowerCase().startsWith(l)) as Lang | undefined) ??
      'en',
  );
  protected readonly t = (text: Text) => text[this.lang()];

  // Theme: saved choice → dark
  protected readonly theme = signal<Theme>(stored<Theme>('ml-theme', ['dark', 'light']) ?? 'dark');

  protected readonly phase = signal<Phase>('front');
  protected readonly ready = computed(() => this.phase() === 'leaving' || this.phase() === 'done');
  protected readonly photoFailed = signal(false);
  /** true when the card photo morphs into the page photo (View Transitions) */
  protected morphing = false;
  private readonly timers: ReturnType<typeof setTimeout>[] = [];

  protected readonly langIndex = computed(() => LANGS.findIndex((l) => l.code === this.lang()));

  private readonly doc = inject(DOCUMENT);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor() {
    const doc = this.doc;

    effect(() => {
      const lang = this.lang();
      const root = doc.documentElement;
      root.lang = lang;
      root.dir = LANGS.find((l) => l.code === lang)!.dir;
      save('ml-lang', lang);
    });

    effect(() => this.applyTheme(this.theme()));

    inject(DestroyRef).onDestroy(() => this.clearTimers());

    afterNextRender(() => {
      // People who turn off animations skip straight to the links.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.phase.set('done');
        return;
      }
      this.timers.push(setTimeout(() => this.phase.set('back'), FLIP_AT));
      this.timers.push(setTimeout(() => this.open(), OPEN_AT));
      // any key skips the intro
      const onKey = () => this.open();
      doc.addEventListener('keydown', onKey, { once: true });
      this.removeKey = () => doc.removeEventListener('keydown', onKey);
    });
  }

  private removeKey = () => {};

  private clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers.length = 0;
  }

  /** Leave the intro: the card photo flies into the page photo, everything else cross-fades. */
  protected open() {
    const p = this.phase();
    if (p === 'leaving' || p === 'done') return;
    this.clearTimers();
    this.removeKey();

    const finish = () => {
      this.phase.set('done');
      this.cdr.detectChanges();
    };

    // The morph needs the back of the card (with the photo) facing us.
    if (this.doc.startViewTransition && p === 'back') {
      this.morphing = true;
      this.doc.documentElement.classList.add('vt-intro');
      const vt = this.doc.startViewTransition(finish);
      vt.finished.finally(() => this.doc.documentElement.classList.remove('vt-intro'));
      return;
    }

    // Fallback (or skipped from the front): card sinks and fades, page appears underneath.
    this.phase.set('leaving');
    this.timers.push(setTimeout(finish, FADE_MS));
  }

  private applyTheme(theme: Theme) {
    this.doc.documentElement.dataset['theme'] = theme;
    this.doc
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b0d12' : '#f5f6fa');
    save('ml-theme', theme);
  }

  /** Switch theme with a circle that grows out of the button (falls back to a plain switch). */
  protected toggleTheme(event: MouseEvent) {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const swap = () => {
      this.theme.set(next);
      this.applyTheme(next);
      this.cdr.detectChanges();
    };

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.doc.startViewTransition || reduced) {
      swap();
      return;
    }

    const r = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = this.doc.documentElement;
    root.classList.add('vt-theme');
    const vt = this.doc.startViewTransition(swap);
    vt.finished.finally(() => root.classList.remove('vt-theme'));
    vt.ready.then(() => {
      this.doc.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }
}
