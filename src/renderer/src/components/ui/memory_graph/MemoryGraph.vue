<!--
Component for a memory graph

Author: Tobias Stuckenberger
-->
<template>
    <div class="flex min-w-72 flex-col" :class="[getOrderClass(), { 'w-max min-w-full': fitPopup }]">
        <div class="flex flex-col overflow-auto rounded p-2 pt-1" :class="noBackground ? '' : 'bg-secondary/50'">
            <div class="flex flex-shrink-0 flex-row items-start justify-between space-x-1">
                <div class="flex min-w-0 items-center gap-2">
                    <p class="pr-2 text-xl text-text">{{ title }}</p>
                    <!-- Show graph-specific help when configured. -->
                    <span v-if="helpText || (expanded && title)" class="flex shrink-0 items-center" @click.stop>
                        <ButtonHelp class="*:!fill-text" @click="showHelpPopup" />
                    </span>
                </div>
                <a v-show="!expanded" class="cursor-pointer" @click="emit('expand')">
                    <IconExpand class="mr-1 mt-1 h-4 w-4" />
                </a>
            </div>
        <p v-if="hint && expanded" class="mb-2 text-sm text-text/50">{{ hint }}</p>
            <div v-if="expanded" class="grid flex-grow grid-flow-col overflow-auto" :style="getGridStyle()">
                <template v-for="column of graph.content" :key="column">
                    <template v-for="(entry, row) of column" :key="row">
                        <MemoryGraphNode
                            v-if="entry instanceof Node"
                            :node="entry"
                            :analysis-data="analysisData"
                            :comparison-analysis-data="comparisonAnalysisData"
                            :large="graph.large"
                            :compact="fitPopup"
                        />
                        <MemoryGraphArrow
                            v-else-if="entry instanceof Arrow"
                            :arrow="entry"
                            :analysis-data="analysisData"
                            :comparison-analysis-data="comparisonAnalysisData"
                            :large="graph.large"
                            :compact="fitPopup"
                        />
                        <div v-else-if="entry instanceof Spacer"></div>
                    </template>
                </template>
            </div>
            <div
                v-else
                class="max-h-60 overflow-y-auto"
                :class="getMetrics().length >= 8 ? 'grid grid-cols-2 gap-1' : 'flex flex-grow flex-col gap-y-1'"
            >
                <ButtonMetricList
                    v-for="metric in getMetrics()"
                    :key="metric"
                    :metric="metric"
                    :value="getMetricValue(analysisData, metric)"
                    :comparison-value="comparisonAnalysisData ? getMetricValue(comparisonAnalysisData, metric) : undefined"
                />
            </div>
        </div>
        <div v-if="expanded" class="flex-grow"></div>
    </div>
    <div v-if="expanded" class="order-2 flex-grow"></div>
</template>
<script setup>
import { computed } from 'vue';
import { Analysis } from '../../../utils/Analysis';
import ButtonMetricList from '../buttons/ButtonMetricList.vue';
import IconExpand from '../icons/IconExpand.vue';
import { Arrow, MemoryGraph, Node, Spacer } from '../../../utils/MemoryGraphComponents';
import MemoryGraphNode from './MemoryGraphNode.vue';
import MemoryGraphArrow from './MemoryGraphArrow.vue';
import ButtonHelp from '../buttons/ButtonHelp.vue';
import { POPUP, useContextStore } from '../../../stores/ContextStore';
import { getMetricsData } from '../../../utils/formatters';

const props = defineProps({
    title: String,
    graph: MemoryGraph,
    analysisData: Analysis,
    comparisonAnalysisData: Analysis,
    expanded: Boolean,
    noBackground: Boolean,
    hint: String,
    helpTitle: String,
    helpText: String,
    fitPopup: Boolean
});

const emit = defineEmits(['expand']);

const contextStore = useContextStore();

// Include the final node column in the explicit grid layout.
const cols = computed(() => Math.ceil(props.graph.content.length / 2));
const rows = computed(() => Math.ceil(Math.max(props.graph.rows) / 2));

// Reuse the help popup while preserving the existing complete-graph shortcut.
function showHelpPopup() {
    if (props.helpText) {
        contextStore.togglePopup(POPUP.METRIC_HELP, true, {
            metricName: props.helpTitle || props.title,
            helpText: props.helpText
        });
    } else {
        contextStore.togglePopup(POPUP.MEMORY_GRAPH);
    }
}

/**
 * @returns {String[]} The names of all mentioned metrics
 * Include node metrics and both arrow metrics in the collapsed view.
 */
function getMetrics() {
    const metrics = props.graph.content.flat().flatMap((entry) => {
        if (entry instanceof Node) { return entry.content.map((content) => content.metric); }
        if (entry instanceof Arrow) { return [entry.metric, entry.metricBottom]; }
        return [];
    });
    return [...new Set(metrics.filter((metric) => typeof metric === 'string' && metric.length > 0))];
}

/**
 * Resolve calculated metrics in the collapsed graph as well.
 * @param {Analysis} analysis
 * @param {String} metric
 * @returns {Number|undefined}
 */
function getMetricValue(analysis, metric) {
    if (!analysis) return undefined;
    const metricData = getMetricsData(metric);
    return metricData.value ? metricData.value(analysis) : analysis.getMetric(metric);
}

/**
 * The ordering classes of the Graph, when expanded the graph should be at the first position
 * @returns {String}
 */
function getOrderClass() {
    return props.expanded ? 'order-1' : 'order-3';
}

/**
 * Computes the grid style for the graph to be displayed correctly
 * @returns {Object}
 */
function getGridStyle() {
    // Fill the popup while keeping graph rows compact.
    if (props.fitPopup) {
        const columns = props.graph.content.map((_, index) => {
            if (index % 2 !== 0) return 'minmax(max-content, 0.7fr)';
            return index === 2 ? 'minmax(max-content, 1.4fr)' : 'minmax(max-content, 1fr)';
        });
        const rowTracks = Array.from({ length: props.graph.rows }, (_, index) => {
            if (index % 2 === 0) return 'minmax(60px, auto)';
            return index === 3 ? 'minmax(44px, auto)' : '10px';
        });
        return {
            'grid-template-columns': columns.join(' '),
            'grid-template-rows': rowTracks.join(' ')
        };
    }
    let columnTemplate = '';
    for (let i = 0; i < cols.value; i++) {
        columnTemplate += ' min-content';
        if (i < cols.value - 1) {
            columnTemplate += ' max-content';
        }
    }

    let rowTemplate = '';
    for (let i = 0; i < rows.value * 2 - 1; i++) {
        if (i === rows.value * 2 - 2) {
            rowTemplate += ' 1fr [last-line]';
        } else if (i % 2 !== 0) {
            rowTemplate += ' 0.5fr';
        } else {
            rowTemplate += ' 1fr';
        }
    }

    return {
        'grid-template-columns': columnTemplate.trim(),
        'grid-template-rows': rowTemplate.trim()
    };
}
</script>
