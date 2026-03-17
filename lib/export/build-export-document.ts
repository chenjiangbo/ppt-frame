import {
  deckTitle,
  navChapters,
  orderedSlideIds,
  slidesById,
  type NavChapter,
  type NavSection,
  type SlideRecord,
} from '../presentation-data';

export type ExportSection = {
  id: string;
  title: string;
  slides: SlideRecord[];
};

export type ExportChapter = {
  id: string;
  title: string;
  sections: ExportSection[];
};

export type ExportDocument = {
  title: string;
  chapters: ExportChapter[];
  orderedSlides: SlideRecord[];
};

function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function buildSection(section: NavSection, seenSlideIds: Set<string>): ExportSection {
  invariant(section.slideIds && section.slideIds.length > 0, `Section "${section.title}" does not contain any slideIds.`);

  const slides = section.slideIds.map((slideId) => {
    invariant(slideId in slidesById, `Section "${section.title}" references missing slide "${slideId}".`);
    invariant(!seenSlideIds.has(slideId), `Slide "${slideId}" is referenced more than once in navChapters.`);
    seenSlideIds.add(slideId);
    return slidesById[slideId];
  });

  return {
    id: section.id,
    title: section.title,
    slides,
  };
}

function buildChapter(chapter: NavChapter, seenSlideIds: Set<string>): ExportChapter {
  invariant(chapter.sections && chapter.sections.length > 0, `Chapter "${chapter.title}" does not contain any sections.`);

  return {
    id: chapter.id,
    title: chapter.title,
    sections: chapter.sections.map((section) => buildSection(section, seenSlideIds)),
  };
}

function assertSlidePagination(slide: SlideRecord, index: number, total: number) {
  const currentPageMatch = slide.currentPage.match(/^(\d+)\s*\/\s*(\d+)$/);
  invariant(currentPageMatch, `Slide "${slide.id}" has invalid currentPage format "${slide.currentPage}".`);

  const [, currentPage, totalPages] = currentPageMatch;
  invariant(Number(currentPage) === index + 1, `Slide "${slide.id}" currentPage "${slide.currentPage}" does not match its actual order ${index + 1}.`);
  invariant(Number(totalPages) === total, `Slide "${slide.id}" currentPage total "${slide.currentPage}" does not match total slide count ${total}.`);

  const footerPageMatch = slide.footerPage.match(/^PAGE\s+(\d+)$/);
  invariant(footerPageMatch, `Slide "${slide.id}" has invalid footerPage format "${slide.footerPage}".`);
  invariant(Number(footerPageMatch[1]) === index + 1, `Slide "${slide.id}" footerPage "${slide.footerPage}" does not match its actual order ${index + 1}.`);
}

export function buildExportDocument(): ExportDocument {
  const seenSlideIds = new Set<string>();
  const chapters = navChapters.map((chapter) => buildChapter(chapter, seenSlideIds));
  const navSlideIds = chapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.slides.map((slide) => slide.id)));

  invariant(
    navSlideIds.length === orderedSlideIds.length,
    `orderedSlideIds length (${orderedSlideIds.length}) does not match navChapters slide count (${navSlideIds.length}).`,
  );

  orderedSlideIds.forEach((slideId, index) => {
    invariant(slideId in slidesById, `orderedSlideIds references missing slide "${slideId}".`);
    invariant(navSlideIds[index] === slideId, `Slide order mismatch at position ${index + 1}: navChapters has "${navSlideIds[index]}", orderedSlideIds has "${slideId}".`);
    assertSlidePagination(slidesById[slideId], index, orderedSlideIds.length);
  });

  const unreferencedSlideIds = Object.keys(slidesById).filter((slideId) => !seenSlideIds.has(slideId));
  invariant(
    unreferencedSlideIds.length === 0,
    `slidesById contains slides not referenced by navChapters: ${unreferencedSlideIds.join(', ')}.`,
  );

  return {
    title: deckTitle,
    chapters,
    orderedSlides: orderedSlideIds.map((slideId) => slidesById[slideId]),
  };
}
