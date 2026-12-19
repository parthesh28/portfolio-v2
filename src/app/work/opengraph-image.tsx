import { createBrutalistOgImage } from '@/utils/og';

export const alt = 'proof of work | parthesh purohit';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return createBrutalistOgImage({
    title: 'proof of work',
    subtitle: 'parthesh purohit',
  });
}
