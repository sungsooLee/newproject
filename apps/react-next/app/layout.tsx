import '@workspace/styles';
import './page.scss';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'React Next SCSS Workspace',
  description: 'Shared SCSS workspace with Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
