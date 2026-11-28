import { useCallback, useState } from 'react';
import { DossierModal } from './components/DossierModal';
import { LeftProfilePanel } from './components/LeftProfilePanel';
import { RightDossierPanel } from './components/RightDossierPanel';
import {
  DOSSIER_PROFILE,
  GALLERY_ITEMS,
  UNIT_INSIGNIA,
  type ModalKey,
} from './data/dossierData';
import {
  formatDossierExportText,
  getNextGalleryIndex,
} from './utils/dossierHelpers';

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [selectedInsigniaId, setSelectedInsigniaId] = useState<string>(
    UNIT_INSIGNIA[0].id
  );
  const [downloadFeedback, setDownloadFeedback] = useState<boolean>(false);

  const handleOpenModal = useCallback((modal: ModalKey) => {
    if (modal === 'gallery') {
      setGalleryIndex(0);
    }
    setActiveModal(modal);
  }, []);

  const handleOpenGallery = useCallback((index: number) => {
    setGalleryIndex(index);
    setActiveModal('gallery');
  }, []);

  const handleOpenInsignia = useCallback((insigniaId: string) => {
    setSelectedInsigniaId(insigniaId);
    setActiveModal('insignia');
  }, []);

  const handleGalleryStep = useCallback((direction: 'prev' | 'next') => {
    setGalleryIndex((prev) =>
      getNextGalleryIndex(prev, direction, GALLERY_ITEMS.length)
    );
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleDownload = useCallback(() => {
    const content = formatDossierExportText(DOSSIER_PROFILE);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `IDF_Lior_Yair_${DOSSIER_PROFILE.serviceNumber}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    setDownloadFeedback(true);
    setTimeout(() => setDownloadFeedback(false), 2200);
  }, []);

  return (
    <div className="min-h-screen bg-[#090e14] text-slate-100">
      {/* Top Bar (3-zone contract) */}
      <header className="border-b border-slate-800/80 bg-[#0b121a] no-print">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            IDF Personnel Directorate
          </a>

          <nav
            aria-label="Primary dossier sections"
            className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex"
          >
            <button
              type="button"
              onClick={() => handleOpenModal('service')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Service Record
            </button>
            <button
              type="button"
              onClick={() => handleOpenModal('training')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Training Log
            </button>
            <button
              type="button"
              onClick={() => handleOpenModal('insignia')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Unit Insignia
            </button>
            <button
              type="button"
              onClick={() => handleOpenModal('contact')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleOpenModal('verify')}
              className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
            >
              Verify Dossier
            </button>
          </div>
        </div>
      </header>

      {/* Main Dossier Workspace */}
      <main id="top" className="mx-auto max-w-[1360px] px-4 py-4 sm:px-8 sm:py-5">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[330px_1fr] xl:grid-cols-[345px_1fr] print-container">
          <LeftProfilePanel onOpenModal={handleOpenModal} />

          <RightDossierPanel
            onOpenModal={handleOpenModal}
            onOpenGallery={handleOpenGallery}
            onOpenInsignia={handleOpenInsignia}
            onPrint={handlePrint}
            onDownload={handleDownload}
            downloadFeedback={downloadFeedback}
          />
        </div>
      </main>

      <DossierModal
        activeModal={activeModal}
        galleryIndex={galleryIndex}
        selectedInsigniaId={selectedInsigniaId}
        onClose={() => setActiveModal(null)}
        onGalleryStep={handleGalleryStep}
        onSelectInsignia={(id) => setSelectedInsigniaId(id)}
      />
    </div>
  );
}
