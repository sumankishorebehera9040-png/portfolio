import React, {useEffect, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, Download, Github, RotateCcw, Terminal} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenResume: () => void;
  onSelectProject: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  onPlayTone: (type?: 'click' | 'boot' | 'confirm') => void;
}

const BOOT_LINES = [
  'SYSTEM INITIALIZING...',
  'LOADING VLSI ENGINEER PROFILE...',
  'WELCOME TO MY DIGITAL WORKSPACE',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenResume,
  onSelectProject,
  onNavigateSection,
  soundEnabled,
  onToggleSound,
  crtEnabled,
  onToggleCrt,
  onPlayTone,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState<number>(
    prefersReducedMotion ? BOOT_LINES.length : 1,
  );
  const [bootComplete, setBootComplete] = useState<boolean>(Boolean(prefersReducedMotion));

  const [cmdInput, setCmdInput] = useState('');
  const [cmdFeedback, setCmdFeedback] = useState<string>(
    'Type "help" or click a quick command (e.g., cd projects, open riscv)',
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleLines(BOOT_LINES.length);
      setBootComplete(true);
      return;
    }

    const t1 = window.setTimeout(() => setVisibleLines(2), 320);
    const t2 = window.setTimeout(() => setVisibleLines(3), 680);
    const t3 = window.setTimeout(() => setBootComplete(true), 1020);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [prefersReducedMotion]);

  const replayBoot = () => {
    onPlayTone('boot');
    if (prefersReducedMotion) return;
    setBootComplete(false);
    setVisibleLines(1);
    window.setTimeout(() => setVisibleLines(2), 300);
    window.setTimeout(() => setVisibleLines(3), 640);
    window.setTimeout(() => setBootComplete(true), 980);
  };

  const runCommand = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;
    onPlayTone('confirm');

    if (clean === 'help' || clean === '?') {
      setCmdFeedback(
        'Commands: cd about | cd skills | cd projects | cd education | cd contact | open riscv | open uart | open fifo | open alu | open spi | open gdsii | resume | sound | crt',
      );
    } else if (clean === 'cd about' || clean === 'about') {
      setCmdFeedback('Navigating to 01. About & System Profile...');
      onNavigateSection('about');
    } else if (clean === 'cd skills' || clean === 'skills') {
      setCmdFeedback('Navigating to 02. Technical Capabilities...');
      onNavigateSection('skills');
    } else if (clean === 'cd projects' || clean === 'projects' || clean === 'ls') {
      setCmdFeedback('Navigating to 03. Featured VLSI Projects...');
      onNavigateSection('projects');
    } else if (clean === 'cd education' || clean === 'education') {
      setCmdFeedback('Navigating to 04. Education & Coursework...');
      onNavigateSection('education');
    } else if (clean === 'cd contact' || clean === 'contact') {
      setCmdFeedback('Navigating to 05. Communication Terminal...');
      onNavigateSection('contact');
    } else if (clean.includes('riscv')) {
      onSelectProject('riscv-32-pipelined');
    } else if (clean.includes('uart')) {
      onSelectProject('uart-transceiver');
    } else if (clean.includes('fifo')) {
      onSelectProject('async-fifo');
    } else if (clean.includes('alu')) {
      onSelectProject('alu-4bit');
    } else if (clean.includes('spi')) {
      onSelectProject('spi-master-controller');
    } else if (clean.includes('gds')) {
      onSelectProject('rtl-to-gdsii-mini');
    } else if (clean === 'resume') {
      onOpenResume();
      setCmdFeedback('Opened Resume viewer.');
    } else if (clean === 'sound' || clean === 'sound on' || clean === 'sound off') {
      onToggleSound();
      setCmdFeedback(`Audio feedback ${!soundEnabled ? 'enabled' : 'muted'}.`);
    } else if (clean === 'crt') {
      onToggleCrt();
      setCmdFeedback(`CRT scanline overlay ${!crtEnabled ? 'enabled' : 'disabled'}.`);
    } else if (clean === 'clear') {
      setCmdFeedback('Ready.');
    } else {
      setCmdFeedback(`Unknown command "${raw}". Try "help", "cd projects", or "open riscv".`);
    }
    setCmdInput('');
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-9 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8"
    >
      {/* Retro OS Boot-up Window */}
      <div className="mb-8 retro-window">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#263B56] bg-[#101C2B] px-4 py-2.5">
          <div className="flex items-center gap-2 font-display text-xs text-[#E8F1F8]">
            <Terminal className="h-3.5 w-3.5 text-[#39FF88]" aria-hidden="true" />
            <span>WORKSTATION BOOT</span>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span className="text-[#39FF88]">{bootComplete ? 'READY' : 'BOOTING'}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={replayBoot}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A5B8CC] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay Boot
            </button>
            <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 border border-[#38BDF8]/60 bg-[#0B121C]" />
              <span className="h-2.5 w-2.5 border border-[#FFB000]/60 bg-[#0B121C]" />
              <span className="h-2.5 w-2.5 border border-[#39FF88]/60 bg-[#39FF88]/30" />
            </div>
          </div>
        </div>

        <div className="space-y-1 p-4 font-mono text-sm sm:px-5 sm:text-base">
          {BOOT_LINES.slice(0, visibleLines).map((line, index) => (
            <div key={line} className="flex items-center gap-2.5">
              <span className="text-[#22D3EE]">[{String(index + 1).padStart(2, '0')}]</span>
              <span
                className={
                  index === BOOT_LINES.length - 1
                    ? 'text-[#39FF88] phosphor-glow'
                    : 'text-[#CBD5E1]'
                }
              >
                {line}
              </span>
              {index === visibleLines - 1 && !bootComplete && (
                <span className="inline-block h-4 w-2.5 bg-[#39FF88] animate-cursor-blink" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Split-Screen Hero */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left Column: Pixel Display Identity & Tactile Retro CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            <p className="mb-3 font-mono text-sm tracking-wider text-[#FFB000] amber-glow">
              {PROFILE.degree} · {PROFILE.location}
            </p>

            <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-mono text-lg text-[#39FF88] phosphor-glow sm:text-2xl">
              {PROFILE.title}
            </p>

            <blockquote className="mt-5 max-w-2xl retro-window p-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              “{PROFILE.tagline}”
            </blockquote>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                onPlayTone('confirm');
                onExploreProjects();
              }}
              className="retro-btn inline-flex min-h-[44px] items-center gap-2 border-[#39FF88] bg-[#39FF88] px-5 py-2.5 font-display text-xs font-bold text-[#060A0F] hover:bg-[#6EE7B7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlayTone('click')}
              className="retro-btn inline-flex min-h-[44px] items-center gap-2 border-[#22D3EE] bg-[#0B121C] px-4 py-2.5 font-display text-xs font-bold text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#060A0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View GitHub
            </a>

            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                onOpenResume();
              }}
              className="retro-btn inline-flex min-h-[44px] items-center gap-2 border-[#FFB000] bg-[#0B121C] px-4 py-2.5 font-display text-xs font-bold text-[#FFB000] hover:bg-[#FFB000] hover:text-[#060A0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </button>
          </div>
        </motion.div>

        {/* Right Column: Classic CRT Terminal Window */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col retro-window lg:col-span-5"
        >
          {/* Classic OS Window Titlebar */}
          <div className="flex items-center justify-between border-b-2 border-[#263B56] bg-[#101C2B] px-4 py-2.5">
            <span className="font-display text-xs font-bold text-[#E8F1F8]">
              rtl_workstation.cfg
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#22D3EE]">HDL</span>
              <span className="h-2.5 w-2.5 border border-[#39FF88]/70 bg-[#39FF88]/30" aria-hidden="true" />
            </div>
          </div>

          {/* Code Status Body */}
          <div className="flex-1 p-5 font-mono text-base leading-7">
            <div className="text-[#64748B]">/* Engineer Configuration Register */</div>
            <div className="mt-2.5 space-y-1.5">
              <div>
                <span className="text-[#22D3EE]">digital_design</span>{' '}
                <span className="text-[#94A3B8]">=</span>{' '}
                <span className="text-[#39FF88] phosphor-glow">true</span>
                <span className="text-[#94A3B8]">;</span>
              </div>
              <div>
                <span className="text-[#22D3EE]">rtl_engineering</span>{' '}
                <span className="text-[#94A3B8]">=</span>{' '}
                <span className="text-[#39FF88] phosphor-glow">true</span>
                <span className="text-[#94A3B8]">;</span>
              </div>
              <div>
                <span className="text-[#22D3EE]">processor_architecture</span>{' '}
                <span className="text-[#94A3B8]">=</span>{' '}
                <span className="text-[#39FF88] phosphor-glow">true</span>
                <span className="text-[#94A3B8]">;</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#22D3EE]">status</span>{' '}
                <span className="text-[#94A3B8]">=</span>{' '}
                <span className="text-[#FFB000] amber-glow">"READY"</span>
                <span className="text-[#94A3B8]">;</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-2.5 bg-[#39FF88] animate-cursor-blink"
                />
              </div>
            </div>

            <div className="mt-5 border-t-2 border-[#1E2D42] pt-4 text-sm text-[#94A3B8]">
              <div className="flex justify-between py-0.5 tabular-nums">
                <span>Primary HDL</span>
                <span className="text-[#E8F1F8]">Verilog / SystemVerilog</span>
              </div>
              <div className="flex justify-between py-0.5 tabular-nums">
                <span>Sim &amp; Debug</span>
                <span className="text-[#E8F1F8]">Icarus Verilog · GTKWave</span>
              </div>
              <div className="flex justify-between py-0.5 tabular-nums">
                <span>Target Role</span>
                <span className="text-[#39FF88]">RTL / VLSI Design</span>
              </div>
            </div>
          </div>

          {/* Interactive Terminal Command Bar */}
          <div className="border-t-2 border-[#263B56] bg-[#060A0F] p-3.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(cmdInput);
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="terminal-cmd" className="font-mono text-sm text-[#39FF88] shrink-0">
                suman@vlsi:~$
              </label>
              <input
                id="terminal-cmd"
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder="cd projects | open riscv | help"
                className="w-full bg-transparent font-mono text-sm text-[#E8F1F8] placeholder-[#475569] focus:outline-none"
                aria-label="Terminal navigation command"
              />
              <button
                type="submit"
                className="border-2 border-[#22D3EE]/70 bg-[#0B121C] px-3 py-1 font-display text-[11px] font-bold text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#060A0F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Run
              </button>
            </form>
            <p className="mt-2 font-mono text-xs leading-relaxed text-[#94A3B8]">
              {cmdFeedback}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Full-width Retro System Status & Control Bar */}
      <div className="mt-8 grid grid-cols-1 gap-4 retro-window p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between gap-1">
          <span className="font-mono text-xs text-[#64748B]">Institution</span>
          <span className="font-mono text-sm text-[#E8F1F8]">
            BCET, Balasore (Odisha)
          </span>
        </div>
        <div className="flex flex-col justify-between gap-1">
          <span className="font-mono text-xs text-[#64748B]">Core Focus</span>
          <span className="font-mono text-sm text-[#E8F1F8]">
            RTL Design · RISC-V · CDC
          </span>
        </div>
        <div className="flex flex-col justify-between gap-1">
          <span className="font-mono text-xs text-[#64748B]">Quick Jump</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runCommand('open riscv')}
              className="font-mono text-sm text-[#22D3EE] hover:underline whitespace-nowrap cursor-pointer"
            >
              open riscv
            </button>
            <span className="text-[#475569]">/</span>
            <button
              type="button"
              onClick={() => runCommand('open uart')}
              className="font-mono text-sm text-[#22D3EE] hover:underline whitespace-nowrap cursor-pointer"
            >
              open uart
            </button>
            <span className="text-[#475569]">/</span>
            <button
              type="button"
              onClick={() => runCommand('open fifo')}
              className="font-mono text-sm text-[#22D3EE] hover:underline whitespace-nowrap cursor-pointer"
            >
              open fifo
            </button>
          </div>
        </div>
        <div className="flex items-center justify-start gap-2.5 lg:justify-end">
          <button
            type="button"
            onClick={() => {
              onToggleCrt();
              onPlayTone('click');
            }}
            aria-pressed={crtEnabled}
            className={`border-2 px-3 py-1.5 font-display text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              crtEnabled
                ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]'
                : 'border-[#263B56] bg-[#0B121C] text-[#94A3B8] hover:text-[#E8F1F8]'
            }`}
          >
            CRT: {crtEnabled ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`border-2 px-3 py-1.5 font-display text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              soundEnabled
                ? 'border-[#39FF88] bg-[#39FF88]/15 text-[#39FF88]'
                : 'border-[#263B56] bg-[#0B121C] text-[#94A3B8] hover:text-[#E8F1F8]'
            }`}
          >
            SFX: {soundEnabled ? 'On' : 'Off'}
          </button>
        </div>
      </div>
    </section>
  );
};
