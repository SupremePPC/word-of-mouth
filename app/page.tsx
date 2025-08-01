import { TopBar } from '@/components/top-bar';
import { Footer } from '@/components/footer';
import { MainContent } from '@/components/main-content';

export default function HomePage() {
  return (
    <div className="bg-[#94D1D6] min-h-screen flex flex-col text-[#1E1E1E] overflow-hidden">
      <TopBar />
      <div className="flex-grow flex items-center justify-center p-4">
        <MainContent />
      </div>
      <Footer />
    </div>
  );
}
