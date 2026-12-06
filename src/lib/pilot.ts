import type jsPDF from "jspdf";
import { provenanceFooter, type AIProvenance, type ClinicianApproval } from "@/lib/aiProvenance";
import { PROTOTYPE_NOTICE, EXPORT_REGULATORY_NOTICE, EXPORT_USE_NOTICE } from '@/lib/researchPositioning';

export const PILOT_WATERMARK = PROTOTYPE_NOTICE;

/**
 * Stamps the demonstration watermark into the header and footer of every page of a jsPDF document.
 * Call immediately before doc.save().
 */
export const applyPilotWatermark = (doc: jsPDF, prov?: AIProvenance | null, approval?: ClinicianApproval | null) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageCount = doc.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(190, 30, 45);
    doc.text(PILOT_WATERMARK, pageWidth / 2, 4, { align: "center" });
    doc.setFontSize(6);
    doc.text(EXPORT_REGULATORY_NOTICE, pageWidth / 2, 8, { align: "center", maxWidth: pageWidth - 16 });
    doc.text(EXPORT_USE_NOTICE, pageWidth / 2, 11.5, { align: "center", maxWidth: pageWidth - 16 });
    doc.setFontSize(7);
    doc.text(PILOT_WATERMARK, pageWidth / 2, pageHeight - 3, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(90, 90, 90);
    doc.text(provenanceFooter(prov, approval), pageWidth / 2, pageHeight - 6.5, { align: "center", maxWidth: pageWidth - 16 });
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
  }
};

/** Label attached to exported FHIR bundles and other machine-readable exports. */
export const pilotExportMeta = () => ({
  pilot: true,
  notice: PILOT_WATERMARK,
  generated_at: new Date().toISOString(),
});
