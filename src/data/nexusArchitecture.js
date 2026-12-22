// ============================================================
// NEXUS block diagram (/projects/nexus/architecture), ported from
// docs/architecture.html in the Nexus repo. Same layout, site colors.
// ============================================================

// id: [name, what it does, one design fact]
export const blocks = {
  uart: ['UART', 'Loads programs and data from a laptop and reads results back.', '115200 baud, 18-byte messages with a checksum.'],
  imem: ['Instruction RAM', 'Holds the program for all eight threads.', '4 KiB with two read ports, one per fetch path.'],
  picker: ['Thread pickers', 'Each picks a ready thread every cycle, so one waiting thread does not stall the rest.', 'Two pickers, four threads each.'],
  decode: ['Decoders', 'Turn each instruction into an operation, its operands, and any branch target.', 'Two decoders, so at most two instructions start per cycle.'],
  registers: ['Register banks', 'Every thread has its own 32 registers.', 'Eight banks, each with two reads and one write per cycle.'],
  operations: ['Operations + operands', 'Decoded work heads to the adders or to memory.', 'Two paths, matching the two decoders.'],
  threads: ['Thread state', 'Tracks each thread’s program counter and whether it is busy or has faulted.', 'One instruction in flight per thread keeps ordering simple.'],
  lsu: ['Load / store', 'Moves data between registers, data RAM, and the MAC unit.', 'One shared path. It is now the bottleneck.'],
  mac: ['MAC unit', 'Does four multiply-accumulates per step. RV32I has no multiply instruction.', '17× fewer cycles on dot products for 1,376 more LUTs.'],
  dmem: ['Data RAM', 'Holds arrays and results, shared by every thread.', '16 KiB, one port.'],
  width: ['Width detector', 'Finds the smallest size that safely holds both operands.', '8, 16, 24, or 32 bits. Nothing is silently truncated.'],
  queue: ['Issue queue', 'Holds operations until an adder has room.', 'Two entries. Four entries needed 2.3× the LUTs.'],
  allocator: ['Dynamic allocator', 'Places the oldest operation first, in the fullest lane that still fits it.', 'A synthesis bug here passed simulation but broke addition on the chip.'],
  lanes: ['Partitionable lanes', 'Each 32-bit adder can split into independent 8-bit slices.', 'Packing one adder costs 378 LUTs. A second plain adder costs 86.'],
  shifter: ['Shifter', 'Handles every shift, so the lanes do not have to.', 'One 32-bit shifter shared by all threads.'],
  results: ['Result queue', 'Returns each 32-bit result to the thread that asked for it.', 'Two entries, tagged by thread and destination.'],
  buffer: ['Buffers', 'Hold a batch of commands and results so UART speed does not affect timing.', '16 commands in, 16 results out.'],
  macSchedule: ['MAC scheduler', 'Issues up to four operations per cycle, in order.', 'Stops early when two operations need the same running total.'],
  tiles: ['MAC tiles', 'Four small multipliers that work alone or join into one 8×8 multiply.', '3.4× faster than one fixed 8×8 on small numbers. Four fixed 8×8s still win.'],
  accumulators: ['Accumulator bank', 'Stores the running totals.', '32 totals of 32 bits each.'],
}

// [x, y, w, h, tone, title, note]
export const groups = [
  [28, 162, 624, 318, 'gold', '01  CPU frontend'],
  [680, 162, 292, 318, 'purple', '02  Memory and control'],
  [28, 500, 624, 548, 'blue', '03  Integer backend'],
  [684, 508, 300, 624, 'green', '04  MAC lab', 'Separate test image'],
]

// [block id, x, y, w, h, tone, title, detail]
export const nodes = [
  ['uart', 440, 100, 190, 40, '', 'UART'],
  ['imem', 44, 204, 256, 58, 'gold', 'Instruction RAM', '4 KiB · 2 read ports'],
  ['picker', 372, 204, 256, 58, 'gold', '2 thread pickers', '4 threads each · 8 total'],
  ['decode', 44, 292, 256, 58, 'gold', '2 RV32I decoders', 'address + branch adders'],
  ['registers', 372, 292, 256, 58, 'gold', '8 register banks', 'each 2 reads · 1 write'],
  ['operations', 160, 390, 360, 46, 'gold', 'Operations + operands (2 paths)'],
  ['threads', 696, 204, 260, 58, 'purple', 'Thread state', 'PC · busy · fault'],
  ['lsu', 696, 292, 260, 58, 'purple', 'Load / store', 'one shared path'],
  ['mac', 696, 380, 124, 58, 'green', 'MAC', '4 × (8 × 8 bit)'],
  ['dmem', 832, 380, 124, 58, 'purple', 'Data RAM', '16 KiB · 1 port'],
  ['width', 44, 548, 256, 58, 'blue', 'Width detector', '8 / 16 / 24 / 32 bits'],
  ['queue', 372, 548, 256, 58, 'blue', 'Issue queue', '2 entries'],
  ['allocator', 160, 638, 360, 58, 'blue', 'Dynamic allocator', 'best-fit placement'],
  ['lanes', 44, 730, 396, 142, 'blue', '2 × 32-bit partitionable lanes'],
  ['shifter', 470, 730, 158, 142, 'blue', 'Shifter', 'shared 32-bit'],
  ['results', 160, 906, 360, 58, 'blue', 'Result queue', '2 entries · thread tags'],
  ['uart', 704, 580, 260, 58, 'green', 'UART', 'load · run · read back'],
  ['buffer', 704, 666, 260, 58, 'green', 'Command buffer', '16 × 88 bits'],
  ['macSchedule', 704, 752, 260, 58, 'green', 'MAC scheduler', 'up to 4 per cycle'],
  ['tiles', 704, 838, 260, 58, 'green', 'MAC tile array', '4 tiles of 4 × 4 bits'],
  ['accumulators', 704, 924, 260, 58, 'green', 'Accumulator bank', '32 × 32 bits'],
  ['buffer', 704, 1010, 260, 58, 'green', 'Result buffer', '16 × 64 bits'],
]

// [path, arrows: 'end' | 'both', dashed = control and loading]
export const wires = [
  ['M535 66V100', 'both'],
  ['M650 40H992V609H964', 'both'],
  ['M440 120H260V204', 'end', true],
  ['M630 120H966V409H956', 'end', true],
  ['M372 233H300', 'end'],
  ['M172 262V292', 'end'],
  ['M300 321H372', 'end'],
  ['M172 350V370H250V390', 'end'],
  ['M500 350V370H430V390', 'end'],
  ['M696 233H628', 'end', true],
  ['M758 350V380', 'both'],
  ['M894 350V380', 'both'],
  ['M520 418H668V335H696', 'end'],
  ['M696 307H628', 'end'],
  ['M250 436V548', 'end'],
  ['M300 577H372', 'end'],
  ['M500 606V622H420V638', 'end'],
  ['M250 696V730', 'end'],
  ['M430 696V712H549V730', 'end'],
  ['M242 872V906', 'end'],
  ['M549 872V935H520', 'end'],
  ['M160 935H34V667H160', 'end', true],
  ['M340 964V988H642V335H628', 'end'],
  ['M642 250H696', 'end', true],
  ['M834 638V666', 'end'],
  ['M834 724V752', 'end'],
  ['M834 810V838', 'end'],
  ['M834 896V924', 'end'],
  ['M834 982V1010', 'end'],
  ['M964 1039H976V624H964', 'end'],
]
