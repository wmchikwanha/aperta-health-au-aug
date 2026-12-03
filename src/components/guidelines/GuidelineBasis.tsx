import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { BookOpen } from 'lucide-react';
import { guidelineIsOld, NO_GUIDELINE_MATCH, type GuidelineCitation } from '@/lib/guidelines';
export function GuidelineBasis({ citations }: { citations: GuidelineCitation[] }) {
  return <section className="space-y-3 border-t border-border pt-4">
    <h3 className="flex items-center gap-2 font-semibold"><BookOpen className="h-4 w-4" />Guideline basis</h3>
    {!citations.length ? <Alert><AlertDescription>{NO_GUIDELINE_MATCH}</AlertDescription></Alert> : citations.map(citation => <div key={citation.recommendation_id} className="space-y-1 text-sm">
      <p>Based on {citation.name} v{citation.version} ({citation.publication_date ?? citation.publication_year}). Verify against current guidelines.</p>
      {guidelineIsOld(citation.publication_date, citation.publication_year) && <Badge variant="destructive">Published more than two years ago</Badge>}
      <p className="text-muted-foreground">{citation.section_reference}{citation.page_number ? ` · Page ${citation.page_number}` : ''}</p>
      <a className="text-primary underline break-all" href={citation.url} target="_blank" rel="noreferrer">Source document</a>
      <p className="text-xs text-muted-foreground break-all">Reference {citation.recommendation_id}</p>
    </div>)}
    <p className="text-xs text-muted-foreground">References provide context only. Citation presence does not establish accuracy, treatment suitability or evaluation.</p>
  </section>;
}