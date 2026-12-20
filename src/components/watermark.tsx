'use client'
import { usePathname } from 'next/navigation'

const BASE_WORD_CLASS =
  'block whitespace-nowrap leading-none opacity-30 ' +
  'text-[var(--background)] [paint-order:stroke_fill] ' +
  '[-webkit-text-stroke:0.025em_var(--border-color)]';

interface WatermarkConfig {
  top: string;
  bottom: string;
  fontClass: string;
  topOffsetClass: string;
  bottomOffsetClass: string;
  lang?: string;
}

function getWatermarkConfig(pathname: string | null): WatermarkConfig {
  if (pathname?.startsWith('/work')) {
    return {
      top: '///',
      bottom: '</>',
      fontClass: 'font-sans font-black tracking-tighter',
      topOffsetClass: '-translate-x-[0.12em]',
      bottomOffsetClass: 'translate-x-[0.12em]',
    };
  }

  if (pathname?.startsWith('/bits')) {
    return {
      top: '##',
      bottom: '!?',
      fontClass: 'font-sans font-black tracking-tighter',
      topOffsetClass: '-translate-x-[0.12em]',
      bottomOffsetClass: 'translate-x-[0.1em]',
    };
  }

  return {
    top: 'तत् त्वम्',
    bottom: 'असि',
    fontClass: 'font-[family-name:var(--font-anek)] font-extrabold',
    topOffsetClass: '-translate-x-[0.2em]',
    bottomOffsetClass: 'translate-x-[0.2em]',
    lang: 'sa',
  };
}

export default function Watermark() {
  const pathname = usePathname();
  const { top, bottom, fontClass, topOffsetClass, bottomOffsetClass, lang } =
    getWatermarkConfig(pathname);

  return (
    <div
      aria-hidden="true"
      lang={lang}
      className="pointer-events-none select-none fixed inset-x-0 -z-10
                 top-[var(--nav-h)] bottom-[var(--foot-h)]
                 overflow-x-clip flex flex-col justify-between
                 text-[clamp(3.75rem,14vw,9rem)]"
    >
      <span className={`${BASE_WORD_CLASS} ${fontClass} self-start ${topOffsetClass}`}>
        {top}
      </span>
      <span className={`${BASE_WORD_CLASS} ${fontClass} self-end ${bottomOffsetClass}`}>
        {bottom}
      </span>
    </div>
  );
}
