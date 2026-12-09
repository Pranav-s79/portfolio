// ============================================================
// Content for the portfolio. Plain, specific, and checkable.
// Sources: the resumes plus each project's own repository and docs.
// Numbers marked as targets or plans are not measurements; keep it that way.
// ============================================================

export const profile = {
  name: 'Pranav Senthilkumar',
  degree: 'B.S. Electrical Engineering (Honors) · Texas A&M · May 2028',
  focus: 'Silicon · AI/ML · Infrastructure',
  email: 'pranav.senthilkumar79@gmail.com',
  linkedin: 'https://linkedin.com/in/pranavsen',
  github: 'https://github.com/Pranav-s79',
}

export const shelfItems = [
  { label: 'Experience', path: '/experience' },
  { label: 'Research', path: '/research' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
]

export const sections = {
  '/experience': 'Experience',
  '/research': 'Research',
  '/projects': 'Projects',
  '/skills': 'Skills',
}

// Per-route copy for <title>, meta description, and link previews.
export const routeMeta = {
  '/': {
    title: 'Pranav Senthilkumar',
    description:
      'Electrical engineering student at Texas A&M working across silicon, AI/ML, and infrastructure.',
  },
  '/experience': {
    title: 'Experience',
    description: 'Employment, research, and student engineering organizations.',
  },
  '/research': {
    title: 'Research',
    description: 'Machine learning research at Texas A&M and a NeurIPS 2024 workshop paper.',
  },
  '/projects': {
    title: 'Projects',
    description: 'A multithreaded processor design, an RV32I core, verification tooling, and more.',
  },
  '/skills': { title: 'Skills', description: 'Hardware, embedded, robotics, and software skills, mapped by domain.' },
}

export const resumeDownloads = [
  { label: 'Hardware resume', href: 'resumes/resume-hardware.pdf' },
  { label: 'Software resume', href: 'resumes/resume-software.pdf' },
]

// ---- Research ----
export const research = [
  {
    slug: 'live-lab',
    title: 'Urban Atmospheric Modeling',
    org: 'LIVE Lab · Texas A&M',
    role: 'Undergraduate ML Researcher',
    when: '2026 —',
    period: 'Jun 2026 – Present',
    current: true,
    line: 'Downscaling atmospheric data for faster, more accurate predictions at neighborhood scale.',
    about:
      'How can coarse atmospheric data be downscaled into a model that is both faster and more accurate for specific areas? I am currently focusing on urban environments, where buildings can create sharp local changes that regional forecasts do not resolve.',
    how: [
      'Built a pipeline that combines LiDAR scans with terrain and building geometry',
      'Currently using Fourier neural operators to learn the local structure in urban atmospheric data',
      'Used a residual correction model to recover atmospheric fields at four times the input resolution',
      'Reduced inference time from about three minutes to under one second',
    ],
    metrics: [
      { value: '50%', label: 'less near-ground error' },
      { value: '<1 s', label: 'per prediction, down from ~3 min' },
      { value: '+59.9%', label: '4× super-resolution over interpolation' },
    ],
    tech: ['Python', 'XGBoost', 'Fourier neural operators', 'LiDAR'],
    link: null,
  },
  {
    slug: 'algoverse',
    title: 'Moral ambiguity in LLMs',
    org: 'Algoverse AI Research',
    role: 'Student Researcher',
    when: '2024',
    period: 'Jun – Oct 2024',
    current: false,
    line: 'We calibrated open models to better reflect the spectrum of human ethics.',
    about:
      'People often disagree on morally ambiguous questions, while language models tend to return one confident answer. We calibrated open models against human response data and measured how closely their answers reflected the full distribution of those responses.',
    how: [
      'Fine-tuned three open models with parameter-efficient training',
      'Compared each model with human responses and GPT-4o',
      'Published the results at the NeurIPS 2024 SoLaR workshop',
    ],
    metrics: [
      { value: '7B', label: 'open model, matched GPT-4o' },
      { value: '31%', label: 'less error vs. human responses' },
      { value: 'NeurIPS', label: '2024 SoLaR workshop paper' },
    ],
    tech: ['PyTorch', 'Parameter-efficient fine-tuning'],
    link: 'https://arxiv.org/abs/2410.07826',
    linkLabel: 'arXiv:2410.07826',
  },
]

export const publications = [
  {
    authors: 'Pranav Senthilkumar, et al.',
    title:
      'Fine-Tuning Language Models for Ethical Ambiguity: A Comparative Study of Alignment with Human Responses',
    venue: 'NeurIPS 2024 SoLaR Workshop',
    year: '2024',
    link: 'https://arxiv.org/abs/2410.07826',
    linkLabel: 'arXiv:2410.07826',
  },
]

// ---- Projects ----
// status: 'complete' | 'in-progress' | 'design' (designed, not built yet)
// featured: position in the featured set (1-6); everything else is "additional".
// architecture: true adds a /projects/<slug>/architecture explorer page.
export const STATUS_LABEL = {
  complete: 'Complete',
  'in-progress': 'In progress',
  design: 'Design stage',
}

export const projects = [
  // ------------------------------------------------------------ featured
  // caseStudy: inspiration (1–2 sentences), how (1–2 sentences), decisions
  // (one short line each), now, next. evidence is optional: only where real
  // output shows the thing working.
  {
    slug: 'nexus',
    featured: 1,
    title: 'NEXUS Multithreaded Processor',
    short: 'NEXUS',
    theme: 'hardware',
    when: 'Dec 2026 – Present',
    status: 'design',
    statusNote: 'V1 architecture defined',
    role: null,
    oneLine: 'An 8-thread RV32I processor that packs small operations together so they can share 32-bit ALUs.',
    stack: ['RV32I', 'Artix-7 FPGA', 'Basys 3', 'Python'],
    facts: [
      { value: '8', label: 'hardware threads' },
      { value: '2 × 32-bit', label: 'lanes of 8-bit slices' },
      { value: '8–32 bit', label: 'width, chosen per instruction' },
    ],
    repo: null,
    demo: null,
    diagram: 'nexus',
    architecture: true,
    caseStudy: {
      inspiration:
        'Exploring where CPU and GPU architecture meet: CPU-style threads, GPU-style packed math, and the pipeline that balances the two.',
      how: 'Hardware checks how many bits each operand really needs, then packs several narrow operations into two 32-bit lanes built from 8-bit slices.',
      decisions: [
        { title: 'Split lanes, not fixed ALUs', body: 'One lane runs a 32-bit op or up to four 8-bit ones.' },
        { title: 'Width from real values', body: 'No compiler hints, and nothing is silently truncated.' },
        { title: 'Simple per-thread order', body: 'Easy to verify. Throughput comes from many threads.' },
      ],
      now: 'Architecture defined. Nothing benchmarked yet.',
      next: ['Build and verify V1', 'Synthesize for the Artix-7', 'Benchmark against a scalar core'],
    },
  },
  {
    slug: 'riscv-processor',
    featured: 2,
    title: 'RV32I RISC-V Processor',
    short: 'RV32I',
    theme: 'hardware',
    when: 'Sep 2026 – Present',
    status: 'in-progress',
    statusNote: 'Single-cycle core verified · pipeline next',
    role: 'Solo project',
    oneLine: 'A 32-bit RISC-V core in SystemVerilog, going from a verified single-cycle design to a pipelined FPGA build.',
    stack: ['SystemVerilog', 'Icarus Verilog', 'Vivado', 'Python'],
    facts: [
      { value: '11 / 11', label: 'programs match the reference model' },
      { value: '≈36,000', label: 'self-checking test checks' },
      { value: '≈58 MHz', label: 'estimated Fmax, single-cycle' },
    ],
    repo: null,
    demo: null,
    diagram: 'rv32i',
    caseStudy: {
      inspiration: 'I wanted to understand a CPU from the ground up, so I am building one: correct first, then fast.',
      how: 'Phase 1 runs each instruction in one clock and is checked against a Python reference model. The pipeline builds on that baseline.',
      decisions: [
        { title: 'Single-cycle first', body: 'A known-good baseline for every later phase.' },
        { title: 'Branches skip the ALU', body: 'A separate adder shortens the branch path.' },
        { title: 'Traps just halt', body: 'Enough for verification. Full CSRs can come later.' },
      ],
      now: 'Phase 1 passes in simulation. Not on the board yet.',
      next: ['5-stage pipeline', 'Hazard detection and forwarding', 'Board bring-up'],
    },
  },
  {
    slug: 'crosslayer',
    featured: 3,
    title: 'CrossLayer',
    short: 'CrossLayer',
    theme: 'software',
    when: 'Nov 2026 – Present',
    status: 'in-progress',
    statusNote: 'Phase 3 of 15',
    role: 'Solo project',
    oneLine: 'Checks timing, ordering, and data-loss contracts between hardware and software, using evidence from real runs.',
    stack: ['Python', 'Icarus Verilog', 'PicoRV32'],
    facts: [
      { value: '6', label: 'contract rule kinds' },
      { value: '7', label: 'faults injected into real RTL' },
      { value: '6.6 s → 0.21 s', label: '80k-event check, after a fix' },
    ],
    repo: 'https://github.com/Pranav-s79/Cross-Layer-Systems-Test-Platform',
    demo: null,
    diagram: 'crosslayer',
    caseStudy: {
      inspiration: 'Hardware and software can each pass their own tests and still break each other. I wanted to test the boundary itself.',
      how: 'Adapters turn logs from real runs into events. A contract engine checks them against YAML rules and links every verdict to its evidence.',
      decisions: [
        { title: 'No evidence, no pass', body: 'A truncated log can never pass.' },
        { title: 'The core knows no targets', body: 'New targets plug in as adapters.' },
        { title: 'Real RTL', body: 'Tested on an unmodified PicoRV32 core.' },
      ],
      now: 'Phases 1–3 of 15 done.',
      next: ['5G RAN and core logs', 'Hardware-in-the-loop', 'Fault localization'],
      evidence: {
        output: {
          label: 'crosslayer suite experiments/reference/suite.yaml',
          lines: [
            'suite     reference (6 experiments)',
            '  MET      baseline                 expect PASS         got PASS',
            '  MET      silent_drop              expect FAIL         got FAIL',
            '  MET      slow_consumer            expect FAIL         got FAIL',
            '  MET      corrupt_checksum         expect FAIL         got FAIL',
            '  MET      duplicate_completion     expect FAIL         got FAIL',
            '  MET      reorder                  expect FAIL         got FAIL',
            'result    PASSED',
          ],
        },
      },
    },
  },
  {
    slug: 'regdrift',
    featured: 4,
    title: 'Regdrift',
    short: 'Regdrift',
    theme: 'software',
    when: 'Jun – Jul 2026',
    status: 'complete',
    statusNote: 'Public alpha on PyPI',
    role: 'Solo project',
    oneLine: 'Compares two register maps in CI and flags changes that would break existing firmware.',
    stack: ['Python', 'CMSIS-SVD', 'GitHub Actions'],
    facts: [
      { value: '22', label: 'classes of breaking change' },
      { value: '330', label: 'automated tests' },
      { value: '15', label: 'MCU definitions, 5 vendors' },
    ],
    repo: 'https://github.com/Pranav-s79/regdrift',
    demo: 'https://pypi.org/project/regdrift/',
    demoLabel: 'PyPI',
    diagram: 'regdrift',
    caseStudy: {
      inspiration:
        'A register can move and the driver still compiles, but every write lands at the wrong address. I wanted CI to catch that before firmware does.',
      how: 'It matches every peripheral, register, and field across two revisions and fails the merge on breaking changes.',
      decisions: [
        { title: 'Careful with renames', body: 'Only exact structural matches count.' },
        { title: 'Rules with IDs', body: 'Every verdict traces to one of 22 rules.' },
        { title: 'Allow by path', body: 'Intentional breaks are approved one register at a time.' },
      ],
      now: 'Public alpha on PyPI and as a GitHub Action.',
      next: [],
      evidence: {
        output: {
          label: 'regdrift check demo/chip_v1.svd demo/chip_v2.svd',
          lines: [
            'BREAKING (4)',
            '  RD015  interrupt ACCEL.ACCEL_DONE renumbered 17 -> 18',
            '  RD005  field ACCEL.CTRL.ENABLE renamed (was EN; exact structural match)',
            '  RD001  register ACCEL.STATUS address moved 0x8 -> 0xC',
            '  RD017  field ACCEL.STATUS.DONE write semantics changed oneToClear -> oneToSet',
            '',
            '4 breaking, 1 warning, 1 safe, 0 allowed',
          ],
        },
      },
    },
  },
  {
    slug: 'haptic-portal',
    featured: 5,
    title: 'Haptic Portal',
    short: 'Haptic Portal',
    theme: 'software',
    when: 'Jan – May 2026',
    status: 'complete',
    statusNote: 'Won Best Pitch',
    role: 'Five-person team',
    oneLine: 'Turns hand-depth data from a stereo camera into a 5×5 grid of vibration, updated 30 times a second.',
    stack: ['Python', 'OAK-D', 'MediaPipe', 'MicroPython'],
    facts: [
      { value: '30 Hz', label: 'feedback updates' },
      { value: '25', label: 'vibration zones (5×5)' },
      { value: '$250', label: 'Best Pitch' },
    ],
    awards: ['Best Pitch ($250)', 'Best Presentation, Aggies Create 2025 and 2026'],
    mediaGallery: [
      { src: 'project-media/haptic-portal/prototype.webp', label: 'Physical prototype', w: 1350, h: 664 },
      { src: 'project-media/haptic-portal/cad.webp', label: 'CAD assembly', w: 640, h: 480 },
      { src: 'project-media/haptic-portal/pipeline.webp', label: 'Depth pipeline', fit: 'contain', w: 1400, h: 644 },
    ],
    repo: 'https://github.com/ashwanthD83/HapticPortal',
    demo: 'https://lilmandi.github.io/Haptic-Portal/',
    demoLabel: 'Project site',
    diagram: null,
    caseStudy: {
      inspiration: 'Video calls carry sight and sound but no touch. We wanted to feel the shape of a hand from across the room.',
      how: 'A stereo camera tracks the hand, crops the depth around it into a 5×5 grid, and streams it to a wearable motor array.',
      decisions: [
        { title: 'MediaPipe over YOLO', body: 'Landmarks crop depth tighter than a bounding box.' },
        { title: 'A 25-zone grid', body: 'Small enough to send every frame, one motor per zone.' },
        { title: 'Filter first', body: 'A little latency in exchange for no jitter.' },
      ],
      now: 'Built and demoed in spring 2026.',
      next: [],
    },
  },
  {
    slug: 'mcu-datalogger',
    // Hidden for now: kept here so it can come back by deleting `hidden`.
    hidden: true,
    featured: 6,
    title: 'MCU Data Logger PCB',
    short: 'Data Logger',
    theme: 'hardware',
    when: 'Jan 2026',
    status: 'design',
    statusNote: 'Schematic done · layout next',
    role: 'Solo project',
    oneLine: 'A standalone ATmega328P data logger with a battery-backed clock and 256 KB of I²C EEPROM.',
    stack: ['KiCad 9', 'ATmega328P', 'I²C'],
    facts: [
      { value: '256 KB', label: 'EEPROM across two 24LC1025s' },
      { value: '2', label: 'crystals: 16 MHz MCU, 32.768 kHz RTC' },
    ],
    repo: 'https://github.com/Pranav-s79/MCU_Datalogger',
    demo: null,
    diagram: 'datalogger',
    caseStudy: {
      inspiration: 'A logger that collects sensor data for days with no computer attached, and keeps accurate time through a power loss.',
      how: 'An ATmega328P, a battery-backed DS1337 clock, and two 128 KB EEPROMs share one I²C bus.',
      decisions: [
        { title: 'EEPROM over SD', body: 'One shared I²C bus keeps the design simple.' },
        { title: 'Battery-backed clock', body: 'Timestamps survive a power loss.' },
        { title: 'ISP header', body: 'No USB bridge or bootloader needed.' },
      ],
      now: 'Schematic complete. Layout not started.',
      next: ['Two-layer layout', 'Fab and bring-up'],
    },
  },
  {
    slug: 'polite-accelerator',
    // Hidden for now: kept here so it can come back by deleting `hidden`.
    hidden: true,
    featured: 7,
    title: 'POLITE AI Inference Accelerator',
    short: 'POLITE',
    theme: 'hardware',
    when: 'Aug 2026 – Present',
    status: 'in-progress',
    statusNote: 'Architecture defined; RTL and verification in progress',
    role: 'Student chip-design team',
    oneLine: 'A compact INT8 matrix-multiply accelerator for the open SkyWater 130 nm process.',
    stack: ['Verilog', 'SKY130', 'OpenLane'],
    facts: [
      { value: '4×4', label: 'weight-stationary PE array' },
      { value: 'INT8 → INT32', label: 'signed multiply, 32-bit accumulate' },
      { value: '16', label: 'MACs per cycle at peak' },
    ],
    repo: null,
    demo: null,
    diagram: 'polite',
    caseStudy: {
      inspiration: 'Inference is mostly matrix multiplication, and an open 130 nm shuttle has little room to spare. Spend the area on MACs.',
      how: 'Weights stay in a 4×4 array of processing elements while activations stream through. Finished sums drain down and back to the host.',
      decisions: [
        { title: 'Weight-stationary', body: 'Cuts weight traffic over a narrow interface.' },
        { title: 'Shift-register drain', body: 'Short local wires instead of a wide mux.' },
        { title: '32-bit accumulators', body: 'Sums stay exact across a full tile.' },
      ],
      now: 'Architecture and block interfaces defined.',
      next: ['RTL against the golden model', 'Synthesis and place-and-route'],
    },
  },

  // ------------------------------------------------------------ additional
  {
    slug: 'riscv-alu',
    title: 'RV32I ALU',
    theme: 'hardware',
    when: 'Jun 2026',
    status: 'complete',
    oneLine: 'I built and verified the arithmetic and branch logic for an RV32I processor in Verilog.',
    overview:
      'The design implements a 32-bit arithmetic logic unit and branch comparator for RV32I. Directed and randomized tests compare the Verilog output with a Python reference model.',
    result: { value: '10', label: 'operations supported' },
    stack: ['Verilog', 'Python'],
    repo: 'https://github.com/Pranav-s79/RISCV-ALU',
    demo: null,
  },
  {
    slug: 'logic-gate-simulator',
    title: 'Digital Logic Gate Simulator',
    theme: 'hardware',
    when: 'Dec 2025',
    status: 'complete',
    oneLine: 'I wrote a C++ simulator for basic logic gates, including propagation delays and signal waveforms.',
    overview:
      'The simulator models six gate types with a separate delay for each gate. It plots the input and output signals over time so propagation behavior is visible.',
    result: { value: '6', label: 'gate types' },
    stack: ['C++'],
    repo: null,
    demo: null,
  },
  {
    slug: 'gimbal-stabilizer',
    title: '2-Axis Gimbal',
    theme: 'software',
    when: 'May 2026 – Present',
    status: 'in-progress',
    oneLine: 'I am building a two-axis camera mount that uses IMU feedback to hold itself level.',
    overview:
      'The controller reads orientation from an IMU and drives two servos to stabilize the platform. I am adding camera-based object tracking next.',
    result: { value: '20%', label: 'less heading error' },
    stack: ['C++', 'Arduino'],
    repo: 'https://github.com/Pranav-s79/Gimbal',
    demo: null,
  },
  {
    slug: 'thermguard',
    title: 'ThermGuard',
    theme: 'software',
    when: 'May – Jun 2026',
    status: 'complete',
    oneLine: 'ThermGuard predicts per-core temperature limits and uses them when scheduling work.',
    overview:
      'A machine-learning model predicts a safe temperature limit for each processor core, and the scheduler assigns work within those limits. A calibration step keeps the limits reliable.',
    result: { value: '95%', label: 'safety limits held (target: 90%)' },
    stack: ['Python', 'PyTorch'],
    repo: 'https://github.com/Pranav-s79/ThermGuard',
    demo: null,
  },
  {
    slug: 'tadori',
    title: 'Tadori',
    theme: 'software',
    when: '2026 – Present',
    status: 'in-progress',
    oneLine: 'Tadori indexes an unfamiliar codebase into an interactive graph of its files, functions, and tests.',
    overview:
      'The index can be explored visually or queried by an AI coding agent. Re-indexing 250,000 lines takes 1.3 seconds.',
    result: { value: '1.3 s', label: 'to re-index 250K lines' },
    stack: ['TypeScript', 'Node.js'],
    repo: 'https://github.com/Pranav-s79/Tadori',
    demo: null,
  },
  {
    slug: 'pushup-analyzer',
    title: 'Push-up Form Analyzer',
    theme: 'software',
    when: '2025',
    status: 'complete',
    oneLine: 'I built a webcam app that counts push-ups and flags depth or alignment problems in real time.',
    overview:
      'The app tracks body position from a webcam and measures joint angles. It uses those measurements to count repetitions and report form problems as they happen.',
    result: null,
    stack: ['Python', 'MediaPipe'],
    repo: 'https://github.com/Pranav-s79/Pushup_Form_Checker',
    demo: null,
  },
]

const visible = projects.filter((p) => !p.hidden)
export const featuredProjects = visible.filter((p) => p.featured).sort((a, b) => a.featured - b.featured)
export const additionalProjects = visible.filter((p) => !p.featured)
export const projectBySlug = (slug) => featuredProjects.find((p) => p.slug === slug) || null
export const architectureMeta = (p) => ({
  title: `${p.short} architecture`,
  description: `Interactive microarchitecture explorer for ${p.short}: every block of the datapath, and how the lanes pack.`,
})

// ---- Skills graph ----
export const skillDomains = ['Hardware', 'Embedded', 'Robotics', 'Software / ML']

export const skillLevels = [
  { id: 'applied', label: 'Applied', note: 'Used in projects or research' },
  { id: 'learning', label: 'Learning', note: 'Building depth now' },
]

export const skillNodes = [
  { id: 'systemverilog', label: 'SystemVerilog', domain: 'Hardware', level: 'applied' },
  { id: 'verilog', label: 'Verilog', domain: 'Hardware', level: 'applied' },
  { id: 'arch', label: 'Computer architecture', domain: 'Hardware', level: 'applied' },
  { id: 'fpga', label: 'FPGA / Vivado', domain: 'Hardware', level: 'learning' },
  { id: 'kicad', label: 'KiCad', domain: 'Hardware', level: 'learning' },
  { id: 'cpp', label: 'C++', domain: 'Embedded', level: 'applied' },
  { id: 'esp32', label: 'ESP32', domain: 'Embedded', level: 'applied' },
  { id: 'rpi', label: 'Raspberry Pi', domain: 'Embedded', level: 'applied' },
  { id: 'arduino', label: 'Arduino', domain: 'Embedded', level: 'applied' },
  { id: 'linux', label: 'Linux', domain: 'Embedded', level: 'applied' },
  { id: 'ros2', label: 'ROS 2', domain: 'Robotics', level: 'learning' },
  { id: 'control', label: 'Control systems', domain: 'Robotics', level: 'applied' },
  { id: 'fusion', label: 'Sensor fusion', domain: 'Robotics', level: 'applied' },
  { id: 'vision', label: 'Computer vision', domain: 'Robotics', level: 'applied' },
  { id: 'python', label: 'Python', domain: 'Software / ML', level: 'applied' },
  { id: 'pytorch', label: 'PyTorch', domain: 'Software / ML', level: 'applied' },
  { id: 'onnx', label: 'ONNX Runtime', domain: 'Software / ML', level: 'applied' },
  { id: 'javascript', label: 'JavaScript', domain: 'Software / ML', level: 'applied' },
  { id: 'aws', label: 'AWS', domain: 'Software / ML', level: 'applied' },
]

export const skillEdges = [
  ['systemverilog', 'verilog'],
  ['verilog', 'arch'],
  ['systemverilog', 'fpga'],
  ['arch', 'fpga'],
  ['kicad', 'esp32'],
  ['cpp', 'esp32'],
  ['cpp', 'arduino'],
  ['esp32', 'rpi'],
  ['rpi', 'linux'],
  ['linux', 'python'],
  ['arduino', 'control'],
  ['control', 'fusion'],
  ['fusion', 'vision'],
  ['ros2', 'control'],
  ['ros2', 'cpp'],
  ['vision', 'python'],
  ['vision', 'onnx'],
  ['python', 'pytorch'],
  ['pytorch', 'onnx'],
  ['javascript', 'aws'],
  ['python', 'aws'],
]

// ---- Experience ----
// category: 'professional' | 'leadership'. One short sentence per role.
// positions: several roles at one org (shown grouped, LinkedIn style).
export const experience = [
  {
    id: 'aggies-create-consultancy',
    role: 'Consultancy Team Member',
    org: 'Aggies Create',
    client: 'Shallow Sports Boats',
    when: 'Sep 2026 – Present',
    where: 'College Station, TX',
    current: true,
    category: 'professional',
    summary: 'Building an autonomous survey vessel.',
  },
  {
    id: 'nietzsche-labs',
    role: 'Robotics Software Engineering Intern',
    org: 'Nietzsche Labs',
    when: 'Aug – Sep 2026',
    where: 'Remote',
    current: false,
    category: 'professional',
    summary: 'Built robot OS provisioning, from desktop app to cloud.',
  },
  {
    id: 'icode',
    role: 'Coding Instructor',
    org: 'iCode',
    when: 'Mar – Jul 2025',
    where: null,
    current: false,
    category: 'professional',
    summary: 'Taught K–12 students to code.',
  },
  {
    id: 'rev-silicon',
    org: 'Rev Silicon',
    where: 'College Station, TX',
    current: true,
    category: 'leadership',
    highlight: true,
    // several roles at one org, shown grouped like LinkedIn
    positions: [
      {
        title: 'Architecture',
        when: 'Aug 2026 – Present',
        summary: 'Contributed to POLITE, an AI accelerator. Submitted for tapeout.',
        note: 'More projects incoming.',
      },
      { title: 'Treasurer', when: 'Aug 2026 – Present' },
    ],
  },
  {
    id: 'aggies-create-webmaster',
    role: 'Webmaster',
    org: 'Aggies Create',
    when: '2025 – Present',
    where: 'College Station, TX',
    current: true,
    category: 'leadership',
    summary: 'Running the Aggies Create website.',
  },
]
