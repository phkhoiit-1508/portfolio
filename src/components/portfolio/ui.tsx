import { Award, BookOpen, Briefcase, Calendar, Folder, Globe, Lightbulb, Medal, Rocket, Smartphone, Trophy, Zap } from "lucide-react";

export const icons = {
  briefcase: Briefcase,
  book: BookOpen,
  phone: Smartphone,
  globe: Globe,
  folder: Folder,
  calendar: Calendar,
  zap: Zap,
  trophy: Trophy,
  bulb: Lightbulb,
  rocket: Rocket,
  medal: Medal,
  award: Award,
};

export const card = "rounded-2xl border border-border bg-card";

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-14 md:mb-16 max-w-6xl mx-auto px-6" data-reveal>
      <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-foreground">{children}</h2>
      {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
      <div data-reveal-bar className="mt-4 h-[3px] w-12 rounded-full bg-primary origin-left" />
    </div>
  );
}
