/**
 * @module
 * @author Tobias Stuckenberger
 * @description This module contains the definitions for all available analyses that should be expected from a GPUscout result.
 * In order for an analysis to be displayed in the UI, it needs to be present in both the GPUscout result and this module.
 */
import {
    DatatypeConversionOccurrence,
    GlobalAtomicsOccurrence,
    RegisterSpillingOccurrence,
    UseRestrictOccurrence,
    UseSharedOccurrence,
    UseTextureOccurrence,
    VectorizationOccurrence,
    WarpDivergenceOccurrence
} from './analysisOccurrences';
import { HELP_TEXTS } from './help_texts';
import { MEMORY_GRAPH_DEFINITION } from './memory_graphs';
import { METRICS } from './metrics';
import { TEXT } from './text';
import { Occurrence } from '../renderer/src/utils/Analysis';
import { MemoryGraph } from '../renderer/src/utils/MemoryGraphComponents';

/**
 * An enum of available metric section types
 * @type {Object.<String, String>}
 */
export const METRIC_SECTION_TYPE = {
    GRAPH: 'Graph',
    LIST: 'List'
};

/**
 * @typedef {Object} AnalysisDefinition Contains the definition of a single analysis
 * @property {String} name The name of the key of the analysis in the GPUscout result JSON file
 * @property {String} [display_name] The display name of the analysis in the interface
 * @property {Boolean} use_sass If the analysis uses SASS code (rather than PTX)
 * @property {Boolean} display_live_registers If live register information should be displayed (only on SASS code)
 * @property {Occurrence} [occurrence_constructor] A constructor for a subclass of occurrence, which parses the data of each occurrence in the json. If omitted, the default constructor will be used ({@link renderer/src/utils/Analysis.js})
 * @property {Array.<(AnalysisMetricSectionDefinition|AnalysisMetricGraphDefinition)>} [metrics] The definition of the metrics for this analysis, with each list item being either a graph of a metric section
 */

/**
 * @typedef {Object} AnalysisMetricGraphDefinition Defines a memory graph for the metrics of an analysis
 * @property {String} type The type of component in which the metrics are displayed. Is an option of {@link METRIC_SECTION_TYPE}
 * @property {String} title The title of the graph
 * @property {MemoryGraph} The memory graph definition
 */

/**
 * @typedef {Object} AnalysisMetricSectionDefinition Defines a metrics section for the metrics of an analysis
 * @property {String} type The type of component in which the metrics are displayed. Is an option of {@link METRIC_SECTION_TYPE}
 * @property {String} title The title of the metric section
 * @property {String} [hint] A secondary hint to display under the title
 * @property {AnalysisMetricDefinition[]} metrics The metrics to display in this section
 */

/**
 * @typedef {Object} AnalysisMetricDefinition Defines a metric for a metrics section
 * @property {String} name If the desired metric is defined in {@link ./metrics.js}, this should correspond to the key in the {@link METRICS} Object, if not, this defined the displayed name of the metric
 * @property {Number|String} [value] The value of the metric. Only necessary if the metric is not defined in {@link ./metrics.js}
 * @property {Number|String} [secondary_value] A secondary value of the metric. Should be absolute if value is relative and vice versa
 */

/**
 * Main definition for all available analyses
 * @type {AnalysisDefinition}
 */
