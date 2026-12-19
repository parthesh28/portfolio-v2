import { bits } from '@/utils/bits';
import { createBrutalistOgImage } from '@/utils/og';

export const alt = 'parthesh purohit | bit';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export const generateStaticParams = async () =>
  bits.map((bit) => ({ slug: bit.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bit = bits.find((b) => b.slug === slug);

  return createBrutalistOgImage({
    eyebrow: 'parthesh.in / bits',
    title: bit ? bit.title : 'bits & logs',
    leftAligned: true,
  });
}
