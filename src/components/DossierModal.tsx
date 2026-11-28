import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  X,
} from 'lucide-react';
import {
  DOSSIER_PROFILE,
  GALLERY_ITEMS,
  TRAINING_ENTRIES,
  UNIT_INSIGNIA,
  type ModalKey,
  type TrainingEntry,
} from '../data/dossierData';
import {
  filterTrainingEntries,
  verifyDossierRecord,
} from '../utils/dossierHelpers';

interface DossierModalProps {
  activeModal: ModalKey | null;
  galleryIndex: number;
  selectedInsigniaId: string;
  onClose: () => void;
  onGalleryStep: (direction: 'prev' | 'next') => void;
  onSelectInsignia: (id: string) => void;
}

const MODAL_TITLES: Record<ModalKey, string> = {
  service: 'Service Record & Deployment History',
  commendations: 'Commendations, Proficiency & Skills',
  training: 'Training Log & Qualifications',
  idf: 'IDF Personnel Directorate Certification',
  serial: 'Profile Reference & Edition Scope',
  profile: 'Subject Biographical Profile',
  physical: 'Physical & Medical Assessment',
  rank: 'Rank Insignia & Command Standing',
  signature: 'Signature Authentication Specimen',
  contact: 'Officer Contact & Emergency Details',
  verify: 'Record Verification & Risk Assessment',
  insignia: 'Unit & Command Insignia Registry',
  gallery: 'Reference Photography & Records',
};

