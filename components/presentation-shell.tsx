'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleEllipsis,
  Cloud,
  Download,
  Eye,
  FileUp,
  ImageOff,
  Languages,
  MessageSquareText,
  MoonStar,
  Search,
  SunMedium,
  TrendingUp,
} from 'lucide-react';
import { flushSync } from 'react-dom';
import featureSpaceUser from '../public/assets/feature-space-user.png';
import ml151 from '../public/assets/1.5.1.png';
import ml152 from '../public/assets/1.5.2.png';
import ml153 from '../public/assets/1.5.3.png';
import ml162 from '../public/assets/1.6.2.png';
import ml171 from '../public/assets/1.7.1.png';
import ml172 from '../public/assets/1.7.2.png';
import {
  deckTitle,
  navChapters,
  orderedSlideIds,
  slidesById,
  type NavStatus,
  type SlideRecord,
} from '../lib/presentation-data';

function statusDotClass(status: NavStatus) {
  if (status === 'done') return 'bg-green-500';
  if (status === 'missing-image') return 'bg-yellow-500';
  return 'bg-blue-500';
}

function SidebarSlide({
  slideId,
  pageIndex,
  activeSlideId,
  onSelect,
}: {
  slideId: string;
  pageIndex: number;
  activeSlideId: string;
  onSelect: (slideId: string) => void;
}) {
  const slide = slidesById[slideId];
  const isActive = slide.id === activeSlideId;

  return (
    <button
      type="button"
      data-slide-id={slide.id}
      onClick={() => onSelect(slide.id)}
      className={[
        'group flex items-center justify-between rounded-lg px-3 py-2',
        isActive
          ? 'border-l-2 border-primary bg-primary/20 text-primary'
          : 'cursor-pointer hover:bg-primary/10',
      ].join(' ')}
    >
      <div className="flex items-center gap-3">
        <span className={`rounded bg-background-dark px-1.5 py-0.5 text-[10px] ${isActive ? 'text-primary' : 'text-slate-400'}`}>
          第{pageIndex}页
        </span>
        <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium text-slate-300'}`}>{slide.title}</span>
      </div>
      <div className={`h-1.5 w-1.5 rounded-full ${statusDotClass(slide.status)}`}></div>
    </button>
  );
}

