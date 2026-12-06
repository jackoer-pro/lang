import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function SetupPair() {
  return (
    <ScreenPlaceholder
      title="Ghép giọt nước"
      purpose="Chạm giọt nước vào mép trên iPhone để ghép chìa."
      step="Bước 7 · Cài đặt lần đầu (3/5)"
      next={{ label: 'Ghép giọt nước', href: '/setup/list' }}
    />
  );
}
