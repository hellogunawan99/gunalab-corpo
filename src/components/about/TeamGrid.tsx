import { Linkedin } from 'lucide-react';
import { team } from '../../data/team';
import { Card } from '../ui/Card';

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function gradientFor(name: string) {
  const palettes = [
    'from-accent-cyan/60 to-accent-violet/60',
    'from-accent-lime/60 to-accent-cyan/60',
    'from-accent-violet/60 to-rose-500/50',
    'from-amber-400/60 to-accent-cyan/60',
  ];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return palettes[Math.abs(h) % palettes.length];
}

export function TeamGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <Card key={member.name} className="flex h-full flex-col p-6 sm:p-7">
          <div
            className={`flex size-14 items-center justify-center rounded-full bg-gradient-to-br ${gradientFor(member.name)} text-lg font-semibold text-ink-950`}
            aria-hidden
          >
            {initials(member.name)}
          </div>
          <h3 className="mt-5 font-display text-lg font-semibold text-mute-50">
            {member.name}
          </h3>
          <p className="mt-1 text-xs font-mono uppercase tracking-widest text-accent-cyan">
            {member.role}
          </p>
          <p className="mt-3 flex-1 text-sm text-mute-400 leading-relaxed">
            {member.bio}
          </p>
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`LinkedIn ${member.name}`}
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs text-mute-400 hover:text-mute-50"
            >
              <Linkedin className="size-3.5" aria-hidden />
              LinkedIn
            </a>
          )}
        </Card>
      ))}
    </div>
  );
}