function SidebarSection({
  activeSlideId,
  onSelectSlide,
}: {
  activeSlideId: string;
  onSelectSlide: (slideId: string) => void;
}) {
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    if (!scrollArea) return;

    const activeButton = scrollArea.querySelector<HTMLElement>(`[data-slide-id="${activeSlideId}"]`);
    if (!activeButton) return;

    activeButton.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeSlideId]);

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-border-dark bg-surface-dark/50">
      <div className="flex flex-col gap-4 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-xl border border-border-dark bg-background-dark py-2 pr-4 pl-10 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="搜索幻灯片..."
            type="text"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-1.5 rounded-lg border border-green-800/50 bg-green-900/30 px-2 py-1 text-[11px] font-bold text-green-400">
            <CheckCircle className="h-3.5 w-3.5" />
            已完成
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-yellow-800/50 bg-yellow-900/30 px-2 py-1 text-[11px] font-bold text-yellow-400">
            <ImageOff className="h-3.5 w-3.5" />
            缺图
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-blue-800/50 bg-blue-900/30 px-2 py-1 text-[11px] font-bold text-blue-400">
            <CircleEllipsis className="h-3.5 w-3.5" />
            待确认
          </button>
        </div>
      </div>

      <div ref={scrollAreaRef} className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-2">
        {navChapters.map((chapter) => (
          <div key={chapter.id} className="mb-4">
            <div className={`flex items-center gap-2 px-2 py-2 ${chapter.collapsed ? 'text-slate-500 opacity-80' : 'text-slate-300'}`}>
              {chapter.collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span className="text-sm font-bold tracking-wide">{chapter.title}</span>
            </div>

            {chapter.sections ? (
              <div className="ml-3 space-y-1 border-l border-border-dark/70 pl-3">
                {chapter.sections.map((section) => (
                  <div key={section.id} className="space-y-1">
                    <div className={`flex items-center justify-between rounded-lg px-2 py-1.5 ${section.slideIds ? 'text-slate-300' : 'text-slate-500'}`}>
                      <div className="flex items-center gap-2">
                        {section.slideIds ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                        <span className="text-xs font-semibold">{section.title}</span>
                      </div>
                      {section.slideIds ? (
                        <span className="rounded bg-background-dark px-1.5 py-0.5 text-[10px] text-slate-400">
                          {section.slideIds.length} 页
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500">待开发</span>
                      )}
                    </div>

                    {section.slideIds ? (
                      <div className="ml-4 space-y-0.5">
                        {section.slideIds.map((slideId, idx) => (
                          <SidebarSlide
                            key={`${section.id}-${slideId}`}
                            slideId={slideId}
                            pageIndex={idx + 1}
                            activeSlideId={activeSlideId}
                            onSelect={onSelectSlide}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>

    </aside>
  );
}

function Header({
  activeSlideId,
  onSelectSlide,
}: {
  activeSlideId: string;
  onSelectSlide: (slideId: string) => void;
}) {
  const activeSlide = slidesById[activeSlideId];
  const activeIndex = orderedSlideIds.indexOf(activeSlideId);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', isLightTheme);
  }, [isLightTheme]);

  function handleExportPdf() {
    window.open('/print?autoprint=1', '_blank', 'noopener,noreferrer');
  }

  async function toggleTheme() {
    const viewTransitionDocument = document as Document & {
      startViewTransition?: (callback: () => void | Promise<void>) => {
        ready: Promise<void>;
        finished: Promise<void>;
        updateCallbackDone: Promise<void>;
        skipTransition: () => void;
      };
    };
    const nextTheme = !isLightTheme;
    const applyTheme = () => {
      flushSync(() => {
        setIsLightTheme(nextTheme);
      });
    };

    const supportsTransition =
      typeof document !== 'undefined' && typeof viewTransitionDocument.startViewTransition === 'function';
    if (!supportsTransition || !toggleRef.current) {
      applyTheme();
      return;
    }

    const rect = toggleRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = viewTransitionDocument.startViewTransition?.(() => {
      applyTheme();
    });

    if (!transition) {
      return;
    }

    await transition.ready;

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 650,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  }

  return (
    <header className="z-50 flex h-14 shrink-0 items-center justify-between border-b border-border-dark bg-surface-dark px-4">
      <div className="flex items-center gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[color:var(--text-soft)]">演示视图</p>
          <h1 className="truncate text-lg font-bold tracking-tight text-[color:var(--text-strong)]">{deckTitle}</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-xl bg-background-dark px-3 py-2 text-xs font-bold text-[color:var(--text-strong)] transition-all hover:bg-border-dark">
          <Eye className="h-4 w-4" />
          预览
        </button>
        <div className="mr-2 flex items-center rounded-lg bg-background-dark p-1">
          <button
            className="rounded p-1 text-[color:var(--text-muted)] shadow-sm transition-all hover:bg-surface-dark disabled:cursor-not-allowed disabled:opacity-35"
            onClick={() => activeIndex > 0 && onSelectSlide(orderedSlideIds[activeIndex - 1])}
            disabled={activeIndex <= 0}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="px-3 text-xs font-semibold text-[color:var(--text-muted)]">{activeSlide.currentPage}</span>
          <button
            className="rounded p-1 text-[color:var(--text-muted)] shadow-sm transition-all hover:bg-surface-dark disabled:cursor-not-allowed disabled:opacity-35"
            onClick={() => activeIndex < orderedSlideIds.length - 1 && onSelectSlide(orderedSlideIds[activeIndex + 1])}
            disabled={activeIndex >= orderedSlideIds.length - 1}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <button
          className="rounded-xl border border-border-dark p-2 text-[color:var(--text-muted)] transition-colors hover:bg-surface-dark"
          aria-label="导入 Markdown"
          title="导入 Markdown"
          type="button"
        >
          <FileUp className="h-5 w-5" />
        </button>
        <a
          className="rounded-xl border border-border-dark p-2 text-[color:var(--text-muted)] transition-colors hover:bg-surface-dark"
          aria-label="导出 Markdown"
          title="导出 Markdown"
          href="/api/export/markdown"
        >
          <MessageSquareText className="h-5 w-5" />
        </a>
        <button
          className="rounded-xl border border-border-dark p-2 text-[color:var(--text-muted)] transition-colors hover:bg-surface-dark"
          aria-label="导出 PDF"
          title="导出 PDF"
          type="button"
          onClick={handleExportPdf}
        >
          <Download className="h-5 w-5" />
        </button>
        <button
          ref={toggleRef}
          onClick={() => void toggleTheme()}
          className="rounded-xl border border-border-dark p-2 text-[color:var(--text-muted)] transition-colors hover:bg-surface-dark"
          aria-label="切换主题"
        >
          {isLightTheme ? <MoonStar className="h-5 w-5" /> : <SunMedium className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}

export function SlideCanvas({
  slide,
  className = '',
}: {
  slide: SlideRecord;
  className?: string;
}) {
  return (
    <div className={`group relative flex flex-1 flex-col overflow-hidden border border-border-dark bg-[var(--slide-bg)] ${className}`}>
      <div className="flex flex-1 flex-col p-10">
        <SlideLayoutRenderer slide={slide} />
      </div>

      <div className="flex h-16 items-center justify-between border-t border-border-dark/30 px-12 text-[10px] font-bold uppercase tracking-widest text-[color:var(--text-soft)]">
        <span>© 2024 AI PRESENTATION ENGINE</span>
        <div className="flex gap-4">
          <span>CONFIDENTIAL</span>
          <span>{slide.footerPage}</span>
        </div>
      </div>
    </div>
  );
}

function MainCanvas({ activeSlideId }: { activeSlideId: string }) {
  const slide = slidesById[activeSlideId];

  return (
    <section className="no-scrollbar flex flex-1 flex-col overflow-y-auto bg-background-dark px-4 py-4">
      <div className="flex w-full flex-1 flex-col gap-4">
        <SlideCanvas slide={slide} className="rounded-xl shadow-2xl" />
      </div>
    </section>
  );
}

function SlideTitle({ slide }: { slide: SlideRecord }) {
  const subtitleClass =
    slide.code === '1.9.1'
      ? 'max-w-4xl text-2xl font-semibold text-[color:var(--slide-body)]'
      : slide.code === '1.5.1'
        ? 'max-w-4xl text-3xl font-black text-amber-300'
        : 'max-w-4xl text-xl font-medium text-[color:var(--slide-body)]';
  return (
    <div className="space-y-3">
      <h2 className="text-4xl leading-tight font-black tracking-tight text-[color:var(--text-strong)]">{slide.slideTitle}</h2>
      {slide.subtitle ? <p className={subtitleClass}>{slide.subtitle}</p> : null}
    </div>
  );
}

function PredictionBarsVisual() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-orange-400/25 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-rose-500/10 p-6">
      <div className="text-sm font-bold tracking-wider text-orange-200">预测示意</div>
      <div className="mt-2 text-base font-medium text-[color:var(--slide-body)]">输入: 白日依山 -&gt; ?</div>
      <div className="mt-6 space-y-4">
        <BarRow label="尽" value="99%" widthClass="w-[99%]" tone="from-emerald-400 to-lime-300" />
        <BarRow label="河" value="0.8%" widthClass="w-[12%]" tone="from-sky-400 to-cyan-300" />
        <BarRow label="海" value="0.01%" widthClass="w-[8%]" tone="from-violet-400 to-fuchsia-300" />
      </div>
      <div className="mt-5 text-sm leading-7 text-[color:var(--slide-body)]">模型每一步都在做同样的事: 计算候选 token 概率并选择最高项，然后进入下一轮预测。</div>

      <div className="mt-5 rounded-xl border border-border-dark/80 bg-black/20 p-4">
        <div className="text-sm font-bold tracking-wider text-[color:var(--slide-body)]">连续生成过程（上一步输出会并入下一步输入）</div>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
          <StepChip input="白日依山" output="尽" delayClass="delay-0" />
          <span className="text-primary/90">→</span>
          <StepChip input="白日依山尽" output="，" delayClass="delay-150" />
          <span className="text-primary/90">→</span>
          <StepChip input="白日依山尽，" output="黄" delayClass="delay-300" />
        </div>
      </div>
    </div>
  );
}

function StepChip({
  input,
  output,
  delayClass,
}: {
  input: string;
  output: string;
  delayClass: string;
}) {
  return (
    <div className={`rounded-lg border border-border-dark bg-[var(--slide-surface)] px-3 py-2 ${delayClass} animate-[pulse_2.8s_ease-in-out_infinite]`}>
      <div className="text-xs leading-5 text-[color:var(--slide-body)]">输入</div>
      <div className="truncate text-sm font-semibold text-[color:var(--text-strong)]">{input}</div>
      <div className="mt-1 text-xs leading-5 text-[color:var(--slide-body)]">输出</div>
      <div className="text-sm font-bold text-primary">{output}</div>
    </div>
  );
}

function BarRow({
  label,
  value,
  widthClass,
  tone,
}: {
  label: string;
  value: string;
  widthClass: string;
  tone: string;
}) {
  return (
    <div className="grid grid-cols-[44px_1fr_56px] items-center gap-3">
      <span className="text-base font-bold text-[color:var(--text-strong)]">{label}</span>
      <div className="h-3 overflow-hidden rounded-full bg-black/20">
        <div className={`h-full ${widthClass} animate-[pulse_3s_ease-in-out_infinite] bg-gradient-to-r ${tone}`}></div>
      </div>
      <span className="text-right text-sm font-bold text-[color:var(--slide-body)]">{value}</span>
    </div>
  );
}

function TokenFlowVisual() {
  return (
    <div className="grid h-full grid-cols-3 gap-4">
      {[
        { title: 'Token', desc: '把句子拆成可处理单元', sample: '动 / 手 / 用 / AI' },
        { title: '向量', desc: '每个 token 映射成多维数值', sample: '[0.2, 0.9, ...]' },
        {
          title: '矩阵',
          desc: '把多个向量堆叠成输入矩阵',
          sample: '动: [0.2, 0.9, ...]\n手: [0.1, -0.3, ...]\n用: [0.6, 0.4, ...]\nAI: [0.8, -0.2, ...]',
        },
      ].map((item, index) => (
        <div key={item.title} className="relative rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
          <div className="text-base font-black text-[color:var(--text-strong)]">{item.title}</div>
          <div className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">{item.desc}</div>
          <div className="mt-4 whitespace-pre-line rounded-xl bg-[color:var(--slide-card)] px-3 py-2 font-mono text-sm leading-7 text-[color:var(--text-strong)]">{item.sample}</div>
          {index < 2 ? (
            <div className="pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 text-primary">→</div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function SentenceMatrixVisual() {
  return (
    <div className="grid h-full grid-rows-[auto_auto_1fr] gap-4 rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="text-base font-black text-[color:var(--text-strong)]">示例句子：动手用 AI</div>
      <div className="grid grid-cols-4 gap-2">
        {['动', '手', '用', 'AI'].map((token, idx) => (
          <div key={token} className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-center">
            <div className="text-xs text-[color:var(--slide-body)]">Token {idx + 1}</div>
            <div className="mt-1 text-lg font-black text-primary">{token}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-sm font-bold text-[color:var(--slide-body)]">矩阵结构（示意）</div>
        <div className="mt-2 overflow-hidden rounded-lg border border-border-dark bg-black/15 p-3 font-mono text-sm leading-8 text-[color:var(--slide-body)]">
          动: [0.2, 0.9, 0.8, ...]
          <br />
          手: [0.1, -0.3, 0.6, ...]
          <br />
          用: [0.6, 0.4, -0.2, ...]
          <br />
          AI: [0.8, -0.2, 0.7, ...]
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-black/15 px-3 py-2 text-[color:var(--slide-body)]">
            多个 Token 对应多个向量数组
          </div>
          <div className="rounded-lg bg-black/15 px-3 py-2 text-[color:var(--slide-body)]">
            数组长度由模型维度决定（示意省略）
          </div>
        </div>
      </div>
    </div>
  );
}

function BarcodeVsRadarVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-4">
      <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4">
        <div className="text-lg font-black text-rose-200">左侧：编号条形码</div>
        <div className="mt-3 space-y-2 text-base text-[color:var(--slide-body)]">
          <p>猫 = 1</p>
          <p>狗 = 2</p>
          <p>汽车 = 3</p>
        </div>
        <div className="mt-4 space-y-2">
          {[24, 18, 30].map((w, i) => (
            <div key={w + i} className="h-4 rounded bg-black/20">
              <div className="h-full rounded bg-rose-300/80" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[color:var(--slide-body)]">只会“标识”，不会“理解关系”。</p>
      </div>
      <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4">
        <div className="text-lg font-black text-emerald-200">右侧：特征画像（向量）</div>
        <div className="mt-3 rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
          <svg viewBox="0 0 320 210" className="h-48 w-full">
            <polygon points="140,18 245,80 205,158 75,158 35,80" fill="none" stroke="#334155" strokeWidth="1.2" />
            <polygon points="140,44 220,88 192,143 88,143 60,88" fill="none" stroke="#334155" strokeWidth="1.2" />
            <polygon points="140,68 198,96 180,130 100,130 82,96" fill="none" stroke="#334155" strokeWidth="1.2" />
            <polyline points="140,38 212,90 185,145 92,136 72,86 140,38" fill="rgba(34,197,94,0.22)" stroke="#22c55e" strokeWidth="2.2" />
            <text x="118" y="16" fill="#f8fafc" fontSize="16" fontWeight="700">驯化程度</text>
            <text x="245" y="88" fill="#f8fafc" fontSize="16" fontWeight="700">颜色</text>
            <text x="216" y="186" fill="#f8fafc" fontSize="16" fontWeight="700">体型</text>
            <text x="44" y="186" fill="#f8fafc" fontSize="16" fontWeight="700">速度</text>
            <text x="4" y="88" fill="#f8fafc" fontSize="16" fontWeight="700">物种类别</text>
          </svg>
        </div>
        <p className="mt-3 text-sm leading-6 text-[color:var(--slide-body)]">用“一组数字”描述多个特征，关系才能被计算。</p>
        <div className="mt-2 rounded-lg border border-border-dark bg-black/15 px-3 py-2 font-mono text-sm leading-7 text-[color:var(--slide-body)]">
          狗: [驯化0.9, 颜色0.4, 体型0.2, 速度0.6, 物种0.8]
        </div>
      </div>
    </div>
  );
}

function LanguageRadarVisual() {
  return (
    <div className="h-full rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5">
      <div className="text-lg font-black text-emerald-200">特征向量示意（雷达图）</div>
      <div className="mt-3 rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <svg viewBox="0 0 360 240" className="h-56 w-full">
          <polygon points="180,24 300,95 254,198 106,198 60,95" fill="none" stroke="#334155" strokeWidth="1.4" />
          <polygon points="180,56 272,108 236,184 124,184 88,108" fill="none" stroke="#334155" strokeWidth="1.4" />
          <polygon points="180,84 248,121 222,170 138,170 112,121" fill="none" stroke="#334155" strokeWidth="1.4" />
          <polyline points="180,48 270,108 236,183 126,176 102,104 180,48" fill="rgba(34,197,94,0.22)" stroke="#22c55e" strokeWidth="2.4" />
          <text x="156" y="18" fill="#f8fafc" fontSize="18" fontWeight="700">驯化程度</text>
          <text x="303" y="100" fill="#f8fafc" fontSize="18" fontWeight="700">颜色</text>
          <text x="262" y="214" fill="#f8fafc" fontSize="18" fontWeight="700">体型</text>
          <text x="78" y="214" fill="#f8fafc" fontSize="18" fontWeight="700">速度</text>
          <text x="2" y="102" fill="#f8fafc" fontSize="18" fontWeight="700">物种类别</text>
        </svg>
      </div>
      <div className="mt-3 rounded-lg border border-border-dark bg-black/15 px-4 py-3 font-mono text-base leading-8 text-[color:var(--slide-body)]">
        狗: [驯化0.9, 颜色0.4, 体型0.2, 速度0.6, 物种0.8]
      </div>
    </div>
  );
}

function FeatureSpaceVisual() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border-dark bg-[var(--slide-surface)]">
      <img
        src={featureSpaceUser.src}
        alt="三维特征坐标系"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function SemanticDistanceVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <svg viewBox="0 0 560 360" className="h-full w-full">
        <line x1="70" y1="294" x2="516" y2="294" stroke="#64748b" strokeWidth="2" />
        <line x1="70" y1="294" x2="70" y2="50" stroke="#64748b" strokeWidth="2" />
        <line x1="70" y1="294" x2="206" y2="110" stroke="#64748b" strokeWidth="2" />

        <Point x={324} y={110} label="🐶 狗" color="#22c55e" />
        <Point x={356} y={236} label="🐺 狼" color="#38bdf8" />
        <Point x={170} y={156} label="🐱 猫" color="#f97316" />

        <line x1="324" y1="110" x2="356" y2="236" stroke="#84cc16" strokeWidth="2.4" strokeDasharray="8 6" />
        <line x1="324" y1="110" x2="170" y2="156" stroke="#fb7185" strokeWidth="2.4" strokeDasharray="8 6" />

        <rect x="350" y="150" width="188" height="32" rx="8" fill="rgba(132,204,22,0.18)" stroke="#84cc16" />
        <text x="360" y="171" fill="#ecfccb" fontSize="14">狗 ↔ 狼：Z轴（犬科）更接近</text>
        <rect x="188" y="188" width="188" height="32" rx="8" fill="rgba(251,113,133,0.16)" stroke="#fb7185" />
        <text x="198" y="209" fill="#ffe4e6" fontSize="14">狗 ↔ 猫：Y轴（宠物）也接近</text>
      </svg>
    </div>
  );
}

function HighDimVisual() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-5">
      <div className="text-lg font-black text-[color:var(--text-strong)]">从教学类比到真实模型</div>
      <div className="mt-3 grid grid-cols-[0.9fr_1.6fr] gap-3">
        <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-4">
          <div className="text-sm font-black tracking-[0.16em] text-sky-300">教学类比</div>
          <div className="mt-3 text-3xl font-black text-[color:var(--text-strong)]">3维</div>
          <div className="mt-2 text-base leading-7 text-[color:var(--slide-body)]">只是帮助理解“向量”和“坐标系”是什么。</div>
        </div>
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
          <div className="text-sm font-black tracking-[0.16em] text-emerald-300">真实模型</div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              ['4096维', '很多开源模型常见量级'],
              ['8192维+', '更细致的语义表达'],
              ['12288维', 'GPT-3 量级常见示意'],
            ].map(([dim, desc]) => (
              <div key={dim} className="rounded-lg border border-border-dark bg-black/15 px-3 py-3 text-center">
                <div className="text-2xl font-black text-primary">{dim}</div>
                <div className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-border-dark bg-black/25 p-4 font-mono text-sm leading-8 text-[color:var(--slide-body)]">
        Token 向量示意： [23.12, 0.0012, 988.47, -0.56, 3.14, 75.8, 0.0009, ...]
      </div>
      <div className="mt-4 text-base leading-8 text-[color:var(--slide-body)]">
        维度越高，模型就越有机会把语义里的细微差别编码进去；但也意味着更大的矩阵、更高的显存占用和更重的计算成本。
      </div>
    </div>
  );
}

function MatrixGridVisual() {
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);
  const rows = ['动', '手', '用', 'AI'];
  return (
    <div className="grid h-full grid-cols-[0.28fr_1fr] gap-4 rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="overflow-hidden rounded-xl border border-border-dark bg-[color:var(--slide-card)]">
        <div className="h-10 border-b border-border-dark px-3 py-2 text-sm font-bold text-[color:var(--slide-body)]">Token</div>
        {rows.map((r) => (
          <div
            key={r}
            className="flex h-14 items-center justify-center border-b border-border-dark bg-black/15 px-3 text-5xl font-black text-primary last:border-b-0"
          >
            {r}
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10">
        <div className="h-10 border-b border-border-dark px-3 py-2 text-sm font-bold text-[color:var(--slide-body)]">4 行 x 4096 列（示意）</div>
        <div className="overflow-hidden">
          {rows.map((token, rIdx) => (
            <div key={`r-${token}`} className="grid h-14 grid-cols-[repeat(10,minmax(0,1fr))_50px_80px] border-b border-border-dark text-[10px] last:border-b-0">
              {cols.map((c) => (
                <div
                  key={`${token}-${c}`}
                  className="flex items-center justify-center border-r border-border-dark px-1 py-1 text-center text-[color:var(--slide-body)]"
                >
                  {((rIdx + 1) * c * 0.13 - 0.78).toFixed(2)}
                </div>
              ))}
              <div className="flex items-center justify-center border-r border-border-dark px-1 py-1 text-center text-[color:var(--slide-body)]">...</div>
              <div className="flex items-center justify-center px-1 py-1 text-center font-mono text-[color:var(--slide-body)]">
                {(0.31 - rIdx * 0.12).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VectorMagicVisual() {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border-dark bg-[var(--slide-surface)] px-10 py-8">
      <div className="text-center text-5xl font-black leading-tight text-[color:var(--text-strong)]">
        King - Man + Woman ≈ {revealed ? 'Queen' : '❓'}
      </div>
      <div className="mt-6 text-center text-2xl font-semibold text-[color:var(--slide-body)]">
        {revealed ? '揭晓：语义关系可以通过向量加减被“算”出来。' : '先猜一猜：答案会落在哪个词附近？'}
      </div>
      <button
        type="button"
        onClick={() => setRevealed((v) => !v)}
        className="mt-8 rounded-xl border border-primary/60 bg-primary/15 px-6 py-3 text-lg font-bold text-primary transition hover:bg-primary/25"
      >
        {revealed ? '重置悬念' : '点击揭晓'}
      </button>
    </div>
  );
}

function TokenIdFlowVisual() {
  return (
    <div className="grid h-full grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3 rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-base font-black text-[color:var(--text-strong)]">客户端输入</div>
        <div className="mt-3 text-xl font-semibold text-[color:var(--slide-body)]">我爱 AI</div>
      </div>
      <div className="text-2xl font-black text-primary">→</div>
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-base font-black text-[color:var(--text-strong)]">发送 Token ID</div>
        <div className="mt-3 text-xl font-mono font-bold text-primary">[105, 2033, 998]</div>
      </div>
      <div className="text-2xl font-black text-primary">→</div>
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-base font-black text-[color:var(--text-strong)]">云端 Embedding 查表</div>
        <div className="mt-3 space-y-1 font-mono text-sm text-[color:var(--slide-body)]">
          <div>105 → [0.12, -0.45, ..., 0.31]</div>
          <div>2033 → [0.77, 0.33, ..., -0.05]</div>
          <div>998 → [0.99, -0.01, ..., 0.88]</div>
        </div>
      </div>
    </div>
  );
}

function DistributionHypothesisVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <svg viewBox="0 0 740 420" className="h-full w-full">
        <defs>
          <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="#22c55e" />
          </marker>
          <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="#38bdf8" />
          </marker>
          <marker id="arrowOrange" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="#f97316" />
          </marker>
        </defs>

        <text x="24" y="42" fill="#e5e7eb" fontSize="24" fontWeight="800">
          分布假说：相同上下文会把词向量拉到一起
        </text>

        <circle cx="160" cy="220" r="48" fill="rgba(34,197,94,0.2)" stroke="#22c55e" strokeWidth="3" />
        <text x="126" y="230" fill="#dcfce7" fontSize="34" fontWeight="900">
          苹果
        </text>

        <circle cx="300" cy="210" r="48" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="3" />
        <text x="266" y="220" fill="#e0f2fe" fontSize="34" fontWeight="900">
          香蕉
        </text>

        <circle cx="620" cy="242" r="54" fill="rgba(249,115,22,0.2)" stroke="#f97316" strokeWidth="3" />
        <text x="576" y="252" fill="#ffedd5" fontSize="34" fontWeight="900">
          扳手
        </text>

        <rect x="220" y="88" width="84" height="40" rx="10" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" />
        <text x="244" y="114" fill="#f1f5f9" fontSize="22" fontWeight="700">
          超市
        </text>
        <rect x="330" y="92" width="60" height="40" rx="10" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" />
        <text x="349" y="118" fill="#f1f5f9" fontSize="22" fontWeight="700">
          买
        </text>
        <rect x="410" y="92" width="60" height="40" rx="10" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" />
        <text x="429" y="118" fill="#f1f5f9" fontSize="22" fontWeight="700">
          吃
        </text>

        <rect x="500" y="318" width="72" height="40" rx="10" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" />
        <text x="516" y="344" fill="#f1f5f9" fontSize="22" fontWeight="700">
          修理
        </text>
        <rect x="590" y="320" width="72" height="40" rx="10" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" />
        <text x="606" y="346" fill="#f1f5f9" fontSize="22" fontWeight="700">
          螺丝
        </text>

        <line x1="258" y1="132" x2="182" y2="178" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrowGreen)" />
        <line x1="360" y1="132" x2="188" y2="192" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrowGreen)" />
        <line x1="438" y1="132" x2="198" y2="204" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrowGreen)" />

        <line x1="258" y1="132" x2="286" y2="162" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowBlue)" />
        <line x1="360" y1="132" x2="304" y2="162" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowBlue)" />
        <line x1="438" y1="132" x2="322" y2="170" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowBlue)" />

        <line x1="536" y1="318" x2="598" y2="288" stroke="#f97316" strokeWidth="3" markerEnd="url(#arrowOrange)" />
        <line x1="626" y1="320" x2="624" y2="294" stroke="#f97316" strokeWidth="3" markerEnd="url(#arrowOrange)" />

        <path d="M210 246 C238 270, 274 270, 318 242" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="7 7" />
        <text x="208" y="286" fill="#86efac" fontSize="22" fontWeight="700">
          上下文重合 → 向量靠近
        </text>

        <path d="M346 230 C430 206, 520 206, 560 226" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="7 7" />
        <text x="430" y="198" fill="#fdba74" fontSize="20" fontWeight="700">
          上下文不同 → 向量远离
        </text>
      </svg>
    </div>
  );
}

function RegressionFitVisual() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-2">
      <img src={ml151.src} alt="1.5.1 线性回归示意图" className="h-full w-full rounded-xl object-contain" />
    </div>
  );
}

function FitIterationsVisual() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-2">
      <img src={ml152.src} alt="1.5.2 拟合迭代示意图" className="h-full w-full rounded-xl object-contain" />
    </div>
  );
}

function GradientValleyVisual() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-2">
      <img src={ml153.src} alt="1.5.3 梯度下降下山之路示意图" className="h-full w-full rounded-xl object-contain" />
    </div>
  );
}

function VectorTransformVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="rounded-xl border border-border-dark bg-black/20 p-4">
        <div className="text-base font-bold text-[color:var(--slide-body)]">单特征时</div>
        <div className="mt-3 text-center font-serif text-3xl text-[color:var(--text-strong)]">
          <span className="italic">y</span> = <span className="italic">ax</span> + <span className="italic">b</span>
        </div>
      </div>
      <div className="my-3 text-center text-3xl font-black text-primary">↓ 多特征展开</div>
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-center font-serif text-3xl leading-[1.9] text-[color:var(--text-strong)]">
          <span className="italic">y</span> = <span className="italic">w</span>
          <sub>1</sub>
          <span className="italic">x</span>
          <sub>1</sub> + <span className="italic">w</span>
          <sub>2</sub>
          <span className="italic">x</span>
          <sub>2</sub> + <span className="italic">w</span>
          <sub>3</sub>
          <span className="italic">x</span>
          <sub>3</sub> + … + <span className="italic">w</span>
          <sub>100</sub>
          <span className="italic">x</span>
          <sub>100</sub> + <span className="italic">b</span>
        </div>
      </div>
      <div className="my-3 text-center text-3xl font-black text-primary">↓ 一般简化成</div>
      <div className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-center font-serif text-4xl font-black text-primary">
        <span className="italic">y</span> = <span className="italic">W</span> · <span className="italic">X</span> + <span className="italic">b</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-sky-400/20 bg-sky-500/10 px-4 py-3">
          <div className="text-center text-xl font-black text-[color:var(--text-strong)]">
            所有特征 <span className="italic">x</span>
            <sub>1</sub> … <span className="italic">x</span>
            <sub>100</sub> = 输入向量 <span className="italic">X</span>
          </div>
          <div className="mt-2 text-center font-serif text-3xl font-black text-sky-300">
            <span className="italic">X</span> = [<span className="italic">x</span>
            <sub>1</sub>, <span className="italic">x</span>
            <sub>2</sub>, <span className="italic">x</span>
            <sub>3</sub>, ..., <span className="italic">x</span>
            <sub>100</sub>]
          </div>
        </div>
        <div className="rounded-xl border border-amber-400/20 bg-amber-500/10 px-4 py-3">
          <div className="text-center text-xl font-black text-[color:var(--text-strong)]">
            所有权重 <span className="italic">w</span>
            <sub>1</sub> … <span className="italic">w</span>
            <sub>100</sub> = 权重向量 <span className="italic">W</span>
          </div>
          <div className="mt-2 text-center font-serif text-3xl font-black text-amber-300">
            <span className="italic">W</span> = [<span className="italic">w</span>
            <sub>1</sub>, <span className="italic">w</span>
            <sub>2</sub>, <span className="italic">w</span>
            <sub>3</sub>, ..., <span className="italic">w</span>
            <sub>100</sub>]
          </div>
        </div>
      </div>
    </div>
  );
}

function MatrixMultiplyVisual() {
  const xBatch = [
    ['0.8', '12', '0.4', '0.9'],
    ['0.6', '18', '0.2', '0.7'],
    ['0.9', '9', '0.5', '0.8'],
    ['0.5', '22', '0.3', '0.6'],
    ['0.7', '15', '0.4', '0.85'],
  ];
  const w = [['1.2'], ['-0.03'], ['0.9'], ['0.6']];
  const y = [['8.31'], ['7.44'], ['8.92'], ['6.88'], ['8.05']];
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="text-sm font-bold text-[color:var(--slide-body)]">批量训练时：矩阵 × 矩阵/向量 = 结果矩阵（真实网格示意）</div>
        <div className="grid grid-cols-[1fr_auto_0.52fr_auto_0.58fr] items-center gap-2">
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-2">
            <div className="mb-2 text-xs font-bold text-[color:var(--slide-body)]">X_batch（5x4）</div>
            <div className="grid grid-cols-4 overflow-hidden rounded border border-border-dark text-[11px]">
              {xBatch.flatMap((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <div key={`x-${rIdx}-${cIdx}`} className="border-r border-t border-border-dark px-2 py-1.5 text-center text-[color:var(--text-strong)] first:border-t-0">
                    {cell}
                  </div>
                )),
              )}
            </div>
          </div>
          <div className="text-3xl font-black text-primary">×</div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-2">
            <div className="mb-2 text-xs font-bold text-[color:var(--slide-body)]">W（4x1）</div>
            <div className="grid grid-cols-1 overflow-hidden rounded border border-border-dark text-[11px]">
              {w.map((row, rIdx) => (
                <div key={`w-${rIdx}`} className="border-t border-border-dark px-2 py-1.5 text-center text-[color:var(--text-strong)] first:border-t-0">
                  {row[0]}
                </div>
              ))}
            </div>
          </div>
          <div className="text-3xl font-black text-primary">=</div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-2">
            <div className="mb-2 text-xs font-bold text-[color:var(--slide-body)]">Y（5x1）</div>
            <div className="grid grid-cols-1 overflow-hidden rounded border border-border-dark text-[11px]">
              {y.map((row, rIdx) => (
                <div key={`y-${rIdx}`} className="border-t border-border-dark px-2 py-1.5 text-center font-semibold text-primary first:border-t-0">
                  {row[0]}
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 mt-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-xs text-[color:var(--slide-body)]">
            从 1 套房（向量点积）扩展到 1 万套房（大矩阵乘法）后，核心瓶颈就是并行矩阵计算，这就是 GPU 的价值。
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
          <img src={ml162.src} alt="1.6.2 矩阵乘法补充图" className="h-44 w-full rounded object-contain" />
        </div>
      </div>
    </div>
  );
}

function FeatureEngineeringVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] px-4 py-3 text-center text-base font-bold text-[color:var(--text-strong)]">
          原始数据 → 特征筛选/构造 → 模型训练 → 业务结果
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border-dark bg-black/15 p-3">
            <div className="text-sm font-black text-[color:var(--text-strong)]">为什么</div>
            <p className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">不知道关键特征时，模型容易学偏、泛化差。</p>
          </div>
          <div className="rounded-xl border border-border-dark bg-black/15 p-3">
            <div className="text-sm font-black text-[color:var(--text-strong)]">是什么</div>
            <p className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">把“能算”变成“算得准”的输入设计过程。</p>
          </div>
          <div className="rounded-xl border border-border-dark bg-black/15 p-3">
            <div className="text-sm font-black text-[color:var(--text-strong)]">怎么落地</div>
            <p className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">业务知识 + 实验迭代 + 框架验证（XGBoost）。</p>
          </div>
        </div>
        <div className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-[color:var(--slide-body)]">
          XGBoost 价值：能自动处理非线性与特征交互，常作为结构化数据任务的高质量起点与解释参考。
        </div>
      </div>
    </div>
  );
}

function CpuGpuCompareVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-4 rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-xl font-black text-[color:var(--text-strong)]">CPU（中央处理器）</div>
        <div className="mt-3 h-36 rounded-lg border border-dashed border-border-dark bg-black/15 p-3 text-sm text-[color:var(--slide-body)]">
          图片占位（图1）: CPU 架构图
          <div className="mt-2 text-xs">建议标注：16核 / Complex ALU</div>
        </div>
        <div className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--slide-body)]">
          <p>架构：核很少，但每个核很强（复杂 ALU）。</p>
          <p>特长：能处理复杂逻辑判断（if...else）。</p>
          <p>方式：串行为主，百万任务常常一个个算。</p>
        </div>
      </div>
      <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
        <div className="text-xl font-black text-[color:var(--text-strong)]">GPU（图形处理器）</div>
        <div className="mt-3 h-36 rounded-lg border border-dashed border-border-dark bg-black/15 p-3 text-sm text-[color:var(--slide-body)]">
          图片占位（图2）: GPU 架构图
          <div className="mt-2 text-xs">建议标注：6912 CUDA Core / Simple ALU</div>
        </div>
        <div className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--slide-body)]">
          <p>架构：核极多，但单核更简单（简单 ALU）。</p>
          <p>空间换时间：芯片上密布计算单元，面向重复乘加。</p>
          <p>爆发力：数千核心并行起算，矩阵任务吞吐极高。</p>
        </div>
      </div>
    </div>
  );
}

function CpuOnlyVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
          <img src={ml171.src} alt="1.7.1 CPU 架构图" className="h-full w-full rounded object-contain" />
        </div>
        <div className="rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-[color:var(--slide-body)]">
          CPU：核少而强，擅长复杂逻辑；但在海量同构计算中并行吞吐不占优势。
        </div>
      </div>
    </div>
  );
}

function GpuOnlyVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
          <img src={ml172.src} alt="1.7.2 GPU 架构图" className="h-full w-full rounded object-contain" />
        </div>
        <div className="rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-[color:var(--slide-body)]">
          GPU：核多且并行，专门吃矩阵乘法这类高重复计算。
        </div>
      </div>
    </div>
  );
}

function NeuralNetworkVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className="grid h-full grid-cols-2 gap-3">
          <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
            <img src="/assets/1.8.2_1" alt="1.8 神经网络示意图 1" className="h-full w-full rounded object-contain" />
          </div>
          <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
            <img src="/assets/1.8.2_2.png" alt="1.8 神经网络示意图 2" className="h-full w-full rounded object-contain" />
          </div>
        </div>
        <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-sm text-[color:var(--slide-body)]">
          <a
            href="https://playground.tensorflow.org/#activation=tanh&batchSize=10&dataset=circle&regDataset=reg-plane&learningRate=0.03&regularizationRate=0&noise=0&networkShape=5,2,2,2,2&seed=0.41050&showTestData=false&discretize=false&percTrainData=50&x=true&y=true&xTimesY=false&xSquared=false&ySquared=false&cosX=false&sinX=false&cosY=false&sinY=false&collectStats=false&problem=classification&initZero=false&hideText=false"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            打开交互演示：TensorFlow Playground
          </a>
          <span className="mx-2">|</span>
          <span className="font-serif text-[color:var(--text-strong)]">
            <span className="italic">y</span> = <span className="italic">wx</span> + <span className="italic">b</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function NeuralNetworkAppsVisual() {
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-3">
        <div className="rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-semibold text-[color:var(--slide-body)]">
          核心逻辑：底层认“碎片” → 中层认“规律” → 高层输出“生产力”
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="flex items-center gap-2 text-[color:var(--text-strong)]">
              <Eye className="h-5 w-5 text-primary" />
              <h3 className="text-base font-black">计算机视觉（像素矩阵）</h3>
            </div>
            <div className="mt-2 overflow-hidden rounded-lg border border-border-dark bg-black/10 p-2">
              <img src="/assets/1.8.23.png" alt="1.8 应用-视觉" className="h-56 w-full rounded object-contain" />
            </div>
            <div className="mt-2 space-y-1 text-base leading-7 text-[color:var(--slide-body)]">
              <p>底层神经元只盯着那一堆杂乱的像素矩阵（底部灰格子）。</p>
              <p>层层向上，中层开始认出斜线、圆弧，并逐步拼出“猫咪”轮廓。</p>
              <p>高层拼出“整体模型”后，就有了修复力：即使鼻子被遮挡，也能补全缺损结构。</p>
              <p>层数越深，理解越细腻，越能无中生有地生成图像。</p>
            </div>
          </div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="flex items-center gap-2 text-[color:var(--text-strong)]">
              <MessageSquareText className="h-5 w-5 text-primary" />
              <h3 className="text-base font-black">语言与大模型（Token 矩阵）</h3>
            </div>
            <div className="mt-2 overflow-hidden rounded-lg border border-border-dark bg-black/10 p-2">
              <img src="/assets/1.8.24.png" alt="1.8 应用-语言模型" className="h-56 w-full rounded object-contain" />
            </div>
            <div className="mt-2 space-y-1 text-base leading-7 text-[color:var(--slide-body)]">
              <p>底层面对 Token ID 矩阵（彩虹小方块），先建字词间的数学距离。</p>
              <p>中层通过自注意力连线，抓住“没”和“意思”等关键关联，拼出语法几何结构。</p>
              <p>当层数叠到几百层，会出现“涌现”：不仅理解情绪逻辑，还能输出代码与完整故事。</p>
              <p>层数越深，涌现智慧越强，可完成的推理任务越复杂。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AttentionLinksVisual() {
  const tokens = ['The', '2008', 'Beijing', 'game', 'was', 'great'];
  const xPos = [78, 170, 278, 380, 468, 550];
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <svg viewBox="0 0 620 360" className="h-full w-full">
          <text x="20" y="36" fill="#e5e7eb" fontSize="20" fontWeight="800">
            game 在翻译时会“回看”全句
          </text>
          {tokens.map((tk, i) => (
            <g key={tk}>
              <rect x={xPos[i] - 34} y={244} width="72" height="34" rx="10" fill={tk === 'game' ? 'rgba(249,115,22,0.25)' : 'rgba(148,163,184,0.18)'} stroke={tk === 'game' ? '#f97316' : '#64748b'} />
              <text x={xPos[i]} y={266} fill="#f1f5f9" fontSize="16" textAnchor="middle" fontWeight="700">
                {tk}
              </text>
            </g>
          ))}

          {xPos.map((x, i) => {
            const isStrong = i === 1 || i === 2;
            return (
              <line
                key={`l-${i}`}
                x1={380}
                y1={240}
                x2={x}
                y2={128}
                stroke={isStrong ? '#fb923c' : '#94a3b8'}
                strokeWidth={isStrong ? 6 : 2}
                opacity={isStrong ? 0.95 : 0.6}
              />
            );
          })}

          <rect x={126} y={86} width="90" height="32" rx="8" fill="rgba(251,146,60,0.22)" stroke="#fb923c" />
          <text x={171} y={107} fill="#fed7aa" fontSize="14" textAnchor="middle">
            2008
          </text>
          <rect x={234} y={86} width="108" height="32" rx="8" fill="rgba(251,146,60,0.22)" stroke="#fb923c" />
          <text x={288} y={107} fill="#fed7aa" fontSize="14" textAnchor="middle">
            Beijing
          </text>

          <rect x={358} y={40} width="230" height="62" rx="12" fill="rgba(34,197,94,0.15)" stroke="#22c55e" />
          <text x={473} y={66} fill="#dcfce7" fontSize="16" textAnchor="middle" fontWeight="700">
            推断：2008 + Beijing + game
          </text>
          <text x={473} y={88} fill="#dcfce7" fontSize="16" textAnchor="middle" fontWeight="700">
            → 奥林匹克运动会
          </text>

          <text x="20" y="324" fill="#cbd5e1" fontSize="14">
            老模型：孤立查词；注意力机制：结合上下文计算关联度。
          </text>
        </svg>
        <div className="rounded-lg border border-primary/50 bg-primary/10 px-3 py-2 text-center font-serif text-lg text-[color:var(--text-strong)]">
          <span className="italic">New</span>
          <sub>game</sub> = <span className="italic">game</span> + 0.8 × 2008 + 0.8 × Beijing
        </div>
      </div>
    </div>
  );
}