export const ANALYSIS = {
    datatype_conversion: {
        name: 'datatype_conversion',
        display_name: 'Datatype Conversion',
        use_sass: true,
        display_live_registers: false,
        occurrence_constructor: (o) => new DatatypeConversionOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.title,
                    hint: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.hint,
                    metrics: [
                        {
                            name: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.type.total,
                            value: (analysis) => analysis.getOccurrences().length
                        },
                        {
                            name: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.type.f2f,
                            value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'F2F').length
                        },
                        {
                            name: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.type.f2i,
                            value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'F2I').length
                        },
                        {
                            name: TEXT.analyses.datatype_conversion.top_section.conversion_numbers.type.i2f,
                            value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'I2F').length
                        },
                        {
                            name: METRICS.conversion_instruction_share.name,
                            value: (analysis) => {
                                const conversions = analysis.getMetric(METRICS.executed_conversion_thread_instructions.name);
                                const total = analysis.getMetric(METRICS.executed_pred_on_thread_instructions.name);
                                return Number.isFinite(conversions) && Number.isFinite(total) && total > 0 ? 100 * conversions / total : undefined;
                            },
                            secondary_value: (analysis) => analysis.getMetric(METRICS.executed_conversion_thread_instructions.name)
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_short_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_mio_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_tex_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.datatype_conversion.top_section.amd_conversion_activity.title,
                    hint: TEXT.analyses.datatype_conversion.top_section.amd_conversion_activity.hint,
                    metrics: [
                        {
                            name: METRICS.amd_conversion_instructions.name,
                            value: (analysis) => analysis.getMetric( METRICS.amd_conversion_instructions.name),
                            secondary_value: (analysis) => {
                                const conversions = analysis.getMetric(METRICS.amd_conversion_instructions.name);
                                const valuInstructions = analysis.getMetric(METRICS.amd_valu_instructions.name);
                                if (!Number.isFinite(conversions) ||!Number.isFinite(valuInstructions) ||valuInstructions <= 0) { return undefined;}
                                return (conversions / valuInstructions) * 100;
                            }
                        },
                        {
                            name: METRICS.amd_valu_utilization.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: 'Static Datatype Conversions',
                    metrics: [
                        { name: 'Total', value: (analysis) => analysis.getOccurrences().length },
                        { name: 'F2F', value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'F2F').length },
                        { name: 'F2I', value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'F2I').length },
                        { name: 'I2F', value: (analysis) => analysis.getOccurrences().filter((o) => o.type === 'I2F').length }
                    ]
                }
            ]
        }
    },
    deadlock_detection: {
        name: 'deadlock_detection',
        display_name: 'Deadlock Detection',
        use_sass: true,
        display_live_registers: false
    },
    global_atomics: {
        name: 'global_atomics',
        display_name: 'Global Atomics',
        use_sass: false,
        display_live_registers: false,
        occurrence_constructor: (o) => new GlobalAtomicsOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.GRAPH,
                    title: TEXT.analyses.global_atomics.top_section.memory_graph.title,
                    graph: MEMORY_GRAPH_DEFINITION.atomics
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.global_atomics.top_section.atomics_usage.title,
                    hint: TEXT.analyses.global_atomics.top_section.atomics_usage.hint,
                    metrics: [
                        {
                            name: METRICS.global_atomics_count.name
                        },
                        {
                            name: METRICS.shared_atomics_count.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_mio_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_lg_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: 'Static Atomic Instructions',
                    metrics: [
                        {
                            name: 'Global/Generic Atomic Findings',
                            value: (analysis) => analysis.getOccurrences().filter((o) => o.isGlobalAtomic === true).length
                        },
                        {
                            name: 'Shared/LDS Atomic Findings',
                            value: (analysis) => analysis.getOccurrences().filter((o) => o.isGlobalAtomic === false).length
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.global_atomics.top_section.amd_global_atomic_activity.title,
                    hint: TEXT.analyses.global_atomics.top_section.amd_global_atomic_activity.hint,
                    help_title: 'Global Atomic Activity',
                    help_text: HELP_TEXTS.amd_global_atomic_activity,
                    metrics: [
                        {
                            name: METRICS.amd_global_atomic_instructions.name,
                            value: (analysis) => analysis.getMetric(METRICS.amd_global_atomic_instructions.name),
                            secondary_value: (analysis) => {
                                const atomics = analysis.getMetric(METRICS.amd_global_atomic_instructions.name);
                                const instructions = analysis.getMetric(METRICS.amd_global_instructions.name);
                                if (!Number.isFinite(atomics) || !Number.isFinite(instructions) || instructions <= 0) { return undefined; }
                                return (atomics / instructions) * 100;
                            }
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.GRAPH,
                    title: TEXT.analyses.global_atomics.top_section.amd_atomic_requests_stalls.title,
                    hint: TEXT.analyses.global_atomics.top_section.amd_atomic_requests_stalls.hint,
                    help_title: 'Global Atomic Memory Graph',
                    help_text: HELP_TEXTS.amd_atomic_requests_stalls,
                    graph: MEMORY_GRAPH_DEFINITION.amd_atomics
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.global_atomics.top_section.amd_lds_atomic_activity.title,
                    hint: TEXT.analyses.global_atomics.top_section.amd_lds_atomic_activity.hint,
                    help_title: 'Existing LDS Atomic Activity',
                    help_text: HELP_TEXTS.amd_lds_atomic_activity,
                    metrics: [
                        { name: METRICS.amd_lds_atomic_return_cycles.name }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: 'Wavefront Waiting',
                    metrics: [{ name: METRICS.amd_dependency_wait_cycles.name }]
                }
            ]
        }
    },
    register_spilling: {
        name: 'register_spilling',
        display_name: 'Register Spilling',
        use_sass: true,
        display_live_registers: true,
        occurrence_constructor: (o) => new RegisterSpillingOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.GRAPH,
                    title: TEXT.analyses.register_spilling.top_section.memory_graph.title,
                    graph: MEMORY_GRAPH_DEFINITION.global_local_caches
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.register_spilling.top_section.lmem_impact.title,
                    hint: TEXT.analyses.register_spilling.top_section.lmem_impact.hint,
                    metrics: [
                        {
                            name: METRICS.occupancy.name
                        },
                        {
                            name: METRICS.general_overall_l1_cache_hit_perc.name
                        },
                        {
                            name: METRICS.custom_lmem_bandwidth.name,
                            value: (analysis) =>
                                Math.round(
                                    analysis.getMetric(METRICS.general_l2_queries.name) *
                                        (analysis.getMetric(METRICS.local_l2_queries_perc.name) / 100)
                                ),
                            secondary_value: (analysis) => analysis.getMetric(METRICS.local_l2_queries_perc.name)
                        },
                        {
                            name: METRICS.custom_lmem_instruction.name,
                            value: (analysis) => analysis.getMetric(METRICS.local_instructions.name),
                            secondary_value: (analysis) =>
                                (analysis.getMetric(METRICS.local_instructions.name) /
                                    analysis.getMetric(METRICS.general_total_instructions.name)) *
                                100
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_lg_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
            {
                type: METRIC_SECTION_TYPE.LIST,
                title: TEXT.analyses.register_spilling.top_section.amd_spill_stack_activity.title,
                hint: TEXT.analyses.register_spilling.top_section.amd_spill_stack_activity.hint,
                metrics: [
                    {
                        name: METRICS.amd_spill_stack_instructions.name,
                        value: (analysis) => analysis.getMetric(METRICS.amd_spill_stack_instructions.name),
                        secondary_value: (analysis) => {
                            const spillStack = analysis.getMetric(METRICS.amd_spill_stack_instructions.name);
                            const totalInstructions = analysis.getMetric(METRICS.amd_address_processor_instructions.name);
                            if (!Number.isFinite(spillStack) || !Number.isFinite(totalInstructions) || totalInstructions <= 0) { return undefined; }
                            return (spillStack / totalInstructions) * 100;
                        }
                    },
                    {
                        name: METRICS.amd_spill_stack_cycles.name
                    }
                ]
            },
            {
                type: METRIC_SECTION_TYPE.LIST,
                title: TEXT.analyses.register_spilling.top_section.amd_vl1d_stalls.title,
                hint: TEXT.analyses.register_spilling.top_section.amd_vl1d_stalls.hint,
                metrics: [
                    {
                        name: METRICS.amd_vl1d_stall_l2_data.name
                    },
                    {
                        name: METRICS.amd_vl1d_stall_l2_request.name
                    }
                ]
            },
            {
                type: METRIC_SECTION_TYPE.LIST,
                title: TEXT.analyses.register_spilling.top_section.amd_scratch_scheduling.title,
                hint: TEXT.analyses.register_spilling.top_section.amd_scratch_scheduling.hint,
                metrics: [
                    {
                        name: METRICS.amd_scratch_stall_rate.name
                    },
                    {
                        name: METRICS.amd_wavefront_occupancy.name
                    },
                    {
                        name: METRICS.amd_dependency_wait_cycles.name
                    }
                ]
            }
        ]
        }
    },
    use_restrict: {
        name: 'use_restrict',
        display_name: 'Use Restrict',
        use_sass: true,
        display_live_registers: true,
        occurrence_constructor: (o) => new UseRestrictOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.metrics.title,
                    hint: TEXT.analyses.general.metrics.hint,
                    metrics: [
                        {
                            name: METRICS.global_loads_instructions.name
                        },
                        {
                            name: METRICS.occupancy.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_lg_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.use_restrict.top_section.amd_loading_activity.title,
                    hint: TEXT.analyses.use_restrict.top_section.amd_loading_activity.hint,
                    help_title: 'Use Restrict',
                    help_text: HELP_TEXTS.amd_use_restrict,
                    metrics: [
                        {
                            name: METRICS.amd_global_read_instructions.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.use_restrict.top_section.amd_register_allocation.title,
                    hint: TEXT.analyses.use_restrict.top_section.amd_register_allocation.hint,
                    metrics: [
                        {
                            name: METRICS.amd_vgprs.name
                        },
                        {
                            name: METRICS.amd_sgprs.name
                        },
                        {
                            name: METRICS.amd_wavefront_occupancy.name
                        }
                    ]
                }
            ]
        }
    },
    use_shared: {
        name: 'use_shared',
        display_name: 'Use Shared',
        use_sass: true,
        display_live_registers: false,
        occurrence_constructor: (o) => new UseSharedOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.use_shared.top_section.global_shared_usage.title,
                    hint: TEXT.analyses.use_shared.top_section.global_shared_usage.hint,
                    metrics: [
                        {
                            name: METRICS.global_loads_instructions.name
                        },
                        {
                            name: METRICS.shared_loads_instructions.name
                        },
                        {
                            name: METRICS.shared_loads_efficiency_perc.name
                        },
                        {
                            name: METRICS.shared_loads_bank_conflict.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_mio_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_short_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.use_shared.top_section.amd_global_memory_activity.title,
                    hint: TEXT.analyses.use_shared.top_section.amd_global_memory_activity.hint,
                    help_title: 'Using Shared Memory: Global Memory Activity',
                    help_text: HELP_TEXTS.amd_shared_global_memory_activity,
                    metrics: [
                        { name: METRICS.amd_global_read_instructions.name },
                        { name: METRICS.amd_vl1d_hit_rate.name },
                        { name: METRICS.amd_vl1d_access_latency.name },
                        { name: METRICS.amd_dependency_wait_cycles.name }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.use_shared.top_section.amd_existing_lds_activity.title,
                    hint: TEXT.analyses.use_shared.top_section.amd_existing_lds_activity.hint,
                    help_title: 'Using Shared Memory: Existing LDS Activity',
                    help_text: HELP_TEXTS.amd_shared_existing_lds_activity,
                    metrics: [
                        { name: METRICS.amd_lds_utilization.name },
                        { name: METRICS.amd_lds_bank_conflict_rate.name }
                    ]
                }
            ]
        }
    },
    use_texture: {
        name: 'use_texture',
        display_name: 'Use Texture',
        use_sass: true,
        display_live_registers: false,
        occurrence_constructor: (o) => new UseTextureOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.GRAPH,
                    title: TEXT.analyses.use_texture.top_section.memory_graph.title,
                    graph: MEMORY_GRAPH_DEFINITION.texture_memory
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: 'Overall L1 cache hit',
                    metrics: [{ name: METRICS.general_overall_l1_cache_hit_perc.name }]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_tex_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: []
        }
    },
    vectorization: {
        name: 'vectorization',
        display_name: 'Vectorization',
        use_sass: true,
        display_live_registers: true,
        occurrence_constructor: (o) => new VectorizationOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.vectorization.top_section.load_analysis.title,
                    hint: TEXT.analyses.vectorization.top_section.load_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.global_loads_instructions.name
                        },
                        {
                            name: METRICS.general_total_instructions.name
                        },
                        {
                            name: METRICS.occupancy.name
                        }
                    ]
                },
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.general.warp_stall_analysis.title,
                    hint: TEXT.analyses.general.warp_stall_analysis.hint,
                    metrics: [
                        {
                            name: METRICS.stalls_lg_throttle_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        },
                        {
                            name: METRICS.stalls_long_scoreboard_perc.name,
                            value: (analysis, metric) =>
                                Math.ceil((analysis.getMetric(metric) * analysis.getMetric(METRICS.stalls_total.name)) / 100),
                            secondary_value: (analysis, metric) => analysis.getMetric(metric)
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.vectorization.top_section.amd_vector_memory_activity.title,
                    hint: TEXT.analyses.vectorization.top_section.amd_vector_memory_activity.hint,
                    help_title: 'Vectorization',
                    help_text: HELP_TEXTS.amd_vectorization,
                    metrics: [
                        { name: METRICS.amd_global_read_instructions.name },
                        { name: METRICS.amd_address_processor_busy.name },
                        { name: METRICS.amd_wavefront_occupancy.name },
                        { name: METRICS.amd_dependency_wait_cycles.name }
                    ]
                }
            ]
        }
    },
    warp_divergence: {
        name: 'warp_divergence',
        display_name: 'Warp Divergence',
        use_sass: true,
        display_live_registers: false,
        occurrence_constructor: (o) => new WarpDivergenceOccurrence(o),
        metrics: {
            nvidia: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.warp_divergence.top_section.title,
                    metrics: [
                        {
                            name: METRICS.branch_divergence_perc.name
                        },
                        {
                            name: METRICS.avg_pred_on_threads_per_inst_executed.name
                        }
                    ]
                }
            ],
            amd: [
                {
                    type: METRIC_SECTION_TYPE.LIST,
                    title: TEXT.analyses.warp_divergence.top_section.amd_lane_participation.title,
                    hint: TEXT.analyses.warp_divergence.top_section.amd_lane_participation.hint,
                    help_title: 'Wavefront Divergence',
                    help_text: HELP_TEXTS.amd_wavefront_divergence,
                    metrics: [
                        { name: METRICS.amd_valu_active_threads.name }
                    ]
                }
            ]
        }
    }
};
