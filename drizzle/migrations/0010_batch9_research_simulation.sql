CREATE TABLE public.simulation_runs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 owner_id uuid NOT NULL,
 scenario_key text NOT NULL CHECK (scenario_key IN ('routine','self_harm','psychosis','trauma','child_safety','dfv','elder_safety','atsi_cultural','atsi_afterhours','interpreter_youth','session_extension')),
 synthetic boolean NOT NULL DEFAULT true CHECK (synthetic = true),
 rules_version text NOT NULL DEFAULT 'batch9-simulation-1.0.0' CHECK (rules_version = 'batch9-simulation-1.0.0'),
 revision integer NOT NULL DEFAULT 0 CHECK (revision >= 0),
 state jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.simulation_runs TO authenticated;
GRANT ALL ON public.simulation_runs TO service_role;
ALTER TABLE public.simulation_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY simulation_runs_admin_read ON public.simulation_runs FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')));
CREATE INDEX simulation_runs_owner_created_idx ON public.simulation_runs(owner_id,created_at DESC);
CREATE TABLE public.simulation_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 run_id uuid NOT NULL REFERENCES public.simulation_runs(id),
 actor_id uuid NOT NULL,
 revision integer NOT NULL,
 action text NOT NULL,
 events jsonb NOT NULL,
 before_state jsonb,
 after_state jsonb NOT NULL,
 synthetic boolean NOT NULL DEFAULT true CHECK(synthetic = true),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(run_id,revision)
);
GRANT SELECT ON public.simulation_events TO authenticated;
GRANT ALL ON public.simulation_events TO service_role;
ALTER TABLE public.simulation_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY simulation_events_admin_read ON public.simulation_events FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')));
CREATE INDEX simulation_events_actor_idx ON public.simulation_events(actor_id);
CREATE FUNCTION public.reject_simulation_event_mutation() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN RAISE EXCEPTION 'Simulation event snapshots are immutable'; END $$;
CREATE TRIGGER simulation_events_immutable BEFORE UPDATE OR DELETE ON public.simulation_events FOR EACH ROW EXECUTE FUNCTION public.reject_simulation_event_mutation();
CREATE FUNCTION public.commit_research_simulation(_actor uuid, _scenario text, _state jsonb, _events jsonb, _action text, _run uuid DEFAULT NULL, _revision integer DEFAULT NULL) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE prior public.simulation_runs%ROWTYPE; target uuid; next_revision integer;
BEGIN
 IF NOT public.has_role(_actor,'admin') THEN RAISE EXCEPTION 'Administrator simulation access required'; END IF;
 IF _state->>'scenarioKey' IS DISTINCT FROM _scenario OR _state->>'version' IS DISTINCT FROM 'batch9-simulation-1.0.0' OR jsonb_typeof(_events) IS DISTINCT FROM 'array' OR jsonb_array_length(_events)=0 THEN RAISE EXCEPTION 'Invalid simulation envelope'; END IF;
 IF _run IS NULL THEN
  IF _action <> 'start' OR _revision IS NOT NULL OR (_state->>'minute')::integer <> 0 OR _state->>'status' <> 'active' THEN RAISE EXCEPTION 'Invalid simulation start'; END IF;
  INSERT INTO public.simulation_runs(owner_id,scenario_key,state) VALUES(_actor,_scenario,_state) RETURNING id INTO target;
  next_revision := 0;
 ELSE
  SELECT * INTO prior FROM public.simulation_runs WHERE id=_run FOR UPDATE;
  IF NOT FOUND OR prior.owner_id <> _actor THEN RAISE EXCEPTION 'Simulation not owned by caller'; END IF;
  IF prior.revision IS DISTINCT FROM _revision THEN RAISE EXCEPTION 'Simulation changed; reload before continuing'; END IF;
  IF prior.scenario_key <> _scenario OR prior.state->>'status' = 'closed' THEN RAISE EXCEPTION 'Closed or mismatched simulation'; END IF;
  IF _action NOT IN ('advance_15','advance_day','acknowledge','record_referral','record_safeguarding','record_guardian','record_capacity','record_confidentiality','record_interpreter','record_followup','approve_extension','close') THEN RAISE EXCEPTION 'Unknown simulation action'; END IF;
  target:=_run; next_revision:=prior.revision+1;
  UPDATE public.simulation_runs SET state=_state, revision=next_revision, updated_at=now() WHERE id=target;
 END IF;
 INSERT INTO public.simulation_events(run_id,actor_id,revision,action,events,before_state,after_state) VALUES(target,_actor,next_revision,_action,_events,prior.state,_state);
 INSERT INTO public.audit_events(actor_id,actor_role,action,outcome,resource_type,resource_id,description,metadata,source)
 VALUES(_actor,'admin','execute','success','Session',target::text,'Research-only simulation action; no clinical or external action',jsonb_build_object('simulation',true,'scenario',_scenario,'revision',next_revision,'action',_action,'events',_events),'batch9-simulation');
 RETURN target;
END $$;
REVOKE ALL ON FUNCTION public.commit_research_simulation(uuid,text,jsonb,jsonb,text,uuid,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.commit_research_simulation(uuid,text,jsonb,jsonb,text,uuid,integer) TO service_role;
COMMENT ON TABLE public.simulation_runs IS 'Fixed invented research scenarios only; isolated from patients and real clinical workflows. No automated clinical decisions.';
COMMENT ON TABLE public.simulation_events IS 'Immutable synthetic rehearsal snapshots; virtual clock and simulated roles are not live escalation or clinical authorisation.';