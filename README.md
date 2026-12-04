# Suman Kishore Behera — VLSI & RTL Design Portfolio

A retro-workstation portfolio website built for **Suman Kishore Behera** (B.Tech in Electronics Engineering, Balasore College of Engineering and Technology, Odisha, India), targeting **RTL Design Engineer / Digital Design Engineer / VLSI Engineer** roles.

Live target domain: `https://sumankishorebehera.vercel.app`

---

## Features

- **Retro Boot-Up Sequence & Terminal Workspace**: Non-blocking CRT boot sequence, interactive terminal command navigation (`cd projects`, `open riscv`, `help`, `sound`, `crt`), optional Web Audio tone toggle (disabled by default), and optional CRT scanline toggle.
- **Technical Skills Matrix**: Filterable panels covering Digital Electronics, Verilog HDL, SystemVerilog, RTL Design, Computer Architecture, CMOS Fundamentals, Xilinx Vivado, Icarus Verilog, GTKWave, C/C++, and Git/GitHub.
- **Featured VLSI Projects & Digital Modules**:
  - 32-bit Pipelined RISC-V Processor (`In Progress`)
  - UART Transmitter and Receiver (`Completed`)
  - Asynchronous FIFO (`Completed`)
  - 4-bit ALU (`Completed`)
  - SPI Master Controller (`Completed`)
  - RTL-to-GDSII Mini Project (`In Progress`)
  - Plus supporting digital modules: Booth Multiplier, Barrel Shifter, PWM Generator, Clock Divider, Traffic Light Controller, Switch Debouncer, and Parameterized Synchronous RAM (`Planned`).
- **Dedicated Project Detail Pages & 5-Category Gallery**:
  - Each project opens a dedicated documentation view with Overview, Problem Statement, Architecture, Design Methodology, copyable Verilog RTL snippet, Simulation Results, Verification Approach, Challenges & Solutions, and Key Learnings.
  - 5-category gallery (`Project Architecture`, `RTL Schematic`, `Simulation Waveform`, `Testbench Results`, `Synthesis Reports`) with a full-screen keyboard-accessible lightbox (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Replaceable Screenshot Slot System**: Every gallery artifact automatically renders a domain-authentic SVG engineering blueprint when no real screenshot is attached, and accepts a real PNG/JPG path via `imageSrc` in `src/data/projects.ts`.

---

## Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/sumankishorebehera9040-png/<your-repo-name>.git
cd <your-repo-name>

# 2. Install dependencies
npm install

# 3. Copy environment variables example
cp .env.example .env.local

# 4. Start development server
npm run dev
```

---

## Replacing Placeholder Diagrams with Real Screenshots

1. Place your Vivado schematics, GTKWave `.vcd` waveform captures, or synthesis report PNGs inside `public/screenshots/` (for example: `public/screenshots/riscv-waveform.png`).
2. Open `src/data/projects.ts` and locate the project's `gallery` array.
3. Add `imageSrc: '/screenshots/riscv-waveform.png'` to the corresponding gallery item:

```ts
{
  id: 'riscv-wave',
  category: 'Simulation Waveform',
  title: 'Forwarding & Load-Use Stall Timing Trace',
  description: 'GTKWave capture showing forwarding and pipeline stall.',
  imageSrc: '/screenshots/riscv-waveform.png',
  diagramType: 'waveform',
}
```

---

## Environment Variables

See `.env.example`:

- `VITE_FORMSPREE_ENDPOINT`: Optional Formspree endpoint (e.g. `https://formspree.io/f/xxxxxxx`) to enable in-browser contact form submission. When unset, the contact form validates inputs and opens a pre-filled `mailto:` draft to `beherasumankishore@gmail.com`.
- `VITE_LINKEDIN_URL`: Your public LinkedIn profile URL.

---

## Deploying to Vercel & GitHub

1. Push your source code to GitHub (`main` branch).
2. Log in to [Vercel](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`) via `vercel.json`.
4. Add optional environment variables (`VITE_FORMSPREE_ENDPOINT`, `VITE_LINKEDIN_URL`) under **Project Settings → Environment Variables**.
5. Click **Deploy** and assign your domain (`sumankishorebehera.vercel.app`) under **Settings → Domains**.
