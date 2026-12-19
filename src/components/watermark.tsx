// components/watermark.tsx
const word =
    "block whitespace-nowrap leading-none font-black opacity-25 " +
    "font-[family-name:var(--font-noto-devanagari)] " +
    "text-[var(--background)] [paint-order:stroke_fill] " +
    "[-webkit-text-stroke:0.025em_var(--border-color)]";

export default function Watermark() {
    return (
        <div
            aria-hidden="true"
            lang="sa"
            className="pointer-events-none select-none fixed inset-x-0 -z-10
                 top-[var(--nav-h)] bottom-[var(--foot-h)]
                 overflow-x-clip flex flex-col justify-between
                 text-[clamp(3rem,11vw,9rem)]"
        >
            <span className={`${word} self-start -translate-x-[0.08em]`}>तत् त्वम्</span>
            <span className={`${word} self-end translate-x-[0.1em]`}>असि</span>
        </div>
    );
}