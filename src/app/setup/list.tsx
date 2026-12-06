import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function SetupList() {
  return (
    <ScreenPlaceholder
      title="Danh sách chặn"
      purpose="Chọn ứng dụng, nhóm ứng dụng và trang web trong bảng chọn của Apple. Mục tiêu mỗi ngày: 2 giờ."
      step="Bước 7 · Cài đặt lần đầu (4/5)"
      next={{ label: 'Xong', href: '/lang' }}
    />
  );
}
