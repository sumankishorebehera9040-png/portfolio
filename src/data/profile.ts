export interface SkillItem {
  name: string;
  category: 'HDL & Verification' | 'VLSI & Architecture' | 'EDA & Tooling' | 'Software & Workflow';
  level: number; // 1 to 5 stepped segments
  label: 'Proficient' | 'Working Knowledge' | 'Foundational';
  focus: string;
}

export interface TechnicalInterest {
  id: string;
  title: string;
  summary: string;
  keywords: string[];
}

export const PROFILE = {
  name: 'Suman Kishore Behera',
  shortHandle: 'SUMAN.RTL',
  title: 'Aspiring VLSI / RTL Design Engineer',
  tagline:
    'I design digital systems, explore processor architecture, and turn hardware concepts into RTL implementations.',
  degree: 'B.Tech in Electronics Engineering',
  college: 'Balasore College of Engineering and Technology (BCET)',
  location: 'Odisha, India',
  targetRoles: ['RTL Design Engineer', 'Digital Design Engineer', 'VLSI Engineer'],
  githubUrl: 'https://github.com/sumankishorebehera9040-png',
  linkedinUrl:
    import.meta.env.VITE_LINKEDIN_URL ||
    'https://www.linkedin.com/in/suman-behera-877b22432',
  email: 'beherasumankishore@gmail.com',
  domain: 'sumankishorebehera.vercel.app',
  aboutParagraphs: [
    'I am an Electronics Engineering undergraduate at Balasore College of Engineering and Technology (BCET), Odisha, focused on digital hardware design, Verilog RTL modeling, and processor microarchitecture.',
    'My engineering work centers on translating architectural specifications—such as five-stage RISC-V pipelines, clock-domain crossing FIFOs, and serial communication controllers—into synthesizable RTL validated with self-checking testbenches and waveform inspection.',
    'Through hands-on simulation in Icarus Verilog, GTKWave, and Xilinx Vivado alongside foundational studies in CMOS logic and RTL-to-GDSII flows, I aim to contribute to front-end RTL design and verification teams.',
  ],
};

