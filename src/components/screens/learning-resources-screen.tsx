import { LEARNING_RESOURCES } from '@/src/lib/data/learning-resources';
import LearningResourceCard from './learning-resource-card';

const CATEGORY_ORDER = [
  'dev-tools',
  'computer-networking',
  'cloud-computing',
  'devops',
  'machine-learning',
  'ai-engineering',
];
const LEVEL_ORDER = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
};

const orderedCategories = [...LEARNING_RESOURCES].sort((a, b) => {
  const aIndex = CATEGORY_ORDER.indexOf(a.key);
  const bIndex = CATEGORY_ORDER.indexOf(b.key);

  return (
    (aIndex === -1 ? CATEGORY_ORDER.length : aIndex) -
    (bIndex === -1 ? CATEGORY_ORDER.length : bIndex)
  );
});

const allResources = orderedCategories.flatMap(
  (category) => category.resources
);
const languageCount = new Set(
  allResources.flatMap((resource) =>
    resource.language ? [resource.language] : []
  )
).size;

const overviewStats = [
  { value: allResources.length, label: 'curated resources' },
  { value: orderedCategories.length, label: 'topics' },
  { value: languageCount, label: 'languages' },
];

export const LearningResourcesScreen = () => (
  <>
    <section
      aria-labelledby="learning-resources-heading"
      className="border-b border-[#f0f0f0] bg-[#fafafa]"
    >
      <div className="mx-auto max-w-[1080px] px-[18px] pb-10 pt-[88px] md:px-6 md:pb-14 md:pt-28">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#595959]">
          Learn together
        </p>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <h1
              id="learning-resources-heading"
              className="text-[clamp(32px,8vw,48px)] font-extrabold leading-[1.08] tracking-[-1.5px]"
            >
              Learning resources
              <br className="hidden sm:block" /> for what&apos;s next.
            </h1>
            <p className="mt-5 max-w-[600px] text-base leading-[1.75] text-[#595959]">
              Hand-picked YouTube videos and playlists to help you build
              practical skills. Browse by topic, then watch right here or
              continue on YouTube.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-2 sm:max-w-[440px] sm:gap-3">
            {overviewStats.map(({ value, label }) => (
              <div
                key={label}
                className="rounded-xl border border-[#e8e8e8] bg-white px-3 py-3.5 sm:min-w-[112px] sm:px-4"
              >
                <dt className="text-xs leading-5 text-[#595959]">{label}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-[-0.6px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <section
      id="topics"
      aria-label="Learning resource topics"
      className="mx-auto max-w-[1080px] px-[18px] py-8 md:px-6 md:py-10"
    >
      <nav aria-label="Browse topics" className="flex flex-wrap gap-2.5">
        {orderedCategories.map((category) => (
          <a
            key={category.key}
            href={`#${category.key}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-4 text-sm font-medium text-[#444] no-underline transition-colors hover:border-[#111] hover:text-[#111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005fcc]"
          >
            {category.name}
            <span className="text-xs text-[#777]">
              {category.resources.length}
            </span>
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-12 md:mt-12 md:space-y-14">
        {orderedCategories.map((category) => (
          <section
            key={category.key}
            id={category.key}
            aria-labelledby={`${category.key}-heading`}
            className="scroll-mt-24"
          >
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-[#ebebeb] pb-3">
              <h2
                id={`${category.key}-heading`}
                className="text-xl font-bold tracking-[-0.5px] md:text-2xl"
              >
                {category.name}
              </h2>
              <p className="shrink-0 text-xs text-[#595959]">
                {category.resources.length}{' '}
                {category.resources.length === 1 ? 'resource' : 'resources'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...category.resources]
                .sort(
                  (a, b) =>
                    (a.level ? LEVEL_ORDER[a.level] : Number.MAX_SAFE_INTEGER) -
                    (b.level ? LEVEL_ORDER[b.level] : Number.MAX_SAFE_INTEGER)
                )
                .map((resource) => (
                  <LearningResourceCard
                    key={resource.key}
                    resource={resource}
                    isAboveFold={resource.key === allResources[0]?.key}
                  />
                ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  </>
);
