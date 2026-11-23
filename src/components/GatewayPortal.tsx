import React, { useState } from 'react';
import { WaveboundLogo } from './WaveboundLogo';
import { ActiveTab } from './Header';
import { EvidenceDossierModal } from './EvidenceDossierModal';
import { IssueReportModal } from './IssueReportModal';
import {
  ShieldCheck,
  Layers,
  ArrowRight,
  Scale,
  FileCheck2,
  Code2,
  HeartHandshake,
  Filter,
  Sparkles
} from 'lucide-react';

interface GatewayPortalProps {
  onSelectTab: (tab: ActiveTab) => void;
  onNavigateToConcept: (conceptId: string) => void;
  onNavigateToSection: (sectionId: string) => void;
  onNavigateToGlossary: (termId: string) => void;
}

export const GatewayPortal: React.FC<GatewayPortalProps> = ({
  onSelectTab,
  onNavigateToConcept,
  onNavigateToSection,
  onNavigateToGlossary
}) => {
  // Phase 1: Dual-Persona Routing State
  const [personaFocus, setPersonaFocus] = useState<'all' | 'ig-handbook' | 'data-technical'>('all');
  // Phase 2: Evidence Dossier Modal State
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);

  const baselineEvaluation = {
    gates: [
      {
        gateName: 'IRAS Accredited Researcher Credential Validated',
        status: 'PASS' as const,
        rationale: 'Named researcher identity verified against national accreditation registry (UK Health Data Research Alliance). Caldicott Principle 4 satisfied.',
        statutoryBasis: 'Caldicott Principle 4; Digital Economy Act 2017 s64.',
        triggerNode: 'tre:ResearcherCredentialShape § 3.1',
        decisionRef: 'D-003',
        decisionTitle: 'Trusted Inputs & Identity Verification'
      },
      {
        gateName: 'Research Ethics Committee (REC) Favourable Opinion',
        status: 'PASS' as const,
        rationale: 'Independent Research Ethics Committee (REC) favourable ethical opinion confirmed on IRAS register (Ref: 24/LO/0812). Caldicott Principle 1 adhered to.',
        statutoryBasis: 'Caldicott Principle 1; Governance Arrangements for Research Ethics Committees (GAfREC).',
        triggerNode: 'tre:ResearchEthicsApprovalShape § 2.2',
        decisionRef: 'D-004',
        decisionTitle: 'Statutory Research Ethics & Public Benefit'
      },
      {
        gateName: 'NHS Act 2006 Section 251 Statutory Clearance',
        status: 'PASS' as const,
        rationale: 'Active Confidentiality Advisory Group (CAG) statutory support for processing confidential patient information without prior consent.',
        statutoryBasis: 'NHS Act 2006 Section 251; Health Service (Control of Patient Information) Regs 2002.',
        triggerNode: 'tre:StatutoryClearanceShape § 1.4',
        decisionRef: 'D-002',
        decisionTitle: 'Section 251 Statutory Clearance & Legal Basis'
      },
      {
        gateName: 'Least-Privilege Network Isolation Verified',
        status: 'PASS' as const,
        rationale: 'Restricted Kubernetes namespace; non-blocking audit controllers; outbound internet traffic blocked at policy decision point (PDP). Internal package mirrors operational.',
        statutoryBasis: 'NHS Data Security & Protection Toolkit (DSPT) Assertion 1.5; ISO/IEC 27001:2022 Annex A.8.20–A.8.22.',
        triggerNode: 'tre:NetworkEnclaveShape § 4.3',
        decisionRef: 'D-007',
        decisionTitle: 'Enforcement Point Selection & Enclave Network Boundary'
      },
      {
        gateName: 'Safe Outputs: Statistical Disclosure Control (SDC) Passed',
        status: 'PASS' as const,
        rationale: 'Candidate aggregated data satisfies primary cell suppression (min cell k = 14 ≥ 10) and dominance threshold (top-2 share = 54% ≤ 80%). Ready for 2-person airlock review.',
        statutoryBasis: 'Caldicott Principle 8 (Public Transparency); ONS Tabular SDC Guidelines.',
        triggerNode: 'sdc:AirlockOutputShape § 6.3',
        decisionRef: 'D-005',
        decisionTitle: 'Quantitative Statistical Disclosure Control Rules'
      }
    ],
    overallDecision: 'APPROVED' as const,
    decisionColor: 'text-[#047857] bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800',
    decisionReason: 'All statutory compliance, network isolation, and disclosure control constraints satisfied. Standardized baseline evidence pack compiled for DAAG & Caldicott Guardian review.',
    auditHash: 'SHA256:8f3c7e1b9a4d2e5f6c8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e',
    evaluatedAt: new Date().toISOString()
  };

  const baselineParams = {
    researcherStatus: 'accredited',
    ethicsStatus: 'approved',
    s251Status: 'active_exemption',
    dataTier: 'tier2_pseudonymised',
    minCellCount: 14,
    dominanceRatio: 54,
    enclaveEgressBlocked: true,
    aiWorkloadType: 'deterministic_assist',
    aiHumanSponsorLinked: true,
    studyTitle: 'Cardiovascular Risk Stratification & Outcomes in Multi-Site Secondary Care Enclave',
    chiefInvestigator: 'Prof. A. Henderson (Honorary Consultant Cardiologist)',
    leadInstitution: 'NHS Foundation Trust & University Health Partners'
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. EXECUTIVE STATUTORY PROPOSITION */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 shadow-xs">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {/* Institutional Context Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800 dark:text-teal-300">
              <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Safe &amp; Secure Data Intelligence Environments</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Caldicott Principles 1–8 · S251 CAG · Five Safes</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#047857] dark:text-emerald-400">
              Ontology-Led Policy Baseline
            </span>
          </div>

          <WaveboundLogo variant="hero" size="lg" className="mx-auto" />

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight text-balance">
              Streamlined Information Governance for Safe &amp; Secure Data Intelligence Environments
            </h1>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
              This platform helps teams navigate Information Governance using structured rules, standardised evidence packs, transparent compliance reviews, and tracked learning assessments.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed">
              It is designed for patients, public contributors, researchers, governance leads, and engineering teams. You can begin with the plain-English foundations, read the step-by-step Policy-as-Code Playbook, or test interactive rule evaluators below. Please note that this resource is a work in progress, and{' '}
              <button
                type="button"
                onClick={() => setIsIssueModalOpen(true)}
                className="font-semibold text-[#005EB8] dark:text-sky-400 hover:text-[#0c2340] dark:hover:text-sky-300 underline underline-offset-2 cursor-pointer transition-colors"
              >
                contributions are welcome
              </button>
              .
            </p>
          </div>

          {/* Focused Pathway Filter Bar */}
          <div className="pt-2 pb-1 max-w-3xl mx-auto">
            <div className="p-1.5 bg-slate-100 dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col sm:flex-row items-center gap-1.5">
              <button
                onClick={() => setPersonaFocus('all')}
                className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  personaFocus === 'all'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>All Four Pillars</span>
              </button>

              <button
                onClick={() => setPersonaFocus('ig-handbook')}
                className={`w-full sm:flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  personaFocus === 'ig-handbook'
                    ? 'bg-[#00A389] text-white shadow-xs font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#00A389] hover:bg-white/60 dark:hover:bg-slate-800'
                }`}
                title="Show the plain-English governance route for Caldicott Guardians, IG Leads, Ethics Committees, researchers, and members of the public"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Plain-English Foundations</span>
              </button>

              <button
                onClick={() => setPersonaFocus('data-technical')}
                className={`w-full sm:flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  personaFocus === 'data-technical'
                    ? 'bg-[#005EB8] text-white shadow-xs font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#005EB8] hover:bg-white/60 dark:hover:bg-slate-800'
                }`}
                title="Show the technical engineering route covering policy rules, Open Policy Agent testing, and secure cloud enclaves"
              >
                <Code2 className="w-4 h-4" />
                <span>Technical &amp; Policy-as-Code</span>
              </button>
            </div>
          </div>

          {/* Caldicott Human Accountability Notice */}
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left max-w-4xl mx-auto flex items-start gap-3.5">
            <HeartHandshake className="w-5 h-5 text-[#005EB8] dark:text-sky-400 shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <strong className="text-slate-900 dark:text-slate-100 font-bold block">
                People First: Technology Assists Human Decisions (Caldicott Principle 8)
              </strong>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Automated checks help review rules consistently, while accountable decisions remain firmly with Caldicott Guardians, Data Access Advisory Groups, Research Ethics Committees, and patient oversight panels.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DYNAMIC FOCUSED OVERVIEW CONTENT (No Duplicated Grids) */}
      {personaFocus === 'all' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="text-center space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#005EB8] dark:text-sky-400">
              Explore by Pillar
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Start Where You Need
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Choose any of the four pillars below, or select one of the pathways above to follow a Plain-English Foundations or Technical Policy-as-Code route.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {/* Pillar 1: Playbook & Guides */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-700 dark:text-teal-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  1. Playbook &amp; Implementation Guides
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Read the Wavebound Policy-as-Code Playbook, plan a safe rollout that avoids disrupting live services, trace how laws map to code, or browse visual concept summaries.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onSelectTab('playbook')}
                  className="w-full py-2.5 px-3 rounded-lg bg-[#0F294A] hover:bg-[#005EB8] text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Read Policy-as-Code Playbook</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('implementation-track')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Rolling Out Rules Without Disruption
                </button>
                <button
                  onClick={() => onSelectTab('graph')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Interactive Rule &amp; Legal Traceability Map
                </button>
                <button
                  onClick={() => onSelectTab('concepts')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Visual Primer: Core Concepts
                </button>
              </div>
            </div>

            {/* Pillar 2: Evidence & Resources */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center text-[#005EB8] dark:text-sky-400">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  2. Plain-English Guides &amp; Official Standards
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Read the plain-English governance reference, preview a sample evidence pack, look up unfamiliar terms in the glossary, or explore official UK and European legal sources.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onSelectTab('governance-atlas')}
                  className="w-full py-2.5 px-3 rounded-lg bg-[#005EB8] hover:bg-[#0c2340] text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Open Plain-English Foundations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsEvidenceModalOpen(true)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Preview a Sample Evidence Pack
                </button>
                <button
                  onClick={() => onSelectTab('glossary')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Governance &amp; Technical Glossary
                </button>
                <button
                  onClick={() => onSelectTab('resources')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Official UK &amp; EU Standards Library
                </button>
              </div>
            </div>

            {/* Pillar 3: Interactive Simulators & Review Lab */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-700 dark:text-amber-400">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  3. Interactive Review &amp; Testing Tools
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Check a study proposal and run Statistical Disclosure Control reviews, write and test automated policy rules, inspect AI coding safeguards, or review enclave deployment guides.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onSelectTab('govern-assure')}
                  className="w-full py-2.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Check Proposals &amp; Run SDC Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Generate &amp; Test Automated Rules
                </button>
                <button
                  onClick={() => onSelectTab('llm-security')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Safe AI &amp; Coding Assistants Lab
                </button>
              </div>
            </div>

            {/* Pillar 4: Progress Tracked & Certificated Learning */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-[#047857] dark:text-emerald-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  4. Tracked Quizzes &amp; Certificates
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Test your understanding of the Five Safes, SHACL validation, OPA Rego rules, Statistical Disclosure Control, Freedom of Information duties, and enclave security, then download a certificate.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onSelectTab('quiz')}
                  className="w-full py-2.5 px-3 rounded-lg bg-[#00A389] hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Start a Practice Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('progress')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  View Progress &amp; Certificates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOCUSED FILTER: FOUNDATIONS LENS */}
      {personaFocus === 'ig-handbook' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-xl bg-[#ecfdf5] dark:bg-emerald-950/40 border border-[#a7f3d0] dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#047857] dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-sm space-y-0.5">
                <strong className="text-[#065f46] dark:text-emerald-300 font-bold block text-base">
                  Plain-English Foundations Pathway Active
                </strong>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  This pathway highlights plain-English guides and review tools for Caldicott Guardians, Information Governance Leads, Research Ethics Committees, researchers, and interested members of the public.
                </p>
              </div>
            </div>
            <button
              onClick={() => setPersonaFocus('all')}
              className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-[#047857] dark:text-emerald-300 text-sm font-semibold shrink-0 cursor-pointer hover:bg-emerald-50"
            >
              Show All Pillars
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400 uppercase">Step 1 · Statutory Baseline</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Read the Plain-English Governance Guide</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Follow the 10-stage Information Governance and ethics workflow, including Caldicott Principles 1–8, Section 251 rules, UK GDPR duties, Statbarn output checks, and Freedom of Information readiness.
                </p>
              </div>
              <button
                onClick={() => onSelectTab('governance-atlas')}
                className="w-full py-2.5 rounded-lg bg-[#00A389] hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open Plain-English Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400 uppercase">Step 2 · Panel Review</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Check a Study Proposal &amp; Prepare Evidence</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Test ethics and Information Governance rules against a study proposal, review Caldicott Principle 8 public register templates, and inspect a standardised evidence pack before committee sign-off.
                </p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => onSelectTab('govern-assure')}
                  className="w-full py-2.5 rounded-lg bg-[#0F294A] hover:bg-[#005EB8] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open Proposal Review Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsEvidenceModalOpen(true)}
                  className="w-full py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[#047857] dark:text-emerald-300 font-medium text-sm cursor-pointer"
                >
                  Preview a Sample Evidence Pack
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400 uppercase">Step 3 · Knowledge Check</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Complete Governance &amp; Disclosure Quizzes</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Check your knowledge across the Five Safes, Statistical Disclosure Control, and AI governance domains, and download a completion certificate.
                </p>
              </div>
              <button
                onClick={() => onSelectTab('quiz')}
                className="w-full py-2.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-[#005EB8] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open Knowledge Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOCUSED FILTER: PAC PLAYBOOK LENS */}
      {personaFocus === 'data-technical' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Code2 className="w-5 h-5 text-[#005EB8] dark:text-sky-400 shrink-0 mt-0.5" />
              <div className="text-sm space-y-0.5">
                <strong className="text-[#0c2340] dark:text-sky-300 font-bold block text-base">
                  Technical &amp; Policy-as-Code Pathway Active
                </strong>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  This pathway highlights engineering materials for Data Stewards, Cloud Architects, and Site Reliability Engineers implementing W3C SHACL rules, Open Policy Agent Rego bundles, and least-privilege enclaves.
                </p>
              </div>
            </div>
            <button
              onClick={() => setPersonaFocus('all')}
              className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-700 text-[#005EB8] dark:text-sky-300 text-sm font-semibold shrink-0 cursor-pointer hover:bg-sky-50"
            >
              Show All Pillars
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#005EB8] dark:text-sky-400 uppercase">Step 1 · Rules &amp; Traceability</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Read the Policy-as-Code Playbook &amp; Rule Map</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  See how structured legal metadata turns into closed-world W3C SHACL validation shapes, deterministic Open Policy Agent Rego bundles, and W3C PROV-O audit records.
                </p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => onSelectTab('playbook')}
                  className="w-full py-2.5 rounded-lg bg-[#005EB8] hover:bg-[#0c2340] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Read Policy-as-Code Playbook</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('graph')}
                  className="w-full py-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-[#005EB8] dark:text-sky-300 font-medium text-sm cursor-pointer"
                >
                  Open Interactive Rule &amp; Legal Map
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#005EB8] dark:text-sky-400 uppercase">Step 2 · Automated Rule Testing &amp; AI Enclaves</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Test Policy Code &amp; Coding Assistant Safeguards</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Generate and test live Open Policy Agent Rego rules, inspect prompt-scrubbing proxies, and verify air-gapped CRAN, PyPI, and container mirrors.
                </p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="w-full py-2.5 rounded-lg bg-[#0F294A] hover:bg-[#005EB8] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open Rule Generator &amp; Tester</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('llm-security')}
                  className="w-full py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-sm cursor-pointer"
                >
                  Inspect Coding Assistant &amp; AI Safeguards
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800/70 p-6 space-y-4 flex flex-col justify-between shadow-xs h-full">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-bold text-[#005EB8] dark:text-sky-400 uppercase">Step 3 · Least-Privilege Rollout</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Connect Rules to Cloud Enclaves Safely</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Deploy namespaced, evaluate-only Kubernetes admission configurations with break-glass safety selectors, and follow a 16-week non-disruptive rollout schedule.
                </p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => onSelectTab('build-deploy')}
                  className="w-full py-2.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-[#005EB8] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open Engineering Deployment Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('implementation-track')}
                  className="w-full py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-sm cursor-pointer"
                >
                  View Rollout Schedule &amp; Decisions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Universal Evidence Dossier Modal (Phase 2) */}
      <EvidenceDossierModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        evaluation={baselineEvaluation}
        protocolParams={baselineParams}
        onNavigateToDecisionRegister={(_ref) => {
          setIsEvidenceModalOpen(false);
          onSelectTab('build-deploy');
        }}
      />

      {/* Contributor Issue & Feedback Form Modal */}
      <IssueReportModal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        defaultArea="Overview"
      />
    </div>
  );
};
