import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';
import { IS_DEMO } from '@/lib/content';

export const metadata = {
  title: '즉흥적 새벽 두 시 공연 예매',
  description: "26-2학기 정기공연 How'd you feel? 좌석 예매",
  ...(IS_DEMO && { robots: { index: false, follow: false } }),
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
