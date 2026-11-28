import { Download, Phone, Printer, ShieldCheck } from 'lucide-react';
import {
  DOSSIER_PROFILE,
  GALLERY_ITEMS,
  UNIT_INSIGNIA,
  type ModalKey,
} from '../data/dossierData';

interface RightDossierPanelProps {
  onOpenModal: (modal: ModalKey) => void;
  onOpenGallery: (index: number) => void;
  onOpenInsignia: (insigniaId: string) => void;
  onPrint: () => void;
  onDownload: () => void;
  downloadFeedback: boolean;
}

export function RightDossierPanel({
  onOpenModal,
  onOpenGallery,
  onOpenInsignia,
  onPrint,
  onDownload,
  downloadFeedback,
}: RightDossierPanelProps) {
  const coreFields: Array<{
    label: string;
    value: string;
    modal: ModalKey;
    mono?: boolean;
  }> = [
    {
      label: 'Full Name',
      value: `${DOSSIER_PROFILE.fullName} (${DOSSIER_PROFILE.hebrewSurname})`,
      modal: 'profile',
    },
    {
      label: 'Rank',
      value: DOSSIER_PROFILE.rank,
      modal: 'rank',
    },
    {
      label: 'Service Number',
      value: DOSSIER_PROFILE.serviceNumber,
      modal: 'service',
      mono: true,
    },
    {
      label: 'Assigned Unit',
      value: DOSSIER_PROFILE.unit,
      modal: 'insignia',
    },
    {
      label: 'Age / Date of Birth',
      value: `${DOSSIER_PROFILE.age} · ${DOSSIER_PROFILE.dateOfBirth}`,
      modal: 'profile',
      mono: true,
    },
    {
      label: 'Blood Group / Genotype',
      value: DOSSIER_PROFILE.bloodGroup,
      modal: 'physical',
      mono: true,
    },
    {
      label: 'Command & Division',
      value: `${DOSSIER_PROFILE.command} · ${DOSSIER_PROFILE.division}`,
      modal: 'service',
    },
    {
      label: 'Current Sector',
      value: `${DOSSIER_PROFILE.currentSector} · Deployed ${DOSSIER_PROFILE.deploymentDate}`,
      modal: 'service',
    },
  ];

  return (
    <section
      aria-label="Personnel dossier details and archives"
      className="flex flex-col gap-4.5 rounded-2xl border border-slate-800/90 bg-[#101923] p-5 print:border-slate-300 print:bg-white"
    >
      {/* Institutional Header */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/90 pb-4 print:border-slate-200">
        <button
          type="button"
          onClick={() => onOpenModal('idf')}
          aria-label="Open IDF Personnel Directorate certification details"
          className="group flex items-center gap-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-xl p-1 -m-1"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/70 bg-[#182430] p-1">
            <img
              src={DOSSIER_PROFILE.assets.idfEmblem}
              alt="Israel Defense Forces official emblem"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 print:text-slate-900 text-balance">
              Personnel Dossier
            </h1>
            <p className="mt-0.5 text-xs font-medium tracking-wide text-slate-400 print:text-slate-600">
              Israel Defense Forces · Personnel Directorate · Confidential
            </p>
          </div>
        </button>

        <div className="flex flex-col items-start sm:items-end gap-1">
          <button
            type="button"
            onClick={() => onOpenModal('serial')}
            className="font-mono-tabular rounded-lg border border-slate-700/80 bg-[#152230] px-3 py-1 text-sm font-semibold tracking-wider text-blue-200 transition-colors duration-150 hover:border-blue-500/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap print:border-slate-300 print:bg-slate-50 print:text-slate-900"
          >
            {DOSSIER_PROFILE.referenceId}
          </button>
          <span className="font-mono-tabular text-xs text-slate-400 print:text-slate-600">
            Certified {DOSSIER_PROFILE.lastUpdated} · {DOSSIER_PROFILE.verificationStatus}
          </span>
        </div>
      </header>

      {/* Core Subject & Service Data Grid */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-display text-sm font-semibold tracking-wide text-slate-200 print:text-slate-900">
            Subject &amp; Assignment Summary
          </h2>
          <span className="text-xs text-slate-400 no-print">
            Select any field to view full record
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/90 bg-slate-800/80 sm:grid-cols-2 print:border-slate-300 print:bg-slate-200">
          {coreFields.map((field) => (
            <button
              key={field.label}
              type="button"
              onClick={() => onOpenModal(field.modal)}
              className="flex flex-col items-start justify-center bg-[#0c141d] px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-[#142231] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400 print:bg-white"
            >
              <span className="text-[11px] font-medium tracking-wide text-slate-400 print:text-slate-500">
                {field.label}
              </span>
              <span
                className={`mt-0.5 text-sm font-semibold text-slate-100 print:text-slate-900 ${
                  field.mono ? 'font-mono-tabular' : ''
                }`}
              >
                {field.value}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Unit & Command Insignia Strip */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-display text-sm font-semibold tracking-wide text-slate-200 print:text-slate-900">
            Unit &amp; Command Insignia
          </h2>
          <span className="font-mono-tabular text-xs text-slate-400">
            4 formations
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {UNIT_INSIGNIA.map((unit) => (
            <button
              key={unit.id}
              type="button"
              onClick={() => onOpenInsignia(unit.id)}
              aria-label={`Inspect insignia for ${unit.name}`}
              className="group flex flex-col items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0c141d] p-2.5 text-center transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#142231] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 print:border-slate-300 print:bg-white"
            >
              <div className="flex h-13 w-13 items-center justify-center overflow-hidden rounded-lg bg-[#16222f] p-1">
                <img
                  src={unit.imageSrc}
                  alt={`${unit.name} emblem`}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full transition-transform duration-200 group-hover:scale-105 ${
                    unit.id === 'barak-12'
                      ? 'rounded-full object-cover scale-125'
                      : 'object-contain'
                  }`}
                />
              </div>
              <div className="w-full">
                <p className="truncate text-xs font-semibold text-slate-100 print:text-slate-900">
                  {unit.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400 print:text-slate-600">
                  {unit.echelon}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Reference Photography & Records Gallery */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-display text-sm font-semibold tracking-wide text-slate-200 print:text-slate-900">
            Reference Photography &amp; Records
          </h2>
          <span className="font-mono-tabular text-xs text-slate-400">
            {GALLERY_ITEMS.length} files
          </span>
        </div>

        <div
          data-testid="reference-gallery"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenGallery(idx)}
              aria-label={`View ${item.title}`}
              className="group relative aspect-[5/4] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0c141d] text-left transition-colors duration-150 hover:border-blue-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <img
                src={item.imageSrc}
                alt={item.title}
                referrerPolicy="no-referrer"
                style={{ objectPosition: item.objectPosition ?? 'center' }}
                className={`h-full w-full transition-transform duration-200 group-hover:scale-105 ${
                  item.category === 'Specimen'
                    ? 'bg-white object-contain scale-[2.9]'
                    : 'object-cover'
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pb-1.5 pt-5">
                <span className="block truncate text-[11px] font-medium text-slate-100">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Primary Action Bar */}
      <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-800/90 pt-4 no-print">
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101923] whitespace-nowrap shrink-0"
        >
          <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Print Dossier</span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#152230] px-4 py-2 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1b2c3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
          <span>{downloadFeedback ? 'Dossier Exported' : 'Download Record'}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('contact')}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#152230] px-4 py-2 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1b2c3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
        >
          <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
          <span>Contact Officer</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('verify')}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#152230] px-4 py-2 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-emerald-500/60 hover:bg-[#1b2c3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
        >
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>Verify Record</span>
        </button>
      </div>

      {/* Footer Attribution */}
      <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 print:text-slate-600">
        <span>{DOSSIER_PROFILE.editionNote}</span>
        <span>Prepared by {DOSSIER_PROFILE.preparedBy}</span>
      </footer>
    </section>
  );
}
