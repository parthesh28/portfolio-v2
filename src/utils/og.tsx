import { ImageResponse } from 'next/og';
import fs from 'fs/promises';
import path from 'path';

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

interface OgCardOptions {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  leftAligned?: boolean;
}

/** Generate a Neo-Brutalist OpenGraph PNG using GeistPixelSquare. */
export async function createBrutalistOgImage({
  title,
  subtitle,
  eyebrow,
  leftAligned = false,
}: OgCardOptions): Promise<ImageResponse> {
  const fontData = await fs.readFile(
    path.join(process.cwd(), 'public/fonts/GeistPixel-Square.ttf')
  );

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#d4d4d4',
          color: '#0a0a0a',
          fontFamily: 'GeistPixelSquare',
          padding: leftAligned ? '50px' : '40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: leftAligned ? 'flex-start' : 'center',
            justifyContent: 'center',
            border: '4px solid #171717',
            padding: leftAligned ? '48px 60px' : '48px 72px',
            backgroundColor: '#e5e5e5',
            boxShadow: '12px 12px 0px #0a0a0a',
            textAlign: leftAligned ? 'left' : 'center',
            ...(leftAligned ? { maxWidth: '1000px', width: '100%' } : {}),
          }}
        >
          {eyebrow && (
            <div
              style={{
                fontSize: '22px',
                color: '#525252',
                marginBottom: '20px',
                fontWeight: 700,
                textTransform: 'lowercase',
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              fontSize: leftAligned ? '52px' : '64px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              ...(leftAligned ? { lineHeight: '1.25' } : {}),
              ...(subtitle ? { marginBottom: '16px' } : {}),
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: '26px', color: '#525252', fontWeight: 700 }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        {
          name: 'GeistPixelSquare',
          data: fontData,
          style: 'normal',
          weight: 700,
        },
      ],
    }
  );
}
