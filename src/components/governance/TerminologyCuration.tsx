import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { IDIOM_NOTICE } from '@/lib/researchPositioning';
import type { Database } from '@/integrations/supabase/types';

type Mapping = Database['public']['Tables']['snomed_mappings']['Row'];
type Submission = Database['public']['Tables']['terminology_submissions']['Row'];

export function TerminologyCuration() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [rows, setRows] = useState<Mapping[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [query, setQuery] = useState('');
  const [idiom, setIdiom] = useState('');
  const [language, setLanguage] = useState('');
  const [concept, setConcept] = useState('');
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    const [m, s] = await Promise.all([
      supabase.from('snomed_mappings').select('*').order('snomed_preferred_term'),
      supabase.from('terminology_submissions').select('*').order('created_at', { ascending: false }),
    ]);
    if (m.error || s.error) { setError(m.error?.message ?? s.error?.message ?? 'Unable to load terminology'); return; }
    setRows(m.data ?? []); setSubmissions(s.data ?? []);
  };
  useEffect(() => { void load(); }, []);

  const submit = async (mapping?: Mapping) => {
    if (!user || !comment.trim() || (!mapping && (!idiom.trim() || !concept.trim()))) return;
    setBusy(true);
    const { error } = await supabase.from('terminology_submissions').insert({
      submission_type: mapping ? 'flag_incorrect' : 'idiom_mapping', snomed_mapping_id: mapping?.id ?? null,
      idiom: idiom.trim() || null, language_code: language.trim() || null,
      proposed_snomed_concept_id: mapping?.snomed_concept_id ?? concept.trim(), comment: comment.trim(), submitted_by: user.id,
    });
    setBusy(false);
    if (error) { toast({ title: 'Submission not saved', description: error.message, variant: 'destructive' }); return; }
    toast({ title: 'Submission saved', description: 'Provisional and pending review.' });
    setComment(''); await load();
  };
  const review = async (id: string, status: 'reviewed' | 'rejected') => {
    if (!user) return;
    setBusy(true);
    const { error } = await supabase.from('terminology_submissions').update({ status, reviewed_by: user.id, reviewed_at: new Date().toISOString() }).eq('id', id);
    setBusy(false);
    if (error) toast({ title: 'Review not saved', description: error.message, variant: 'destructive' });
    else await load();
  };
  const needle = query.trim().toLowerCase();
  const filtered = rows.filter(r => [r.snomed_preferred_term, r.snomed_fsn, r.snomed_concept_id, r.icd10am_code, ...r.cultural_idiom_links].some(t => t?.toLowerCase().includes(needle)));
  return <section className="space-y-5">
    <div className="space-y-2">
      <h2 className="text-xl font-semibold">Terminology curation</h2>
      <p className="text-sm text-muted-foreground">Demonstration candidates only. SNOMED CT-AU concepts and crosswalks require authoritative release verification before use. No official August 2026 release is claimed.</p>
      <p className="text-sm text-muted-foreground">ICD-10-AM Twelfth Edition applies from July 2022 to June 2025; Thirteenth Edition applies from July 2025. The local reference is not an official edition-verified catalogue.</p>
      <p className="text-sm text-muted-foreground">{IDIOM_NOTICE}</p>
    </div>
    {error && <p role="alert" className="text-destructive">{error} <Button variant="outline" onClick={load}>Retry</Button></p>}
    <Input aria-label="Search terminology" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search term, concept ID or ICD-10-AM code" />
    <div className="max-h-96 overflow-auto border border-border rounded-md">
      <Table><TableHeader><TableRow><TableHead>Preferred term / concept</TableHead><TableHead>ICD-10-AM candidate</TableHead><TableHead>Status</TableHead><TableHead>Flag</TableHead></TableRow></TableHeader>
        <TableBody>{filtered.map(r => <TableRow key={r.id}>
          <TableCell title={`${r.snomed_fsn}; ${r.cultural_idiom_links.join(', ')}`}><span className="font-medium">{r.snomed_preferred_term}</span><p className="font-mono text-xs">{r.snomed_concept_id}</p></TableCell>
          <TableCell>{r.icd10am_code ?? 'Unmapped'}</TableCell><TableCell><Badge variant="outline">{r.is_active && r.reviewed_at ? 'Reviewed mapping' : 'Unverified · inactive'}</Badge></TableCell>
          <TableCell><Button size="sm" variant="outline" disabled={busy || !comment.trim()} onClick={() => submit(r)}>Flag incorrect</Button></TableCell>
        </TableRow>)}</TableBody></Table>
    </div>
    <div className="space-y-2">
      <h3 className="font-semibold">Propose an idiom mapping / flag note</h3>
      <Input aria-label="Cultural idiom" placeholder="Cultural idiom" value={idiom} onChange={e => setIdiom(e.target.value)} />
      <Input aria-label="Language code" placeholder="Language code" value={language} onChange={e => setLanguage(e.target.value)} />
      <Input aria-label="Proposed concept ID" placeholder="Proposed SNOMED concept ID" value={concept} onChange={e => setConcept(e.target.value)} />
      <Textarea aria-label="Terminology review note" placeholder="Review note (synthetic information only)" value={comment} onChange={e => setComment(e.target.value)} />
      <Button disabled={busy || !idiom.trim() || !concept.trim() || !comment.trim()} onClick={() => submit()}>Submit for review</Button>
    </div>
    <div className="space-y-2"><h3 className="font-semibold">Review queue</h3>
      {submissions.length === 0 && <p className="text-sm text-muted-foreground">No submissions.</p>}
      {submissions.map(s => <div key={s.id} className="border-b border-border py-3 space-y-2">
        <p className="text-sm">{s.idiom ?? 'Incorrect mapping flag'} · {s.proposed_snomed_concept_id} <Badge variant="secondary">{s.status}</Badge></p><p className="text-sm whitespace-pre-wrap">{s.comment}</p>
        {s.status === 'pending' && <div className="flex gap-2"><Button size="sm" variant="outline" disabled={busy} onClick={() => review(s.id, 'reviewed')}>Mark reviewed</Button><Button size="sm" variant="outline" disabled={busy} onClick={() => review(s.id, 'rejected')}>Reject</Button></div>}
      </div>)}
    </div>
  </section>;
}