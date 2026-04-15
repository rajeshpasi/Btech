import Sidebar from './Sidebar';
import { Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className="min-h-screen bg-golden-100 dark:bg-surface-950 transition-colors duration-300">
      <Sidebar />
      <main className="lg:pl-[272px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10 pt-16 lg:pt-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
