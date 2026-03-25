"use client";

interface ExperienceCardProps {
  role: string;
  organization: string;
  location: string;
  duration: string;
  description: string;
  tags: readonly string[];
}

export default function ExperienceCard({
  role,
  organization,
  duration,
  description,
  tags,
}: ExperienceCardProps) {
  return (
    <article className="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-zinc-300 hover:shadow-md">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-zinc-900">{role}</h3>
        <p className="mt-1 text-sm text-zinc-600">{organization}</p>
        <p className="mt-0.5 text-xs text-zinc-400">{duration}</p>
      </div>
      <p className="text-sm leading-relaxed text-zinc-500">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
