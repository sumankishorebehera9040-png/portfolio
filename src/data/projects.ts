export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export type ProjectCategory =
  | 'Processor Architecture'
  | 'Serial Interfaces'
  | 'Memory & CDC'
  | 'Arithmetic & Logic'
  | 'Physical Design';

export type GalleryCategory =
  | 'Project Architecture'
  | 'RTL Schematic'
  | 'Simulation Waveform'
  | 'Testbench Results'
  | 'Synthesis Reports';

export interface ProjectGalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  description: string;
  /**
   * Optional real screenshot path (e.g. "/screenshots/riscv-waveform.png").
   * When omitted, the portfolio renders a clean interactive engineering blueprint diagram
   * specifically tailored to this project and gallery category.
   */
  imageSrc?: string;
  diagramType: 'architecture' | 'schematic' | 'waveform' | 'testbench' | 'synthesis';
  metrics?: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  coverImage?: string;
  shortDescription: string;
  technologies: string[];
  githubUrl?: string;
  repoHint?: string;
  overview: string;
  problemStatement: string;
  architectureSummary: string;
  designMethodology: string[];
  rtlFilename: string;
  rtlSnippet: string;
  simulationResults: string[];
  verificationApproach: string;
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  keyLearnings: string[];
  gallery: ProjectGalleryItem[];
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Project Architecture',
  'RTL Schematic',
  'Simulation Waveform',
  'Testbench Results',
  'Synthesis Reports',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'riscv-32-pipelined',
    title: '32-bit Pipelined RISC-V Processor',
    shortTitle: 'RV32I 5-Stage CPU',
    category: 'Processor Architecture',
    status: 'In Progress',
    featured: true,
    coverImage: '/src/assets/images/riscv_processor_cover_1796151563640.jpg',
    shortDescription:
      'Five-stage RV32I pipelined processor core (IF, ID, EX, MEM, WB) with inter-stage pipeline registers, forwarding unit, and load-use hazard detection.',
    technologies: ['Verilog HDL', 'RISC-V RV32I', 'Icarus Verilog', 'GTKWave', 'Xilinx Vivado'],
    overview:
      'A modular 32-bit RISC-V (RV32I subset) CPU implemented in synthesizable Verilog HDL. The datapath splits instruction execution across five pipeline stages—Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Write-Back (WB)—to improve instruction throughput compared to a single-cycle design.',
    problemStatement:
      'Single-cycle processor designs force the clock period to accommodate the longest critical path (instruction fetch through data memory write-back). Splitting execution into five balanced stages introduces structural, data, and control hazards that must be resolved in hardware without corrupting architectural state.',
    architectureSummary:
      'Separated datapath and control logic connected via four inter-stage pipeline registers (IF/ID, ID/EX, EX/MEM, MEM/WB). Dedicated forwarding multiplexers bypass EX/MEM and MEM/WB results directly back to ALU inputs, while a Hazard Detection Unit inserts single-cycle bubbles on load-use dependencies and flushes on taken branches.',
    designMethodology: [
      'Defined supported RV32I instruction formats (R-type, I-type, Load/Store, Branch) and control truth tables.',
      'Designed modular submodules for Program Counter, Instruction/Data Memory, Register File, ALU, and Immediate Generator.',
      'Inserted synchronous pipeline registers between stages with explicit stall and flush control signals.',
      'Added EX-to-EX and MEM-to-EX data forwarding multiplexers plus load-use stall logic.',
    ],
    rtlFilename: 'hazard_forwarding_unit.v',
    rtlSnippet: `module forwarding_unit (
  input  wire [4:0] rs1_ex,
  input  wire [4:0] rs2_ex,
  input  wire [4:0] rd_mem,
  input  wire [4:0] rd_wb,
  input  wire       reg_write_mem,
  input  wire       reg_write_wb,
  output reg  [1:0] forward_a,
  output reg  [1:0] forward_b
);
  always @(*) begin
    // EX hazard priority over MEM hazard
    if (reg_write_mem && (rd_mem != 5'd0) && (rd_mem == rs1_ex))
      forward_a = 2'b10;
    else if (reg_write_wb && (rd_wb != 5'd0) && (rd_wb == rs1_ex))
      forward_a = 2'b01;
    else
      forward_a = 2'b00;

    if (reg_write_mem && (rd_mem != 5'd0) && (rd_mem == rs2_ex))
      forward_b = 2'b10;
    else if (reg_write_wb && (rd_wb != 5'd0) && (rd_wb == rs2_ex))
      forward_b = 2'b01;
    else
      forward_b = 2'b00;
  end
endmodule`,
    simulationResults: [
      'Verified R-type arithmetic chains with back-to-back RAW dependencies using EX-to-EX and MEM-to-EX forwarding.',
      'Observed single-cycle stall insertion on LW followed immediately by dependent ADD instruction in GTKWave.',
      'Branch flush verification ongoing for nested loop and JAL/BEQ edge cases.',
    ],
    verificationApproach:
      'Directed assembly test programs loaded via $readmemh into instruction memory, comparing final register file contents against expected architectural state in Icarus Verilog and inspecting stage-by-stage signals in GTKWave.',
    challengesAndSolutions: [
      {
        challenge: 'Double data hazard where both EX/MEM and MEM/WB match the same source register.',
        solution:
          'Prioritized EX/MEM forwarding condition ahead of MEM/WB in the combinational forwarding multiplexer so the newest architectural result always wins.',
      },
      {
        challenge: 'Preventing x0 (zero register) writes from triggering false forwarding.',
        solution: 'Added explicit (rd != 5\'d0) guard conditions in both forwarding paths.',
      },
    ],
    keyLearnings: [
      'Understanding how pipeline register control signals (stall, flush) interact during overlapping hazards.',
      'Importance of isolating combinational forwarding logic from synchronous stage registers to avoid unintended latches.',
    ],
    gallery: [
      {
        id: 'riscv-arch',
        category: 'Project Architecture',
        title: '5-Stage RV32I Pipeline Block Diagram',
        description:
          'IF, ID, EX, MEM, and WB stages interconnected with IF/ID, ID/EX, EX/MEM, MEM/WB registers and forwarding bypass buses.',
        diagramType: 'architecture',
        metrics: ['ISA: RV32I Subset', 'Stages: 5 (IF->WB)', 'Bypass Paths: EX/MEM, MEM/WB'],
      },
      {
        id: 'riscv-sch',
        category: 'RTL Schematic',
        title: 'Datapath & Hazard Unit Elaboration',
        description:
          'Synthesized multiplexer tree around ALU operand A/B inputs driven by forward_a[1:0] and forward_b[1:0].',
        diagramType: 'schematic',
        metrics: ['Submodules: 9', 'RegFile: 32x32-bit', 'Reset: Synchronous'],
      },
      {
        id: 'riscv-wave',
        category: 'Simulation Waveform',
        title: 'Forwarding & Load-Use Stall Timing Trace',
        description:
          'GTKWave capture slot showing pc_if, instr_id, forward_a/b transitions, and single-cycle pipeline bubble.',
        diagramType: 'waveform',
        metrics: ['Sim Tool: Icarus Verilog', 'Viewer: GTKWave', 'Status: Active Verification'],
      },
      {
        id: 'riscv-tb',
        category: 'Testbench Results',
        title: 'Directed Assembly Suite Pass Matrix',
        description:
          'Self-checking register file dump checks for ALU ops, load-use stalls, and branch target resolution.',
        diagramType: 'testbench',
        metrics: ['ALU Tests: PASS', 'RAW Forwarding: PASS', 'Branch Suite: In Progress'],
      },
      {
        id: 'riscv-syn',
        category: 'Synthesis Reports',
        title: 'Vivado Elaboration & Resource Estimate',
        description:
          'Preliminary LUT and flip-flop utilization breakdown slot for Artix-7 target elaboration.',
        diagramType: 'synthesis',
        metrics: ['Target: Artix-7', 'Stage Regs: 4 Banks', 'Synthesis: Pending Final STA'],
      },
    ],
  },
  {
    slug: 'uart-transceiver',
    title: 'UART Transmitter and Receiver',
    shortTitle: 'UART TX/RX Core',
    category: 'Serial Interfaces',
    status: 'Completed',
    featured: true,
    coverImage: '/src/assets/images/uart_transceiver_cover_1796151563220.jpg',
    shortDescription:
      'Full-duplex asynchronous UART TX/RX controller with programmable baud-rate tick generator, 16x oversampling receiver, and FSM framing.',
    technologies: ['Verilog HDL', 'FSM Design', 'Icarus Verilog', 'GTKWave', 'Xilinx Vivado'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/uart-transmitter-verilog',
    repoHint: 'uart-transmitter-verilog',
    overview:
      'A synthesizable Universal Asynchronous Receiver-Transmitter (UART) supporting 8N1 serial framing (1 start bit, 8 data bits, 1 stop bit). Includes a parameterized baud-rate generator, deterministic TX state machine, and 16x oversampling RX state machine for reliable mid-bit sampling.',
    problemStatement:
      'Asynchronous serial lines transmit without a shared clock signal, making bit alignment susceptible to clock drift and line glitches if sampled directly at bit boundaries.',
    architectureSummary:
      'Divided into three clean modules: a fractional/integer Baud Tick Generator producing 16x oversampling pulses, a TX FSM shifting out LSB-first serial frames, and an RX FSM synchronized through a two-flip-flop metastability filter that samples each data bit at tick count 7/8 (center of bit cell).',
    designMethodology: [
      'Calculated divisor parameters for standard baud rates (9600 / 115200 bps) from a 50 MHz system clock.',
      'Implemented four-state Moore/Mealy TX FSM: IDLE, START, DATA, STOP.',
      'Built two-stage input synchronizer on rx_in before 16x oversampling counter alignment.',
      'Integrated loopback testbench connecting tx_out directly to rx_in across randomized byte streams.',
    ],
    rtlFilename: 'uart_tx.v',
    rtlSnippet: `module uart_tx #(
  parameter DATA_BITS = 8
)(
  input  wire                  clk,
  input  wire                  rst_n,
  input  wire                  baud_tick,
  input  wire                  tx_start,
  input  wire [DATA_BITS-1:0]  tx_data,
  output reg                   tx_serial,
  output reg                   tx_busy
);
  localparam [1:0] S_IDLE  = 2'd0,
                   S_START = 2'd1,
                   S_DATA  = 2'd2,
                   S_STOP  = 2'd3;

  reg [1:0]           state;
  reg [2:0]           bit_idx;
  reg [3:0]           tick_cnt;
  reg [DATA_BITS-1:0] shift_reg;

  always @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      state     <= S_IDLE;
      tx_serial <= 1'b1;
      tx_busy   <= 1'b0;
      bit_idx   <= 3'd0;
      tick_cnt  <= 4'd0;
      shift_reg <= {DATA_BITS{1'b0}};
    end else begin
      case (state)
        S_IDLE: begin
          tx_serial <= 1'b1;
          if (tx_start) begin
            shift_reg <= tx_data;
            tx_busy   <= 1'b1;
            tick_cnt  <= 4'd0;
            state     <= S_START;
          end else begin
            tx_busy <= 1'b0;
          end
        end
        S_START: if (baud_tick) begin
          tx_serial <= 1'b0;
          if (tick_cnt == 4'd15) begin
            tick_cnt <= 4'd0;
            bit_idx  <= 3'd0;
            state    <= S_DATA;
          end else tick_cnt <= tick_cnt + 4'd1;
        end
        S_DATA: if (baud_tick) begin
          tx_serial <= shift_reg[bit_idx];
          if (tick_cnt == 4'd15) begin
            tick_cnt <= 4'd0;
            if (bit_idx == DATA_BITS - 1) state <= S_STOP;
            else bit_idx <= bit_idx + 3'd1;
          end else tick_cnt <= tick_cnt + 4'd1;
        end
        S_STOP: if (baud_tick) begin
          tx_serial <= 1'b1;
          if (tick_cnt == 4'd15) begin
            state   <= S_IDLE;
            tx_busy <= 1'b0;
          end else tick_cnt <= tick_cnt + 4'd1;
        end
      endcase
    end
  end
endmodule`,
    simulationResults: [
      'Verified 8N1 frame transmission and reception across 0x00, 0x55, 0xAA, 0xFF, and pseudo-random bytes.',
      'Confirmed mid-bit sampling alignment at 16x oversampling counter midpoint in GTKWave.',
      'Zero framing errors observed in continuous back-to-back loopback transfers.',
    ],
    verificationApproach:
      'Self-checking Verilog testbench drives randomized 8-bit payloads into uart_tx, routes tx_serial into uart_rx, waits for rx_done, and asserts received byte equality.',
    challengesAndSolutions: [
      {
        challenge: 'False start-bit triggers caused by short glitches on the asynchronous RX line.',
        solution:
          'Sampled rx_sync again at tick 7 inside the START state; if rx_sync returned high, the FSM aborts cleanly back to IDLE.',
      },
    ],
    keyLearnings: [
      'Clean separation of baud tick generation from protocol state machines keeps RTL timing predictable.',
      'Two-flop input synchronization is essential before feeding asynchronous serial pins into FSMs.',
    ],
    gallery: [
      {
        id: 'uart-arch',
        category: 'Project Architecture',
        title: 'UART TX/RX & Baud Generator Architecture',
        description:
          'Top-level block diagram showing baud_gen (16x tick), uart_tx FSM, 2-FF RX synchronizer, and uart_rx oversampling engine.',
        diagramType: 'architecture',
        metrics: ['Framing: 8N1', 'Oversampling: 16x', 'Baud: Parameterized'],
      },
      {
        id: 'uart-sch',
        category: 'RTL Schematic',
        title: 'TX & RX Finite State Machine Transitions',
        description:
          'State encoding and next-state combinational logic schematic for IDLE, START, DATA, and STOP states.',
        diagramType: 'schematic',
        metrics: ['States: 4 (2-bit)', 'Reset: Async Active-Low', 'Sync Stages: 2-FF'],
      },
      {
        id: 'uart-wave',
        category: 'Simulation Waveform',
        title: 'Serial Frame 0xA5 Loopback Timing Waveform',
        description:
          'Start bit drop, 8 LSB-first serial data bits, stop bit return, and rx_done strobe verification.',
        diagramType: 'waveform',
        metrics: ['Payload: 0xA5', 'Bit Period: 16 Ticks', 'Errors: 0'],
      },
      {
        id: 'uart-tb',
        category: 'Testbench Results',
        title: 'Randomized Loopback Regression Log',
        description:
          'Automated scoreboard verification output confirming 100% byte match across corner cases.',
        diagramType: 'testbench',
        metrics: ['Transactions: 64', 'Pass Rate: 100%', 'Glitch Reject: PASS'],
      },
      {
        id: 'uart-syn',
        category: 'Synthesis Reports',
        title: 'Vivado Synthesis Utilization Summary',
        description:
          'Compact LUT/FF footprint suitable for FPGA peripheral integration.',
        diagramType: 'synthesis',
        metrics: ['FSM Encoding: One-Hot/Binary', 'Clock: 50 MHz', 'Latches: 0'],
      },
    ],
  },
  {
    slug: 'async-fifo',
    title: 'Asynchronous FIFO',
    shortTitle: 'Dual-Clock Async FIFO',
    category: 'Memory & CDC',
    status: 'Completed',
    featured: true,
    coverImage: '/src/assets/images/async_fifo_cover_1796151564320.jpg',
    shortDescription:
      'Dual-clock FIFO buffer using Gray-code read/write pointers and two-flop synchronizers for safe clock-domain crossing.',
    technologies: ['Verilog HDL', 'CDC Design', 'Gray Code', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/async-fifo-verilog',
    repoHint: 'async-fifo-verilog',
    overview:
      'A parameterized dual-clock Asynchronous FIFO designed to transfer data safely between independent, unrelated clock domains (wr_clk and rd_clk). Uses Gray-coded pointers so only one bit changes per increment, eliminating multi-bit coherency errors across synchronizer boundaries.',
    problemStatement:
      'Transferring binary counters directly across asynchronous clock domains risks metastability and multi-bit skew, causing false full/empty flags that can overflow or underflow memory.',
    architectureSummary:
      'Built with a dual-port memory array, independent write-pointer and read-pointer Gray-code generators, two-stage flip-flop synchronizers crossing wr_clk <-> rd_clk, and comparator logic detecting full (MSB + next-MSB inverted, lower bits equal) and empty (exact Gray pointer equality).',
    designMethodology: [
      'Parameterized DATA_WIDTH and ADDR_WIDTH (N+1 bit pointers for depth 2^N).',
      'Converted binary pointers to Gray code (bin ^ (bin >> 1)) before registering in source clock domain.',
      'Passed registered Gray pointers through 2-FF synchronizer chains into the opposite clock domain.',
      'Evaluated empty flag in rd_clk domain and full flag in wr_clk domain to guarantee conservative safety.',
    ],
    rtlFilename: 'async_fifo_ptr.v',
    rtlSnippet: `// Write pointer & conservative FULL generation in wr_clk domain
always @(posedge wr_clk or negedge wr_rst_n) begin
  if (!wr_rst_n) begin
    wr_bin  <= {(ADDR_WIDTH+1){1'b0}};
    wr_gray <= {(ADDR_WIDTH+1){1'b0}};
  end else begin
    wr_bin  <= wr_bin_next;
    wr_gray <= wr_gray_next;
  end
end

assign wr_bin_next  = wr_bin + (wr_en & ~full);
assign wr_gray_next = (wr_bin_next >> 1) ^ wr_bin_next;

// Full when top 2 Gray MSBs are inverted and remaining bits match
assign full_val = (wr_gray_next == {~rd_gray_sync2[ADDR_WIDTH:ADDR_WIDTH-1],
                                     rd_gray_sync2[ADDR_WIDTH-2:0]});`,
    simulationResults: [
      'Tested fast-write / slow-read (100 MHz -> 33 MHz) and slow-write / fast-read (25 MHz -> 80 MHz) ratios.',
      'Confirmed zero overflow on simultaneous full assertion and zero underflow on empty assertion.',
    ],
    verificationApproach:
      'Dual-clock testbench with independent asynchronous clock generators, scoreboard queue tracking pushed/popped data integrity, and stress bursts across full/empty boundaries.',
    challengesAndSolutions: [
      {
        challenge: 'Combinational glitches on Gray pointers entering the destination flip-flops.',
        solution:
          'Registered Gray-code outputs in the source clock domain prior to crossing into the 2-FF synchronizer.',
      },
    ],
    keyLearnings: [
      'Why pessimistic full/empty flag generation (2-cycle sync delay) preserves data safety at the cost of slight latency.',
      'Binary-to-Gray conversion mechanics for N+1 bit FIFO wrap-around detection.',
    ],
    gallery: [
      {
        id: 'fifo-arch',
        category: 'Project Architecture',
        title: 'Dual-Clock CDC FIFO Architecture',
        description:
          'Split wr_clk and rd_clk domains bridged by dual-port RAM and cross-domain 2-FF Gray pointer synchronizers.',
        diagramType: 'architecture',
        metrics: ['Depth: 16 (Addr=4)', 'Width: 8-bit', 'Sync: 2-FF Gray'],
      },
      {
        id: 'fifo-sch',
        category: 'RTL Schematic',
        title: 'Gray-Code Pointer & Full/Empty Comparator',
        description:
          'N+1 bit binary incrementer, XOR Gray encoder, and MSB-inversion full detector.',
        diagramType: 'schematic',
        metrics: ['Pointer Width: N+1', 'Safety: Conservative Flags', 'Ports: Dual-Clock'],
      },
      {
        id: 'fifo-wave',
        category: 'Simulation Waveform',
        title: 'Asynchronous Clock Ratio Stress Waveform',
        description:
          'Shows wr_clk (10 ns) filling FIFO to full=1 while rd_clk (27 ns) drains sequentially without corruption.',
        diagramType: 'waveform',
        metrics: ['wr_clk: 100 MHz', 'rd_clk: 37 MHz', 'Data Loss: 0'],
      },
      {
        id: 'fifo-tb',
        category: 'Testbench Results',
        title: 'Queue Scoreboard Verification Summary',
        description:
          'Every popped word compared in strict FIFO order against reference array under burst conditions.',
        diagramType: 'testbench',
        metrics: ['Bursts: 500 Writes/Reads', 'Full/Empty Traps: PASS', 'Order Check: 100%'],
      },
      {
        id: 'fifo-syn',
        category: 'Synthesis Reports',
        title: 'Memory & CDC Constraint Readiness',
        description:
          'Synthesizes cleanly into distributed LUTRAM/BRAM with set_false_path / set_max_delay CDC boundaries.',
        diagramType: 'synthesis',
        metrics: ['RAM Type: Distributed/BRAM', 'CDC Paths: Synchronized', 'Latches: 0'],
      },
    ],
  },
  {
    slug: 'alu-4bit',
    title: '4-bit Arithmetic Logic Unit (ALU)',
    shortTitle: '4-bit ALU',
    category: 'Arithmetic & Logic',
    status: 'Completed',
    featured: true,
    coverImage: '/src/assets/images/alu_4bit_cover_1796151565569.jpg',
    shortDescription:
      'Combinational 4-bit ALU supporting arithmetic, bitwise logic, and shift operations with Zero, Carry, Negative, and Overflow status flags.',
    technologies: ['Verilog HDL', 'Digital Logic', 'Icarus Verilog', 'GTKWave'],
    overview:
      'A foundational 4-bit Arithmetic Logic Unit executing 8 core operations controlled by a 3-bit opcode: ADD, SUB, AND, OR, XOR, NOT, Shift-Left, and Shift-Right, paired with complete hardware status flags (Zero, Carry, Negative, Signed Overflow).',
    problemStatement:
      'Central datapath execution units must combine arithmetic and bitwise operations cleanly through a unified opcode interface while generating accurate signed and unsigned condition flags.',
    architectureSummary:
      'Combinational case-decoded execution block computing a 5-bit intermediate sum for carry extraction, signed two\'s-complement overflow detection, and zero-flag NOR reduction.',
    designMethodology: [
      'Defined 3-bit opcode encoding across arithmetic, logic, and shift categories.',
      'Implemented 5-bit extended addition/subtraction for clean Carry-out capture.',
      'Derived signed Overflow flag from operand/result MSB transitions.',
      'Built exhaustive 4-bit testbench iterating through all operand and opcode combinations.',
    ],
    rtlFilename: 'alu_4bit.v',
    rtlSnippet: `module alu_4bit (
  input  wire [3:0] a,
  input  wire [3:0] b,
  input  wire [2:0] opcode,
  output reg  [3:0] result,
  output reg        carry_out,
  output reg        overflow,
  output wire       zero,
  output wire       negative
);
  reg [4:0] tmp;

  always @(*) begin
    carry_out = 1'b0;
    overflow  = 1'b0;
    case (opcode)
      3'b000: begin // ADD
        tmp       = {1'b0, a} + {1'b0, b};
        result    = tmp[3:0];
        carry_out = tmp[4];
        overflow  = (a[3] == b[3]) && (result[3] != a[3]);
      end
      3'b001: begin // SUB
        tmp       = {1'b0, a} - {1'b0, b};
        result    = tmp[3:0];
        carry_out = tmp[4];
        overflow  = (a[3] != b[3]) && (result[3] != a[3]);
      end
      3'b010: result = a & b;
      3'b011: result = a | b;
      3'b100: result = a ^ b;
      3'b101: result = ~a;
      3'b110: result = a << 1;
      3'b111: result = a >> 1;
      default: result = 4'b0000;
    endcase
  end

  assign zero     = (result == 4'b0000);
  assign negative = result[3];
endmodule`,
    simulationResults: [
      'Exhaustively tested all 256 operand pairs across all 8 opcodes (2,048 total vectors).',
      'Confirmed Zero, Carry, Negative, and Signed Overflow assertions on boundary values (7+1, -8-1, 15+1).',
    ],
    verificationApproach:
      'Exhaustive nested loop Verilog testbench comparing RTL outputs and status flags against behavioral reference expressions.',
    challengesAndSolutions: [
      {
        challenge: 'Inferred latches when carry_out and overflow were only assigned inside ADD/SUB branches.',
        solution: 'Assigned safe default values at the top of the combinational always @(*) block.',
      },
    ],
    keyLearnings: [
      'Importance of default assignments in combinational always blocks to prevent latch inference.',
      'Difference between unsigned carry and signed two\'s-complement overflow.',
    ],
    gallery: [
      {
        id: 'alu-arch',
        category: 'Project Architecture',
        title: '4-bit ALU Datapath & Flag Logic',
        description: 'Operand muxing, 5-bit adder/subtractor core, bitwise array, and N/Z/C/V flag network.',
        diagramType: 'architecture',
        metrics: ['Width: 4-bit', 'Opcodes: 8', 'Flags: Z, C, N, V'],
      },
      {
        id: 'alu-sch',
        category: 'RTL Schematic',
        title: 'Mux & Ripple-Carry Arithmetic Cell',
        description: 'Synthesized gate-level multiplexer and full-adder chain structure.',
        diagramType: 'schematic',
        metrics: ['Combinational: 100%', 'Latches: 0', 'Critical Path: ADD/SUB'],
      },
      {
        id: 'alu-wave',
        category: 'Simulation Waveform',
        title: 'Opcode Sweep & Overflow Flag Waveform',
        description: 'GTKWave trace showing opcode transitions 000 through 111 with flag pulses.',
        diagramType: 'waveform',
        metrics: ['Vectors: 2,048', 'Edge Cases: +7+1, 0-0', 'Verified: Yes'],
      },
      {
        id: 'alu-tb',
        category: 'Testbench Results',
        title: 'Exhaustive Vector Check Log',
        description: 'Automated 2,048-case golden reference comparison with zero mismatches.',
        diagramType: 'testbench',
        metrics: ['Coverage: 100% Input Space', 'Mismatches: 0', 'Runtime: <10ms'],
      },
      {
        id: 'alu-syn',
        category: 'Synthesis Reports',
        title: 'LUT Utilization Report',
        description: 'Minimal combinational LUT footprint mapped without registers.',
        diagramType: 'synthesis',
        metrics: ['Logic Cells: Minimal', 'FFs: 0 (Pure Comb)', 'Timing: Clean'],
      },
    ],
  },
  {
    slug: 'spi-master-controller',
    title: 'SPI Master Controller',
    shortTitle: 'SPI Master (Mode 0-3)',
    category: 'Serial Interfaces',
    status: 'Completed',
    featured: true,
    coverImage: '/src/assets/images/spi_master_cover_1796151564672.jpg',
    shortDescription:
      'Configurable 4-wire SPI Master controller supporting CPOL/CPHA modes 0–3, programmable clock divider, and full-duplex shift register.',
    technologies: ['Verilog HDL', 'SPI Protocol', 'FSM Design', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/spi-master-verilog',
    repoHint: 'spi-master-verilog',
    overview:
      'A full-duplex Serial Peripheral Interface (SPI) Master controller supporting all four standard SPI modes (CPOL = 0/1, CPHA = 0/1). Transfers 8-bit words over MOSI and MISO with programmable SCLK frequency division and active-low chip select (cs_n) framing.',
    problemStatement:
      'External sensors, flash memories, and DACs often require distinct clock polarity (CPOL) and phase (CPHA) edge alignments, demanding a configurable RTL master rather than a fixed-mode shifter.',
    architectureSummary:
      'Uses an edge-enabling clock divider generating internal leading and trailing edge strobes rather than gating the system clock, keeping all flip-flops synchronous to sys_clk.',
    designMethodology: [
      'Implemented synchronous clock-enable divider instead of ripple-divided clocks.',
      'Mapped CPOL/CPHA combinations to sample-edge and shift-edge flags cleanly.',
      'Constructed 3-state FSM (IDLE, TRANSFER, DONE) controlling cs_n setup/hold timing.',
      'Verified against a behavioral SPI slave model across all 4 modes.',
    ],
    rtlFilename: 'spi_master.v',
    rtlSnippet: `// Synchronous edge selection avoiding gated clocks
wire cpol = mode[1];
wire cpha = mode[0];

// Sample MISO on leading edge when CPHA=0, trailing edge when CPHA=1
wire sample_edge = cpha ? trailing_tick : leading_tick;
wire shift_edge  = cpha ? leading_tick  : trailing_tick;

always @(posedge clk or negedge rst_n) begin
  if (!rst_n) begin
    sclk <= cpol;
  end else if (state == S_TRANSFER) begin
    if (leading_tick)  sclk <= ~cpol;
    if (trailing_tick) sclk <= cpol;
  end else begin
    sclk <= cpol;
  end
end`,
    simulationResults: [
      'Verified full-duplex MOSI/MISO 8-bit exchange across SPI Modes 0, 1, 2, and 3.',
      'Confirmed clean cs_n de-assertion after final trailing clock edge.',
    ],
    verificationApproach:
      'Paired with a mode-configurable SPI slave testbench model that simultaneously echoes inverted bytes back on MISO to validate full-duplex bit alignment.',
    challengesAndSolutions: [
      {
        challenge: 'First-bit setup timing difference between CPHA=0 and CPHA=1.',
        solution:
          'Pre-loaded MOSI immediately upon leaving IDLE when CPHA=0, while shifting on the first leading edge when CPHA=1.',
      },
    ],
    keyLearnings: [
      'Why generating synchronous clock-enable ticks is superior to using divided clocks directly on flip-flop clock pins.',
    ],
    gallery: [
      {
        id: 'spi-arch',
        category: 'Project Architecture',
        title: 'SPI Master 4-Wire Controller Architecture',
        description: 'Clock-enable divider, mode decoder (CPOL/CPHA), shift register, and CS control FSM.',
        diagramType: 'architecture',
        metrics: ['Modes: 0, 1, 2, 3', 'Width: 8-bit Full Duplex', 'Clocking: Synchronous'],
      },
      {
        id: 'spi-sch',
        category: 'RTL Schematic',
        title: 'SCLK Edge Multiplexer & Shift Register',
        description: 'Shows leading/trailing edge pulse routing to MOSI output and MISO capture flops.',
        diagramType: 'schematic',
        metrics: ['Shift Reg: 8-bit', 'Gated Clocks: 0', 'Setup Guard: 1 Cycle'],
      },
      {
        id: 'spi-wave',
        category: 'Simulation Waveform',
        title: 'SPI Mode 0 & Mode 3 Phase Alignment',
        description: 'Waveform comparison illustrating idle polarity and leading/trailing sampling edges.',
        diagramType: 'waveform',
        metrics: ['CPOL/CPHA: 00 & 11', 'CS Framing: Active-Low', 'Verified: Yes'],
      },
      {
        id: 'spi-tb',
        category: 'Testbench Results',
        title: 'Full-Duplex Mode Sweep Report',
        description: 'All 4 SPI modes verified against behavioral slave transceiver.',
        diagramType: 'testbench',
        metrics: ['Mode 0-3: PASS', 'Loopback Vectors: 32', 'Bit Slip: 0'],
      },
      {
        id: 'spi-syn',
        category: 'Synthesis Reports',
        title: 'Single-Clock Domain Synthesis Cleanliness',
        description: 'Zero derived clock warnings; all registers driven directly by sys_clk.',
        diagramType: 'synthesis',
        metrics: ['Clock Domains: 1', 'Derived Clocks: 0', 'Timing: Clean'],
      },
    ],
  },
  {
    slug: 'rtl-to-gdsii-mini',
    title: 'RTL-to-GDSII Mini Project',
    shortTitle: 'RTL-to-GDSII Flow',
    category: 'Physical Design',
    status: 'In Progress',
    featured: true,
    coverImage: '/src/assets/images/rtl_to_gdsii_cover_1796151564842.jpg',
    shortDescription:
      'End-to-end ASIC physical design exploration covering RTL synthesis, floorplanning, standard-cell placement, routing, and static timing analysis.',
    technologies: ['Verilog HDL', 'RTL Synthesis', 'Floorplanning', 'Place & Route', 'STA Basics'],
    overview:
      'An educational ASIC implementation study taking a verified digital block (8-bit pipelined ALU / counter subsystem) from behavioral Verilog through logic synthesis, core floorplanning, power-ring setup, standard-cell placement, clock-tree synthesis concepts, and final GDSII layout generation.',
    problemStatement:
      'Functional RTL simulation alone does not guarantee silicon viability—wire capacitance, cell congestion, and clock skew can violate setup and hold constraints once mapped to physical standard cells.',
    architectureSummary:
      'Follows a structured open-source ASIC physical design pipeline: Verilog RTL -> Gate-level netlist synthesis -> Floorplan die/core aspect ratio -> Global & detailed routing -> Post-route parasitic timing inspection.',
    designMethodology: [
      'Synthesized clean Verilog RTL into standard-cell gate netlist using open PDK cell libraries.',
      'Defined core utilization target (~65%) and I/O pin placement boundaries during floorplanning.',
      'Executed standard-cell placement and metal layer routing while monitoring congestion.',
      'Inspecting post-route setup/hold slack reports and DRC cleanliness.',
    ],
    rtlFilename: 'alu_reg_top.v',
    rtlSnippet: `// Registered top wrapper prepared for synthesis & STA constraints
module alu_reg_top (
  input  wire       clk,
  input  wire       rst_n,
  input  wire [7:0] op_a,
  input  wire [7:0] op_b,
  input  wire [2:0] opcode,
  output reg  [7:0] result_q
);
  reg [7:0] a_q, b_q;
  reg [2:0] op_q;
  wire [7:0] comb_y;

  always @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      a_q <= 8'd0; b_q <= 8'd0; op_q <= 3'd0; result_q <= 8'd0;
    end else begin
      a_q      <= op_a;
      b_q      <= op_b;
      op_q     <= opcode;
      result_q <= comb_y;
    end
  end
endmodule`,
    simulationResults: [
      'Gate-level netlist mapped cleanly with zero unmapped cells.',
      'Floorplan & placement stages completed; tuning target clock constraint for post-route STA.',
    ],
    verificationApproach:
      'Comparing behavioral RTL simulation against synthesized gate-level netlist behavior and inspecting timing slack histograms.',
    challengesAndSolutions: [
      {
        challenge: 'Setup slack degradation on long combinational carry paths during initial high-frequency constraint tests.',
        solution:
          'Registered inputs and outputs at module boundaries to isolate internal register-to-register critical paths.',
      },
    ],
    keyLearnings: [
      'How RTL coding style directly affects synthesized gate count, routing congestion, and setup slack.',
      'Practical relationship between floorplan utilization and routing DRC violations.',
    ],
    gallery: [
      {
        id: 'gds-arch',
        category: 'Project Architecture',
        title: 'RTL-to-GDSII Implementation Pipeline',
        description: 'Stage-by-stage flow from Verilog RTL through Synthesis, Floorplan, CTS, Routing, and GDSII.',
        diagramType: 'architecture',
        metrics: ['Flow: RTL -> GDSII', 'Boundary: Registered', 'Target Util: ~65%'],
      },
      {
        id: 'gds-sch',
        category: 'RTL Schematic',
        title: 'Synthesized Standard-Cell Netlist View',
        description: 'Mapped flip-flops and combinational standard cells after technology mapping.',
        diagramType: 'schematic',
        metrics: ['Unmapped Cells: 0', 'Boundary Flops: Included', 'Reset: Async'],
      },
      {
        id: 'gds-wave',
        category: 'Simulation Waveform',
        title: 'Pre-Synthesis vs Post-Synthesis Check',
        description: 'Functional equivalence waveform verifying cycle-matched output after synthesis.',
        diagramType: 'waveform',
        metrics: ['Equivalence: Verified', 'Latency: 2 Cycles', 'Glitches: Filtered'],
      },
      {
        id: 'gds-tb',
        category: 'Testbench Results',
        title: 'DRC & Timing Constraint Checklist',
        description: 'Tracking floorplan boundaries, pin pitch, and clock-constraint pass milestones.',
        diagramType: 'testbench',
        metrics: ['Synthesis: Done', 'Floorplan: Done', 'Post-Route STA: In Progress'],
      },
      {
        id: 'gds-syn',
        category: 'Synthesis Reports',
        title: 'Area, Cell Count & Slack Overview',
        description: 'Standard-cell area distribution and worst negative slack (WNS) monitoring slot.',
        diagramType: 'synthesis',
        metrics: ['Core Util: ~65%', 'WNS Tuning: Active', 'Hold Violations: 0'],
      },
    ],
  },
  // Supporting Digital Design & RTL Modules
  {
    slug: 'booth-multiplier',
    title: 'Radix-2 Booth Multiplier',
    shortTitle: 'Booth Multiplier',
    category: 'Arithmetic & Logic',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Signed sequential multiplier implementing Radix-2 Booth encoding with arithmetic right-shift accumulator datapath.',
    technologies: ['Verilog HDL', 'Signed Arithmetic', 'FSM', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/booth-multiplier-verilog',
    repoHint: 'booth-multiplier-verilog',
    overview:
      'An 8-bit signed multiplier implementing the Radix-2 Booth algorithm using an accumulator, multiplier shift register, Q-1 bit, and cycle counter to handle positive and negative two\'s-complement operands uniformly.',
    problemStatement:
      'Naive unsigned shift-and-add multipliers fail on negative two\'s-complement numbers without sign-extension correction logic.',
    architectureSummary:
      'Sequential shift-and-add/sub architecture inspecting {Q[0], Q_prev} pairs each cycle to add M, subtract M, or skip before arithmetic right-shifting.',
    designMethodology: [
      'Designed 17-bit combined {A, Q, Q_prev} register structure.',
      'Used arithmetic shift (`$signed(...) >>> 1`) to preserve MSB sign bit.',
      'Verified all signed quadrant combinations (+*+, +*-, -*+, -*-).',
    ],
    rtlFilename: 'booth_multiplier.v',
    rtlSnippet: `// Core Booth decision & arithmetic right shift step
case ({Q[0], q_prev})
  2'b01:   acc_next = acc + multiplicand;
  2'b10:   acc_next = acc - multiplicand;
  default: acc_next = acc;
endcase
{acc, Q, q_prev} <= $signed({acc_next, Q, q_prev}) >>> 1;`,
    simulationResults: [
      'Verified negative boundaries including -128 * -128 and -128 * +127 in GTKWave.',
    ],
    verificationApproach: 'Randomized signed pair generator checked against Verilog signed `*` golden output.',
    challengesAndSolutions: [
      {
        challenge: 'Incorrect sign bit fill during combined accumulator shift.',
        solution: 'Applied explicit `$signed()` cast prior to `>>> 1` arithmetic shift.',
      },
    ],
    keyLearnings: ['Two\'s-complement signed multiplication mechanics and multi-cycle FSM handshaking.'],
    gallery: [
      {
        id: 'booth-arch',
        category: 'Project Architecture',
        title: 'Booth Datapath & Shift Accumulator',
        description: 'Accumulator A, multiplicand M, multiplier Q, and Q-1 state register topology.',
        diagramType: 'architecture',
        metrics: ['Width: 8x8 -> 16-bit', 'Cycles: 8', 'Signed: Two\'s Comp'],
      },
      {
        id: 'booth-sch',
        category: 'RTL Schematic',
        title: 'Add/Sub Mux & Shift Register Loop',
        description: 'Combinational add/sub controlled by {Q[0], q_prev}.',
        diagramType: 'schematic',
      },
      {
        id: 'booth-wave',
        category: 'Simulation Waveform',
        title: 'Signed Multiplication Cycle Trace',
        description: 'Step-by-step accumulator convergence over 8 clock cycles.',
        diagramType: 'waveform',
      },
      {
        id: 'booth-tb',
        category: 'Testbench Results',
        title: 'Signed Quadrant Regression',
        description: 'All 4 sign combinations plus zero and -128 extremes verified.',
        diagramType: 'testbench',
      },
      {
        id: 'booth-syn',
        category: 'Synthesis Reports',
        title: 'Resource Footprint',
        description: 'Single shared 8-bit adder/subtractor reduces area vs combinational array multiplier.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'barrel-shifter',
    title: '8-bit Combinational Barrel Shifter',
    shortTitle: 'Barrel Shifter',
    category: 'Arithmetic & Logic',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Single-cycle logarithmic multiplexer tree performing logical left, logical right, and arithmetic right shifts.',
    technologies: ['Verilog HDL', 'Mux Tree', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/8bit-barrel-shifter',
    repoHint: '8bit-barrel-shifter',
    overview:
      'A 3-stage logarithmic combinational barrel shifter capable of shifting or rotating an 8-bit word by 0 to 7 bit positions in a single clock cycle.',
    problemStatement:
      'Iterative shift registers require up to N clock cycles for N-bit shifts, creating variable execution latency inside processor ALUs.',
    architectureSummary:
      'Cascaded 2:1 multiplexer layers weighted by powers of two (shift-by-4, shift-by-2, shift-by-1) controlled directly by shift_amt[2:0].',
    designMethodology: [
      'Constructed modular 2:1 mux stages for deterministic combinational delay.',
      'Supported left logical, right logical, and arithmetic sign-preserving shifts.',
    ],
    rtlFilename: 'barrel_shifter_8bit.v',
    rtlSnippet: `// 3-stage logarithmic right shifter
assign s0 = shamt[0] ? {fill, data_in[7:1]} : data_in;
assign s1 = shamt[1] ? {{2{fill}}, s0[7:2]} : s0;
assign s2 = shamt[2] ? {{4{fill}}, s1[7:4]} : s1;`,
    simulationResults: ['Single-cycle zero-latency output confirmed across all 8 shift amounts.'],
    verificationApproach: 'Exhaustive sweep of shift amounts 0..7 across logical and arithmetic modes.',
    challengesAndSolutions: [
      {
        challenge: 'Keeping hardware compact when supporting both left and right shifts.',
        solution: 'Added bit-reversal pre/post stage around a unified right-shifter core.',
      },
    ],
    keyLearnings: ['Logarithmic O(log N) mux stage scaling used in CPU execution units.'],
    gallery: [
      {
        id: 'barrel-arch',
        category: 'Project Architecture',
        title: '3-Stage Logarithmic Mux Network',
        description: 'Stages for 1-bit, 2-bit, and 4-bit shift weights.',
        diagramType: 'architecture',
      },
      {
        id: 'barrel-sch',
        category: 'RTL Schematic',
        title: 'Cascaded 2:1 Multiplexer Array',
        description: '24 2:1 mux primitives arranged in 3 combinational tiers.',
        diagramType: 'schematic',
      },
      {
        id: 'barrel-wave',
        category: 'Simulation Waveform',
        title: 'Shift Amount 0–7 Sweep',
        description: 'Immediate combinational response verified in GTKWave.',
        diagramType: 'waveform',
      },
      {
        id: 'barrel-tb',
        category: 'Testbench Results',
        title: 'Logical & Arithmetic Verification',
        description: 'Sign extension validated for negative MSB patterns.',
        diagramType: 'testbench',
      },
      {
        id: 'barrel-syn',
        category: 'Synthesis Reports',
        title: 'Combinational Delay Profile',
        description: 'Shallow 3-LUT depth path.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'pwm-generator',
    title: 'Programmable PWM Generator',
    shortTitle: 'PWM Generator',
    category: 'Arithmetic & Logic',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Glitch-free synchronous Pulse Width Modulation generator with configurable period and double-buffered duty cycle register.',
    technologies: ['Verilog HDL', 'Counters', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/pwm-generator-verilog',
    repoHint: 'pwm-generator-verilog',
    overview:
      'A synchronous 8-bit PWM controller producing variable duty-cycle square waves from 0% to 100% with shadow register updates aligned to period wrap-around.',
    problemStatement:
      'Updating duty-cycle comparators mid-period can cause narrow pulse glitches or missed matches.',
    architectureSummary:
      'Free-running counter compared against a shadow-latched duty register updated only when counter resets to zero.',
    designMethodology: [
      'Added shadow duty_active register reloaded at counter == 0.',
      'Verified duty steps at 0%, 25%, 50%, 75%, and 100%.',
    ],
    rtlFilename: 'pwm_gen.v',
    rtlSnippet: `always @(posedge clk or negedge rst_n) begin
  if (!rst_n) begin
    cnt <= 8'd0; duty_latched <= 8'd0; pwm_out <= 1'b0;
  end else begin
    cnt <= (cnt == period) ? 8'd0 : cnt + 8'd1;
    if (cnt == period) duty_latched <= duty_in;
    pwm_out <= (cnt < duty_latched);
  end
end`,
    simulationResults: ['Confirmed glitch-free mid-cycle duty changes in GTKWave.'],
    verificationApproach: 'Measured high-cycle counts per period across automated duty transitions.',
    challengesAndSolutions: [
      {
        challenge: 'Runt pulses when changing duty cycle dynamically.',
        solution: 'Double-buffered duty_in into duty_latched strictly at period rollover.',
      },
    ],
    keyLearnings: ['Shadow buffering prevents transient comparator glitches in peripheral timers.'],
    gallery: [
      {
        id: 'pwm-arch',
        category: 'Project Architecture',
        title: 'Double-Buffered PWM Timer Block',
        description: 'Period counter, shadow duty latch, and synchronous output register.',
        diagramType: 'architecture',
      },
      {
        id: 'pwm-sch',
        category: 'RTL Schematic',
        title: 'Counter & Comparator Datapath',
        description: '8-bit magnitude comparator feeding registered pwm_out.',
        diagramType: 'schematic',
      },
      {
        id: 'pwm-wave',
        category: 'Simulation Waveform',
        title: '25% to 75% Duty Transition Trace',
        description: 'Clean period-aligned duty transition without pulse fragmentation.',
        diagramType: 'waveform',
      },
      {
        id: 'pwm-tb',
        category: 'Testbench Results',
        title: 'Duty Ratio Measurement Log',
        description: 'Measured pulse widths match programmed duty ticks.',
        diagramType: 'testbench',
      },
      {
        id: 'pwm-syn',
        category: 'Synthesis Reports',
        title: 'Timer Resource Summary',
        description: 'Minimal counter + comparator footprint.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'clock-divider',
    title: 'Integer & Odd Clock Divider',
    shortTitle: 'Clock Divider',
    category: 'Memory & CDC',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Parameterized even and 50%-duty-cycle odd integer clock divider using dual-edge phase combination.',
    technologies: ['Verilog HDL', 'Clocking', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/clock-divider-verilog',
    repoHint: 'clock-divider-verilog',
    overview:
      'Implements both even integer dividers and true 50% duty-cycle odd integer dividers (e.g. divide-by-3, divide-by-5) by OR-ing positive-edge and negative-edge shifted counters.',
    problemStatement:
      'Standard positive-edge counters cannot produce an exact 50% duty cycle for odd division factors.',
    architectureSummary:
      'Combines a posedge-triggered counter output and a half-cycle negedge-triggered delayed pulse via glitch-free OR logic.',
    designMethodology: [
      'Built divide-by-2N even divider and divide-by-(2N+1) dual-edge divider.',
      'Measured high and low pulse durations in simulation.',
    ],
    rtlFilename: 'odd_clk_div3.v',
    rtlSnippet: `// Divide-by-3 with 50% duty cycle
assign clk_out = pos_clk | neg_clk;`,
    simulationResults: ['Confirmed symmetric 1.5-cycle high / 1.5-cycle low waveform for divide-by-3.'],
    verificationApproach: 'Cycle period and duty-ratio checks in Verilog testbench.',
    challengesAndSolutions: [
      {
        challenge: 'Asymmetric 33%/67% duty cycle on naive divide-by-3.',
        solution: 'Combined posedge and negedge-registered pulses to restore 50% symmetry.',
      },
    ],
    keyLearnings: ['Understanding why FPGA designs prefer clock enables over derived clocks except at I/O boundaries.'],
    gallery: [
      {
        id: 'clkdiv-arch',
        category: 'Project Architecture',
        title: 'Dual-Edge Odd Clock Divider',
        description: 'Posedge counter, negedge capture stage, and OR combiner.',
        diagramType: 'architecture',
      },
      {
        id: 'clkdiv-sch',
        category: 'RTL Schematic',
        title: 'Posedge/Negedge Flip-Flop Pair',
        description: 'Symmetrical duty-cycle restoration network.',
        diagramType: 'schematic',
      },
      {
        id: 'clkdiv-wave',
        category: 'Simulation Waveform',
        title: 'Divide-by-3 50% Duty Waveform',
        description: 'Equal 1.5-input-clock high and low intervals.',
        diagramType: 'waveform',
      },
      {
        id: 'clkdiv-tb',
        category: 'Testbench Results',
        title: 'Frequency & Duty Assertion Log',
        description: 'Verified divide-by-2, 3, 4, and 5 ratios.',
        diagramType: 'testbench',
      },
      {
        id: 'clkdiv-syn',
        category: 'Synthesis Reports',
        title: 'Register & BUFG Considerations',
        description: 'Notes on global clock buffer routing in FPGA targets.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'traffic-light-controller',
    title: 'FSM Traffic Light Controller',
    shortTitle: 'Traffic Light FSM',
    category: 'Serial Interfaces',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Four-state Moore finite-state machine controlling two-way intersection signals with sensor priority and pedestrian timer.',
    technologies: ['Verilog HDL', 'Moore FSM', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/traffic-light-controller-fsm',
    repoHint: 'traffic-light-controller-fsm',
    overview:
      'Deterministic Moore FSM managing main-road and side-road Green/Yellow/Red phases with configurable timer counts and side-road vehicle sensor override.',
    problemStatement:
      'Intersection controllers must guarantee mutual exclusion (never Green on both axes simultaneously) and safe yellow transition intervals.',
    architectureSummary:
      'Clean three-block FSM (state register, next-state logic, registered output decode) paired with a down-counter timer.',
    designMethodology: [
      'Encoded states for NS_GREEN, NS_YELLOW, EW_GREEN, EW_YELLOW.',
      'Verified mutual exclusion assertions across sensor assertion patterns.',
    ],
    rtlFilename: 'traffic_fsm.v',
    rtlSnippet: `localparam S_NS_GREEN = 2'd0, S_NS_YEL = 2'd1, S_EW_GREEN = 2'd2, S_EW_YEL = 2'd3;`,
    simulationResults: ['Zero simultaneous-green violations across full cycle simulations.'],
    verificationApproach: 'Assertion checks verifying !(ns_green && ew_green) on every clock tick.',
    challengesAndSolutions: [
      {
        challenge: 'Premature state skipping when sensor toggled asynchronously.',
        solution: 'Synchronized sensor input and gated transitions on timer_done.',
      },
    ],
    keyLearnings: ['Structured 3-always-block FSM coding style for predictable synthesis.'],
    gallery: [
      {
        id: 'tlc-arch',
        category: 'Project Architecture',
        title: '4-State Intersection FSM Diagram',
        description: 'Cyclic state transitions with timer and vehicle sensor guards.',
        diagramType: 'architecture',
      },
      {
        id: 'tlc-sch',
        category: 'RTL Schematic',
        title: 'State Register & Output Decoder',
        description: 'Moore output logic guaranteeing glitch-free lamp encoding.',
        diagramType: 'schematic',
      },
      {
        id: 'tlc-wave',
        category: 'Simulation Waveform',
        title: 'Phase Sequencing Waveform',
        description: 'Green-to-Yellow-to-Red transitions timed by down-counter.',
        diagramType: 'waveform',
      },
      {
        id: 'tlc-tb',
        category: 'Testbench Results',
        title: 'Safety Invariant Verification',
        description: 'Mutual exclusion invariant maintained across 100% of test cycles.',
        diagramType: 'testbench',
      },
      {
        id: 'tlc-syn',
        category: 'Synthesis Reports',
        title: 'State Encoding Summary',
        description: 'Compact 2-bit binary / 4-bit one-hot FSM mapping.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'switch-debouncer',
    title: 'Counter-Based Switch Debouncer',
    shortTitle: 'Switch Debouncer',
    category: 'Memory & CDC',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Synchronized mechanical push-button debouncer filtering contact bounce using stability counter qualification.',
    technologies: ['Verilog HDL', 'Synchronizers', 'Icarus Verilog', 'GTKWave'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/switch-debouncer-verilog',
    repoHint: 'switch-debouncer-verilog',
    overview:
      'Filters multi-millisecond mechanical contact chatter from push-button inputs by synchronizing the raw pin and requiring N consecutive stable clock cycles before updating the clean output.',
    problemStatement:
      'Mechanical switches bounce for 5–20 ms on actuation, causing digital edge detectors to count dozens of false presses.',
    architectureSummary:
      'Two-flop synchronizer feeding an XOR change detector that resets a stability counter whenever the input fluctuates.',
    designMethodology: [
      'Parameterized STABLE_CYCLES count for simulation vs FPGA clock scaling.',
      'Generated single-cycle rising-edge pulse alongside steady debounced level.',
    ],
    rtlFilename: 'debouncer.v',
    rtlSnippet: `if (btn_sync2 != btn_clean) begin
  cnt <= cnt + 1'b1;
  if (cnt == MAX_CNT) begin btn_clean <= btn_sync2; cnt <= 0; end
end else cnt <= 0;`,
    simulationResults: ['Successfully ignored rapid simulated bounce bursts while latching clean presses.'],
    verificationApproach: 'Injected synthetic high-frequency bounce bursts before steady low/high hold.',
    challengesAndSolutions: [
      {
        challenge: 'Long simulation times when simulating 10 ms at 50 MHz.',
        solution: 'Used `parameter MAX_CNT` override in testbench to verify logic quickly.',
      },
    ],
    keyLearnings: ['Parameterized counter thresholds make hardware both FPGA-accurate and fast to simulate.'],
    gallery: [
      {
        id: 'deb-arch',
        category: 'Project Architecture',
        title: '2-FF Synchronizer & Stability Filter',
        description: 'Metastability guard followed by saturation stability counter.',
        diagramType: 'architecture',
      },
      {
        id: 'deb-sch',
        category: 'RTL Schematic',
        title: 'Change Detector & Counter Reset',
        description: 'XOR comparator clearing counter on contact chatter.',
        diagramType: 'schematic',
      },
      {
        id: 'deb-wave',
        category: 'Simulation Waveform',
        title: 'Contact Bounce Rejection Trace',
        description: 'Noisy raw_btn filtered into single clean edge pulse.',
        diagramType: 'waveform',
      },
      {
        id: 'deb-tb',
        category: 'Testbench Results',
        title: 'Bounce Stress Test',
        description: 'Zero false pulses emitted during simulated switch chatter.',
        diagramType: 'testbench',
      },
      {
        id: 'deb-syn',
        category: 'Synthesis Reports',
        title: 'Hardware Utilization',
        description: 'Small counter and 3 flip-flops per input pin.',
        diagramType: 'synthesis',
      },
    ],
  },
  {
    slug: 'single-port-ram',
    title: 'Single-Port Synchronous RAM',
    shortTitle: 'Single-Port RAM',
    category: 'Memory & CDC',
    status: 'Completed',
    featured: false,
    shortDescription:
      'Parameterized single-port synchronous SRAM module with deterministic read/write control and BRAM-friendly Verilog modeling.',
    technologies: ['Verilog HDL', 'SystemVerilog', 'Memory Modeling', 'Xilinx Vivado'],
    githubUrl: 'https://github.com/sumankishorebehera9040-png/single-port-ram-verilog',
    repoHint: 'single-port-ram-verilog',
    overview:
      'Synchronous single-port RAM module implemented in synthesizable Verilog HDL with parameterized address and data widths and deterministic read-first/write-first timing.',
    problemStatement:
      'Improperly coded memory arrays in RTL fail to infer FPGA Block RAM primitives and consume excessive distributed flip-flops.',
    architectureSummary:
      'Synchronous read/write memory array adhering to Vivado BRAM inference templates with registered output stage.',
    designMethodology: [
      'Specified DATA_WIDTH and ADDR_WIDTH parameters for flexible word/depth scaling.',
      'Structured synchronous read/write always block for clean BRAM inference.',
      'Validated sequential write-then-read operations and address boundary wrap.',
    ],
    rtlFilename: 'single_port_ram.v',
    rtlSnippet: `module single_port_ram #(
  parameter DATA_WIDTH = 8,
  parameter ADDR_WIDTH = 4
)(
  input  wire                    clk,
  input  wire                    we,
  input  wire [ADDR_WIDTH-1:0]   addr,
  input  wire [DATA_WIDTH-1:0]   din,
  output reg  [DATA_WIDTH-1:0]   dout
);
  reg [DATA_WIDTH-1:0] mem [0:(1<<ADDR_WIDTH)-1];
  always @(posedge clk) begin
    if (we) mem[addr] <= din;
    dout <= mem[addr];
  end
endmodule`,
    simulationResults: [
      'Verified sequential write and read-back across memory address ranges in Icarus Verilog and GTKWave.',
    ],
    verificationApproach: 'Directed read/write address sweep and collision checks in Verilog testbench.',
    challengesAndSolutions: [
      {
        challenge: 'Ensuring FPGA synthesis tools map the array to BRAM rather than LUT registers.',
        solution: 'Avoided asynchronous resets on the memory array and registered the read output.',
      },
    ],
    keyLearnings: ['BRAM inference constraints in Verilog/SystemVerilog synthesis flows.'],
    gallery: [
      {
        id: 'ram-arch',
        category: 'Project Architecture',
        title: 'Single-Port Synchronous RAM Block Diagram',
        description: 'Address decoder, memory bank, write-enable gate, and registered output stage.',
        diagramType: 'architecture',
      },
      {
        id: 'ram-sch',
        category: 'RTL Schematic',
        title: 'BRAM Macro & Synchronous Port Mapping',
        description: 'Single-clock synchronous read/write port configuration.',
        diagramType: 'schematic',
      },
      {
        id: 'ram-wave',
        category: 'Simulation Waveform',
        title: 'Synchronous Read/Write Timing Trace',
        description: '1-cycle registered read latency and write-enable cycle verification.',
        diagramType: 'waveform',
      },
      {
        id: 'ram-tb',
        category: 'Testbench Results',
        title: 'Address Read-Back Verification Log',
        description: 'Walking address write and read-back validation.',
        diagramType: 'testbench',
      },
      {
        id: 'ram-syn',
        category: 'Synthesis Reports',
        title: 'BRAM Inference Compatibility',
        description: 'Structured for clean Block RAM mapping without reset conflicts.',
        diagramType: 'synthesis',
      },
    ],
  },
];
