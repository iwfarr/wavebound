import React, { useState } from 'react';
import {
  RotateCcw,
  Cpu,
  Sparkles,
  CheckCircle2,
  XCircle,
  FileCheck2,
  Lock,
  Layers,
  ShieldCheck,
  Building2,
  ArrowRight,
  Info
} from 'lucide-react';
import { AIPolicyGenerator } from './AIPolicyGenerator';

interface PolicySandboxProps {
  onNavigateToSDCHub?: () => void;
}

export const PolicySandbox: React.FC<PolicySandboxProps> = ({ onNavigateToSDCHub }) => {
  const [activeTab, setActiveTab] = useState<'generator' | 'sdc' | 'admission'>('generator');

  // SDC Simulator State
  const [cells, setCells] = useState<{ id: string; name: string; count: number; spend: number }[]>([
    { id: 'c1', name: 'Cohort A (Type 2 Diabetes)', count: 42, spend: 12500 },
    { id: 'c2', name: 'Cohort B (Early Onset CVD)', count: 18, spend: 8900 },
    { id: 'c3', name: 'Cohort C (Rare Genetic Variant)', count: 4, spend: 3200 },
    { id: 'c4', name: 'Cohort D (Control Group)', count: 95, spend: 14200 }
  ]);

  // Admission Simulator State
  const [accredited, setAccredited] = useState(true);
  const [igTrainingValid, setIgTrainingValid] = useState(true);
  const [ethicsApproved, setEthicsApproved] = useState(true);
  const [egressBlocked, setEgressBlocked] = useState(true);

  // SDC Calculations
  const minObservedCell = Math.min(...cells.map((c) => c.count));
  const totalSpend = cells.reduce((acc, c) => acc + c.spend, 0);
  const maxSpend = Math.max(...cells.map((c) => c.spend));
  const dominanceRatio = totalSpend > 0 ? maxSpend / totalSpend : 0;

  const passesPrimarySuppression = minObservedCell >= 10;
  const passesDominance = dominanceRatio <= 0.8;
  const sdcEgressPermitted = passesPrimarySuppression && passesDominance;

  // Admission Calculation
  const admissionAllowed = accredited && igTrainingValid && ethicsApproved && egressBlocked;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner - Editorial Document Style */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#005EB8] dark:text-sky-400 uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-[#005EB8] dark:text-sky-400" />
              <span>Automated Rule Authoring and Live Policy Code Testing</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Automated Policy Rule Generator &amp; Live Rule Tester
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Write governance requirements in plain English to generate W3C Shapes Constraint Language (SHACL) shapes and Open Policy Agent (OPA) Rego rules, or test how sample output tables and workspace requests are evaluated in real time. For full Statistical Disclosure Control (SDC) methods and dual-reviewer airlock sign-off, use the Proposal Review &amp; Statistical Disclosure Control workspace instead.
            </p>
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'generator'
                  ? 'bg-[#005EB8] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate Rules from Plain English</span>
            </button>
            <button
              onClick={() => setActiveTab('sdc')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'sdc'
                  ? 'bg-[#005EB8] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Test Output Table Rules (OPA Rego)
            </button>
            <button
              onClick={() => setActiveTab('admission')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'admission'
                  ? 'bg-[#005EB8] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Test Researcher Workspace Requests
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'generator' && <AIPolicyGenerator />}

      {activeTab === 'sdc' && (
        /* Tab 1: Automated Output Table Rule Test Fixture */
        <div className="space-y-6">
          <div className="bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#005EB8] dark:text-sky-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong>Why is there a table check here as well as in the Proposal Review workspace?</strong> This tab tests how an automated Open Policy Agent (OPA Rego) rule evaluates a single JSON table payload for minimum cell counts (<span className="font-mono">k &ge; 10</span>) and contributor dominance (<span className="font-mono">&le; 80%</span>) and records a W3C PROV-O audit trail. If you need full Statistical Disclosure Control (SDC) methods—such as secondary suppression, regression degrees of freedom, Statbarn guidance, or two-person airlock review—open the dedicated Statistical Disclosure Control workspace.
              </p>
            </div>
            {onNavigateToSDCHub && (
              <button
                onClick={onNavigateToSDCHub}
                className="px-4 py-2.5 rounded-lg bg-[#005EB8] hover:bg-[#0c2340] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer whitespace-nowrap self-start lg:self-center"
              >
                <span>Open Full SDC &amp; Airlock Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Table Editor */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">Sample Research Output Table for Automated Rule Testing</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Edit the aggregate figures below to test how automated Open Policy Agent rules flag small cell counts and high contributor dominance before human airlock review.
                </p>
              </div>
              <button
                onClick={() =>
                  setCells([
                    { id: 'c1', name: 'Cohort A (Diabetes)', count: 35, spend: 8000 },
                    { id: 'c2', name: 'Cohort B (CVD)', count: 22, spend: 6500 },
                    { id: 'c3', name: 'Cohort C (Genetic)', count: 14, spend: 4000 },
                    { id: 'c4', name: 'Cohort D (Control)', count: 80, spend: 11000 }
                  ])
                }
                className="text-xs sm:text-sm text-[#005EB8] dark:text-sky-400 hover:underline flex items-center gap-1.5 cursor-pointer font-medium shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Compliant</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <th className="py-3 px-4">Cohort / Subgroup</th>
                    <th className="py-3 px-4">Patient Count (k &ge; 10)</th>
                    <th className="py-3 px-4">Metric Value / Spend (k% &le; 80%)</th>
                    <th className="py-3 px-4">SDC Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-mono tabular-nums">
                  {cells.map((cell) => {
                    const isCellViolated = cell.count < 10;
                    return (
                      <tr key={cell.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                        <td className="py-3.5 px-4 font-sans text-slate-900 dark:text-slate-200 font-medium">{cell.name}</td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            min="0"
                            value={cell.count}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 0;
                              setCells((prev) =>
                                prev.map((c) => (c.id === cell.id ? { ...c, count: val } : c))
                              );
                            }}
                            className={`w-24 px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border font-bold tabular-nums ${
                              isCellViolated
                                ? 'border-red-500 text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20'
                                : 'border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200'
                            }`}
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            min="0"
                            value={cell.spend}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 0;
                              setCells((prev) =>
                                prev.map((c) => (c.id === cell.id ? { ...c, spend: val } : c))
                              );
                            }}
                            className="w-28 px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 font-bold tabular-nums"
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          {isCellViolated ? (
                            <span className="text-red-700 dark:text-red-400 font-sans text-xs font-semibold flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> Suppress (k &lt; 10)
                            </span>
                          ) : (
                            <span className="text-[#047857] dark:text-emerald-400 font-sans text-xs font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Compliant
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-950/60 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 flex items-center justify-between">
              <span>Adjust cell counts to test primary suppression (k &lt; 10) or dominance (&gt; 80%) checks before human airlock submission.</span>
            </div>
          </div>

          {/* Right Verdict & OPA PDP Panel */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6 shadow-xs">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#005EB8] dark:text-sky-400 font-mono">
                Airlock Decision-Support Verdict
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">OPA `egress_permitted` Baseline</h3>
            </div>

            {/* Verdict Card */}
            <div
              className={`p-5 rounded-xl border flex items-center gap-4 ${
                sdcEgressPermitted
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-500/50 text-emerald-900 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-500/50 text-red-900 dark:text-red-200'
              }`}
            >
              {sdcEgressPermitted ? (
                <CheckCircle2 className="w-10 h-10 text-[#047857] dark:text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-10 h-10 text-red-600 dark:text-red-400 shrink-0" />
              )}
              <div className="space-y-1">
                <div className="text-base font-bold">
                  {sdcEgressPermitted ? 'EGRESS BASELINE SATISFIED' : 'EGRESS BLOCKED (SDC THRESHOLD VIOLATION)'}
                </div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
                  `input.dataset.egress_permitted = {sdcEgressPermitted ? 'true' : 'false'}`
                </div>
              </div>
            </div>

            {/* Quantitative Check Results */}
            <div className="space-y-3 text-sm">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Primary Cell Count (k &ge; 10):</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      passesPrimarySuppression ? 'text-[#047857] dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    Min observed: {minObservedCell}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {passesPrimarySuppression
                    ? 'Every observed cell contains at least 10 individuals, which satisfies the primary threshold.'
                    : `Threshold flag: At least one cell contains ${minObservedCell} individuals (fewer than 10), so primary suppression or human context review is required.`}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Top-Contributor Dominance (&le; 80%):</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      passesDominance ? 'text-[#047857] dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {(dominanceRatio * 100).toFixed(1)}%
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {passesDominance
                    ? 'No single contributor accounts for more than 80% of the aggregate total.'
                    : `Threshold flag: The largest contributor accounts for ${(dominanceRatio * 100).toFixed(1)}% (above 80%), so secondary suppression or dominance review is required.`}
                </p>
              </div>
            </div>

            {/* Generated W3C PROV-O Triple preview */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
                Generated W3C PROV-O Audit Record (Evidence Trail)
              </span>
              <pre className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                <code>{`tre:AirlockReview_${Date.now().toString(36)} a prov:Activity ;
    prov:wasAssociatedWith tre:OPA_Airlock_PDP ;
    tre:decisionResult "${sdcEgressPermitted ? 'PERMIT' : 'DENY'}" ;
    tre:minCellCount ${minObservedCell} ;
    tre:dominanceRatio ${(dominanceRatio * 100).toFixed(1)}% .`}</code>
              </pre>
            </div>
          </div>
        </div>
        </div>
      )}

      {activeTab === 'admission' && (
        /* Tab 2: Workspace Admission Simulator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs">
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Test Attributes for a Researcher Workspace Request</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Adjust the four conditions below to see how an Open Policy Agent admission controller evaluates a request to start a research computing session inside an isolated namespace.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-200">Researcher Accreditation</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">The researcher holds verified institutional identity and active Digital Economy Act or ONS Approved Researcher status.</div>
                </div>
                <button
                  onClick={() => setAccredited(!accredited)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    accredited
                      ? 'bg-[#047857] text-white'
                      : 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-500/40'
                  }`}
                >
                  {accredited ? 'Accredited (True)' : 'Unaccredited (False)'}
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-200">Information Governance (IG) Training</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Annual NHS Information Governance and data security training must be current and unexpired.</div>
                </div>
                <button
                  onClick={() => setIgTrainingValid(!igTrainingValid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    igTrainingValid
                      ? 'bg-[#047857] text-white'
                      : 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-500/40'
                  }`}
                >
                  {igTrainingValid ? 'Valid (Not Expired)' : 'Expired Certification'}
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-200">NHS Research Ethics &amp; Section 251 Approval</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">The study holds active Research Ethics Committee approval and, where required, Section 251 Confidentiality Advisory Group support.</div>
                </div>
                <button
                  onClick={() => setEthicsApproved(!ethicsApproved)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    ethicsApproved
                      ? 'bg-[#047857] text-white'
                      : 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-500/40'
                  }`}
                >
                  {ethicsApproved ? 'Approved (Active)' : 'Missing Ethics'}
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-200">Safe Setting Network Isolation</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Outbound public internet access is blocked so compute sessions can only reach approved internal software mirrors.</div>
                </div>
                <button
                  onClick={() => setEgressBlocked(!egressBlocked)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    egressBlocked
                      ? 'bg-[#047857] text-white'
                      : 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40'
                  }`}
                >
                  {egressBlocked ? 'Egress Blocked (Airgapped)' : 'Unrestricted Egress (Insecure)'}
                </button>
              </div>
            </div>
          </div>

          {/* Admission Decision */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6 shadow-xs">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#005EB8] dark:text-sky-400 font-mono">
                Automated Workspace Admission Decision Point
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Live Open Policy Agent Admission Result</h3>
            </div>

            <div
              className={`p-5 rounded-xl border flex items-center gap-4 ${
                admissionAllowed
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-500/50 text-emerald-900 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-500/50 text-red-900 dark:text-red-200'
              }`}
            >
              {admissionAllowed ? (
                <CheckCircle2 className="w-10 h-10 text-[#047857] dark:text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-10 h-10 text-red-600 dark:text-red-400 shrink-0" />
              )}
              <div className="space-y-1">
                <div className="text-base font-bold">
                  {admissionAllowed ? 'WORKSPACE REQUEST AUTHORIZED' : 'WORKSPACE REQUEST BLOCKED (MISSING CLEARANCE)'}
                </div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
                  `package tre.authz: allow = {admissionAllowed ? 'true' : 'false'}`
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-semibold text-slate-800 dark:text-slate-200">SHACL Governance Rule Validation:</div>
              {admissionAllowed ? (
                <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-lg text-[#047857] dark:text-emerald-300 font-medium leading-relaxed">
                  All required governance checks pass (`Conforms = True`). No violations were found against `access-shapes.ttl`, and the session record is ready for the audit log.
                </div>
              ) : (
                <ul className="space-y-1.5 font-mono text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/20 p-3.5 rounded-lg border border-red-200 dark:border-red-800/40">
                  {!accredited && <li>• Discrepancy: `tre:hasAccreditedResearcher` does not meet `sh:minCount 1`.</li>}
                  {!igTrainingValid && <li>• Discrepancy: `tre:hasValidIGCertification` is false or expired.</li>}
                  {!ethicsApproved && <li>• Discrepancy: `tre:hasEthicsApproval` is not true.</li>}
                  {!egressBlocked && <li>• Discrepancy: `tre:enclaveEgressBlocked` is false.</li>}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
