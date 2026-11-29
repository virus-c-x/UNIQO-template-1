import { MotionConfig } from 'motion/react';
import { CreativeLinkBento } from './components/CreativeLinkBento';
import { CreatorIdentityCard } from './components/CreatorIdentityCard';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="atelier-mesh-bg relative min-h-screen overflow-hidden text-[#1A1613]">
        {/* Lightweight archival texture overlay */}
        <div
          aria-hidden="true"
          className="paper-speckle pointer-events-none fixed inset-0 z-0 opacity-50"
        />

        {/* Compact single-composition editorial spread */}
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1100px] flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
            <div className="lg:col-span-5">
              <CreatorIdentityCard />
            </div>
            <div className="lg:col-span-7">
              <CreativeLinkBento />
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}
