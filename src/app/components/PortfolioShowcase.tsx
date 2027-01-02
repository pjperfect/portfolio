import { useRef, useState } from 'react';
import { Images, Minus } from 'lucide-react';
import { MediaSlideshow } from './MediaSlideshow';
import { slides } from '@/config/media';

export function PortfolioShowcase() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const openShowcase = () => {
    dialogRef.current?.showModal();
    setHasOpened(true);
    setIsOpen(true);
  };

  const closeShowcase = () => {
    setIsOpen(false);
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openShowcase}
        title="Portfolio Showcase"
        aria-label="Open portfolio showcase"
        aria-haspopup="dialog"
        aria-controls="portfolio-showcase"
        className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-accent text-white shadow-lg cursor-pointer transition-all duration-200 hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light"
      >
        <Images size={22} />
      </button>

      <dialog
        ref={dialogRef}
        id="portfolio-showcase"
        aria-labelledby="showcase-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeShowcase();
        }}
        className="fixed inset-auto bottom-20 left-4 m-0 w-[calc(100%_-_2rem)] max-w-lg max-h-[calc(100dvh_-_6rem)] overflow-y-auto rounded-xl border border-accent/30 bg-surface p-0 text-text shadow-2xl backdrop:bg-black/60"
      >
        <div className="p-4 sm:p-5">
          <header className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Images size={20} className="text-accent-foreground" />
              <h2
                id="showcase-title"
                className="font-display font-semibold text-white"
              >
                Portfolio Showcase
              </h2>
            </div>

            <button
              type="button"
              onClick={closeShowcase}
              aria-label="Minimise showcase"
              className="flex h-9 w-9 items-center justify-center rounded-full text-text-dim bg-bg border-none cursor-pointer hover:text-white"
            >
              <Minus size={20} />
            </button>
          </header>

          {hasOpened && (
            <MediaSlideshow slides={slides} enabled={isOpen} />
          )}
        </div>
      </dialog>
    </>
  );
}