export const TECHNICAL_INTERESTS: TechnicalInterest[] = [
  {
    id: 'rtl-design',
    title: 'RTL Design & Verification',
    summary:
      'Writing clean, synthesizable Verilog and SystemVerilog modules with finite-state machines, parameterized datapaths, and self-checking testbenches.',
    keywords: ['Verilog HDL', 'FSM Design', 'Testbenches'],
  },
  {
    id: 'processor-arch',
    title: 'Processor Microarchitecture',
    summary:
      'Studying pipelined datapaths, instruction decoding, data forwarding paths, and hazard detection mechanics for RISC-V architectures.',
    keywords: ['RISC-V RV32I', '5-Stage Pipeline', 'Hazard Control'],
  },
  {
    id: 'cdc-peripherals',
    title: 'Clock-Domain Crossing & Interfaces',
    summary:
      'Designing synchronous and asynchronous communication blocks including Gray-code pointer FIFOs, UART transceivers, and SPI controllers.',
    keywords: ['Async FIFO', 'Gray Code', 'UART / SPI'],
  },
  {
    id: 'semiconductor-flow',
    title: 'CMOS & Physical Design Flow',
    summary:
      'Exploring standard-cell logic synthesis, floorplanning, placement and routing, and static timing constraints from RTL down to GDSII.',
    keywords: ['CMOS Logic', 'Synthesis', 'STA Basics'],
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Digital Electronics',
    category: 'VLSI & Architecture',
    level: 5,
    label: 'Proficient',
    focus: 'Combinational & sequential logic, FSMs, timing diagrams, Boolean minimization',
  },
  {
    name: 'Verilog HDL',
    category: 'HDL & Verification',
    level: 4,
    label: 'Proficient',
    focus: 'Synthesizable RTL modeling, parameterized modules, behavioral testbenches',
  },
  {
    name: 'SystemVerilog',
    category: 'HDL & Verification',
    level: 3,
    label: 'Working Knowledge',
    focus: 'Structured RTL constructs, logic data types, assertion & verification basics',
  },
  {
    name: 'RTL Design',
    category: 'HDL & Verification',
    level: 4,
    label: 'Proficient',
    focus: 'Datapath-control separation, pipelining, synchronous reset & CDC awareness',
  },
  {
    name: 'Computer Architecture',
    category: 'VLSI & Architecture',
    level: 4,
    label: 'Proficient',
    focus: 'RISC-V ISA, pipelined datapaths, forwarding, hazard detection, memory hierarchy',
  },
  {
    name: 'CMOS Fundamentals',
    category: 'VLSI & Architecture',
    level: 3,
    label: 'Working Knowledge',
    focus: 'MOSFET switching, static/dynamic power, propagation delay, noise margins',
  },
  {
    name: 'Xilinx Vivado',
    category: 'EDA & Tooling',
    level: 4,
    label: 'Working Knowledge',
    focus: 'RTL elaboration, behavioral simulation, schematic inspection, utilization reports',
  },
  {
    name: 'Icarus Verilog',
    category: 'EDA & Tooling',
    level: 5,
    label: 'Proficient',
    focus: 'CLI compilation (iverilog), vvp simulation runs, automated regression scripts',
  },
  {
    name: 'GTKWave',
    category: 'EDA & Tooling',
    level: 5,
    label: 'Proficient',
    focus: 'VCD waveform debugging, bus radix decoding, cycle-accurate timing checks',
  },
  {
    name: 'C / C++',
    category: 'Software & Workflow',
    level: 4,
    label: 'Working Knowledge',
    focus: 'Golden reference models, bit-manipulation utilities, embedded firmware basics',
  },
  {
    name: 'Git and GitHub',
    category: 'Software & Workflow',
    level: 4,
    label: 'Working Knowledge',
    focus: 'Versioned RTL repositories, branching, technical documentation',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech) in Electronics Engineering',
  institution: 'Balasore College of Engineering and Technology (BCET)',
  location: 'Balasore, Odisha, India',
  focus: 'Digital Systems, RTL Architecture, and Semiconductor Fundamentals',
  coursework: [
    {
      name: 'Digital Electronics',
      detail: 'Logic families, Karnaugh maps, latches, flip-flops, counters, and Mealy/Moore state machines.',
    },
    {
      name: 'VLSI Design',
      detail: 'CMOS inverter characteristics, stick diagrams, scaling theory, and RTL-to-layout design flow.',
    },
    {
      name: 'Microprocessors and Microcontrollers',
      detail: 'Instruction execution cycles, addressing modes, interrupt handling, and peripheral interfacing.',
    },
    {
      name: 'Signals and Systems',
      detail: 'Continuous/discrete-time sampling, frequency response, Fourier analysis, and linear system stability.',
    },
    {
      name: 'Computer Architecture',
      detail: 'ALU organization, instruction pipelining, control hazards, cache principles, and bus protocols.',
    },
  ],
  learningMilestones: [
    {
      phase: 'Phase 01',
      title: 'Foundations in Digital Logic & C Programming',
      description:
        'Built combinational and sequential logic circuits from first principles—adders, multiplexers, counters, and FSM traffic/debounce controllers.',
    },
    {
      phase: 'Phase 02',
      title: 'Verilog HDL Modeling & Waveform Verification',
      description:
        'Adopted Icarus Verilog and GTKWave to verify arithmetic units (4-bit ALU, Booth multiplier, barrel shifter) and serial protocols (UART, SPI) with self-checking testbenches.',
    },
    {
      phase: 'Phase 03',
      title: 'Processor Microarchitecture & CDC Systems',
      description:
        'Developing a 5-stage pipelined 32-bit RISC-V processor with hazard forwarding alongside Gray-code synchronized Asynchronous FIFO and RTL-to-GDSII physical design exploration.',
    },
  ],
};
