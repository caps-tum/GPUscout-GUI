/**
 * @module
 * @author Tobias Stuckenberger
 * @description This module contains the all of the texts displayed in the UI allowing for easy modification without having to search the entire codebase.
 */

import { HELP_TEXTS } from './help_texts';

/**
 * An object containing all texts displayed in the ui
 */
export const TEXT = {
    landing_page: {
        select_result: {
            title: '1. Select GPUscout result to analyze:',
            hint: 'This should correspond to the newest result available.'
        },
        select_comparison_result: {
            title: '2. Select a GPUscout result to compare to (optional):',
            hint: 'This could be an older version of the same kernel, or a version run on different hardware.'
        },
        select_topology_result: {
            title: 'Select memory topology (optional):',
            hint: 'The topology file will add GPU-specific information to graphs.',
            hint2: 'Adding a second topology file is only necessary in case different hardware was used.'
        },
        select_folder: {
            title: 'Select analysis in GPUscout output directory',
            hint: 'This list contains all GPUscout result files found in the selected folder'
        },
        select_file: {
            not_selected: 'Choose GPUscout result file',
            selected: 'Selected analysis file: {0}'
        },
        select_topology: {
            not_selected: 'Choose memory topology result file',
            selected: 'Selected memory topology file: {0}'
        },
        error_messages: {
            no_analysis: 'Please select a result file to proceed',
            duplicate_analysis: 'Please select different result files to proceed'
        }
    },
    navigation: {
        comparison_titles: {
            only_current: 'Analyses only in current result:',
            only_original: 'Analyses only in original result:',
            both: 'Analyses in both results:'
        },
        analyses_title: 'Relevant analyses:'
    },
    code_view: {
        title: 'Code Comparison',
        hint: {
            nvidia: 'Compare the source code with intermediary PTX or SASS representations.',
            amd: 'Compare the source code with the assembly representation.'
        },
        toggle: {
            old: 'Original kernel',
            new: 'Current kernel'
        },
        code_info: {
            default_occurrence_title: 'Occurrence found',
            stalls_title: 'PC Sampling Stalls',
            recommendations_title: 'Recommendations',
            multiple_selected_info:
                'You have currently selected multiple occurrences. To get further insights into one of them, click on one of the highlighted lines in the intermediary representation.'
        },
        help_texts: {
            live_registers: {
                title: 'Live Registers',
                help_text: HELP_TEXTS.registers
            }
        }
    },
    summary: {
        toggle: {
            sass: 'SASS Code',
            ptx: 'PTX Code'
        }
    },
    top_section: {
        title: 'Relevant Kernel Metrics',
        title_comparison: 'Relevant Kernel Metrics (Original vs current kernel)',
        hint: 'The following metrics are relevant for the current analysis.',
        no_metrics:
            'No metrics are available for the selected kernel. This can be due to this kernel not being executed during the runtime of the analyzed binary or an error during the analysis with GPUscout.'
    },
    analyses: {
        general: {
            code_info: {
                no_line_selected: `No line selected.
Select a line highlighted in red or blue to get information about findings in that line.
Lines highlighted in blue correspond to general information, while lines marked in red contain optimizations for potential performance bottlenecks.`,
                source_occurrence_selected:
                    'One or more occurrences found for the currently selected source code line. Select one of the highlighted code lines in the intermediary representation to get further information.',
                no_info: `No information available for the selected line(s).
Select a highlighted line in the code to get further information.
Lines highlighted in blue correspond to general information, while lines marked in red contain optimizations for potential performance bottlenecks.`
            },
            warp_stall_analysis: {
                title: 'Warp stall analysis',
                hint: 'Accumulated warp cycles due to each stall reason, with the percentage of active warp cycles in parentheses.',
                help_strings: {
                    total_stalls: 'The total number of stalls should be kept as low as possible'
                }
            },
            metrics: {
                title: 'Metrics'
            }
        },
        datatype_conversion: {
            top_section: {
                memory_graph: {
                    title: 'Global Loads'
                },
                conversion_numbers: {
                    title: 'Datatype conversions',
                    hint: 'Static counts show which conversions appear in the compiled kernel and should be kept as low as possible.. The runtime share shows how often threads execute conversions relative to all instructions they execute.',
                    type: {
                        total: {
                            title: 'Total static conversions',
                            hint: 'Number of F2F, F2I and I2F instructions detected in the compiled kernel. Each instruction is counted once.'
                        },
                        f2f: {
                            title: 'F2F',
                            hint: 'Number of detected floating-point to floating-point conversion instructions.'
                        },
                        i2f: {
                            title: 'I2F',
                            hint: 'Number of detected integer to floating-point conversion instructions.'
                        },
                        f2i: {
                            title: 'F2I',
                            hint: 'Number of detected floating-point to integer conversion instructions.'
                        }
                    },
                    executed: {
                        title: 'Executed conversion thread instructions',
                        hint: 'Each active thread counts once when it executes a conversion with its predicate enabled.'
                    },
                    share: {
                        title: 'Conversion share of executed thread instructions',
                        hint: 'Percentage of all predicated-on thread instructions that are conversions. The value in parentheses is the number of executed conversion thread instructions.'
                    }
                },
                amd_conversion_activity:{
                    title: 'Conversion activity',
                    hint: 'Type conversion instructions, and percentage relative to all VALU instructions, together with overall VALU utilization.'
                }
            }
        },
        global_atomics: {
            top_section: {
                memory_graph: {
                    title: 'Memory graph'
                },
                atomics_usage: {
                    title: 'Static atomic instructions',
                    hint: 'Counts global and shared atomic add instructions detected in PTX. An instruction inside a loop is counted once.'
                    
                },
                amd_global_atomic_activity: {
                    title: 'Global Atomic Activity',
                    hint: 'Global/generic atomic instruction count and its percentage of global/generic memory instructions.'
                },
                amd_atomic_requests_stalls: {
                    title: 'Global Atomic Requests and Stalls',
                    hint: 'Atomic requests at successive memory interfaces and associated vL1D tag stalls.'
                },
                amd_lds_atomic_activity: {
                    title: 'Existing LDS Atomic Activity',
                    hint: 'Cycles spent on existing LDS atomic operations with return values.'
                }
            }
        },
        use_texture: {
            top_section: {
                usage: {
                    yes: 'Texture memory is currently used in the kernel',
                    no: 'Texture memory is not currently used in the kernel'
                },
                memory_graph: {
                    title: 'Texture Loads'
                }
            }
        },
        vectorization: {
            top_section: {
                load_analysis: {
                    title: 'Load analysis',
                    hint: 'Usage of (load) instructions in the kernel.'
                },
                amd_vector_memory_activity: {
                    title: 'Vector Memory Activity',
                    hint: 'Global/generic read instructions, address processing unit activity, and wavefront residency.'
                }
            }
        },
        register_spilling: {
            top_section: {
                memory_graph: {
                    title: 'Global & Local Loads'
                },
                lmem_impact: {
                    title: 'Performance impact of local memory',
                    hint: 'Registers are spilled to local memory, which can degrade performance. High values in any of the following categories indicate optimization potential'
                },
                amd_spill_stack_activity: {
                    title: 'Spill/Stack Activity and Impact',
                    hint: 'Spill/stack instruction count, its percentage of address-processor instructions, and associated processing cycles.'
                },
                amd_vl1d_stalls: {
                    title: 'vL1D Stall Analysis',
                    hint: 'Stalls while waiting for L2 data or an opportunity to issue requests to L2.'
                },
                amd_scratch_scheduling: {
                    title: 'Scratch-Related Scheduling',
                    hint: 'Scratch-related workgroup admission stalls and achieved wavefront residency.'
                },
            }
        },
        use_shared: {
            top_section: {
                shared_usage: {
                    title: 'Current usage of shared memory',
                    hint: 'A summary of the current usage of shared memory. Especially bank conflicts should be resolved before continuing'
                },
                global_shared_usage:{
                    title: 'Global and shared memory activity',
                    hint: 'A comparison of the current usage of global and shared memory.'
                },
                amd_global_memory_activity: {
                    title: 'Global Memory Activity',
                    hint: 'Global/generic read instruction activity and overall vL1D cache behavior.'
                },
                amd_existing_lds_activity: {
                    title: 'Existing LDS Activity',
                    hint: 'Existing LDS utilization and bank conflict overhead.'
                }
            }
        },
        warp_divergence: {
            top_section: {
                title: 'Warp divergence',
                branch_targets: {
                    title: 'Divergent branch target percentage',
                    hint: 'Percentage of runtime branch targets recorded as divergent.'
                },
                participating_threads: {
                    title: 'Average predicated-on threads per warp instruction',
                    hint: 'Average number of active threads that execute each warp instruction with their predicate enabled. Predication can reduce this value even without a divergent branch.'
                },
                amd_lane_participation: {
                    title: 'VALU Lane Participation',
                    hint: 'Wavefront lane participation as context for the reported branch candidates.'
                }
            }
        },
        use_restrict: {
            top_section: {
                amd_loading_activity: {
                    title: 'Loading Activity',
                    hint: 'Global/generic vector memory read instruction activity.'
                },
                amd_register_allocation: {
                    title: 'Register Allocation and Residency',
                    hint: 'Allocated vector and scalar registers, together with achieved wavefront residency.'
                }
            }
        }
    }
};
