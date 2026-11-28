import { Award, FileText, Shield, Target } from 'lucide-react';
import { DOSSIER_PROFILE, type ModalKey } from '../data/dossierData';

interface LeftProfilePanelProps {
  onOpenModal: (modal: ModalKey) => void;
}

export function LeftProfilePanel({ onOpenModal }: LeftProfilePanelProps) {
  return (
    <aside
      aria-label="Personnel portrait and section navigation"
      className="flex flex-col gap-3.5 rounded-2xl border border-slate-800/90 bg-[#101923] p-4 print:border-slate-300 print:bg-white"
    >
      {/* Portrait Frame */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenModal('gallery')}
          aria-label="Enlarge official portrait of Sgt. Lior Yair"
          className="group relative w-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#0b1219] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101923]"
        >
          <img
            src={DOSSIER_PROFILE.assets.primaryPortrait}
            alt="Sgt. Lior Yair official uniform portrait"
            referrerPolicy="no-referrer"
            className="aspect-[4/4.05] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <span className="sr-only">Open portrait in gallery viewer</span>
        </button>

        {/* Rank Designation (Unboxed clean typography, interactive button) */}
        <button
          type="button"
          onClick={() => onOpenModal('rank')}
          className="group flex w-full flex-col items-center rounded-lg px-3 py-1.5 text-center transition-colors duration-150 hover:bg-slate-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span className="font-display text-sm font-bold tracking-wider text-slate-100 group-hover:text-white print:text-slate-900">
            {DOSSIER_PROFILE.rank.toUpperCase()}
          </span>
          <span className="mt-0.5 text-xs text-slate-400 print:text-slate-600">
            {DOSSIER_PROFILE.rankHebrew} · Promoted {DOSSIER_PROFILE.promotionYear} · {DOSSIER_PROFILE.yearsOfService} yrs service
          </span>
        </button>
      </div>

      <div className="h-px bg-slate-800/90 print:bg-slate-200" />

      {/* Authorized Signature Block */}
      <button
        type="button"
        onClick={() => onOpenModal('signature')}
        aria-label="Inspect authorized signature specimen of Sgt. Lior Yair"
        className="group flex w-full flex-col items-center rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-center transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101923]"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Authorized Signature
        </span>
        <div className="my-1 flex h-12 w-full items-center justify-center overflow-hidden">
          <img
            src={DOSSIER_PROFILE.assets.signature}
            alt="Registered signature of Sgt. Lior Yair"
            referrerPolicy="no-referrer"
            className="h-32 w-auto scale-[2.9] object-contain mix-blend-multiply"
          />
        </div>
        <span className="font-mono-tabular text-[11px] font-semibold tracking-wider text-slate-600">
          SGT. {DOSSIER_PROFILE.fullName.toUpperCase()} · {DOSSIER_PROFILE.serviceNumber}
        </span>
      </button>

      {/* Primary Section Navigation */}
      <nav aria-label="Dossier records navigation" className="flex flex-col gap-2 pt-0.5 no-print">
        <button
          type="button"
          onClick={() => onOpenModal('service')}
          className="flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#152230] px-3.5 py-2 text-left text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1a2b3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap"
        >
          <span className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
            <span>Service Record</span>
          </span>
          <span className="font-mono-tabular text-xs text-slate-400">2016–2026</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('commendations')}
          className="flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#152230] px-3.5 py-2 text-left text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1a2b3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap"
        >
          <span className="flex items-center gap-2.5">
            <Award className="h-4 w-4 shrink-0 text-[#c59b5f]" aria-hidden="true" />
            <span>Commendations &amp; Skills</span>
          </span>
          <span className="font-mono-tabular text-xs text-slate-400">5 core</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('training')}
          className="flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#152230] px-3.5 py-2 text-left text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1a2b3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap"
        >
          <span className="flex items-center gap-2.5">
            <Target className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
            <span>Training Log</span>
          </span>
          <span className="font-mono-tabular text-xs text-slate-400">4 courses</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('insignia')}
          className="flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#152230] px-3.5 py-2 text-left text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#1a2b3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap"
        >
          <span className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 shrink-0 text-[#c59b5f]" aria-hidden="true" />
            <span>Unit &amp; Command</span>
          </span>
          <span className="font-mono-tabular text-xs text-slate-400">Golani · 12th</span>
        </button>
      </nav>
    </aside>
  );
}