function ParameterScaleVisual() {
  const rows = [
    { label: '7B', w: '35%', c: 'bg-sky-500/70' },
    { label: '13B', w: '52%', c: 'bg-emerald-500/70' },
    { label: '70B', w: '100%', c: 'bg-orange-500/70' },
  ];
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="text-sm font-semibold text-[color:var(--slide-body)]">参数规模示意（越大表达能力越强，成本也越高）</div>
      <div className="mt-4 space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[color:var(--text-strong)]">{r.label}</span>
              <span className="text-[color:var(--slide-body)]">参数规模</span>
            </div>
            <div className="h-5 overflow-hidden rounded-full bg-black/20">
              <div className={`h-full ${r.c}`} style={{ width: r.w }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-sm text-[color:var(--slide-body)]">
        参数是模型训练后“存下来的知识权重”，本质上都是可训练数字。
      </div>
    </div>
  );
}

function ParameterTradeoffVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <svg viewBox="0 0 620 360" className="h-full w-full">
        <line x1="70" y1="308" x2="580" y2="308" stroke="#94a3b8" strokeWidth="2" />
        <line x1="70" y1="308" x2="70" y2="40" stroke="#94a3b8" strokeWidth="2" />
        <path d="M90 278 C210 178, 350 118, 560 88" fill="none" stroke="#22c55e" strokeWidth="4" />
        <path d="M90 280 C250 250, 420 190, 560 110" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="8 6" />
        <circle cx="190" cy="206" r="6" fill="#22c55e" />
        <circle cx="340" cy="142" r="6" fill="#22c55e" />
        <circle cx="500" cy="96" r="6" fill="#22c55e" />
        <text x="430" y="82" fill="#86efac" fontSize="14">能力曲线</text>
        <text x="420" y="126" fill="#fcd34d" fontSize="14">成本曲线</text>
        <text x="514" y="334" fill="#cbd5e1" fontSize="14">参数规模</text>
        <text x="16" y="44" fill="#cbd5e1" fontSize="14">效果/成本</text>
      </svg>
    </div>
  );
}

function ParameterDeployVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          选型路径：业务指标 → 候选模型 → 压缩优化 → 线上路由
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            ['业务目标', '精度/延迟/并发/成本'],
            ['候选规模', '7B / 13B / 70B'],
            ['优化手段', '量化 / 蒸馏 / KV缓存'],
            ['线上架构', '小模型高频 + 大模型长尾'],
          ].map(([t, b]) => (
            <div key={t} className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
              <div className="text-sm font-black text-[color:var(--text-strong)]">{t}</div>
              <div className="mt-2 text-sm leading-6 text-[color:var(--slide-body)]">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContextWindowVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          无状态 + 有上限：每轮都重喂上下文，但单轮可见信息有窗口边界。
        </div>
        <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <svg viewBox="0 0 760 360" className="h-full w-full">
            <rect x="28" y="70" width="700" height="66" rx="12" fill="rgba(15,23,42,0.35)" stroke="#334155" />
            <text x="42" y="48" fill="#e2e8f0" fontSize="20" fontWeight="700">
              历史对话时间轴（越左越早，越右越新）
            </text>
            {[
              ['最早对话', 40],
              ['中段对话', 210],
              ['近期对话', 420],
              ['当前问题', 610],
            ].map(([t, x]) => (
              <g key={String(t)}>
                <rect x={Number(x)} y="84" width="110" height="38" rx="8" fill="rgba(148,163,184,0.28)" stroke="#64748b" />
                <text x={Number(x) + 55} y="108" fill="#f8fafc" fontSize="14" textAnchor="middle">
                  {t}
                </text>
              </g>
            ))}

            <rect x="280" y="168" width="390" height="142" rx="14" fill="rgba(249,115,22,0.14)" stroke="#f97316" strokeWidth="2.2" />
            <text x="300" y="196" fill="#fed7aa" fontSize="18" fontWeight="700">
              上下文窗口（可见区）
            </text>
            <text x="300" y="226" fill="#ffedd5" fontSize="16">
              仅窗口内内容参与本轮注意力计算
            </text>
            <text x="300" y="254" fill="#ffedd5" fontSize="16">
              超窗内容会被丢弃或被压缩摘要
            </text>
            <text x="300" y="282" fill="#ffedd5" fontSize="16">
              窗口过长时注意力被稀释，模型更容易跑偏
            </text>

            <line x1="280" y1="168" x2="310" y2="136" stroke="#f97316" strokeWidth="2" />
            <line x1="670" y1="168" x2="720" y2="136" stroke="#f97316" strokeWidth="2" />
          </svg>
        </div>
        <div className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-base leading-8 text-[color:var(--slide-body)]">
          应对建议：把关键身份、规则、口径写进系统记忆/自定义指令区，确保核心约束长期稳定生效。
        </div>
      </div>
    </div>
  );
}

function ParameterDistillVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          体量提升表达能力，量化降低部署成本，蒸馏迁移推理能力。
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-lg font-black text-[color:var(--text-strong)]">70B vs 8B</div>
            <div className="mt-2 h-3 overflow-hidden rounded bg-black/20">
              <div className="h-full w-full bg-emerald-500/80" />
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded bg-black/20">
              <div className="h-full w-[11%] bg-sky-500/80" />
            </div>
            <p className="mt-3 text-base leading-8 text-[color:var(--slide-body)]">参数越多，高维决策边界越细腻，表征能力更强。</p>
          </div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-lg font-black text-[color:var(--text-strong)]">量化：FP16 → INT8/INT4</div>
            <div className="mt-3 rounded border border-border-dark bg-black/15 p-2 font-mono text-sm text-[color:var(--slide-body)]">
              70B × 2 bytes ≈ 140GB
              <br />
              INT8: 约减半
              <br />
              INT4: 约再减半
            </div>
            <p className="mt-3 text-base leading-8 text-[color:var(--slide-body)]">牺牲小精度，换显存与带宽大幅下降。</p>
          </div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-lg font-black text-[color:var(--text-strong)]">蒸馏：Soft Label 传递</div>
            <div className="mt-2 rounded border border-border-dark bg-black/15 p-2 font-mono text-sm text-[color:var(--slide-body)]">
              医生: 0.80
              <br />
              护士: 0.15
              <br />
              其他: 0.05
            </div>
            <p className="mt-3 text-base leading-8 text-[color:var(--slide-body)]">小模型拟合概率分布，继承大模型暗知识。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelNameCaseVisual() {
  const example1 = ['DeepSeek-R1-0528', 'Qwen3', '8B', 'MLX', '4bit'];
  const example2 = ['DeepSeek-R1', 'Distill', 'Qwen', '14B', 'GGUF'];
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_1fr] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          拆词即读懂模型能力、体量、格式与部署场景。
        </div>
        <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
          <div className="text-base font-black text-[color:var(--text-strong)]">例1：DeepSeek-R1-0528-Qwen3-8B-MLX-4bit</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {example1.map((token) => (
              <span key={token} className="rounded-lg border border-border-dark bg-black/15 px-3 py-1.5 text-sm font-semibold text-[color:var(--slide-body)]">
                {token}
              </span>
            ))}
          </div>
          <p className="mt-3 text-base leading-8 text-[color:var(--slide-body)]">家族版本 + 底座架构 + 参数规模 + 运行格式 + 量化位宽。</p>
        </div>
        <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
          <div className="text-base font-black text-[color:var(--text-strong)]">例2：DeepSeek-R1-Distill-Qwen-14B-GGUF</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {example2.map((token) => (
              <span key={token} className="rounded-lg border border-border-dark bg-black/15 px-3 py-1.5 text-sm font-semibold text-[color:var(--slide-body)]">
                {token}
              </span>
            ))}
          </div>
          <p className="mt-3 text-base leading-8 text-[color:var(--slide-body)]">Distill 表示蒸馏路线；GGUF 偏 CPU/通用显卡部署。</p>
        </div>
      </div>
    </div>
  );
}

function ThoughtQuestionVisual() {
  const [step, setStep] = useState(0);

  function nextStep() {
    setStep((prev) => (prev >= 3 ? 3 : prev + 1));
  }

  return (
    <div
      onClick={step < 3 ? nextStep : undefined}
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-border-dark bg-[var(--slide-surface)] px-10 py-8 text-center"
    >
      <div className="max-w-5xl space-y-5">
        <p className="text-3xl leading-tight font-semibold text-[color:var(--slide-body)]">
          一个 8B 大模型文件，下载下来只有约 5GB。
          <br />
          但它能写代码、懂多国语言，甚至像装下了人类几千年的历史。
        </p>
        <p className="text-3xl leading-tight font-semibold text-[color:var(--slide-body)]">
          请问，这区区 5GB 里，到底存的是什么？
        </p>

        {step >= 1 ? (
          <div className="mt-8 text-7xl font-black tracking-tight text-[color:var(--text-strong)] transition-all duration-300">
            Y = <span className={step >= 2 ? 'text-red-500' : ''}>W</span>X + <span className={step >= 2 ? 'text-red-500' : ''}>b</span>
          </div>
        ) : null}

        {step >= 2 ? (
          <>
            <div className="mt-6 rounded-xl border border-border-dark bg-[color:var(--slide-card)] px-5 py-3 text-2xl leading-10 text-[color:var(--slide-body)]">
              全人类的智慧与逻辑，皆被压缩在海量的权重矩阵（W）与截距（b）之中。
            </div>
          </>
        ) : null}

        {step >= 3 ? (
          <div className="mt-6 overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
            <img src="/assets/lastq.png" alt="思考题补充图" className="max-h-[40vh] w-full rounded object-contain" />
          </div>
        ) : null}

        <div className="pt-2 text-base font-semibold text-[color:var(--text-muted)]">
          {step < 3 ? `点击推进动画（第 ${step + 1} 步 / 4）` : '已到最后一步（双击图片可放大）'}
        </div>
      </div>
    </div>
  );
}

