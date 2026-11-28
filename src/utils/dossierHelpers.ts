import type { DossierProfile, TrainingEntry } from '../data/dossierData';

export interface VerificationResult {
  valid: boolean;
  referenceId: string;
  serviceNumber: string;
  certifiedOn: string;
  overallRisk: string;
  checks: Array<{
    label: string;
    passed: boolean;
    detail: string;
  }>;
}

export function getNextGalleryIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  total: number
): number {
  if (total <= 0) return 0;
  const normalized = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (normalized + 1) % total;
  }
  return (normalized - 1 + total) % total;
}

export function filterTrainingEntries(
  entries: TrainingEntry[],
  category: 'All' | TrainingEntry['category']
): TrainingEntry[] {
  if (category === 'All') return entries;
  return entries.filter((entry) => entry.category === category);
}

export function verifyDossierRecord(profile: DossierProfile): VerificationResult {
  const serviceNumberValid = /^\d{7}$/.test(profile.serviceNumber);
  const referenceValid = /^PSB-\d{4}-\d{2}-\d{4}$/.test(profile.referenceId);
  const clearanceValid = profile.securityAssessment.overallRisk === 'LOW';
  const medicalFit = profile.fitnessEvaluation.startsWith('PASS');

  return {
    valid: serviceNumberValid && referenceValid && clearanceValid && medicalFit,
    referenceId: profile.referenceId,
    serviceNumber: profile.serviceNumber,
    certifiedOn: profile.lastUpdated,
    overallRisk: profile.securityAssessment.overallRisk,
    checks: [
      {
        label: 'Service Number Registry',
        passed: serviceNumberValid,
        detail: `${profile.serviceNumber} · Active NCO Registry`,
      },
      {
        label: 'Directorate Reference Code',
        passed: referenceValid,
        detail: `${profile.referenceId} · Certified ${profile.lastUpdated}`,
      },
      {
        label: 'Medical & Fitness Standing',
        passed: medicalFit,
        detail: profile.fitnessEvaluation,
      },
      {
        label: 'Security & Reliability Assessment',
        passed: clearanceValid,
        detail: `Clearance: ${profile.securityAssessment.clearance} · Rating ${profile.securityAssessment.reliabilityRating}`,
      },
    ],
  };
}

export function formatDossierExportText(profile: DossierProfile): string {
  return [
    '============================================================',
    'ISRAEL DEFENSE FORCES · PERSONNEL DIRECTORATE',
    `PERSONNEL DOSSIER · ${profile.referenceId}`,
    `CLASSIFICATION: ${profile.classification}`,
    '============================================================',
    '',
    `FULL NAME:         ${profile.fullName} (${profile.hebrewSurname})`,
    `RANK:              ${profile.rank} (Promoted ${profile.promotionYear})`,
    `SERVICE NUMBER:    ${profile.serviceNumber}`,
    `UNIT:              ${profile.unit}`,
    `COMMAND:           ${profile.command}`,
    `DIVISION:          ${profile.division}`,
    `MOS:               ${profile.mos}`,
    `ENLISTMENT:        ${profile.enlistmentDate} (${profile.yearsOfService} years)`,
    `CURRENT SECTOR:    ${profile.currentSector} (Deployed ${profile.deploymentDate})`,
    '',
    '--- SUBJECT & PHYSICAL PROFILE ---',
    `AGE / DOB:         ${profile.age} · ${profile.dateOfBirth}`,
    `PLACE OF BIRTH:    ${profile.placeOfBirth}`,
    `NATIONALITY:       ${profile.nationality} · ${profile.sex} · ${profile.maritalStatus}`,
    `HEIGHT / WEIGHT:   ${profile.heightCm} cm / ${profile.weightKg} kg (${profile.build})`,
    `HAIR / EYES:       ${profile.hairColor} / ${profile.eyeColor}`,
    `BLOOD / GENOTYPE:  ${profile.bloodGroup}`,
    `FITNESS / MEDICAL: ${profile.fitnessEvaluation} · ${profile.medicalClassification}`,
    '',
    '--- CONTACT & CERTIFICATION ---',
    `PHONE:             ${profile.phone}`,
    `EMAIL:             ${profile.email}`,
    `DISTRICT:          ${profile.residentialDistrict}`,
    `PREPARED BY:       ${profile.preparedBy}`,
    `APPROVED BY:       ${profile.approvedBy}`,
    `STATUS:            ${profile.verificationStatus} (${profile.lastUpdated})`,
    `NEXT REVIEW:       ${profile.nextReview}`,
    '============================================================',
  ].join('\n');
}
