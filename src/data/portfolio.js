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
    description: 'A multithreaded processor on an FPGA, an RV32I core, verification tooling, and more.',
  },
  '/skills': { title: 'Skills', description: 'Hardware, embedded, robotics, and software skills, mapped by domain.' },
}

export const resumeDownloads = [
  { label: 'Hardware resume', href: 'resumes/resume-hardware.pdf' },
  { label: 'Software resume', href: 'resumes/resume-software.pdf' },
]

// ---- Research ----
// about: two or three plain sentences. metrics: three results.
export const research = [
  {
    slug: 'live-lab',
    title: 'Urban Atmospheric Modeling',
    org: 'LIVE Lab, Texas A&M',
    role: 'Undergraduate ML Researcher',
    period: 'Jun 2026 – Present',
    current: true,
    about:
      'Wind changes from one street to the next, but forecasts tend to give one answer for the whole area. Training Fourier neural operators to turn regional wind forecasts into higher-resolution, street-level ones.',
    metrics: [
      { value: '50%', label: 'less near-ground error' },
      { value: '<1 s', label: 'per prediction, down from ~3 min' },
      { value: '+59.9%', label: 'better 4× detail than interpolation' },
    ],
  },
  {
    slug: 'algoverse',
    title: 'Moral Ambiguity in LLMs',
    org: 'Algoverse AI Research',
    role: 'Student Researcher',
    period: 'Jun – Oct 2024',
    current: false,
    about:
      'People disagree on moral questions, but language models tend to give one confident answer. We fine-tuned open models to better match the full range of human responses.',
    metrics: [
      { value: '31%', label: 'less error vs. human responses' },
      { value: '7B', label: 'open model, matched GPT-4o' },
      { value: '3', label: 'open models fine-tuned' },
    ],
    paper: {
      title:
        'Fine-Tuning Language Models for Ethical Ambiguity: A Comparative Study of Alignment with Human Responses',
      venue: 'NeurIPS 2024 SoLaR Workshop',
      link: 'https://arxiv.org/abs/2410.07826',
    },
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
  // tagline: the project list, five words at most.
  // oneLine: what it is, one line. caseStudy: question (one line),
  // how (1–2 sentences), now, next. evidence is optional: only where real
  // output shows the thing working.
  {
    slug: 'nexus',
    featured: 1,
    title: 'NEXUS Multithreaded Processor',
    short: 'NEXUS',
    theme: 'hardware',
    when: 'Dec 2026 – Present',
    status: 'in-progress',
    statusNote: 'Reading handwritten digits on the FPGA',
    role: null,
    tagline: 'Eight threads, one multiply unit',
    oneLine: 'An eight-thread RISC-V processor that reads handwritten digits.',
    stack: ['SystemVerilog', 'Vivado', 'Verilator', 'Python'],
    facts: [
      { value: '17×', label: 'fewer cycles on dot products' },
      { value: '8', label: 'hardware threads' },
      { value: '24%', label: 'of a small FPGA (Basys 3)' },
    ],
    repo: 'https://github.com/Pranav-s79/Nexus',
    demo: null,
    diagram: 'nexus',
    architecture: true,
    // Source: Nexus docs/INTEGRATION.md. 14,218 -> 837 cycles at 12.5 MHz, three
    // identical board runs; 4,921 of 20,800 LUTs.
    caseStudy: {
      question: 'Where could dynamic hardware beat fixed hardware?',
      how: 'Eight threads share two instruction paths, so one can wait while the others work. The multiply unit handles four numbers at a time.',
      // Board runs, Nexus history at 023ab62, docs/experiments/MAC_ABLATION.md: 32
      // small multiplies 34 -> 10 cycles, 32 big ones 34 -> 34; 32 mixed ones at
      // 200 million/s (62.5 MHz, four fixed) against 100 million/s (75 MHz, hybrid).
      learned: [
        ['Dynamic hardware only wins on small numbers.', 'It took 10 cycles instead of 34 on small ones, and saved nothing on big ones.'],
        ['Throughput matters more than clock speed.', 'On the same work, one multiplier design at 62.5 MHz did twice as much per second as another at 75 MHz.'],
        ['Fixing one bottleneck exposes the next.', 'Dot products got 17× faster, but a whole digit only 3.7×, because loading data now takes most of the time.'],
      ],
      // Board runs: 961 of 1,000 images; mean 8,455 cycles at 12.5 MHz, 31,425
      // without the multiply unit; 4,921 of 20,800 LUTs.
      metrics: [
        { label: 'Digits read correctly', value: '96.1%' },
        { label: 'Time per digit', value: '0.68 ms' },
        { label: 'Fewer cycles per digit than the CPU alone', value: '3.7×' },
        { label: 'LUTs', value: '4,921' },
      ],
      next: ['Give the multiply unit its own path to memory', 'Run at a faster clock'],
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
    role: 'Two-person project',
    tagline: 'A RISC-V CPU from scratch',
    oneLine: 'A RISC-V processor built from scratch and checked against a reference model.',
    stack: ['SystemVerilog', 'Icarus Verilog', 'Vivado', 'Python'],
    facts: [
      { value: '11 / 11', label: 'programs match the reference' },
      { value: '≈36,000', label: 'automated checks' },
      { value: '≈58 MHz', label: 'estimated top speed' },
    ],
    repo: 'https://github.com/Pranav-s79/RV32I_CPU',
    demo: null,
    diagram: 'rv32i',
    caseStudy: {
      question: 'What does it take to build a processor you can trust?',
      how: 'The first version runs one instruction per clock, and a Python model checks its work. The faster pipeline builds on that.',
      now: 'The first version passes in simulation. It is not on a board yet.',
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
    statusNote: '6 of 15 phases done',
    role: 'Solo project',
    tagline: 'Finds bugs between layers',
    oneLine: 'A tool that finds bugs between hardware and software.',
    stack: ['Python', 'Icarus Verilog', 'PicoRV32'],
    facts: [
      { value: '36 / 36', label: 'test faults traced to the top 3 suspects' },
      { value: '3', label: 'RISC-V cores tested, unmodified' },
      { value: '7', label: 'kinds of contract rules' },
    ],
    repo: 'https://github.com/Pranav-s79/Cross-Layer-Systems-Test-Platform',
    demo: null,
    diagram: 'crosslayer',
    caseStudy: {
      question: 'Can we test the gap between hardware and software, not just each side?',
      how: 'It turns logs from real runs into events, checks them against simple rules, and shows the evidence behind every verdict.',
      now: 'It works on RISC-V cores and on synthetic 5G logs.',
      next: ['Live 5G virtual radio', 'Firmware and hardware-in-the-loop'],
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
    tagline: 'Stops firmware-breaking register changes',
    oneLine: 'A merge check that stops chip register changes from breaking firmware.',
    stack: ['Python', 'CMSIS-SVD', 'GitHub Actions'],
    facts: [
      { value: '22', label: 'change rules, 15 breaking' },
      { value: '330', label: 'automated tests' },
      { value: '15', label: 'MCU definitions, 5 vendors' },
    ],
    repo: 'https://github.com/Pranav-s79/regdrift',
    demo: 'https://pypi.org/project/regdrift/',
    demoLabel: 'PyPI',
    diagram: 'regdrift',
    caseStudy: {
      question: 'Can a build catch a register change before the firmware breaks?',
      how: 'It matches every peripheral, register, and field across two revisions and fails the merge on breaking changes.',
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
    tagline: 'Touch, through a camera',
    oneLine: 'A grid of motors that lets you feel a hand on camera.',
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
      question: 'Can you feel someone’s hand through a camera?',
      how: 'A depth camera tracks the hand, shrinks its shape to a 5×5 grid, and sends that to 25 motors.',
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
      question: 'Can a logger run for days alone and keep time through a power loss?',
      how: 'An ATmega328P, a battery-backed DS1337 clock, and two 128 KB EEPROMs share one I²C bus.',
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
      question: 'How much matrix math fits on a small 130 nm chip?',
      how: 'Weights stay in a 4×4 array of processing elements while activations stream through. Finished sums drain down and back to the host.',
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
    tagline: 'Verified RISC-V arithmetic',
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
    tagline: 'Logic gates with real delays',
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
    tagline: 'A self-leveling camera mount',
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
    tagline: 'Heat-aware chip scheduling',
    overview:
      'A machine-learning model predicts a safe temperature limit for each processor core, and the scheduler assigns work within those limits. A calibration step keeps the limits reliable.',
    result: { value: '95%', label: 'of predictions held (target 90%)' },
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
    tagline: 'Codebases as interactive graphs',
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
    tagline: 'Push-up form from a webcam',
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
  description: `Interactive block diagram of ${p.short}: what each part does and what it costs.`,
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
// category: 'professional' | 'leadership'. One or two short sentences per role.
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
    summary: 'Shallow water is slow to survey by hand. We are building a boat that does it on its own.',
  },
  {
    id: 'nietzsche-labs',
    role: 'Robotics Software Engineering Intern',
    org: 'Nietzsche Labs',
    when: 'Aug – Sep 2026',
    where: 'Remote',
    current: false,
    category: 'professional',
    summary: 'Wrote software that makes robot fleets accessible through one interface.',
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
      },
      { title: 'Treasurer', when: 'Aug 2026 – Present', summary: 'Managing the budget for a first chip.' },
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
