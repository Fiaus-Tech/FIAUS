import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { localAsset, imgFallback } from '../home/ProjectsShowcase';

export default function ProjectModal({ project, isOpen, onClose, initialIndex = 0 }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const { isRTL, language } = useLanguage();

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex, project]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, project]);

  if (!isOpen || !project) return null;

  const screenshots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ title: project.title, titleAr: project.titleAr, url: project.coverImage }];

  const currentScreenshot = screenshots[activeIndex] || screenshots[0] || {};
  const localizedProjectTitle = language === 'ar' && project.titleAr ? project.titleAr : project.title;
  const localizedCategory = language === 'ar' && project.categoryAr ? project.categoryAr : project.category;
  
  const localizedShotTitle = language === 'ar' && currentScreenshot.titleAr
    ? currentScreenshot.titleAr
    : (currentScreenshot.title || (language === 'ar' && currentScreenshot.captionAr ? currentScreenshot.captionAr : currentScreenshot.caption) || localizedProjectTitle);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={localizedProjectTitle} onClick={onClose}>
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-navy-900" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-navy-850">
          <div>
            {localizedCategory && (
              <span className="text-xs uppercase tracking-wider font-bold text-brand-600 dark:text-brand-400 block">
                {localizedCategory}
              </span>
            )}
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {localizedProjectTitle}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary btn-sm hidden sm:inline-flex"
              >
                <span>{language === 'ar' ? 'معاينة حية' : 'Live Demo'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="rounded-lg bg-slate-100 p-1.5 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-navy-800 dark:text-slate-400 dark:hover:text-white"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Screenshot Display */}
        <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-hidden bg-slate-950 p-3 sm:min-h-[440px] sm:p-6">
          {currentScreenshot.url ? (
            <img
              src={localAsset(currentScreenshot.url)} onError={imgFallback}
              alt={localizedShotTitle}
              width="1280"
              height="800"
              decoding="async"
              className="max-h-[60vh] max-w-full rounded-lg border border-slate-800 object-contain"
            />
          ) : (
            <div className="text-slate-400 text-sm">No image available</div>
          )}

          {/* Navigation Arrows */}
          {screenshots.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-white transition-colors hover:bg-black"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-white transition-colors hover:bg-black"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Image Caption & Counter */}
          <div className="absolute bottom-4 inset-x-0 flex items-center justify-center px-4 pointer-events-none">
            <div className="rounded-full border border-white/15 bg-black/80 px-4 py-1.5 text-xs font-semibold text-white">
              {localizedShotTitle} ({activeIndex + 1} / {screenshots.length})
            </div>
          </div>
        </div>

        {/* Thumbnails Navigation Strip */}
        {screenshots.length > 1 && (
          <div className="p-3 bg-slate-50 dark:bg-navy-950 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2.5 overflow-x-auto">
            {screenshots.map((item, idx) => {
              const itemTitle = language === 'ar' && item.titleAr ? item.titleAr : (item.title || `Shot ${idx + 1}`);
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    activeIndex === idx
                      ? 'border-brand-600 ring-2 ring-brand-600/30'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  title={itemTitle}
                >
                  <img
                    src={localAsset(item.url)} onError={imgFallback}
                    alt={itemTitle}
                    width="160"
                    height="112"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

