import { useMemo, useState } from 'react';
import { Expand, Film, Images, PlayCircle } from 'lucide-react';
import {
  AALOK_VIDEO_POSTER,
  AALOK_VIDEO_URL,
  FIELD_STORIES,
  STORY_TAGS,
} from '../data/fieldStories';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/gallery';
import { useStore } from '../hooks/useStore';

interface GalleryPageProps {
  onNavigate: (to: string) => void;
}

const PHOTO_CATEGORIES: ReadonlyArray<'All' | GalleryPhoto['category']> = [
  'All',
  'Field Demo',
  'Crop Stand',
  'Harvest & Pods',
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const { setLightboxIndex } = useStore();
  const [section, setSection] = useState<'stories' | 'live'>('stories');
  const [storyTag, setStoryTag] = useState<string>('All');
  const [photoCat, setPhotoCat] = useState<'All' | GalleryPhoto['category']>('All');

  const visibleStories = useMemo(() => {
    if (storyTag === 'All') return FIELD_STORIES;
    return FIELD_STORIES.filter((s) => s.tag === storyTag);
  }, [storyTag]);

  const visiblePhotos = useMemo(() => {
    const pairs = GALLERY_PHOTOS.map((photo, originalIndex) => ({ photo, originalIndex }));
    if (photoCat === 'All') return pairs;
    return pairs.filter(({ photo }) => photo.category === photoCat);
  }, [photoCat]);

  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-6 sm:space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-200">
        <div>
          <div className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 sm:mb-2">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-forest-800">
              Home
            </button>
            <span>/</span>
            <span className="text-ink font-semibold">Gallery</span>
          </div>
          <h1 className="fluid-page-title font-display font-extrabold text-ink">
            Field Demos, Harvest Stories &amp; Gallery
          </h1>
          <p className="text-sm text-stone-600 mt-1.5 max-w-2xl">
            Watch the live Aalok Barley field demo video and browse{' '}
            <strong>{FIELD_STORIES.length} documented field stories</strong> plus all{' '}
            <strong>{GALLERY_PHOTOS.length} official website photos</strong>.
          </p>
        </div>

        <div className="inline-flex rounded-2xl bg-white p-1 border border-stone-200 shadow-sm self-start md:self-auto">
          <button
            type="button"
            onClick={() => setSection('stories')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-colors ${
              section === 'stories' ? 'bg-forest-800 text-white' : 'text-stone-600 hover:text-ink'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Field Stories ({FIELD_STORIES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('live')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-colors ${
              section === 'live' ? 'bg-forest-800 text-white' : 'text-stone-600 hover:text-ink'
            }`}
          >
            <Images className="w-3.5 h-3.5" />
            <span>Site Photos ({GALLERY_PHOTOS.length})</span>
          </button>
        </div>
      </div>

      {/* Featured Aalok Barley Demo Video */}
      <section className="bg-white rounded-4xl border border-stone-200 p-5 sm:p-6 shadow-sm grid lg:grid-cols-12 gap-6 items-center">
        <div className="min-w-0 lg:col-span-7 rounded-3xl overflow-hidden bg-forest-900 border border-stone-200 aspect-video">
          <video
            controls
            preload="metadata"
            poster={AALOK_VIDEO_POSTER}
            className="w-full h-full object-cover"
          >
            <source src={AALOK_VIDEO_URL} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
        <div className="min-w-0 lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-harvest-50 text-harvest-600 border border-harvest-100 text-[11px] font-bold uppercase tracking-wider">
            <PlayCircle className="w-3.5 h-3.5" />
            <span>Featured Field Video</span>
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink leading-tight">
            Aalok Research Barley — Live Field Showcase
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Real harvest-stage panicles, uniform non-lodging plant height, and farmer demonstration
            footage from Aalok Research Barley plots (130–135 days duration).
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="btn-shine px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold"
            >
              Explore Seed Products
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-ink text-xs font-bold"
            >
              Request Bulk Quote
            </button>
          </div>
        </div>
      </section>

      {section === 'stories' ? (
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter field stories">
            {STORY_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={storyTag === tag}
                onClick={() => setStoryTag(tag)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  storyTag === tag
                    ? 'bg-forest-800 text-white border-forest-800'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-forest-600'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div key={storyTag} className="tab-panel-in grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStories.map((story, idx) => (
              <article
                key={story.id}
                style={{ animationDelay: `${Math.min(idx, 11) * 24}ms` }}
                className="card-animate card-contain group linen-surface rounded-3xl border border-stone-200 hover:border-forest-600 overflow-hidden shadow-sm hover:shadow-md transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="aspect-[16/10] bg-stone-100 overflow-hidden relative">
                  <img
                    src={story.img}
                    alt={story.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-forest-900/90 text-white text-[11px] font-semibold">
                    {story.crop}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-harvest-500 text-forest-900 text-[11px] font-bold">
                    {story.duration}
                  </span>
                </div>
                <div className="p-5 flex-1 space-y-1.5">
                  <h3 className="font-display font-bold text-base text-ink">{story.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{story.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery photos">
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={photoCat === cat}
                onClick={() => setPhotoCat(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  photoCat === cat
                    ? 'bg-forest-800 text-white border-forest-800'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-forest-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div key={photoCat} className="tab-panel-in grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
            {visiblePhotos.map(({ photo, originalIndex }, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(originalIndex)}
                style={{ animationDelay: `${Math.min(idx, 11) * 24}ms` }}
                className="card-animate card-contain group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-stone-200 hover:border-forest-600 bg-white shadow-sm hover:shadow-md text-left transition-[transform,border-color,box-shadow] duration-300 ease-smooth hover:-translate-y-1"
                aria-label={`Open ${photo.title}`}
              >
                <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-smooth group-hover:scale-105"
                  />
                </div>
                <div className="absolute top-1.5 sm:top-3 left-1.5 sm:left-3 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-forest-900/90 text-white text-[9px] sm:text-[11px] font-semibold">
                  {photo.category}
                </div>
                <div className="hidden sm:flex absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-forest-900 items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-sm">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="p-2.5 sm:p-4">
                  <div className="font-display font-bold text-xs sm:text-sm text-ink truncate sm:whitespace-normal">{photo.title}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