export function DossierModal({
  activeModal,
  galleryIndex,
  selectedInsigniaId,
  onClose,
  onGalleryStep,
  onSelectInsignia,
}: DossierModalProps) {
  const [trainingFilter, setTrainingFilter] = useState<
    'All' | TrainingEntry['category']
  >('All');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (activeModal === 'gallery' && event.key === 'ArrowRight') {
        onGalleryStep('next');
      } else if (activeModal === 'gallery' && event.key === 'ArrowLeft') {
        onGalleryStep('prev');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose, onGalleryStep]);

  if (!activeModal) return null;

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const verification = verifyDossierRecord(DOSSIER_PROFILE);
  const filteredTraining = filterTrainingEntries(TRAINING_ENTRIES, trainingFilter);
  const currentGalleryItem = GALLERY_ITEMS[galleryIndex] ?? GALLERY_ITEMS[0];
  const currentInsignia =
    UNIT_INSIGNIA.find((u) => u.id === selectedInsigniaId) ?? UNIT_INSIGNIA[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm no-print"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0f1722] text-slate-100 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-6 py-4">
          <div>
            <p className="font-mono-tabular text-xs text-slate-400">
              {DOSSIER_PROFILE.referenceId} · SGT. {DOSSIER_PROFILE.fullName.toUpperCase()}
            </p>
            <h2
              id="dossier-modal-title"
              className="font-display mt-0.5 text-lg font-bold tracking-tight text-white sm:text-xl"
            >
              {MODAL_TITLES[activeModal]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#162230] text-slate-300 transition-colors duration-150 hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-200">
          {activeModal === 'service' && (
            <div className="space-y-5">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                {[
                  ['Service Number', DOSSIER_PROFILE.serviceNumber, true],
                  ['Unit', DOSSIER_PROFILE.unit, false],
                  ['Command', DOSSIER_PROFILE.command, false],
                  ['Division', DOSSIER_PROFILE.division, false],
                  ['MOS', DOSSIER_PROFILE.mos, false],
                  ['Enlistment Date', DOSSIER_PROFILE.enlistmentDate, true],
                  ['Years of Service', `${DOSSIER_PROFILE.yearsOfService} years`, true],
                  ['Current City / Sector', DOSSIER_PROFILE.currentSector, false],
                  ['Deployment Date', DOSSIER_PROFILE.deploymentDate, true],
                  ['Disciplinary Record', DOSSIER_PROFILE.disciplinaryRecord, false],
                ].map(([label, value, isMono]) => (
                  <div key={String(label)} className="bg-[#0b121a] px-4 py-3">
                    <dt className="text-xs text-slate-400">{label}</dt>
                    <dd
                      className={`mt-1 font-semibold text-slate-100 ${
                        isMono ? 'font-mono-tabular' : ''
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <h3 className="font-display mb-2 text-sm font-semibold text-white">
                  Deployment History
                </h3>
                <ul className="space-y-2 rounded-xl border border-slate-800 bg-[#0b121a] p-4">
                  {DOSSIER_PROFILE.deploymentHistory.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-slate-200">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeModal === 'commendations' && (
            <div className="space-y-5">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                <div className="bg-[#0b121a] px-4 py-3">
                  <dt className="text-xs text-slate-400">Small Arms Proficiency</dt>
                  <dd className="mt-1 font-semibold text-slate-100">
                    Qualified — Sharpshooter (2025)
                  </dd>
                </div>
                <div className="bg-[#0b121a] px-4 py-3">
                  <dt className="text-xs text-slate-400">Education</dt>
                  <dd className="mt-1 font-semibold text-slate-100">
                    {DOSSIER_PROFILE.education}
                  </dd>
                </div>
                <div className="bg-[#0b121a] px-4 py-3 sm:col-span-2">
                  <dt className="text-xs text-slate-400">Languages</dt>
                  <dd className="mt-1 font-semibold text-slate-100">
                    {DOSSIER_PROFILE.languages.join(' · ')}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 className="font-display mb-2 text-sm font-semibold text-white">
                  Operational &amp; Technical Capabilities
                </h3>
                <ul className="space-y-2 rounded-xl border border-slate-800 bg-[#0b121a] p-4">
                  {DOSSIER_PROFILE.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeModal === 'training' && (
            <div className="space-y-4">
              <div
                role="tablist"
                aria-label="Filter training records by category"
                className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0b121a] p-1"
              >
                {(['All', 'Logistics', 'Combat', 'Medical', 'Marksmanship'] as const).map(
                  (category) => {
                    const active = trainingFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTrainingFilter(category)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-[#0b121a]">
                {filteredTraining.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-100">{entry.course}</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {entry.facility} · {entry.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:text-right">
                      <span className="text-xs font-medium text-blue-300">
                        {entry.qualification}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-slate-400">
                        {entry.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModal === 'idf' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-[#0b121a] p-4">
                <img
                  src={DOSSIER_PROFILE.assets.idfEmblem}
                  alt="IDF emblem"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 shrink-0 object-contain"
                />
                <p className="text-slate-300">
                  Published under the authority of the IDF Personnel Directorate in
                  accordance with applicable privacy and operational security
                  regulations.
                </p>
              </div>
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                {[
                  ['Prepared By', DOSSIER_PROFILE.preparedBy],
                  ['Approved By', DOSSIER_PROFILE.approvedBy],
                  ['Certification Date', DOSSIER_PROFILE.lastUpdated],
                  ['Profile Status', DOSSIER_PROFILE.verificationStatus],
                  ['Next Scheduled Review', DOSSIER_PROFILE.nextReview],
                ].map(([label, value]) => (
                  <div key={String(label)} className="bg-[#0b121a] px-4 py-3">
                    <dt className="text-xs text-slate-400">{label}</dt>
                    <dd className="mt-1 font-semibold text-slate-100">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeModal === 'serial' && (
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
              <div className="bg-[#0b121a] px-4 py-3">
                <dt className="text-xs text-slate-400">Profile Reference</dt>
                <dd className="font-mono-tabular mt-1 font-semibold text-blue-200">
                  {DOSSIER_PROFILE.referenceId}
                </dd>
              </div>
              <div className="bg-[#0b121a] px-4 py-3">
                <dt className="text-xs text-slate-400">Last Updated</dt>
                <dd className="font-mono-tabular mt-1 font-semibold text-slate-100">
                  {DOSSIER_PROFILE.lastUpdated}
                </dd>
              </div>
              <div className="bg-[#0b121a] px-4 py-3">
                <dt className="text-xs text-slate-400">Verification Status</dt>
                <dd className="mt-1 font-semibold text-emerald-300">
                  {DOSSIER_PROFILE.verificationStatus}
                </dd>
              </div>
              <div className="bg-[#0b121a] px-4 py-3">
                <dt className="text-xs text-slate-400">Edition Scope</dt>
                <dd className="mt-1 font-semibold text-slate-100">
                  Public Profile Edition
                </dd>
              </div>
            </dl>
          )}

          {activeModal === 'profile' && (
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
              {[
                ['Full Name', `${DOSSIER_PROFILE.fullName} (${DOSSIER_PROFILE.hebrewSurname})`, false],
                ['Rank', `${DOSSIER_PROFILE.rank} (${DOSSIER_PROFILE.rankHebrew})`, false],
                ['Age', String(DOSSIER_PROFILE.age), true],
                ['Date of Birth', DOSSIER_PROFILE.dateOfBirth, true],
                ['Place of Birth', DOSSIER_PROFILE.placeOfBirth, false],
                ['Sex', DOSSIER_PROFILE.sex, false],
                ['Nationality', DOSSIER_PROFILE.nationality, false],
                ['Marital Status', DOSSIER_PROFILE.maritalStatus, false],
                ['Mother\'s Name', DOSSIER_PROFILE.mothersName, false],
                ['Residential District', DOSSIER_PROFILE.residentialDistrict, false],
              ].map(([label, value, isMono]) => (
                <div key={String(label)} className="bg-[#0b121a] px-4 py-3">
                  <dt className="text-xs text-slate-400">{label}</dt>
                  <dd
                    className={`mt-1 font-semibold text-slate-100 ${
                      isMono ? 'font-mono-tabular' : ''
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {activeModal === 'physical' && (
            <div className="space-y-4">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                {[
                  ['Height', `${DOSSIER_PROFILE.heightCm} cm`, true],
                  ['Weight', `${DOSSIER_PROFILE.weightKg} kg`, true],
                  ['Build', DOSSIER_PROFILE.build, false],
                  ['Hair Color', DOSSIER_PROFILE.hairColor, false],
                  ['Eye Color', DOSSIER_PROFILE.eyeColor, false],
                  ['Blood Group / Genotype', DOSSIER_PROFILE.bloodGroup, true],
                  ['Fitness Evaluation', DOSSIER_PROFILE.fitnessEvaluation, false],
                  ['Medical Classification', DOSSIER_PROFILE.medicalClassification, false],
                  ['Vaccinations', DOSSIER_PROFILE.vaccinations, false],
                ].map(([label, value, isMono]) => (
                  <div key={String(label)} className="bg-[#0b121a] px-4 py-3">
                    <dt className="text-xs text-slate-400">{label}</dt>
                    <dd
                      className={`mt-1 font-semibold text-slate-100 ${
                        isMono ? 'font-mono-tabular' : ''
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeModal === 'rank' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 bg-[#0b121a] p-5 text-center">
                <p className="font-display text-2xl font-bold text-white">
                  {DOSSIER_PROFILE.rank} · {DOSSIER_PROFILE.rankHebrew}
                </p>
                <p className="font-mono-tabular mt-1 text-xs text-slate-400">
                  Promotion Year: {DOSSIER_PROFILE.promotionYear} · {DOSSIER_PROFILE.unit}
                </p>
              </div>
              <p className="text-slate-300">
                The rank of Samal (Sergeant) is a senior non-commissioned officer
                designation in the Israel Defense Forces, responsible for squad-level
                command, field logistics coordination, and tactical unit readiness.
              </p>
            </div>
          )}

          {activeModal === 'signature' && (
            <div className="space-y-4 text-center">
              <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-white p-4">
                <img
                  src={DOSSIER_PROFILE.assets.signature}
                  alt="Authorized signature specimen of Sgt. Lior Yair"
                  referrerPolicy="no-referrer"
                  className="h-48 w-auto scale-[2.6] object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  SGT. {DOSSIER_PROFILE.fullName.toUpperCase()} ({DOSSIER_PROFILE.hebrewSurname})
                </p>
                <p className="font-mono-tabular mt-1 text-xs text-slate-400">
                  Authenticated by IDF Personnel Directorate · {DOSSIER_PROFILE.lastUpdated}
                </p>
              </div>
            </div>
          )}

          {activeModal === 'insignia' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {UNIT_INSIGNIA.map((unit) => {
                  const selected = unit.id === currentInsignia.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => onSelectInsignia(unit.id)}
                      className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-colors ${
                        selected
                          ? 'border-blue-500 bg-[#152435]'
                          : 'border-slate-800 bg-[#0b121a] hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={unit.imageSrc}
                        alt={unit.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 object-contain"
                      />
                      <span className="truncate w-full text-xs font-semibold text-slate-100">
                        {unit.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col items-center gap-5 rounded-xl border border-slate-800 bg-[#0b121a] p-5 sm:flex-row">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-[#16222f] p-2">
                  <img
                    src={currentInsignia.imageSrc}
                    alt={`${currentInsignia.name} insignia`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-blue-300">
                    {currentInsignia.echelon}
                  </p>
                  <h3 className="font-display mt-0.5 text-lg font-bold text-white">
                    {currentInsignia.name}
                    {currentInsignia.hebrewName
                      ? ` · ${currentInsignia.hebrewName}`
                      : ''}
                  </h3>
                  <p className="mt-2 text-slate-300">{currentInsignia.description}</p>
                </div>
              </div>
            </div>
          )}

          {activeModal === 'contact' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b121a] px-4 py-3">
                  <div>
                    <span className="text-xs text-slate-400">Direct Phone</span>
                    <p className="font-mono-tabular mt-0.5 font-semibold text-slate-100">
                      {DOSSIER_PROFILE.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', DOSSIER_PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#152230] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500 hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b121a] px-4 py-3">
                  <div className="min-w-0">
                    <span className="text-xs text-slate-400">Email Address</span>
                    <p className="truncate mt-0.5 font-semibold text-slate-100">
                      {DOSSIER_PROFILE.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', DOSSIER_PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#152230] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                <div className="bg-[#0b121a] px-4 py-3">
                  <dt className="text-xs text-slate-400">Emergency Contact</dt>
                  <dd className="mt-1 font-semibold text-slate-100">
                    {DOSSIER_PROFILE.emergencyContact}
                  </dd>
                </div>
                <div className="bg-[#0b121a] px-4 py-3">
                  <dt className="text-xs text-slate-400">Residential District</dt>
                  <dd className="mt-1 font-semibold text-slate-100">
                    {DOSSIER_PROFILE.residentialDistrict}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {activeModal === 'verify' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/25 px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-emerald-200">
                      {verification.valid ? 'RECORD VERIFIED' : 'VERIFICATION ALERT'}
                    </p>
                    <p className="font-mono-tabular text-xs text-emerald-300/80">
                      {verification.referenceId} · Certified {verification.certifiedOn}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-emerald-200">
                  OVERALL RISK: {verification.overallRisk}
                </span>
              </div>

              <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-[#0b121a]">
                {verification.checks.map((check) => (
                  <div
                    key={check.label}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold text-slate-100">{check.label}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{check.detail}</p>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-emerald-300">
                      {check.passed ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                ))}
              </div>

              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                {[
                  ['Security Clearance', DOSSIER_PROFILE.securityAssessment.clearance],
                  ['Reliability Rating', DOSSIER_PROFILE.securityAssessment.reliabilityRating],
                  [
                    'Vulnerability to Recruitment',
                    DOSSIER_PROFILE.securityAssessment.vulnerabilityToRecruitment,
                  ],
                  [
                    'Insider Threat Potential',
                    DOSSIER_PROFILE.securityAssessment.insiderThreatPotential,
                  ],
                ].map(([label, value]) => (
                  <div key={String(label)} className="bg-[#0b121a] px-4 py-3">
                    <dt className="text-xs text-slate-400">{label}</dt>
                    <dd className="mt-1 font-semibold text-slate-100">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-xs text-slate-400">
                {DOSSIER_PROFILE.securityAssessment.summary}
              </p>
            </div>
          )}

          {activeModal === 'gallery' && (
            <div className="space-y-4">
              <div
                className={`flex max-h-[55vh] min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-slate-800 ${
                  currentGalleryItem.category === 'Specimen' ? 'bg-white' : 'bg-[#080d12]'
                }`}
              >
                <img
                  src={currentGalleryItem.imageSrc}
                  alt={currentGalleryItem.title}
                  referrerPolicy="no-referrer"
                  className={`max-h-[54vh] w-auto object-contain ${
                    currentGalleryItem.category === 'Specimen' ? 'scale-[2.4]' : ''
                  }`}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="font-mono-tabular text-xs text-slate-400">
                    {currentGalleryItem.category} · {currentGalleryItem.capturedDate} · Image{' '}
                    {galleryIndex + 1} of {GALLERY_ITEMS.length}
                  </p>
                  <h3 className="font-display mt-0.5 text-base font-bold text-white">
                    {currentGalleryItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    {currentGalleryItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onGalleryStep('prev')}
                    aria-label="Previous image"
                    className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-700 bg-[#152230] px-3 text-xs font-semibold text-slate-100 hover:border-blue-500 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onGalleryStep('next')}
                    aria-label="Next image"
                    className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-700 bg-[#152230] px-3 text-xs font-semibold text-slate-100 hover:border-blue-500 hover:text-white"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
