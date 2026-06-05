import { useMemo, useState } from 'react';
import { projects, projectCategories } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { cn } from '../../utils/cn';

type FilterId = (typeof projectCategories)[number]['id'];

export function ProjectGrid() {
  const [active, setActive] = useState<FilterId>('all');

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter kategori proyek"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {projectCategories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat.id)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                isActive
                  ? 'border-accent-cyan/50 bg-accent-cyan/10 text-accent-cyan'
                  : 'border-white/10 bg-white/[0.04] text-mute-300 hover:border-white/20 hover:text-mute-50',
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-mute-500">
          Tidak ada proyek pada kategori ini—kami akan menambahkannya segera.
        </p>
      )}
    </div>
  );
}
