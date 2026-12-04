import jsPDF from 'jspdf';
import { applyPilotWatermark } from '@/lib/pilot';
import { NOTE_SECTIONS, NOTE_LABELS, MBS_DOCUMENTATION_NOTICE, NO_GUIDELINE_MATCH, guidelineIsOld, type GuidelineDraft, type GuidelineCitation } from '@/lib/guidelines';
import { REVIEW_NOTICE, PROTOTYPE_NOTICE } from '@/lib/researchPositioning';
interface ExportData {
  treatmentPlan: GuidelineDraft & {guideline_sources:GuidelineCitation[]};
  patientContext?: {patient_identifier?:string};
  generatedDate?: Date;
}
export const exportTreatmentPlanToPDF = (data:ExportData):void => {
  const doc=new jsPDF(); const margin=20; const width=doc.internal.pageSize.getWidth()-2*margin; let y=22;
  const text=(value:string,bold=false) => {
    doc.setFont('helvetica',bold?'bold':'normal'); doc.setFontSize(bold?11:9);
    for(const line of doc.splitTextToSize(value,width)) {
      if(y>265) {doc.addPage();y=22;} doc.text(line,margin,y);y+=5;
    } y+=3;
  };
  text('DRAFT CARE-PLAN NOTES FOR CLINICIAN EDITING',true);
  text(PROTOTYPE_NOTICE);text(REVIEW_NOTICE);
  text(`Unsigned draft · ${ (data.generatedDate ?? new Date()).toLocaleDateString()}`);
  if(data.patientContext?.patient_identifier) text(`Synthetic client: ${data.patientContext.patient_identifier}`);
  for(const section of NOTE_SECTIONS) {text(NOTE_LABELS[section],true);text(data.treatmentPlan.documentation_notes[section] || 'Not supplied — clinician entry required.');}
  text('Guideline basis',true);
  if(!data.treatmentPlan.guideline_sources.length) text(NO_GUIDELINE_MATCH);
  for(const citation of data.treatmentPlan.guideline_sources) {
    text(`Based on ${citation.name} v${citation.version} (${citation.publication_date ?? citation.publication_year}). Verify against current guidelines.`);
    if(guidelineIsOld(citation.publication_date,citation.publication_year)) text('Publication is more than two years old.');
    text(`${citation.section_reference}${citation.page_number?` · Page ${citation.page_number}`:''}`);
    text(citation.url);text(`Recommendation reference: ${citation.recommendation_id}`);
  }
  text('MHTP documentation reference',true);text(MBS_DOCUMENTATION_NOTICE);
  for(let page=1;page<=doc.getNumberOfPages();page++){doc.setPage(page);doc.setFontSize(8);doc.text(`Unsigned research draft · Page ${page}`,margin,285);}
  applyPilotWatermark(doc);
  doc.save(`draft-care-notes-${data.patientContext?.patient_identifier ?? 'synthetic-client'}-${new Date().toISOString().slice(0,10)}.pdf`);
};
