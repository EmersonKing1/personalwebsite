import SocialIcon from "@/components/ui/SocialIcon";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-8">
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Emerson King. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          {SOCIAL_LINKS.map((link) => (
            <SocialIcon key={link.label} {...link} />
          ))}
        </div>
      </div>
    </footer>
  );
}
