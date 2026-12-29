import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';
import { IS_DEMO } from '@/lib/content';
import s from '@/features/v2/v2.module.css';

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
      <body>
        <div className={s.frame}>
          <div className={IS_DEMO ? `${s.app} ${s.demo}` : s.app}>
            {IS_DEMO && <p className={s.demoBanner}>데모 · 실제 예매가 아니니 입금하지 마세요</p>}
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
