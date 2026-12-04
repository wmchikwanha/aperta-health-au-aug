CREATE OR REPLACE FUNCTION public.import_guideline_version(source jsonb, sections jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE sid uuid; cid uuid; entry jsonb; idx int:=0; BEGIN
IF NOT coalesce(public.has_role(auth.uid(),'admin'),false) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
IF jsonb_typeof(sections) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Provide document sections'; END IF;
IF jsonb_array_length(sections)<1 OR jsonb_array_length(sections)>2000 THEN RAISE EXCEPTION 'Provide 1–2000 document sections'; END IF;
IF source->>'rights_confirmed' IS DISTINCT FROM 'true' THEN RAISE EXCEPTION 'Permission to use the document must be confirmed'; END IF;
IF coalesce(length(trim(source->>'name')),0)=0 OR coalesce(length(trim(source->>'version')),0)=0 OR coalesce(length(source->>'publication_date'),0)=0 THEN RAISE EXCEPTION 'Name, version and publication date are required'; END IF;
PERFORM pg_advisory_xact_lock(hashtext(source->>'name'));
INSERT INTO public.guideline_sources(name,version,publication_year,publication_date,url,status,is_current,notes) VALUES(trim(source->>'name'),trim(source->>'version'),(source->>'publication_year')::int,(source->>'publication_date')::date,source->>'url','reference',false,coalesce(source->>'notes','Administrator-imported reference; clinician verification required')) RETURNING id INTO sid;
FOR entry IN SELECT value FROM jsonb_array_elements(sections) LOOP
IF coalesce(length(trim(entry->>'content')),0)<1 THEN RAISE EXCEPTION 'Empty section'; END IF;
INSERT INTO public.guideline_chunks(document_id,chunk_index,content,section_title,page_number,metadata) VALUES(sid,idx,entry->>'content',coalesce(entry->>'section_title','Document section'),(entry->>'page_number')::int,jsonb_build_object('imported_by',auth.uid(),'rights_confirmed',true)) RETURNING id INTO cid;
INSERT INTO public.treatment_recommendations(guideline_source_id,chunk_id,condition,recommendation_text,citation,section_reference,version) VALUES(sid,cid,coalesce(entry->>'condition','documentation'),entry->>'content',source->>'url',coalesce(entry->>'section_title','Document section'),source->>'version'); idx:=idx+1;
END LOOP;
UPDATE public.guideline_sources SET is_current=false WHERE name=trim(source->>'name') AND id<>sid;
UPDATE public.guideline_sources SET is_current=true WHERE id=sid;
INSERT INTO public.audit_events(actor_id,actor_role,action,outcome,resource_type,resource_id,metadata,source) VALUES(auth.uid(),'admin','document_uploaded','success','Document',sid::text,jsonb_build_object('event','guideline_version_imported','section_count',idx,'version',source->>'version'),'guideline_library'); RETURN sid; END $$;
REVOKE ALL ON FUNCTION public.import_guideline_version(jsonb,jsonb) FROM public,anon; GRANT EXECUTE ON FUNCTION public.import_guideline_version(jsonb,jsonb) TO authenticated;