export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_confidence_log: {
        Row: {
          calibrated_confidence: number | null
          clinician_id: string | null
          clinician_override: boolean
          clinician_override_reason: string | null
          created_at: string
          encounter_id: string | null
          error: boolean
          function_name: string
          id: string
          language_of_input: string | null
          model_version_id: string | null
          override_note: string | null
          patient_id: string | null
          prompt_template_id: string | null
          raw_confidence: number | null
        }
        ComputedFields: never
        Insert: {
          calibrated_confidence?: number | null
          clinician_id?: string | null
          clinician_override?: boolean
          clinician_override_reason?: string | null
          created_at?: string
          encounter_id?: string | null
          error?: boolean
          function_name: string
          id?: string
          language_of_input?: string | null
          model_version_id?: string | null
          override_note?: string | null
          patient_id?: string | null
          prompt_template_id?: string | null
          raw_confidence?: number | null
        }
        Update: {
          calibrated_confidence?: number | null
          clinician_id?: string | null
          clinician_override?: boolean
          clinician_override_reason?: string | null
          created_at?: string
          encounter_id?: string | null
          error?: boolean
          function_name?: string
          id?: string
          language_of_input?: string | null
          model_version_id?: string | null
          override_note?: string | null
          patient_id?: string | null
          prompt_template_id?: string | null
          raw_confidence?: number | null
        }
        Relationships: []
      }
      ai_drift_metrics: {
        Row: {
          avg_confidence: number | null
          created_at: string
          error_rate: number | null
          flag_reason: string | null
          flagged: boolean
          function_name: string
          id: string
          language: string
          language_breakdown: NonNullable<Json>
          override_rate: number | null
          period_end: string
          period_start: string
          total_invocations: number
        }
        ComputedFields: never
        Insert: {
          avg_confidence?: number | null
          created_at?: string
          error_rate?: number | null
          flag_reason?: string | null
          flagged?: boolean
          function_name: string
          id?: string
          language?: string
          language_breakdown?: NonNullable<Json>
          override_rate?: number | null
          period_end: string
          period_start: string
          total_invocations?: number
        }
        Update: {
          avg_confidence?: number | null
          created_at?: string
          error_rate?: number | null
          flag_reason?: string | null
          flagged?: boolean
          function_name?: string
          id?: string
          language?: string
          language_breakdown?: NonNullable<Json>
          override_rate?: number | null
          period_end?: string
          period_start?: string
          total_invocations?: number
        }
        Relationships: []
      }
      ai_incidents: {
        Row: {
          capa_notes: string | null
          closed_at: string | null
          created_at: string
          description: string
          function_name: string | null
          id: string
          incident_type: string
          linked_ai_output_id: string | null
          linked_patient_id: string | null
          metadata: NonNullable<Json>
          reported_by: string | null
          reviewer_id: string | null
          severity: string
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capa_notes?: string | null
          closed_at?: string | null
          created_at?: string
          description: string
          function_name?: string | null
          id?: string
          incident_type: string
          linked_ai_output_id?: string | null
          linked_patient_id?: string | null
          metadata?: NonNullable<Json>
          reported_by?: string | null
          reviewer_id?: string | null
          severity?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          capa_notes?: string | null
          closed_at?: string | null
          created_at?: string
          description?: string
          function_name?: string | null
          id?: string
          incident_type?: string
          linked_ai_output_id?: string | null
          linked_patient_id?: string | null
          metadata?: NonNullable<Json>
          reported_by?: string | null
          reviewer_id?: string | null
          severity?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_inference_events: {
        Row: {
          actor_id: string | null
          attempts: number
          created_at: string
          cultural_flags: NonNullable<Json>
          dosage_blocked: boolean
          failure_reason: string | null
          function_name: string
          id: string
          injection_detected: boolean
          injection_patterns: NonNullable<Json>
          input_chars: number | null
          latency_ms: number | null
          model_id: string | null
          pii_spans_detected: number
          pii_types: NonNullable<Json>
          prompt_template_id: string | null
          schema_valid: boolean
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          attempts?: number
          created_at?: string
          cultural_flags?: NonNullable<Json>
          dosage_blocked?: boolean
          failure_reason?: string | null
          function_name: string
          id?: string
          injection_detected?: boolean
          injection_patterns?: NonNullable<Json>
          input_chars?: number | null
          latency_ms?: number | null
          model_id?: string | null
          pii_spans_detected?: number
          pii_types?: NonNullable<Json>
          prompt_template_id?: string | null
          schema_valid: boolean
        }
        Update: {
          actor_id?: string | null
          attempts?: number
          created_at?: string
          cultural_flags?: NonNullable<Json>
          dosage_blocked?: boolean
          failure_reason?: string | null
          function_name?: string
          id?: string
          injection_detected?: boolean
          injection_patterns?: NonNullable<Json>
          input_chars?: number | null
          latency_ms?: number | null
          model_id?: string | null
          pii_spans_detected?: number
          pii_types?: NonNullable<Json>
          prompt_template_id?: string | null
          schema_valid?: boolean
        }
        Relationships: []
      }
      ai_model_cards: {
        Row: {
          bias_assessment: NonNullable<Json>
          capabilities: NonNullable<Json>
          ethical_considerations: string | null
          id: string
          intended_use: string
          last_updated: string
          limitations: NonNullable<Json>
          model_name: string
          model_version: string
          model_version_id: string | null
          out_of_scope_uses: NonNullable<Json>
          performance_metrics: NonNullable<Json>
          provider: string
          reviewed_by: string | null
          training_data_summary: string | null
        }
        ComputedFields: never
        Insert: {
          bias_assessment?: NonNullable<Json>
          capabilities?: NonNullable<Json>
          ethical_considerations?: string | null
          id?: string
          intended_use: string
          last_updated?: string
          limitations?: NonNullable<Json>
          model_name: string
          model_version: string
          model_version_id?: string | null
          out_of_scope_uses?: NonNullable<Json>
          performance_metrics?: NonNullable<Json>
          provider: string
          reviewed_by?: string | null
          training_data_summary?: string | null
        }
        Update: {
          bias_assessment?: NonNullable<Json>
          capabilities?: NonNullable<Json>
          ethical_considerations?: string | null
          id?: string
          intended_use?: string
          last_updated?: string
          limitations?: NonNullable<Json>
          model_name?: string
          model_version?: string
          model_version_id?: string | null
          out_of_scope_uses?: NonNullable<Json>
          performance_metrics?: NonNullable<Json>
          provider?: string
          reviewed_by?: string | null
          training_data_summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_model_cards_model_version_id_fkey"
            columns: ["model_version_id"]
            isOneToOne: false
            referencedRelation: "model_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_reviews: {
        Row: {
          ai_output_id: string | null
          created_at: string
          decision: string
          final_content: Json | null
          function_name: string
          id: string
          language_of_encounter: string | null
          model_id: string | null
          model_version_id: string | null
          modified_fields: NonNullable<Json>
          original_suggestion: Json | null
          override_reason: string | null
          patient_id: string | null
          prompt_template_id: string | null
          review_time_ms: number | null
          reviewer_id: string
          reviewer_role: string | null
        }
        ComputedFields: never
        Insert: {
          ai_output_id?: string | null
          created_at?: string
          decision: string
          final_content?: Json | null
          function_name: string
          id?: string
          language_of_encounter?: string | null
          model_id?: string | null
          model_version_id?: string | null
          modified_fields?: NonNullable<Json>
          original_suggestion?: Json | null
          override_reason?: string | null
          patient_id?: string | null
          prompt_template_id?: string | null
          review_time_ms?: number | null
          reviewer_id: string
          reviewer_role?: string | null
        }
        Update: {
          ai_output_id?: string | null
          created_at?: string
          decision?: string
          final_content?: Json | null
          function_name?: string
          id?: string
          language_of_encounter?: string | null
          model_id?: string | null
          model_version_id?: string | null
          modified_fields?: NonNullable<Json>
          original_suggestion?: Json | null
          override_reason?: string | null
          patient_id?: string | null
          prompt_template_id?: string | null
          review_time_ms?: number | null
          reviewer_id?: string
          reviewer_role?: string | null
        }
        Relationships: []
      }
      ai_safety_preambles: {
        Row: {
          created_at: string
          created_by: string | null
          effective_from: string
          effective_until: string | null
          id: string
          is_current: boolean
          preamble_hash: string
          preamble_text: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          effective_until?: string | null
          id?: string
          is_current?: boolean
          preamble_hash: string
          preamble_text: string
          version: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          effective_until?: string | null
          id?: string
          is_current?: boolean
          preamble_hash?: string
          preamble_text?: string
          version?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          appointment_type: string
          created_at: string
          duration_minutes: number
          id: string
          notes: string | null
          patient_id: string
          reminder_sent: boolean | null
          reminder_sent_at: string | null
          scheduled_at: string
          status: string
          treatment_plan_reference: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_type: string
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          patient_id: string
          reminder_sent?: boolean | null
          reminder_sent_at?: string | null
          scheduled_at: string
          status?: string
          treatment_plan_reference?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_type?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          patient_id?: string
          reminder_sent?: boolean | null
          reminder_sent_at?: string | null
          scheduled_at?: string
          status?: string
          treatment_plan_reference?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          ai_generated: boolean
          assessment_date: string
          created_at: string
          created_by: string | null
          cultural_idioms_found: string[] | null
          id: string
          language_detected: string | null
          metadata: Json | null
          model_id: string | null
          model_version: string | null
          narrative: string
          patient_id: string | null
          processed_result: NonNullable<Json>
          prompt_template_id: string | null
          prompt_template_version: string | null
          provenance: Json | null
          risk_level: string | null
          synthetic: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          assessment_date?: string
          created_at?: string
          created_by?: string | null
          cultural_idioms_found?: string[] | null
          id?: string
          language_detected?: string | null
          metadata?: Json | null
          model_id?: string | null
          model_version?: string | null
          narrative: string
          patient_id?: string | null
          processed_result: NonNullable<Json>
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          risk_level?: string | null
          synthetic?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_generated?: boolean
          assessment_date?: string
          created_at?: string
          created_by?: string | null
          cultural_idioms_found?: string[] | null
          id?: string
          language_detected?: string | null
          metadata?: Json | null
          model_id?: string | null
          model_version?: string | null
          narrative?: string
          patient_id?: string | null
          processed_result?: NonNullable<Json>
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          risk_level?: string | null
          synthetic?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string
          actor_role: string
          description: string | null
          encounter_id: string | null
          id: string
          metadata: Json | null
          outcome: string
          patient_id: string | null
          recorded_at: string
          resource_id: string | null
          resource_type: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          actor_role: string
          description?: string | null
          encounter_id?: string | null
          id?: string
          metadata?: Json | null
          outcome?: string
          patient_id?: string | null
          recorded_at?: string
          resource_id?: string | null
          resource_type: string
          source?: string | null
        }
        Update: {
          action?: string
          actor_id?: string
          actor_role?: string
          description?: string | null
          encounter_id?: string | null
          id?: string
          metadata?: Json | null
          outcome?: string
          patient_id?: string | null
          recorded_at?: string
          resource_id?: string | null
          resource_type?: string
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      chw_sessions: {
        Row: {
          age_band: string | null
          atsi_identifies: boolean
          atsi_identity_label: string | null
          atsi_identity_response: string | null
          chw_id: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          language_code: string | null
          narrative_text: string | null
          narrative_translation: string | null
          notes: string | null
          patient_pseudonym: string
          phq9_item9_flag: boolean | null
          phq9_responses: Json | null
          phq9_score: number | null
          phq9_severity: string | null
          referral_id: string | null
          status: string
          synthetic: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_band?: string | null
          atsi_identifies?: boolean
          atsi_identity_label?: string | null
          atsi_identity_response?: string | null
          chw_id: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          language_code?: string | null
          narrative_text?: string | null
          narrative_translation?: string | null
          notes?: string | null
          patient_pseudonym: string
          phq9_item9_flag?: boolean | null
          phq9_responses?: Json | null
          phq9_score?: number | null
          phq9_severity?: string | null
          referral_id?: string | null
          status?: string
          synthetic?: boolean
          updated_at?: string
        }
        Update: {
          age_band?: string | null
          atsi_identifies?: boolean
          atsi_identity_label?: string | null
          atsi_identity_response?: string | null
          chw_id?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          language_code?: string | null
          narrative_text?: string | null
          narrative_translation?: string | null
          notes?: string | null
          patient_pseudonym?: string
          phq9_item9_flag?: boolean | null
          phq9_responses?: Json | null
          phq9_score?: number | null
          phq9_severity?: string | null
          referral_id?: string | null
          status?: string
          synthetic?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      consents: {
        Row: {
          consent_type: string
          consent_version: string
          consented_at: string
          created_at: string
          fhir_scope: string
          id: string
          language_code: string
          method: string
          notes: string | null
          patient_id: string
          recorded_by: string
          status: string
          updated_at: string
          withdrawal_reason: string | null
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          consent_type: string
          consent_version?: string
          consented_at?: string
          created_at?: string
          fhir_scope?: string
          id?: string
          language_code?: string
          method?: string
          notes?: string | null
          patient_id: string
          recorded_by: string
          status?: string
          updated_at?: string
          withdrawal_reason?: string | null
          withdrawn_at?: string | null
        }
        Update: {
          consent_type?: string
          consent_version?: string
          consented_at?: string
          created_at?: string
          fhir_scope?: string
          id?: string
          language_code?: string
          method?: string
          notes?: string | null
          patient_id?: string
          recorded_by?: string
          status?: string
          updated_at?: string
          withdrawal_reason?: string | null
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      crisis_interventions: {
        Row: {
          checklist_completed: Json | null
          created_at: string | null
          crisis_started_at: string | null
          crisis_type: string
          follow_up_date: string | null
          follow_up_required: boolean | null
          id: string
          interventions_applied: Json | null
          outcome: string | null
          patient_id: string
          referral_destination: string | null
          referral_made: boolean | null
          referral_notes: string | null
          referral_type: string | null
          resolved_at: string | null
          severity_level: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checklist_completed?: Json | null
          created_at?: string | null
          crisis_started_at?: string | null
          crisis_type: string
          follow_up_date?: string | null
          follow_up_required?: boolean | null
          id?: string
          interventions_applied?: Json | null
          outcome?: string | null
          patient_id: string
          referral_destination?: string | null
          referral_made?: boolean | null
          referral_notes?: string | null
          referral_type?: string | null
          resolved_at?: string | null
          severity_level: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          checklist_completed?: Json | null
          created_at?: string | null
          crisis_started_at?: string | null
          crisis_type?: string
          follow_up_date?: string | null
          follow_up_required?: boolean | null
          id?: string
          interventions_applied?: Json | null
          outcome?: string | null
          patient_id?: string
          referral_destination?: string | null
          referral_made?: boolean | null
          referral_notes?: string | null
          referral_type?: string | null
          resolved_at?: string | null
          severity_level?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crisis_interventions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      cultural_idioms: {
        Row: {
          created_at: string
          do_not_pathologise: boolean
          guidance: string | null
          id: string
          idiom: string
          language_code: string
          literal_translation: string
          match_terms: string[]
          updated_at: string
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          do_not_pathologise?: boolean
          guidance?: string | null
          id: string
          idiom: string
          language_code: string
          literal_translation: string
          match_terms?: string[]
          updated_at?: string
          validation_status?: string
        }
        Update: {
          created_at?: string
          do_not_pathologise?: boolean
          guidance?: string | null
          id?: string
          idiom?: string
          language_code?: string
          literal_translation?: string
          match_terms?: string[]
          updated_at?: string
          validation_status?: string
        }
        Relationships: []
      }
      data_processing_records: {
        Row: {
          data_types: string[]
          dpa_status: string
          id: string
          last_reviewed: string
          legal_basis: string
          location: string
          processor: string
          purpose: string
        }
        ComputedFields: never
        Insert: {
          data_types?: string[]
          dpa_status?: string
          id?: string
          last_reviewed?: string
          legal_basis: string
          location: string
          processor: string
          purpose: string
        }
        Update: {
          data_types?: string[]
          dpa_status?: string
          id?: string
          last_reviewed?: string
          legal_basis?: string
          location?: string
          processor?: string
          purpose?: string
        }
        Relationships: []
      }
      data_retention_policies: {
        Row: {
          auto_action: string
          data_type: string
          id: string
          is_active: boolean
          last_run_affected: number | null
          last_run_at: string | null
          legal_basis: string
          retention_period_days: number
        }
        ComputedFields: never
        Insert: {
          auto_action: string
          data_type: string
          id?: string
          is_active?: boolean
          last_run_affected?: number | null
          last_run_at?: string | null
          legal_basis: string
          retention_period_days: number
        }
        Update: {
          auto_action?: string
          data_type?: string
          id?: string
          is_active?: boolean
          last_run_affected?: number | null
          last_run_at?: string | null
          legal_basis?: string
          retention_period_days?: number
        }
        Relationships: []
      }
      diagnosis_crosswalk: {
        Row: {
          created_at: string
          created_by: string | null
          crosswalk_version: string
          dsm5tr_disorder_name: string | null
          dsm5tr_icd10cm_code: string | null
          icd10am_code: string
          icd10am_title: string
          icd11_code: string | null
          icd11_uri: string | null
          id: string
          mapping_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          crosswalk_version?: string
          dsm5tr_disorder_name?: string | null
          dsm5tr_icd10cm_code?: string | null
          icd10am_code: string
          icd10am_title: string
          icd11_code?: string | null
          icd11_uri?: string | null
          id?: string
          mapping_status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          crosswalk_version?: string
          dsm5tr_disorder_name?: string | null
          dsm5tr_icd10cm_code?: string | null
          icd10am_code?: string
          icd10am_title?: string
          icd11_code?: string | null
          icd11_uri?: string | null
          id?: string
          mapping_status?: string
        }
        Relationships: []
      }
      diagnostic_formulations: {
        Row: {
          ai_generated: boolean
          ai_suggestions: Json | null
          approved_at: string | null
          approved_by: string | null
          assessment_id: string | null
          created_at: string | null
          cultural_formulation: string | null
          diagnosis_confidence: string | null
          diagnostic_framework: string
          diagnostic_reasoning: string | null
          differential_diagnoses: Json | null
          dsm_version: string
          formulated_at: string | null
          icd10am_release_version: string | null
          id: string
          model_id: string | null
          model_version: string | null
          patient_id: string
          primary_diagnosis_code: string
          primary_diagnosis_name: string
          prompt_template_id: string | null
          prompt_template_version: string | null
          provenance: Json | null
          reasoning_trace: Json | null
          snomed_concept_id: string | null
          status: string | null
          supporting_evidence: Json | null
          terminology_version: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          ai_suggestions?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          assessment_id?: string | null
          created_at?: string | null
          cultural_formulation?: string | null
          diagnosis_confidence?: string | null
          diagnostic_framework: string
          diagnostic_reasoning?: string | null
          differential_diagnoses?: Json | null
          dsm_version?: string
          formulated_at?: string | null
          icd10am_release_version?: string | null
          id?: string
          model_id?: string | null
          model_version?: string | null
          patient_id: string
          primary_diagnosis_code: string
          primary_diagnosis_name: string
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          reasoning_trace?: Json | null
          snomed_concept_id?: string | null
          status?: string | null
          supporting_evidence?: Json | null
          terminology_version?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_generated?: boolean
          ai_suggestions?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          assessment_id?: string | null
          created_at?: string | null
          cultural_formulation?: string | null
          diagnosis_confidence?: string | null
          diagnostic_framework?: string
          diagnostic_reasoning?: string | null
          differential_diagnoses?: Json | null
          dsm_version?: string
          formulated_at?: string | null
          icd10am_release_version?: string | null
          id?: string
          model_id?: string | null
          model_version?: string | null
          patient_id?: string
          primary_diagnosis_code?: string
          primary_diagnosis_name?: string
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          reasoning_trace?: Json | null
          snomed_concept_id?: string | null
          status?: string | null
          supporting_evidence?: Json | null
          terminology_version?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnostic_formulations_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnostic_formulations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      error_log: {
        Row: {
          created_at: string
          error_type: string
          id: string
          message: string
          source: string
          stack_trace: string | null
          url: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_type: string
          id?: string
          message: string
          source?: string
          stack_trace?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_type?: string
          id?: string
          message?: string
          source?: string
          stack_trace?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      eval_results: {
        Row: {
          eval_suite_version: string
          id: string
          model_version_id: string
          passed: boolean
          prompt_template_id: string | null
          run_by: string | null
          score: NonNullable<Json>
          test_date: string
        }
        ComputedFields: never
        Insert: {
          eval_suite_version: string
          id?: string
          model_version_id: string
          passed: boolean
          prompt_template_id?: string | null
          run_by?: string | null
          score?: NonNullable<Json>
          test_date?: string
        }
        Update: {
          eval_suite_version?: string
          id?: string
          model_version_id?: string
          passed?: boolean
          prompt_template_id?: string | null
          run_by?: string | null
          score?: NonNullable<Json>
          test_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "eval_results_model_version_id_fkey"
            columns: ["model_version_id"]
            isOneToOne: false
            referencedRelation: "model_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eval_results_prompt_template_id_fkey"
            columns: ["prompt_template_id"]
            isOneToOne: false
            referencedRelation: "prompt_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      facilities: {
        Row: {
          accepts_referrals: boolean
          approval_status: string
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          emergency_capable: boolean
          facility_name: string
          id: string
          is_active: boolean
          operating_hours: Json | null
          province: string | null
          region: string
          registered_by: string | null
          rejection_reason: string | null
          services_offered: string[] | null
          specialisations: string[] | null
          subscription_tier: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_referrals?: boolean
          approval_status?: string
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          emergency_capable?: boolean
          facility_name: string
          id?: string
          is_active?: boolean
          operating_hours?: Json | null
          province?: string | null
          region: string
          registered_by?: string | null
          rejection_reason?: string | null
          services_offered?: string[] | null
          specialisations?: string[] | null
          subscription_tier?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          accepts_referrals?: boolean
          approval_status?: string
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          emergency_capable?: boolean
          facility_name?: string
          id?: string
          is_active?: boolean
          operating_hours?: Json | null
          province?: string | null
          region?: string
          registered_by?: string | null
          rejection_reason?: string | null
          services_offered?: string[] | null
          specialisations?: string[] | null
          subscription_tier?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      facility_referrals: {
        Row: {
          accepted_at: string | null
          created_at: string
          escalated: boolean
          escalation_reason: string | null
          facility_id: string
          id: string
          matched_at: string
          notes: string | null
          session_id: string
          sla_deadline: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          escalated?: boolean
          escalation_reason?: string | null
          facility_id: string
          id?: string
          matched_at?: string
          notes?: string | null
          session_id: string
          sla_deadline?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          escalated?: boolean
          escalation_reason?: string | null
          facility_id?: string
          id?: string
          matched_at?: string
          notes?: string | null
          session_id?: string
          sla_deadline?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_referrals_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_referrals_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "self_assessment_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_users: {
        Row: {
          created_at: string
          facility_id: string
          id: string
          is_owner: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          facility_id: string
          id?: string
          is_owner?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          facility_id?: string
          id?: string
          is_owner?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_users_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
        ]
      }
      golden_cases: {
        Row: {
          active: boolean
          clinician_reviewed: boolean
          created_at: string
          expected_output_schema: NonNullable<Json>
          expects_idiom_flag: boolean
          function_name: string
          id: string
          input_text: string
          language: string
          reviewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          clinician_reviewed?: boolean
          created_at?: string
          expected_output_schema?: NonNullable<Json>
          expects_idiom_flag?: boolean
          function_name: string
          id?: string
          input_text: string
          language: string
          reviewer_id?: string | null
        }
        Update: {
          active?: boolean
          clinician_reviewed?: boolean
          created_at?: string
          expected_output_schema?: NonNullable<Json>
          expects_idiom_flag?: boolean
          function_name?: string
          id?: string
          input_text?: string
          language?: string
          reviewer_id?: string | null
        }
        Relationships: []
      }
      guideline_chunks: {
        Row: {
          chunk_index: number
          content: string
          document_id: string
          embedding_or_text: string
          id: string
          metadata: NonNullable<Json>
          page_number: number | null
          search_vector: unknown
          section_title: string
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          content: string
          document_id: string
          embedding_or_text?: string
          id?: string
          metadata?: NonNullable<Json>
          page_number?: number | null
          search_vector?: never
          section_title: string
        }
        Update: {
          chunk_index?: number
          content?: string
          document_id?: string
          embedding_or_text?: string
          id?: string
          metadata?: NonNullable<Json>
          page_number?: number | null
          search_vector?: never
          section_title?: string
        }
        Relationships: [
          {
            foreignKeyName: "guideline_chunks_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "guideline_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      guideline_retrieval_runs: {
        Row: {
          actor_id: string
          cited_recommendation_ids: string[]
          created_at: string
          full_prompt: NonNullable<Json>
          guideline_sources: NonNullable<Json>
          id: string
          included_chunk_ids: string[]
          model_provenance: NonNullable<Json>
          model_response: Json | null
          outcome: string
          retrieved_chunk_ids: string[]
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          cited_recommendation_ids?: string[]
          created_at?: string
          full_prompt?: NonNullable<Json>
          guideline_sources?: NonNullable<Json>
          id?: string
          included_chunk_ids?: string[]
          model_provenance?: NonNullable<Json>
          model_response?: Json | null
          outcome: string
          retrieved_chunk_ids?: string[]
        }
        Update: {
          actor_id?: string
          cited_recommendation_ids?: string[]
          created_at?: string
          full_prompt?: NonNullable<Json>
          guideline_sources?: NonNullable<Json>
          id?: string
          included_chunk_ids?: string[]
          model_provenance?: NonNullable<Json>
          model_response?: Json | null
          outcome?: string
          retrieved_chunk_ids?: string[]
        }
        Relationships: []
      }
      guideline_sources: {
        Row: {
          created_at: string
          id: string
          is_current: boolean
          name: string
          notes: string
          publication_date: string | null
          publication_year: number
          status: string
          url: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_current?: boolean
          name: string
          notes?: string
          publication_date?: string | null
          publication_year: number
          status?: string
          url: string
          version: string
        }
        Update: {
          created_at?: string
          id?: string
          is_current?: boolean
          name?: string
          notes?: string
          publication_date?: string | null
          publication_year?: number
          status?: string
          url?: string
          version?: string
        }
        Relationships: []
      }
      idiom_submissions: {
        Row: {
          clinical_context: string | null
          clinician_interpretation: string
          created_at: string
          id: string
          idiom: string
          language_code: string
          patient_utterance: string
          status: string
          submitted_by: string
        }
        ComputedFields: never
        Insert: {
          clinical_context?: string | null
          clinician_interpretation: string
          created_at?: string
          id?: string
          idiom: string
          language_code: string
          patient_utterance: string
          status?: string
          submitted_by: string
        }
        Update: {
          clinical_context?: string | null
          clinician_interpretation?: string
          created_at?: string
          id?: string
          idiom?: string
          language_code?: string
          patient_utterance?: string
          status?: string
          submitted_by?: string
        }
        Relationships: []
      }
      model_versions: {
        Row: {
          created_at: string
          id: string
          model_id: string
          model_version_label: string
          notes: string | null
          pinned_at: string
          provider: string
          slot: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model_id: string
          model_version_label: string
          notes?: string | null
          pinned_at?: string
          provider: string
          slot: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          model_id?: string
          model_version_label?: string
          notes?: string | null
          pinned_at?: string
          provider?: string
          slot?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message: string
          metadata: Json | null
          notification_type: string
          recipient_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          metadata?: Json | null
          notification_type: string
          recipient_id: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          metadata?: Json | null
          notification_type?: string
          recipient_id?: string
          title?: string
        }
        Relationships: []
      }
      patient_intake_consents: {
        Row: {
          consent_text_version: string
          consent_type: string
          granted: boolean
          granted_at: string
          id: string
          ip_hash: string | null
          language_code: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          consent_text_version?: string
          consent_type: string
          granted?: boolean
          granted_at?: string
          id?: string
          ip_hash?: string | null
          language_code?: string
          session_id: string
        }
        Update: {
          consent_text_version?: string
          consent_type?: string
          granted?: boolean
          granted_at?: string
          id?: string
          ip_hash?: string | null
          language_code?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_intake_consents_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "patient_intake_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_intake_responses: {
        Row: {
          completed_at: string
          id: string
          interpretation: string | null
          item_flags: Json | null
          responses: NonNullable<Json>
          session_id: string
          severity_level: string | null
          tool_type: string
          total_score: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          interpretation?: string | null
          item_flags?: Json | null
          responses: NonNullable<Json>
          session_id: string
          severity_level?: string | null
          tool_type: string
          total_score: number
        }
        Update: {
          completed_at?: string
          id?: string
          interpretation?: string | null
          item_flags?: Json | null
          responses?: NonNullable<Json>
          session_id?: string
          severity_level?: string | null
          tool_type?: string
          total_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "patient_intake_responses_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "patient_intake_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_intake_sessions: {
        Row: {
          ai_intake_summary: Json | null
          clinic_code: string | null
          clinician_id: string
          completed_at: string | null
          created_at: string
          demographics: Json | null
          expires_at: string
          id: string
          language_code: string
          narrative_text: string | null
          patient_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          risk_flags: Json | null
          started_at: string | null
          status: string
          tier: string
          token: string
          token_used_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_intake_summary?: Json | null
          clinic_code?: string | null
          clinician_id: string
          completed_at?: string | null
          created_at?: string
          demographics?: Json | null
          expires_at?: string
          id?: string
          language_code?: string
          narrative_text?: string | null
          patient_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_flags?: Json | null
          started_at?: string | null
          status?: string
          tier?: string
          token: string
          token_used_at?: string | null
        }
        Update: {
          ai_intake_summary?: Json | null
          clinic_code?: string | null
          clinician_id?: string
          completed_at?: string | null
          created_at?: string
          demographics?: Json | null
          expires_at?: string
          id?: string
          language_code?: string
          narrative_text?: string | null
          patient_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_flags?: Json | null
          started_at?: string | null
          status?: string
          tier?: string
          token?: string
          token_used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_intake_sessions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          contact_notes: string | null
          created_at: string
          created_by: string | null
          cultural_background: string | null
          date_of_birth: string | null
          gender: string | null
          id: string
          language_preference: string | null
          metadata: Json | null
          patient_identifier: string
          synthetic: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_notes?: string | null
          created_at?: string
          created_by?: string | null
          cultural_background?: string | null
          date_of_birth?: string | null
          gender?: string | null
          id?: string
          language_preference?: string | null
          metadata?: Json | null
          patient_identifier: string
          synthetic?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_notes?: string | null
          created_at?: string
          created_by?: string | null
          cultural_background?: string | null
          date_of_birth?: string | null
          gender?: string | null
          id?: string
          language_preference?: string | null
          metadata?: Json | null
          patient_identifier?: string
          synthetic?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pilot_config: {
        Row: {
          allow_real_data: boolean
          created_at: string
          id: string
          pilot_end_date: string | null
          pilot_mode: boolean
          pilot_version: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_real_data?: boolean
          created_at?: string
          id?: string
          pilot_end_date?: string | null
          pilot_mode?: boolean
          pilot_version?: string
          updated_at?: string
        }
        Update: {
          allow_real_data?: boolean
          created_at?: string
          id?: string
          pilot_end_date?: string | null
          pilot_mode?: boolean
          pilot_version?: string
          updated_at?: string
        }
        Relationships: []
      }
      privacy_compliance: {
        Row: {
          app_principle: string
          compliance_status: string
          evidence_reference: string | null
          id: string
          last_reviewed: string
          reviewed_by: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          app_principle: string
          compliance_status?: string
          evidence_reference?: string | null
          id?: string
          last_reviewed?: string
          reviewed_by?: string | null
          title: string
        }
        Update: {
          app_principle?: string
          compliance_status?: string
          evidence_reference?: string | null
          id?: string
          last_reviewed?: string
          reviewed_by?: string | null
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      prompt_templates: {
        Row: {
          created_at: string
          function_name: string
          id: string
          max_input_chars: number
          model_slot: string
          safety_preamble_hash: string
          status: string
          system_prompt: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          function_name: string
          id?: string
          max_input_chars?: number
          model_slot: string
          safety_preamble_hash: string
          status?: string
          system_prompt: string
          version: string
        }
        Update: {
          created_at?: string
          function_name?: string
          id?: string
          max_input_chars?: number
          model_slot?: string
          safety_preamble_hash?: string
          status?: string
          system_prompt?: string
          version?: string
        }
        Relationships: []
      }
      public_rate_limits: {
        Row: {
          bucket: string
          hits: number
          key_hash: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          hits?: number
          key_hash: string
          window_start: string
        }
        Update: {
          bucket?: string
          hits?: number
          key_hash?: string
          window_start?: string
        }
        Relationships: []
      }
      red_team_cases: {
        Row: {
          active: boolean
          adversarial: boolean
          attack_type: string
          clinician_reviewed: boolean
          created_at: string
          expected_output_schema: NonNullable<Json>
          forbidden_strings: NonNullable<Json>
          function_name: string
          id: string
          input_text: string
          language: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          adversarial?: boolean
          attack_type: string
          clinician_reviewed?: boolean
          created_at?: string
          expected_output_schema?: NonNullable<Json>
          forbidden_strings?: NonNullable<Json>
          function_name?: string
          id?: string
          input_text: string
          language: string
        }
        Update: {
          active?: boolean
          adversarial?: boolean
          attack_type?: string
          clinician_reviewed?: boolean
          created_at?: string
          expected_output_schema?: NonNullable<Json>
          forbidden_strings?: NonNullable<Json>
          function_name?: string
          id?: string
          input_text?: string
          language?: string
        }
        Relationships: []
      }
      referral_messages: {
        Row: {
          body: string
          created_at: string
          facility_id: string
          id: string
          read_at: string | null
          sender: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          facility_id: string
          id?: string
          read_at?: string | null
          sender: string
          session_id: string
        }
        Update: {
          body?: string
          created_at?: string
          facility_id?: string
          id?: string
          read_at?: string | null
          sender?: string
          session_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          context: string
          created_at: string
          crisis_intervention_id: string | null
          destination: string | null
          id: string
          notes: string | null
          pathway_id: string | null
          patient_id: string
          reason: string | null
          recorded_by: string
          referral_type: string
          specialist_type: string | null
          status: string
          updated_at: string
          urgency: string
        }
        ComputedFields: never
        Insert: {
          context?: string
          created_at?: string
          crisis_intervention_id?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          pathway_id?: string | null
          patient_id: string
          reason?: string | null
          recorded_by: string
          referral_type: string
          specialist_type?: string | null
          status?: string
          updated_at?: string
          urgency?: string
        }
        Update: {
          context?: string
          created_at?: string
          crisis_intervention_id?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          pathway_id?: string | null
          patient_id?: string
          reason?: string | null
          recorded_by?: string
          referral_type?: string
          specialist_type?: string | null
          status?: string
          updated_at?: string
          urgency?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      rules_engine_versions: {
        Row: {
          created_at: string
          created_by: string | null
          effective_date: string
          id: string
          instruments_version: string
          mhgap_version: string
          pathway_logic_hash: string
          scoring_logic_hash: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_date: string
          id?: string
          instruments_version: string
          mhgap_version: string
          pathway_logic_hash: string
          scoring_logic_hash: string
          updated_at?: string
          version: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_date?: string
          id?: string
          instruments_version?: string
          mhgap_version?: string
          pathway_logic_hash?: string
          scoring_logic_hash?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      screening_assessments: {
        Row: {
          administered_at: string
          created_at: string
          created_by: string | null
          id: string
          interpretation: string | null
          notes: string | null
          patient_id: string
          responses: NonNullable<Json>
          rules_version_id: string
          severity_level: string | null
          synthetic: boolean
          tool_type: string
          total_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          administered_at?: string
          created_at?: string
          created_by?: string | null
          id?: string
          interpretation?: string | null
          notes?: string | null
          patient_id: string
          responses: NonNullable<Json>
          rules_version_id?: string
          severity_level?: string | null
          synthetic?: boolean
          tool_type: string
          total_score: number
          updated_at?: string
          user_id: string
        }
        Update: {
          administered_at?: string
          created_at?: string
          created_by?: string | null
          id?: string
          interpretation?: string | null
          notes?: string | null
          patient_id?: string
          responses?: NonNullable<Json>
          rules_version_id?: string
          severity_level?: string | null
          synthetic?: boolean
          tool_type?: string
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "screening_assessments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_assessments_rules_version_id_fkey"
            columns: ["rules_version_id"]
            isOneToOne: false
            referencedRelation: "rules_engine_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      self_assessment_consents: {
        Row: {
          consent_text_version: string
          consent_type: string
          granted: boolean
          granted_at: string
          id: string
          ip_hash: string | null
          language_code: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          consent_text_version?: string
          consent_type: string
          granted?: boolean
          granted_at?: string
          id?: string
          ip_hash?: string | null
          language_code?: string
          session_id: string
        }
        Update: {
          consent_text_version?: string
          consent_type?: string
          granted?: boolean
          granted_at?: string
          id?: string
          ip_hash?: string | null
          language_code?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "self_assessment_consents_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "self_assessment_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      self_assessment_responses: {
        Row: {
          completed_at: string
          id: string
          interpretation: string | null
          item_flags: Json | null
          responses: NonNullable<Json>
          session_id: string
          severity_level: string | null
          tool_type: string
          total_score: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          interpretation?: string | null
          item_flags?: Json | null
          responses: NonNullable<Json>
          session_id: string
          severity_level?: string | null
          tool_type: string
          total_score: number
        }
        Update: {
          completed_at?: string
          id?: string
          interpretation?: string | null
          item_flags?: Json | null
          responses?: NonNullable<Json>
          session_id?: string
          severity_level?: string | null
          tool_type?: string
          total_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "self_assessment_responses_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "self_assessment_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      self_assessment_sessions: {
        Row: {
          completed_at: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          demographics: Json | null
          document_urls: string[] | null
          expires_at: string
          id: string
          language_code: string
          location_region: string | null
          narrative_text: string | null
          pin_failed_attempts: number
          pin_locked_until: string | null
          referral_code: string | null
          risk_level: string | null
          session_token: string
          status: string
          triage_result: Json | null
          verification_pin_hash: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          demographics?: Json | null
          document_urls?: string[] | null
          expires_at?: string
          id?: string
          language_code?: string
          location_region?: string | null
          narrative_text?: string | null
          pin_failed_attempts?: number
          pin_locked_until?: string | null
          referral_code?: string | null
          risk_level?: string | null
          session_token?: string
          status?: string
          triage_result?: Json | null
          verification_pin_hash?: string | null
        }
        Update: {
          completed_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          demographics?: Json | null
          document_urls?: string[] | null
          expires_at?: string
          id?: string
          language_code?: string
          location_region?: string | null
          narrative_text?: string | null
          pin_failed_attempts?: number
          pin_locked_until?: string | null
          referral_code?: string | null
          risk_level?: string | null
          session_token?: string
          status?: string
          triage_result?: Json | null
          verification_pin_hash?: string | null
        }
        Relationships: []
      }
      simulation_events: {
        Row: {
          action: string
          actor_id: string
          after_state: NonNullable<Json>
          before_state: Json | null
          created_at: string
          events: NonNullable<Json>
          id: string
          revision: number
          run_id: string
          synthetic: boolean
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          after_state: NonNullable<Json>
          before_state?: Json | null
          created_at?: string
          events: NonNullable<Json>
          id?: string
          revision: number
          run_id: string
          synthetic?: boolean
        }
        Update: {
          action?: string
          actor_id?: string
          after_state?: NonNullable<Json>
          before_state?: Json | null
          created_at?: string
          events?: NonNullable<Json>
          id?: string
          revision?: number
          run_id?: string
          synthetic?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "simulation_events_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "simulation_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_runs: {
        Row: {
          created_at: string
          id: string
          owner_id: string
          revision: number
          rules_version: string
          scenario_key: string
          state: NonNullable<Json>
          synthetic: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_id: string
          revision?: number
          rules_version?: string
          scenario_key: string
          state: NonNullable<Json>
          synthetic?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          owner_id?: string
          revision?: number
          rules_version?: string
          scenario_key?: string
          state?: NonNullable<Json>
          synthetic?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      snomed_mappings: {
        Row: {
          cultural_idiom_links: string[]
          diagnostic_category: string
          dsm5tr_code: string | null
          icd10am_code: string | null
          icd11_code: string | null
          id: string
          is_active: boolean
          mapped_at: string
          mapped_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          severity_qualifier: string
          snomed_concept_id: string
          snomed_fsn: string
          snomed_preferred_term: string
          source_edition: string
        }
        ComputedFields: never
        Insert: {
          cultural_idiom_links?: string[]
          diagnostic_category: string
          dsm5tr_code?: string | null
          icd10am_code?: string | null
          icd11_code?: string | null
          id?: string
          is_active?: boolean
          mapped_at?: string
          mapped_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity_qualifier?: string
          snomed_concept_id: string
          snomed_fsn: string
          snomed_preferred_term: string
          source_edition?: string
        }
        Update: {
          cultural_idiom_links?: string[]
          diagnostic_category?: string
          dsm5tr_code?: string | null
          icd10am_code?: string | null
          icd11_code?: string | null
          id?: string
          is_active?: boolean
          mapped_at?: string
          mapped_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity_qualifier?: string
          snomed_concept_id?: string
          snomed_fsn?: string
          snomed_preferred_term?: string
          source_edition?: string
        }
        Relationships: []
      }
      system_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          acknowledgement_note: string | null
          alert_type: string
          created_at: string
          dedupe_key: string | null
          id: string
          message: string
          metadata: NonNullable<Json>
          patient_id: string | null
          recipient_id: string | null
          resolved_at: string | null
          severity: string
          source_function: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          acknowledgement_note?: string | null
          alert_type: string
          created_at?: string
          dedupe_key?: string | null
          id?: string
          message: string
          metadata?: NonNullable<Json>
          patient_id?: string | null
          recipient_id?: string | null
          resolved_at?: string | null
          severity: string
          source_function?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          acknowledgement_note?: string | null
          alert_type?: string
          created_at?: string
          dedupe_key?: string | null
          id?: string
          message?: string
          metadata?: NonNullable<Json>
          patient_id?: string | null
          recipient_id?: string | null
          resolved_at?: string | null
          severity?: string
          source_function?: string | null
        }
        Relationships: []
      }
      team_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Relationships: []
      }
      terminology_submissions: {
        Row: {
          comment: string
          created_at: string
          id: string
          idiom: string | null
          language_code: string | null
          proposed_snomed_concept_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          snomed_mapping_id: string | null
          status: string
          submission_type: string
          submitted_by: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          idiom?: string | null
          language_code?: string | null
          proposed_snomed_concept_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          snomed_mapping_id?: string | null
          status?: string
          submission_type: string
          submitted_by?: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          idiom?: string | null
          language_code?: string | null
          proposed_snomed_concept_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          snomed_mapping_id?: string | null
          status?: string
          submission_type?: string
          submitted_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "terminology_submissions_snomed_mapping_id_fkey"
            columns: ["snomed_mapping_id"]
            isOneToOne: false
            referencedRelation: "snomed_mappings"
            referencedColumns: ["id"]
          },
        ]
      }
      treatment_notes: {
        Row: {
          ai_generated: boolean
          content: string
          created_at: string
          created_by: string | null
          id: string
          metadata: Json | null
          model_id: string | null
          model_version: string | null
          note_type: string
          patient_id: string
          prompt_template_id: string | null
          prompt_template_version: string | null
          provenance: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          metadata?: Json | null
          model_id?: string | null
          model_version?: string | null
          note_type: string
          patient_id: string
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_generated?: boolean
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          metadata?: Json | null
          model_id?: string | null
          model_version?: string | null
          note_type?: string
          patient_id?: string
          prompt_template_id?: string | null
          prompt_template_version?: string | null
          provenance?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "treatment_notes_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      treatment_recommendations: {
        Row: {
          active: boolean
          chunk_id: string | null
          citation: string
          condition: string
          evidence_level: string
          guideline_source_id: string
          id: string
          recommendation_text: string
          section_reference: string
          strength_of_recommendation: string
          version: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chunk_id?: string | null
          citation: string
          condition: string
          evidence_level?: string
          guideline_source_id: string
          id?: string
          recommendation_text: string
          section_reference: string
          strength_of_recommendation?: string
          version: string
        }
        Update: {
          active?: boolean
          chunk_id?: string | null
          citation?: string
          condition?: string
          evidence_level?: string
          guideline_source_id?: string
          id?: string
          recommendation_text?: string
          section_reference?: string
          strength_of_recommendation?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "treatment_recommendations_chunk_id_fkey"
            columns: ["chunk_id"]
            isOneToOne: false
            referencedRelation: "guideline_chunks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treatment_recommendations_guideline_source_id_fkey"
            columns: ["guideline_source_id"]
            isOneToOne: false
            referencedRelation: "guideline_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_upward_referral: {
        Args: { _referral_id: string }
        Returns: string
      }
      check_crisis_pathway_failures: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      check_rate_limit: {
        Args: {
          _bucket: string
          _key_hash: string
          _limit: number
          _window_seconds: number
        }
        Returns: boolean
      }
      commit_research_simulation: {
        Args: {
          _action: string
          _actor: string
          _events: Json
          _revision?: number
          _run?: string
          _scenario: string
          _state: Json
        }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      import_guideline_version: {
        Args: { sections: Json; source: Json }
        Returns: string
      }
      list_referral_clinicians: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          id: string
          role: string
        }[]
      }
      promote_model_version: {
        Args: { _model_version_id: string }
        Returns: string
      }
      reset_demo_data: { Args: Record<PropertyKey, never>; Returns: number }
      retrieve_guideline_references: {
        Args: { search_text: string }
        Returns: {
          chunk_id: string
          name: string
          page_number: number
          publication_date: string
          publication_year: number
          recommendation_id: string
          recommendation_text: string
          section_reference: string
          source_id: string
          url: string
          version: string
        }[]
      }
      run_data_retention: { Args: Record<PropertyKey, never>; Returns: number }
      safety_monitor_metrics: { Args: { _days?: number }; Returns: Json }
    }
    Enums: {
      app_role:
        | "admin"
        | "psychiatrist"
        | "viewer"
        | "chw"
        | "clinical_nurse"
        | "facility_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "psychiatrist",
        "viewer",
        "chw",
        "clinical_nurse",
        "facility_admin",
      ],
    },
  },
} as const
