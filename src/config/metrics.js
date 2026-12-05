/**
 * @module
 * @author Tobias Stuckenberger
 * @description This module contains the definitions for all predefined metrics that are included in the GPUscout result file and are used in the UI
 */
import {
    formatBoolean,
    formatBytes,
    formatInstructions,
    formatInstructionsPerc,
    formatSectors,
    formatSectorsPerc,
    formatNumber,
    formatPercent,
    formatWarpState,
} from '../renderer/src/utils/formatters';
import { HELP_TEXTS } from './help_texts';
import { TEXT } from './text';

const conversionText = TEXT.analyses.datatype_conversion.top_section.conversion_numbers;
const divergenceText = TEXT.analyses.warp_divergence.top_section;

/**
 * Contains the definition of a single metric
 * @typedef {Object} MetricDefinition
 * @property {String} name The name of the metric in the GPUscout result file
 * @property {String} display_name The name of the metric as is should be displayed in the UI
 * @property {String} [hint] A hint to display under the display name of the metric
 * @property {Function} format_function A function that takes the value of the metric and returns a formatted string
 * @property {String} help_text A detailed description of the metric that is displayed in a popup when users wlick the help icon of the metric. Allows for html formatting
 * @property {Boolean} lower_better If a lower value should be considered better when comparing two GPUscout results
 */

/**
 * This list contains the definition of all metrics and their related information.
 * Sources for help texts:
 * - https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html#hardware-model
 * @type {Object.<String, MetricDefinition>}
 */
