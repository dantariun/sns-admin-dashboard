import { Outlet } from '@tanstack/react-router';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { ToastContainer } from '@/components/ui/Toast/ToastContainer';
import { ErrorBoundary } from '@/components/common/ErrorBoundary/ErrorBoundary';
import { useUiStore } from '@/store/uiStore';

export function AdminLayout() {
  const { mobileOpen, setMobileOpen } = useUiStore();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* 모바일 오버레이 */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* 사이드바: 데스크톱 고정 / 모바일 슬라이드 */}
      <div
        className={[
          'fixed inset-y-0 left-0 z-30 md:relative md:translate-x-0 transition-transform duration-200',
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        ].join(' ')}
      >
        <Sidebar />
      </div>

      <main className="flex-1 overflow-y-auto bg-gray-50 min-w-0">
        {/* 모바일 상단 헤더 */}
        <div className="md:hidden flex items-center gap-3 px-4 h-14 bg-white border-b border-gray-200 sticky top-0 z-10">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-gray-500 hover:text-gray-900"
            aria-label="메뉴 열기"
          >
            <Menu size={22} />
          </button>
          <span className="font-bold text-gray-900">SNS Admin</span>
        </div>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>

      <ToastContainer />
    </div>
  );
}
