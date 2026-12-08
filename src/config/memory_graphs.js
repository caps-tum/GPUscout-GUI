/**
 * @module
 * @author Tobias Stuckenberger
 * @description This module contains the definitions for all memory graphs used in the UI
 */
import {
    Arrow,
    DIRECTION,
    MemoryGraph,
    Node,
    NodeMetricContent,
    NodeTextContent,
    Spacer
} from '../renderer/src/utils/MemoryGraphComponents';
import { METRICS } from './metrics';

/**
 * This object contains the definitions of all memory graphs for different analyses.
 * @type {Object.<String, MemoryGraph>}
 */
export const MEMORY_GRAPH_DEFINITION = {
    global_local_caches: new MemoryGraph(
        3,
        [new Node(new NodeTextContent('Kernel')).setRowSpan(3)],
        [
            new Arrow(METRICS.global_loads_instructions.name),
            new Arrow(METRICS.local_loads_instructions.name).addSpaceAbove()
        ],
        [new Node(new NodeTextContent('Global Memory')), new Node(new NodeTextContent('Local Memory')).addSpaceAbove()],
        [
            new Arrow(METRICS.global_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT),
            new Arrow(METRICS.local_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeMetricContent(
                    METRICS.global_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                ),
                new NodeTextContent('L1 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.local_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            ).setRowSpan(3)
        ],
        [
            new Arrow(METRICS.global_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT),
            new Arrow(METRICS.local_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeTextContent('L2 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.general_loads_l2_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            ).setRowSpan(3)
        ],
    ),
    texture_memory: new MemoryGraph(
        3,
        [new Node(new NodeTextContent('Kernel')).setRowSpan(3)],
        [new Arrow(METRICS.texture_instructions.name), new Arrow(METRICS.global_loads_instructions.name).addSpaceAbove()],
        [new Node(new NodeTextContent('Texture Memory')), new Node(new NodeTextContent('Global Memory')).addSpaceAbove()],
        [
            new Arrow(METRICS.texture_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT),
            new Arrow(METRICS.global_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeMetricContent(
                    METRICS.texture_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                ),
                new NodeTextContent('L1 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.global_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            ).setRowSpan(3)
        ],
        [
            new Arrow(METRICS.texture_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT),
            new Arrow(METRICS.global_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeTextContent('L2 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.general_loads_l2_cache_hit_perc.name,
                    '{value} read hit rate',
                    '{comp_value} vs {value} read hit rate'
                )
            ).setRowSpan(3)
        ],
    ),
    atomics: new MemoryGraph(
        1,
        [new Node(new NodeTextContent('Global Memory'))],
        [new Arrow(METRICS.global_atomic_to_l1_bytes.name)],
        [
            new Node(
                new NodeTextContent('L1 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.global_atomic_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            )
        ],
        [new Arrow(METRICS.global_atomics_l1_to_l2_bytes.name)],
        [
            new Node(
                new NodeTextContent('L2 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.global_atomics_l2_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            )
        ],
        [new Arrow(METRICS.global_atomics_l2_to_dram_bytes.name)],
        [new Node(new NodeTextContent('Device Memory\n{size}'))]
    ),
    global_caches: new MemoryGraph(
        1,
        [new Node(new NodeTextContent('Kernel'))],
        [new Arrow(METRICS.global_loads_instructions.name)],
        [new Node(new NodeTextContent('Global Memory'))],
        [new Arrow(METRICS.global_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT)],
        [
            new Node(
                new NodeTextContent('L1 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.global_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            )
        ],
        [new Arrow(METRICS.global_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT)],
        [
            new Node(
                new NodeTextContent('L2 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.general_loads_l2_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            )
        ],
    ),
    complete: new MemoryGraph(
        7,
        [new Node(new NodeTextContent('Kernel')).setRowSpan(7)],
        [
            new Arrow(METRICS.shared_loads_instructions.name, METRICS.shared_stores_instructions.name).setDirection(
                DIRECTION.BOTH
            ),
            new Arrow(METRICS.global_loads_instructions.name, METRICS.global_stores_instructions.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.local_loads_instructions.name, METRICS.local_stores_instructions.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.texture_instructions.name).setDirection(DIRECTION.RIGHT).addSpaceAbove()
        ],
        [
            new Node(new NodeTextContent('Shared Memory')),
            new Node(new NodeTextContent('Global Memory')).addSpaceAbove(),
            new Node(new NodeTextContent('Local Memory')).addSpaceAbove(),
            new Node(new NodeTextContent('Texture Memory')).addSpaceAbove()
        ],
        [
            new Spacer(),
            new Arrow(METRICS.global_loads_to_l1_bytes.name, METRICS.global_stores_to_l1_bytes.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.local_loads_to_l1_bytes.name, METRICS.local_stores_to_l1_bytes.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.texture_loads_to_l1_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeTextContent('L1 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.global_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                ),
                new NodeMetricContent(
                    METRICS.local_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                ),
                new NodeMetricContent(
                    METRICS.texture_loads_l1_cache_hit_perc.name,
                    '{value} hit rate',
                    '{comp_value} vs {value} hit rate'
                )
            ).setRowSpan(7)
        ],
        [
            new Spacer(),
            new Arrow(METRICS.global_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove(),
            new Arrow(METRICS.general_l1tex_l2_write_bytes.name).setDirection(DIRECTION.RIGHT),
            new Arrow(METRICS.local_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT),
            new Arrow(METRICS.texture_loads_l1_to_l2_bytes.name).setDirection(DIRECTION.LEFT).addSpaceAbove()
        ],
        [
            new Node(
                new NodeTextContent('L2 Cache\n{size}'),
                new NodeMetricContent(
                    METRICS.general_loads_l2_cache_hit_perc.name,
                    '{value} load hit rate',
                    '{comp_value} vs {value} load hit rate'
                ),
                new NodeMetricContent(
                    METRICS.general_stores_l2_cache_hit_perc.name,
                    '{value} store hit rate',
                    '{comp_value} vs {value} store hit rate'
                )
            ).setRowSpan(7)
        ],
        [
            new Spacer(),
            new Arrow(METRICS.general_l1tex_device_l2_write_miss_bytes.name, METRICS.general_l1tex_device_l2_read_miss_bytes.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.general_l1tex_sysmem_l2_write_miss_bytes.name, METRICS.general_l1tex_sysmem_l2_read_miss_bytes.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove(),
            new Arrow(METRICS.general_l1tex_peer_l2_write_miss_bytes.name, METRICS.general_l1tex_peer_l2_read_miss_bytes.name)
                .setDirection(DIRECTION.BOTH)
                .addSpaceAbove()
        ],
        [
            new Spacer(),
            new Node(new NodeTextContent('Device Memory\n{size}')).addSpaceAbove(),
            new Node(new NodeTextContent('System Memory')).addSpaceAbove(),
            new Node(new NodeTextContent('Peer Memory')).addSpaceAbove()
        ]
    ).makeLarge(),
    
    // Show atomic requests at each interface and tag stalls within vL1D.
    amd_atomics: new MemoryGraph(
        1,
        [new Node(new NodeTextContent('Vector Memory\nRequests'))],
        [new Arrow(METRICS.amd_vl1d_atomic_requests.name).setDirection(DIRECTION.RIGHT)],
        [
            new Node(
                new NodeTextContent('vL1D'),
                new NodeMetricContent(METRICS.amd_vl1d_atomic_tag_stall.name, '{value} atomic tag stall', '{comp_value} vs {value} atomic tag stall')
            )
        ],
        [new Arrow(METRICS.amd_vl1d_l2_atomic_requests.name).setDirection(DIRECTION.RIGHT)],
        [new Node(new NodeTextContent('L2 Cache'))],
        [new Arrow(METRICS.amd_l2_fabric_atomic_requests.name).setDirection(DIRECTION.RIGHT)],
        [
            new Node(
                new NodeTextContent('Infinity Fabric'),
                new NodeMetricContent(METRICS.amd_l2_fabric_atomic_share.name, '{value} of outgoing\nL2 write requests', '{comp_value} vs {value} of outgoing\nL2 write requests'),
                // new NodeTextContent('Atomic classification only', false)
            )
        ]
    ),
    // AMD
    amd_complete: new MemoryGraph(
        9,
        // Kernel.
        [new Node(new NodeTextContent('Kernel')).setRowSpan(9)],
        // Instruction activity.
        [
            new Arrow(METRICS.amd_lds_instructions.name),
            new Arrow(METRICS.amd_global_write_instructions.name, METRICS.amd_global_read_instructions.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Arrow(METRICS.amd_private_write_instructions.name, METRICS.amd_private_read_instructions.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Spacer(),
            new Arrow(METRICS.amd_scalar_memory_instructions.name).addSpaceAbove(),
            new Spacer()
        ],
        // Memory activity categories.
        [
            new Node(new NodeTextContent('LDS / Shared Memory')),
            new Node(
                new NodeTextContent('Global / Generic'),
                new NodeMetricContent(METRICS.amd_global_atomic_instructions.name, '{value} atomic instructions', '{comp_value} vs {value} atomic instructions')
            ).addSpaceAbove(),
            new Node(new NodeTextContent('Private / Spill Stack')).addSpaceAbove(),
            new Spacer(),
            new Node(new NodeTextContent('Scalar Memory')).addSpaceAbove(),
            new Spacer()
        ],
        // Unlabeled vector connections identify paths, not separate request counts.
        [
            new Spacer(),
            new Arrow().addSpaceAbove(),
            new Arrow().addSpaceAbove(),
            new Spacer(),
            new Arrow(METRICS.amd_scalar_l1_non_read_requests.name, METRICS.amd_scalar_l1_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Spacer()
        ],
        // Vector and scalar caches.
        [
            new Spacer(),
            new Node(
                new NodeTextContent('vL1D'),
                new NodeMetricContent(METRICS.amd_vl1d_hit_rate.name, '{value} hit rate', '{comp_value} vs {value} hit rate')
            ).setRowSpan(3).addSpaceAbove(),
            new Node(
                new NodeTextContent('sL1D'),
                new NodeMetricContent(METRICS.amd_scalar_l1_hit_rate.name, '{value} hit rate', '{comp_value} vs {value} hit rate')
            ).setRowSpan(3).addSpaceAbove()
        ],
        // Cache–L2 interfaces.
        [
            new Spacer(),
            new Arrow(METRICS.amd_vl1d_l2_write_requests.name, METRICS.amd_vl1d_l2_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Spacer(),
            new Arrow(METRICS.amd_vl1d_l2_atomic_requests.name).setLabel('Atomic'),
            new Arrow(METRICS.amd_scalar_l2_write_requests.name, METRICS.amd_scalar_l2_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Arrow(METRICS.amd_scalar_l2_atomic_requests.name).setDirection(DIRECTION.RIGHT).setLabel('Atomic').addSpaceAbove()
        ],
        // L2 hit rate covers all clients.
        [
            new Spacer(),
            new Node(
                new NodeTextContent('L2 Cache'),
                new NodeMetricContent(METRICS.amd_l2_hit_rate.name, '{value} hit rate', '{comp_value} vs {value} hit rate'),
            ).setRowSpan(7).addSpaceAbove()
        ],
        // // Fabric totals are calculated by the metric definitions.
        // [
        //     new Spacer(),
        //     new Spacer(),
        //     new Spacer(),
        //     new Arrow(METRICS.amd_l2_fabric_write_atomic_requests.name, METRICS.amd_l2_fabric_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
        //     new Spacer(),
        //     new Spacer()
        // ],
        // // Fabric routes requests to local or remote memory.
        // [
        //     new Spacer(),
        //     new Node(new NodeTextContent('Infinity Fabric')).setRowSpan(5).addSpaceAbove()
        // ],
        // Destination-specific requests.
        [
            new Spacer(),
            new Spacer(),
            new Spacer(),
            new Arrow(METRICS.amd_l2_hbm_write_atomic_requests.name, METRICS.amd_l2_hbm_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Spacer(),
            new Arrow(METRICS.amd_l2_remote_write_atomic_requests.name, METRICS.amd_l2_remote_read_requests.name).setDirection(DIRECTION.BOTH).addSpaceAbove(),
            new Spacer()
        ],
        // Memory destinations.
        [
            new Spacer(),
            new Spacer(),
            new Spacer(),
            new Node(new NodeTextContent('Local HBM')).addSpaceAbove(),
            new Spacer(),
            new Node(new NodeTextContent('Remote Memory')).addSpaceAbove(),
            new Spacer()
        ]
    ).makeLarge()
};
