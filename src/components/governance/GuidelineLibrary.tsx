import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { BookOpen, Upload, Search } from 'lucide-react';
import { chunkGuideline, guidelineIsOld } from '@/lib/guidelines';

type Page = {content:string;page_number:number|null;section_title:string};
export function GuidelineLibrary() {
  const [sources,setSources] = useState<Tables<'guideline_sources'>[]>([]);
  const [runs,setRuns] = useState<Tables<'guideline_retrieval_runs'>[]>([]);
  const [search,setSearch] = useState('');
  const [selected,setSelected] = useState<Tables<'guideline_sources'>|null>(null);
  const [chunks,setChunks] = useState<Tables<'guideline_chunks'>[]>([]);
  const [busy,setBusy] = useState(false);
  const [file,setFile] = useState<File|null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [rights,setRights] = useState(false);
  const [form,setForm] = useState({name:'',version:'',date:'',url:''});
  const {toast} = useToast();
  const load = async () => {
    const [s,r] = await Promise.all([supabase.from('guideline_sources').select('*').order('name'),supabase.from('guideline_retrieval_runs').select('*').order('created_at',{ascending:false}).limit(20)]);
    if (s.error || r.error) {toast({title:'Library unavailable',description:s.error?.message ?? r.error?.message,variant:'destructive'});return;}
    setSources(s.data ?? []); setRuns(r.data ?? []);
  };
  useEffect(()=>{void load();},[]);
  const inspect = async (source:Tables<'guideline_sources'>) => {
    setSelected(source);setChunks([]);
    const {data,error} = await supabase.from('guideline_chunks').select('*').eq('document_id',source.id).order('chunk_index').limit(2000);
    if(error) toast({title:'Sections unavailable',description:error.message,variant:'destructive'}); else setChunks(data ?? []);
  };
  const importVersion = async (event:React.FormEvent) => {
    event.preventDefault(); if(!file || !rights) return;
    setBusy(true);
    try {
      if(file.size>20*1024*1024) throw new Error('Please use a document smaller than 20 MB.');
      let pages:Page[];
      if(file.name.toLowerCase().endsWith('.pdf')) {
        const pdfjs = await import('pdfjs-dist');
        const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const task = pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())});
        const doc = await task.promise;
        if(doc.numPages>500) {await task.destroy();throw new Error('Please import at most 500 pages at a time.');}
        pages=[];
        try {for(let i=1;i<=doc.numPages;i++) {
          const page=await doc.getPage(i);const text=await page.getTextContent();
          pages.push({content:text.items.map(item=>'str' in item?item.str:'').join(' '),page_number:i,section_title:`${form.name} — page ${i}`});
        }} finally {await task.destroy();}
      } else pages=[{content:await file.text(),page_number:null,section_title:form.name}];
      const sections=chunkGuideline(pages);
      if(!sections.length) throw new Error('No readable text found. Scanned PDFs need a text layer before importing.');
      const {error}=await supabase.rpc('import_guideline_version',{source:{name:form.name.trim(),version:form.version.trim(),publication_year:Number(form.date.slice(0,4)),publication_date:form.date,url:form.url.trim(),rights_confirmed:true},sections});
      if(error) throw error;
      toast({title:'Guideline version imported',description:`${sections.length} sections saved. The previous edition is retained as historical.`});
      setForm({name:'',version:'',date:'',url:''});setFile(null);setRights(false);setSelected(null);await load();
      if (fileInput.current) fileInput.current.value = '';
    } catch(error) {toast({title:'Import failed',description:error && typeof error==='object' && 'message' in error?String(error.message):'Could not import this document.',variant:'destructive'});}
    finally {setBusy(false);}
  };
  return <div className="space-y-6">
    <header><h2 className="text-xl font-semibold flex items-center gap-2"><BookOpen className="h-5 w-5"/>Guideline Library</h2><p className="text-sm text-muted-foreground">Versioned reference documents · research demonstration</p></header>
    <Alert><AlertDescription>Stubs have no imported recommendations and are excluded from draft-note retrieval. Reference summaries are provisional, not complete guidelines or treatment advice.</AlertDescription></Alert>
    <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/><Input aria-label="Search guideline library" className="pl-9" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search guidelines or editions"/></div>
    <div className="divide-y divide-border">{sources.filter(s=>`${s.name} ${s.version}`.toLowerCase().includes(search.toLowerCase())).map(s=><div key={s.id} className="py-4 space-y-2">
      <div className="flex flex-wrap justify-between gap-2"><h3 className="font-medium">{s.name}</h3><div className="flex gap-2"><Badge variant="outline">{s.status === 'stub'?'Stub · not imported':'Reference material'}</Badge><Badge variant={s.is_current?'secondary':'outline'}>{s.is_current?'Current reference':'Historical / unverified'}</Badge></div></div>
      <p className="text-sm">v{s.version} · Published {s.publication_date ?? s.publication_year}</p>
      {guidelineIsOld(s.publication_date,s.publication_year) && <p className="text-xs text-destructive">Publication is more than two years old. Verify against current guidance.</p>}
      <p className="text-sm text-muted-foreground">{s.notes}</p>
      <div className="flex items-center gap-4"><a href={s.url} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Official source</a><Button variant="outline" size="sm" onClick={()=>void inspect(s)}>View sections</Button></div>
    </div>)}{sources.length>0 && !sources.some(s=>`${s.name} ${s.version}`.toLowerCase().includes(search.toLowerCase())) && <p className="py-4 text-muted-foreground">No matching guidelines.</p>}</div>
    {selected && <section className="space-y-3 border-t border-border pt-4"><h3 className="font-semibold">{selected.name} — sections</h3>{!chunks.length && <p className="text-sm text-muted-foreground">No document sections imported.</p>}{chunks.map(c=><details key={c.id} className="border-b border-border py-2"><summary className="cursor-pointer text-sm">{c.section_title} · {c.chunk_index+1}</summary><p className="text-sm whitespace-pre-wrap mt-2">{c.content}</p></details>)}</section>}
    <form onSubmit={importVersion} className="border-t border-border pt-5 space-y-4">
      <h3 className="font-semibold">Import a new edition</h3>
      <div className="grid gap-4 sm:grid-cols-2">{(['name','version','date','url'] as const).map(key=><div key={key} className="space-y-1"><Label htmlFor={`guideline-${key}`}>{({name:'Guideline name',version:'Edition / version',date:'Publication date',url:'Official source URL'})[key]}</Label><Input id={`guideline-${key}`} required type={key==='date'?'date':key==='url'?'url':'text'} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></div>)}</div>
      <div className="space-y-1"><Label htmlFor="guideline-file">Document (PDF or text)</Label><Input ref={fileInput} id="guideline-file" type="file" accept=".pdf,.txt" required onChange={e=>setFile(e.target.files?.[0] ?? null)}/></div>
      <div className="flex items-start gap-2"><Checkbox id="guideline-rights" checked={rights} onCheckedChange={v=>setRights(v===true)}/><Label htmlFor="guideline-rights">I have permission to use this source document; it contains no client information.</Label></div>
      <Button type="submit" disabled={busy || !rights || !file}><Upload className="h-4 w-4 mr-2"/>{busy?'Importing…':'Import edition'}</Button>
    </form>
    <section className="border-t border-border pt-4 space-y-3"><h3 className="font-semibold">Retrieval audit</h3>{!runs.length && <p className="text-sm text-muted-foreground">No draft-note retrievals recorded.</p>}{runs.map(run=><details key={run.id} className="border-b border-border py-2"><summary className="text-sm cursor-pointer">{new Date(run.created_at).toLocaleString()} · {run.outcome} · {run.retrieved_chunk_ids.length} retrieved / {run.included_chunk_ids.length} included / {run.cited_recommendation_ids.length} cited</summary><pre className="whitespace-pre-wrap break-all text-xs max-h-96 overflow-auto bg-muted p-3 mt-2">{JSON.stringify({retrieved:run.retrieved_chunk_ids,included:run.included_chunk_ids,citations:run.guideline_sources,prompt:run.full_prompt,response:run.model_response,provenance:run.model_provenance},null,2)}</pre></details>)}</section>
  </div>;
}