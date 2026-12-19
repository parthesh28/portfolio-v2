'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const Loading = () => {
    const pathname = usePathname();
    const [{ order, progress }, setAnim] = useState<{ order: number[]; progress: number }>({
        order: [],
        progress: -1,
    });

    useEffect(() => {
        const shuffledIndices = Array.from({ length: 16 }, (_, i) => i)
            .sort(() => Math.random() - 0.5);

        let intervalId: ReturnType<typeof setInterval> | undefined;
        let hideTimeoutId: ReturnType<typeof setTimeout> | undefined;

        const startTimeoutId = setTimeout(() => {
            setAnim({ order: shuffledIndices, progress: 0 });
            intervalId = setInterval(() => {
                setAnim((prev) => {
                    if (prev.progress >= 15) {
                        clearInterval(intervalId);
                        hideTimeoutId = setTimeout(() => {
                            setAnim({ order: [], progress: -1 });
                        }, 70);
                        return { ...prev, progress: 16 };
                    }
                    return { ...prev, progress: prev.progress + 1 };
                });
            }, 15);
        }, 0);

        return () => {
            clearTimeout(startTimeoutId);
            if (intervalId) clearInterval(intervalId);
            if (hideTimeoutId) clearTimeout(hideTimeoutId);
        };
    }, [pathname]);

    if (progress === -1) return null;

    const activeIndices = new Set(order.slice(0, progress));

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-lg bg-white/30 cursor-wait select-none"
        >
            <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 border-4 border-current p-1 grid grid-cols-4 gap-1">
                    {Array.from({ length: 16 }).map((_, i) => (
                        <div
                            key={i}
                            className={`w-full h-full ${activeIndices.has(i) ? 'bg-current' : 'bg-transparent'}`}
                        />
                    ))}
                </div>
                <p className="text-xs font-bold">
                    loading...
                </p>

            </div>
        </div>
    )
}

export default Loading;