export const METRICS = {
    // NVIDIA metrics
    stalls_total: {
        name: 'misc/smsp__warps_active',
        display_name: 'Accumulated Active Warp Count',
        hint: 'Active warp cycles accumulated across SMSPs. This includes selected warps and is not a count of stall events.',
        format_function: formatNumber,
        help_text: HELP_TEXTS.stall,
        lower_better: true
    },
    stalls_tex_throttle_perc: {
        name: 'misc/smsp__warp_issue_stalled_tex_throttle_per_warp_active',
        display_name: 'TEX Throttle Stalls',
        hint: 'Warp waiting to issue an instruction because the TEX instruction queue is full.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_tex_throttle,
        lower_better: true
    },
    stalls_mio_throttle_perc: {
        name: 'misc/smsp__warp_issue_stalled_mio_throttle_per_warp_active',
        display_name: 'MIO Throttle Stalls',
        hint: 'Warp waiting to issue an instruction because the MIO instruction queue is full.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_mio_throttle,
        lower_better: true
    },
    stalls_short_scoreboard_perc: {
        name: 'misc/smsp__warp_issue_stalled_short_scoreboard_per_warp_active',
        display_name: 'Short Scoreboard Stalls',
        hint: 'Warp waiting on a scoreboard dependency associated with an earlier MIO operation.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_short_scoreboard,
        lower_better: true
    },
    stalls_long_scoreboard_perc: {
        name: 'misc/smsp__warp_issue_stalled_long_scoreboard_per_warp_active',
        display_name: 'Long Scoreboard Stalls',
        hint: 'Warp waiting on a scoreboard dependency associated with an earlier L1TEX operation.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_long_scoreboard,
        lower_better: true
    },
    stalls_lg_throttle_perc: {
        name: 'misc/smsp__warp_issue_stalled_lg_throttle_per_warp_active',
        display_name: 'LG Throttle Stalls',
        hint: 'Warp waiting to issue an instruction because the local/global memory instruction queue is full.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_lg_throttle,
        lower_better: true
    },
    stalls_imc_miss_perc: {
        name: 'misc/smsp__warp_issue_stalled_imc_miss_per_warp_active',
        display_name: 'IMC Miss Stalls',
        hint: 'Warp waiting for an immediate constant cache miss to be resolved.',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_imc_miss,
        lower_better: true
    },
    occupancy: {
        name: 'misc/sm__warps_active',
        display_name: 'Occupancy',
        hint: 'Achieved occupancy: active warps as a percentage of the maximum supported.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.occupancy,
        lower_better: false
    },
    global_atomics_count: {
        name: 'atom_global_count',
        display_name: 'Static global atomic add instructions',
        hint: 'Number of global atomic add instructions detected in PTX.',
        format_function: formatNumber,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: true
    },
    shared_atomics_count: {
        name: 'atom_shared_count',
        display_name: 'Static shared atomic add instructions',
        hint: 'Number of shared atomic add instructions detected in PTX.',
        format_function: formatNumber,
        help_text: HELP_TEXTS.shared_atomics,
        lower_better: false
    },
    executed_conversion_thread_instructions: {
        name: 'misc/smsp__sass_thread_inst_executed_op_conversion_pred_on',
        display_name: conversionText.executed.title,
        hint: conversionText.executed.hint,
        format_function: formatNumber,
        lower_better: true
    },
    executed_pred_on_thread_instructions: {
        name: 'misc/smsp__sass_thread_inst_executed_pred_on',
        display_name: 'Total executed predicated-on thread instructions',
        hint: 'Thread-level instruction count used as the denominator of the conversion share.',
        format_function: formatNumber
    },
    conversion_instruction_share: {
        name: 'conversion_instruction_share',
        display_name: conversionText.share.title,
        hint: conversionText.share.hint,
        format_function: (percent, count) => Number.isFinite(count) ? `${formatPercent(percent)} (${formatNumber(count)} thread inst.)` : formatPercent(percent),
        lower_better: true
    },
    branch_divergence_perc: {
        name: 'branch_divergence_perc',
        display_name: divergenceText.branch_targets.title,
        hint: divergenceText.branch_targets.hint,
        format_function: formatPercent,
        help_text: HELP_TEXTS.branching,
        lower_better: true
    },
    avg_pred_on_threads_per_inst_executed: {
        name: 'avg_pred_on_threads_per_inst_executed',
        display_name: divergenceText.participating_threads.title,
        hint: divergenceText.participating_threads.hint,
        format_function: (value) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(value),
        help_text: HELP_TEXTS.warp_thread_participation,
        lower_better: false
    },
    deadlock_detected: {
        name: 'deadlock_detect_flag',
        display_name: 'Deadlock detected',
        hint: 'If a deadlock has been detected',
        format_function: formatBoolean,
        help_text: HELP_TEXTS.deadlock,
        lower_better: true
    },
    general_total_instructions: {
        name: 'general/total_instructions',
        display_name: 'Total instructions',
        hint: 'Total number of instructions executed',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    general_l2_cache_hit_perc: {
        name: 'general/l2_cache_hit_perc',
        display_name: 'L2 Cache hits',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    general_l2_queries: {
        name: 'general/l2_queries',
        display_name: 'L2 sectors from L1TEX',
        hint: 'Total L2 sectors originating from L1TEX, across all memory apertures.',
        format_function: formatSectors,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    general_loads_l2_cache_hit_perc: {
        name: 'general/loads_l2_cache_hit_perc',
        display_name: 'L2 read hit rate',
        hint: 'Read sector hit rate at L2 for requests from L1TEX across all memory destinations.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    general_stores_l2_cache_hit_perc: {
        name: 'general/stores_l2_cache_hit_perc',
        display_name: 'L2 stores cache hits',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    general_overall_l1_cache_hit_perc: {
        name: 'general/l1_cache_hit_perc',
        display_name: 'The overall l1 cache hit percentage',
        format_function: formatPercent,
        lower_better: false
    },
    general_l1tex_l2_write_bytes: {
        name: 'general/l1tex_l2_write_bytes',
        display_name: 'L1TEX write sector volume at L2',
        hint: 'Write sectors recorded at L2 for requests from L1TEX across all memory destinations, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    general_l1tex_device_l2_write_miss_bytes: {
        name: 'general/l1tex_device_l2_write_miss_bytes',
        display_name: 'Device Memory L2 write miss volume',
        format_function: formatBytes
    },
    general_l1tex_device_l2_read_miss_bytes: {
        name: 'general/l1tex_device_l2_read_miss_bytes',
        display_name: 'Device Memory L2 read miss volume',
        format_function: formatBytes
    },
    general_l1tex_sysmem_l2_write_miss_bytes: {
        name: 'general/l1tex_sysmem_l2_write_miss_bytes',
        display_name: 'System Memory L2 write miss volume',
        format_function: formatBytes
    },
    general_l1tex_sysmem_l2_read_miss_bytes: {
        name: 'general/l1tex_sysmem_l2_read_miss_bytes',
        display_name: 'System Memory L2 read miss volume',
        format_function: formatBytes
    },
    general_l1tex_peer_l2_write_miss_bytes: {
        name: 'general/l1tex_peer_l2_write_miss_bytes',
        display_name: 'Peer Memory L2 write miss volume',
        format_function: formatBytes
    },
    general_l1tex_peer_l2_read_miss_bytes: {
        name: 'general/l1tex_peer_l2_read_miss_bytes',
        display_name: 'Peer Memory L2 read miss volume',
        format_function: formatBytes
    },
    global_atomic_l1_cache_hit_perc: {
        name: 'global/atomic_l1_cache_hit_perc',
        display_name: 'Atomic/reduction L1 hit rate',
        hint: 'Combined L1 hit rate, weighted by the atomic and reduction sector counts.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: false
    },
    global_atomic_to_l1_bytes: {
        name: 'global/atomic_to_l1_bytes',
        display_name: 'Atomic/reduction sector volume at L1TEX',
        hint: 'Global atomic and reduction sectors requested at L1TEX, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: true
    },
    global_atomics_l1_to_l2_bytes: {
        name: 'global/atomics_l1_to_l2_bytes',
        display_name: 'GA L1 to L2',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: true
    },
    global_atomics_l2_cache_hit_perc: {
        name: 'global/atomics_l2_cache_hit_perc',
        display_name: 'Atomic/reduction L2 hit rate',
        hint: 'Percentage of atomic and reduction sectors that hit in L2 for L1TEX requests targeting device memory.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: false
    },
    global_atomics_l2_to_dram_bytes: {
        name: 'global/atomics_l2_to_dram_bytes',
        display_name: 'Atomic/reduction L2 miss sector volume',
        hint: 'Atomic and reduction sectors that miss in L2 for L1TEX requests targeting device memory, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.global_atomics,
        lower_better: true
    },
    global_bytes_per_instruction: {
        name: 'global/bytes_per_instruction',
        display_name: 'GMEM Bytes per Instr.',
        hint: 'Global load and store sector bytes requested at L1TEX per executed SASS instruction.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    // Unused for NVIDIA 
    // global_instructions: {
    //     name: 'global/instructions',
    //     display_name: 'Global Instructions',
    //     hint: 'Total number of global load/store instructions',
    //     format_function: formatInstructions,
    //     help_text: HELP_TEXTS.show_memory_graph,
    //     lower_better: true
    // },
    global_loads_instructions: {
        name: 'global/loads_instructions',
        display_name: 'Global Loads',
        hint: 'Total number of global load instructions',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.load_store_vec_non_vec,
        lower_better: true
    },
    global_loads_l1_cache_hit_perc: {
        name: 'global/loads_l1_cache_hit_perc',
        display_name: 'GMEM L1 cache hits',
        hint: 'Percentage of global load sectors that hit in L1.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    global_loads_l1_to_l2_bytes: {
        name: 'global/loads_l1_to_l2_bytes',
        display_name: 'GMEM L1 to L2',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    global_loads_to_l1_bytes: {
        name: 'global/loads_to_l1_bytes',
        display_name: 'GMEM to L1',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    global_stores_instructions: {
        name: 'global/stores_instructions',
        display_name: 'Global Stores',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.load_store_vec_non_vec,
        lower_better: true
    },
    global_stores_l1_cache_hit_perc: {
        name: 'global/stores_l1_cache_hit_perc',
        display_name: 'Global store L1 cache hits',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    global_stores_l1_to_l2_bytes: {
        name: 'global/stores_l1_to_l2_bytes',
        display_name: 'Estimated global store L1 to L2 volume',
        hint: 'Global store sectors estimated from L1 to L2, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    global_stores_to_l1_bytes: {
        name: 'global/stores_to_l1_bytes',
        display_name: 'Global store to L1',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_instructions: {
        name: 'local/instructions',
        display_name: 'LMEM instructions',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_l2_queries_perc: {
        name: 'local/l2_queries_perc',
        display_name: 'Estimated local memory share of L2 sectors',
        hint: 'Estimated local memory sectors as a percentage of all L2 sectors originating from L1TEX.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_loads_instructions: {
        name: 'local/loads_instructions',
        display_name: 'Local Loads',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_loads_l1_cache_hit_perc: {
        name: 'local/loads_l1_cache_hit_perc',
        display_name: 'Local load L1 sector hit rate',
        hint: 'Percentage of local load sectors that hit in L1.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    local_loads_l1_to_l2_bytes: {
        name: 'local/loads_l1_to_l2_bytes',
        display_name: 'Local load L1 to L2',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_loads_to_l1_bytes: {
        name: 'local/loads_to_l1_bytes',
        display_name: 'Local load to L1',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_stores_instructions: {
        name: 'local/stores_instructions',
        display_name: 'Local Stores',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_stores_l1_cache_hit_perc: {
        name: 'local/stores_l1_cache_hit_perc',
        display_name: 'Local store L1 cache hits',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    local_stores_l1_to_l2_bytes: {
        name: 'local/stores_l1_to_l2_bytes',
        display_name: 'Estimated local store L1 to L2 volume',
        hint: 'Local store sectors estimated from L1 to L2, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    local_stores_to_l1_bytes: {
        name: 'local/stores_to_l1_bytes',
        display_name: 'Local store to L1',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    shared_instructions: {
        name: 'shared/instructions',
        display_name: 'Shared instructions',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    shared_ldgsts_instructions: {
        name: 'shared/ldgsts_instructions',
        display_name: 'shared ldgsts_instructions',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    shared_loads_bank_conflict: {
        name: 'shared/loads_bank_conflict',
        display_name: 'Shared load bank conflicts',
        hint: 'Total bank conflicts recorded for shared loads.',
        format_function: formatNumber,
        help_text: HELP_TEXTS.shared_memory,
        lower_better: true
    },
    shared_loads_efficiency_perc: {
        name: 'shared/loads_efficiency_perc',
        display_name: 'Shared load bytes per wavefront',
        hint: 'Average shared load bytes per wavefront as a percentage of the metric maximum.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    shared_loads_instructions: {
        name: 'shared/loads_instructions',
        display_name: 'Shared Loads',
        hint: 'Number of shared load instructions',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    shared_stores_instructions: {
        name: 'shared/stores_instructions',
        display_name: 'Shared Stores',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    texture_instructions: {
        name: 'texture/instructions',
        display_name: 'Texture instructions',
        hint: '',
        format_function: formatInstructions,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    texture_loads_l1_cache_hit_perc: {
        name: 'texture/loads_l1_cache_hit_perc',
        display_name: 'TEX L1 cache hits',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    texture_loads_l1_to_l2_bytes: {
        name: 'texture/loads_l1_to_l2_bytes',
        display_name: 'Texture L1 to L2',
        hint: 'Texture sectors estimated from L1 to L2, expressed in bytes.',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    texture_loads_l2_to_dram_bytes: {
        name: 'texture/loads_l2_to_dram_bytes',
        display_name: 'TEX L2 to Device Memory',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    texture_loads_to_l1_bytes: {
        name: 'texture/loads_to_l1_bytes',
        display_name: 'TEX to L1',
        hint: '',
        format_function: formatBytes,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: true
    },
    custom_lmem_bandwidth: {
        name: 'custom/lmem_bandwidth',
        display_name: 'Estimated local memory L2 traffic',
        hint: 'Estimated local memory sectors and their percentage of all L2 sectors originating from L1TEX.',
        format_function: formatSectorsPerc,
        lower_better: true
    },
    custom_lmem_instruction: {
        name: 'custom/lmem_instruction',
        display_name: 'LMEM Instruction impact',
        hint: 'Executed local memory instructions and their share of all executed instructions.',
        format_function: formatInstructionsPerc,
        lower_better: true
        format_function: formatInstructionsPerc,
        lower_better: true
    },
    amd_branch: {
        name: '10.1.6',
        display_name: 'Overall Instruction Mix - Branch',
        hint: 'Percentage of queries issued due to LMEM',
        format_function: formatInstructionsPerc,
        lower_better: true
    },
    // TODO ...
};
