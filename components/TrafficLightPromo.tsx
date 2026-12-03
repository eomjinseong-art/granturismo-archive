import type { ReactNode } from "react";

const TAGLINE = "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

const PRIMARY = {
  href: "https://nadoo-traffic-car.vercel.app",
  label: "🚦 자동차 유튜브 신호등",
};

const TOPICS = [
  { href: "https://nadoo-traffic-realestate.vercel.app", label: "부동산" },
  { href: "https://nadoo-traffic-coin.vercel.app", label: "코인" },
] as const;

const chipClass =
  "shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:border-gold/60 hover:text-gold";

function OutboundLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (새 탭)</span>
    </a>
  );
}

function TopicChips() {
  return (
    <span className="flex flex-wrap gap-2">
      {TOPICS.map((topic) => (
        <OutboundLink key={topic.href} href={topic.href} className={chipClass}>
          {topic.label}
        </OutboundLink>
      ))}
    </span>
  );
}

/** Compact cross-promo for 나두 유튜브 신호등. Car archive, so the car light is the primary link. */
export function TrafficLightPromo({ variant = "line" }: { variant?: "line" | "card" }) {
  if (variant === "card") {
    return (
      <div className="mt-4 rounded-xl border border-line bg-card px-4 py-3 sm:px-5 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <OutboundLink
              href={PRIMARY.href}
              className="font-serif text-base text-paper hover:text-gold sm:text-lg"
            >
              {PRIMARY.label}
            </OutboundLink>
            <p className="mt-1 text-xs leading-5 text-muted sm:text-sm sm:leading-6">{TAGLINE}</p>
          </div>
          <TopicChips />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
      <OutboundLink
        href={PRIMARY.href}
        className="w-fit text-paper underline decoration-line underline-offset-4 hover:text-gold"
      >
        {PRIMARY.label}
      </OutboundLink>
      <span className="min-w-0 text-muted">{TAGLINE}</span>
      <TopicChips />
    </div>
  );
}
