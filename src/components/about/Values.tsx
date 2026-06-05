import {
  Sparkles,
  ShieldCheck,
  Users,
  Leaf,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { company } from '../../data/company';
import { Card } from '../ui/Card';

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  ShieldCheck,
  Users,
  Leaf,
  Wrench,
};

export function Values() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {company.values.map((v) => {
        const Icon = iconMap[v.icon] ?? Sparkles;
        return (
          <Card key={v.title} className="flex h-full flex-col p-6 sm:p-7">
            <span className="inline-flex size-10 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-mute-50">
              {v.title}
            </h3>
            <p className="mt-2 text-sm text-mute-400 leading-relaxed">
              {v.description}
            </p>
          </Card>
        );
      })}
    </div>
  );
}
