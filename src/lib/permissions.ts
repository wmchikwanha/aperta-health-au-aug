/**
 * Role-based permission helpers for graduated UI access — Australian
 * refugee/CALD mental-health service model.
 *
 * Hierarchy (DB role values remain stable; only display labels change):
 *   admin            → Service Administrator (PHN / NGO operations)
 *     ├── psychiatrist    → Psychiatrist / Clinical Psychologist / GP-MHTP
 *     ├── clinical_nurse  → Refugee Health Nurse
 *     └── chw             → Bicultural Worker / Community Health Worker
 */

export type AppRole = "admin" | "psychiatrist" | "clinical_nurse" | "chw" | "viewer" | string | null;

const CLINICAL_ROLES: string[] = ["psychiatrist", "admin", "clinical_nurse"];

const isClinical = (role: AppRole): boolean =>
  CLINICAL_ROLES.includes(role as string);

/** Can access diagnostic formulation, clinician code entry, draft care-plan notes */
export const canAccessDiagnostics = (role: AppRole): boolean =>
  role === "psychiatrist" || role === "admin";

/** Can approve / finalise diagnostic formulations */
export const canApproveDiagnostics = (role: AppRole): boolean =>
  role === "psychiatrist" || role === "admin";

/** Can view (but not approve) clinician diagnosis and coding — Refugee Health Nurses can view */
export const canViewDiagnostics = (role: AppRole): boolean =>
  role === "psychiatrist" || role === "admin" || role === "clinical_nurse";

/** Can trigger Process Narrative (MSE generation) */
export const canProcessNarrative = (role: AppRole): boolean => isClinical(role);

/** Can access full screening battery (RHS-15, PHQ-9, GAD-7, PCL-5, HTQ-IV, WHODAS 2.0, MMSE, GDS-15) */
export const canAccessFullScreening = (role: AppRole): boolean => isClinical(role);

/** Can access analytics dashboard */
export const canAccessAnalytics = (role: AppRole): boolean =>
  role === "psychiatrist" || role === "admin";

/** Can view analytics (read-only) — Refugee Health Nurses can view */
export const canViewAnalytics = (role: AppRole): boolean =>
  role === "psychiatrist" || role === "admin" || role === "clinical_nurse";

/** Can access crisis first aid protocols */
export const canAccessCrisisProtocols = (role: AppRole): boolean => isClinical(role);

/** Can use Ask AI assistant */
export const canAccessAskAI = (role: AppRole): boolean => isClinical(role);

/** Can refer patients upward to a clinician — all roles */
export const canReferUpward = (_role: AppRole): boolean => true;

/** Can receive Bicultural Worker upward referrals */
export const canReceiveCHWReferrals = (role: AppRole): boolean => isClinical(role);

/** Can delete/amend any user's records — admin only */
export const canDeleteRecords = (role: AppRole): boolean => role === "admin";

/** Can monitor all users' work — admin only */
export const canMonitorAllUsers = (role: AppRole): boolean => role === "admin";

/** Is a Bicultural Worker / Community Health Worker */
export const isCHW = (role: AppRole): boolean => role === "chw";

/** Is a Refugee Health Nurse */
export const isClinicalNurse = (role: AppRole): boolean => role === "clinical_nurse";

/** Is a Service Administrator */
export const isAdmin = (role: AppRole): boolean => role === "admin";

/** Human-readable role label — Australian service model */
export const getRoleLabel = (role: AppRole): string => {
  switch (role) {
    case "admin": return "Service Administrator";
    case "psychiatrist": return "Psychiatrist / Clinical Psychologist";
    case "clinical_nurse": return "Refugee Health Nurse";
    case "chw": return "Bicultural Worker";
    case "viewer": return "Viewer";
    default: return role || "Unknown";
  }
};
