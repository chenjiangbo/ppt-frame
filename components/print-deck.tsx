'use client';

import { useEffect } from 'react';
import { SlideCanvas } from './presentation-shell';
import { buildExportDocument } from '../lib/export/build-export-document';

const exportDocument = buildExportDocument();

export function PrintDeck({ autoprint }: { autoprint: boolean }) {
  useEffect(() => {
    document.documentElement.classList.add('theme-light');

    if (!autoprint) {
      return () => {
        document.documentElement.classList.remove('theme-light');
      };
    }

    const timer = window.setTimeout(() => {
      window.print();
    }, 350);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove('theme-light');
    };
  }, [autoprint]);

  return (
    <main className="min-h-screen bg-[#f3ece6] px-6 py-8 text-[color:var(--text-strong)] print:bg-white print:px-0 print:py-0">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 print:max-w-none print:gap-0">
        <section className="print-page flex min-h-[calc(100vh-4rem)] flex-col justify-between rounded-[28px] bg-[var(--slide-bg)] p-12 shadow-[0_30px_80px_rgba(18,10,6,0.18)] print:min-h-0 print:rounded-none print:shadow-none">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[color:var(--text-soft)]">Export</p>
            <h1 className="mt-6 max-w-4xl text-6xl leading-tight font-black tracking-tight">{exportDocument.title}</h1>
          </div>
          <div className="flex items-center justify-between text-sm font-semibold text-[color:var(--text-muted)]">
            <span>{exportDocument.orderedSlides.length} 页讲座</span>
            <span>含目录 / 幻灯片正文</span>
          </div>
        </section>

        <section className="print-page rounded-[28px] bg-[var(--slide-bg)] p-12 shadow-[0_30px_80px_rgba(18,10,6,0.18)] print:rounded-none print:shadow-none">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[color:var(--text-soft)]">目录</p>
          <div className="mt-8 space-y-8">
            {exportDocument.chapters.map((chapter) => (
              <div key={chapter.id}>
                <h2 className="text-3xl font-black tracking-tight">{chapter.title}</h2>
                <div className="mt-4 space-y-4">
                  {chapter.sections.map((section) => (
                    <div key={section.id} className="rounded-2xl border border-border-dark bg-[var(--slide-surface)] p-5">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-xl font-bold text-[color:var(--text-strong)]">{section.title}</h3>
                        <span className="rounded-full bg-[color:var(--slide-card)] px-3 py-1 text-xs font-bold text-[color:var(--text-muted)]">
                          {section.slides.length} 页
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2 text-base leading-7 text-[color:var(--slide-body)]">
                        {section.slides.map((slide) => (
                          <li key={slide.id}>
                            {slide.code} {slide.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {exportDocument.orderedSlides.map((slide) => (
          <section key={slide.id} className="print-page">
            <div className="mx-auto w-full max-w-[1400px] aspect-[16/9] print:max-w-none">
              <SlideCanvas slide={slide} className="h-full rounded-[28px] shadow-[0_30px_80px_rgba(18,10,6,0.18)] print:rounded-none print:shadow-none" />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