function IndustryEcosystemVisual({ slide }: { slide: SlideRecord }) {
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-base font-semibold text-[color:var(--slide-body)]">
          产业链分三层：训练原厂负责造“发动机”，聚合平台负责“分发调度”，开源社区与本地工具负责“部署落地”。
        </div>
        <div className="grid grid-cols-3 gap-4">
          {slide.points.map((point, index) => (
            <div key={point.title} className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <div className="text-xl font-black leading-8 text-[color:var(--text-strong)]">{point.title}</div>
              <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{point.body}</p>
              {index === 1 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="https://www.modelscope.cn/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-base font-semibold text-primary transition hover:bg-primary/20"
                  >
                    打开 ModelScope
                  </a>
                  <a
                    href="https://openrouter.ai/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-base font-semibold text-primary transition hover:bg-primary/20"
                  >
                    打开 OpenRouter
                  </a>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IndustryTiersVisual({ slide }: { slide: SlideRecord }) {
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-base font-semibold text-[color:var(--slide-body)]">
          一条线看技术天花板，一条线看商业落地速度。
        </div>
        {slide.points.map((point, index) => (
          <div
            key={point.title}
            className={`rounded-2xl border border-border-dark p-5 ${index === 0 ? 'bg-[color:var(--slide-card)]' : 'bg-[color:var(--slide-card)]/90'}`}
          >
            <div className="text-2xl font-black leading-8 text-[color:var(--text-strong)]">{point.title}</div>
            <p className="mt-4 whitespace-pre-line text-xl leading-9 text-[color:var(--slide-body)]">{point.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PromptEngineeringVisual({ slide }: { slide: SlideRecord }) {
  const [mindset, framework] = slide.points;
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{mindset.title}</div>
            <p className="mt-3 whitespace-pre-line text-xl leading-9 text-[color:var(--slide-body)]">{mindset.body}</p>
          </div>
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{framework.title}</div>
            <p className="mt-3 whitespace-pre-line text-xl leading-9 text-[color:var(--slide-body)]">{framework.body}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">错误示范</div>
            <div className="mt-3 rounded-xl border border-border-dark bg-black/15 p-4 text-lg leading-8 text-[color:var(--slide-body)]">
              “写一封给客户的催款邮件。”
            </div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">没给角色、上下文、语气约束和输出要求，AI 往往只能泛泛而谈。</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">正确示范</div>
            <div className="mt-3 rounded-xl border border-border-dark bg-black/15 p-4 text-base leading-8 text-[color:var(--slide-body)]">
              你现在是公司的商务总监（角色）。请给大客户A公司写一封催促尾款的邮件（指令）。他们已经逾期2周，但我们下个月还要重点争取他们的新项目，所以语气必须委婉但坚定，绝不能破坏合作关系（上下文）。请用商务正式的邮件格式，字数控制在200字以内（输出格式）。
            </div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">像给新员工交接任务一样，把边界、目标、风格和格式讲清楚。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RagApplicationVisual({ slide }: { slide: SlideRecord }) {
  const [painPoint, implementation, limitations] = slide.points;
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[1fr_auto] gap-4">
        <div className="grid grid-cols-[0.92fr_1.08fr] gap-4">
          <div className="space-y-4">
            <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <h3 className="text-xl font-black text-[color:var(--text-strong)]">{painPoint.title}</h3>
              <p className="mt-3 whitespace-pre-line text-lg leading-9 text-[color:var(--slide-body)]">{painPoint.body}</p>
            </div>
            <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <h3 className="text-xl font-black text-[color:var(--text-strong)]">{implementation.title}</h3>
              <p className="mt-3 whitespace-pre-line text-lg leading-9 text-[color:var(--slide-body)]">{implementation.body}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
            <img src="/assets/2.1_RAG.png" alt="RAG 检索增强生成示意图" className="h-full w-full rounded object-contain" />
          </div>
        </div>
        <div className="rounded-2xl border border-primary/40 bg-primary/10 px-4 py-4">
          <h3 className="text-xl font-black text-[color:var(--text-strong)]">{limitations.title}</h3>
          <p className="mt-3 whitespace-pre-line text-lg leading-9 text-[color:var(--slide-body)]">{limitations.body}</p>
        </div>
      </div>
    </div>
  );
}

function AgentWorkflowVisual({ slide }: { slide: SlideRecord }) {
  const concept = slide.points[0];
  const formula = slide.points[1];
  const intro = slide.points[2];
  const workflow = slide.points[3];
  const summary = slide.points[4];
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] px-4 py-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{concept.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{concept.body}</p>
        </div>

        <div className="rounded-2xl border border-primary/40 bg-primary/10 px-4 py-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{formula.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{formula.body}</p>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] px-4 py-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{intro.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{intro.body}</p>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <svg viewBox="0 0 1180 420" className="h-full w-full">
            <defs>
              <marker id="agentArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#f97316" />
              </marker>
            </defs>

            <rect x="30" y="164" width="170" height="84" rx="18" fill="rgba(249,115,22,0.16)" stroke="#f97316" strokeWidth="2" />
            <text x="115" y="198" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">用户请求</text>
            <text x="115" y="228" textAnchor="middle" fill="#cbd5e1" fontSize="17">查大盘 + 画趋势图</text>

            <rect x="250" y="72" width="190" height="84" rx="18" fill="rgba(59,130,246,0.14)" stroke="#60a5fa" strokeWidth="2" />
            <text x="345" y="107" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">Router Agent</text>
            <text x="345" y="137" textAnchor="middle" fill="#cbd5e1" fontSize="17">拆成搜索 + 代码执行</text>

            <rect x="250" y="258" width="190" height="84" rx="18" fill="rgba(239,68,68,0.14)" stroke="#f87171" strokeWidth="2" />
            <text x="345" y="293" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">Safety Agent</text>
            <text x="345" y="323" textAnchor="middle" fill="#cbd5e1" fontSize="17">并联风控与提示词检查</text>

            <rect x="500" y="164" width="180" height="84" rx="18" fill="rgba(236,72,153,0.14)" stroke="#f472b6" strokeWidth="2" />
            <text x="590" y="198" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">LLM 大脑</text>
            <text x="590" y="228" textAnchor="middle" fill="#cbd5e1" fontSize="17">分析 / 规划 / 决策</text>

            <rect x="730" y="38" width="180" height="78" rx="18" fill="rgba(34,197,94,0.14)" stroke="#4ade80" strokeWidth="2" />
            <text x="820" y="72" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Search Agent</text>
            <text x="820" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="17">联网取实时数据</text>

            <rect x="730" y="138" width="180" height="78" rx="18" fill="rgba(168,85,247,0.14)" stroke="#c084fc" strokeWidth="2" />
            <text x="820" y="172" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Code Interpreter</text>
            <text x="820" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="17">沙盒运行 Python</text>

            <rect x="730" y="238" width="180" height="78" rx="18" fill="rgba(14,165,233,0.14)" stroke="#38bdf8" strokeWidth="2" />
            <text x="820" y="272" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Memory / Context</text>
            <text x="820" y="300" textAnchor="middle" fill="#cbd5e1" fontSize="17">会话状态与记忆</text>

            <rect x="960" y="164" width="170" height="84" rx="18" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" strokeWidth="2" />
            <text x="1045" y="198" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Summary Agent</text>
            <text x="1045" y="228" textAnchor="middle" fill="#cbd5e1" fontSize="17">组织图文回答</text>

            <line x1="200" y1="206" x2="250" y2="114" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="200" y1="206" x2="250" y2="300" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="440" y1="114" x2="500" y2="188" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="440" y1="300" x2="500" y2="224" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="680" y1="182" x2="730" y2="92" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="680" y1="206" x2="730" y2="177" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="680" y1="230" x2="730" y2="277" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="910" y1="177" x2="960" y2="188" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
            <line x1="910" y1="92" x2="960" y2="188" stroke="#f97316" strokeWidth="2.5" markerEnd="url(#agentArrow)" opacity="0.65" />
            <line x1="910" y1="277" x2="960" y2="224" stroke="#f97316" strokeWidth="2.5" markerEnd="url(#agentArrow)" opacity="0.65" />

            <rect x="980" y="292" width="150" height="74" rx="18" fill="rgba(15,23,42,0.35)" stroke="#64748b" strokeWidth="2" />
            <text x="1055" y="323" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">输出到屏幕</text>
            <text x="1055" y="349" textAnchor="middle" fill="#cbd5e1" fontSize="17">答案 + 图表</text>
            <line x1="1045" y1="248" x2="1055" y2="292" stroke="#f97316" strokeWidth="3" markerEnd="url(#agentArrow)" />
          </svg>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] px-4 py-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{workflow.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{workflow.body}</p>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] px-4 py-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{summary.title}</div>
          <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">{summary.body}</p>
        </div>
      </div>
    </div>
  );
}

function WorkflowToolVisual({ slide }: { slide: SlideRecord }) {
  const pain = slide.points[0];
  const scenario = slide.points[1];
  const workflow = slide.points[2];
  const summary = slide.points[3];
  const ecosystem = slide.points[4];
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="grid grid-cols-[0.92fr_1.08fr] gap-4">
          <div className="space-y-4">
            <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{pain.title}</div>
              <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{pain.body}</p>
            </div>
            <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{scenario.title}</div>
              <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{scenario.body}</p>
              <a
                href="https://cloud.dify.ai/app/e455fb08-9cec-41e9-a8d1-c4636fbb88e2/workflow"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-base font-semibold text-primary transition hover:bg-primary/20"
              >
                打开 Dify Workflow 示例
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <svg viewBox="0 0 780 560" className="h-full w-full">
              <defs>
                <marker id="workflowArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#f97316" />
                </marker>
              </defs>

              <rect x="40" y="34" width="150" height="62" rx="16" fill="rgba(249,115,22,0.16)" stroke="#f97316" strokeWidth="2" />
              <text x="115" y="72" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Start</text>

              <rect x="280" y="34" width="220" height="62" rx="16" fill="rgba(59,130,246,0.16)" stroke="#60a5fa" strokeWidth="2" />
              <text x="390" y="61" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">Question Classifier 1</text>
              <text x="390" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="16">正面 / 负面</text>

              <rect x="580" y="34" width="160" height="62" rx="16" fill="rgba(34,197,94,0.16)" stroke="#4ade80" strokeWidth="2" />
              <text x="660" y="61" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">HTTP Request</text>
              <text x="660" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="16">品牌营销部门</text>

              <rect x="280" y="196" width="220" height="62" rx="16" fill="rgba(168,85,247,0.16)" stroke="#c084fc" strokeWidth="2" />
              <text x="390" y="223" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">Question Classifier 2</text>
              <text x="390" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="16">售后 / 运输</text>

              <rect x="80" y="360" width="180" height="70" rx="16" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" strokeWidth="2" />
              <text x="170" y="390" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">HTTP Request 2</text>
              <text x="170" y="417" textAnchor="middle" fill="#cbd5e1" fontSize="16">售后部门</text>

              <rect x="520" y="360" width="180" height="70" rx="16" fill="rgba(236,72,153,0.16)" stroke="#f472b6" strokeWidth="2" />
              <text x="610" y="390" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">HTTP Request 3</text>
              <text x="610" y="417" textAnchor="middle" fill="#cbd5e1" fontSize="16">物流产品部门</text>

              <line x1="190" y1="65" x2="280" y2="65" stroke="#f97316" strokeWidth="3" markerEnd="url(#workflowArrow)" />
              <line x1="500" y1="65" x2="580" y2="65" stroke="#22c55e" strokeWidth="3" markerEnd="url(#workflowArrow)" />
              <line x1="390" y1="96" x2="390" y2="196" stroke="#f97316" strokeWidth="3" markerEnd="url(#workflowArrow)" />
              <line x1="390" y1="258" x2="170" y2="360" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#workflowArrow)" />
              <line x1="390" y1="258" x2="610" y2="360" stroke="#f472b6" strokeWidth="3" markerEnd="url(#workflowArrow)" />

              <text x="535" y="53" fill="#86efac" fontSize="16" fontWeight="700">正面</text>
              <text x="404" y="151" fill="#fdba74" fontSize="16" fontWeight="700">负面 → 二次分析</text>
              <text x="214" y="333" fill="#7dd3fc" fontSize="16" fontWeight="700">售后</text>
              <text x="522" y="333" fill="#f9a8d4" fontSize="16" fontWeight="700">运输</text>
            </svg>
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{workflow.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{workflow.body}</p>
        </div>

        <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{summary.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{summary.body}</p>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{ecosystem.title}</div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border-dark bg-black/10 p-4">
              <div className="text-lg font-black text-[color:var(--text-strong)]">1. Dify</div>
              <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
                企业级 AI 应用基建的绝对主流。开源生态极其繁荣，完全支持私有化部署。它的核心优势在于极其扎实的 RAG 数据清洗管线和直观的编排画布。绝大多数企业内部的 AI 知识库 SaaS，底层都是基于 Dify 二次开发的。
              </p>
            </div>
            <div className="rounded-xl border border-border-dark bg-black/10 p-4">
              <div className="text-lg font-black text-[color:var(--text-strong)]">2. n8n</div>
              <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
                传统自动化的 AI 升级版。n8n 原本是极其强大的 API 自动化集成工具（类似企业级的 Zapier）。最近全面接入了 AI 节点。如果你的业务场景需要连接公司内部的 50 个异构系统（ERP、飞书、邮件平台），n8n 的集成广度是无敌的。
              </p>
            </div>
            <div className="rounded-xl border border-border-dark bg-black/10 p-4">
              <div className="text-lg font-black text-[color:var(--text-strong)]">3. Coze</div>
              <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
                字节跳动系，云端生态强，但本地部署弱。Coze 在云端版本拥有极其丰富的现成插件库；但开源本地部署版（Coze Studio）更像“空壳引擎”，外部 API 插件和模型接入密钥都要自己重新编写和配置。它适合二次开发能力极强的团队，不适合开箱即用。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FunctionCallingVisual({ slide }: { slide: SlideRecord }) {
  const problem = slide.points[0];
  const scenario = slide.points[1];
  const summary = slide.points[3];
  const standardFlow = slide.points[4];

  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="space-y-4">
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{problem.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{problem.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{scenario.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{scenario.body}</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="rounded-2xl border border-amber-400/50 bg-amber-500/10 p-4">
            <div className="text-sm font-black tracking-[0.18em] text-amber-200">01</div>
            <div className="mt-2 text-xl font-black text-[color:var(--text-strong)]">用户提问</div>
            <p className="mt-3 text-xl leading-9 text-[color:var(--text-strong)]">
              请告诉我美伊冲突的最新进展，并给我一个简要总结。
            </p>
            <p className="mt-4 text-base leading-7 text-[color:var(--slide-body)]">
              这个问题里的关键词是“最新进展”，说明回答需要实时信息，而不是只依赖模型已有知识。
            </p>
          </div>

          <div className="rounded-2xl border border-sky-400/50 bg-sky-500/10 p-4">
            <div className="text-sm font-black tracking-[0.18em] text-sky-200">02</div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="text-xl font-black text-[color:var(--text-strong)]">模型判断</div>
              <span className="rounded-full border border-sky-300/60 bg-sky-200/20 px-3 py-1 text-sm font-black text-sky-200">
                已决定调用搜索能力
              </span>
            </div>
            <div className="mt-4 space-y-2 text-lg leading-8 text-[color:var(--slide-body)]">
              <div>模型识别到：</div>
              <div>用户要的是“最新”信息</div>
              <div>当前问题需要外部实时数据</div>
              <div>因此不能直接生成最终答案</div>
              <div>应先请求调用搜索能力</div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-4">
            <div className="text-sm font-black tracking-[0.18em] text-emerald-200">03</div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="text-xl font-black text-[color:var(--text-strong)]">Agent</div>
              <span className="rounded-full border border-emerald-300/60 bg-emerald-200/15 px-3 py-1 text-sm font-black text-emerald-200">
                由应用 / 后端执行
              </span>
            </div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
              应用收到模型的调用请求后，执行新闻搜索，并返回最近的相关文章结果。
            </p>
            <div className="mt-4 rounded-xl border border-border-dark bg-black/10 p-4">
              <div className="text-base font-black text-[color:var(--text-strong)]">结果摘要区</div>
              <div className="mt-3 space-y-2 text-base leading-7 text-[color:var(--slide-body)]">
                <div>相关新闻标题</div>
                <div>发布时间</div>
                <div>来源</div>
                <div>摘要信息</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-fuchsia-400/50 bg-fuchsia-500/10 p-4">
            <div className="text-sm font-black tracking-[0.18em] text-fuchsia-200">04</div>
            <div className="mt-2 text-xl font-black text-[color:var(--text-strong)]">最终回答</div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
              根据刚刚检索到的最新报道，目前有三点值得关注：
            </p>
            <div className="mt-3 space-y-2 text-lg leading-8 text-[color:var(--slide-body)]">
              <div>……</div>
              <div>……</div>
              <div>……</div>
            </div>
            <p className="mt-4 text-base leading-7 text-[color:var(--slide-body)]">
              如果需要，我还可以继续按时间线整理后续发展。
            </p>
            <p className="mt-3 text-base leading-7 text-[color:var(--slide-body)]">
              最终答案仍然是模型生成的，但它依据的是刚刚获取到的实时结果，而不是单纯依赖训练数据。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border-b border-primary/30 px-2 pb-4 pt-2">
          <div className="text-2xl font-black text-[color:var(--text-strong)]">{summary.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{summary.body}</p>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{standardFlow.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{standardFlow.body}</p>
        </div>
      </div>
    </div>
  );
}

function SkillOrchestrationVisual({ slide }: { slide: SlideRecord }) {
  const definition = slide.points[0];
  const problem = slide.points[1];
  const scenario = slide.points[2];
  const skillRole = slide.points[3];
  const functionRole = slide.points[4];
  const process = slide.points[5];
  const summary = slide.points[6];
  const closing = slide.points[7];

  const processSteps = [
    {
      no: '01',
      title: '用户提出请求',
      actor: '用户',
      body:
        '用户输入：请帮我分析下订单 1101 是否有异常情况，并发送邮件给业务负责人。\n\n这不是一个单独查询，而是一类完整任务。',
    },
    {
      no: '02',
      title: '模型识别任务并进入对应 Skill',
      actor: '大模型 + Skill',
      body:
        '模型识别到：用户不是只想查订单状态，而是想完成一项“订单异常分析与通知”任务。\n\n因此，模型不会立刻生成最终回答，而是先按照这类任务对应的 Skill 流程开始处理。',
    },
    {
      no: '03',
      title: 'Skill 驱动流程，模型决定调用哪些函数',
      actor: 'Skill + 大模型',
      body:
        '读取订单基础信息；检查支付、库存、履约、状态流转；查看日志中是否存在异常变更或长时间停滞；判断订单是否异常；如果异常成立，再通知业务负责人。\n\n到这里，Skill 负责的是流程编排。',
    },
    {
      no: '04',
      title: '调用具体函数获取数据',
      actor: 'Function Calling + 应用/后端',
      body:
        '模型根据 Skill 当前步骤，依次发起函数调用请求，例如：查询订单详情、查询支付状态、查询库存与履约状态、查询订单操作日志。\n\n模型负责决定要调用什么；Function Calling 负责把调用请求结构化表达出来；应用 / 后端负责真正执行。',
    },
    {
      no: '05',
      title: '模型基于结果完成异常判断',
      actor: '大模型 + Skill',
      body:
        '模型拿到函数返回结果后，按照 Skill 规定的判断逻辑进行分析。\n\n例如，它可能发现：支付已完成、库存锁定失败、订单状态长时间未继续流转。这一步不是 Function Calling，而是模型按 Skill 的规则完成判断。',
    },
    {
      no: '06',
      title: '调用函数执行后续动作',
      actor: 'Function Calling + 应用/后端',
      body:
        '如果异常成立，Skill 会要求继续执行后续动作：查询业务负责人联系方式、生成邮件内容、调用发送邮件函数。\n\n这时模型再次发起函数调用请求，由应用 / 后端完成负责人查询和邮件发送。',
    },
    {
      no: '07',
      title: '返回最终结果',
      actor: '大模型',
      body:
        '订单 1101 存在异常情况。当前发现的问题是：支付已完成，但库存锁定失败，且订单状态在过去 4 小时内没有继续流转。系统已将异常情况发送给业务负责人，邮件通知已完成。',
    },
  ];

  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="grid grid-cols-[0.8fr_0.8fr_1.1fr] gap-4">
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{definition.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{definition.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{problem.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{problem.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{scenario.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{scenario.body}</p>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-4">
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{skillRole.title}</div>
            <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
              {skillRole.body.split('\n').map((item) => (
                <div key={item} className="rounded-xl border border-primary/20 bg-black/10 px-4 py-3">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{functionRole.title}</div>
            <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
              {functionRole.body.split('\n').map((item) => (
                <div key={item} className="rounded-xl border border-emerald-300/20 bg-black/10 px-4 py-3">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{process.title}</div>
          <div className="mt-4 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xl font-black text-[color:var(--text-strong)]">Skill 清单（请求进入模型前）</div>
              <div className="rounded-full border border-amber-300/40 bg-amber-200/10 px-3 py-1 text-sm font-black text-amber-200">
                后台随请求一并提供
              </div>
            </div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--slide-body)]">
              每次用户提问时，后台不会只把用户的话发给大模型，还会把当前系统里可用的 Skill 清单和每个 Skill 的描述一起提供给模型。
            </p>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-amber-300/20 bg-black/10 p-4">
                <div className="text-base font-black text-[color:var(--text-strong)]">Skill A</div>
                <div className="mt-2 text-base leading-7 text-[color:var(--slide-body)]">
                  订单异常分析与通知
                </div>
                <div className="mt-3 text-sm leading-6 text-[color:var(--slide-body)]">
                  用于分析订单是否异常，并在异常成立时通知业务负责人。
                </div>
              </div>
              <div className="rounded-xl border border-amber-300/20 bg-black/10 p-4">
                <div className="text-base font-black text-[color:var(--text-strong)]">Skill B</div>
                <div className="mt-2 text-base leading-7 text-[color:var(--slide-body)]">
                  客诉分发处理
                </div>
                <div className="mt-3 text-sm leading-6 text-[color:var(--slide-body)]">
                  用于识别投诉类型，并路由到售后、物流或品牌团队。
                </div>
              </div>
              <div className="rounded-xl border border-amber-300/20 bg-black/10 p-4">
                <div className="text-base font-black text-[color:var(--text-strong)]">Skill C</div>
                <div className="mt-2 text-base leading-7 text-[color:var(--slide-body)]">
                  销售周报生成
                </div>
                <div className="mt-3 text-sm leading-6 text-[color:var(--slide-body)]">
                  用于读取销售数据、整理摘要，并输出固定格式周报。
                </div>
              </div>
            </div>
            <p className="mt-4 text-lg leading-8 text-[color:var(--slide-body)]">
              模型会先看这份清单，再判断当前请求应该进入哪一个 Skill。
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {processSteps.map((step) => (
              <div key={step.no} className="rounded-2xl border border-border-dark bg-black/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-black tracking-[0.18em] text-primary">{step.no}</div>
                  <div className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-black text-primary">
                    {step.actor}
                  </div>
                </div>
                <div className="mt-3 text-xl font-black text-[color:var(--text-strong)]">{step.title}</div>
                <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-b border-primary/30 px-2 pb-4 pt-2">
          <div className="text-2xl font-black text-[color:var(--text-strong)]">{summary.title}</div>
          <p className="mt-3 text-2xl leading-10 text-[color:var(--text-strong)]">{summary.body}</p>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4">
          <div className="text-lg font-black text-primary">{closing.title}</div>
          <p className="mt-2 text-2xl leading-10 text-[color:var(--text-strong)]">{closing.body}</p>
        </div>
      </div>
    </div>
  );
}

function McpProtocolVisual({ slide }: { slide: SlideRecord }) {
  const definition = slide.points[0];
  const problem = slide.points[1];
  const scenario = slide.points[2];
  const mcpRole = slide.points[3];
  const otherRoles = slide.points[4];
  const process = slide.points[5];
  const summary = slide.points[6];
  const closing = slide.points[7];

  const roleSections = otherRoles.body.split('\n\n');
  const processSteps = [
    {
      no: '01',
      title: '用户提出请求',
      actor: '用户',
      body:
        '用户输入：请帮我查看这个 GitHub 仓库最近 7 天已合并的 PR，找出可能影响线上稳定性的改动，并给我一个总结。\n\n这个请求不能只靠模型已有知识回答，因为它依赖当前仓库中的真实数据。',
    },
    {
      no: '02',
      title: '系统已接入 GitHub MCP Server',
      actor: 'MCP + 应用',
      body:
        '客户端已经连接了 GitHub MCP Server，因此当前系统具备访问 GitHub 能力。对模型来说，这意味着它不再是“只能凭记忆回答”，而是可以使用这个外部系统暴露出的工具和资源。',
    },
    {
      no: '03',
      title: '模型判断需要读取 GitHub 数据',
      actor: '大模型',
      body:
        '模型识别到：要回答这个问题，必须先获取最近 7 天已合并的 PR，再进一步查看其中哪些改动可能影响稳定性。所以它不会直接输出最终答案，而是先开始请求访问 GitHub 相关能力。',
    },
    {
      no: '04',
      title: '通过 MCP 提供的能力获取数据',
      actor: '大模型 + MCP + 应用',
      body:
        '模型开始使用 GitHub MCP Server 提供的能力，例如：读取最近 7 天已合并的 PR、打开具体 PR、查看改动文件和变更内容、必要时继续读取相关上下文。\n\nMCP 提供“接入和能力暴露”，模型发起“当前要用什么”的请求，应用负责真正连通和返回结果。',
    },
    {
      no: '05',
      title: '模型基于结果完成分析',
      actor: '大模型',
      body:
        '模型拿到 GitHub 数据后，开始完成业务分析。例如，它可能发现：某些 PR 修改了核心服务的配置；某些改动涉及数据库迁移；某些 PR 影响了认证、缓存或流量入口；某些改动虽然已合并，但缺少足够验证信息。\n\n这一部分是模型的分析能力，不是 MCP 本身在做判断。',
    },
    {
      no: '06',
      title: '返回最终结果',
      actor: '大模型',
      body:
        '最近 7 天已合并的 PR 中，有 3 项改动值得重点关注：第一，某次配置变更影响了核心服务启动参数；第二，某次数据库迁移涉及订单主表结构；第三，某次认证逻辑调整可能影响登录链路。',
    },
  ];

  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="grid grid-cols-[0.78fr_0.82fr_1.1fr] gap-4">
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{definition.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{definition.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{problem.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{problem.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{scenario.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{scenario.body}</p>
          </div>
        </div>

        <div className="grid grid-cols-[0.78fr_1.22fr] gap-4">
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{mcpRole.title}</div>
            <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
              {mcpRole.body.split('\n').map((item) => (
                <div key={item} className="rounded-xl border border-primary/20 bg-black/10 px-4 py-3">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {roleSections.map((section) => {
              const [title, ...rest] = section.split('\n');
              return (
                <div key={title} className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
                  <div className="text-xl font-black text-[color:var(--text-strong)]">{title}</div>
                  <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                    {rest.map((line) =>
                      line ? (
                        <div key={line} className="rounded-xl border border-border-dark bg-black/10 px-4 py-3">
                          {line}
                        </div>
                      ) : null,
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{process.title}</div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {processSteps.map((step) => (
              <div key={step.no} className="rounded-2xl border border-border-dark bg-black/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-black tracking-[0.18em] text-primary">{step.no}</div>
                  <div className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-black text-primary">
                    {step.actor}
                  </div>
                </div>
                <div className="mt-3 text-xl font-black text-[color:var(--text-strong)]">{step.title}</div>
                <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-b border-primary/30 px-2 pb-4 pt-2">
          <div className="text-2xl font-black text-[color:var(--text-strong)]">{summary.title}</div>
          <p className="mt-3 text-2xl leading-10 text-[color:var(--text-strong)]">{summary.body}</p>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4">
          <div className="text-lg font-black text-primary">{closing.title}</div>
          <p className="mt-2 text-2xl leading-10 text-[color:var(--text-strong)]">{closing.body}</p>
        </div>
      </div>
    </div>
  );
}

function ReactLoopVisual({ slide }: { slide: SlideRecord }) {
  const definition = slide.points[0];
  const problem = slide.points[1];
  const scenario = slide.points[2];
  const llmRole = slide.points[3];
  const toolRole = slide.points[4];
  const agentRole = slide.points[5];
  const envRole = slide.points[6];
  const reactRole = slide.points[7];
  const process = slide.points[8];

  const processSteps = [
    {
      no: '01',
      title: '用户提出目标',
      actor: '用户',
      body:
        '用户输入：请帮我把服务部署到测试环境，并检查为什么启动失败。\n\n这个请求不是单次回答任务，而是一个需要执行、观察、再处理的过程。',
    },
    {
      no: '02',
      title: '模型判断第一步该做什么',
      actor: '大模型',
      body:
        '模型先根据当前目标判断：要完成部署，应该先执行部署命令，再检查启动结果。\n\n这时它不会直接给最终结论，而是先决定当前要执行的动作。',
    },
    {
      no: '03',
      title: '系统执行动作',
      actor: 'Function Calling + Agent / 应用',
      body:
        '模型发起动作请求，例如：执行部署命令、查看服务启动日志、查询容器状态、检查依赖是否安装成功。\n\n然后由 Agent 或应用真正执行这些动作。',
    },
    {
      no: '04',
      title: '环境返回观察结果',
      actor: '环境 + Agent / 应用',
      body:
        '执行之后，环境返回真实反馈，例如：服务启动失败、日志提示缺少系统依赖、容器状态异常退出、端口已被占用。\n\n这些结果会被返回给模型，作为新的观察信息。',
    },
    {
      no: '05',
      title: '模型基于观察结果继续判断',
      actor: '大模型',
      body:
        '模型拿到执行结果后，不是停下来等待人工继续提问，而是继续判断下一步。\n\n例如它可能得出：当前失败原因是缺少依赖；下一步应该先安装依赖，再重新启动服务。',
    },
    {
      no: '06',
      title: '循环执行直到结束',
      actor: 'ReAct 闭环',
      body:
        '系统会不断重复下面这个过程：判断下一步 → 执行动作 → 获取结果 → 再判断。\n\n直到出现以下情况之一：任务已经完成、达到停止条件、需要人工介入。',
    },
    {
      no: '07',
      title: '返回最终结果',
      actor: '大模型',
      body:
        '服务已成功部署到测试环境。启动失败的原因是缺少系统依赖，系统已自动完成安装并重新启动服务，当前运行状态正常。',
    },
  ];

  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid gap-4">
        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{definition.title}</div>
          <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{definition.body}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{problem.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{problem.body}</p>
          </div>
          <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
            <div className="text-xl font-black text-[color:var(--text-strong)]">{scenario.title}</div>
            <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{scenario.body}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-xl font-black text-[color:var(--text-strong)]">{process.title}</div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {processSteps.map((step) => (
              <div key={step.no} className="rounded-2xl border border-border-dark bg-black/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-black tracking-[0.18em] text-primary">{step.no}</div>
                  <div className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-black text-primary">
                    {step.actor}
                  </div>
                </div>
                <div className="mt-3 text-xl font-black text-[color:var(--text-strong)]">{step.title}</div>
                <p className="mt-3 whitespace-pre-line text-lg leading-8 text-[color:var(--slide-body)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="grid grid-cols-[1fr_1fr_1fr_0.9fr_0.9fr] gap-4">
            <div className="rounded-2xl border border-sky-400/40 bg-sky-500/10 p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{llmRole.title}</div>
              <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                {llmRole.body.split('\n').map((item) => (
                  <div key={item} className="rounded-xl border border-sky-300/20 bg-black/10 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{toolRole.title}</div>
              <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                {toolRole.body.split('\n').map((item) => (
                  <div key={item} className="rounded-xl border border-emerald-300/20 bg-black/10 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{agentRole.title}</div>
              <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                {agentRole.body.split('\n').map((item) => (
                  <div key={item} className="rounded-xl border border-amber-300/20 bg-black/10 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-fuchsia-400/40 bg-fuchsia-500/10 p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{envRole.title}</div>
              <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                {envRole.body.split('\n').map((item) => (
                  <div key={item} className="rounded-xl border border-fuchsia-300/20 bg-black/10 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
              <div className="text-xl font-black text-[color:var(--text-strong)]">{reactRole.title}</div>
              <div className="mt-4 grid gap-3 text-lg leading-8 text-[color:var(--slide-body)]">
                {reactRole.body.split('\n').map((item) => (
                  <div key={item} className="rounded-xl border border-primary/20 bg-black/10 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-primary/30 bg-primary/5 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
                判断下一步
              </div>
              <div className="text-2xl font-black text-primary">→</div>
              <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
                执行动作
              </div>
              <div className="text-2xl font-black text-primary">→</div>
              <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
                获取结果
              </div>
              <div className="text-2xl font-black text-primary">→</div>
              <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
                再判断
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OutlinePlaceholderVisual() {
  return (
    <div className="h-full rounded-2xl border border-dashed border-border-dark bg-[var(--slide-surface)] p-6">
      <div className="flex h-full items-center justify-center text-base font-semibold text-[color:var(--text-muted)]">
        本页仅保留大纲占位，内容待你定稿后填充
      </div>
    </div>
  );
}

function GenerationMechanismVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_auto_1fr] gap-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            [
              '01',
              '用户输入',
              '用户输入的问题会先被拆分成 Token，再进一步表示成输入矩阵。不同模型的 tokenizer 可能不同，但后续计算都会围绕这个输入矩阵展开。',
              'matrix',
            ],
            [
              '02',
              '大模型预测',
              '模型把输入矩阵和整个词汇表（约 10 万）的矩阵做点积，得到“下一个词”的概率数组。',
              'dot',
            ],
            [
              '03',
              '循环过程',
              '从概率数组里先选出“尽”，再拼回“白日依山尽”，重新跑一遍网络，继续预测下一个词。',
              'loop',
            ],
          ].map(([no, title, body, kind], idx) => (
            <div key={title} className="relative grid min-h-[24rem] grid-rows-[auto_auto_1fr] rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
              <div className="text-sm font-black tracking-[0.18em] text-primary">{no}</div>
              <div className="mt-2 text-lg font-black text-[color:var(--text-strong)]">{title}</div>
              <p className="mt-3 text-base leading-7 text-[color:var(--slide-body)]">{body}</p>
              <div className="mt-4 flex items-center rounded-xl border border-border-dark bg-black/10 p-3">
                {kind === 'matrix' ? (
                  <svg viewBox="0 0 320 110" className="h-40 w-full">
                    <rect x="10" y="22" width="86" height="46" rx="12" fill="rgba(14,165,233,0.18)" stroke="#38bdf8" />
                    <text x="53" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="800">用户输入</text>
                    <path d="M102 45 H128" stroke="#f97316" strokeWidth="4" />
                    <path d="M122 35 L138 45 L122 55" fill="none" stroke="#f97316" strokeWidth="4" />
                    <rect x="138" y="18" width="70" height="54" rx="12" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" />
                    <text x="173" y="38" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">拆成</text>
                    <text x="173" y="58" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Token</text>
                    <text x="173" y="89" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">["白","日","依","山"]</text>
                    <path d="M214 45 H238" stroke="#f97316" strokeWidth="4" />
                    <path d="M232 35 L248 45 L232 55" fill="none" stroke="#f97316" strokeWidth="4" />
                    <rect x="248" y="10" width="62" height="70" rx="12" fill="rgba(34,197,94,0.16)" stroke="#22c55e" />
                    <path d="M268 18 V72 M288 18 V72 M248 34 H310 M248 50 H310 M248 66 H310" stroke="rgba(134,239,172,0.35)" strokeWidth="2" />
                    <text x="279" y="98" textAnchor="middle" fill="#86efac" fontSize="14" fontWeight="800">输入矩阵</text>
                  </svg>
                ) : null}
                {kind === 'dot' ? (
                  <svg viewBox="0 0 320 110" className="h-40 w-full">
                    <rect x="8" y="20" width="72" height="62" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" />
                    <text x="44" y="44" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">输入</text>
                    <text x="44" y="63" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">矩阵</text>
                    <text x="104" y="56" textAnchor="middle" fill="#f97316" fontSize="34" fontWeight="900">×</text>
                    <rect x="124" y="12" width="88" height="78" rx="12" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" />
                    <path d="M153 18 V84 M182 18 V84 M124 37 H212 M124 58 H212" stroke="rgba(253,224,71,0.35)" strokeWidth="2" />
                    <text x="168" y="104" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">词汇表矩阵（约10万）</text>
                    <text x="232" y="56" textAnchor="middle" fill="#f97316" fontSize="34" fontWeight="900">=</text>
                    <rect x="252" y="20" width="56" height="62" rx="12" fill="rgba(34,197,94,0.16)" stroke="#22c55e" />
                    <rect x="264" y="31" width="30" height="8" rx="4" fill="#22c55e" />
                    <rect x="264" y="47" width="22" height="8" rx="4" fill="#fbbf24" />
                    <rect x="264" y="63" width="12" height="8" rx="4" fill="#38bdf8" />
                    <text x="280" y="104" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="700">概率数组</text>
                  </svg>
                ) : null}
                {kind === 'loop' ? (
                  <svg viewBox="0 0 320 110" className="h-40 w-full">
                    <rect x="8" y="28" width="80" height="34" rx="12" fill="rgba(34,197,94,0.16)" stroke="#22c55e" />
                    <text x="48" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="800">选出“尽”</text>
                    <rect x="104" y="28" width="116" height="34" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" />
                    <text x="162" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">拼回“白日依山尽”</text>
                    <rect x="238" y="28" width="72" height="34" rx="12" fill="rgba(249,115,22,0.16)" stroke="#f97316" />
                    <text x="274" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="800">再预测</text>
                    <path d="M88 45 H104 M220 45 H238" stroke="#f97316" strokeWidth="4" />
                    <path d="M76 78 C110 104, 220 104, 282 78" fill="none" stroke="#a855f7" strokeWidth="4" strokeDasharray="8 6" />
                    <path d="M276 66 L294 74 L280 86" fill="none" stroke="#a855f7" strokeWidth="4" />
                    <text x="174" y="102" textAnchor="middle" fill="#d8b4fe" fontSize="13" fontWeight="700">继续循环预测下一个词</text>
                  </svg>
                ) : null}
              </div>
              {idx < 2 ? <div className="pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 text-2xl font-black text-primary">→</div> : null}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
          <div className="text-lg font-black text-[color:var(--text-strong)]">输入矩阵 × 词表矩阵 = 概率数组</div>
          <div className="mt-4 grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-4">
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-4">
              <div className="text-sm font-black tracking-[0.16em] text-sky-300">输入矩阵</div>
              <div className="mt-3 space-y-2 font-mono text-base text-[color:var(--text-strong)]">
                <div>[0.12, -0.33, 0.91, ...]</div>
                <div>[0.45, 0.08, -0.27, ...]</div>
                <div>[0.77, -0.04, 0.63, ...]</div>
              </div>
            </div>

            <div className="text-center text-5xl font-black text-primary">×</div>

            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4">
              <div className="text-sm font-black tracking-[0.16em] text-amber-300">整个词汇表矩阵</div>
              <div className="mt-3 grid grid-cols-[0.9fr_1fr] gap-3">
                <div className="space-y-2 font-mono text-sm text-[color:var(--slide-body)]">
                  <div>“奥运”</div>
                  <div>“游戏”</div>
                  <div>“苹果”</div>
                  <div>...</div>
                </div>
                <div className="space-y-2 font-mono text-sm text-[color:var(--text-strong)]">
                  <div>[0.08, 0.44, ...]</div>
                  <div>[0.71, -0.12, ...]</div>
                  <div>[0.20, 0.31, ...]</div>
                  <div>[...]</div>
                </div>
              </div>
            </div>

            <div className="text-center text-5xl font-black text-primary">=</div>

            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
              <div className="text-sm font-black tracking-[0.16em] text-emerald-300">Next Token 概率数组</div>
              <div className="mt-3 space-y-3 text-base text-[color:var(--slide-body)]">
                <div className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[color:var(--text-strong)]">奥</span>
                  <div className="h-3 flex-1 rounded-full bg-white/10">
                    <div className="h-3 w-[78%] rounded-full bg-emerald-300" />
                  </div>
                  <span className="font-mono text-emerald-300">0.78</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[color:var(--text-strong)]">游</span>
                  <div className="h-3 flex-1 rounded-full bg-white/10">
                    <div className="h-3 w-[16%] rounded-full bg-amber-300" />
                  </div>
                  <span className="font-mono text-amber-300">0.16</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[color:var(--text-strong)]">苹</span>
                  <div className="h-3 flex-1 rounded-full bg-white/10">
                    <div className="h-3 w-[6%] rounded-full bg-sky-300" />
                  </div>
                  <span className="font-mono text-sky-300">0.06</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
              采样一个词（如“奥”）
            </div>
            <div className="text-2xl font-black text-primary">→</div>
            <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
              拼回上下文
            </div>
            <div className="text-2xl font-black text-primary">→</div>
            <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
              再跑一遍网络
            </div>
            <div className="text-2xl font-black text-primary">→</div>
            <div className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-base font-black text-primary">
              继续预测下一个词
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PretrainingFlowVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-semibold text-[color:var(--slide-body)]">
          目标：让模型拥有全世界知识与基础逻辑，产出 Base Model（聪明但不擅长对话）。
        </div>
        <div className="grid grid-cols-4 items-center gap-2">
          {[
            ['数据收集', '维基百科 / GitHub / 电子书 / Common Crawl，数十万亿 Token'],
            ['数据清洗', '剔除广告、乱码、低质文本，保留高质量语料'],
            ['开始炼丹', '上万 GPU 跑 Next-Token Prediction，算 Loss 并反向更新参数'],
            ['长期训练', '反复几个月，矩阵被“盘出形状”，知识压入参数'],
          ].map(([t, b], idx) => (
            <div key={t} className="relative rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
              <div className="text-base font-black text-[color:var(--text-strong)]">{t}</div>
              <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">{b}</p>
              {idx < 3 ? <div className="pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 text-2xl font-black text-primary">→</div> : null}
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-base leading-8 text-[color:var(--slide-body)]">
          直观理解：预训练像“填鸭式读书”，它会了很多知识，但还不懂“按用户问题规矩作答”。
        </div>
      </div>
    </div>
  );
}

function SftFlowVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          目标：把“会接龙”的读书人，微调成“有问必答、格式可控”的助手。
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-base font-black text-[color:var(--text-strong)]">人工写答案</div>
            <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">专家手写高质量 Prompt + Response，构建精品 QA 对。</p>
          </div>
          <div className="text-2xl font-black text-primary">→</div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-base font-black text-[color:var(--text-strong)]">监督微调</div>
            <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">用 QA 对约束模型输出风格，修正“一路接龙”的行为分布。</p>
          </div>
          <div className="text-2xl font-black text-primary">→</div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-base font-black text-[color:var(--text-strong)]">得到助手模型</div>
            <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">权重小幅迁移（Fine-Tuning），对话能力显著提升。</p>
          </div>
        </div>
        <div className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-base leading-8 text-[color:var(--slide-body)]">
          垂类模型常见路径：拿开源 Base Model，直接从 SFT 开始做领域化能力建设。
        </div>
      </div>
    </div>
  );
}

function RlhfLoopVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          目标：让模型不仅“答对”，还要“答得像人、答得安全、答得有用”。
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-base font-black text-[color:var(--text-strong)]">第一步：训练裁判（Reward Model）</div>
            <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">
              同题生成 A/B/C/D 多个回答，人类标注排序优劣；再用排序数据训练“裁判模型”，让它学会自动打分。
            </p>
          </div>
          <div className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
            <div className="text-base font-black text-[color:var(--text-strong)]">第二步：PPO 强化学习</div>
            <p className="mt-2 text-base leading-8 text-[color:var(--slide-body)]">
              主模型海量作答，裁判模型持续打分；主模型通过强化学习持续调权重，朝更高分方向迭代。
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-base leading-8 text-[color:var(--slide-body)]">
          结果：模型更会分点表达、更礼貌、对敏感问题更稳妥，这通常是顶级商用模型的关键差异。
        </div>
      </div>
    </div>
  );
}

function BenchmarkBoardVisual() {
  const rows = [
    ['MMLU', '综合文化课（57 学科）', '顶级模型常见约 88%'],
    ['HumanEval', '代码补全 + 测试通过率', '顶级模型常见约 90%'],
    ['GSM8K', '小学奥数与多步推理', '顶级模型可达 95%+'],
    ['HLE', '人类智识绝对边界（3000题/100+学科）', '初期顶尖模型低于 10%'],
  ];
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <div className="grid h-full grid-rows-[auto_1fr_auto_auto] gap-3">
        <div className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-base font-semibold text-[color:var(--slide-body)]">
          理解方式：就像标准化“模拟题库”，用统一试卷给大模型跑分。
        </div>
        <div className="overflow-hidden rounded-xl border border-border-dark bg-[color:var(--slide-card)]">
          <div className="grid grid-cols-[1.1fr_2.1fr_1.4fr] border-b border-border-dark bg-black/15 px-3 py-2 text-base font-black text-[color:var(--text-strong)]">
            <div>榜单</div>
            <div>测什么</div>
            <div>怎么看</div>
          </div>
          {rows.map(([a, b, c]) => (
            <div key={a} className="grid grid-cols-[1.1fr_2.1fr_1.4fr] border-b border-border-dark px-3 py-2.5 text-base text-[color:var(--slide-body)] last:border-b-0">
              <div className="font-bold text-[color:var(--text-strong)]">{a}</div>
              <div>{b}</div>
              <div>{c}</div>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl border border-border-dark bg-black/10 p-2">
          <img src="/assets/2.0.png" alt="大模型考试榜单图" className="h-64 w-full rounded object-contain" />
        </div>
        <div className="rounded-lg border border-border-dark bg-[color:var(--slide-card)] px-3 py-2 text-base leading-8 text-[color:var(--slide-body)]">
          发布会里的“碾压”分数，本质都是在这些公开基准上对比不同模型的知识、代码、推理能力。
        </div>
      </div>
    </div>
  );
}

function IdVsVectorVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-4">
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
        <div className="text-base font-black text-rose-200">编号系统</div>
        <div className="mt-3 space-y-2 text-base text-[color:var(--slide-body)]">
          <p>猫 = 1</p>
          <p>狗 = 2</p>
          <p>汽车 = 3</p>
        </div>
        <div className="mt-4 text-sm leading-6 text-[color:var(--slide-body)]">只能区分“谁是谁”，无法表达“谁更像谁”。</div>
      </div>
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
        <div className="text-base font-black text-emerald-200">向量系统</div>
        <div className="mt-3 space-y-2 text-sm font-mono text-[color:var(--slide-body)]">
          <p>狗 = [0.2, 0.9, 0.8]</p>
          <p>狼 = [0.6, -0.9, 0.8]</p>
          <p>猫 = [-0.5, 0.7, -0.8]</p>
        </div>
        <div className="mt-4 text-sm leading-6 text-[color:var(--slide-body)]">可以用距离表达语义关系，支持后续计算。</div>
      </div>
    </div>
  );
}

function SemanticMapVisual() {
  return (
    <div className="h-full rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
      <svg viewBox="0 0 560 360" className="h-full w-full">
        <defs>
          <linearGradient id="axisFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#475569" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#475569" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <line x1="70" y1="290" x2="510" y2="290" stroke="url(#axisFade)" strokeWidth="2" />
        <line x1="70" y1="290" x2="70" y2="55" stroke="url(#axisFade)" strokeWidth="2" />
        <line x1="70" y1="290" x2="190" y2="120" stroke="url(#axisFade)" strokeWidth="2" />

        <Point x={320} y={108} label="狗" color="#22c55e" />
        <Point x={350} y={232} label="狼" color="#38bdf8" />
        <Point x={170} y={150} label="猫" color="#f97316" />

        <line x1="320" y1="108" x2="350" y2="232" stroke="#a3e635" strokeDasharray="5 5" strokeWidth="1.5" />
        <line x1="320" y1="108" x2="170" y2="150" stroke="#fb7185" strokeDasharray="5 5" strokeWidth="1.5" />

        <text x="405" y="302" fill="#cbd5e1" fontSize="15">X: 体型大小</text>
        <text x="12" y="54" fill="#cbd5e1" fontSize="15">Y: 驯化程度</text>
        <text x="190" y="102" fill="#cbd5e1" fontSize="15">Z: 物种类别</text>
      </svg>
    </div>
  );
}

function Point({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill={color} opacity="0.92" />
      <text x={x + 13} y={y + 5} fill="#e2e8f0" fontSize="16" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

function SlideVisual({ slide }: { slide: SlideRecord }) {
  switch (slide.visual.type) {
    case 'prediction-bars':
      return <PredictionBarsVisual />;
    case 'token-flow':
      return <TokenFlowVisual />;
    case 'id-vs-vector':
      return <IdVsVectorVisual />;
    case 'semantic-map':
      return <SemanticMapVisual />;
    case 'sentence-matrix':
      return <SentenceMatrixVisual />;
    case 'barcode-vs-radar':
      return <BarcodeVsRadarVisual />;
    case 'language-radar':
      return <LanguageRadarVisual />;
    case 'feature-space':
      return <FeatureSpaceVisual />;
    case 'semantic-distance':
      return <SemanticDistanceVisual />;
    case 'high-dim':
      return <HighDimVisual />;
    case 'matrix-grid':
      return <MatrixGridVisual />;
    case 'vector-magic':
      return <VectorMagicVisual />;
    case 'token-id-flow':
      return <TokenIdFlowVisual />;
    case 'distribution-hypothesis':
      return <DistributionHypothesisVisual />;
    case 'regression-fit':
      return <RegressionFitVisual />;
    case 'fit-iterations':
      return <FitIterationsVisual />;
    case 'gradient-valley':
      return <GradientValleyVisual />;
    case 'vector-transform':
      return <VectorTransformVisual />;
    case 'matrix-multiply':
      return <MatrixMultiplyVisual />;
    case 'feature-engineering':
      return <FeatureEngineeringVisual />;
    case 'cpu-gpu-compare':
      return <CpuGpuCompareVisual />;
    case 'cpu-only':
      return <CpuOnlyVisual />;
    case 'gpu-only':
      return <GpuOnlyVisual />;
    case 'neural-network':
      return <NeuralNetworkVisual />;
    case 'neural-network-apps':
      return <NeuralNetworkAppsVisual />;
    case 'attention-links':
      return <AttentionLinksVisual />;
    case 'parameter-scale':
      return <ParameterScaleVisual />;
    case 'parameter-tradeoff':
      return <ParameterTradeoffVisual />;
    case 'parameter-deploy':
      return <ParameterDeployVisual />;
    case 'context-window':
      return <ContextWindowVisual />;
    case 'parameter-distill':
      return <ParameterDistillVisual />;
    case 'model-name-case':
      return <ModelNameCaseVisual />;
    case 'thought-question':
      return <ThoughtQuestionVisual />;
    case 'industry-ecosystem':
      return <IndustryEcosystemVisual slide={slide} />;
    case 'industry-tiers':
      return <IndustryTiersVisual slide={slide} />;
    case 'prompt-engineering':
      return <PromptEngineeringVisual slide={slide} />;
    case 'rag-application':
      return <RagApplicationVisual slide={slide} />;
    case 'agent-workflow':
      return <AgentWorkflowVisual slide={slide} />;
    case 'workflow-tool':
      return <WorkflowToolVisual slide={slide} />;
    case 'function-calling':
      return <FunctionCallingVisual slide={slide} />;
    case 'skill-orchestration':
      return <SkillOrchestrationVisual slide={slide} />;
    case 'mcp-protocol':
      return <McpProtocolVisual slide={slide} />;
    case 'react-loop':
      return <ReactLoopVisual slide={slide} />;
    case 'outline-placeholder':
      return <OutlinePlaceholderVisual />;
    case 'generation-mechanism':
      return <GenerationMechanismVisual />;
    case 'pretraining-flow':
      return <PretrainingFlowVisual />;
    case 'sft-flow':
      return <SftFlowVisual />;
    case 'rlhf-loop':
      return <RlhfLoopVisual />;
    case 'benchmark-board':
      return <BenchmarkBoardVisual />;
    default:
      throw new Error(`Unknown visual type: ${(slide.visual as { type: string }).type}`);
  }
}

export function SlideLayoutRenderer({ slide }: { slide: SlideRecord }) {
  if (slide.layout === 'focus') {
    return (
      <div className="grid h-full grid-cols-[1.2fr_1fr] gap-8">
        <div className="flex min-h-0 flex-col rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-8">
          <SlideTitle slide={slide} />
          <div className="mt-8 grid gap-4">
            {slide.points.map((point) => (
              <div key={point.title} className="rounded-2xl border border-border-dark bg-[color:var(--slide-card)] p-4">
                <h3 className="text-xl font-black text-[color:var(--text-strong)]">{point.title}</h3>
                <p className="mt-3 text-lg leading-9 text-[color:var(--slide-body)]">{point.body}</p>
                {slide.id === 'slide-2' && point.title === '维度足够多，含义就能被装进去' ? (
                  <div className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-4">
                    <div className="flex items-center justify-between gap-3 text-center">
                      <div className="flex-1 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-3">
                        <div className="text-sm font-black tracking-[0.16em] text-sky-300">维度变多</div>
                        <div className="mt-2 font-mono text-base text-[color:var(--text-strong)]">[x₁, x₂, x₃, ..., xₙ]</div>
                      </div>
                      <div className="text-2xl font-black text-primary">→</div>
                      <div className="flex-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-3">
                        <div className="text-sm font-black tracking-[0.16em] text-emerald-300">表达更完整</div>
                        <div className="mt-2 text-base font-black text-[color:var(--text-strong)]">语义关系 / 细微差别 / 语境含义</div>
                      </div>
                    </div>
                    <div className="mt-3 text-center font-mono text-base text-[color:var(--text-strong)]">
                      维度越充分，语义表达能力越强
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          {slide.bottomNote ? (
            <div className="mt-4 rounded-xl border border-primary/30 bg-[color:var(--slide-note)] px-4 py-3 text-sm text-[color:var(--slide-body)]">{slide.bottomNote}</div>
          ) : null}
        </div>
        <SlideVisual slide={slide} />
      </div>
    );
  }

  if (slide.layout === 'flow') {
    const isMatrix = slide.visual.type === 'matrix-grid';
    const isGeneration = slide.visual.type === 'generation-mechanism';
    const isContextWindow = slide.visual.type === 'context-window';
    return (
      <div className={`grid h-full ${isMatrix ? 'grid-rows-[auto_auto_1fr_auto] gap-4' : 'grid-rows-[auto_auto_1fr_auto] gap-6'}`}>
        <SlideTitle slide={slide} />
        <div className={`grid ${isMatrix ? 'grid-cols-3 gap-3' : isGeneration ? 'grid-cols-2 gap-3' : isContextWindow ? 'grid-cols-2 gap-4' : 'grid-cols-3 gap-4'}`}>
          {slide.points.map((point) => (
            <div key={point.title} className="rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-4">
              <h3 className={`${isMatrix ? 'text-lg' : isGeneration ? 'text-lg' : 'text-xl'} font-black text-[color:var(--text-strong)]`}>{point.title}</h3>
              <p className={`${isMatrix ? 'mt-2 text-base leading-7' : isGeneration ? 'mt-2 text-base leading-7' : 'mt-3 text-lg leading-8'} whitespace-pre-line text-[color:var(--slide-body)]`}>{point.body}</p>
            </div>
          ))}
        </div>
        <SlideVisual slide={slide} />
        {slide.bottomNote ? (
          <div className="rounded-xl border border-primary/30 bg-[color:var(--slide-note)] px-4 py-3 text-sm text-[color:var(--slide-body)]">{slide.bottomNote}</div>
        ) : null}
      </div>
    );
  }

  if (slide.layout === 'contrast') {
    const isRegression = slide.visual.type === 'regression-fit';
    const isComputeArch = slide.visual.type === 'cpu-only' || slide.visual.type === 'gpu-only';
    const isNeural = slide.visual.type === 'neural-network';
    return (
      <div className="grid h-full grid-rows-[auto_1fr] gap-6">
        <SlideTitle slide={slide} />
        <div
          className={`grid h-full ${
            isNeural ? 'grid-cols-[0.5fr_1.5fr]' : isComputeArch ? 'grid-cols-[0.58fr_1.42fr]' : isRegression ? 'grid-cols-[0.72fr_1.28fr]' : 'grid-cols-[0.95fr_1.05fr]'
          } gap-6`}
        >
          <div className={isRegression ? 'space-y-3' : 'space-y-4'}>
            {slide.points.map((point) => (
              <div key={point.title} className={`rounded-2xl border border-border-dark bg-[var(--slide-surface)] ${isRegression ? 'p-3.5' : 'p-4'}`}>
                <h3 className={`${isRegression ? 'text-lg' : 'text-xl'} font-black text-[color:var(--text-strong)]`}>{point.title}</h3>
                {isRegression && point.title === '数学公式' ? (
                  <div className="mt-3">
                    <div className="rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4">
                      <div className="text-center text-5xl font-black tracking-tight text-[color:var(--text-strong)]">
                        y = <span className="text-sky-300">a</span>x + <span className="text-amber-300">b</span>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-base leading-7 text-[color:var(--slide-body)]">
                      <div className="rounded-xl border border-sky-400/20 bg-sky-500/10 px-4 py-3">
                        <span className="font-black text-sky-300">a</span> 是权重
                      </div>
                      <div className="rounded-xl border border-amber-400/20 bg-amber-500/10 px-4 py-3">
                        <span className="font-black text-amber-300">b</span> 是偏移
                      </div>
                    </div>
                    <p className="mt-3 text-base leading-7 text-[color:var(--slide-body)]">y 是房价，x 是面积。</p>
                  </div>
                ) : isRegression && point.title === '核心任务' ? (
                  <div className="mt-2">
                    <p className="text-base leading-7 text-[color:var(--slide-body)]">{point.body}</p>
                    <div className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3">
                      <div className="text-sm font-black tracking-[0.16em] text-emerald-300">正样本数据</div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-[color:var(--slide-body)]">
                        {[
                          ['89㎡', '118万'],
                          ['96㎡', '126万'],
                          ['105㎡', '138万'],
                          ['118㎡', '151万'],
                        ].map(([area, price]) => (
                          <div key={`${area}-${price}`} className="rounded-lg border border-border-dark bg-black/10 px-3 py-2">
                            面积 {area} {'->'} 售价 {price}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className={`${isRegression ? 'mt-2 text-base leading-7' : 'mt-3 text-lg leading-9'} text-[color:var(--slide-body)]`}>{point.body}</p>
                )}
              </div>
            ))}
          </div>
          <SlideVisual slide={slide} />
        </div>
      </div>
    );
  }

  if (slide.layout === 'space-map') {
    const isFeatureSpace = slide.visual.type === 'feature-space';
    return (
      <div className={`grid h-full gap-6 ${isFeatureSpace ? 'grid-cols-[0.82fr_1.38fr]' : 'grid-cols-[1fr_1.15fr]'}`}>
        <div className={`flex flex-col rounded-2xl border border-border-dark bg-[var(--slide-surface)] ${isFeatureSpace ? 'p-4' : 'p-6'}`}>
          <SlideTitle slide={slide} />
          <div className={`${isFeatureSpace ? 'mt-4 space-y-3' : 'mt-6 space-y-4'}`}>
            {slide.points.map((point) => (
              <div key={point.title} className="rounded-xl border border-border-dark bg-[color:var(--slide-card)] p-3">
                <h3 className={`${isFeatureSpace ? 'text-base' : 'text-lg'} font-black text-[color:var(--text-strong)]`}>{point.title}</h3>
                <p className={`${isFeatureSpace ? 'mt-1 text-sm leading-6' : 'mt-2 text-base leading-8'} text-[color:var(--slide-body)]`}>{point.body}</p>
              </div>
            ))}
          </div>
          {slide.bottomNote ? (
            <div className="mt-4 rounded-xl border border-primary/30 bg-[color:var(--slide-note)] px-4 py-3 text-sm text-[color:var(--slide-body)]">{slide.bottomNote}</div>
          ) : null}
        </div>
        <SlideVisual slide={slide} />
      </div>
    );
  }

  if (slide.layout === 'full') {
    return (
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-6">
        <SlideTitle slide={slide} />
        <SlideVisual slide={slide} />
        {slide.bottomNote ? (
          <div className="rounded-xl border border-primary/30 bg-[color:var(--slide-note)] px-4 py-3 text-sm text-[color:var(--slide-body)]">{slide.bottomNote}</div>
        ) : null}
      </div>
    );
  }

  throw new Error(`Unknown slide layout: ${(slide as { layout: string }).layout}`);
}

function Footer() {
  return (
    <footer className="flex h-8 shrink-0 items-center justify-between border-t border-border-dark bg-surface-dark px-4 text-[10px] font-medium text-[color:var(--text-muted)]">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Cloud className="h-3.5 w-3.5" /> 所有更改已保存
        </span>
        <span className="flex items-center gap-1">
          <Languages className="h-3.5 w-3.5" /> 语言: 简体中文
        </span>
      </div>
      <div className="flex items-center gap-4">
        <span className="cursor-pointer transition-colors hover:text-primary">键盘快捷键</span>
        <span className="cursor-pointer transition-colors hover:text-primary">帮助中心</span>
        <div className="flex items-center gap-2">
          <span>缩放: 75%</span>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-background-dark">
            <div className="h-full w-3/4 bg-primary"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PresentationShell() {
  const [activeSlideId, setActiveSlideId] = useState(() => {
    if (typeof window === 'undefined') {
      return orderedSlideIds[0];
    }

    const saved = window.localStorage.getItem('active_slide_id');
    if (saved && saved in slidesById) {
      return saved;
    }

    return orderedSlideIds[0];
  });
  const [imagePreview, setImagePreview] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    window.localStorage.setItem('active_slide_id', activeSlideId);
  }, [activeSlideId]);

  useEffect(() => {
    function handleDoubleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      const src = target.currentSrc || target.src;
      if (!src) return;
      event.preventDefault();
      setImagePreview({ src, alt: target.alt || '图片预览' });
    }

    document.addEventListener('dblclick', handleDoubleClick);
    return () => {
      document.removeEventListener('dblclick', handleDoubleClick);
    };
  }, []);

  useEffect(() => {
    if (!imagePreview) return;
    function handleEsc(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setImagePreview(null);
      }
    }
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [imagePreview]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background-dark font-sans text-slate-100 antialiased">
      <Header activeSlideId={activeSlideId} onSelectSlide={setActiveSlideId} />
      <main className="flex flex-1 overflow-hidden">
        <SidebarSection activeSlideId={activeSlideId} onSelectSlide={setActiveSlideId} />
        <MainCanvas activeSlideId={activeSlideId} />
      </main>
      <Footer />
      {imagePreview ? (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setImagePreview(null)}
        >
          <div className="relative flex max-h-full w-full max-w-7xl items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <img
              src={imagePreview.src}
              alt={imagePreview.alt}
              className="max-h-[88vh] w-full rounded-xl border border-white/15 bg-black/20 object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setImagePreview(null)}
              className="absolute right-3 top-3 rounded-lg border border-white/20 bg-black/40 px-3 py-1 text-sm font-semibold text-white transition hover:bg-black/60"
            >
              关闭
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
