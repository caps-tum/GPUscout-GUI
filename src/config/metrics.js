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
    formatWavefronts,
    formatCycles,
    formatRequests,
    formatWorkItems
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
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_tex_throttle,
        lower_better: true
    },
    stalls_mio_throttle_perc: {
        name: 'misc/smsp__warp_issue_stalled_mio_throttle_per_warp_active',
        display_name: 'MIO Throttle Stalls',
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_mio_throttle,
        lower_better: true
    },
    stalls_short_scoreboard_perc: {
        name: 'misc/smsp__warp_issue_stalled_short_scoreboard_per_warp_active',
        display_name: 'Short Scoreboard Stalls',
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_short_scoreboard,
        lower_better: true
    },
    stalls_long_scoreboard_perc: {
        name: 'misc/smsp__warp_issue_stalled_long_scoreboard_per_warp_active',
        display_name: 'Long Scoreboard Stalls',
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_long_scoreboard,
        lower_better: true
    },
    stalls_lg_throttle_perc: {
        name: 'misc/smsp__warp_issue_stalled_lg_throttle_per_warp_active',
        display_name: 'LG Throttle Stalls',
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_lg_throttle,
        lower_better: true
    },
    stalls_imc_miss_perc: {
        name: 'misc/smsp__warp_issue_stalled_imc_miss_per_warp_active',
        display_name: 'IMC Miss Stalls',
        hint: '',
        format_function: formatWarpState,
        help_text: HELP_TEXTS.stall_imc_miss,
        lower_better: true
    },
    occupancy: {
        name: 'misc/sm__warps_active',
        display_name: 'Occupancy',
        hint: '',
        format_function: formatPercent,
        help_text: HELP_TEXTS.occupancy,
        lower_better: false
    },
    global_atomics_count: {
        name: 'atom_global_count',
        display_name: 'Static global atomic add instructions',
        hint: '',
        format_function: formatNumber,
        help_text: `Counted statically in PTX.\n\n${HELP_TEXTS.global_atomics}`,
        lower_better: true
    },
    shared_atomics_count: {
        name: 'atom_shared_count',
        display_name: 'Static shared atomic add instructions',
        hint: '',
        format_function: formatNumber,
        help_text: `Counted statically in PTX.\n\n${HELP_TEXTS.shared_atomics}`,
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
        hint: 'Thread-level instruction count used as the denominator of the conversion percentage.',
        format_function: formatNumber
    },
    conversion_instruction_share: {
        name: 'conversion_instruction_share',
        display_name: 'Conversion instruction percentage',
        hint: 'Percentage of executed predicated-on thread instructions.',
        format_function: (percent, count) => Number.isFinite(count) ? `${formatPercent(percent)} (${formatNumber(count)} thread inst.)` : formatPercent(percent),
        lower_better: true
    },
    branch_divergence_perc: {
        name: 'branch_divergence_perc',
        display_name: divergenceText.branch_targets.title,
        hint: '',
        format_function: formatPercent,
        help_text: `Percentage of runtime branch targets recorded as divergent.\n\n${HELP_TEXTS.branching}`,
        lower_better: true
    },
    avg_pred_on_threads_per_inst_executed: {
        name: 'avg_pred_on_threads_per_inst_executed',
        display_name: divergenceText.participating_threads.title,
        hint: 'Predication can also reduce participation.',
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
        hint: '',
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
        display_name: 'L2 write hit rate',
        hint: 'Write sector hit rate at L2 for requests from L1TEX across all memory destinations.',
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
        display_name: 'Atomic/reduction sector volume at L2',
        hint: 'Atomic and reduction sectors recorded at L2 for L1TEX requests targeting device memory, expressed in bytes.',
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
        hint: '',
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
        display_name: 'Estimated local memory percentage of L2 sectors',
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
        hint: '',
        format_function: formatNumber,
        help_text: HELP_TEXTS.shared_memory,
        lower_better: true
    },
    shared_loads_efficiency_perc: {
        name: 'shared/loads_efficiency_perc',
        display_name: 'Shared load bytes per wavefront',
        hint: 'Percentage of the metric maximum.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.show_memory_graph,
        lower_better: false
    },
    shared_loads_instructions: {
        name: 'shared/loads_instructions',
        display_name: 'Shared Loads',
        hint: '',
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
        hint: 'Percentage of L1TEX-sourced L2 sectors.',
        format_function: formatSectorsPerc,
        lower_better: true
    },
    custom_lmem_instruction: {
        name: 'custom/lmem_instruction',
        display_name: 'LMEM Instruction impact',
        hint: 'Percentage of all executed instructions.',
        format_function: formatInstructionsPerc,
        lower_better: true
    },

    // AMD metrics
    // Datatype conversion analysis metrics
    amd_conversion_instructions: {
        name: 'valu/conversion_instructions',
        display_name: 'Conversion Instructions',
        hint: 'Percentage of VALU instructions.',
        format_function: formatInstructionsPerc,
        lower_better: true,
        help_text: 'Counts executed type conversions issued to the VALU, including conversions between floating-point precisions and between integer and floating-point types. The percentage uses all executed VALU instructions as its denominator.'
    },

    amd_valu_instructions: {
        name: 'valu/instructions',
        display_name: 'VALU Instructions',
        hint: 'Total number of VALU instructions issued.',
        format_function: formatInstructions
    },

    amd_valu_utilization: {
        name: 'valu/utilization_pct',
        display_name: 'VALU Utilization',
        hint: '',
        format_function: formatPercent,
        help_text: 'Percentage of total CU cycles spent issuing VALU instructions, excluding VMEM.'
    },

    // AMD register spilling metrics
    amd_spill_stack_instructions: {
        name: 'private/instructions',
        display_name: 'Spill/Stack Instructions',
        hint: 'Percentage of address processing unit instructions.',
        format_function: formatInstructionsPerc,
        help_text: HELP_TEXTS.amd_spill_stack_activity,
        lower_better: true
    },
    amd_address_processor_instructions: {
        name: 'vl1d/address_processor_instructions',
        display_name: 'Address Processing unit Instructions',
        hint: 'Total memory instruction count in the address processing unit.',
        format_function: formatInstructions
    },
    amd_spill_stack_cycles: {
        name: 'private/processing_cycles',
        display_name: 'Spill/Stack Total Cycles',
        hint: '',
        format_function: (value) => `${formatNumber(value)} cycles`,
        help_text: HELP_TEXTS.amd_spill_stack_activity,
        lower_better: true
    },
    amd_vl1d_stall_l2_data: {
        name: 'vl1d/stall_l2_data_pct',
        display_name: 'Stalled on L2 Data',
        hint: '',
        format_function: formatPercent,
        help_text: `Percentage of active vL1D cycles stalled waiting for L2 data.\n\n${HELP_TEXTS.amd_vl1d_stalls}`,
        lower_better: true
    },
    amd_vl1d_stall_l2_request: {
        name: 'vl1d/stall_l2_request_pct',
        display_name: 'Stalled on L2 Requests',
        hint: '',
        format_function: formatPercent,
        help_text: `Percentage of active vL1D cycles stalled waiting to issue an L2 data request.\n\n${HELP_TEXTS.amd_vl1d_stalls}`,
        lower_better: true
    },
    amd_scratch_stall_rate: {
        name: 'scheduling/scratch_stall_rate_pct',
        display_name: 'Scratch Stall Rate',
        hint: '',
        format_function: formatPercent,
        help_text: `Percentage of shader-engine cycles when unavailable scratch slots prevent workgroup admission.\n\n${HELP_TEXTS.amd_scratch_scheduling}`,
        lower_better: true
    },
    amd_wavefront_occupancy: {
        name: 'scheduling/wavefront_occupancy_pct',
        display_name: 'Wavefront Occupancy',
        hint: 'Average residency as a percentage of hardware peak.',
        format_function: formatPercent,
        help_text: HELP_TEXTS.amd_wavefront_occupancy
    },
    // AMD use restrict metrics
    amd_global_read_instructions: {
        name: 'global/read_instructions',
        display_name: 'Global/Generic Read Instructions',
        hint: '',
        format_function: formatInstructions,
        help_text: 'Number of global/generic vector-memory read instructions executed during the kernel.'
    },
    amd_vgprs: {
        name: 'registers/vgprs',
        display_name: 'Allocated VGPRs',
        hint: '',
        format_function: (value) => `${formatNumber(value)} registers`,
        help_text: 'Architected vector general-purpose registers allocated per work-item.'
    },
    amd_sgprs: {
        name: 'registers/sgprs',
        display_name: 'Allocated SGPRs',
        hint: '',
        format_function: (value) => `${formatNumber(value)} registers`,
        help_text: 'Scalar general-purpose registers allocated per wavefront.'
    },

    // AMD shared memory analysis
    amd_vl1d_hit_rate: {
        name: 'vl1d/hit_rate_pct',
        display_name: 'vL1D Cache Hit Rate',
        hint: '',
        format_function: formatPercent,
        help_text: 'Percentage of vL1D cache line lookups counted as hits, including requests matching a pending cache miss.',
        lower_better: false
    },
    amd_vl1d_access_latency: {
        name: 'vl1d/access_latency_cycles',
        display_name: 'vL1D Access Latency',
        hint: '',
        format_function: formatCycles,
        lower_better: true,
        help_text: 'Average time spent by a cache line request in the vL1D pipeline, measured in cycles.'
    },
    amd_lds_utilization: {
        name: 'lds/utilization_pct',
        display_name: 'LDS Utilization',
        hint: '',
        format_function: formatPercent,
        help_text: 'Percentage of total CU cycles with LDS activity, including loads, stores, atomics, and shuffle operations.'
    },
    amd_lds_bank_conflict_rate: {
        name: 'lds/bank_conflict_rate_pct',
        display_name: 'LDS Bank Conflict Rate',
        hint: 'Percentage of active LDS cycles used to resolve bank conflicts.',
        format_function: formatPercent,
        lower_better: true
    },
    // AMD vectorization analysis
    amd_address_processor_busy: {
        name: 'vl1d/address_processor_busy_pct',
        display_name: 'Address Processing Unit Busy',
        hint: '',
        format_function: formatPercent,
        help_text: 'Percentage of total CU cycles during which the address processing unit was busy.'
    },
    // AMD shared atomic analysis
    amd_global_instructions: {
    name: 'global/instructions',
    display_name: 'Global/Generic Instructions',
    hint: 'Number of global/generic memory instructions, including reads, writes, and atomics.',
    format_function: formatInstructions
    },
    amd_global_atomic_instructions: {
        name: 'global/atomic_instructions',
        display_name: 'Global/Generic Atomic Instructions',
        hint: 'Percentage of global/generic instructions.',
        format_function: formatInstructionsPerc,
        lower_better: true,
        help_text: HELP_TEXTS.amd_global_atomic_activity
    },
    amd_vl1d_atomic_requests: {
        name: 'vl1d/atomic_requests',
        display_name: 'vL1D Incoming Atomic Requests',
        hint: 'Atomic requests received from the address processing unit after coalescing.',
        format_function: formatRequests,
        lower_better: true
    },
    amd_vl1d_l2_atomic_requests: {
        name: 'vl1d/l2_atomic_requests',
        display_name: 'vL1D-L2 Atomic Requests',
        hint: 'Atomic requests sent through vL1D to L2, including operations with and without return values.',
        format_function: formatRequests,
        lower_better: true
    },
    amd_l2_fabric_atomic_requests: {
        name: 'l2/fabric_atomic_requests',
        display_name: 'L2-Fabric Atomic Requests',
        hint: 'Outgoing L2 requests classified as atomic by Infinity Fabric, across all memory destinations.',
        format_function: formatRequests,
        lower_better: true
    },
    amd_l2_fabric_atomic_share: {
        name: 'l2/fabric_atomic_write_share_pct',
        display_name: 'Atomic percentage of L2-Fabric write requests',
        hint: 'Percentage of outgoing L2 write requests classified as atomic by Infinity Fabric, counting each request equally regardless of size.',
        format_function: formatPercent
    },
    amd_vl1d_atomic_tag_stall: {
        name: 'vl1d/stall_atomic_tag_pct',
        display_name: 'vL1D Atomic Tag Stall',
        hint: 'Percentage of active vL1D cycles stalled by concurrent atomic requests with conflicting tags.',
        format_function: formatPercent,
        lower_better: true
    },
    amd_lds_atomic_return_cycles: {
        name: 'lds/atomic_return_cycles',
        display_name: 'LDS Atomic Return Cycles',
        hint: 'Returning atomics only.',
        format_function: formatCycles,
        help_text: HELP_TEXTS.amd_lds_atomic_activity
    },
    // AMD wavefront divergence analysis
    amd_valu_active_threads: {
        name: 'valu/active_threads',
        display_name: 'VALU Active Threads',
        hint: 'Average active lanes per wavefront.',
        format_function: formatWorkItems,
        lower_better: false,
        help_text: HELP_TEXTS.amd_wavefront_divergence
    },
    // AMD complete memory graph
    // Instruction activity shown on the left side of the AMD complete memory graph.
    amd_global_write_instructions: {
        name: 'global/write_instructions',
        display_name: 'Global/Generic Write Instructions',
        hint: 'Number of global/generic vector memory write instructions executed during the kernel.',
        format_function: formatInstructions
    },
    amd_private_read_instructions: {
        name: 'private/read_instructions',
        display_name: 'Spill/Stack Read Instructions',
        hint: 'Number of private memory read instructions classified as spill/stack accesses.',
        format_function: formatInstructions
    },
    amd_private_write_instructions: {
        name: 'private/write_instructions',
        display_name: 'Spill/Stack Write Instructions',
        hint: 'Number of private memory write instructions classified as spill/stack accesses.',
        format_function: formatInstructions
    },
    amd_lds_instructions: {
        name: 'lds/instructions',
        display_name: 'LDS Instructions',
        hint: 'Number of LDS instructions, including reads, writes, atomics, and shuffle operations.',
        format_function: formatInstructions
    },
    amd_scalar_memory_instructions: {
        name: 'scalar_memory/instructions',
        display_name: 'Scalar Memory Instructions',
        hint: 'Number of instructions issued to the scalar memory pipeline.',
        format_function: formatInstructions
    },
    // Complete memory graph: vector-cache requests.
    amd_vl1d_read_requests: {
        name: 'vl1d/read_requests',
        display_name: 'vL1D Read Requests',
        hint: 'Read requests received from the address processing unit after coalescing.',
        format_function: formatRequests
    },
    amd_vl1d_write_requests: {
        name: 'vl1d/write_requests',
        display_name: 'vL1D Write Requests',
        hint: 'Write requests received from the address processing unit after coalescing.',
        format_function: formatRequests
    },
    amd_vl1d_l2_read_requests: {
        name: 'vl1d/l2_read_requests',
        display_name: 'vL1D-L2 Read Requests',
        hint: 'Read requests that could not be satisfied by vL1D and require data from L2.',
        format_function: formatRequests
    },
    amd_vl1d_l2_write_requests: {
        name: 'vl1d/l2_write_requests',
        display_name: 'vL1D-L2 Write Requests',
        hint: 'Write requests forwarded through vL1D to L2.',
        format_function: formatRequests
    },
    // Complete memory graph: scalar-cache requests.
    amd_scalar_l1_total_requests: {
        name: 'scalar_memory/l1_total_requests',
        display_name: 'sL1D Total Incoming Requests',
        hint: 'All requests received by sL1D, across request types and sizes.',
        format_function: formatRequests
    },
    amd_scalar_l1_read_requests: {
        name: 'scalar_memory/l1_read_requests',
        display_name: 'sL1D Read Requests',
        hint: 'Read requests received by sL1D, including all request sizes.',
        format_function: formatRequests
    },
    amd_scalar_l1_non_read_requests: {
        name: 'scalar_memory/l1_non_read_requests',
        display_name: 'sL1D Incoming Non-read Requests',
        hint: 'Total incoming sL1D requests minus incoming read requests.',
        format_function: formatRequests,
        value: analysis => {
            const total = analysis.getMetric('scalar_memory/l1_total_requests');
            const reads = analysis.getMetric('scalar_memory/l1_read_requests');

            if (!Number.isFinite(total) || !Number.isFinite(reads) || total < reads) {
                return null;
            }

            return total - reads;
        }
    },
    amd_scalar_l2_write_requests: {
        name: 'scalar_memory/l2_write_requests',
        display_name: 'sL1D-L2 Write Requests',
        hint: 'Write requests sent from sL1D to L2.',
        format_function: formatRequests
    },
    amd_scalar_l2_atomic_requests: {
        name: 'scalar_memory/l2_atomic_requests',
        display_name: 'sL1D-L2 Atomic Requests',
        hint: 'Atomic requests sent from sL1D to L2.',
        format_function: formatRequests
    },
    amd_scalar_l1_hit_rate: {
        name: 'scalar_memory/l1_hit_rate_pct',
        display_name: 'sL1D Cache Hit Rate',
        hint: 'Percentage of sL1D requests hitting an already loaded cache line. Requests to a line with a pending miss count as misses.',
        format_function: formatPercent,
        lower_better: false
    },
    amd_scalar_l2_read_requests: {
        name: 'scalar_memory/l2_read_requests',
        display_name: 'sL1D-L2 Read Requests',
        hint: 'Read requests sent from sL1D to L2.',
        format_function: formatRequests
    },
    // Complete memory graph: L2 and Fabric requests.
    amd_l2_hit_rate: {
        name: 'l2/hit_rate_pct',
        display_name: 'L2 Cache Hit Rate',
        hint: 'Percentage of incoming cache line requests counted as L2 hits across all clients, including hit-on-miss requests.',
        format_function: formatPercent,
        lower_better: false
    },
    amd_l2_fabric_read_requests_32b: {
        name: 'l2/fabric_read_requests_32b',
        display_name: 'L2-Fabric Read Requests (32B)',
        hint: '32-byte reads through Fabric, across all destinations.',
        format_function: formatRequests
    },
    amd_l2_fabric_read_requests_64b: {
        name: 'l2/fabric_read_requests_64b',
        display_name: 'L2-Fabric Read Requests (64B)',
        hint: '64-byte reads through Fabric, across all destinations.',
        format_function: formatRequests
    },
    amd_l2_fabric_write_atomic_requests_32b: {
        name: 'l2/fabric_write_atomic_requests_32b',
        display_name: 'L2-Fabric Write/Atomic Requests (32B)',
        hint: '32-byte writes and atomics through Fabric, across all destinations.',
        format_function: formatRequests
    },
    amd_l2_fabric_write_atomic_requests_64b: {
        name: 'l2/fabric_write_atomic_requests_64b',
        display_name: 'L2-Fabric Write/Atomic Requests (64B)',
        hint: '64-byte writes and atomics through Fabric, across all destinations.',
        format_function: formatRequests
    },
    amd_l2_fabric_read_requests: {
        name: 'l2/fabric_read_requests',
        display_name: 'L2-Fabric Read Requests',
        hint: 'Combined number of 32-byte and 64-byte read requests from L2 to Infinity Fabric.',
        value: (analysis) => {
            const requests32 = analysis.getMetric('l2/fabric_read_requests_32b');
            const requests64 = analysis.getMetric('l2/fabric_read_requests_64b');
            if (!Number.isFinite(requests32) || !Number.isFinite(requests64)) return undefined;
            return requests32 + requests64;
        },
        format_function: formatRequests
    },
    amd_l2_fabric_write_atomic_requests: {
        name: 'l2/fabric_write_atomic_requests',
        display_name: 'L2-Fabric Write/Atomic Requests',
        hint: 'Combined number of 32-byte and 64-byte write and atomic requests from L2 to Infinity Fabric.',
        value: (analysis) => {
            const requests32 = analysis.getMetric('l2/fabric_write_atomic_requests_32b');
            const requests64 = analysis.getMetric('l2/fabric_write_atomic_requests_64b');
            if (!Number.isFinite(requests32) || !Number.isFinite(requests64)) return undefined;
            return requests32 + requests64;
        },
        format_function: formatRequests
    },
    amd_l2_hbm_read_requests: {
        name: 'l2/hbm_read_requests',
        display_name: 'Local HBM Read Requests',
        hint: 'Fabric reads targeting local HBM, counting both request sizes.',
        format_function: formatRequests
    },
    amd_l2_hbm_write_atomic_requests: {
        name: 'l2/hbm_write_atomic_requests',
        display_name: 'Local HBM Write/Atomic Requests',
        hint: 'Fabric writes and atomics targeting local HBM, counting both request sizes.',
        format_function: formatRequests
    },
    amd_l2_remote_read_requests: {
        name: 'l2/remote_read_requests',
        display_name: 'Remote Read Requests',
        hint: 'Fabric reads targeting memory outside local HBM.',
        format_function: formatRequests
    },
    amd_l2_remote_write_atomic_requests: {
        name: 'l2/remote_write_atomic_requests',
        display_name: 'Remote Write/Atomic Requests',
        hint: 'Fabric writes and atomics targeting memory outside local HBM.',
        format_function: formatRequests
    },
    amd_dependency_wait_cycles: {
        name: 'scheduling/dependency_wait_cycles',
        display_name: 'Wavefront Dependency Wait Cycles',
        hint: 'Use this metric to compare memory dependency waiting between runs.',
        format_function: formatCycles
    },
};