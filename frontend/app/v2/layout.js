import { IS_DEMO } from '@/lib/content';
import s from '@/features/v2/v2.module.css';

export default function V2Layout({ children }) {
  return (
    <div className={s.frame}>
      <div className={IS_DEMO ? `${s.app} ${s.demo}` : s.app}>
        {IS_DEMO && <p className={s.demoBanner}>데모 · 실제 예매가 아니니 입금하지 마세요</p>}
        {children}
      </div>
    </div>
  );
}
