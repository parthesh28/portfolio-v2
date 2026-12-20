import type { Metadata } from 'next';
import { getPortraitBlockPath, PORTRAIT_COLS, PORTRAIT_ROWS } from "@/utils/ascii";


export const metadata: Metadata = {
  description: 'just a human',
  alternates: { canonical: 'https://parthesh.in' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'parthesh purohit',
    title: 'parthesh purohit',
    description: 'just a human',
    url: 'https://parthesh.in',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'parthesh purohit',
    description: 'just a human',
    creator: '@parthesh28',
  },
};

const TECH_STACK = ['rust', 'typescript', 'java', 'python'];
const PORTRAIT_BLOCK_PATH = getPortraitBlockPath();

export default function Home() {
  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 min-h-0 w-full overflow-y-auto px-4 py-4 flex"
    >
      <div className="my-auto mx-auto w-full max-w-[92vw] md:max-w-3xl flex flex-col md:flex-row items-center justify-center gap-5 md:gap-16 lg:gap-20">

        <div className="shrink-0 flex justify-center select-none">
          <svg
            viewBox={`0 0 ${PORTRAIT_COLS} ${PORTRAIT_ROWS}`}
            role="img"
            aria-label="ascii portrait of parthesh purohit"
            className="w-[clamp(145px,24dvh,185px)] sm:w-[clamp(165px,26dvh,200px)] md:w-[215px] aspect-[116/196] block text-zinc-900"
          >
            <path d={PORTRAIT_BLOCK_PATH} fill="currentColor" />
          </svg>
        </div>

        <article className="flex flex-col gap-2.5 md:gap-4 w-full max-w-sm md:w-auto md:max-w-none">
          <header className="flex flex-col border-l-2 border-dashed border-current pl-3 md:pl-4">
            <h1 className="text-[clamp(16px,2.1dvh,18.4px)] md:text-xl font-normal leading-snug">
              i&apos;m <span className="font-bold">parthesh purohit</span>.
            </h1>
            <p className="text-[clamp(14px,1.9dvh,16px)] md:text-base">
              just a human.
            </p>
          </header>

          <section className="border-l-2 border-dashed border-current pl-3 md:pl-4">
            <blockquote className="flex items-start gap-1 md:gap-1.5 text-[clamp(13px,1.75dvh,15px)] md:text-base font-medium leading-tight tracking-tight">
              <span aria-hidden="true" className="text-2xl md:text-3xl font-bold select-none leading-[0.85] shrink-0">
                &ldquo;
              </span>
              <em className="italic">
                i can love anything if i
                <br />
                spend enough time with{' '}
                <span className="whitespace-nowrap">
                  it.
                  <span aria-hidden="true" className="not-italic text-2xl md:text-3xl font-bold select-none leading-[0] align-[-0.18em] ml-1 inline-block">
                    &rdquo;
                  </span>
                </span>
              </em>
            </blockquote>
          </section>

          <section className="flex flex-col gap-1.5 border-l-2 border-dashed border-current pl-3 md:pl-4">
            <div className="flex items-center gap-1.5 text-[clamp(14px,1.9dvh,16px)] md:text-base font-bold">
              <span className="w-2 h-2 bg-current shrink-0" aria-hidden="true" />
              <span>things i work with:</span>
            </div>
            <p className="text-[clamp(12px,1.7dvh,14px)] md:text-sm font-medium flex flex-wrap items-center gap-x-2 gap-y-1">
              {TECH_STACK.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  <span className="underline">{tech}</span>
                  {idx < TECH_STACK.length - 1 && (
                    <span aria-hidden="true" className="opacity-40">/</span>
                  )}
                </span>
              ))}
            </p>
          </section>

          <section className="flex flex-col gap-1.5 border-l-2 border-dashed border-current pl-3 md:pl-4">
            <div className="flex items-center gap-1.5 text-[clamp(14px,1.9dvh,16px)] md:text-base font-bold">
              <span className="w-2 h-2 bg-current shrink-0" aria-hidden="true" />
              <span>extras:</span>
            </div>
            <ul className="text-[clamp(12px,1.7dvh,14px)] md:text-sm font-medium space-y-1">
              <li>
                + solving on{' '}
                <a className="font-bold" href="https://codeforces.com/profile/parthesh28" target="_blank" rel="noopener noreferrer">
                  @codeforces
                </a>
              </li>
              <li>
                + posting stuff on{' '}
                <a className="font-bold" href="https://instagram.com/parthesh28" target="_blank" rel="noopener noreferrer">
                  @instagram
                </a>
              </li>
              <li>
                + learning chess on{' '}
                <a className="font-bold" href="https://www.chess.com/member/parthesh28" target="_blank" rel="noopener noreferrer">
                  @chess.com
                </a>
              </li>
            </ul>
          </section>

        </article>
      </div>
    </main>
  );
}