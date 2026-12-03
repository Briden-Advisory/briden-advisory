import Image from "next/image";

interface LogoProps {
  height?: number;
  showText?: boolean;
  textClassName?: string;
}

/**
 * The Carry Collective shield logo (royal navy + rust).
 * Source artwork: public/logo.png
 */
export default function Logo({
  height = 48,
  showText = true,
  textClassName = "",
}: LogoProps) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/logo.png"
        alt="The Carry Collective"
        width={1920}
        height={1280}
        className="shrink-0 rounded-sm"
        style={{ height: `${height}px`, width: "auto" }}
        priority
      />
      {showText && (
        <span className={`flex flex-col leading-none ${textClassName}`}>
          <span className="font-display text-base sm:text-lg font-bold tracking-wide uppercase">
            The Carry
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] text-rust uppercase">
            Collective
          </span>
        </span>
      )}
    </span>
  );
}
