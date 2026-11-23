/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header, ActiveTab } from './components/Header';
import { GatewayPortal } from './components/GatewayPortal';
import { PlaybookReader } from './components/PlaybookReader';
import { TechnicalConcepts } from './components/TechnicalConcepts';
import { CytoscapeGraph } from './components/CytoscapeGraph';
import { PolicySandbox } from './components/PolicySandbox';
import { QuizEngine } from './components/QuizEngine';
import { GlossaryPage } from './components/GlossaryPage';
import { ProgressDashboard } from './components/ProgressDashboard';
import { IGQuickGuide } from './components/IGQuickGuide';
import { ResourcesPage } from './components/ResourcesPage';
import { LLMSecurityEnclave } from './components/LLMSecurityEnclave';
import { ImplementationTrack } from './components/ImplementationTrack';
import { GovernAssureWorkspace, GovernAssureView } from './components/GovernAssureWorkspace';
import { BuildDeployWorkspace } from './components/BuildDeployWorkspace';
import { FeedbackModal } from './components/FeedbackModal';
import { getSectionIdForGlossaryTerm } from './data/glossaryData';
import { ShieldCheck, BookOpen, Layers, Cpu, HelpCircle, Bookmark, TrendingUp } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('gateway');
  const [activeGlossaryTermId, setActiveGlossaryTermId] = useState<string | null>(null);
  const [activeQuizCategory, setActiveQuizCategory] = useState<string | undefined>(undefined);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [targetSectionId, setTargetSectionId] = useState<string | null>(null);
  const [targetHighlightTerm, setTargetHighlightTerm] = useState<string | undefined>(undefined);
  const [targetDecisionId, setTargetDecisionId] = useState<string | null>(null);
  const [governAssureView, setGovernAssureView] = useState<GovernAssureView>('simulator');
  const [governAssureViewTrigger, setGovernAssureViewTrigger] = useState<number>(0);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleOpenGovernAssure = (view: GovernAssureView = 'simulator') => {
    setGovernAssureView(view);
    setGovernAssureViewTrigger((prev) => prev + 1);
    setActiveTab('govern-assure');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToGlossaryTerm = (termId: string) => {
    setActiveGlossaryTermId(termId);
    setActiveTab('glossary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToConcept = (conceptId: string) => {
    setActiveModuleId(conceptId);
    setActiveTab('concepts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToQuiz = (category?: string) => {
    setActiveQuizCategory(category);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToSection = (rawSectionId: string, highlightKeyword?: string) => {
    const resolvedSectionId = rawSectionId.startsWith('sec-')
      ? rawSectionId
      : getSectionIdForGlossaryTerm(rawSectionId);

    setTargetSectionId(resolvedSectionId);
    setTargetHighlightTerm(highlightKeyword || rawSectionId);
    setActiveTab('playbook');
  };

  return (
    <ThemeProvider>
      <ProgressProvider>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
        {/* Main Header with Global Search and Navigation */}
        <Header
          activeTab={activeTab}
          onSelectTab={(tab) => {
            if (tab === 'playbook') {
              setTargetSectionId(null);
              setTargetHighlightTerm(undefined);
            }
            if (tab === 'govern-assure') {
              handleOpenGovernAssure('simulator');
              return;
            }
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
          onNavigateToSection={handleNavigateToSection}
          onNavigateToGovernAssure={handleOpenGovernAssure}
          onNavigateToConcept={handleNavigateToConcept}
          onNavigateToQuiz={handleNavigateToQuiz}
          onOpenFeedback={() => setIsFeedbackOpen(true)}
        />

        {/* Main View Area */}
        <main className="flex-1 pb-16">
          {activeTab === 'gateway' && (
            <GatewayPortal
              onSelectTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToConcept={handleNavigateToConcept}
              onNavigateToSection={handleNavigateToSection}
              onNavigateToGlossary={handleNavigateToGlossaryTerm}
            />
          )}

          {activeTab === 'govern-assure' && (
            <GovernAssureWorkspace
              initialView={governAssureView}
              initialViewTrigger={governAssureViewTrigger}
              onNavigateToBuildDeploy={() => {
                setActiveTab('build-deploy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToDecisionRegister={(decisionId) => {
                setTargetDecisionId(decisionId || 'D-001');
                setActiveTab('implementation-track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToSandbox={() => {
                setActiveTab('sandbox');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToPlaybook={(secId) => {
                handleNavigateToSection(secId || 'sec-caldicott');
              }}
            />
          )}

          {activeTab === 'build-deploy' && (
            <BuildDeployWorkspace
              onNavigateToGovernAssure={() => {
                setActiveTab('govern-assure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToImplementation={() => {
                setTargetDecisionId(null);
                setActiveTab('implementation-track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToGraph={() => {
                setActiveTab('graph');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToSandbox={() => {
                setActiveTab('sandbox');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'playbook' && (
            <PlaybookReader
              onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
              onNavigateToConcept={handleNavigateToConcept}
              onNavigateToQuiz={handleNavigateToQuiz}
              onNavigateToImplementationTrack={() => {
                setTargetDecisionId(null);
                setActiveTab('implementation-track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              targetSectionId={targetSectionId}
              targetHighlightTerm={targetHighlightTerm}
              onClearTargetSection={() => setTargetSectionId(null)}
            />
          )}

          {activeTab === 'concepts' && (
            <TechnicalConcepts
              initialModuleId={activeModuleId}
              onNavigateToQuiz={handleNavigateToQuiz}
              onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
              onNavigateToImplementationTrack={() => {
                setTargetDecisionId(null);
                setActiveTab('implementation-track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToPlaybook={(sectionId) => {
                handleNavigateToSection(sectionId || 'sec-front-matter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToResources={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToGovernAssure={() => {
                setActiveTab('govern-assure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToSandbox={() => {
                setActiveTab('sandbox');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'implementation-track' && (
            <ImplementationTrack
              onNavigateToSection={handleNavigateToSection}
              onNavigateToGlossary={handleNavigateToGlossaryTerm}
              initialTab={targetDecisionId ? 'decisions' : 'timeline'}
              targetDecisionId={targetDecisionId}
            />
          )}

          {activeTab === 'graph' && (
            <CytoscapeGraph
              onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
              onNavigateToConcept={handleNavigateToConcept}
              onNavigateToSandbox={() => {
                setActiveTab('sandbox');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToAtlas={() => {
                setActiveTab('governance-atlas');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToGlossaryGraph={() => {
                setActiveTab('glossary');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'sandbox' && (
            <PolicySandbox
              onNavigateToSDCHub={() => handleOpenGovernAssure('sdc_hub')}
            />
          )}

          {activeTab === 'llm-security' && (
            <LLMSecurityEnclave
              onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
              onNavigateToSandbox={() => {
                setActiveTab('sandbox');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizEngine
              initialCategory={activeQuizCategory}
              onNavigateToSection={handleNavigateToSection}
              onNavigateToGlossaryTerm={handleNavigateToGlossaryTerm}
              onViewProgress={() => setActiveTab('progress')}
            />
          )}

          {activeTab === 'glossary' && (
            <GlossaryPage
              initialTermId={activeGlossaryTermId}
              onNavigateToSection={handleNavigateToSection}
              onNavigateToConcept={handleNavigateToConcept}
              onNavigateToResources={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'resources' && (
            <ResourcesPage
              onNavigateToGovernAssure={() => handleOpenGovernAssure('simulator')}
              onNavigateToSDCHub={() => handleOpenGovernAssure('sdc_hub')}
            />
          )}

          {activeTab === 'progress' && (
            <ProgressDashboard
              onNavigateToSection={handleNavigateToSection}
              onNavigateToQuiz={handleNavigateToQuiz}
              onNavigateToGlossary={() => setActiveTab('glossary')}
            />
          )}

          {activeTab === 'governance-atlas' && (
            <IGQuickGuide
              onNavigateToGlossary={(termId) => handleNavigateToGlossaryTerm(termId)}
              onNavigateToSection={handleNavigateToSection}
              onNavigateToQuiz={handleNavigateToQuiz}
              onNavigateToGovernAssure={() => {
                setActiveTab('govern-assure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToGraph={() => {
                setActiveTab('graph');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToResources={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </main>

        {/* Clean Editorial Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-sm text-slate-600 dark:text-slate-400">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#005EB8] shrink-0" />
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Wavebound · Policy-as-Code for Safe &amp; Secure Data Intelligence Environments
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-slate-600 dark:text-slate-400">
              <button
                onClick={() => setActiveTab('gateway')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Overview
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('playbook')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Policy-as-Code Playbook
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('governance-atlas')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Foundations Guide
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('resources')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Official Standards
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('govern-assure')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Proposal Review &amp; Lab
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('glossary')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Glossary
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveTab('progress')}
                className="hover:text-[#005EB8] dark:hover:text-sky-300 font-medium cursor-pointer"
              >
                Progress &amp; Certificates
              </button>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>
              This platform provides automated decision-support baselines to assist human review panels, including Data Access Advisory Groups, Research Ethics Committees, and Caldicott Guardians.
            </p>
            <p className="mt-1 sm:mt-0 font-medium">
              Please note that this platform is a work in progress.
            </p>
          </div>
        </footer>

        {/* Global Feedback & Issue Submission Modal */}
        <FeedbackModal
          isOpen={isFeedbackOpen}
          onClose={() => setIsFeedbackOpen(false)}
        />
      </div>
      </ProgressProvider>
    </ThemeProvider>
  );
}
