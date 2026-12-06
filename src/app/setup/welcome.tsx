import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function SetupWelcome() {
  return (
    <ScreenPlaceholder
      title="Lắng dành cho ai?"
      purpose="Lời Bác, rồi chọn Cho tôi hoặc Cho con."
      step="Bước 7 · Cài đặt lần đầu (1/5)"
      next={{ label: 'Cho tôi', href: '/setup/screen-time' }}
    />
  );
}
