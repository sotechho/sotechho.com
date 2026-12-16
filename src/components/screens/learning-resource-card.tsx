'use client';

import Image from 'next/image';
import { ExternalLink, ListVideo, Play } from 'lucide-react';
import { useState } from 'react';
import type { LearningResource } from '@/src/lib/data/learning-resources';

type LearningResourceCardProps = {
  resource: LearningResource;
  isAboveFold?: boolean;
};

const LearningResourceCard = ({
  resource,
  isAboveFold = false,
}: LearningResourceCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl =
    resource.thumbnailUrl ??
    (resource.type === 'video'
      ? `https://i.ytimg.com/vi/${resource.videoId}/hqdefault.jpg`
      : undefined);
  const embedUrl =
    resource.type === 'video'
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(resource.videoId)}?autoplay=1`
      : `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(resource.playlistId)}&autoplay=1`;
  const youtubeUrl =
    resource.type === 'video'
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(resource.videoId)}`
      : `https://www.youtube.com/playlist?list=${encodeURIComponent(resource.playlistId)}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#ebebeb] bg-white transition-colors duration-200 hover:border-[#c7c7c7]">
      <div className="group relative aspect-video overflow-hidden bg-[#f5f5f5]">
        {isPlaying ? (
          <iframe
            title={resource.name}
            src={embedUrl}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            {thumbnailUrl ? (
              <Image
                src={thumbnailUrl}
                alt={`Thumbnail for ${resource.name}`}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                loading={isAboveFold ? 'eager' : 'lazy'}
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#f5f5f5] text-[#595959]"
              >
                <ListVideo size={34} strokeWidth={1.5} />
                <span className="text-xs font-medium">Playlist</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${resource.name}`}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/10 transition-colors hover:bg-black/20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#005fcc]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111] text-white transition-transform group-hover:scale-105">
                <Play size={18} fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          </>
        )}
      </div>

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#f3f3f3] px-2.5 py-1 text-xs font-medium capitalize text-[#444]">
            {resource.type}
          </span>
          {resource.language && (
            <span className="rounded-full border border-[#e8e8e8] px-2.5 py-1 text-xs text-[#595959]">
              {resource.language}
            </span>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-[1.4] tracking-[-0.2px]">
          {resource.name}
        </h3>
        <p className="mt-1 text-xs text-[#595959]">
          By {resource.author?.trim() || resource.channel}
        </p>
        {resource.description && (
          <p className="mt-3 line-clamp-2 min-h-[2.5rem] text-[13px] leading-[1.6] text-[#595959]">
            {resource.description}
          </p>
        )}

        <div className="mt-4 flex min-h-9 items-center justify-between gap-3 border-t border-[#f0f0f0] pt-3">
          {resource.level ? (
            <span className="text-xs capitalize text-[#595959]">
              {resource.level} level
            </span>
          ) : (
            <span />
          )}
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg text-xs font-semibold text-[#333] underline-offset-4 transition-colors hover:text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005fcc]"
          >
            Open on YouTube
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default LearningResourceCard;
