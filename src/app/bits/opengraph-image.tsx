import { createBrutalistOgImage } from '@/utils/og';

export const alt = 'bits & logs | parthesh purohit';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return createBrutalistOgImage({
    title: 'bits & logs',
    subtitle: 'parthesh purohit',
  });
}
